import React, { useState, useRef, useEffect } from 'react';
import { MorseAudioPlayer } from '../utils/morseAudio';
import { textToMorse } from '../utils/morseConverter';

const audioPlayer = new MorseAudioPlayer();

const MiniBrowser = () => {
    const [url, setUrl] = useState('https://example.com');
    const [htmlContent, setHtmlContent] = useState('');
    const [loading, setLoading] = useState(false);
    const contentRef = useRef(null);

    const fetchUrl = async () => {
        setLoading(true);
        try {
            const res = await fetch(`http://localhost:3001/api/proxy?url=${encodeURIComponent(url)}`);
            const html = await res.text();
            setHtmlContent(html);
        } catch (e) {
            setHtmlContent('<p>Error loading page</p>');
        }
        setLoading(false);
    };

    // Handle Hover to Play Audio
    useEffect(() => {
        const container = contentRef.current;
        if (!container) return;

        const handleMouseOver = (e) => {
            // Find the closest text node or element containing text
            // This is a bit tricky. We'll look for the target element's text.
            if (e.target.innerText) {
                // Get the word under cursor? Hard.
                // Let's just read the text content of the hovered block element (p, h1, div, span)
                // Limiting to small blocks to avoid reading whole page
                const tag = e.target.tagName.toLowerCase();
                if (['p', 'h1', 'h2', 'h3', 'span', 'a', 'li'].includes(tag)) {
                    const text = e.target.innerText.trim();
                    // Limit length
                    if (text && text.length < 100) {
                        // Debounce or stop previous?
                        // For now, just play.
                        const morse = textToMorse(text);
                        // audioPlayer.playMessage(morse); // This might be too chaotic if user moves fast.
                        // Ideally, we highlight the word and play.
                    }
                }
            }
        };

        // Better approach: Tokenize text nodes into spans on load.
        // But that's complex for sanitized HTML string.

        // Simplified Interaction: Click to Read
        const handleClick = async (e) => {
            e.preventDefault(); // Prevent link navigation
             const text = e.target.innerText;
             if (text) {
                 console.log("Reading:", text);
                 const morse = textToMorse(text);
                 await audioPlayer.playMessage(morse);
             }
        };

        container.addEventListener('click', handleClick);
        return () => container.removeEventListener('click', handleClick);
    }, [htmlContent]);

    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem' }}>
                <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    style={{ flex: 1, padding: '0.5rem' }}
                    placeholder="https://..."
                />
                <button onClick={fetchUrl} disabled={loading}>Go</button>
            </div>

            <div style={{ flex: 1, border: '1px solid #ccc', padding: '1rem', overflow: 'auto', position: 'relative' }}>
                 {loading && <div style={{position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(255,255,255,0.8)', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>Loading...</div>}

                 <div
                    ref={contentRef}
                    dangerouslySetInnerHTML={{ __html: htmlContent }}
                    className="proxy-content"
                 />
            </div>
            <p style={{fontSize: '0.8rem', color: 'gray'}}>* Click on any text to hear it in Morse Code. Links are disabled.</p>
        </div>
    );
};

export default MiniBrowser;
