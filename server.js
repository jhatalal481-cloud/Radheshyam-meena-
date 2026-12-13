const express = require('express');
const axios = require('axios');
const fs = require('fs');
const app = express();

app.set('trust proxy', true);
app.use(express.json());
app.use(express.static('public'));

const BOT_TOKEN = '9287101085:AAEbZFDwUzKxYuspz_M9dOaTGUf-avzGgFA';
const CHANNEL_ID = '-1002019533448';
const TELEGRAM_API = 'https://api.telegram.org/bot' + BOT_TOKEN;

const DATA_FILE = './data.json';
let stats = { views: 0, clicks: 0, joined: 0, left: 0, budget: 0, spent: 0, members: [] };

const viewedIPs = new Set();
const clickedIPs = new Map();

if (fs.existsSync(DATA_FILE)) {
  stats = JSON.parse(fs.readFileSync(DATA_FILE));
  if (!stats.members) stats.members = [];
}
function saveData() {
  fs.writeFileSync(DATA_FILE, JSON.stringify(stats));
}

function getTodayDate() {
  const d = new Date();
  return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`;
}

function getClientIP(req) {
  return (req.headers['x-forwarded-for'] || req.ip || '').split(',')[0].trim();
}

function isBotRequest(req) {
  const ua = (req.headers['user-agent'] || '').toLowerCase();
  return !ua || /bot|crawler|spider|facebookexternalhit|facebot|slurp|mediapartners|headless|phantom|selenium|curl|wget|python/i.test(ua);
}

app.post('/api/view', (req, res) => {
  if (isBotRequest(req)) return res.json({ ok: false });
  const ip = getClientIP(req);
  if (ip && !viewedIPs.has(ip)) {
    viewedIPs.add(ip);
    stats.views++;
    saveData();
  }
  res.json({ ok: true });
});

app.post('/api/click', async (req, res) => {
  if (isBotRequest(req)) return res.status(403).json({ error: 'Bot blocked' });
  const ip = getClientIP(req);

  if (ip && clickedIPs.has(ip)) {
    return res.json({ link: clickedIPs.get(ip) });
  }

  try {
    const response = await axios.post(TELEGRAM_API + '/createChatInviteLink', {
      chat_id: CHANNEL_ID,
      creates_join_request: true
    });
    const inviteLink = response.data.result.invite_link;
    if (ip) clickedIPs.set(ip, inviteLink);
    stats.clicks++;
    saveData();
    res.json({ link: inviteLink });
  } catch (err) {
    res.status(500).json({ error: 'Bot ko Channel me Admin banayein' });
  }
});

app.post('/api/approve-user', async (req, res) => {
  const { userId } = req.body;
  try {
    await axios.post(TELEGRAM_API + '/approveChatJoinRequest', {
      chat_id: CHANNEL_ID,
      user_id: userId
    });
    const m = stats.members.find(x => x.id === userId && x.status === 'Pending');
    if (m) {
      m.status = 'Active';
      m.joinedDate = getTodayDate();
      stats.joined++;
      saveData();
    }
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: 'Approve nahi ho paya' });
  }
});

app.post('/webhook', async (req, res) => {
  if (req.body.chat_join_request) {
    const reqData = req.body.chat_join_request;
    const user = reqData.from;
    const fullName = [user.first_name, user.last_name].filter(Boolean).join(' ') || user.username || 'User';
    
    const exists = stats.members.find(m => m.id === user.id && (m.status === 'Pending' || m.status === 'Active'));
    if (!exists) {
      stats.members.unshift({
        id: user.id,
        name: fullName,
        joinedDate: getTodayDate(),
        leftDate: '-',
        status: 'Pending'
      });
      saveData();
    }
  }

  const member = req.body.chat_member;
  if (member) {
    const oldS = member.old_chat_member.status;
    const newS = member.new_chat_member.status;
    const user = member.new_chat_member.user;
    const fullName = [user.first_name, user.last_name].filter(Boolean).join(' ') || user.username || 'User';

    if (oldS !== 'member' && newS === 'member') {
      const pending = stats.members.find(m => m.id === user.id && m.status === 'Pending');
      if (pending) {
        pending.status = 'Active';
        pending.joinedDate = getTodayDate();
        stats.joined++;
      } else if (!stats.members.find(m => m.id === user.id && m.status === 'Active')) {
        stats.joined++;
        stats.members.unshift({ id: user.id, name: fullName, joinedDate: getTodayDate(), leftDate: '-', status: 'Active' });
      }
      saveData();
    } else if (oldS === 'member' && (newS === 'left' || newS === 'kicked')) {
      stats.left++;
      const existing = stats.members.find(m => m.id === user.id && m.status === 'Active');
      if (existing) {
        existing.leftDate = getTodayDate();
        existing.status = 'Left';
      } else {
        stats.members.unshift({ id: user.id, name: fullName, joinedDate: '-', leftDate: getTodayDate(), status: 'Left' });
      }
      saveData();
    }
  }
  res.sendStatus(200);
});

app.post('/api/update-ad', (req, res) => {
  stats.budget = Number(req.body.budget) || 0;
  stats.spent = Number(req.body.spent) || 0;
  saveData();
  res.json({ ok: true });
});

app.get('/api/stats', (req, res) => {
  res.json(stats);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server started on port ' + PORT));
