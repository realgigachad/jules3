import { useState, useRef, useCallback } from 'react';

export const useMorseInput = (onCharComplete, onWordComplete) => {
  const [currentSequence, setCurrentSequence] = useState('');
  const startTimeRef = useRef(null);
  const charTimerRef = useRef(null);
  const wordTimerRef = useRef(null);

  // Configurable timings (ms)
  const DOT_THRESHOLD = 250; // < 250ms = Dot, > 250ms = Dash
  const CHAR_GAP = 800;      // Wait 800ms to confirm character end
  const WORD_GAP = 2000;     // Wait 2000ms to confirm word end

  const handlePressStart = useCallback(() => {
    startTimeRef.current = Date.now();

    // Clear existing timers because user is inputting more symbols for the SAME character
    if (charTimerRef.current) clearTimeout(charTimerRef.current);
    if (wordTimerRef.current) clearTimeout(wordTimerRef.current);
  }, []);

  const handlePressEnd = useCallback(() => {
    if (!startTimeRef.current) return;
    const duration = Date.now() - startTimeRef.current;
    startTimeRef.current = null;

    const symbol = duration < DOT_THRESHOLD ? '.' : '-';

    // Update local state for UI feedback
    setCurrentSequence(prev => {
        const newSeq = prev + symbol;

        // Reset timers
        charTimerRef.current = setTimeout(() => {
            onCharComplete(newSeq);
            setCurrentSequence(''); // Reset for next character

            // Start word timer only after character is finished
            wordTimerRef.current = setTimeout(() => {
                if (onWordComplete) onWordComplete();
            }, WORD_GAP - CHAR_GAP); // Subtract because they run sequentially in this logic flow

        }, CHAR_GAP);

        return newSeq;
    });
  }, [onCharComplete, onWordComplete]);

  return {
    currentSequence,
    handlePressStart,
    handlePressEnd
  };
};
