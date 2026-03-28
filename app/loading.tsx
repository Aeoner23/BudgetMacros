import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const BG = '#0b0b0b';
const GOLD = '#d4af37';
const TEXT = '#f1f5f9';
const TEXT_SEC = '#94a3b8';

export default function LoadingScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.logoName}>BUDŽET</Text>
      <MaterialCommunityIcons name="cart-variant" size={64} color={GOLD} />
      <ActivityIndicator size="small" color={GOLD} />
      <Text style={styles.sub}>Učitavanje...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    padding: 24,
  },
  logoName: {
    color: TEXT,
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  sub: {
    color: TEXT_SEC,
    fontSize: 12,
    fontWeight: '600',
  },
});

