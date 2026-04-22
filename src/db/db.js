const mongoose = require('mongoose');

mongoose.connect("mongodb://localhost:27017/testDB",{
      serverSelectionTimeoutMS:1000,
}).then(
      async () => {
            console.log("Database connected");
      }
).catch((e) => {
      console.log(e);
})