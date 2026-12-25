const form=document.querySelector('#chat'), input=document.querySelector('#query'), log=document.querySelector('#conversation'), welcome=document.querySelector('#welcome'), send=document.querySelector('#send');let history=[];
document.querySelector('#toggle').onclick=()=>{if(matchMedia('(max-width:700px)').matches)document.body.classList.toggle('open');else document.body.classList.toggle('closed')};
document.querySelectorAll('.suggestions button').forEach(b=>b.onclick=()=>{input.value=b.textContent;input.focus()});
function message(role,content){const el=document.createElement('div');el.className='message '+role;const label=document.createElement('strong');label.textContent=role==='user'?'You':'Assistant';el.append(label,document.createTextNode(content));log.append(el);log.scrollTop=log.scrollHeight;return el}
let thinking=false;
form.addEventListener('submit',async e=>{
 e.preventDefault();const q=input.value.trim();if(!q||thinking)return;
 thinking=true;welcome.hidden=true;message('user',q);input.value='';send.disabled=true;
 const pending=document.createElement('div');pending.className='message assistant thinking';pending.setAttribute('role','status');
 pending.innerHTML='<strong>Assistant</strong><span class="thinking-dots" aria-hidden="true"><i></i><i></i><i></i></span> Thinking…';
 log.append(pending);log.scrollTop=log.scrollHeight;
 try{await new Promise(resolve=>setTimeout(resolve,650));const result=window.tutorAnswer(q);pending.remove();message('assistant',result)}
 catch{pending.remove();message('assistant','Could not find an answer. Please try again.')}
 finally{thinking=false;send.disabled=false;input.focus()}
});
input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();form.requestSubmit()}});
const mic=document.querySelector('#mic'), micStatus=document.querySelector('#mic-status');
const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!SpeechRecognition){mic.disabled=true;mic.title='Voice input is not supported in this browser.';micStatus.textContent=mic.title}
else{
 const recognition=new SpeechRecognition();recognition.lang='en-US';recognition.interimResults=false;recognition.continuous=false;let listening=false;
 function resetMic(){listening=false;mic.setAttribute('aria-pressed','false');mic.setAttribute('aria-label','Start voice input');mic.textContent='🎙 Mic'}
 mic.addEventListener('click',()=>{if(listening){recognition.stop();return}try{recognition.start();listening=true;mic.setAttribute('aria-pressed','true');mic.setAttribute('aria-label','Stop voice input');mic.textContent='■ Stop';micStatus.textContent='Listening… Speak your question.'}catch{resetMic();micStatus.textContent='Could not start the microphone. Try again.'}});
 recognition.onresult=e=>{let words='';for(let i=e.resultIndex;i<e.results.length;i++){if(e.results[i].isFinal)words+=e.results[i][0].transcript+' '}if(words.trim()){input.value=(input.value.trim()+' '+words.trim()).trim().slice(0,8000);micStatus.textContent='Review your question, then press Send.';input.focus()}};
 recognition.onerror=e=>{micStatus.textContent=e.error==='not-allowed'?'Microphone permission was denied.':('Voice input error: '+e.error);resetMic()};
 recognition.onend=()=>{if(micStatus.textContent.startsWith('Listening'))micStatus.textContent='Voice input stopped.';resetMic()};
}
