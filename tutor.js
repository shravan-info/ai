// Offline rule-based HTML/CSS tutor. No AI model or API.
const topics=[
['html|hypertext','HTML structures web pages using elements such as <h1>, <p> and <a>. Example: <p>Hello</p>'],
['css|cascading','CSS styles HTML elements. Example: p { color: blue; }'],
['flexbox|flex','Flexbox arranges items along one axis. Example: .container { display: flex; gap: 12px; }'],
['grid','CSS Grid arranges items in rows and columns. Example: .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }'],
['center|centre|centering','To center an item horizontally and vertically, apply to its parent: display: flex; justify-content: center; align-items: center; min-height: 200px;'],
['margin','Margin creates space outside an element’s border. Example: .box { margin: 16px; }'],
['padding','Padding creates space between content and border. Example: .box { padding: 16px; }'],
['form|input','A form collects input. Example: <form><label for="name">Name</label><input id="name" name="name"><button>Submit</button></form>. A server is needed to store submissions.'],
['link|anchor|hyperlink','Use an anchor: <a href="about.html">About</a>. The href gives the destination.'],
['image|img','Use <img src="photo.jpg" alt="Description of photo">. The alt text describes the image.'],
['table','Use <table>, <tr> for rows, <th> for headings and <td> for data.'],
['list','Use <ul> for an unordered list or <ol> for an ordered list, with <li> items.'],
['semantic|header|footer|section','Semantic elements describe page structure: <header>, <main>, <section>, <nav> and <footer>.'],
['responsive|mobile|media query','Use a viewport meta tag and responsive CSS. Example: @media (max-width: 600px) { .cards { grid-template-columns: 1fr; } }'],
['navbar|navigation','Build a <nav> with links. Style it with display: flex; gap: 16px; flex-wrap: wrap; for smaller screens.'],
['button','Use <button type="button">Click</button>. Style it with background, color, padding and border-radius.'],
['color|colour','Use color for text and background-color for the background. Example: p { color: navy; background-color: white; }'],
['font|text size','Use font-family, font-size and font-weight. Example: p { font-family: Arial, sans-serif; font-size: 1rem; }'],
['border|radius','Use border: 1px solid #ccc; and border-radius: 12px; to round corners.'],
['shadow','Use box-shadow: 0 4px 12px rgba(0,0,0,.15);'],
['hover','Use a pseudo-class: a:hover { text-decoration: underline; }'],
['animation|transition','Use transition for smooth changes: .card { transition: transform .2s; } .card:hover { transform: translateY(-4px); }'],
['position|sticky|fixed','position: relative establishes a positioning context; absolute positions against a containing block; fixed usually stays relative to the viewport; sticky sticks within its scrolling context.'],
['box model','The CSS box model consists of content, padding, border and margin. box-sizing: border-box includes padding and border in the specified width.'],
['selector|class|id','A class selector uses a dot, such as .card. An ID selector uses #, such as #header.'],
['stylesheet|external css|link css','Place <link rel="stylesheet" href="style.css"> inside <head>.'],
['variable','Define :root { --accent: blue; } and use color: var(--accent);'],
['display|inline|block','Block elements usually start on a new line. Inline elements flow within text. display controls layout behavior.'],
['doctype','Start an HTML document with <!DOCTYPE html> to use standards mode.'],
['accessibility|aria','Use semantic elements, labels for inputs, meaningful alt text and visible keyboard focus.'],
['video','Use <video controls src="video.mp4"></video> to show a video with playback controls.'],
['audio','Use <audio controls src="audio.mp3"></audio> to add audio controls.'],
['card','A card can be an <article class="card"> with a heading and paragraph. Style it with padding, border, border-radius and box-shadow.'],
['overflow','Use overflow: auto for scrollable content or overflow: hidden to clip content.'],
['z-index','z-index controls stacking order within a stacking context. Example: .overlay { position: fixed; z-index: 10; }'],
['gradient','Use background: linear-gradient(135deg, #2563eb, #93c5fd);'],
['width|height','Use width, max-width, height and min-height. For responsive images: img { max-width: 100%; height: auto; }'],
['dark mode','Use @media (prefers-color-scheme: dark) { body { background: #161616; color: white; } }'],
['checkbox','Use <label><input type="checkbox" name="agree"> I agree</label>.'],
['radio','Radio buttons sharing a name form a group: <input type="radio" name="choice" value="a">.'],
['dropdown|select','Use <select name="subject"><option>HTML</option><option>CSS</option></select>.'],
['svg','SVG is a vector graphics format. Example: <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" /></svg>.'],
['meta|viewport','Add <meta name="viewport" content="width=device-width, initial-scale=1"> in the head for mobile layouts.'],
['comment','HTML comments use <!-- comment -->. CSS comments use /* comment */.'],
['footer','Use <footer> for page or section footer content. Style it with padding and a background.'],
['nav','Use <nav> for major navigation links, with <a href="..."> elements.'],
['list style','Use list-style: none; to remove markers.'],
['cursor','Use cursor: pointer; for a clickable element.'],
['important|specificity','CSS specificity helps determine which matching rule wins. IDs generally outrank classes, which outrank element selectors, within the same cascade origin and importance.']
];
const normalize=s=>s.toLowerCase().replace(/[^a-z0-9# -]/g,' ');
function answer(q){
 const s=normalize(q), words=s.split(/\s+/);
 let matches=topics.map(([keys,text])=>({text,score:keys.split('|').reduce((n,k)=>n+(k.includes(' ')?(s.includes(k)?3:0):(words.includes(k)?2:0)),0)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
 // Prefer specific topics over generic HTML/CSS.
 if(matches.length){let top=matches[0].score;return matches.filter(x=>x.score>=top&&x.score>0).slice(0,3).map(x=>x.text).join('\n\n')}
 return 'I do not have a reliable answer for that question yet. Try asking about HTML tags, forms, CSS Grid, Flexbox, colors, spacing or responsive layouts.';
}
window.tutorAnswer=answer;

// Parameterized CSS recipes: generate exact values requested, not thousands of stored answers.
const properties=[
 ['margin','margin'],['padding','padding'],['gap','gap'],['width','width'],['height','height'],['font size','font-size'],['border radius','border-radius']
];
function numericRecipe(q){
 const s=q.toLowerCase().replace(/-/g,' ');
 if(!/\b(set|make|change|use|give|example|how|css)\b/.test(s))return null;
 const n=s.match(/\b(\d+(?:\.\d+)?)\s*(px|rem|em|%)?(?![a-z0-9])/);
 if(!n)return null;
 const prop=properties.find(([key])=>s.includes(key));if(!prop)return null;
 const unit=n[2]||'px';return 'Use this CSS declaration inside your selector:\n\n.example { '+prop[1]+': '+n[1]+unit+'; }\n\n'+(n[2]?'':'I assumed pixels; change the unit if needed.');
}
const baseAnswer=window.tutorAnswer;
window.tutorAnswer=q=>numericRecipe(q)||baseAnswer(q);
