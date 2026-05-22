import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Sparkles, Copy, Check, Trash2, RefreshCw } from 'lucide-react';
import { useAIStore } from '../store/aiStore';
import { aiPromptSuggestions } from '../constants/mockData';
import { staggerContainer, staggerItem } from '../animations/variants';
import { cn } from '../utils/helpers';
import MagneticButton from '../components/shared/MagneticButton';

function CodeBlock({ code, language }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-3 rounded-lg overflow-hidden border border-border">
      <div className="flex items-center justify-between px-4 py-2 bg-bg-tertiary border-b border-border">
        <span className="text-xs text-text-muted font-mono">{language || 'code'}</span>
        <button onClick={handleCopy} className="text-text-muted hover:text-text-primary transition-colors cursor-pointer">
          {copied ? <Check size={14} className="text-primary" /> : <Copy size={14} />}
        </button>
      </div>
      <pre className="px-4 py-3 bg-bg-primary overflow-x-auto">
        <code className="text-xs font-mono text-text-secondary">{code}</code>
      </pre>
    </div>
  );
}

function MessageContent({ content }) {
  const parts = content.split(/(```[\s\S]*?```)/g);

  return (
    <div className="text-sm leading-relaxed">
      {parts.map((part, i) => {
        if (part.startsWith('```')) {
          const lines = part.slice(3, -3).split('\n');
          const language = lines[0] || '';
          const code = lines.slice(1).join('\n');
          return <CodeBlock key={i} code={code} language={language} />;
        }

        // Handle inline markdown
        return part.split('\n').map((line, j) => {
          if (line.startsWith('# ')) return <h3 key={`${i}-${j}`} className="text-base font-bold mt-3 mb-1">{line.slice(2)}</h3>;
          if (line.startsWith('## ')) return <h4 key={`${i}-${j}`} className="text-sm font-bold mt-2 mb-1">{line.slice(3)}</h4>;
          if (line.startsWith('**') && line.endsWith('**')) return <p key={`${i}-${j}`} className="font-semibold mt-2">{line.slice(2, -2)}</p>;
          if (line.startsWith('- ')) return <li key={`${i}-${j}`} className="ml-4 list-disc text-text-secondary">{line.slice(2)}</li>;
          if (line.match(/^\d+\./)) return <li key={`${i}-${j}`} className="ml-4 list-decimal text-text-secondary">{line.replace(/^\d+\.\s*/, '')}</li>;
          if (line.trim() === '') return <br key={`${i}-${j}`} />;
          return <p key={`${i}-${j}`}>{line.replace(/\*\*(.*?)\*\*/g, (_, text) => text)}</p>;
        });
      })}
    </div>
  );
}

function ChatMessage({ message, isStreaming }) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn('flex gap-3', isUser && 'flex-row-reverse')}
    >
      <div className={cn(
        'w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0',
        isUser ? 'bg-primary/10' : 'gradient-primary glow'
      )}>
        {isUser ? <User size={16} className="text-primary" /> : <Bot size={16} className="text-white" />}
      </div>
      <div className={cn(
        'flex-1 max-w-[80%] rounded-xl px-4 py-3',
        isUser
          ? 'bg-primary/10 border border-primary/20 text-text-primary'
          : 'glass text-text-primary'
      )}>
        <MessageContent content={message.content} />
        {isStreaming && (
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="inline-block w-2 h-4 bg-primary ml-1 rounded-sm"
          />
        )}
      </div>
    </motion.div>
  );
}

export default function AIWorkspace() {
  const { messages, isStreaming, streamingMessageId, simulateAIResponse, clearMessages } = useAIStore();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || isStreaming) return;
    simulateAIResponse(input.trim());
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="flex flex-col h-[calc(100vh-8rem)]"
    >
      {/* Header */}
      <motion.div variants={staggerItem} className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary flex items-center gap-2">
            <Sparkles size={24} className="text-primary" />
            AI Workspace
          </h1>
          <p className="text-sm text-text-secondary mt-1">Your intelligent coding assistant</p>
        </div>
        <motion.button
          onClick={clearMessages}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg glass text-text-secondary text-xs hover:text-text-primary cursor-pointer"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <Trash2 size={14} /> Clear Chat
        </motion.button>
      </motion.div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
        <AnimatePresence>
          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message}
              isStreaming={isStreaming && message.id === streamingMessageId}
            />
          ))}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Prompt Suggestions */}
      {messages.length <= 3 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap gap-2 mb-4"
        >
          {aiPromptSuggestions.map((prompt) => (
            <motion.button
              key={prompt}
              onClick={() => {
                setInput(prompt);
              }}
              className="text-xs px-3 py-1.5 rounded-full glass text-text-secondary hover:text-primary hover:border-primary/30 transition-all cursor-pointer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              {prompt}
            </motion.button>
          ))}
        </motion.div>
      )}

      {/* Input Area */}
      <motion.div
        variants={staggerItem}
        animate={isStreaming ? { boxShadow: '0 0 20px rgba(34, 197, 94, 0.2)' } : {}}
        transition={{ duration: 1.5, repeat: Infinity, repeatType: 'reverse' }}
        className={cn(
          "glass rounded-xl p-3 transition-colors duration-300",
          isStreaming && "border-primary/30 bg-primary/5"
        )}
      >
        <div className="flex items-end gap-3">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask me anything about code, architecture, debugging..."
            className="flex-1 bg-transparent text-sm text-text-primary placeholder-text-muted outline-none resize-none min-h-[40px] max-h-[120px]"
            rows={1}
            disabled={isStreaming}
          />
          <MagneticButton strength={0.2}>
            <motion.button
              onClick={handleSend}
              disabled={!input.trim() || isStreaming}
              className={cn(
                'p-2.5 rounded-lg transition-all cursor-pointer',
                input.trim() && !isStreaming
                  ? 'gradient-primary text-white glow'
                  : 'bg-bg-tertiary text-text-muted'
              )}
              whileHover={input.trim() && !isStreaming ? { scale: 1.05 } : {}}
              whileTap={input.trim() && !isStreaming ? { scale: 0.95 } : {}}
            >
              {isStreaming ? (
                <RefreshCw size={18} className="animate-spin text-primary" />
              ) : (
                <Send size={18} />
              )}
            </motion.button>
          </MagneticButton>
        </div>
      </motion.div>
    </motion.div>
  );
}
