const express = require('express');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;  
app.post('/data', (req, res) => {
  res.send('Data received securely!');
});

app.get('/', (req, res) => {
  res.send('Welcome to the Secure and Robust Backend API!');
});

app.put('/update', (req, res) => {
  res.send('Update successful!');
});

app.delete('/delete', (req, res) => {
  res.send('Delete successful!');
});     
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});     

module.exports = app;   
