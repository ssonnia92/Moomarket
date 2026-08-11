import { useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';

import { useProductPrices } from '../../hooks/useProductPrices';
import { formatPrice } from '../../lib/format';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { product, prices, loading, error } = useProductPrices(id);

  if (loading) {
    return <ActivityIndicator style={styles.loader} size="large" color="#0f766e" />;
  }

  if (error || !product) {
    return <Text style={styles.error}>{error ?? 'Producto no encontrado.'}</Text>;
  }

  const cheapestId = prices[0]?.price_id;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.meta}>
          {[product.brand, product.unit].filter(Boolean).join(' · ') || product.category}
        </Text>
      </View>

      <FlatList
        data={prices}
        keyExtractor={(item) => item.price_id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const isCheapest = item.price_id === cheapestId;
          return (
            <View style={[styles.row, isCheapest && styles.rowCheapest]}>
              <View>
                <Text style={styles.supermarket}>{item.supermarket_name}</Text>
                {isCheapest && <Text style={styles.badge}>Más económico</Text>}
              </View>
              <Text style={[styles.price, isCheapest && styles.priceCheapest]}>
                {formatPrice(item.price, item.currency)}
              </Text>
            </View>
          );
        }}
        ListEmptyComponent={
          <Text style={styles.empty}>Todavía no hay precios registrados para este producto.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6' },
  loader: { flex: 1, marginTop: 40 },
  header: { padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#e5e7eb' },
  name: { fontSize: 20, fontWeight: '800', color: '#111827' },
  meta: { fontSize: 14, color: '#6b7280', marginTop: 2 },
  list: { padding: 16 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  rowCheapest: { borderColor: '#0f766e', borderWidth: 2, backgroundColor: '#f0fdfa' },
  supermarket: { fontSize: 16, fontWeight: '600', color: '#111827' },
  badge: { fontSize: 12, fontWeight: '700', color: '#0f766e', marginTop: 4 },
  price: { fontSize: 18, fontWeight: '700', color: '#111827' },
  priceCheapest: { color: '#0f766e' },
  empty: { textAlign: 'center', color: '#6b7280', marginTop: 40 },
  error: { flex: 1, textAlign: 'center', marginTop: 40, color: '#dc2626' },
});
