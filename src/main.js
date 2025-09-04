// Since we're in a browser environment, we can't use require()
// We'll need to include everything in this file or use a different approach

// Mock data for demonstration
const mockSongs = [
  { id: 1, title: "Song One", artist: "Artist A", album: "Album 1", duration: "3:45", file: "song1.mp3" },
  { id: 2, title: "Song Two", artist: "Artist A", album: "Album 1", duration: "4:12", file: "song2.mp3" },
  { id: 3, title: "Another Song", artist: "Artist B", album: "Album 2", duration: "3:28", file: "song3.mp3" },
  { id: 4, title: "Great Track", artist: "Artist B", album: "Album 2", duration: "5:03", file: "song4.mp3" },
  { id: 5, title: "Final Song", artist: "Artist C", album: "Album 3", duration: "2:56", file: "song5.mp3" }
];

const mockAuthors = ["Artist A", "Artist B", "Artist C"];

// Global state
let currentScreen = 'welcome';
let currentSong = null;
let selectedAuthor = null;
let isPlaying = false;

// Screen functions
function Welcome() {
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

function Songs() {
  const songs = selectedAuthor 
    ? mockSongs.filter(song => song.artist === selectedAuthor)
    : mockSongs;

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

function Authors() {
  return `
    <div class="screen">
      <h2>Artists</h2>
      <div class="authors-list">
        ${mockAuthors.map(author => {
          const songCount = mockSongs.filter(s => s.artist === author).length;
          return `
            <div class="author-item" onclick="selectAuthor('${author}')">
              <div class="author-name">👤 ${author}</div>
              <div class="author-details">${songCount} song${songCount !== 1 ? 's' : ''}</div>
            </div>
          `;
        }).join('')}
      </div>
      ${mockAuthors.length === 0 ? '<p class="no-content">No artists found</p>' : ''}
    </div>
  `;
}

function Player() {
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

function Info() {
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

// Render function
function render() {
  switch (currentScreen) {
    case 'songs': 
      return Songs();
    case 'authors': 
      return Authors();
    case 'player': 
      return Player();
    case 'info': 
      return Info();
    default: 
      return Welcome();
  }
}

// Navigation function
function navigate(screen) {
  currentScreen = screen;
  document.querySelector('#app').innerHTML = App();
}

// App function
function App() {
  return `
    <div class="container">
      <div class="main-content">
        ${render()}
      </div>
      <div class="corner-buttons">
        <button class="corner-btn top-left" onclick="navigate('songs')">
          🎵<br>Songs
        </button>
        <button class="corner-btn top-right" onclick="navigate('authors')">
          👤<br>Authors
        </button>
        <button class="corner-btn bottom-left" onclick="navigate('player')">
          ▶️<br>Player
        </button>
        <button class="corner-btn bottom-right" onclick="navigate('info')">
          ℹ️<br>Info
        </button>
      </div>
    </div>
  `;
}

// Music player functions
function playSong(songId) {
  currentSong = mockSongs.find(s => s.id === songId);
  isPlaying = true;
  navigate('player');
}

function togglePlayPause() {
  isPlaying = !isPlaying;
  navigate('player');
}

function nextSong() {
  if (!currentSong) return;
  const currentIndex = mockSongs.findIndex(song => song.id === currentSong.id);
  const nextIndex = (currentIndex + 1) % mockSongs.length;
  currentSong = mockSongs[nextIndex];
  navigate('player');
}

function previousSong() {
  if (!currentSong) return;
  const currentIndex = mockSongs.findIndex(song => song.id === currentSong.id);
  const prevIndex = (currentIndex - 1 + mockSongs.length) % mockSongs.length;
  currentSong = mockSongs[prevIndex];
  navigate('player');
}

function selectAuthor(author) {
  selectedAuthor = author;
  navigate('songs');
}

function clearAuthorFilter() {
  selectedAuthor = null;
  navigate('songs');
}

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
  document.querySelector('#app').innerHTML = App();
});

// Listen for electron navigation events
if (window.electronAPI) {
  window.electronAPI.onNavigate((screen) => {
    navigate(screen);
  });
}

// Initialize immediately
document.querySelector('#app').innerHTML = App();