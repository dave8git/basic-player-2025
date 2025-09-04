function Player(navigate) {
  const { getCurrentSong, getIsPlaying, getSongs, setCurrentSong, setIsPlaying } = window.appState;
  const currentSong = getCurrentSong();
  const isPlaying = getIsPlaying();
  const songs = getSongs();

  function togglePlayPause() {
    setIsPlaying(!isPlaying);
    navigate('player');
  }

  function nextSong() {
    if (!currentSong) return;
    const currentIndex = songs.findIndex(song => song.id === currentSong.id);
    const nextIndex = (currentIndex + 1) % songs.length;
    setCurrentSong(songs[nextIndex]);
    navigate('player');
  }

  function previousSong() {
    if (!currentSong) return;
    const currentIndex = songs.findIndex(song => song.id === currentSong.id);
    const prevIndex = (currentIndex - 1 + songs.length) % songs.length;
    setCurrentSong(songs[prevIndex]);
    navigate('player');
  }

  // Make functions globally available for onclick handlers
  window.togglePlayPause = togglePlayPause;
  window.nextSong = nextSong;
  window.previousSong = previousSong;

  if (!currentSong) {
    return `
      <div class="screen player-screen">
        <h2>🎵 Player</h2>
        <p class="no-content">No song selected</p>
        <p>Go to Songs to select a track</p>
      </div>
    `;
  }

  return `
    <div class="screen player-screen">
      <div class="now-playing">
        <div class="song-title-large">${currentSong.title}</div>
        <div class="artist-name">${currentSong.artist}</div>
      </div>
      
      <div class="progress-bar">
        <div class="progress" style="width: 30%"></div>
      </div>
      
      <div class="player-controls">
        <button class="control-btn" onclick="previousSong()">⏮</button>
        <button class="control-btn play-pause" onclick="togglePlayPause()">
          ${isPlaying ? '⏸' : '▶️'}
        </button>
        <button class="control-btn" onclick="nextSong()">⏭</button>
      </div>
      
      <div class="song-duration">
        Duration: ${currentSong.duration}
      </div>
    </div>
  `;
}

module.exports = Player;