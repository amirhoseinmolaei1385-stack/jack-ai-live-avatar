const $=id=>document.getElementById(id);
const messages=$("messages"), input=$("messageInput"), notice=$("notice");
let soundOn=true, recognition=null;
function addMessage(text,who){const el=document.createElement("div");el.className="bubble "+who;const b=document.createElement("b");b.textContent=who==="user"?"YOU":"JACK";const p=document.createElement("p");p.textContent=text;el.append(b,p);messages.append(el);messages.scrollTop=messages.scrollHeight;}
function speak(text){if(!soundOn||!("speechSynthesis"in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="fa-IR";u.rate=.94;u.pitch=1.18;speechSynthesis.speak(u);}
function demoReply(text){const reply="پیامت رو شنیدم! 💜 من فعلاً در نسخه آزمایشی هستم؛ در مرحله بعد مغز هوش مصنوعی و حافظه اختصاصی به من وصل می‌شود.";addMessage(reply,"jack");speak(reply);}
$("chatForm").addEventListener("submit",e=>{e.preventDefault();const text=input.value.trim();if(!text)return;addMessage(text,"user");input.value="";demoReply(text);});
$("soundToggle").addEventListener("click",()=>{soundOn=!soundOn;$("soundToggle").textContent=soundOn?"♫":"🔇";if(!soundOn&&"speechSynthesis"in window)speechSynthesis.cancel();});
$("stopBtn").addEventListener("click",()=>{if("speechSynthesis"in window)speechSynthesis.cancel();if(recognition)recognition.stop();notice.textContent="پخش صدا متوقف شد.";});
$("micBtn").addEventListener("click",()=>{
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){notice.textContent="تشخیص گفتار در این مرورگر پشتیبانی نمی‌شود؛ از Chrome به‌روز استفاده کن.";return;}
 recognition=new SR();recognition.lang="fa-IR";recognition.interimResults=false;recognition.maxAlternatives=1;
 notice.textContent="دارم گوش می‌دهم... صحبت کن.";
 recognition.onresult=e=>{const text=e.results[0][0].transcript;addMessage(text,"user");demoReply(text);notice.textContent="گفتار دریافت شد.";};
 recognition.onerror=e=>{notice.textContent="خطای میکروفون: "+e.error+" — مجوز میکروفون را بررسی کن.";};
 recognition.onend=()=>{if(notice.textContent==="دارم گوش می‌دهم... صحبت کن.")notice.textContent="گفتگو پایان یافت.";};
 try{recognition.start();}catch(err){notice.textContent="میکروفون در حال استفاده است؛ دوباره تلاش کن.";}
});
if("serviceWorker"in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
