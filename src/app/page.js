'use client'; // This component runs in the browser

import { useEffect, useState } from 'react';
import axios from 'axios';
import createEcho from '@/lib/echo';

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [status, setStatus] = useState('Disconnected');

  // ⚠️ PASTE YOUR TOKEN HERE FOR TESTING
  const TOKEN = "1|NC9zi7dBHUpDahqF41dsYMlzZr7kOO4up56dO8Jab805f746"; 
  const CONVERSATION_ID = "019c51d8-9d7e-72f9-a1f9-f0ad4b98ce47"; 

  useEffect(() => {
    // 1. Fetch Initial History
    axios.get(`http://localhost:8000/api/conversations/${CONVERSATION_ID}`, {
        headers: { Authorization: `Bearer ${TOKEN}` }
    })
    .then(response => {
        setMessages(response.data.messages);
    });

    // 2. Connect to Real-Time
    const echo = createEcho(TOKEN);
    
    echo.private(`conversation.${CONVERSATION_ID}`)
      .listen('.message.sent', (e) => {
          console.log('Real-Time Event:', e);
          // Add the new message to the list smoothly
          setMessages(current => [e.message, ...current]);
          setStatus('Connected & Listening');
      })
      .error((err) => {
          console.error('Socket Error:', err);
          setStatus('Connection Failed');
      });

    return () => echo.disconnect();
  }, []);

  return (
    <main className="p-10 max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Lintel Chat</h1>
        <span className={`px-3 py-1 rounded text-sm ${status.includes('Connected') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {status}
        </span>
      </div>

      <div className="border rounded-lg p-4 h-96 overflow-y-auto bg-gray-50 flex flex-col-reverse gap-3">
        {messages.map((msg) => (
          <div key={msg.id} className={`p-3 rounded-lg max-w-[80%] ${msg.sender === 'agent' ? 'ml-auto bg-blue-500 text-white' : 'bg-white border'}`}>
            <p>{msg.content}</p>
            <span className="text-xs opacity-70 mt-1 block">{msg.time}</span>
          </div>
        ))}
      </div>
    </main>
  );
}