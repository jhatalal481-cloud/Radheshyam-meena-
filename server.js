const express = require('express');
const axios = require('axios');
const fs = require('fs');
const app = express();

app.use(express.json());
app.use(express.static('public'));

const BOT_TOKEN = '9287101085:AAEbZFDwUzKxYuspz_M9dOaTGUf-avzGgFA';
const CHANNEL_ID = '-1002019533448';
const TELEGRAM_API = 'https://api.telegram.org/bot' + BOT_TOKEN;

const DATA_FILE = './data.json';
let stats = { views: 0, clicks: 0, joined: 0, left: 0, budget: 0, spent: 0 };

if (fs.existsSync(DATA_FILE)) {
  stats = JSON.parse(fs.readFileSync(DATA_FILE));
}
function saveData() {
  fs.writeFileSync(DATA_FILE, JSON.stringify(stats));
}

app.post('/api/view', (req, res) => {
  stats.views++;
  saveData();
  res.json({ ok: true });
});

app.post('/api/click', async (req, res) => {
  stats.clicks++;
  saveData();
  try {
    const response = await axios.post(TELEGRAM_API + '/createChatInviteLink', {
      chat_id: CHANNEL_ID,
      creates_join_request: true
    });
    res.json({ link: response.data.result.invite_link });
  } catch (err) {
    res.status(500).json({ error: 'Bot ko Channel me Admin banayein' });
  }
});

app.post('/webhook', async (req, res) => {
  // अब यहाँ Auto-Approve हटा दिया गया है, रिक्वेस्ट पेंडिंग रहेगी

  const member = req.body.chat_member;
  if (member) {
    const oldS = member.old_chat_member.status;
    const newS = member.new_chat_member.status;

    // जब आप खुद रिक्वेस्ट Approve करेंगे और यूज़र Member बनेगा, तब Joined बढ़ेगा
    if ((oldS === 'left' || oldS === 'kicked') && newS === 'member') {
      stats.joined++;
      saveData();
    } 
    // जब यूज़र चैनल छोड़ेगा, तब Left बढ़ेगा
    else if (oldS === 'member' && (newS === 'left' || newS === 'kicked')) {
      stats.left++;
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
