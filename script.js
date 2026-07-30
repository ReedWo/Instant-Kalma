const SPOTIFY_PLAYLIST_URL="https://open.spotify.com/playlist/6zBioNGhqtnevirnvc99n2?si=BcH0GjzCRPCgkIMQ9hp0EA";
const audio=document.getElementById("audioPlayer");
const statusText=document.getElementById("status");
const cards=document.querySelectorAll(".sound-card");
let currentName="";
let loaded=false;

function active(card){
  cards.forEach(c=>c.classList.remove("active"));
  if(card) card.classList.add("active");
}

function stop(update=true){
  audio.pause();
  audio.currentTime=0;
  audio.removeAttribute("src");
  audio.load();
  currentName="";
  loaded=false;
  active(null);
  if(update) statusText.textContent="Sound stopped";
}

async function play(card){
  const file=card.dataset.sound;
  const name=card.dataset.name;
  try{
    stop(false);
    audio.src=file;
    audio.load();
    await audio.play();
    currentName=name;
    loaded=true;
    active(card);
    statusText.textContent=`Now playing: ${name}`;
  }catch(error){
    console.error(error);
    stop(false);
    statusText.textContent=`Could not play ${name}. Check the filename and sound format.`;
  }
}

cards.forEach(card=>{
  card.addEventListener("click",()=>{
    if(card.dataset.type==="spotify"){
      stop(false);
      statusText.textContent="Opening Spotify playlist...";
      setTimeout(()=>{window.location.href=SPOTIFY_PLAYLIST_URL},75);
    }else{
      play(card);
    }
  });
});

document.getElementById("pauseButton").addEventListener("click",()=>{
  if(!loaded){statusText.textContent="Choose a sound before pressing Pause";return}
  audio.pause();
  statusText.textContent=`Paused: ${currentName}`;
});

document.getElementById("resumeButton").addEventListener("click",async()=>{
  if(!loaded){statusText.textContent="Choose a sound before pressing Resume";return}
  try{
    await audio.play();
    statusText.textContent=`Now playing: ${currentName}`;
  }catch(error){
    console.error(error);
    statusText.textContent="The sound could not be resumed";
  }
});

document.getElementById("stopButton").addEventListener("click",()=>{
  if(!loaded){statusText.textContent="No sound is currently playing";return}
  stop(true);
});
