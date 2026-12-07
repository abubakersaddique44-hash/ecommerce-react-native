import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';

const categories = ['All', 'Fashion', 'Electronics', 'Home'];

const products = [
  { id: '1', name: 'Classic Sneakers', category: 'Fashion', price: 2499, emoji: '👟', color: '#F1E9FF' },
  { id: '2', name: 'Wireless Headphones', category: 'Electronics', price: 4599, emoji: '🎧', color: '#E5F2FF' },
  { id: '3', name: 'Smart Watch', category: 'Electronics', price: 5999, emoji: '⌚', color: '#E7F7F0' },
  { id: '4', name: 'Travel Backpack', category: 'Fashion', price: 3299, emoji: '🎒', color: '#FFF0E5' },
  { id: '5', name: 'Desk Lamp', category: 'Home', price: 1899, emoji: '💡', color: '#FFF7D9' },
  { id: '6', name: 'Coffee Mug Set', category: 'Home', price: 1299, emoji: '☕', color: '#FCE8EC' },
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchText, setSearchText] = useState('');
  const [cart, setCart] = useState([]);

  const visibleProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  function addToCart(product) {
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome to</Text>
            <Text style={styles.logo}>ShopEase <Text style={styles.logoIcon}>🛍️</Text></Text>
          </View>
          <View style={styles.cartBadge}>
            <Text style={styles.cartIcon}>🛒</Text>
            <Text style={styles.cartCount}>{cartCount}</Text>
          </View>
        </View>

        <View style={styles.banner}>
          <Text style={styles.bannerSmall}>YOUR EVERYDAY STORE</Text>
          <Text style={styles.bannerTitle}>Find what you{ '\' }re looking for.</Text>
          <Text style={styles.bannerText}>Simple shopping, all in one place.</Text>
        </View>

        <TextInput
          style={styles.searchInput}
          placeholder="Search products..."
          placeholderTextColor="#8A8A95"
          value={searchText}
          onChangeText={setSearchText}
        />

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Categories</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((category) => (
            <Pressable
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.categoryButtonActive,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category && styles.categoryTextActive,
                ]}
              >
                {category}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Popular Products</Text>
          <Text style={styles.productCount}>{visibleProducts.length} items</Text>
        </View>

        <View style={styles.productGrid}>
          {visibleProducts.map((product) => (
            <View key={product.id} style={styles.productCard}>
              <View style={[styles.productImage, { backgroundColor: product.color }]}>
                <Text style={styles.productEmoji}>{product.emoji}</Text>
              </View>
              <Text style={styles.productCategory}>{product.category}</Text>
              <Text style={styles.productName}>{product.name}</Text>
              <View style={styles.productBottom}>
                <Text style={styles.productPrice}>Rs. {product.price.toLocaleString()}</Text>
                <Pressable style={styles.addButton} onPress={() => addToCart(product)}>
                  <Text style={styles.addButtonText}>+</Text>
                </Pressable>
              </View>
            </View>
          ))}
        </View>

        {visibleProducts.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🔎</Text>
            <Text style={styles.emptyTitle}>No products found</Text>
            <Text style={styles.emptyText}>Try another search or category.</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7FB',
    paddingHorizontal: 18,
  },
  header: {
    paddingTop: 18,
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    color: '#777783',
    fontSize: 13,
  },
  logo: {
    color: '#20202A',
    fontSize: 27,
    fontWeight: '800',
  },
  logoIcon: {
    fontSize: 22,
  },
  cartBadge: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 9,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  cartIcon: {
    fontSize: 19,
  },
  cartCount: {
    color: '#5B45D6',
    fontWeight: '800',
    fontSize: 15,
  },
  banner: {
    backgroundColor: '#5B45D6',
    borderRadius: 22,
    padding: 20,
    marginBottom: 18,
  },
  bannerSmall: {
    color: '#DCD6FF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '800',
    marginTop: 9,
    maxWidth: 250,
  },
  bannerText: {
    color: '#E9E5FF',
    fontSize: 12,
    marginTop: 7,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    paddingHorizontal: 15,
    paddingVertical: 14,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#ECECF2',
  },
  sectionHeading: {
    marginTop: 23,
    marginBottom: 13,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    color: '#20202A',
    fontSize: 18,
    fontWeight: '800',
  },
  productCount: {
    color: '#888894',
    fontSize: 12,
  },
  categoryButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 9,
    borderWidth: 1,
    borderColor: '#ECECF2',
  },
  categoryButtonActive: {
    backgroundColor: '#5B45D6',
    borderColor: '#5B45D6',
  },
  categoryText: {
    color: '#666675',
    fontSize: 12,
    fontWeight: '700',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: 28,
  },
  productCard: {
    width: '48.3%',
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 10,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#EEEEF3',
  },
  productImage: {
    height: 115,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  productEmoji: {
    fontSize: 48,
  },
  productCategory: {
    color: '#898995',
    fontSize: 10,
    marginBottom: 4,
  },
  productName: {
    color: '#292934',
    fontSize: 13,
    fontWeight: '700',
    minHeight: 34,
  },
  productBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 9,
  },
  productPrice: {
    color: '#5B45D6',
    fontSize: 12,
    fontWeight: '800',
  },
  addButton: {
    backgroundColor: '#5B45D6',
    width: 29,
    height: 29,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 21,
    lineHeight: 24,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyEmoji: {
    fontSize: 35,
    marginBottom: 10,
  },
  emptyTitle: {
    color: '#292934',
    fontSize: 16,
    fontWeight: '800',
  },
  emptyText: {
    color: '#898995',
    fontSize: 12,
    marginTop: 5,
  },
});
