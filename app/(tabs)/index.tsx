import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { ProductListItem } from '../../components/ProductListItem';
import { useProducts } from '../../hooks/useProducts';

export default function ProductsScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const { products, loading, error, refresh } = useProducts(search);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Moomarket</Text>
        <Text style={styles.subtitle}>Siempre la opción más económica</Text>
        <TextInput
          style={styles.search}
          placeholder="Buscar producto..."
          value={search}
          onChangeText={setSearch}
          autoCorrect={false}
        />
      </View>

      {error && <Text style={styles.error}>{error}</Text>}

      {loading && products.length === 0 ? (
        <ActivityIndicator style={styles.loader} size="large" color="#0f766e" />
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.product_id}
          renderItem={({ item }) => (
            <ProductListItem item={item} onPress={() => router.push(`/product/${item.product_id}`)} />
          )}
          contentContainerStyle={styles.list}
          refreshControl={<RefreshControl refreshing={loading} onRefresh={refresh} />}
          ListEmptyComponent={<Text style={styles.empty}>No se encontraron productos.</Text>}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6' },
  header: { padding: 16, paddingBottom: 8, backgroundColor: '#f3f4f6' },
  title: { fontSize: 26, fontWeight: '800', color: '#111827' },
  subtitle: { fontSize: 14, color: '#6b7280', marginTop: 2, marginBottom: 12 },
  search: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  list: { paddingBottom: 24 },
  loader: { marginTop: 40 },
  empty: { textAlign: 'center', color: '#6b7280', marginTop: 40 },
  error: { color: '#dc2626', paddingHorizontal: 16, paddingBottom: 8 },
});
