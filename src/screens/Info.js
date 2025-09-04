function Info(navigate) {
  const { getCurrentSong, getIsPlaying } = window.appState;
  const currentSong = getCurrentSong();
  const isPlaying = getIsPlaying();

  if (!currentSong) {
    return `
      <div class="screen">
        <h2>ℹ️ Song Information</h2>
        <p class="no-content">No song selected</p>
        <p>Go to Songs to select a track</p>
      </div>
    `;
  }

  return `
    <div class="screen">
      <h2>ℹ️ Song Information</h2>
      <div class="info-grid">
        <div class="info-item">
          <div class="info-label">Title</div>
          <div class="info-value">${currentSong.title}</div>
        </div>
        <div class="info-item">
          <div class="info-label">Artist</div>
          <div class="info-value">${currentSong.artist}</div>
        </div>
        <div class="info-item">
          <div class="info-label">Album</div>
          <div class="info-value">${currentSong.album}</div>
        </div>
        <div class="info-item">
          <div class="info-label">Duration</div>
          <div class="info-value">${currentSong.duration}</div>
        </div>
        <div class="info-item">
          <div class="info-label">File</div>
          <div class="info-value">${currentSong.file}</div>
        </div>
        <div class="info-item">
          <div class="info-label">Status</div>
          <div class="info-value">${isPlaying ? '▶️ Playing' : '⏸ Paused'}</div>
        </div>
      </div>
    </div>
  `;
}

module.exports = Info;