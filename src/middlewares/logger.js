const fs = require('fs');
const path = require('path');
const axios = require('axios');

const logFilePath = path.resolve(__dirname, 'security_logs.json');
const discordWebhookUrl = '';

const sendDiscordNotification = async (message) => {
    try {
        await axios.post(discordWebhookUrl, { content: message });
    } catch (error) {
        console.error('Failed to send Discord notification:', error);
    }
};

const logEvent = (event) => {
    const logEntry = {
        timestamp: new Date().toISOString(),
        ...event,
    };

    fs.appendFile(logFilePath, JSON.stringify(logEntry) + '\n', (err) => {
        if (err) {
            console.error('Failed to write log entry:', err);
        } else {
            sendDiscordNotification(`Log: ${JSON.stringify(logEntry)}`);
        }
    });
};

module.exports = { logEvent };
