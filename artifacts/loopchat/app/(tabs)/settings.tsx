import { Feather, Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';

function SettingRow({ icon, label, detail, colors, right }: { icon: keyof typeof Feather.glyphMap; label: string; detail?: string; colors: ReturnType<typeof useColors>; right?: React.ReactNode }) {
  return <Pressable style={({ pressed }) => [styles.settingRow, { opacity: pressed ? 0.68 : 1 }]}><View style={[styles.settingIcon, { backgroundColor: colors.muted }]}><Feather name={icon} size={17} color={colors.foreground} /></View><View style={styles.settingCopy}><Text style={[styles.settingLabel, { color: colors.foreground }]}>{label}</Text>{detail ? <Text style={[styles.detail, { color: colors.mutedForeground }]}>{detail}</Text> : null}</View>{right ?? <Feather name="chevron-right" size={18} color={colors.mutedForeground} />}</Pressable>;
}

export default function SettingsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [notifications, setNotifications] = React.useState(true);
  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={[styles.container, { paddingTop: insets.top + (process.env.EXPO_OS === 'web' ? 67 : 16), paddingBottom: 110 + (process.env.EXPO_OS === 'web' ? 34 : 0) }]} showsVerticalScrollIndicator={false}>
      <Text style={[styles.eyebrow, { color: colors.primary }]}>MAKE IT YOURS</Text>
      <Text style={[styles.title, { color: colors.foreground }]}>Settings</Text>
      <View style={[styles.profileCard, { backgroundColor: colors.card, borderColor: colors.border }]}><View style={[styles.profileAvatar, { backgroundColor: colors.primary }]}><Text style={styles.profileInitials}>AM</Text></View><View style={styles.profileCopy}><Text style={[styles.profileName, { color: colors.foreground }]}>Alex Morgan</Text><Text style={[styles.profileHandle, { color: colors.mutedForeground }]}>@alexmorgan</Text></View><Pressable onPress={() => Alert.alert('Edit profile', 'Profile editing is ready for your next update.')}><Feather name="edit-2" size={18} color={colors.foreground} /></Pressable></View>
      <Text style={[styles.section, { color: colors.mutedForeground }]}>ACCOUNT</Text>
      <View style={[styles.settingsCard, { backgroundColor: colors.card, borderColor: colors.border }]}><SettingRow icon="user" label="Profile" detail="Name, photo, about" colors={colors} /><SettingRow icon="lock" label="Privacy" detail="Last seen, read receipts" colors={colors} /><SettingRow icon="bell" label="Notifications" colors={colors} right={<Switch value={notifications} onValueChange={setNotifications} trackColor={{ false: colors.muted, true: colors.primary }} thumbColor="#fffaf6" />} /></View>
      <Text style={[styles.section, { color: colors.mutedForeground }]}>APP</Text>
      <View style={[styles.settingsCard, { backgroundColor: colors.card, borderColor: colors.border }]}><SettingRow icon="message-circle" label="Chats" detail="Theme, wallpaper, backup" colors={colors} /><SettingRow icon="database" label="Storage and data" detail="Network usage" colors={colors} /><SettingRow icon="help-circle" label="Help" detail="FAQ, contact us" colors={colors} /></View>
      <View style={styles.brand}><Ionicons name="chatbubble-ellipses" size={17} color={colors.primary} /><Text style={[styles.brandText, { color: colors.mutedForeground }]}>LoopChat · made for real conversations</Text></View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 18 },
  eyebrow: { fontFamily: 'Inter_700Bold', fontSize: 11, letterSpacing: 1.4, marginBottom: 5 },
  title: { fontFamily: 'Inter_700Bold', fontSize: 34, letterSpacing: -1, marginBottom: 25 },
  profileCard: { padding: 15, borderRadius: 19, borderWidth: 1, flexDirection: 'row', alignItems: 'center', marginBottom: 28 },
  profileAvatar: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
  profileInitials: { color: '#fffaf6', fontFamily: 'Inter_700Bold', fontSize: 15 },
  profileCopy: { flex: 1, marginLeft: 12 },
  profileName: { fontFamily: 'Inter_600SemiBold', fontSize: 16 },
  profileHandle: { fontFamily: 'Inter_400Regular', fontSize: 13, marginTop: 4 },
  section: { fontFamily: 'Inter_700Bold', fontSize: 11, letterSpacing: 1.5, marginBottom: 10 },
  settingsCard: { borderRadius: 19, borderWidth: 1, paddingHorizontal: 14, marginBottom: 27 },
  settingRow: { minHeight: 69, flexDirection: 'row', alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#eee4df' },
  settingRowLast: { borderBottomWidth: 0 },
  settingIcon: { width: 34, height: 34, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  settingCopy: { flex: 1, marginLeft: 11 },
  settingLabel: { fontFamily: 'Inter_500Medium', fontSize: 14 },
  detail: { fontFamily: 'Inter_400Regular', fontSize: 12, marginTop: 3 },
  brand: { alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 7, marginTop: 2 },
  brandText: { fontFamily: 'Inter_400Regular', fontSize: 12 },
});