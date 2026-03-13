const image = document.getElementById("cover");
const title = document.getElementById("music-title");
const artist = document.getElementById("music-artist");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const progress = document.getElementById("progress");
const playerProgress = document.getElementById("player-progress");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const playBtn = document.getElementById("play");
const background = document.getElementById("bg-img");

const music = new Audio();
const song = [
  {
    path: "asset/1.mp3",
    displayName: "Anytime Anywhere ",
    cover: "asset/1.jpg",
    artist: "Millet",
  },
  {
    path: "asset/2.mp3",
    displayName: "Blan ",
    cover: "asset/2.jpg",
    artist: "Arika",
  },
  {
    path: "asset/3.mp3",
    displayName: "kaijuu",
    cover: "asset/3.jpg",
    artist: "Sakanaction",
  },
  {
    path: "asset/4.mp3",
    displayName: "Blouse ",
    cover: "asset/4.jpg",
    artist: "Gohobi",
  },
];

let musicIndex = 0;
let isPlaying = false;

function togglePlay() {
  if (isPlaying) {
    pauseMusic();
  } else {
    playMusic();
  }
}

function playMusic() {
  isPlaying = true;
  // change paly button icon
  playBtn.classList.replace("fa-play", "fa-pause");
  // set button hover
  playBtn.setAttribute("title", "Pause");
  music.play().catch(() => {});
}

function pauseMusic() {
  isPlaying = false;
  // change pause button icon
  playBtn.classList.replace("fa-pause", "fa-play");
  // set button hover
  playBtn.setAttribute("title", "Play");
  music.pause();
}

function loadMusic(song) {
  music.src = song.path;
  title.textContent = song.displayName;
  artist.textContent = song.artist;
  image.src = song.cover;
  background.src = song.cover;
}

function changeMusic(direction) {
  musicIndex = (musicIndex + direction + song.length) % song.length;
  loadMusic(song[musicIndex]);
  playMusic();
}

function updateProgressBar() {
  const { duration, currentTime } = music;

  if (isNaN(duration)) return;

  const progressPercent = (currentTime / duration) * 100;
  progress.style.width = `${progressPercent}%`;

  // duration
  const durationMinutes = Math.floor(duration / 60);
  const durationSeconds = Math.floor(duration % 60);
  durationEl.textContent = `${durationMinutes}:${durationSeconds
    .toString()
    .padStart(2, "0")}`;

  // current time
  const currentMinutes = Math.floor(currentTime / 60);
  const currentSeconds = Math.floor(currentTime % 60);
  currentTimeEl.textContent = `${currentMinutes}:${currentSeconds
    .toString()
    .padStart(2, "0")}`;
}

function setProgressbar(e) {
  const width = playerProgress.clientWidth;
  const clickX = e.offsetX;
  music.currentTime = (clickX / width) * music.duration;
}

playBtn.addEventListener("click", togglePlay);
prevBtn.addEventListener("click", () => changeMusic(-1));
nextBtn.addEventListener("click", () => changeMusic(1));
music.addEventListener("ended", () => changeMusic(1));
music.addEventListener("timeupdate", updateProgressBar);
playerProgress.addEventListener("click", setProgressbar);

loadMusic(song[musicIndex]);
