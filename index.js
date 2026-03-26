const express = require('express');
const app = express();
const port = parseInt(process.env.PORT || '3000');

app.get('/', (_req, res) => res.json({ app: 'quikdb-test-express', status: 'ok', pid: process.pid }));
app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.listen(port, '0.0.0.0', () => console.log(`Express listening on :${port}`));
