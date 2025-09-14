<h1 align="center">YouTube Downloader API</h1>
<p align="center">A Node.js API to download audio from YouTube and fetch video information, with built-in logging to a JSON file and Discord webhook notifications.</p>

<p align="center">
  <img src="2024-09-23 212824.png" alt="YouTube Downloader Preview" width="600"/>
</p>

---

<h2>Features</h2>
<ul>
  <li>Download YouTube videos as <strong>MP3 audio</strong></li>
  <li>Fetch detailed <strong>video information</strong> (title, description, statistics)</li>
  <li>Validate <strong>YouTube URLs</strong> before processing</li>
  <li>Log security events to a <strong>JSON file</strong></li>
  <li>Send log notifications to a <strong>Discord Webhook</strong></li>
</ul>

---

<h2>Requirements</h2>
<ul>
  <li><strong>Node.js 16+</strong></li>
  <li><strong>[FFmpeg](https://ffmpeg.org)</strong></li>
  <li><strong>npm</strong> or <strong>yarn</strong></li>
  <li>A valid <strong>Discord Webhook URL</strong> (optional for logging)</li>
</ul>

---

<h2>Setup</h2>
<ol>
  <li><strong>Clone the repository</strong>
    <pre><code>git clone https://github.com/hasaninciler/youtube-downloader-api.git
cd youtube-downloader</code></pre>
  </li>
  <li><strong>Install dependencies</strong>
    <pre><code>npm install</code></pre>
  </li>
  <li><strong>Configure Discord webhook</strong>
    <pre><code>const webhookUrl = 'https://discord.com/api/webhooks/your_webhook_id';</code></pre>
  </li>
  <li><strong>Run the server</strong>
    <pre><code>node src/app.js</code></pre>
  </li>
</ol>

---

<h2>API Endpoints</h2>
<ul>
  <li><strong>Download Audio (MP3)</strong>
    <pre><code>GET api/download?url=YOUTUBE_URL&format=mp3</code></pre>
    <p>Parameters:</p>
    <ul>
      <li><strong>url</strong>: YouTube video link</li>
      <li><strong>format</strong>: Must be <code>mp3</code></li>
    </ul>
  </li>
  
</ul>

---

<h2>Logging</h2>
<p>Every security-related event is:</p>
<ul>
  <li>Appended to <code>security_logs.json</code></li>
  <li>Sent as a notification to your configured Discord Webhook</li>
</ul>

<p>Example log entry:</p>
<pre><code>{
  "timestamp": "2025-09-12T15:23:45.678Z",
  "statusCode": "200",
  "ip": ""
}</code></pre>

---

<h2>Notes</h2>
<ul>
  <li>Only valid YouTube URLs are accepted</li>
  <li>Currently, only MP3 format is supported for downloads</li>
  <li>Ensure your Discord webhook is configured for log notifications</li>
</ul>

---

<h2>Contact</h2>
<p>If you have any questions or feature requests, reach me at <a href="mailto:incilerhasan@gmail.com">incilerhasan@gmail.com</a>.</p>
