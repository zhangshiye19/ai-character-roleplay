export const CHARACTER_CATEGORIES = [
  { id: 'historical', name: '历史人物', description: '真实的历史人物' },
  {
    id: 'fictional',
    name: '虚构角色',
    description: '来自小说、电影等的虚构角色',
  },
  { id: 'celebrity', name: '名人', description: '现代名人和公众人物' },
  { id: 'philosopher', name: '哲学家', description: '著名的哲学家和思想家' },
  { id: 'scientist', name: '科学家', description: '杰出的科学家和发明家' },
] as const;

export const VOICE_LANGUAGES = [
  { code: 'zh-CN', name: '中文（简体）' },
  { code: 'en-US', name: 'English (US)' },
  { code: 'ja-JP', name: '日本語' },
  { code: 'ko-KR', name: '한국어' },
] as const;

export const API_ENDPOINTS = {
  CHARACTERS: '/api/characters',
  CHAT: '/api/chat',
  VOICE: '/api/voice',
  AUTH: '/api/auth',
} as const;

export const MAX_MESSAGE_LENGTH = 1000;
export const MAX_CONVERSATION_TITLE_LENGTH = 100;
export const VOICE_RECOGNITION_TIMEOUT = 10000; // 10 seconds
export const AI_RESPONSE_TIMEOUT = 30000; // 30 seconds
