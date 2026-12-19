import { useState } from 'react'

export default function App() {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<string[]>([])

  function sendMessage() {
    if (!message.trim()) return
    setMessages([...messages, message])
    setMessage('')
  }

  return (
    <div dir="rtl" style={{
      minHeight: '100vh',
      background: '#101827',
      color: 'white',
      fontFamily: 'Tahoma, sans-serif',
      padding: '25px'
    }}>
      <h1 style={{ color: '#60a5fa' }}>💬 حسین‌چت</h1>
      <p>پیام‌رسان اختصاصی حسین</p>

      <div style={{
        maxWidth: '650px',
        margin: '30px auto',
        background: '#1e293b',
        borderRadius: '16px',
        padding: '20px'
      }}>
        <h3>گفت‌وگوی من</h3>

        <div style={{ minHeight: '250px' }}>
          {messages.map((item, index) => (
            <p key={index} style={{
              background: '#2563eb',
              padding: '12px',
              borderRadius: '12px',
              width: 'fit-content',
              maxWidth: '90%'
            }}>
              {item}
            </p>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="پیامت را بنویس..."
            style={{
              flex: 1,
              padding: '14px',
              borderRadius: '10px',
              border: 'none'
            }}
          />
          <button onClick={sendMessage} style={{
            background: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            padding: '12px 20px',
            cursor: 'pointer'
          }}>
            ارسال
          </button>
        </div>
      </div>
    </div>
  )
}
