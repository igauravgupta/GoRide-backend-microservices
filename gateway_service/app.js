import express from 'express';
import proxy from 'express-http-proxy';

const app = express();

// Proxy to services
app.use('/auth', proxy('http://localhost:3001'));
app.use('/caption', proxy('http://localhost:3002'));
app.use('/ride', proxy('http://localhost:3003'));


app.listen(3000, () => {
  console.log('Gateway service running on port 3000');
});