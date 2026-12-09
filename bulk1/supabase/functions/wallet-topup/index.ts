import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors = {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const reply=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json"}});
Deno.serve(async(req)=>{
 if(req.method==="OPTIONS") return new Response("ok",{headers:cors});
 if(req.method!=="POST") return reply({error:"Method not allowed"},405);
 const url=Deno.env.get("SUPABASE_URL")!, anon=Deno.env.get("SUPABASE_ANON_KEY")!, service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, secret=Deno.env.get("PAYSTACK_SECRET_KEY");
 if(!secret) return reply({error:"Wallet payments are not configured. Add PAYSTACK_SECRET_KEY to Supabase Edge Function secrets."},503);
 const auth=req.headers.get("Authorization"); if(!auth) return reply({error:"Sign in is required."},401);
 const userClient=createClient(url,anon,{global:{headers:{Authorization:auth}}});
 const {data:{user},error:userError}=await userClient.auth.getUser();
 if(userError||!user) return reply({error:"Your session is invalid. Sign in again."},401);
 const admin=createClient(url,service); const body=await req.json().catch(()=>({}));
 if(body.action==="initialize"){
  const amount=Number(body.amount);
  if(!Number.isFinite(amount)||amount<100||amount>5000000||Math.round(amount*100)!==amount*100) return reply({error:"Enter an amount between ₦100 and ₦5,000,000, using no more than two decimal places."},400);
  const email=typeof user.email==="string"?user.email:"";
  if(!email) return reply({error:"Your account needs a valid email address for Paystack checkout."},400);
  const amountKobo=Math.round(amount*100);
  const response=await fetch("https://api.paystack.co/transaction/initialize",{method:"POST",headers:{Authorization:"Bearer "+secret,"Content-Type":"application/json"},body:JSON.stringify({email,amount:amountKobo,currency:"NGN",metadata:{user_id:user.id,source:"BulkShare Wallet Top-up",wallet_topup:true},callback_url:Deno.env.get("PAYSTACK_WALLET_CALLBACK_URL")||"https://bulkshare-six.vercel.app/payment-tracking"})});
  const result=await response.json();
  if(!response.ok||!result.status||!result.data?.reference||!result.data?.authorization_url) return reply({error:result.message||"Paystack could not start checkout."},502);
  const {error:insertError}=await admin.from("wallet_transactions").insert({user_id:user.id,type:"topup",amount,currency:"NGN",status:"pending",provider:"paystack",provider_reference:result.data.reference,description:"Wallet funding"});
  if(insertError) return reply({error:"Could not create the wallet transaction. Please try again."},500);
  return reply({authorizationUrl:result.data.authorization_url,reference:result.data.reference,amount,currency:"NGN"});
 }
 if(body.action==="verify"){
  const reference=body.reference;
  if(typeof reference!=="string"||!/^[A-Za-z0-9.=\\-_]{8,100}$/.test(reference)) return reply({error:"A valid payment reference is required."},400);
  const {data:payment,error:paymentError}=await admin.from("wallet_transactions").select("*").eq("provider_reference",reference).eq("user_id",user.id).single();
  if(paymentError||!payment) return reply({verified:false,error:"Wallet transaction not found."},404);
  if(payment.status==="success"){
   const {data:wallet}=await admin.from("wallet_accounts").select("balance").eq("user_id",user.id).maybeSingle();
   return reply({verified:true,alreadyCredited:true,balance:Number(wallet?.balance||0),reference});
  }
  const response=await fetch("https://api.paystack.co/transaction/verify/"+encodeURIComponent(reference),{headers:{Authorization:"Bearer "+secret}});
  const result=await response.json();
  if(!response.ok||!result.status||!result.data) return reply({verified:false,error:result.message||"Could not verify payment with Paystack."},502);
  const tx=result.data; const expectedKobo=Math.round(Number(payment.amount)*100);
  const valid=tx.status==="success"&&tx.reference===reference&&tx.currency==="NGN"&&Number(tx.amount)===expectedKobo&&tx.metadata?.user_id===user.id&&tx.metadata?.wallet_topup===true;
  if(!valid){if(tx.status==="failed"||tx.status==="abandoned") await admin.from("wallet_transactions").update({status:"failed"}).eq("id",payment.id);return reply({verified:false,error:"Paystack has not confirmed a matching successful wallet payment."},409);}
  const {data:credit,error:creditError}=await admin.rpc("credit_wallet_topup",{p_user_id:user.id,p_amount:Number(payment.amount),p_reference:reference,p_description:"Paystack wallet funding"});
  if(creditError) return reply({verified:false,error:"Payment was confirmed but wallet credit could not be completed. Contact support with reference "+reference+"."},500);
  return reply({verified:true,alreadyCredited:!credit?.credited,balance:Number(credit?.balance||0),reference});
 }
 return reply({error:"Unsupported action. Use initialize or verify."},400);
});