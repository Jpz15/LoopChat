import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type Conversation = {
  id: string;
  name: string;
  initials: string;
  color: string;
  preview: string;
  time: string;
  unread: number;
  online?: boolean;
  pinned?: boolean;
  muted?: boolean;
  kind?: 'group';
};

export type Message = {
  id: string;
  conversationId: string;
  text: string;
  time: string;
  mine: boolean;
  read?: boolean;
};

const STORAGE_KEY = '@loopchat/messages';

const conversations: Conversation[] = [
  { id: 'maya', name: 'Maya Chen', initials: 'MC', color: '#f39a73', preview: 'That sounds perfect. See you there!', time: '9:42 AM', unread: 2, online: true, pinned: true },
  { id: 'studio', name: 'The Studio', initials: 'TS', color: '#6d7ce8', preview: 'Jordan: The new files are in the folder', time: '8:16 AM', unread: 0, kind: 'group', pinned: true },
  { id: 'noah', name: 'Noah Williams', initials: 'NW', color: '#65bca7', preview: 'Voice message', time: 'Yesterday', unread: 0 },
  { id: 'weekend', name: 'Weekend plans', initials: 'WP', color: '#d79a57', preview: 'You: I can bring the speaker', time: 'Yesterday', unread: 0, kind: 'group', muted: true },
  { id: 'sana', name: 'Sana Patel', initials: 'SP', color: '#d8789b', preview: 'Photo', time: 'Sunday', unread: 0 },
];

const starterMessages: Message[] = [
  { id: 'maya-1', conversationId: 'maya', text: 'Hey! Are we still on for coffee this afternoon?', time: '9:38 AM', mine: false },
  { id: 'maya-2', conversationId: 'maya', text: 'Absolutely. I found a new place near the park.', time: '9:39 AM', mine: true, read: true },
  { id: 'maya-3', conversationId: 'maya', text: 'That sounds perfect. See you there!', time: '9:42 AM', mine: false },
  { id: 'studio-1', conversationId: 'studio', text: 'The new files are in the folder', time: '8:16 AM', mine: false },
  { id: 'noah-1', conversationId: 'noah', text: 'Voice message', time: 'Yesterday', mine: false },
  { id: 'weekend-1', conversationId: 'weekend', text: 'I can bring the speaker', time: 'Yesterday', mine: true, read: true },
  { id: 'sana-1', conversationId: 'sana', text: 'Photo', time: 'Sunday', mine: false },
];

type ChatContextValue = {
  conversations: Conversation[];
  messages: Message[];
  hydrated: boolean;
  sendMessage: (conversationId: string, text: string) => void;
  getMessages: (conversationId: string) => Message[];
};

const ChatContext = createContext<ChatContextValue | null>(null);

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<Message[]>(starterMessages);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (stored) setMessages(JSON.parse(stored) as Message[]);
      })
      .catch(() => undefined)
      .finally(() => setHydrated(true));
  }, []);

  useEffect(() => {
    if (hydrated) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(messages)).catch(() => undefined);
  }, [hydrated, messages]);

  const value = useMemo<ChatContextValue>(() => ({
    conversations,
    messages,
    hydrated,
    sendMessage: (conversationId, text) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const now = new Date();
      const time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
      setMessages((current) => [
        ...current,
        { id: `${conversationId}-${Date.now()}`, conversationId, text: trimmed, time, mine: true, read: true },
      ]);
    },
    getMessages: (conversationId) => messages.filter((message) => message.conversationId === conversationId),
  }), [hydrated, messages]);

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) throw new Error('useChat must be used inside ChatProvider');
  return context;
}