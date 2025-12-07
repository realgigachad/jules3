import React, { useState, useEffect, useRef } from 'react';
import { useMorseInput } from '../hooks/useMorseInput';
import { MorseAudioPlayer } from '../utils/morseAudio';
import { textToMorse, morseToText } from '../utils/morseConverter';

const audioPlayer = new MorseAudioPlayer();

const BOT_RESPONSES = [
    "HELLO HUMAN",
    "NICE TO MEET YOU",
    "I AM A ROBOT",
    "MORSE IS FUN",
    "BEEP BOOP BEEP"
];

const Chat = () => {
    const [messages, setMessages] = useState([{
        sender: 'bot',
        text: 'WELCOME TO MORSE CHAT',
        morse: textToMorse('WELCOME TO MORSE CHAT')
    }]);
    const [userInput, setUserInput] = useState('');
    const [showText, setShowText] = useState(true);
    const [showMorse, setShowMorse] = useState(true);
    const [playAudio, setPlayAudio] = useState(true);

    const { currentSequence, handlePressStart, handlePressEnd } = useMorseInput(
        (seq) => {
            // Char complete
            setUserInput(prev => prev + seq + ' ');
        },
        () => {
            // Word complete
            setUserInput(prev => prev + '/ ');
        }
    );

    const sendMessage = () => {
        if (!userInput.trim()) return;

        const text = morseToText(userInput);
        const userMsg = {
            sender: 'user',
            text: text,
            morse: userInput
        };
        setMessages(prev => [...prev, userMsg]);
        setUserInput('');

        // Bot Reply Logic
        setTimeout(async () => {
            const randomResponse = BOT_RESPONSES[Math.floor(Math.random() * BOT_RESPONSES.length)];
            const botMorse = textToMorse(randomResponse);

            const botMsg = {
                sender: 'bot',
                text: randomResponse,
                morse: botMorse
            };
            setMessages(prev => [...prev, botMsg]);

            if (playAudio) {
                await audioPlayer.playMessage(botMorse);
            }
        }, 1000);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '80vh' }}>
            <div style={{ marginBottom: '1rem', borderBottom: '1px solid #ccc', paddingBottom: '0.5rem' }}>
                <label><input type="checkbox" checked={showText} onChange={e => setShowText(e.target.checked)} /> Show Text</label>
                <label style={{ marginLeft: '1rem' }}><input type="checkbox" checked={showMorse} onChange={e => setShowMorse(e.target.checked)} /> Show Morse</label>
                <label style={{ marginLeft: '1rem' }}><input type="checkbox" checked={playAudio} onChange={e => setPlayAudio(e.target.checked)} /> Audio</label>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', border: '1px solid #ccc', padding: '1rem', marginBottom: '1rem' }}>
                {messages.map((msg, i) => (
                    <div key={i} style={{
                        textAlign: msg.sender === 'user' ? 'right' : 'left',
                        margin: '0.5rem 0',
                        padding: '0.5rem',
                        backgroundColor: msg.sender === 'user' ? 'var(--primary-color)' : 'var(--secondary-color)',
                        borderRadius: '8px',
                        color: msg.sender === 'user' ? 'white' : 'inherit'
                    }}>
                        {showText && <div style={{fontWeight: 'bold'}}>{msg.text}</div>}
                        {showMorse && <div style={{fontFamily: 'monospace'}}>{msg.morse}</div>}
                        {msg.sender === 'bot' && <button onClick={() => audioPlayer.playMessage(msg.morse)}>🔊</button>}
                    </div>
                ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div
                    className="morse-pad"
                    onMouseDown={handlePressStart}
                    onMouseUp={handlePressEnd}
                    onMouseLeave={handlePressEnd}
                    onTouchStart={handlePressStart}
                    onTouchEnd={handlePressEnd}
                    style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--primary-color)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        cursor: 'pointer',
                        userSelect: 'none'
                    }}
                >
                    TAP
                </div>
                <div style={{ flex: 1, border: '1px solid #ccc', padding: '0.5rem', minHeight: '40px' }}>
                    {userInput} <span style={{color: 'gray'}}>{currentSequence}</span>
                </div>
                <button onClick={sendMessage} style={{ padding: '1rem' }}>SEND</button>
            </div>
        </div>
    );
};

export default Chat;
