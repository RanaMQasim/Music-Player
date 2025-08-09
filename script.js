// Songs List
const songs = [
  {
    name: "Song 1",
    artist: "Artist 1",
    path: "music/song1.mp3",
    cover: "images/cover1.jpg"
  },
  {
    name: "Song 2",
    artist: "Artist 2",
    path: "music/song2.mp3",
    cover: "images/cover2.jpg"
  },
  {
    name: "Song 3",
    artist: "Artist 3",
    path: "music/song3.mp3",
    cover: "images/cover3.jpg"
  }
];

let trackIndex = 0;
let isPlaying = false;
let updateTimer;
const currTrack = new Audio();

// DOM Elements
const trackArt = document.querySelector(".track-art");
const trackName = document.querySelector(".track-name");
const trackArtist = document.querySelector(".track-artist");
const playPauseBtn = document.getElementById("playpause");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const seekSlider = document.getElementById("seek-slider");
const volumeSlider = document.getElementById("volume-slider");
const currTime = document.getElementById("current-time");
const totalDuration = document.getElementById("total-duration");
const playlistEl = document.getElementById("playlist");

function loadTrack(index) {
  clearInterval(updateTimer);
  resetValues();

  currTrack.src = songs[index].path;
  currTrack.load();

  trackArt.style.backgroundImage = "url(" + songs[index].cover + ")";
  trackName.textContent = songs[index].name;
  trackArtist.textContent = songs[index].artist;

  updateTimer = setInterval(seekUpdate, 1000);

  currTrack.addEventListener("ended", nextTrack);
}

function resetValues() {
  currTime.textContent = "00:00";
  totalDuration.textContent = "00:00";
  seekSlider.value = 0;
}

function playTrack() {
  currTrack.play();
  isPlaying = true;
  playPauseBtn.innerHTML = "⏸";
}

function pauseTrack() {
  currTrack.pause();
  isPlaying = false;
  playPauseBtn.innerHTML = "▶️";
}

function nextTrack() {
  trackIndex = (trackIndex + 1) % songs.length;
  loadTrack(trackIndex);
  playTrack();
}

function prevTrack() {
  trackIndex = (trackIndex - 1 + songs.length) % songs.length;
  loadTrack(trackIndex);
  playTrack();
}

function seekTo() {
  let seekto = currTrack.duration * (seekSlider.value / 100);
  currTrack.currentTime = seekto;
}

function setVolume() {
  currTrack.volume = volumeSlider.value / 100;
}

function seekUpdate() {
  if (!isNaN(currTrack.duration)) {
    let seekPosition = currTrack.currentTime * (100 / currTrack.duration);
    seekSlider.value = seekPosition;

    let currentMinutes = Math.floor(currTrack.currentTime / 60);
    let currentSeconds = Math.floor(currTrack.currentTime - currentMinutes * 60);
    let durationMinutes = Math.floor(currTrack.duration / 60);
    let durationSeconds = Math.floor(currTrack.duration - durationMinutes * 60);

    if (currentSeconds < 10) currentSeconds = "0" + currentSeconds;
    if (durationSeconds < 10) durationSeconds = "0" + durationSeconds;
    if (currentMinutes < 10) currentMinutes = "0" + currentMinutes;
    if (durationMinutes < 10) durationMinutes = "0" + durationMinutes;

    currTime.textContent = currentMinutes + ":" + currentSeconds;
    totalDuration.textContent = durationMinutes + ":" + durationSeconds;
  }
}

// Playlist UI
function buildPlaylist() {
  playlistEl.innerHTML = "";
  songs.forEach((song, i) => {
    const li = document.createElement("li");
    li.textContent = `${song.name} - ${song.artist}`;
    li.addEventListener("click", () => {
      trackIndex = i;
      loadTrack(trackIndex);
      playTrack();
      updatePlaylistUI();
    });
    playlistEl.appendChild(li);
  });
}

function updatePlaylistUI() {
  const items = playlistEl.querySelectorAll("li");
  items.forEach((item, i) => {
    item.classList.toggle("active", i === trackIndex);
  });
}

// Event Listeners
playPauseBtn.addEventListener("click", () => isPlaying ? pauseTrack() : playTrack());
nextBtn.addEventListener("click", nextTrack);
prevBtn.addEventListener("click", prevTrack);
seekSlider.addEventListener("input", seekTo);
volumeSlider.addEventListener("input", setVolume);

// Init
loadTrack(trackIndex);
buildPlaylist();
updatePlaylistUI();
