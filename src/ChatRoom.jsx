import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';

// Server manzili (agar localda sinasangiz localhost, internetga chiqarsangiz server manzili bo'ladi)
const socket = io.connect('https://sizning-server-manzilingiz.onrender.com');

export default function ChatRoom({ name, onLeave }) {
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState('');

    useEffect(() => {
        socket.emit('join_room', name.room);

        socket.on('receive_message', (data) => {
            setMessages(prev => [...prev, data]);
        });

        return () => {
            socket.off('receive_message');
        };
    }, [name.room]);

    const sendMessage = async (e) => {
        e.preventDefault();
        if (text.trim()) {
            const messageData = {
                room: name.room,
                user: name.username,
                text: text,
            };

            await socket.emit('send_message', messageData);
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