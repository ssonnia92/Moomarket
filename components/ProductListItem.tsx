import { Pressable, StyleSheet, Text, View } from 'react-native';

import { formatPrice } from '../lib/format';
import type { ProductBestPrice } from '../types/database';

type Props = {
  item: ProductBestPrice;
  onPress: () => void;
};

export function ProductListItem({ item, onPress }: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.info}>
        <Text style={styles.name}>{item.product_name}</Text>
        <Text style={styles.meta}>
          {[item.brand, item.unit].filter(Boolean).join(' · ') || item.category}
        </Text>
      </View>
      <View style={styles.priceBox}>
        <Text style={styles.price}>{formatPrice(item.best_price, item.currency)}</Text>
        <Text style={styles.supermarket}>{item.supermarket_name}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 16,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  info: { flex: 1, paddingRight: 12 },
  name: { fontSize: 16, fontWeight: '600', color: '#111827' },
  meta: { fontSize: 13, color: '#6b7280', marginTop: 2 },
  priceBox: { alignItems: 'flex-end' },
  price: { fontSize: 16, fontWeight: '700', color: '#0f766e' },
  supermarket: { fontSize: 12, color: '#6b7280', marginTop: 2 },
});
