require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());

const accountSid = process.env.TWILIO_ACCOUNT_SID || 'AC03d895deca3c9e9d2ff1cb1c92bf0940';
const authToken = process.env.TWILIO_AUTH_TOKEN || '[AuthToken]';
const fromNumber = process.env.TWILIO_FROM || '+13147102743';
const defaultTo = process.env.SOS_TO || '+917904568248';

const client = require('twilio')(accountSid, authToken);

app.use(express.static(path.join(__dirname, 'public')));

app.post('/sos', async (req, res) => {
  const to = req.body.to || defaultTo;
  const body = req.body.body || 'SOS! This is an emergency. Please respond.';

  try {
    const message = await client.messages.create({
      from: fromNumber,
      to,
      body
    });
    res.json({ ok: true, sid: message.sid });
  } catch (err) {
    console.error('Twilio error:', err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`SOS server listening on http://localhost:${port}`);
});
