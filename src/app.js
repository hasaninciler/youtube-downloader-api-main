const express = require('express');
const { download, info } = require('./controllers/downloadController');
const requestLogger = require('./middlewares/requestLogger');
const errorLogger = require('./middlewares/errorLogger');

const app = express();
const port = 3000;
app.use(requestLogger);
app.get('/api/download', download);
app.get('/api/info', info);
app.use(errorLogger); 
app.listen(port, () => {
    console.log(`Api is working`);
});
