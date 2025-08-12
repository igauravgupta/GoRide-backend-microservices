import http from 'http';
import app from './app.js';
const PORT = process.env.PORT || 3002;


const server = http.createServer(app);
server.listen(PORT, () => {
    console.log(`Caption Service running on port ${PORT}`);
});