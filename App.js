import React, { useState } from 'react';
import {
  SafeAreaView,
  Alert,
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
  const [currentScreen, setCurrentScreen] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [checkoutError, setCheckoutError] = useState('');
  const [lastOrder, setLastOrder] = useState(null);

  const visibleProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  function addToCart(product) {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === product.id);

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  }

  function changeQuantity(productId, amount) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(productId) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== productId)
    );
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function renderHeader() {
    return (
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome to</Text>
          <Text style={styles.logo}>ShopEase <Text style={styles.logoIcon}>🛍️</Text></Text>
        </View>
        <Pressable
          style={styles.cartBadge}
          onPress={() => setCurrentScreen('cart')}
        >
          <Text style={styles.cartIcon}>🛒</Text>
          <Text style={styles.cartCount}>{cartCount}</Text>
        </Pressable>
      </View>
    );
  }

  function renderHome() {
    return (
      <>
        <View style={styles.banner}>
          <Text style={styles.bannerSmall}>YOUR EVERYDAY STORE</Text>
          <Text style={styles.bannerTitle}>Find what you're looking for.</Text>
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
              <Pressable onPress={() => { setSelectedProduct(product); setCurrentScreen('details'); }}>
                <Text style={styles.productName}>{product.name}</Text>
              </Pressable>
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
            <Pressable
              style={styles.primaryButton}
              onPress={() => {
                setSearchText('');
                setSelectedCategory('All');
              }}
            >
              <Text style={styles.primaryButtonText}>Clear filters</Text>
            </Pressable>
          </View>
        )}
      </>
    );
  }

  function renderProductDetails() {
    if (!selectedProduct) return renderHome();

    return (
      <View style={styles.cartScreen}>
        <Pressable onPress={() => setCurrentScreen('home')}>
          <Text style={styles.backText}>← Back to products</Text>
        </Pressable>
        <View style={[styles.detailImage, { backgroundColor: selectedProduct.color }]}>
          <Text style={styles.detailEmoji}>{selectedProduct.emoji}</Text>
        </View>
        <Text style={styles.productCategory}>{selectedProduct.category}</Text>
        <Text style={styles.detailTitle}>{selectedProduct.name}</Text>
        <Text style={styles.detailPrice}>Rs. {selectedProduct.price.toLocaleString()}</Text>
        <Text style={styles.detailDescription}>
          A great choice from our {selectedProduct.category.toLowerCase()} collection. Add this item to your cart and continue shopping with ShopEase.
        </Text>
        <Pressable
          style={styles.primaryButton}
          onPress={() => { addToCart(selectedProduct); setCurrentScreen('cart'); }}
        >
          <Text style={styles.primaryButtonText}>Add to Cart</Text>
        </Pressable>
      </View>
    );
  }

  function placeOrder() {
    const phoneDigits = customerPhone.replace(/\D/g, '');

    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) {
      setCheckoutError('Please complete all fields before placing your order.');
      return;
    }

    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      setCheckoutError('Please enter a valid phone number.');
      return;
    }

    const order = {
      number: Date.now().toString().slice(-6),
      name: customerName.trim(),
      phone: customerPhone.trim(),
      address: customerAddress.trim(),
      items: cart,
      total: subtotal,
    };

    setLastOrder(order);
    setCart([]);
    setCheckoutError('');
    setCurrentScreen('confirmation');
  }

  function renderCheckout() {
    return (
      <View style={styles.cartScreen}>
        <Pressable onPress={() => setCurrentScreen('cart')}>
          <Text style={styles.backText}>← Back to cart</Text>
        </Pressable>
        <Text style={styles.screenTitle}>Checkout</Text>
        <Text style={styles.checkoutIntro}>Enter your delivery details to place your demo order.</Text>

        <Text style={styles.fieldLabel}>Full name</Text>
        <TextInput
          style={styles.formInput}
          placeholder="Enter your full name"
          autoCapitalize="words"
          maxLength={60}
          value={customerName}
          onChangeText={setCustomerName}
        />

        <Text style={styles.fieldLabel}>Phone number</Text>
        <TextInput
          style={styles.formInput}
          placeholder="03XXXXXXXXX"
          keyboardType="phone-pad"
          maxLength={15}
          value={customerPhone}
          onChangeText={setCustomerPhone}
        />
        <Text style={styles.phoneHelper}>Enter a valid phone number (10–15 digits).</Text>
        {customerPhone.length > 0 && (
          <Pressable onPress={() => setCustomerPhone('')}>
            <Text style={styles.clearPhoneText}>Clear phone number</Text>
          </Pressable>
        )}

        <Text style={styles.fieldLabel}>Delivery address</Text>
        <TextInput
          style={[styles.formInput, styles.addressInput]}
          placeholder="House, street, area and city"
          maxLength={150}
          multiline
          textAlignVertical="top"
          value={customerAddress}
          onChangeText={setCustomerAddress}
        />
        <Text style={styles.addressHelper}>Include your house number, street, area and city.</Text>
        <Text style={styles.addressCounter}>{customerAddress.length} / 150 characters</Text>
        {customerAddress.length > 0 && (
          <Pressable onPress={() => setCustomerAddress('')}>
            <Text style={styles.clearAddressText}>Clear address</Text>
          </Pressable>
        )}
        {(customerName.length > 0 || customerPhone.length > 0 || customerAddress.length > 0) && (
          <Pressable
            onPress={() => {
              Alert.alert(
                'Clear all fields?',
                'This will remove your name, phone number and delivery address.',
                [
                  { text: 'Cancel', style: 'cancel' },
                  {
                    text: 'Clear',
                    style: 'destructive',
                    onPress: () => {
                      setCustomerName('');
                      setCustomerPhone('');
                      setCustomerAddress('');
                      setCheckoutError('');
                    },
                  },
                ]
              );
            }}
          >
            <Text style={styles.clearAllText}>Clear all fields</Text>
          </Pressable>
        )}

        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Items</Text>
            <Text style={styles.summaryValue}>{cartCount}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Order total</Text>
            <Text style={styles.totalValue}>Rs. {subtotal.toLocaleString()}</Text>
          </View>
        </View>

        {checkoutError ? <Text style={styles.errorText}>{checkoutError}</Text> : null}

        <Pressable style={styles.primaryButton} onPress={placeOrder}>
          <Text style={styles.primaryButtonText}>Place Demo Order</Text>
        </Pressable>
        <Text style={styles.demoNote}>No payment will be collected. This is a frontend demo only.</Text>
      </View>
    );
  }

  function renderOrderConfirmation() {
    if (!lastOrder) return renderHome();

    return (
      <View style={styles.confirmationCard}>
        <Text style={styles.successEmoji}>🎉</Text>
        <Text style={styles.confirmationTitle}>Order placed!</Text>
        <Text style={styles.confirmationText}>Thanks, {lastOrder.name}. Your demo order has been created successfully.</Text>
        <View style={styles.orderNumberBox}>
          <Text style={styles.summaryLabel}>ORDER NUMBER</Text>
          <Text style={styles.orderNumber}>#{lastOrder.number}</Text>
        </View>
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Items</Text>
            <Text style={styles.summaryValue}>{lastOrder.items.reduce((total, item) => total + item.quantity, 0)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Phone</Text>
            <Text style={styles.summaryValue}>{lastOrder.phone}</Text>
          </View>
          <Text style={styles.summaryLabel}>Delivery address</Text>
          <Text style={styles.addressSummary}>{lastOrder.address}</Text>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>Rs. {lastOrder.total.toLocaleString()}</Text>
          </View>
        </View>
        <Text style={styles.demoNote}>This order is saved only in the current app session. No real order or payment was submitted.</Text>
        <Pressable
          style={styles.primaryButton}
          onPress={() => {
            setCustomerName('');
            setCustomerPhone('');
            setCustomerAddress('');
            setLastOrder(null);
            setCurrentScreen('home');
          }}
        >
          <Text style={styles.primaryButtonText}>Continue Shopping</Text>
        </Pressable>
      </View>
    );
  }

  function renderCart() {
    return (
      <View style={styles.cartScreen}>
        <View style={styles.cartTitleRow}>
          <Text style={styles.screenTitle}>Your Cart</Text>
          <Text style={styles.productCount}>{cartCount} items</Text>
        </View>

        {cart.length === 0 ? (
          <View style={styles.emptyCart}>
            <Text style={styles.emptyEmoji}>🛒</Text>
            <Text style={styles.emptyTitle}>Your cart is empty</Text>
            <Text style={styles.emptyText}>Add some products to get started.</Text>
            <Pressable
              style={styles.primaryButton}
              onPress={() => setCurrentScreen('home')}
            >
              <Text style={styles.primaryButtonText}>Continue Shopping</Text>
            </Pressable>
          </View>
        ) : (
          <>
            {cart.map((item) => (
              <View key={item.id} style={styles.cartItem}>
                <View style={[styles.cartProductImage, { backgroundColor: item.color }]}>
                  <Text style={styles.cartProductEmoji}>{item.emoji}</Text>
                </View>
                <View style={styles.cartItemInfo}>
                  <Text style={styles.productName}>{item.name}</Text>
                  <Text style={styles.cartItemPrice}>Rs. {item.price.toLocaleString()}</Text>
                  <View style={styles.quantityRow}>
                    <Pressable
                      style={styles.quantityButton}
                      onPress={() => changeQuantity(item.id, -1)}
                    >
                      <Text style={styles.quantityButtonText}>−</Text>
                    </Pressable>
                    <Text style={styles.quantityText}>{item.quantity}</Text>
                    <Pressable
                      style={styles.quantityButton}
                      onPress={() => changeQuantity(item.id, 1)}
                    >
                      <Text style={styles.quantityButtonText}>+</Text>
                    </Pressable>
                  </View>
                </View>
                <View style={styles.cartItemRight}>
                  <Text style={styles.lineTotal}>
                    Rs. {(item.price * item.quantity).toLocaleString()}
                  </Text>
                  <Pressable onPress={() => removeFromCart(item.id)}>
                    <Text style={styles.removeText}>Remove</Text>
                  </Pressable>
                </View>
              </View>
            ))}

            <View style={styles.summaryCard}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Subtotal</Text>
                <Text style={styles.summaryValue}>Rs. {subtotal.toLocaleString()}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Delivery</Text>
                <Text style={styles.summaryValue}>Calculated at checkout</Text>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryRow}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>Rs. {subtotal.toLocaleString()}</Text>
              </View>
            </View>

            <Pressable
              style={styles.primaryButton}
              onPress={() => setCurrentScreen('checkout')}
            >
              <Text style={styles.primaryButtonText}>Proceed to Checkout</Text>
            </Pressable>
          </>
        )}
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      <ScrollView showsVerticalScrollIndicator={false}>
        {currentScreen === 'home'
          ? renderHome()
          : currentScreen === 'details'
            ? renderProductDetails()
            : currentScreen === 'checkout'
              ? renderCheckout()
              : currentScreen === 'confirmation'
                ? renderOrderConfirmation()
                : renderCart()}
      </ScrollView>
      <View style={styles.bottomNav}>
        <Pressable
          style={styles.navButton}
          onPress={() => setCurrentScreen('home')}
        >
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={[styles.navText, currentScreen === 'home' && styles.navTextActive]}>
            Home
          </Text>
        </Pressable>
        <Pressable
          style={styles.navButton}
          onPress={() => setCurrentScreen('cart')}
        >
          <Text style={styles.navIcon}>🛒</Text>
          <Text style={[styles.navText, currentScreen === 'cart' && styles.navTextActive]}>
            Cart ({cartCount})
          </Text>
        </Pressable>
      </View>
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
  greeting: { color: '#777783', fontSize: 13 },
  logo: { color: '#20202A', fontSize: 27, fontWeight: '800' },
  logoIcon: { fontSize: 22 },
  cartBadge: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 9,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  cartIcon: { fontSize: 19 },
  cartCount: { color: '#5B45D6', fontWeight: '800', fontSize: 15 },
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
  bannerText: { color: '#E9E5FF', fontSize: 12, marginTop: 7 },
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
  sectionTitle: { color: '#20202A', fontSize: 18, fontWeight: '800' },
  productCount: { color: '#888894', fontSize: 12 },
  categoryButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 9,
    borderWidth: 1,
    borderColor: '#ECECF2',
  },
  categoryButtonActive: { backgroundColor: '#5B45D6', borderColor: '#5B45D6' },
  categoryText: { color: '#666675', fontSize: 12, fontWeight: '700' },
  categoryTextActive: { color: '#FFFFFF' },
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
  productEmoji: { fontSize: 48 },
  productCategory: { color: '#898995', fontSize: 10, marginBottom: 4 },
  productName: { color: '#292934', fontSize: 13, fontWeight: '700', minHeight: 34 },
  productBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 9,
  },
  productPrice: { color: '#5B45D6', fontSize: 12, fontWeight: '800' },
  addButton: {
    backgroundColor: '#5B45D6',
    width: 29,
    height: 29,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: { color: '#FFFFFF', fontSize: 21, lineHeight: 24, fontWeight: '600' },
  emptyState: { alignItems: 'center', paddingVertical: 40 },
  emptyEmoji: { fontSize: 35, marginBottom: 10 },
  emptyTitle: { color: '#292934', fontSize: 16, fontWeight: '800' },
  emptyText: { color: '#898995', fontSize: 12, marginTop: 5 },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginTop: 8,
    marginBottom: 8,
    paddingVertical: 10,
    justifyContent: 'space-around',
    borderWidth: 1,
    borderColor: '#ECECF2',
  },
  navButton: { alignItems: 'center', minWidth: 80 },
  navIcon: { fontSize: 18 },
  navText: { color: '#858592', fontSize: 11, marginTop: 3, fontWeight: '600' },
  navTextActive: { color: '#5B45D6', fontWeight: '800' },
  cartScreen: { paddingBottom: 24 },
  checkoutIntro: { color: '#777783', fontSize: 13, marginTop: 7, marginBottom: 16 },
  fieldLabel: { color: '#292934', fontSize: 12, fontWeight: '700', marginTop: 12, marginBottom: 7 },
  phoneHelper: { color: '#898995', fontSize: 11, marginTop: 6 },
  clearPhoneText: { color: '#5B45D6', fontSize: 11, fontWeight: '700', textAlign: 'right', marginTop: 6 },
  formInput: { backgroundColor: '#FFFFFF', borderRadius: 12, borderWidth: 1, borderColor: '#ECECF2', paddingHorizontal: 13, paddingVertical: 13, fontSize: 13, color: '#292934' },
  addressInput: { minHeight: 90 },
  addressHelper: { color: '#898995', fontSize: 11, marginTop: 6 },
  addressCounter: { color: '#777783', fontSize: 10, textAlign: 'right', marginTop: 4 },
  clearAddressText: { color: '#5B45D6', fontSize: 11, fontWeight: '700', textAlign: 'right', marginTop: 6 },
  clearAllText: { color: '#D64C61', fontSize: 12, fontWeight: '700', textAlign: 'center', marginTop: 14 },
  errorText: { color: '#D64C61', fontSize: 12, marginTop: 12 },
  confirmationCard: { alignItems: 'center', paddingBottom: 25 },
  successEmoji: { fontSize: 58, marginTop: 25, marginBottom: 12 },
  confirmationTitle: { color: '#20202A', fontSize: 25, fontWeight: '800' },
  confirmationText: { color: '#777783', fontSize: 13, lineHeight: 20, textAlign: 'center', marginTop: 8, marginBottom: 18 },
  orderNumberBox: { backgroundColor: '#F0EDFF', borderRadius: 14, padding: 15, width: '100%', alignItems: 'center', marginBottom: 14 },
  orderNumber: { color: '#5B45D6', fontSize: 22, fontWeight: '800', marginTop: 5 },
  addressSummary: { color: '#292934', fontSize: 12, marginTop: 5, lineHeight: 18 },

  backText: { color: '#5B45D6', fontSize: 13, fontWeight: '700', marginBottom: 18 },
  detailImage: { height: 230, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  detailEmoji: { fontSize: 92 },
  detailTitle: { color: '#20202A', fontSize: 25, fontWeight: '800', marginTop: 7 },
  detailPrice: { color: '#5B45D6', fontSize: 20, fontWeight: '800', marginTop: 10 },
  detailDescription: { color: '#777783', fontSize: 14, lineHeight: 22, marginTop: 15, marginBottom: 20 },
  cartTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 18,
  },
  screenTitle: { color: '#20202A', fontSize: 22, fontWeight: '800' },
  emptyCart: { alignItems: 'center', paddingVertical: 55 },
  cartItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEEEF3',
  },
  cartProductImage: {
    width: 76,
    height: 82,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartProductEmoji: { fontSize: 35 },
  cartItemInfo: { flex: 1, marginLeft: 11 },
  cartItemPrice: { color: '#5B45D6', fontSize: 12, fontWeight: '800', marginTop: 4 },
  quantityRow: { flexDirection: 'row', alignItems: 'center', marginTop: 9 },
  quantityButton: {
    width: 25,
    height: 25,
    borderRadius: 8,
    backgroundColor: '#F0EDFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButtonText: { color: '#5B45D6', fontSize: 17, fontWeight: '800' },
  quantityText: { color: '#292934', fontSize: 13, fontWeight: '800', marginHorizontal: 10 },
  cartItemRight: { alignItems: 'flex-end', justifyContent: 'space-between', alignSelf: 'stretch' },
  lineTotal: { color: '#292934', fontSize: 11, fontWeight: '800' },
  removeText: { color: '#D64C61', fontSize: 11, fontWeight: '700', marginTop: 10 },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginTop: 7,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#EEEEF3',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 6,
  },
  summaryLabel: { color: '#777783', fontSize: 12 },
  summaryValue: { color: '#292934', fontSize: 12, fontWeight: '700' },
  summaryDivider: { height: 1, backgroundColor: '#EEEEF3', marginVertical: 9 },
  totalLabel: { color: '#20202A', fontSize: 15, fontWeight: '800' },
  totalValue: { color: '#5B45D6', fontSize: 16, fontWeight: '800' },
  primaryButton: {
    backgroundColor: '#5B45D6',
    borderRadius: 13,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  primaryButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
  demoNote: { color: '#898995', fontSize: 11, textAlign: 'center', marginTop: 10 },
});
