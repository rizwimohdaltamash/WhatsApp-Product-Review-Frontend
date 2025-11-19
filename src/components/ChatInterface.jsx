import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './ChatInterface.css';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000';

function ChatInterface() {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: '👋 Welcome! Send "Hi" to start submitting a product review.', time: new Date() }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [phoneNumber] = useState(() => `whatsapp:+${Date.now()}`);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = { sender: 'user', text: inputMessage, time: new Date() };
    setMessages(prev => [...prev, userMessage]);
    
    const messageToSend = inputMessage;
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await axios.post(
        `${API_BASE}/webhook/whatsapp`,
        new URLSearchParams({
          From: phoneNumber,
          Body: messageToSend
        }),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        }
      );

      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(response.data, 'text/xml');
      const botReply = xmlDoc.getElementsByTagName('Message')[0]?.textContent;

      if (botReply) {
        setTimeout(() => {
          setMessages(prev => [...prev, { sender: 'bot', text: botReply, time: new Date() }]);
          setIsLoading(false);
        }, 500);
      } else {
        setIsLoading(false);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages(prev => [...prev, { 
        sender: 'bot', 
        text: '❌ Sorry, there was an error. Please try again.',
        time: new Date()
      }]);
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="chat-interface">
        
      <div className="chat-container-wrapper">
        <div className="messages-container">
          <div className="messages-wrapper">
            {messages.map((msg, index) => (
              <div key={index} className={`message-row ${msg.sender}`}>
                <div className="message-content">
                  <div className={`message-bubble ${msg.sender}`}>
                    <p>{msg.text}</p>
                    <span className="message-time">{formatTime(msg.time)}</span>
                  </div>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="message-row bot">
                <div className="message-content">
                  <div className="message-bubble bot typing">
                    <span className="typing-dot"></span>
                    <span className="typing-dot"></span>
                    <span className="typing-dot"></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        <div className="input-container">
          <div className="input-wrapper">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message here..."
              disabled={isLoading}
              className="message-input"
            />
            <button 
              onClick={sendMessage} 
              disabled={isLoading || !inputMessage.trim()}
              className="send-button"
            >
              {isLoading ? (
                <span className="loading-spinner">⏳</span>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
     </div>
    
  );
}

export default ChatInterface;
