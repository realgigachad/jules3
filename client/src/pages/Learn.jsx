import React, { useState, useEffect, useRef } from 'react';
import { useMorseInput } from '../hooks/useMorseInput';
import { MorseAudioPlayer } from '../utils/morseAudio';
import { textToMorse, morseToText } from '../utils/morseConverter';
import { useAuth } from '../context/AuthContext';
import { MORSE_CODE_DICT } from '../utils/morseConstants';

const audioPlayer = new MorseAudioPlayer();

const Lesson = ({ target, type, onComplete }) => {
  const [userInput, setUserInput] = useState('');
  const [feedback, setFeedback] = useState(''); // 'correct', 'incorrect', ''
  const [targetMorse, setTargetMorse] = useState('');

  useEffect(() => {
    if (type === 'letter') {
      setTargetMorse(MORSE_CODE_DICT[target] || '');
    } else {
      setTargetMorse(textToMorse(target));
    }
    setUserInput('');
    setFeedback('');
  }, [target, type]);

  const handleCharComplete = (charMorse) => {
    setUserInput(prev => {
       // Logic: In letter mode, we expect exact match immediately.
       // In word mode, we accumulate.
       return prev + charMorse + ' ';
    });
  };

  // We use a customized input hook that updates 'userInput'
  const { currentSequence, handlePressStart, handlePressEnd } = useMorseInput(
      (seq) => {
          // When a character is finished (gap detected)
          const newTotal = userInput + seq;
          // Check if we matched the target
          if (type === 'letter') {
              if (seq === targetMorse) {
                  setFeedback('correct');
                  audioPlayer.playTone(100); // Success beep
                  setTimeout(onComplete, 1000);
              } else {
                  setFeedback('incorrect');
                  setTimeout(() => setUserInput(''), 500);
              }
          } else {
             // Word logic: check if prefix matches, etc.
             // For MVP simplicity, let's just update state and let user see.
             setUserInput(prev => prev + seq + ' ');
          }
      },
      () => {
          // Word gap
          setUserInput(prev => prev + '/ ');
      }
  );

  // Check word completion
  useEffect(() => {
      if (type === 'word') {
          const normalizedInput = userInput.trim();
          const normalizedTarget = targetMorse.trim();
          if (normalizedInput === normalizedTarget) {
               setFeedback('correct');
               setTimeout(onComplete, 1000);
          } else if (normalizedTarget.startsWith(normalizedInput)) {
              // still going good
              setFeedback('');
          } else {
              // Wrong path
               setFeedback('incorrect');
          }
      }
  }, [userInput, targetMorse, type, onComplete]);


  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <h2>Translate: {target}</h2>
      <button onClick={() => audioPlayer.playMessage(targetMorse)}>Play Sound 🔊</button>

      <div style={{ fontSize: '2rem', margin: '2rem' }}>
        {userInput}
        <span style={{color: 'grey'}}>{currentSequence}</span>
      </div>

      <div
        className={`input-area ${feedback}`}
        onMouseDown={handlePressStart}
        onMouseUp={handlePressEnd}
        onMouseLeave={handlePressEnd}
        onTouchStart={handlePressStart}
        onTouchEnd={handlePressEnd}
        style={{
            width: '200px',
            height: '200px',
            borderRadius: '50%',
            backgroundColor: feedback === 'correct' ? 'green' : feedback === 'incorrect' ? 'red' : 'var(--primary-color)',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            userSelect: 'none'
        }}
      >
        <span style={{fontSize: '1.5rem', color: 'white'}}>TAP / HOLD</span>
      </div>
      <p>Target: {targetMorse}</p>
    </div>
  );
};

const Learn = () => {
  const { user, refreshProfile } = useAuth();
  const [lessonIndex, setLessonIndex] = useState(0);
  const [mode, setMode] = useState('letters'); // 'letters' or 'words'

  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'S', 'O', 'H']; // Simplified set
  const WORDS = ['SOS', 'HELLO', 'HI', 'BAD'];

  const currentTarget = mode === 'letters' ? LETTERS[lessonIndex % LETTERS.length] : WORDS[lessonIndex % WORDS.length];

  const handleComplete = async () => {
    // Grant XP
    if (user) {
        await fetch(`http://localhost:3001/api/user/${user.id}/reward`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ xp: 10, currency: 5 })
        });
        refreshProfile();
    }
    setLessonIndex(prev => prev + 1);
  };

  return (
    <div>
      <div style={{marginBottom: '1rem'}}>
          <button onClick={() => setMode('letters')} disabled={mode === 'letters'}>Letters</button>
          <button onClick={() => setMode('words')} disabled={mode === 'words'}>Words</button>
      </div>
      <Lesson
        key={`${mode}-${lessonIndex}`} // Reset state on new lesson
        target={currentTarget}
        type={mode === 'letters' ? 'letter' : 'word'}
        onComplete={handleComplete}
      />
    </div>
  );
};

export default Learn;
