const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const QRCode = require('qrcode');
const os = require('os');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = 3000;

// ============================================================
// >>> 改题目只改这里 <<<
// ============================================================
const QUESTION = '看到"商业向善"，你首先想到的3个词是什么？';
const TITLE = '看到"商业向善"，你首先想到的词';  // 词云页面标题
const WORD_COUNT = 3;  // 每人填几个词
// ============================================================

// In-memory storage
const allWords = [];
let submissionCount = 0;
let publicUrl = null; // Set by tunnel or fallback to local IP

function getLocalIP() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

function getWordFrequencies() {
  const freq = {};
  for (const word of allWords) {
    const trimmed = word.trim();
    if (trimmed) {
      freq[trimmed] = (freq[trimmed] || 0) + 1;
    }
  }
  return freq;
}

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Config endpoint - pages fetch question from here
app.get('/api/config', (req, res) => {
  res.json({ question: QUESTION, title: TITLE, wordCount: WORD_COUNT });
});

// QR code endpoint
app.get('/api/qrcode', async (req, res) => {
  const url = publicUrl || `http://${getLocalIP()}:${PORT}/`;
  try {
    const dataUrl = await QRCode.toDataURL(url, {
      width: 400,
      margin: 2,
      color: { dark: '#000000', light: '#ffffff' }
    });
    res.json({ qrcode: dataUrl, url });
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate QR code' });
  }
});

// Results page route
app.get('/results', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'results.html'));
});

// Socket.io
io.on('connection', (socket) => {
  // Send current state to newly connected client
  socket.emit('word-update', {
    frequencies: getWordFrequencies(),
    totalSubmissions: submissionCount
  });

  // Reset button (teacher only, from results page)
  socket.on('reset', () => {
    allWords.length = 0;
    submissionCount = 0;
    io.emit('word-update', { frequencies: {}, totalSubmissions: 0 });
  });

  socket.on('submit-words', (words) => {
    if (!Array.isArray(words)) return;
    // Accept up to 3 non-empty words
    const cleaned = words
      .slice(0, 3)
      .map(w => String(w).trim())
      .filter(w => w.length > 0 && w.length <= 50);

    if (cleaned.length === 0) return;

    allWords.push(...cleaned);
    submissionCount++;

    // Broadcast updated frequencies to all clients
    io.emit('word-update', {
      frequencies: getWordFrequencies(),
      totalSubmissions: submissionCount
    });
  });
});

server.listen(PORT, '0.0.0.0', () => {
  const ip = getLocalIP();
  console.log(`\n  Word Cloud App is running!\n`);
  console.log(`  Local:   http://localhost:${PORT}/results`);
  console.log(`  Network: http://${ip}:${PORT}/results\n`);

  // Start Cloudflare tunnel for public access (no password, no signup)
  const { exec } = require('child_process');
  const tunnel = exec(`npx --yes cloudflared tunnel --url http://localhost:${PORT}`);
  tunnel.stderr.on('data', (data) => {
    const match = data.toString().match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/);
    if (match && !publicUrl) {
      publicUrl = match[0] + '/';
      console.log(`  Tunnel:  ${publicUrl}`);
      console.log(`  Students scan QR code → opens: ${publicUrl}\n`);
    }
  });
});
