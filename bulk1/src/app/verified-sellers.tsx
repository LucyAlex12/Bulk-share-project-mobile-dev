import  { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const claimedMembers = [
  { id: 1, image: require('../../assets/images/user1.png') }, 
  { id: 2, image: require('../../assets/images/user2.jpg') },
  { id: 3, image: require('../../assets/images/user3.png') },
  { id: 4, image: require('../../assets/images/user4.jpg') },
];

export default function ProductDetail() {
  const [portions, setPortions] = useState(2);

  return (
    <View style={styles.container}>
      {/* Green Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.openButton}>
          <Text style={styles.openText}>Open</Text>
        </TouchableOpacity>
      </View>

      {/* Product Image */}
      <View style={styles.imageContainer}>
        <Image
          source={require('../../assets/images/mama-gold.png')} 
          style={styles.productImage}
          resizeMode="contain"
        />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>50kg Bag of Mama Gold Rice{'\n'}(5 Portion)</Text>

        {/* Badges */}
        <View style={styles.badges}>
          <View style={styles.badge}>
            <Ionicons name="checkmark-circle" size={16} color="#2E7D32" />
            <Text style={styles.badgeText}>Verified Seller</Text>
          </View>
          <View style={styles.badge}>
            <Ionicons name="storefront" size={16} color="#2E7D32" />
            <Text style={styles.badgeText}>Mile 12 Wholesale Hub</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Select your Portion (1 Portion = 10kg)</Text>

        {/* Claimed Members */}
        <View style={styles.membersGrid}>
          {claimedMembers.map((member) => (
            <View key={member.id} style={styles.memberItem}>
              <Image source={member.image} style={styles.avatar} />
              <View style={styles.claimedBadge}>
                <Text style={styles.claimedText}>Claimed</Text>
              </View>
            </View>
          ))}
          {/* Empty slots */}
          <View style={styles.emptySlot} />
          <View style={styles.emptySlot} />
        </View>

        {/* Contribution */}
        <View style={styles.contributionBox}>
          <Text style={styles.contributionTitle}>Contribution</Text>
          <View style={styles.selector}>
            <TouchableOpacity
              style={styles.selectorButton}
              onPress={() => setPortions(Math.max(1, portions - 1))}
            >
              <Text style={styles.selectorButtonText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.selectorValue}>
              {portions} Portions ({portions * 10}kg)
            </Text>
            <TouchableOpacity
              style={styles.selectorButton}
              onPress={() => setPortions(portions + 1)}
            >
              <Text style={styles.selectorButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF8F5' },
  header: {
    height: 56,
    backgroundColor: '#1B5E20',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  openButton: {
    borderWidth: 1,
    borderColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  openText: { color: '#fff', fontWeight: '600' },
  imageContainer: {
    backgroundColor: '#1B5E20',
    alignItems: 'center',
    paddingBottom: 20,
  },
  productImage: { width: 220, height: 220 },
  content: { flex: 1, padding: 20, marginTop: -30 },
  title: { fontSize: 24, fontWeight: '700', color: '#1a1a1a', marginBottom: 16 },
  badges: { flexDirection: 'row', gap: 10, marginBottom: 24, flexWrap: 'wrap' },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  badgeText: { color: '#2E7D32', fontWeight: '600', fontSize: 13 },
  sectionTitle: { fontSize: 16, fontWeight: '600', marginBottom: 16 },
  membersGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 24,
  },
  memberItem: { alignItems: 'center', width: 80 },
  avatar: { width: 60, height: 60, borderRadius: 30 },
  claimedBadge: {
    backgroundColor: '#2E7D32',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: -10,
  },
  claimedText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  emptySlot: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E8F5E9',
  },
  contributionBox: {
    backgroundColor: '#E8F5E9',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  contributionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  selector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 30,
    padding: 4,
  },
  selectorButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F57C00',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectorButtonText: { color: '#fff', fontSize: 24, fontWeight: '600' },
  selectorValue: { fontSize: 16, fontWeight: '600', paddingHorizontal: 20 },
});