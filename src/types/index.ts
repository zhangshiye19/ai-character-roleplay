export interface User {
  id: string;
  email: string;
  name?: string;
  avatar?: string;
  settings?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

export interface Character {
  id: string;
  name: string;
  description: string;
  category: string;
  avatar: string;
  personality: string;
  background: string;
  voiceSettings: VoiceSettings;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface VoiceSettings {
  voiceId: string;
  speed: number;
  pitch: number;
  language: string;
}

export interface Conversation {
  id: string;
  userId: string;
  characterId: string;
  title?: string;
  messages: Message[];
  user: User;
  character: Character;
  createdAt: Date;
  updatedAt: Date;
}

export interface Message {
  id: string;
  conversationId: string;
  content: string;
  role: MessageRole;
  audioUrl?: string;
  createdAt: Date;
}

export enum MessageRole {
  USER = 'USER',
  ASSISTANT = 'ASSISTANT',
}

export interface ChatRequest {
  characterId: string;
  message: string;
  conversationId?: string;
}

export interface ChatResponse {
  response: string;
  conversationId: string;
  audioUrl?: string;
}

export interface SpeechToTextRequest {
  audioBlob: Blob;
}

export interface TextToSpeechRequest {
  text: string;
  voiceSettings: VoiceSettings;
}

export interface Category {
  id: string;
  name: string;
  description: string;
}
