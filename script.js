const songs = [
{
title:"Abhi to Party",
artist:"Artist A",
src:"music/song1.mp3"
},
{
title:"I am So Lonely",
artist:"Artist B",
src:"music/song2.mp3"
},
{
title:"Teri Yadoo Me",
artist:"Artist C",
src:"music/song3.mp3"
}
];

let index = 0;

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const playBtn = document.getElementById("play");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

function loadSong(i){
title.innerText = songs[i].title;
artist.innerText = songs[i].artist;
audio.src = songs[i].src;
}

loadSong(index);

playBtn.onclick = () =>{
if(audio.paused){
audio.play();
playBtn.innerText="⏸";
}else{
audio.pause();
playBtn.innerText="▶";
}
}

document.getElementById("next").onclick = ()=>{
index++;
if(index >= songs.length) index = 0;
loadSong(index);
audio.play();
}

document.getElementById("prev").onclick = ()=>{
index--;
if(index < 0) index = songs.length-1;
loadSong(index);
audio.play();
}

audio.ontimeupdate = ()=>{
progress.value = (audio.currentTime/audio.duration)*100;
}

progress.oninput = ()=>{
audio.currentTime = (progress.value/100)*audio.duration;
}

volume.oninput = ()=>{
audio.volume = volume.value;
}

document.querySelectorAll("#playlist li").forEach(item=>{
item.onclick = ()=>{
index = item.dataset.index;
loadSong(index);
audio.play();
}
});