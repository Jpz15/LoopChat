import { Feather, Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';

const updates = [
  { initials: 'MC', name: 'Maya Chen', time: '12 minutes ago', color: '#f39a73', text: 'Slow mornings, good coffee.' },
  { initials: 'TS', name: 'The Studio', time: '2 hours ago', color: '#6d7ce8', text: 'New project energy.' },
];

export default function UpdatesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={[styles.container, { paddingTop: insets.top + (process.env.EXPO_OS === 'web' ? 67 : 16), paddingBottom: 110 + (process.env.EXPO_OS === 'web' ? 34 : 0) }]} showsVerticalScrollIndicator={false}>
      <View style={styles.header}><View><Text style={[styles.eyebrow, { color: colors.primary }]}>A LITTLE WINDOW</Text><Text style={[styles.title, { color: colors.foreground }]}>Updates</Text></View><Pressable style={[styles.iconButton, { backgroundColor: colors.card }]}><Feather name="camera" size={19} color={colors.foreground} /></Pressable></View>
      <Text style={[styles.section, { color: colors.mutedForeground }]}>MY UPDATE</Text>
      <View style={[styles.myCard, { backgroundColor: colors.card, borderColor: colors.border }]}><View style={[styles.avatar, { backgroundColor: colors.primary }]}><Ionicons name="add" size={22} color={colors.primaryForeground} /></View><View style={styles.copy}><Text style={[styles.name, { color: colors.foreground }]}>Add an update</Text><Text style={[styles.sub, { color: colors.mutedForeground }]}>Share a photo or thought with friends</Text></View><Feather name="chevron-right" size={18} color={colors.mutedForeground} /></View>
      <Text style={[styles.section, { color: colors.mutedForeground }]}>RECENT UPDATES</Text>
      {updates.map((item) => <Pressable key={item.name} style={({ pressed }) => [styles.updateCard, { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.75 : 1 }]}><View style={[styles.ring, { borderColor: colors.primary }]}><View style={[styles.avatar, { backgroundColor: item.color }]}><Text style={styles.initials}>{item.initials}</Text></View></View><View style={styles.copy}><View style={styles.nameLine}><Text style={[styles.name, { color: colors.foreground }]}>{item.name}</Text><Text style={[styles.time, { color: colors.mutedForeground }]}>{item.time}</Text></View><Text style={[styles.sub, { color: colors.mutedForeground }]}>{item.text}</Text></View><Feather name="more-horizontal" size={19} color={colors.mutedForeground} /></Pressable>)}
      <View style={[styles.privacyNote, { backgroundColor: colors.accent }]}><Ionicons name="lock-closed-outline" size={16} color={colors.accentForeground} /><Text style={[styles.privacyText, { color: colors.accentForeground }]}>Updates disappear after 24 hours. You choose who can see them.</Text></View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 18 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28 },
  eyebrow: { fontFamily: 'Inter_700Bold', fontSize: 11, letterSpacing: 1.4, marginBottom: 5 },
  title: { fontFamily: 'Inter_700Bold', fontSize: 34, letterSpacing: -1 },
  iconButton: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  section: { fontFamily: 'Inter_700Bold', fontSize: 11, letterSpacing: 1.5, marginBottom: 10, marginTop: 2 },
  myCard: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 18, borderWidth: 1, marginBottom: 28 },
  updateCard: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 18, borderWidth: 1, marginBottom: 9 },
  avatar: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  ring: { borderWidth: 2, borderRadius: 28, padding: 2 },
  initials: { color: '#fffaf6', fontFamily: 'Inter_700Bold', fontSize: 12 },
  copy: { flex: 1, marginLeft: 12 },
  name: { fontFamily: 'Inter_600SemiBold', fontSize: 15 },
  sub: { fontFamily: 'Inter_400Regular', fontSize: 13, marginTop: 4 },
  nameLine: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  time: { fontFamily: 'Inter_400Regular', fontSize: 11 },
  privacyNote: { flexDirection: 'row', alignItems: 'center', gap: 9, padding: 14, borderRadius: 15, marginTop: 20 },
  privacyText: { flex: 1, fontFamily: 'Inter_400Regular', fontSize: 12, lineHeight: 18 },
});