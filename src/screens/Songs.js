function Songs(navigate) {
  const { getSongs, getSelectedAuthor, setSelectedAuthor, setCurrentSong, setIsPlaying } = window.appState;
  const selectedAuthor = getSelectedAuthor();
  const allSongs = getSongs();
  
  const songs = selectedAuthor 
    ? allSongs.filter(song => song.artist === selectedAuthor)
    : allSongs;

  function playSong(songId) {
    const song = allSongs.find(s => s.id === songId);
    setCurrentSong(song);
    setIsPlaying(true);
    navigate('player');
  }

  function clearAuthorFilter() {
    setSelectedAuthor(null);
    navigate('songs');
  }

  // Make functions globally available for onclick handlers
  window.playSong = playSong;
  window.clearAuthorFilter = clearAuthorFilter;

  return `
    <div class="screen">
      ${selectedAuthor ? `<button class="back-btn" onclick="clearAuthorFilter()">← All Songs</button>` : ''}
      <h2>${selectedAuthor ? `Songs by ${selectedAuthor}` : 'All Songs'}</h2>
      <div class="songs-list">
        ${songs.map(song => `
          <div class="song-item" onclick="playSong(${song.id})">
            <div class="song-title">${song.title}</div>
            <div class="song-details">${song.artist} - ${song.duration}</div>
          </div>
        `).join('')}
      </div>
      ${songs.length === 0 ? '<p class="no-content">No songs found</p>' : ''}
    </div>
  `;
}

module.exports = Songs;