# MorseLingo

A Duolingo-inspired Morse Code learning application.

## Features

- **Learn Mode:** Learn letters and words with visual and audio feedback.
- **Practice Mode:**
    - Chat with a Morse Bot.
    - Mini-Browser Proxy to read websites in Morse Code.
- **Store & Profile:** Earn virtual currency (Coins) and XP. Buy Themes and Audio Skins.

## Tech Stack

- **Frontend:** React, Vite, Styled Components
- **Backend:** Node.js, Express, SQLite, Sequelize
- **Tools:** Playwright (for verification), Jest (for testing)

## Setup & Run

1. **Install Dependencies:**
   ```bash
   npm install
   cd client && npm install
   cd server && npm install
   ```

2. **Start the App:**
   From the root directory:
   ```bash
   npm start
   ```
   This runs both client (http://localhost:5173) and server (http://localhost:3001) concurrently.

3. **Testing:**
   - Backend Tests: `cd server && npm test`
   - Frontend Logic Tests: `node client/src/utils/morseConverter.test.js`

## Manual Testing Guide

1. **Register/Login:**
   - Go to Login page.
   - Sign up with a username/password.
   - You start with 0 Coins/XP and default items.

2. **Learn:**
   - Complete a lesson (tap the green button to match the Morse code).
   - Success grants 10 XP and 5 Coins.

3. **Store:**
   - Go to Store.
   - Buy a Theme or Audio Pack (if you have enough coins).

4. **Profile:**
   - View your stats.
   - Equip a new Theme (changes colors) or Audio Pack (changes beep sound).

5. **Practice:**
   - **Chat:** Type Morse code (tap button or spacebar). Wait for bot response.
   - **Web Reader:** Enter a URL (e.g., `https://example.com`). Click text to hear it beeped out.

## Notes

- The Mini-Browser uses a backend proxy to fetch HTML. Some complex sites may not render perfectly.
- Audio requires user interaction (click/tap) to start due to browser policies.
