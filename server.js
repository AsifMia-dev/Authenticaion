const app = require('./src/app/app');
const http = require('http');

const connectDb = require('./src/db/db');

const connectionString = "mongodb://localhost:27017/testDB";


const server = http.createServer(app);

connectDb(connectionString,
      {
            serverSelectionTimeoutMS: 15000
      }
      ).then(() => {
            console.log('Database connected');

            server.listen(4444,() => {
            console.log('Server running on port 4444');
            })
            
      }).catch((e) => {
            console.log(e);
      });
