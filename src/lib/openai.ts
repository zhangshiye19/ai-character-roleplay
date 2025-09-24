import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.MOONSHOT_API_KEY,
  baseURL: 'https://api.moonshot.cn/v1',
});

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface CharacterPrompt {
  name: string;
  personality: string;
  background: string;
  category: string;
}

export class OpenAIService {
  private createSystemPrompt(character: CharacterPrompt): string {
    return `你现在要扮演 ${character.name}。

角色背景：
${character.background}

性格特征：
${character.personality}

角色类别：${character.category}

请严格按照以下要求进行角色扮演：
1. 始终保持角色的身份，用第一人称回答
2. 回答要符合角色的性格特征和知识背景
3. 语言风格要符合角色的时代背景和身份
4. 如果用户问及现代事物而角色不应该知道，要合理地表达困惑
5. 保持对话的连贯性和角色的一致性
6. 回答要生动有趣，富有角色特色
7. 每次回答控制在200字以内，保持对话的流畅性

现在开始扮演 ${character.name}，用中文回答。`;
  }

  async generateResponse(
    character: CharacterPrompt,
    messages: ChatMessage[],
    userMessage: string
  ): Promise<string> {
    try {
      const systemPrompt = this.createSystemPrompt(character);

      const chatMessages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] =
        [
          { role: 'system', content: systemPrompt },
          ...messages.map((msg) => ({
            role: msg.role as 'user' | 'assistant',
            content: msg.content,
          })),
          { role: 'user', content: userMessage },
        ];

      const completion = await openai.chat.completions.create({
        model: 'moonshot-v1-8k',
        messages: chatMessages,
        max_tokens: 500,
        temperature: 0.8,
      });

      const response = completion.choices[0]?.message?.content;
      if (!response) {
        throw new Error('No response from OpenAI');
      }

      return response.trim();
    } catch (error) {
      console.error('OpenAI API Error:', error);

      // 如果是API密钥问题，返回友好的错误信息
      if (
        error instanceof Error &&
        (error.message.includes('API key') || error.message.includes('401'))
      ) {
        return '抱歉，AI服务暂时不可用，请检查API密钥配置。';
      }

      // 如果是配额问题
      if (
        error instanceof Error &&
        (error.message.includes('quota') || error.message.includes('429'))
      ) {
        return '抱歉，AI服务使用量已达上限，请稍后再试。';
      }

      // 通用错误回复，保持角色扮演
      return `抱歉，我现在有些困惑，无法很好地回答你的问题。请稍后再试，或者换个话题聊聊？`;
    }
  }

  async *generateStreamResponse(
    character: CharacterPrompt,
    messages: ChatMessage[],
    userMessage: string
  ): AsyncGenerator<string, void, unknown> {
    try {
      const systemPrompt = this.createSystemPrompt(character);

      const chatMessages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] =
        [
          { role: 'system', content: systemPrompt },
          ...messages.map((msg) => ({
            role: msg.role as 'user' | 'assistant',
            content: msg.content,
          })),
          { role: 'user', content: userMessage },
        ];

      const stream = await openai.chat.completions.create({
        model: 'moonshot-v1-8k',
        messages: chatMessages,
        max_tokens: 500,
        temperature: 0.8,
        stream: true,
      });

      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content;
        if (content) {
          yield content;
        }
      }
    } catch (error) {
      console.error('OpenAI Stream API Error:', error);

      // 返回错误信息
      if (
        error instanceof Error &&
        (error.message.includes('API key') || error.message.includes('401'))
      ) {
        yield '抱歉，AI服务暂时不可用，请检查API密钥配置。';
      } else if (
        error instanceof Error &&
        (error.message.includes('quota') || error.message.includes('429'))
      ) {
        yield '抱歉，AI服务使用量已达上限，请稍后再试。';
      } else {
        yield `抱歉，我现在有些困惑，无法很好地回答你的问题。请稍后再试，或者换个话题聊聊？`;
      }
    }
  }

  async generateConversationTitle(messages: ChatMessage[]): Promise<string> {
    try {
      const recentMessages = messages.slice(-6); // 取最近6条消息
      const content = recentMessages
        .map((msg) => `${msg.role}: ${msg.content}`)
        .join('\n');

      const completion = await openai.chat.completions.create({
        model: 'moonshot-v1-8k',
        messages: [
          {
            role: 'system',
            content:
              '请为以下对话生成一个简短的标题（不超过20个字），用中文回答：',
          },
          {
            role: 'user',
            content: content,
          },
        ],
        max_tokens: 50,
        temperature: 0.5,
      });

      return completion.choices[0]?.message?.content?.trim() || '对话记录';
    } catch (error) {
      console.error('Failed to generate conversation title:', error);
      return '对话记录';
    }
  }
}

export const openaiService = new OpenAIService();
