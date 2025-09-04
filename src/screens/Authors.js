function Authors(navigate) {
  const { getAuthors, getSongs, setSelectedAuthor } = window.appState;
  const authors = getAuthors();
  const songs = getSongs();

  function selectAuthor(author) {
    setSelectedAuthor(author);
    navigate('songs');
  }

  // Make function globally available for onclick handlers
  window.selectAuthor = selectAuthor;

  return `
    <div class="screen">
      <h2>Artists</h2>
      <div class="authors-list">
        ${authors.map(author => {
          const songCount = songs.filter(s => s.artist === author).length;
          return `
            <div class="author-item" onclick="selectAuthor('${author}')">
              <div class="author-name">👤 ${author}</div>
              <div class="author-details">${songCount} song${songCount !== 1 ? 's' : ''}</div>
            </div>
          `;
        }).join('')}
      </div>
      ${authors.length === 0 ? '<p class="no-content">No artists found</p>' : ''}
    </div>
  `;
}

module.exports = Authors;