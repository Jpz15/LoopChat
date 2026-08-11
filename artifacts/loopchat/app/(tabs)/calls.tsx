import { Feather, Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';

const calls = [
  { name: 'Maya Chen', initials: 'MC', color: '#f39a73', date: 'Today, 9:05 AM', incoming: true, missed: false, video: true },
  { name: 'Noah Williams', initials: 'NW', color: '#65bca7', date: 'Yesterday, 6:42 PM', incoming: false, missed: true, video: false },
  { name: 'The Studio', initials: 'TS', color: '#6d7ce8', date: 'Monday, 11:18 AM', incoming: true, missed: false, video: false },
];

export default function CallsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={[styles.container, { paddingTop: insets.top + (process.env.EXPO_OS === 'web' ? 67 : 16), paddingBottom: 110 + (process.env.EXPO_OS === 'web' ? 34 : 0) }]} showsVerticalScrollIndicator={false}>
      <View style={styles.header}><View><Text style={[styles.eyebrow, { color: colors.primary }]}>STAY IN TOUCH</Text><Text style={[styles.title, { color: colors.foreground }]}>Calls</Text></View><Pressable style={[styles.iconButton, { backgroundColor: colors.primary }]}><Feather name="phone-call" size={19} color={colors.primaryForeground} /></Pressable></View>
      <View style={[styles.callCard, { backgroundColor: colors.accent }]}><View style={[styles.callIcon, { backgroundColor: colors.primary }]}><Ionicons name="videocam" size={20} color={colors.primaryForeground} /></View><View style={styles.copy}><Text style={[styles.callTitle, { color: colors.foreground }]}>Start a new call</Text><Text style={[styles.callSub, { color: colors.accentForeground }]}>Connect with someone in a tap</Text></View><Feather name="chevron-right" size={19} color={colors.accentForeground} /></View>
      <Text style={[styles.section, { color: colors.mutedForeground }]}>RECENT</Text>
      {calls.map((call) => <Pressable key={call.name + call.date} style={({ pressed }) => [styles.row, { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.75 : 1 }]}><View style={[styles.avatar, { backgroundColor: call.color }]}><Text style={styles.initials}>{call.initials}</Text></View><View style={styles.copy}><Text style={[styles.name, { color: colors.foreground }]}>{call.name}</Text><View style={styles.meta}><Ionicons name={call.incoming ? 'arrow-down' : 'arrow-up'} size={14} color={call.missed ? colors.destructive : colors.primary} /><Text style={[styles.date, { color: call.missed ? colors.destructive : colors.mutedForeground }]}>{call.date}</Text></View></View><Feather name={call.video ? 'video' : 'phone'} size={19} color={colors.foreground} /></Pressable>)}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 18 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 27 },
  eyebrow: { fontFamily: 'Inter_700Bold', fontSize: 11, letterSpacing: 1.4, marginBottom: 5 },
  title: { fontFamily: 'Inter_700Bold', fontSize: 34, letterSpacing: -1 },
  iconButton: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  callCard: { padding: 16, borderRadius: 19, flexDirection: 'row', alignItems: 'center', marginBottom: 29 },
  callIcon: { width: 43, height: 43, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  copy: { flex: 1, marginLeft: 12 },
  callTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 15 },
  callSub: { fontFamily: 'Inter_400Regular', fontSize: 12, marginTop: 4 },
  section: { fontFamily: 'Inter_700Bold', fontSize: 11, letterSpacing: 1.5, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', padding: 13, borderRadius: 18, borderWidth: 1, marginBottom: 9 },
  avatar: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  initials: { color: '#fffaf6', fontFamily: 'Inter_700Bold', fontSize: 12 },
  name: { fontFamily: 'Inter_600SemiBold', fontSize: 15 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 6 },
  date: { fontFamily: 'Inter_400Regular', fontSize: 12 },
});