const $=id=>document.getElementById(id);
const statusText=$("statusText"), chat=$("chat"), mic=$("micBtn"), wave=$("wave");
let recognition=null, reminders=[], voices=[];
function say(text){if(!$("speakToggle").checked||!window.speechSynthesis)return; speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);const chosen=$("voiceSelect").value;const v=voices.find(x=>x.name===chosen);if(v)u.voice=v;u.rate=.96;u.pitch=.85;speechSynthesis.speak(u)}
function addBubble(text,who){const d=document.createElement("div");d.className="bubble "+who;d.textContent=(who==="user"?"YOU: ":"JERRY: ")+text;chat.appendChild(d);chat.scrollTop=chat.scrollHeight}
function reply(text){statusText.textContent=text;addBubble(text,"bot");say(text)}
function updateClock(){ $("clock").textContent=new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"});}
setInterval(updateClock,1000);updateClock();
function localCommand(raw){const t=raw.toLowerCase().trim();
 if(/^(hi|hello|hey)( jerry)?[!. ]*$/.test(t))return "Hello! I'm Jerry, your personal assistant. How can I help?";
 if(t.includes("time"))return "The time is "+new Date().toLocaleTimeString()+".";
 if(t.includes("date")||t.includes("today"))return "Today is "+new Date().toLocaleDateString(undefined,{weekday:"long",year:"numeric",month:"long",day:"numeric"})+".";
 if(t.includes("open youtube")){window.open("https://m.youtube.com","_blank");return "Opening YouTube."; }
 if(t.includes("open google")||t.includes("search google")){window.open("https://www.google.com","_blank");return "Opening Google."; }
 if(t.includes("open whatsapp")){window.location.href="https://wa.me/";return "Opening WhatsApp if installed."; }
 if(t.startsWith("search ")) {window.open("https://www.google.com/search?q="+encodeURIComponent(raw.slice(7)),"_blank");return "Searching the web for "+raw.slice(7)+"."; }
 if(t.includes("reminder")){ $("reminderDialog").showModal();return "Let's set a reminder. Enter the reminder and time in minutes."; }
 if(t.includes("help")||t.includes("what can you do"))return "I can tell you the time and date, open supported websites, search the web, and set simple reminders. Connect an AI backend in Settings for open-ended AI conversations.";
 return null;
}
async function ask(raw){const text=raw.trim();if(!text)return;addBubble(text,"user");statusText.textContent="Thinking…";const local=localCommand(text);if(local){reply(local);return;}
 const url=localStorage.getItem("jerryApiUrl");if(!url){reply("I heard you. To answer general questions with AI, connect your secure AI backend in Settings. I can already help with time, date, web search and supported app shortcuts.");return;}
 try{const r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:text})});if(!r.ok)throw new Error("Backend error "+r.status);const data=await r.json();reply(data.reply||"I couldn't find a response.");}catch(e){reply("I couldn't reach the AI service. Check your internet connection and backend URL.");}}
function startListening(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){reply("Voice recognition isn't supported in this browser. Try Chrome on Android, or type your message.");return;}if(!recognition){recognition=new SR();recognition.lang="en-IN";recognition.interimResults=false;recognition.onresult=e=>ask(e.results[0][0].transcript);recognition.onerror=()=>{statusText.textContent="I couldn't hear that. Please try again.";};recognition.onend=()=>{mic.classList.remove("listening");wave.classList.remove("active");$("hint").textContent="TAP THE MICROPHONE TO SPEAK";};}try{mic.classList.add("listening");wave.classList.add("active");$("hint").textContent="LISTENING…";recognition.start();}catch(e){}}
mic.onclick=startListening;$("sendBtn").onclick=()=>{ask($("textInput").value);$("textInput").value="";};$("textInput").addEventListener("keydown",e=>{if(e.key==="Enter")$("sendBtn").click();});
function loadVoices(){voices=speechSynthesis?.getVoices?.()||[];const sel=$("voiceSelect");sel.innerHTML='<option value="">System default voice</option>';voices.forEach(v=>{const o=document.createElement("option");o.value=v.name;o.textContent=v.name+" ("+v.lang+")";sel.appendChild(o);});}if(window.speechSynthesis){loadVoices();speechSynthesis.onvoiceschanged=loadVoices;}
$("settingsBtn").onclick=()=>{$("apiUrl").value=localStorage.getItem("jerryApiUrl")||"";$("settings").showModal();};$("menuBtn").onclick=()=>$("settings").showModal();$("closeSettings").onclick=()=>$("settings").close();$("saveSettings").onclick=()=>{localStorage.setItem("jerryApiUrl",$("apiUrl").value.trim());$("settings").close();reply("Settings saved.");};
$("closeReminder").onclick=()=>$("reminderDialog").close();$("addReminder").onclick=()=>{const msg=$("reminderText").value.trim(),mins=Number($("reminderMinutes").value);if(!msg||!mins||mins<1){reply("Please enter a reminder and a number of minutes greater than zero.");return;}setTimeout(()=>{reply("Reminder: "+msg);if("Notification"in window&&Notification.permission==="granted")new Notification("JERRY reminder",{body:msg});},mins*60000);$("reminderDialog").close();reply("Reminder set for "+mins+" minutes from now. Keep JERRY open for the alert.");};
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>{document.querySelectorAll("nav button").forEach(x=>x.classList.remove("active"));b.classList.add("active");const a=b.dataset.action;if(a==="search"){const q=prompt("What should I search for?");if(q)ask("search "+q);}else if(a==="reminders")$("reminderDialog").showModal();else if(a==="apps")reply("Try saying: open YouTube, open Google, or open WhatsApp.");else if(a==="more")reply("More tools are coming soon. Open Settings to connect your AI backend.");else reply("Welcome back. I'm listening, Boss.");});
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
