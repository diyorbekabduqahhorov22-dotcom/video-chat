import { useState } from 'react';
import ChatGate from './ChatGate';
import ChatRoom from './ChatRoom';
import './App.css';

export default function App() {
    const [name, setName] = useState(null);

    if (!name) {
        return <ChatGate onEnter={(enteredData) => setName(enteredData)} />;
    }

    return <ChatRoom name={name} onLeave={() => setName(null)} />;
}