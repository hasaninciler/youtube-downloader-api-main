const { logEvent } = require('./logger');

const errorLogger = (err, req, res, next) => {
    logEvent({
        method: req.method,
        url: req.url,
        ip: req.headers['x-forwarded-for'] || req.socket.remoteAddress,
        statusCode: 500,
        error: err.message,
    });

    res.status(500).json({ error: 'Error.' });
};

module.exports = errorLogger;
