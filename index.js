const express = require('express');
const routes = require('./routes');
const parse = require("./bodyParser");

const app = express();
const PORT = process.env.PORT || 5000;

parse(app);
routes(app);

app.listen(PORT, () => {
  console.log(`app listening on port ${PORT}`);
});