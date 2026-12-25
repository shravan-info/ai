const form=document.querySelector('#chat'), input=document.querySelector('#query'), log=document.querySelector('#conversation'), welcome=document.querySelector('#welcome'), send=document.querySelector('#send');let history=[];
document.querySelector('#toggle').onclick=()=>{if(matchMedia('(max-width:700px)').matches)document.body.classList.toggle('open');else document.body.classList.toggle('closed')};
document.querySelectorAll('.suggestions button').forEach(b=>b.onclick=()=>{input.value=b.textContent;input.focus()});
function message(role,content){const el=document.createElement('div');el.className='message '+role;const label=document.createElement('strong');label.textContent=role==='user'?'You':'Assistant';el.append(label,document.createTextNode(content));log.append(el);return el}
form.addEventListener('submit',async e=>{e.preventDefault();const q=input.value.trim();if(!q||send.disabled)return;welcome.hidden=true;message('user',q);input.value='';send.disabled=true;const pending=message('assistant','Thinking…');try{const res=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:[...history,{role:'user',content:q}]})});if(!res.ok)throw Error('AI service unavailable. Start the local server and AI provider, then try again.');const data=await res.json();if(!data.answer)throw Error('No answer returned.');pending.lastChild.textContent=data.answer;history.push({role:'user',content:q},{role:'assistant',content:data.answer});history=history.slice(-12)}catch(err){pending.lastChild.textContent=err.message;input.value=q}finally{send.disabled=false;input.focus()}});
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
