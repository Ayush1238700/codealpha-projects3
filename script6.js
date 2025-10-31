const songs = [
  {
    title: "Inspiring Tune",
    artist: "Audio Library",
    src: "songs/song1.mp3"
  },
  {
    title: "Soft Piano",
    artist: "Relax Beats",
    src: "songs/song2.mp3"
  },
  {
    title: "Energy Beat",
    artist: "DJ FreeSound",
    src: "songs/song3.mp3"
  }
];

let currentSongIndex = 0;
let isPlaying = false;

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progress-container");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volumeControl = document.getElementById("volume");
const playlist = document.getElementById("playlist");

function loadSong(song) {
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;
}
loadSong(songs[currentSongIndex]);

function playSong() {
  isPlaying = true;
  playBtn.textContent = "⏸";
  audio.play();
}

function pauseSong() {
  isPlaying = false;
  playBtn.textContent = "▶";
  audio.pause();
}

playBtn.addEventListener("click", () => {
  isPlaying ? pauseSong() : playSong();
});

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

function nextSong() {
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  loadSong(songs[currentSongIndex]);
  playSong();
}

function prevSong() {
  currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  loadSong(songs[currentSongIndex]);
  playSong();
}

audio.addEventListener("timeupdate", updateProgress);

function updateProgress(e) {
  const { duration, currentTime } = e.srcElement;
  const progressPercent = (currentTime / duration) * 100;
  progress.style.width = `${progressPercent}%`;

  let minutes = Math.floor(currentTime / 60);
  let seconds = Math.floor(currentTime % 60);
  if (seconds < 10) seconds = `0${seconds}`;
  currentTimeEl.textContent = `${minutes}:${seconds}`;

  let dMin = Math.floor(duration / 60) || 0;
  let dSec = Math.floor(duration % 60) || 0;
  if (dSec < 10) dSec = `0${dSec}`;
  durationEl.textContent = `${dMin}:${dSec}`;
}

progressContainer.addEventListener("click", (e) => {
  const width = e.currentTarget.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
});

volumeControl.addEventListener("input", (e) => {
  audio.volume = e.target.value;
});

audio.addEventListener("ended", nextSong); // autoplay

songs.forEach((song, index) => {
  const li = document.createElement("li");
  li.textContent = `${song.title} - ${song.artist}`;
  li.addEventListener("click", () => {
    currentSongIndex = index;
    loadSong(song);
    playSong();
  });
  playlist.appendChild(li);
});
