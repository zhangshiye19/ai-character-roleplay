import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Character, Conversation } from '@/types';

interface AppState {
  // 用户状态
  user: User | null;
  setUser: (user: User | null) => void;

  // 当前对话状态
  currentConversation: Conversation | null;
  setCurrentConversation: (conversation: Conversation | null) => void;

  // 语音状态
  isListening: boolean;
  isPlaying: boolean;
  setListening: (listening: boolean) => void;
  setPlaying: (playing: boolean) => void;

  // 选中的角色
  selectedCharacter: Character | null;
  setSelectedCharacter: (character: Character | null) => void;

  // UI状态
  isSidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // 用户状态
      user: null,
      setUser: (user: User | null) => set({ user }),

      // 当前对话状态
      currentConversation: null,
      setCurrentConversation: (conversation: Conversation | null) =>
        set({ currentConversation: conversation }),

      // 语音状态
      isListening: false,
      isPlaying: false,
      setListening: (listening: boolean) => set({ isListening: listening }),
      setPlaying: (playing: boolean) => set({ isPlaying: playing }),

      // 选中的角色
      selectedCharacter: null,
      setSelectedCharacter: (character: Character | null) =>
        set({ selectedCharacter: character }),

      // UI状态
      isSidebarOpen: false,
      setSidebarOpen: (open: boolean) => set({ isSidebarOpen: open }),
    }),
    {
      name: 'app-store',
      partialize: (state) => ({
        user: state.user,
        selectedCharacter: state.selectedCharacter,
      }),
    }
  )
);
