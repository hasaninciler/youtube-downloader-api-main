const ytdl = require('@distube/ytdl-core');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const { v4: uuidv4 } = require('uuid');
const axios = require('axios');

const webhookUrl = '';

const logToDiscord = async (message) => {
    try {
        await axios.post(webhookUrl, { content: message });
    } catch (error) {
        console.error('Failed to send Discord log:', error);
    }
};

const downloadAudio = async (url, res) => {
    const requestId = uuidv4();
    try {
        const dir = path.resolve(__dirname, '../../downloads');

        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir);
        }

        const info = await ytdl.getInfo(url);
        const videoTitle = info.videoDetails.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
        const uniqueID = uuidv4();
        const filePath = path.resolve(dir, `${videoTitle}_${uniqueID}.mp3`);
        const tempPath = path.resolve(dir, `${videoTitle}_${uniqueID}-temp.mp3`);

        await logToDiscord(`✅ [${requestId}] Request received: ${url}`);

        const stream = ytdl(url, { quality: 'highestaudio' });
        const fileStream = fs.createWriteStream(tempPath);

        stream.pipe(fileStream);

        stream.on('error', async (err) => {
            console.error('Stream error:', err);
            await logToDiscord(`❌ [${requestId}] Stream error: ${err.message}`);
            await redirectToRapidAPI(url, res, requestId);
        });

        fileStream.on('finish', () => {
            exec(`ffmpeg -i "${tempPath}" -codec:a libmp3lame -qscale:a 2 "${filePath}"`, async (error, stdout, stderr) => {
                if (error) {
                    console.error('Conversion error:', error);
                    await logToDiscord(`❌ [${requestId}] Conversion error: ${error.message}`);
                    return await redirectToRapidAPI(url, res, requestId);
                }

                exec(`ffmpeg -i "${filePath}" -af "volumedetect" -f null /dev/null`, async (err, stdout, stderr) => {
                    if (err) {
                        console.error('Volume check error:', err);
                        await logToDiscord(`❌ [${requestId}] Volume check error: ${err.message}`);
                        return await redirectToRapidAPI(url, res, requestId);
                    }

                    const volumeInfo = stderr.match(/max_volume: (-?\d+(\.\d+)?) dB/);
                    const maxVolume = volumeInfo ? parseFloat(volumeInfo[1]) : null;

                    if (maxVolume === null || maxVolume <= -50) {
                        console.log('Volume is too low, redirecting to RapidAPI...');
                        await logToDiscord(`⚠️ [${requestId}] Volume too low: ${maxVolume} dB`);
                        return await redirectToRapidAPI(url, res, requestId);
                    }

                    res.download(filePath, `${videoTitle}.mp3`, async (err) => {
                        if (err) {
                            if (err.message === 'Request aborted') {
                                console.log('User canceled the download.');
                                await logToDiscord(`⚠️ [${requestId}] User canceled the download.`);
                            } else {
                                console.error('File download failed:', err);
                                await logToDiscord(`❌ [${requestId}] File download failed: ${err.message}`);
                            }
                        } else {
                            await logToDiscord(`✅ [${requestId}] File downloaded successfully: ${videoTitle}.mp3`);
                        }
                        fs.unlinkSync(tempPath);
                        fs.unlinkSync(filePath);
                    });
                });
            });
        });

        fileStream.on('error', async (err) => {
            console.error('File write error:', err);
            await logToDiscord(`❌ [${requestId}] File write error: ${err.message}`);
            await redirectToRapidAPI(url, res, requestId);
        });
    } catch (error) {
        console.error('General error:', error);
        await logToDiscord(`❌ [${requestId}] General error: ${error.message}`);
        await redirectToRapidAPI(url, res, requestId);
    }
};

const getVideoInfo = async (url, res) => {
    try {
        const info = await ytdl.getInfo(url);
        res.json(info);
    } catch (error) {
        console.error('Info error:', error);
        await logToDiscord(`❌ Error while fetching video info: ${error.message}`);
        res.status(500).json({ error: 'An error occurred while fetching video information' });
    }
};

const redirectToRapidAPI = async (url, res, requestId) => {
    try {
        const rapidAPIUrl = `https://rapidapi-url.com/endpoint?url=${encodeURIComponent(url)}&format=mp3`;
        const response = await axios.get(rapidAPIUrl, {
            responseType: 'stream',
            headers: {
                'x-rapidapi-host': 'your-rapidapi-host',
                'x-rapidapi-key': 'your-rapidapi-key',
            }
        });

        await logToDiscord(`ℹ️ [${requestId}] Redirected to RapidAPI: ${url}`);
        response.data.pipe(res);
    } catch (err) {
        console.error('Error during RapidAPI request:', err);
        await logToDiscord(`❌ [${requestId}] Error during RapidAPI request: ${err.message}`);
        res.status(500).json({ error: 'An error occurred while downloading audio via RapidAPI' });
    }
};

module.exports = { downloadAudio, getVideoInfo };
