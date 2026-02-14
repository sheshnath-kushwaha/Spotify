// console.log("hello spotify")
let songIndex=0;
let audioElement=new Audio('songs/1.mp3')
let masterplay=document.getElementById('masterplay');
let masterSongName=document.getElementById('masterSongName')
let myprogressBar=document.getElementById('myprogressBar')
let gif= document.getElementById('gif')
let songItems=Array.from(document.getElementsByClassName('songItem'))


let songs = [
  {songName:"Raataan Lambiyan",filePath:"songs/1.mp3",coverPath:"covers/1.jpg"},
  {songName:"Kesariya",filePath:"songs/2.mp3",coverPath:"covers/2.jpg"},
  {songName:"Dheere Dheere",filePath:"songs/3.mp3",coverPath:"covers/3.jpg"},
  {songName:"Tera Ban Jaunga",filePath:"songs/4.mp3",coverPath:"covers/4.jpg"},
  {songName:"krish  dil na diya",filePath:"songs/5.mp3",coverPath:"covers/5.jpg"},
  {songName:"Apna Bana Le",filePath:"songs/6.mp3",coverPath:"covers/6.jpg"},
  {songName:"Channa Mereya",filePath:"songs/7.mp3",coverPath:"covers/7.jpg"},
  {songName:"Kun Faya Kun",filePath:"songs/8.mp3",coverPath:"covers/8.jpg"},
  {songName:"sayara",filePath:"songs/9.mp3",coverPath:"covers/9.jpg"}
];

songItems.forEach((element,i)=>{
    console.log(element,i)
    element.getElementsByTagName("img")[0].src=songs[i].coverPath
    element.getElementsByClassName("songName")[0].innerText=songs[i].songName

})

masterplay.addEventListener('click',()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterplay.classList.remove('ri-play-circle-line')
        masterplay.classList.add('ri-pause-circle-line')
       gif.style.opacity=1;
    }else{
         audioElement.pause();
        masterplay.classList.remove('ri-pause-circle-line')
        masterplay.classList.add('ri-play-circle-line')
        gif.style.opacity=0;

    }

})
audioElement.addEventListener('timeupdate',()=>{
    console.log("timeupdate");
    progress=parseInt((audioElement.currentTime/audioElement.duration)*100);
    console.log(progress);
    myprogressBar.value=progress;
});
    
    myprogressBar.addEventListener('change',()=>{
        audioElement.currentTime=myprogressBar.value*audioElement.duration/100;


})

const MakeAllPlay=()=>{
    Array.from(document.getElementsByClassName("songItemplay")).forEach((element)=>{
        element.classList.remove('ri-pause-circle-line')
        element.classList.add('ri-play-circle-line')

    })
}

Array.from(document.getElementsByClassName("songItemplay")).forEach((element)=>{
    
    element.addEventListener('click',(e)=>{
        MakeAllPlay();
        
        songIndex=parseInt(e.target.id)
        e.target.classList.remove('ri-play-circle-line')
        e.target.classList.add('ri-pause-circle-line')
          gif.style.opacity=1;
        audioElement.src=`songs/${songIndex+1}.mp3`
        masterSongName.innerText=songs[songIndex].songName;
        audioElement.currentTime=0;
        audioElement.play();
        masterplay.classList.remove('ri-play-circle-line')
        masterplay.classList.add('ri-pause-circle-line')
    })
})
// 
// document.getElementById('next').addEventListener('click', () => {
//     if(songIndex >= songs.length - 1){
//         songIndex = 0;
//     } else {
//         songIndex++;
//     }
//     playSong();
// });

// document.getElementById('previous').addEventListener('click', () => {
//     if(songIndex <= 0){
//         songIndex = songs.length - 1;
//     } else {
//         songIndex--;
//     }
//     playSong();
// });

document.getElementById('next').addEventListener('click', () => {
    if(songIndex >= songs.length - 1){
        songIndex = 0;
    } else {
        songIndex++;
    }
    playSong();
});

document.getElementById('previous').addEventListener('click', () => {
    if(songIndex <= 0){
        songIndex = songs.length - 1;
    } else {
        songIndex--;
    }
    playSong();
});

