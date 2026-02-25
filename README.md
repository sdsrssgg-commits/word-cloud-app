# Live Word Cloud for Classrooms

A real-time interactive word cloud for classroom use. The teacher displays the results screen (with a QR code), students scan and submit words from their phones, and a word cloud builds live on screen.

## How It Works

1. **Teacher** runs the app and opens the results page on a projector
2. **Students** scan the QR code with their phones
3. Students type their words and hit submit
4. The **word cloud updates in real time** on the teacher's screen
5. Teacher can reset and start a new round anytime

The app automatically creates a public URL (via Cloudflare tunnel) so students can participate from any network -- no need to be on the same Wi-Fi.

## Quick Start (non-technical)

**One-time setup:** Install [Node.js](https://nodejs.org/) -- click the big green "LTS" button and follow the installer.

**Then every time you want to use it:**
- **Mac:** Double-click `start.command`
- **Windows:** Double-click `start.bat`

A terminal window will open. Wait until you see the URL, then open it in your browser. Done!

## Quick Start (developer)

```bash
git clone https://github.com/sdsrssgg-commits/word-cloud-app.git
cd word-cloud-app
npm install
npm start
```

Open the URL shown in the terminal (e.g. `http://localhost:3000/results`) on your projector screen.

## Customize the Question

Edit the top of `server.js` -- only these 3 lines:

```js
const QUESTION = 'Your question here?';
const TITLE = 'Title shown on the word cloud screen';
const WORD_COUNT = 3;  // how many words each person submits
```

Restart the app after changing.

## Project Structure

```
word-cloud-app/
  start.command       # Double-click to start (Mac)
  start.bat           # Double-click to start (Windows)
  server.js           # Node.js server (Express + Socket.io)
  package.json
  public/
    index.html        # Student submission page (mobile-friendly)
    results.html      # Teacher display page (word cloud + QR code)
```

## Features

- Real-time word cloud via WebSocket (Socket.io)
- Auto-generated QR code for student access
- Cloudflare tunnel for public access (no signup needed)
- Mobile-optimized student form
- Reset button for multiple rounds
- Works in Chinese and English
- Zero database -- everything runs in memory

## Requirements

- Node.js 18+
- Internet connection (for the Cloudflare tunnel; local-only mode also works)

## License

MIT -- free to use, modify, and share.
