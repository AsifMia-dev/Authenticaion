const app = require('./src/app/app');
const http = require('http');

const server = http.createServer(app);

server.listen(4444,() => {
      console.log('Server running on port 4444');
})