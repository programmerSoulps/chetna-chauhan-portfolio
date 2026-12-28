const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');
const editor = document.querySelector('.editor');
const playButton = document.querySelector('.play-button');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
  navigation.classList.toggle('is-open', !isOpen);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
    navigation.classList.remove('is-open');
  });
});

playButton.addEventListener('click', () => {
  const isPlaying = playButton.getAttribute('aria-pressed') === 'true';
  playButton.setAttribute('aria-pressed', String(!isPlaying));
  playButton.setAttribute('aria-label', isPlaying ? 'Play timeline preview' : 'Pause timeline preview');
  editor.classList.toggle('is-playing', !isPlaying);
});

document.querySelector('#year').textContent = new Date().getFullYear();
