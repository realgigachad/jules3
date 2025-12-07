import React, { useState } from 'react';
import Chat from '../components/Chat';
import MiniBrowser from '../components/MiniBrowser';

const Practice = () => {
    const [mode, setMode] = useState('chat'); // 'chat' or 'browser'

    return (
        <div>
            <div style={{ marginBottom: '1rem', display: 'flex', gap: '1rem' }}>
                <button
                    onClick={() => setMode('chat')}
                    style={{ fontWeight: mode === 'chat' ? 'bold' : 'normal' }}
                >
                    Chat Bot
                </button>
                <button
                    onClick={() => setMode('browser')}
                    style={{ fontWeight: mode === 'browser' ? 'bold' : 'normal' }}
                >
                    Web Reader
                </button>
            </div>

            {mode === 'chat' && <Chat />}
            {mode === 'browser' && <MiniBrowser />}
        </div>
    );
};

export default Practice;
