const express = require('express');
const cors = require('cors');
const { AccessToken } = require('livekit-server-sdk');

const app = express();
app.use(cors());
app.use(express.json());

const API_KEY = 'PASTE_YOUR_NEW_LIVEKIT_KEY_HERE';
const API_SECRET = 'PASTE_YOUR_NEW_LIVEKIT_SECRET_HERE';
const LIVEKIT_URL = 'wss://church-858ps8d9.livekit.cloud';

app.get('/', (req, res) => {
  res.send('Church+ Token Server is Live!');
});

// For your Flutter app - POST /get-token
app.post('/get-token', async (req, res) => {
  const room = req.body.room || 'sunday-service';
  const name = req.body.username || req.body.name || 'guest';

  const at = new AccessToken(API_KEY, API_SECRET, {
    identity: name,
    ttl: '24h',
  });
  at.addGrant({
    roomJoin: true,
    room: room,
    canPublish: true,
    canSubscribe: true,
    canPublishData: true,
  });

  const token = await at.toJwt();
  res.json({ token, url: LIVEKIT_URL });
});

// Also keep GET /token for testing in browser
app.get('/token', async (req, res) => {
  const room = req.query.room || 'sunday-service';
  const name = req.query.name || 'guest';
  const at = new AccessToken(API_KEY, API_SECRET, { identity: name, ttl: '24h' });
  at.addGrant({ roomJoin: true, room: room, canPublish: true, canSubscribe: true, canPublishData: true });
  const token = await at.toJwt();
  res.json({ token, url: LIVEKIT_URL });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Running on ' + PORT));
