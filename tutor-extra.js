// Additional offline lessons and related results
const extraLessons=[
['iframe|embed','Embed another page with <iframe src="page.html" title="Example"></iframe>.'],
['picture|srcset','Use <picture> with <source> and <img> to provide different image sizes or formats.'],
['figure|figcaption','Use <figure><img src="photo.jpg" alt="Photo"><figcaption>Caption</figcaption></figure>.'],
['details|summary','Use <details><summary>Show answer</summary><p>Answer</p></details> for an expandable section.'],
['required|validation|validate','Add required to an input. Use type="email" for basic email validation. Server-side validation is also needed.'],
['placeholder','A placeholder shows a short example inside an input. Always provide a visible label too.'],
['textarea','Use <textarea name="message" rows="4"></textarea> for multiline text.'],
['fieldset|legend','Group related form controls with <fieldset><legend>Choose a subject</legend>...</fieldset>.'],
['audio controls','The controls attribute adds built-in play, pause and volume controls to audio.'],
['autoplay','The autoplay attribute requests automatic playback, but browsers may block it.'],
['target blank','Use <a href="https://example.com" target="_blank" rel="noopener">Visit</a> to open a new tab.'],
['download','Use <a href="notes.pdf" download>Download notes</a> to suggest downloading a file.'],
['table colspan rowspan','Use colspan to span columns and rowspan to span rows in table cells.'],
['caption','Use <caption> inside a table to give it a descriptive title.'],
['lang','Set the document language with <html lang="en"> or <html lang="mr">.'],
['favicon','Add <link rel="icon" href="favicon.png"> inside the head.'],
['pre code','Use <pre><code>Example</code></pre> for a code block. Escape literal HTML brackets as &amp;lt; and &amp;gt;.'],
['sup sub','Use <sup> for superscript and <sub> for subscript, e.g. x<sup>2</sup> and H<sub>2</sub>O.'],
['object fit','Use object-fit: cover; on an image with a set width and height to fill its box.'],
['aspect ratio','Use aspect-ratio: 16 / 9; to keep a box in a consistent ratio.'],
['units rem em','rem is relative to the root font size; em is relative to the element font size for most properties.'],
['viewport vh vw','1vh is 1% of viewport height; 1vw is 1% of viewport width. Use 100dvh for dynamic viewport height.'],
['calc','Use width: calc(100% - 32px); to combine values.'],
['clamp','Use font-size: clamp(1rem, 3vw, 2rem); for fluid text size.'],
['min max','Use width: min(100%, 800px); to limit a container width.'],
['flex direction','Use flex-direction: column; for a vertical flex layout, or row for horizontal.'],
['justify content','In flexbox justify-content aligns items on the main axis. Try justify-content: space-between;'],
['align items','In flexbox align-items aligns items on the cross axis. Try align-items: center;'],
['flex wrap','Use flex-wrap: wrap; to let flex items move onto another line.'],
['grid columns','Use grid-template-columns: repeat(3, 1fr); for three equal columns.'],
['grid auto fit','Use grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); for responsive cards.'],
['pseudo element before after','Use .item::before { content: "★"; } to add decorative content.'],
['focus','Use :focus-visible to show a clear keyboard focus outline.'],
['opacity','opacity: 0.5; makes an element and its contents partly transparent.'],
['transform','Use transform: translateY(-4px) or transform: scale(1.05) to move or resize visually.'],
['keyframes','Example: @keyframes fade { from { opacity: 0; } to { opacity: 1; } } .box { animation: fade 1s; }'],
['background image','Use background-image: url("photo.jpg"); background-size: cover; background-position: center;'],
['overflow hidden','Use overflow: hidden; to clip overflowing content. Use overflow: auto; to allow scrolling.'],
['no scroll','To keep the page fixed and scroll only the chat, use body { height: 100dvh; overflow: hidden; } and .chat { min-height: 0; overflow-y: auto; }.'],
['button hover','Example: button:hover { background: navy; color: white; }'],
['center text','Use text-align: center; to center inline content inside a block.'],
['center div','To center a div inside a parent: .parent { display: grid; place-items: center; min-height: 200px; }.'],
['sticky header','Use header { position: sticky; top: 0; z-index: 10; } within the intended scrolling container.'],
['fixed header','Use header { position: fixed; top: 0; left: 0; width: 100%; } and reserve space for it in the page.'],
['responsive image','Use img { max-width: 100%; height: auto; } to prevent images overflowing their container.'],
['responsive card','Use .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }.'],
['responsive navbar','Use nav { display: flex; flex-wrap: wrap; gap: 12px; } and a media query to stack links on small screens.'],
['portfolio','Start with <header>, <main> and <footer>. Add an about section and project cards; use CSS Grid for the projects.'],
['login form','Use a form with labeled email and password inputs and a submit button. Authentication needs a secure backend.'],
['search bar','Use <form role="search"><label for="q">Search</label><input id="q" type="search" name="q"><button>Search</button></form>.'],
['progress bar','Use <progress value="65" max="100">65%</progress> to show progress.'],
['table layout','For wide tables on phones, wrap the table in a div with overflow-x: auto.'],
['css reset','A simple reset: *, *::before, *::after { box-sizing: border-box; } body { margin: 0; }'],
['html skeleton','<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>My page</title>\n</head>\n<body>\n<h1>Hello</h1>\n</body>\n</html>'],
['inline internal external css','Inline CSS uses a style attribute, internal CSS uses a <style> element, and external CSS uses a linked .css file.'],
['id class difference','A class can be reused across elements. An ID should be unique within a page. Select them with .class and #id.'],
['margin padding difference','Margin is outside the border; padding is inside the border, around the content.']
];
topics.push(...extraLessons);
// Rank specific phrases and keywords; return up to five relevant lessons.
const oldTutor=window.tutorAnswer;
window.tutorAnswer=function(q){
 const s=q.toLowerCase().replace(/[^a-z0-9#% ]/g,' ').replace(/\s+/g,' ').trim();
 const words=new Set(s.split(' '));
 const stop=new Set(['html','css','how','what','the','a','an','is','in','to','use','for','and','with','example','explain','can','i','do','make','code','difference','work']);
 const ranked=topics.map(([keys,answer])=>{
  let score=0;
  for(const k of keys.split('|')){
   const terms=k.split(' ').filter(w=>!stop.has(w));
   if(!terms.length){if(words.has(k))score=Math.max(score,1);continue}
   const hits=terms.filter(w=>words.has(w)).length;
   if(hits===terms.length)score=Math.max(score,terms.length*3+(s.includes(k)?2:0));
   else if(hits&&terms.length>1)score=Math.max(score,hits);
  }
  return {answer,score};
 }).filter(x=>x.score>=3).sort((a,b)=>b.score-a.score);
 if(!ranked.length)return oldTutor(q);
 const recipe=oldTutor(q);
 const best=ranked[0].score;
 const selected=ranked.filter(x=>x.score>=Math.max(3,best-3)).slice(0,5).map(x=>x.answer);
 if(/\b\d+(?:\.\d+)?\s*(px|rem|em|%)?/.test(q)&&recipe.startsWith('Use this CSS declaration'))selected.unshift(recipe);
 return selected.join('\n\n');
};
