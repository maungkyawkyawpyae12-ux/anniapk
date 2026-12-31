// PERSONALIZE THESE DETAILS
const CONFIG = {
  lovedOne: "Thel Thel Yay",                 // Change to their name
  specialDate: "2026-12-01",             // YYYY-MM-DD: your special date
  letter:`
Happy 1 Months Anniversary ပါ သဲသဲရေ။ ❤️
ကိုကို့ဘဝထဲကို သဲသဲရောက်လာခဲ့တာ တစ်လပဲရှိသေးပေမဲ့ ကိုကို့အတွက်တော့ အချိန်တွေထက် ပိုတန်ဖိုးရှိတဲ့ အမှတ်တရတွေ အများကြီးပေးခဲ့ပြီးပါပြီ။ 🥺💗
သဲသဲရဲ့ အပြုံးလေးတွေ၊ စကားသံလေးတွေ၊ ချစ်စရာအမူအရာလေးတွေက ကိုကို့ရဲ့ နေ့ရက်တိုင်းကို ပိုပြီးလှပစေတယ်။ တစ်ခါတလေ စိတ်ကောက်တာလေးတွေရှိမယ်၊ နားလည်မှုလွဲတာလေးတွေရှိမယ်၊ ဒါပေမဲ့ ဘာတွေပဲဖြစ်ဖြစ် ကိုကိုက သဲသဲရဲ့လက်လေးကို ဘယ်တော့မှ လွှတ်မချချင်ဘူး။ 🫶🏻
ကိုကို့အတွက် သဲသဲဆိုတာ ချစ်သူတစ်ယောက်ထက်ပိုပြီး ကိုကို့ရဲ့ ပျော်ရွှင်မှုလေး၊ စိတ်အေးချမ်းရာလေး၊ နောင်လာမဲ့နေ့ရက်တိုင်းကို အတူဖြတ်သန်းချင်တဲ့သူလေးပါ။
တစ်လကနေ နှစ်လ၊ နှစ်လကနေ တစ်နှစ်၊ တစ်နှစ်ကနေ တစ်သက်တာအထိ သဲသဲနဲ့အတူ Anniversary တွေ အများကြီးကျင်းပချင်တယ်။ ကိုကို့ဘေးမှာ သဲသဲပဲ အမြဲရှိနေပေးပါနော်။
ကိုကိုက သဲသဲကို ဒီနေ့ထက် မနက်ဖြန်မှာ ပိုချစ်နေမယ်။ နောင်လာမဲ့နေ့တိုင်းမှာလည်း အခုထက်ပိုပြီး ချစ်သွားမယ်။
I love you so much, my little princess. ❤️`,
  finalMessage: "Thank you for being part of my world. Here's to more smiles, more adventures, and many more memories together. I love you! ❤️"
};

document.getElementById("namePreview").textContent = CONFIG.lovedOne;
document.getElementById("letterText").textContent = CONFIG.letter;
document.querySelector("#finalNote p").textContent = CONFIG.finalMessage;

const music = document.getElementById("music");
let musicStarted = false;
function startMusic(){
  if(musicStarted) return;
  music.volume = 0.35;
  music.play().then(()=>{musicStarted=true}).catch(()=>{});
}
function showScreen(id){
  document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
  const next=document.getElementById(id);
  next.classList.add("active");
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-next]").forEach(button=>{
  button.addEventListener("click",()=>{
    startMusic();
    showScreen(button.dataset.next);
  });
});
document.querySelectorAll(".answer").forEach(button=>{
  button.addEventListener("click",()=>{
    document.getElementById("answerResponse").textContent =
      button.dataset.answer==="Of course!" ? "I hope you always remember that. 💗" : "Then let me remind you, again and again. ❤️";
    setTimeout(()=>showScreen("memories"),1100);
  });
});
document.getElementById("giftButton").addEventListener("click",()=>{
  startMusic();
  document.getElementById("giftButton").style.display="none";
  document.getElementById("giftHint").style.display="none";
  document.getElementById("finalNote").classList.add("show");
  const loveVideo = document.getElementById("loveVideo");
  music.pause(); // Let the uploaded video play with its own audio.
  loveVideo.currentTime = 0;
  loveVideo.play().catch(()=>{});
  for(let i=0;i<24;i++){
    const heart=document.createElement("span");
    heart.textContent=["♥","✦","❤"][i%3];
    heart.className="confetti";
    heart.style.left=Math.random()*100+"%";
    heart.style.animationDelay=Math.random()*.8+"s";
    document.getElementById("finalNote").appendChild(heart);
    setTimeout(()=>heart.remove(),2600);
  }
});
document.getElementById("restart").addEventListener("click",()=>{
  const loveVideo = document.getElementById("loveVideo");
  loveVideo.pause();
  loveVideo.currentTime = 0;
  document.getElementById("giftButton").style.display="block";
  document.getElementById("giftHint").style.display="block";
  document.getElementById("finalNote").classList.remove("show");
  showScreen("welcome");
});
document.getElementById("loveVideo").addEventListener("ended",()=>{
  // Background music can continue after the surprise video ends.
  music.play().catch(()=>{});
});

const days=Math.max(0,Math.floor((new Date()-new Date(CONFIG.specialDate+"T00:00:00"))/86400000));
document.getElementById("days").textContent=String(days).padStart(3,"0");
