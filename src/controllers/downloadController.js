const { downloadAudio, getVideoInfo } = require('../services/downloadService');

const download = (req, res) => {
    const { url, format } = req.query;

    const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.?be)\/.+$/;
    if (!url || !youtubeRegex.test(url)) {
        return res.status(400).json({ error: 'Please provide a valid YouTube URL.' });
    }

    if (format === 'mp3') {
        downloadAudio(url, res);
    } else {
        return res.status(400).json({ error: 'Invalid file format specified.\nOnly mp3 is supported.' });
    }
};

const info = (req, res) => {
    const { url } = req.query;

    const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.?be)\/.+$/;
    if (!url || !youtubeRegex.test(url)) {
        return res.status(400).json({ error: 'You can only use a valid YouTube URL.' });
    }

    getVideoInfo(url, res);
};

module.exports = { download, info };
