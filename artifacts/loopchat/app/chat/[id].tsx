import { Feather, Ionicons } from '@expo/vector-icons';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useChat, Message } from '@/context/ChatContext';
import { useColors } from '@/hooks/useColors';

export default function ChatDetailScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { conversations, getMessages, sendMessage } = useChat();
  const conversation = conversations.find((item) => item.id === id) ?? conversations[0];
  const messages = useMemo(() => [...getMessages(conversation.id)].reverse(), [conversation.id, getMessages]);
  const [draft, setDraft] = useState('');

  function submit() {
    if (!draft.trim()) return;
    sendMessage(conversation.id, draft);
    setDraft('');
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={[styles.container, { backgroundColor: colors.background }]} keyboardVerticalOffset={0}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={[styles.topBar, { paddingTop: insets.top + (process.env.EXPO_OS === 'web' ? 67 : 8), borderBottomColor: colors.border }]}>
        <Pressable testID="back-button" onPress={() => router.back()} style={styles.backButton}><Feather name="arrow-left" size={22} color={colors.foreground} /></Pressable>
        <View style={[styles.smallAvatar, { backgroundColor: conversation.color }]}><Text style={styles.smallAvatarText}>{conversation.initials}</Text>{conversation.online ? <View style={styles.smallOnline} /> : null}</View>
        <View style={styles.contactInfo}><Text style={[styles.contactName, { color: colors.foreground }]}>{conversation.name}</Text><Text style={[styles.contactStatus, { color: conversation.online ? colors.primary : colors.mutedForeground }]}>{conversation.kind ? `${conversation.name === 'The Studio' ? '8 members' : '4 members'}` : conversation.online ? 'online now' : 'last seen recently'}</Text></View>
        <Pressable testID="video-call" style={styles.topAction}><Feather name="video" size={20} color={colors.foreground} /></Pressable>
        <Pressable testID="audio-call" style={styles.topAction}><Feather name="phone" size={19} color={colors.foreground} /></Pressable>
      </View>
      <FlatList
        inverted
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MessageBubble item={item} colors={colors} />}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 18, paddingBottom: 14 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={<Text style={[styles.encryption, { color: colors.mutedForeground }]}>Messages are private and secured with end-to-end encryption.</Text>}
        ListEmptyComponent={<Text style={[styles.emptyChat, { color: colors.mutedForeground }]}>Start the conversation.</Text>}
      />
      <View style={[styles.composerWrap, { paddingBottom: Math.max(insets.bottom, process.env.EXPO_OS === 'web' ? 34 : 10), backgroundColor: colors.background }]}>
        <View style={[styles.composer, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Pressable testID="attachment-button" style={styles.composerIcon}><Feather name="paperclip" size={19} color={colors.mutedForeground} /></Pressable>
          <TextInput testID="message-input" value={draft} onChangeText={setDraft} placeholder="Message" placeholderTextColor={colors.mutedForeground} style={[styles.messageInput, { color: colors.foreground }]} multiline maxLength={1000} onSubmitEditing={submit} />
          <Pressable testID="send-button" onPress={submit} style={({ pressed }) => [styles.sendButton, { backgroundColor: draft.trim() ? colors.primary : colors.muted, opacity: pressed ? 0.7 : 1 }]}>
            <Ionicons name="arrow-up" size={18} color={draft.trim() ? colors.primaryForeground : colors.mutedForeground} />
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

function MessageBubble({ item, colors }: { item: Message; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={[styles.bubbleLine, item.mine ? styles.mineLine : styles.theirLine]}>
      <View style={[styles.bubble, item.mine ? { backgroundColor: colors.primary } : { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }]}>
        <Text style={[styles.message, { color: item.mine ? colors.primaryForeground : colors.foreground }]}>{item.text}</Text>
        <View style={styles.messageMeta}><Text style={[styles.messageTime, { color: item.mine ? 'rgba(255,250,246,0.76)' : colors.mutedForeground }]}>{item.time}</Text>{item.mine ? <Ionicons name={item.read ? 'checkmark-done' : 'checkmark'} size={14} color="rgba(255,250,246,0.76)" /> : null}</View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: { paddingHorizontal: 13, paddingBottom: 12, flexDirection: 'row', alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth },
  backButton: { width: 36, alignItems: 'flex-start', justifyContent: 'center' },
  smallAvatar: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  smallAvatarText: { color: '#fffaf6', fontFamily: 'Inter_700Bold', fontSize: 12 },
  smallOnline: { position: 'absolute', right: -1, bottom: 0, width: 11, height: 11, borderRadius: 6, backgroundColor: '#7bd8ae', borderWidth: 2, borderColor: '#fffaf6' },
  contactInfo: { flex: 1, marginLeft: 10 },
  contactName: { fontFamily: 'Inter_600SemiBold', fontSize: 16 },
  contactStatus: { fontFamily: 'Inter_400Regular', fontSize: 11, marginTop: 3 },
  topAction: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center' },
  bubbleLine: { flexDirection: 'row', marginVertical: 4 },
  mineLine: { justifyContent: 'flex-end' },
  theirLine: { justifyContent: 'flex-start' },
  bubble: { maxWidth: '78%', borderRadius: 18, paddingHorizontal: 13, paddingTop: 9, paddingBottom: 7 },
  message: { fontFamily: 'Inter_400Regular', fontSize: 15, lineHeight: 21 },
  messageMeta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 3, marginTop: 4 },
  messageTime: { fontFamily: 'Inter_400Regular', fontSize: 10 },
  encryption: { alignSelf: 'center', fontFamily: 'Inter_400Regular', fontSize: 11, textAlign: 'center', maxWidth: 270, lineHeight: 16, marginTop: 8, marginBottom: 9 },
  emptyChat: { alignSelf: 'center', fontFamily: 'Inter_400Regular', fontSize: 14, marginTop: 30 },
  composerWrap: { paddingHorizontal: 13, paddingTop: 8 },
  composer: { minHeight: 52, borderRadius: 27, borderWidth: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 7 },
  composerIcon: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  messageInput: { flex: 1, minHeight: 38, maxHeight: 100, paddingHorizontal: 5, paddingVertical: 8, fontFamily: 'Inter_400Regular', fontSize: 15 },
  sendButton: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
});