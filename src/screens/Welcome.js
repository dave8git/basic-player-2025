function Welcome(navigate) {
  return `
    <div class="screen welcome-screen">
      <h1>🎵 MP3 Player</h1>
      <p>Welcome to your personal music player</p>
      <p>Use the corner buttons to navigate:</p>
      <ul class="welcome-nav">
        <li>🎵 <strong>Songs</strong> - Browse all your music</li>
        <li>👤 <strong>Authors</strong> - Browse by artist</li>
        <li>▶️ <strong>Player</strong> - Control playback</li>
        <li>ℹ️ <strong>Info</strong> - View song details</li>
      </ul>
    </div>
  `;
}

module.exports = Welcome;