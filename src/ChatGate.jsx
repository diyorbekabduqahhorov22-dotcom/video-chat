import React, { useState } from 'react';

export default function ChatGate({ onEnter }) {
    const [username, setUsername] = useState('');
    const [room, setRoom] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (username.trim() && room.trim()) {
            onEnter({ username, room });
        }
    };

    return (
        <div className="gate-container">
            <form onSubmit={handleSubmit} className="gate-form">
                <h2>Chatga Kirish</h2>
                <input 
                    type="text" 
                    placeholder="Ismingizni yozing..." 
                    value={username} 
                    onChange={(e) => setUsername(e.target.value)} 
                    required 
                />
                <input 
                    type="text" 
                    placeholder="Xona paroli (masalan: 1234)" 
                    value={room} 
                    onChange={(e) => setRoom(e.target.value)} 
                    required 
                />
                <button type="submit">Kirish</button>
            </form>
        </div>
    );
}