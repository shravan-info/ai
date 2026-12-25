// Local question understanding: intent, topic, synonyms and follow-up context.
(function(){
 const original=window.tutorAnswer;
 const aliases=[
 [/\b(box|rectangle)\b/g,'div'],[/\b(middle|centre|centred|centered)\b/g,'center'],
 [/\b(side by side|horizontal row)\b/g,'flexbox'],[/\b(vertical stack|stack vertically)\b/g,'flex direction column'],
 [/\b(space outside|outer space)\b/g,'margin'],[/\b(space inside|inner space)\b/g,'padding'],
 [/\b(round corners|rounded corners|rounded edges)\b/g,'border radius'],
 [/\b(phone|phones|mobile friendly|small screens)\b/g,'responsive'],
 [/\b(menu bar|navigation bar|nav bar)\b/g,'navbar'],
 [/\b(background colour|background color)\b/g,'background color'],
 [/\b(drop down|drop-down)\b/g,'dropdown'],
 [/\b(picture|photo|photos)\b/g,'image'],[/\b(typeface|font face)\b/g,'font'],
 [/\b(fade in|fade-in)\b/g,'keyframes animation'],[/\b(dark theme|night mode)\b/g,'dark mode'],
 [/\b(website link|hyperlink)\b/g,'anchor'],[/\b(bold text|bold font)\b/g,'font weight'],
 [/\b(bigger|larger)\b/g,'increase'],[/\b(smaller)\b/g,'decrease']
 ];
 const concepts=[
 ['center','center|centre|middle'],['flexbox','flexbox|flex'],['grid','grid'],['form','form|forms'],['margin','margin'],['padding','padding'],['border radius','radius|rounded'],['navbar','navbar|navigation|nav'],['responsive','responsive|mobile|media query'],['image','image|img'],['button','button|buttons'],['table','table|tables'],['animation','animation|animate|keyframes'],['font','font|fonts|typography'],['color','color|colour|colors'],['link','link|anchor'],['html','html'],['css','css'],['list','list|lists'],['video','video'],['position','position|absolute|fixed|sticky'],['box model','box model'],['selector','selector|selectors'],['input','input'],['shadow','shadow'],['dark mode','dark mode'],['width','width'],['height','height'],['overflow','overflow'],['card','card'],['transition','transition'],['dropdown','dropdown']
 ];
 let lastTopic='';
 function understand(q){
  let s=q.toLowerCase().replace(/[’']/g,'').replace(/\s+/g,' ').trim();
  for(const [re,to] of aliases)s=s.replace(re,to);
  const intent=/\b(error|wrong|not working|fix|issue|bug|doesnt work)\b/.test(s)?'fix':/\b(create|build|make|write|generate|code|example|show)\b/.test(s)?'example':/\b(difference|compare|versus|vs)\b/.test(s)?'compare':/\b(how|use|apply)\b/.test(s)?'how':'explain';
  let found=concepts.map(([topic,terms])=>({topic,score:Math.max(...terms.split('|').map(t=>new RegExp('\\b'+t+'\\b').test(s)?t.split(' ').length*3:0))})).filter(x=>x.score).sort((a,b)=>b.score-a.score);
  if(found.some(x=>x.topic!=='html'&&x.topic!=='css'))found=found.filter(x=>x.topic!=='html'&&x.topic!=='css');
  const follow=/^(and |also |now |more |another |make it |change it |show me |why |how about )/.test(s)&&s.split(' ').length<=9;
  if(!found.length&&follow&&lastTopic)found=[{topic:lastTopic,score:1}];
  return {normalized:s,intent,topics:found.map(x=>x.topic),follow};
 }
 const examples={
 'center':'.parent { display: grid; place-items: center; min-height: 200px; }',
 'flexbox':'.container { display: flex; gap: 16px; flex-wrap: wrap; }',
 'grid':'.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }',
 'navbar':'<nav class="nav"><a href="index.html">Home</a><a href="about.html">About</a></nav>\n.nav { display: flex; gap: 16px; flex-wrap: wrap; }',
 'form':'<form><label for="name">Name</label><input id="name" name="name" required><button>Submit</button></form>',
 'card':'<article class="card"><h2>Title</h2><p>Text here.</p></article>\n.card { padding: 20px; border-radius: 12px; background: #e6efff; }',
 'button':'<button class="btn">Click</button>\n.btn { background: #2563eb; color: white; border: 0; padding: 12px 20px; border-radius: 10px; }',
 'responsive':'<meta name="viewport" content="width=device-width, initial-scale=1">\n@media (max-width: 600px) { .grid { grid-template-columns: 1fr; } }'
 };
 window.tutorAnswer=function(q){
  const u=understand(q);
  if(!u.topics.length)return original(q);
  const topic=u.topics[0];lastTopic=topic;
  let answer=original(u.normalized+' '+u.topics.join(' '));
  if(u.intent==='example'&&examples[topic])answer+='\n\nExample:\n'+examples[topic];
  if(u.intent==='fix')answer+='\n\nCheck the selector, class name and CSS syntax. Paste your HTML and CSS to narrow down the issue.';
  if(u.intent==='compare'&&u.topics.length>1)answer='Related concepts: '+u.topics.join(' and ')+'\n\n'+u.topics.slice(0,3).map(t=>original(t)).join('\n\n');
  return answer;
 };
 window.resetTutorContext=()=>{lastTopic=''};
})();
