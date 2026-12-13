/* Musik latar: lagu yang sama dengan Jelajah Roda & Bianglala 3D (YouTube) */
(function(){
  var VID="N3jCIKXM1Fs",$=function(i){return document.getElementById(i)};
  var btn=$("btnMusic"),note=$("musicNote"),state=$("musicState"),vol=$("vol"),box=$("musicBox");
  if(!btn||!vol)return;
  var p=null,ready=false,pending=false,lock=false,muted=false;
  var toast=document.createElement("div");
  toast.id="musicToast";toast.hidden=true;toast.textContent="\u{1F50A} Ketuk layar untuk bunyikan musik";document.body.appendChild(toast);
  var link='<a href="https://www.youtube.com/watch?v='+VID+'" target="_blank" rel="noopener">Buka di YouTube</a>';
  if(location.protocol==="file:"){note.innerHTML="Musik YouTube tidak bisa diputar dari file lokal. Buka lewat GitHub Pages. "+link;box.hidden=true;return}
  var prev=window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady=function(){
    if(typeof prev==="function")try{prev()}catch(e){}
    p=new YT.Player("ytplayer",{videoId:VID,width:"100%",height:"100%",
      playerVars:{playsinline:1,rel:0,modestbranding:1,loop:1,playlist:VID,autoplay:1,mute:1,origin:location.origin},
      events:{
        onReady:function(){ready=true;btn.disabled=false;p.mute();p.setVolume(+vol.value);p.playVideo();pending=true;toast.hidden=false},
        onStateChange:function(e){var on=e.data===1;btn.textContent=on?"⏸️ Jeda musik":"\u{1F3B5} Putar musik";state.textContent=on?"\u{1F3B6} memutar":e.data===2?"jeda":""},
        onError:function(){note.innerHTML="Video tidak bisa diputar di sini. "+link}
      }});
  };
  var s=document.createElement("script");
  s.src="https://www.youtube.com/iframe_api";
  s.onerror=function(){note.innerHTML="Gagal memuat pemutar YouTube (cek koneksi). "+link;box.hidden=true};
  document.head.appendChild(s);
  function start(){if(!muted)p.unMute();p.setVolume(+vol.value);p.playVideo();pending=false;toast.hidden=true;lock=true;setTimeout(function(){lock=false},400)}
  function onGesture(){
    if(!ready){var t=setInterval(function(){if(ready){clearInterval(t);if(pending)start()}},200);return}
    if(pending)start();
  }
  ["pointerdown","keydown","touchstart","click"].forEach(function(ev){window.addEventListener(ev,onGesture,true)});
  btn.addEventListener("click",function(){if(!ready||lock)return;p.getPlayerState()===1?p.pauseVideo():p.playVideo()});
  vol.addEventListener("input",function(){if(ready)p.setVolume(+vol.value)});
  /* ikut tombol suara 🔊/🔇 di pojok */
  var m=$("btnMute"),me=m&&m.querySelector(".e");
  function sync(){var mu=!!me&&me.textContent.indexOf("\u{1F507}")>=0;if(mu===muted)return;muted=mu;if(ready&&!pending)mu?p.mute():p.unMute()}
  if(me){new MutationObserver(sync).observe(me,{childList:true,characterData:true,subtree:true});sync()}
})();
