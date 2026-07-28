import React, { useState } from 'react';

export default function ChatRoom({ name, onLeave }) {
    const [messages, setMessages] = useState([
        { user: "Tizim", text: `Xush kelibsiz, ${name.username}! "${name.room}" xonasiga ulandingiz.` }
    ]);
    const [text, setText] = useState('');

    const sendMessage = (e) => {
        e.preventDefault();
        if (text.trim()) {
            setMessages(prev => [...prev, { user: name.username, text }]);
            setText('');
        }
    };

    return (
        <div className="room-container">
            <div className="room-header">
                <h3>Xona: {name.room}</h3>
                <button onClick={onLeave} className="leave-btn">Chiqish</button>
            </div>
            <div className="messages-box">
                {messages.map((msg, index) => (
                    <div key={index} className={`message ${msg.user === name.username ? 'my-message' : ''}`}>
                        <strong>{msg.user}: </strong>
                        <span>{msg.text}</span>
                    </div>
                ))}
            </div>
            <form onSubmit={sendMessage} className="send-form">
                <input 
                    type="text" 
                    placeholder="Xabar yozing..." 
                    value={text} 
                    onChange={(e) => setText(e.target.value)} 
                />
                <button type="submit">Yuborish</button>
            </form>
        </div>
    );
}