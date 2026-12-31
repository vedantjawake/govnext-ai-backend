import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Sparkles, RefreshCw } from 'lucide-react'
import Layout from '../../components/Layout.jsx'
import api from '../../api/axios.js'
import clsx from 'clsx'

const SUGGESTIONS = [
  'What government jobs are available for B.Tech graduates?',
  'What is the age limit for SSC CGL?',
  'Explain UPSC Civil Services exam pattern',
  'What is the salary of an IAS officer?',
  'How to prepare for IBPS PO exam?',
  'What documents are needed for government jobs?',
]

export default function AiChatPage() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hello! I'm your GovCareer AI assistant 🇮🇳\n\nI can help you with:\n• Government job information (SSC, UPSC, IBPS, RRB, DRDO, ISRO)\n• Eligibility criteria and age limits\n• Salary and pay scale details\n• Reservation policies\n• Exam patterns and preparation tips\n\nWhat would you like to know?",
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const extractReply = (data) => {
    if (typeof data === 'string') {
      // Try to parse if it looks like JSON
      try {
        const parsed = JSON.parse(data)
        return parsed.reply || parsed.response || parsed.message || parsed.answer || data
      } catch {
        return data
      }
    }
    if (typeof data === 'object' && data !== null) {
      return data.reply || data.response || data.message || data.answer || JSON.stringify(data)
    }
    return String(data)
  }

  const sendMessage = async (text) => {
    const q = (text || input).trim()
    if (!q || loading) return
    setInput('')
    inputRef.current?.focus()

    const userMsg = { role: 'user', content: q }
    setMessages(prev => [...prev, userMsg])
    setLoading(true)

    try {
      const res = await api.post('/ai/chat', {
        message: q,
        history: messages.slice(-6).map(m => ({ role: m.role, content: m.content }))
      })
      const reply = extractReply(res.data)
      setMessages(prev => [...prev, { role: 'assistant', content: reply }])
    } catch (err) {
      const status = err.response?.status
      const errMsg = status === 401
        ? 'Session expired. Please log in again.'
        : 'Something went wrong. Please try again.'
      setMessages(prev => [...prev, { role: 'assistant', content: errMsg, isError: true }])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const clearChat = () => {
    setMessages([{
      role: 'assistant',
      content: "Chat cleared. How can I help you with your government career today?",
    }])
  }

  return (
    <Layout>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="section-title flex items-center gap-2">
            <Sparkles size={22} className="text-govblue" /> AI Career Assistant
          </h1>
          <p className="text-gray-500 text-sm mt-1">Ask anything about government jobs, exams, eligibility and career guidance</p>
        </div>
        <button
          onClick={clearChat}
          className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-govblue border border-gray-200 hover:border-govblue px-3 py-1.5 rounded-lg transition-all"
        >
          <RefreshCw size={13} /> Clear
        </button>
      </div>

      <div className="flex flex-col bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
        style={{ height: 'calc(100vh - 210px)', minHeight: '520px' }}>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {messages.map((msg, i) => (
            <ChatBubble key={i} msg={msg} />
          ))}

          {loading && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-govblue-dark rounded-full flex items-center justify-center flex-shrink-0">
                <Bot size={15} className="text-white" />
              </div>
              <div className="bg-gray-50 border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3">
                <div className="flex gap-1.5 items-center h-5">
                  {[0, 150, 300].map(d => (
                    <span key={d} className="w-2 h-2 bg-govblue/50 rounded-full animate-bounce"
                      style={{ animationDelay: `${d}ms` }} />
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggestions — only shown at start */}
        {messages.length === 1 && (
          <div className="px-4 py-3 border-t border-gray-50 bg-gray-50/50">
            <p className="text-xs text-gray-400 mb-2 font-medium">Try asking:</p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map(s => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="text-xs bg-white text-govblue border border-govblue/20 px-3 py-1.5 rounded-lg hover:bg-govblue-light hover:border-govblue/40 transition-all font-medium shadow-sm"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="border-t border-gray-100 p-3 flex gap-2 items-end bg-white">
          <textarea
            ref={inputRef}
            rows={1}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about SSC, UPSC, IBPS, eligibility, salary..."
            className="flex-1 resize-none input-field py-2.5 text-sm leading-snug"
            style={{ maxHeight: '120px' }}
          />
          <button
            onClick={() => sendMessage()}
            disabled={!input.trim() || loading}
            className="w-10 h-10 bg-govblue hover:bg-govblue-dark disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl flex items-center justify-center transition-all flex-shrink-0 shadow-sm"
          >
            <Send size={15} />
          </button>
        </div>
      </div>
    </Layout>
  )
}

function ChatBubble({ msg }) {
  const isUser = msg.role === 'user'
  return (
    <div className={clsx('flex items-start gap-3 chat-bubble', isUser && 'flex-row-reverse')}>
      <div className={clsx(
        'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm',
        isUser ? 'bg-govblue' : 'bg-govblue-dark'
      )}>
        {isUser
          ? <User size={14} className="text-white" />
          : <Bot size={14} className="text-white" />}
      </div>
      <div className={clsx(
        'max-w-[82%] px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap rounded-2xl shadow-sm',
        isUser
          ? 'bg-govblue text-white rounded-tr-sm'
          : msg.isError
            ? 'bg-red-50 text-red-700 border border-red-100 rounded-tl-sm'
            : 'bg-gray-50 text-gray-800 border border-gray-100 rounded-tl-sm'
      )}>
        {msg.content}
      </div>
    </div>
  )
}
