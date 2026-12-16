// Church+ Token Server
const express = require('express');
const cors = require('cors');
const { AccessToken } = require('livekit-server-sdk');
const app = express();
app.use(cors());
app.use(express.json());

// PASTE YOUR NEW KEYS HERE - from LiveKit
const API_KEY = 'APIPaphw7SLSha5';
const API_SECRET = 'XKwnaffxzwBk0Rejy6f66zugwW97fi8vpvqgfprzTrxM';
const LIVEKIT_URL = 'wss://church-858ps8d9.livekit.cloud';

app.post('/get-token', (req, res) => {
  const { room, username, role } = req.body;
  const at = new AccessToken(API_KEY, API_SECRET, {
    identity: username,
    ttl: '24h'
  });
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

app.get('/', (req, res) => {
  res.send('Church+ Token Server is Live!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('Server running on port ' + PORT);
});
