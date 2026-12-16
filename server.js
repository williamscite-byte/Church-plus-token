// Church+ Token Server
const express = require('express');
const { AccessToken } = require('livekit-server-sdk');
const app = express();
app.use(express.json());

// PASTE YOUR NEW KEYS HERE - from LiveKit Settings > API Keys
const API_KEY = 'APIN9qhAvCjjUR7';
const API_SECRET = '9YpUfmEVePdBQnLFPabM0ynRfEYuBex0e0CJ5dMXf6WD';
const LIVEKIT_URL = 'https://church-2nqf4d.sandbox.livekit.io';

app.post('/get-token', (req, res) => {
  const { room, username, role } = req.body;
  const at = new AccessToken(API_KEY, API_SECRET, { identity: username });
  at.addGrant({
    roomJoin: true,
    room: room,
    canPublish: role !== 'viewer',
    canSubscribe: true
  });
  if (role === 'pastor') {
    at.addGrant({ roomAdmin: true });
  }
  res.json({ token: at.toJwt(), url: LIVEKIT_URL });
});

app.listen(3000, () => console.log('Church+ Token Server running on 3000'));