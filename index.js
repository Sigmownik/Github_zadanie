const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Serwer Dominik Wojciechowski działa');
});

app.listen(port, () => console.log(`Serwer działa na porcie ${port}`));