import { Feather, Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { Conversation, useChat } from '@/context/ChatContext';

function Avatar({ conversation, size = 54 }: { conversation: Conversation; size?: number }) {
  return (
    <View style={[styles.avatar, { width: size, height: size, borderRadius: size / 2, backgroundColor: conversation.color }]}>
      <Text style={[styles.avatarText, { fontSize: size * 0.29 }]}>{conversation.initials}</Text>
      {conversation.online ? <View style={styles.onlineDot} /> : null}
    </View>
  );
}

function ChatRow({ conversation }: { conversation: Conversation }) {
  const colors = useColors();
  return (
    <Pressable
      testID={`conversation-${conversation.id}`}
      onPress={() => router.push({ pathname: '/chat/[id]', params: { id: conversation.id } })}
      style={({ pressed }) => [styles.row, { backgroundColor: colors.background, opacity: pressed ? 0.72 : 1 }]}
    >
      <Avatar conversation={conversation} />
      <View style={styles.rowBody}>
        <View style={styles.rowTop}>
          <Text numberOfLines={1} style={[styles.name, { color: colors.foreground }]}>{conversation.name}</Text>
          <Text style={[styles.time, { color: conversation.unread ? colors.primary : colors.mutedForeground }]}>{conversation.time}</Text>
        </View>
        <View style={styles.rowBottom}>
          <Text numberOfLines={1} style={[styles.preview, { color: colors.mutedForeground }]}>{conversation.preview}</Text>
          <View style={styles.rowMeta}>
            {conversation.muted ? <Ionicons name="notifications-off-outline" size={14} color={colors.mutedForeground} /> : null}
            {conversation.unread ? <View style={[styles.unread, { backgroundColor: colors.primary }]}><Text style={styles.unreadText}>{conversation.unread}</Text></View> : null}
          </View>
        </View>
      </View>
    </Pressable>
  );
}

export default function ChatsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { conversations } = useChat();
  const [search, setSearch] = useState('');
  const filtered = useMemo(() => conversations.filter((conversation) => conversation.name.toLowerCase().includes(search.toLowerCase())), [conversations, search]);
  const topInset = insets.top + (process.env.EXPO_OS === 'web' ? 67 : 0);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topInset + 12 }]}>
        <View>
          <Text style={[styles.eyebrow, { color: colors.primary }]}>GOOD MORNING</Text>
          <Text style={[styles.title, { color: colors.foreground }]}>Chats</Text>
        </View>
        <View style={styles.headerActions}>
          <Pressable testID="new-chat" onPress={() => setSearch('')} style={({ pressed }) => [styles.iconButton, { backgroundColor: colors.card, opacity: pressed ? 0.6 : 1 }]}>
            <Feather name="edit-3" size={19} color={colors.foreground} />
          </Pressable>
          <Pressable testID="profile-button" onPress={() => router.push('/(tabs)/settings')} style={({ pressed }) => [styles.profile, { backgroundColor: colors.primary, opacity: pressed ? 0.6 : 1 }]}>
            <Text style={styles.profileText}>AM</Text>
          </Pressable>
        </View>
      </View>
      <View style={[styles.searchBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Feather name="search" size={18} color={colors.mutedForeground} />
        <TextInput
          testID="search-chats"
          value={search}
          onChangeText={setSearch}
          placeholder="Search conversations"
          placeholderTextColor={colors.mutedForeground}
          style={[styles.searchInput, { color: colors.foreground }]}
          returnKeyType="search"
        />
        {search ? <Pressable onPress={() => setSearch('')}><Feather name="x-circle" size={17} color={colors.mutedForeground} /></Pressable> : null}
      </View>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ChatRow conversation={item} />}
        contentContainerStyle={{ paddingBottom: 110 + (process.env.EXPO_OS === 'web' ? 34 : 0) }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={<Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>RECENT</Text>}
        ListEmptyComponent={<View style={styles.empty}><Ionicons name="chatbubble-ellipses-outline" size={36} color={colors.mutedForeground} /><Text style={[styles.emptyTitle, { color: colors.foreground }]}>No conversations found</Text><Text style={[styles.emptyText, { color: colors.mutedForeground }]}>Try a different name or start a new chat.</Text></View>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 22, paddingBottom: 18, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  eyebrow: { fontFamily: 'Inter_700Bold', fontSize: 11, letterSpacing: 1.4, marginBottom: 5 },
  title: { fontFamily: 'Inter_700Bold', fontSize: 34, letterSpacing: -1 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  iconButton: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  profile: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  profileText: { color: '#fffaf6', fontFamily: 'Inter_700Bold', fontSize: 12 },
  searchBox: { height: 48, borderRadius: 16, borderWidth: 1, marginHorizontal: 18, marginBottom: 13, paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center', gap: 10 },
  searchInput: { flex: 1, fontFamily: 'Inter_400Regular', fontSize: 15, paddingVertical: 0 },
  sectionLabel: { fontFamily: 'Inter_700Bold', fontSize: 11, letterSpacing: 1.5, marginHorizontal: 22, marginTop: 13, marginBottom: 8 },
  row: { minHeight: 78, marginHorizontal: 12, paddingHorizontal: 10, borderRadius: 18, flexDirection: 'row', alignItems: 'center', gap: 13 },
  rowBody: { flex: 1, minWidth: 0, paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#eee4df' },
  rowTop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rowBottom: { flexDirection: 'row', alignItems: 'center', marginTop: 5, gap: 8 },
  name: { flex: 1, fontFamily: 'Inter_600SemiBold', fontSize: 16 },
  time: { fontFamily: 'Inter_500Medium', fontSize: 11 },
  preview: { flex: 1, fontFamily: 'Inter_400Regular', fontSize: 13 },
  rowMeta: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  unread: { minWidth: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 5 },
  unreadText: { color: '#fffaf6', fontFamily: 'Inter_700Bold', fontSize: 11 },
  avatar: { alignItems: 'center', justifyContent: 'center', position: 'relative' },
  avatarText: { color: '#fffaf6', fontFamily: 'Inter_700Bold' },
  onlineDot: { position: 'absolute', right: -1, bottom: 1, width: 14, height: 14, borderRadius: 7, backgroundColor: '#7bd8ae', borderWidth: 3, borderColor: '#fffaf6' },
  empty: { alignItems: 'center', paddingTop: 65, paddingHorizontal: 35 },
  emptyTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 17, marginTop: 14 },
  emptyText: { fontFamily: 'Inter_400Regular', fontSize: 14, textAlign: 'center', marginTop: 6, lineHeight: 21 },
});