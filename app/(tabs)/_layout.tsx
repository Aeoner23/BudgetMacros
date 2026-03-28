import { Tabs } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useApp } from '../../context/AppContext';

function TabIcon({ emoji, focused }: { emoji: string; focused: boolean }) {
  return (
    <View style={styles.iconWrap}>
      <Text style={styles.iconEmoji}>{emoji}</Text>
      {focused && <View style={styles.dot} />}
    </View>
  );
}

function ListaIcon({ focused }: { focused: boolean }) {
  const { aktivnaLista } = useApp();
  return (
    <View style={styles.iconWrap}>
      <MaterialCommunityIcons
        name="cart-variant"
        size={22}
        color={focused ? '#d4af37' : '#64748b'}
      />
      {aktivnaLista.length > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeTekst}>{aktivnaLista.length > 9 ? '9+' : aktivnaLista.length}</Text>
        </View>
      )}
      {focused && <View style={styles.dot} />}
    </View>
  );
}

function ObrociIcon({ focused }: { focused: boolean }) {
  const { obrociZaDatum } = useApp();

  function dateToISO(d: Date) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  const danasISO = dateToISO(new Date());
  const zaDanas = obrociZaDatum(danasISO);
  const brObroka = new Set(zaDanas.map(u => u.vrstaObroka)).size;
  return (
    <View style={styles.iconWrap}>
      <Text style={styles.iconEmoji}>🍽️</Text>
      {brObroka > 0 && (
        <View style={[styles.badge, { backgroundColor: '#22c55e' }]}>
          <Text style={styles.badgeTekst}>{brObroka}</Text>
        </View>
      )}
      {focused && <View style={styles.dot} />}
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#1e1e1e',
          borderTopColor: '#2e2e2e',
          borderTopWidth: 1,
          height: 64,
          paddingBottom: 8,
        },
        tabBarActiveTintColor: '#d4af37',
        tabBarInactiveTintColor: '#64748b',
        tabBarLabelStyle: { fontSize: 10, fontWeight: '600' },
      }}
    >
      <Tabs.Screen name="index"
        options={{ title: 'Početna', tabBarIcon: ({ focused }) => <TabIcon emoji="🏠" focused={focused} /> }} />
      <Tabs.Screen name="obroci"
        options={{ title: 'Obroci', tabBarIcon: ({ focused }) => <ObrociIcon focused={focused} /> }} />
      <Tabs.Screen name="katalog"
        options={{ title: 'Katalog', tabBarIcon: ({ focused }) => <TabIcon emoji="🏪" focused={focused} /> }} />
      <Tabs.Screen name="rekomendacije"
        options={{ title: 'Uštedi', tabBarIcon: ({ focused }) => <TabIcon emoji="💡" focused={focused} /> }} />
      <Tabs.Screen name="lista"
        options={{ title: 'Lista', tabBarIcon: ({ focused }) => <ListaIcon focused={focused} /> }} />
      <Tabs.Screen name="profil"
        options={{ title: 'Profil', tabBarIcon: ({ focused }) => <TabIcon emoji="👤" focused={focused} /> }} />
      <Tabs.Screen name="explore" options={{ href: null }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconWrap:  { alignItems: 'center', justifyContent: 'center', paddingTop: 4 },
  iconEmoji: { fontSize: 20 },
  dot:       { width: 4, height: 4, borderRadius: 2, backgroundColor: '#d4af37', marginTop: 2 },
  badge: {
    position: 'absolute', top: -4, right: -8,
    minWidth: 16, height: 16, borderRadius: 8,
    backgroundColor: '#ef4444', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3,
  },
  badgeTekst: { color: '#fff', fontSize: 9, fontWeight: '800' },
});
