const Welcome = require('./screens/Welcome.js');
const Songs = require('./screens/Songs.js');
const Authors = require('./screens/Authors.js');
const Player = require('./screens/Player.js');
const Info = require('./screens/Info.js');

// Global state
let currentScreen = 'welcome';
let currentSong = null;
let selectedAuthor = null;
let isPlaying = false;

// Mock data for demonstration
const mockSongs = [
  { id: 1, title: "Song One", artist: "Artist A", album: "Album 1", duration: "3:45", file: "song1.mp3" },
  { id: 2, title: "Song Two", artist: "Artist A", album: "Album 1", duration: "4:12", file: "song2.mp3" },
  { id: 3, title: "Another Song", artist: "Artist B", album: "Album 2", duration: "3:28", file: "song3.mp3" },
  { id: 4, title: "Great Track", artist: "Artist B", album: "Album 2", duration: "5:03", file: "song4.mp3" },
  { id: 5, title: "Final Song", artist: "Artist C", album: "Album 3", duration: "2:56", file: "song5.mp3" }
];

const mockAuthors = ["Artist A", "Artist B", "Artist C"];

// Export global state and data for screens to use
window.appState = {
  getCurrentScreen: () => currentScreen,
  getCurrentSong: () => currentSong,
  getSelectedAuthor: () => selectedAuthor,
  getIsPlaying: () => isPlaying,
  getSongs: () => mockSongs,
  getAuthors: () => mockAuthors,
  setCurrentSong: (song) => { currentSong = song; },
  setSelectedAuthor: (author) => { selectedAuthor = author; },
  setIsPlaying: (playing) => { isPlaying = playing; }
};

function render() {
  switch (currentScreen) {
    case 'songs': 
      return Songs(navigate);
    case 'authors': 
      return Authors(navigate);
    case 'player': 
      return Player(navigate);
    case 'info': 
      return Info(navigate);
    default: 
      return Welcome(navigate);
  }
}

function navigate(screen) {
  currentScreen = screen;
  document.querySelector('#app').innerHTML = render();
}

// Make navigate function globally available
window.navigateToScreen = navigate;

function App() {
  return `
    <div class="container">
      <div class="main-content">
        ${render()}
      </div>
      <div class="corner-buttons">
        <button class="corner-btn top-left" onclick="navigateToScreen('songs')">
          🎵<br>Songs
        </button>
        <button class="corner-btn top-right" onclick="navigateToScreen('authors')">
          👤<br>Authors
        </button>
        <button class="corner-btn bottom-left" onclick="navigateToScreen('player')">
          ▶️<br>Player
        </button>
        <button class="corner-btn bottom-right" onclick="navigateToScreen('info')">
          ℹ️<br>Info
        </button>
      </div>
    </div>
  `;
}

module.exports = App;