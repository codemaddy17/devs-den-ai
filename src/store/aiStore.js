import { create } from 'zustand';
import { initialAIMessages } from '../constants/mockData';
import { generateId } from '../utils/helpers';

export const useAIStore = create((set, get) => ({
  messages: initialAIMessages,
  isStreaming: false,
  streamingMessageId: null,

  addMessage: (content, role = 'user') => {
    const message = {
      id: generateId(),
      role,
      content,
      timestamp: new Date().toISOString(),
    };
    set((state) => ({ messages: [...state.messages, message] }));
    return message;
  },

  setStreaming: (isStreaming, messageId = null) =>
    set({ isStreaming, streamingMessageId: messageId }),

  simulateAIResponse: async (userMessage) => {
    const { addMessage, setStreaming } = get();
    addMessage(userMessage, 'user');

    const aiMessage = addMessage('', 'assistant');
    setStreaming(true, aiMessage.id);

    const responses = [
      "That's a great question! Let me break it down for you.\n\nHere are the key points to consider:\n\n1. **Architecture**: Start with a clean, modular architecture\n2. **Testing**: Write tests early and often\n3. **Performance**: Profile before optimizing\n\n```javascript\n// Example pattern\nconst useOptimized = (data) => {\n  return useMemo(() => processData(data), [data]);\n};\n```\n\nWould you like me to elaborate on any of these points?",
      "I'd recommend the following approach:\n\n```javascript\n// Service layer pattern\nclass ApiService {\n  constructor(baseUrl) {\n    this.baseUrl = baseUrl;\n  }\n\n  async get(endpoint) {\n    const response = await fetch(`${this.baseUrl}${endpoint}`);\n    return response.json();\n  }\n}\n```\n\nThis pattern makes it easy to swap implementations later. Want me to show more examples?",
      "Here's my analysis:\n\n**Strengths:**\n- Clean code structure\n- Good separation of concerns\n- Proper error handling\n\n**Suggestions:**\n- Consider adding input validation\n- Implement caching for frequently accessed data\n- Add logging for better debugging\n\n```javascript\n// Caching example\nconst cache = new Map();\n\nfunction getCached(key, fetcher, ttl = 300000) {\n  if (cache.has(key)) {\n    const { data, timestamp } = cache.get(key);\n    if (Date.now() - timestamp < ttl) return data;\n  }\n  const data = fetcher();\n  cache.set(key, { data, timestamp: Date.now() });\n  return data;\n}\n```",
    ];

    const response = responses[Math.floor(Math.random() * responses.length)];
    let accumulated = '';

    for (let i = 0; i < response.length; i++) {
      accumulated += response[i];
      await new Promise((resolve) => setTimeout(resolve, 8));
      set((state) => ({
        messages: state.messages.map((msg) =>
          msg.id === aiMessage.id ? { ...msg, content: accumulated } : msg
        ),
      }));
    }

    setStreaming(false, null);
  },

  clearMessages: () => set({ messages: [], isStreaming: false, streamingMessageId: null }),
}));
