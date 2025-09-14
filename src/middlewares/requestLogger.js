const { logEvent } = require('./logger');
const getIP = require('ipware')().get_ip; 

const requestLogger = (req, res, next) => {
    const { method, url } = req;
    const ipInfo = getIP(req);
    const ip = ipInfo?.clientIp ;

    logEvent({
        ip, 
        statusCode: res.statusCode,
    });

    next();
};

module.exports = requestLogger;
