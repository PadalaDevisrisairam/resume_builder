const express = require('express')
const app = express()
const port = 5000

const mongoose = require('mongoose');
const url = 'mongodb+srv://sairam:Devi+123@cluster0.intc3b6.mongodb.net/resumebuilder?appName=Cluster0'; // use your actual cloud URL
mongoose.connect(url)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.log('MongoDB connection error:', err));

app.use(express.json())
app.use((req,res,next)=>{
  res.setHeader("Access-Control-Allow-Origin","http://localhost:3000");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept"
  );
  next();
})

app.get('/', (req, res) => {
  res.send('i am the backend and i am running buddy you dont worry')
})

app.use('/api',require("./Routes/Router"));
app.use('/api',require("./Routes/loginroute"));
app.use('/api', require('./Routes/resumeformroute'));
app.use('/api', require('./Routes/signuproute'));
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})