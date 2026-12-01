NOTES.push(
{s:'media',t:'HTML Canvas',tag:'<canvas> + JavaScript',
why:'Canvas lets JavaScript draw pixels — charts, games, image editing, animations.',
simple:['[[<canvas id="c" width="200" height="100">]] is a blank drawing area (transparent, no border).','Draw with JavaScript: [[const ctx = c.getContext("2d")]].','[[fillRect]], [[strokeRect]], [[arc]], [[lineTo]], [[fillText]], gradients, images.','Always set a size; default is 300×150.'],
adv:['Canvas is raster (pixel-based): it gets blurry when scaled and drawn shapes are not DOM elements (no click events per shape).','Use [[requestAnimationFrame]] for smooth animation.','For HiDPI screens multiply canvas size by [[devicePixelRatio]] and scale the context.','Canvas content is invisible to screen readers — add fallback text inside the element.'],
code:`<canvas id="c" width="260" height="120" style="border:1px solid #000">Your browser does not support canvas.</canvas>
<script>
const ctx = document.getElementById("c").getContext("2d");
const g = ctx.createLinearGradient(0,0,260,0);
g.addColorStop(0,"#ff7043"); g.addColorStop(1,"#ffd54f");
ctx.fillStyle = g; ctx.fillRect(10,10,120,60);
ctx.beginPath(); ctx.arc(190,60,40,0,2*Math.PI); ctx.strokeStyle="#3f51b5"; ctx.lineWidth=4; ctx.stroke();
ctx.fillStyle="#000"; ctx.font="18px Arial"; ctx.fillText("Canvas!",20,105);
<\/script>`,prev:true,
q:['Canvas vs SVG?','Canvas is pixel-based, drawn with JavaScript, fast for many objects/games, but not scalable or accessible per shape. SVG is vector, XML-based, scales without blur, each shape is a DOM element with events — best for icons, logos, charts.']},

{s:'media',t:'HTML SVG',tag:'Scalable Vector Graphics',
why:'SVG draws sharp graphics at any size — logos, icons, charts, maps — directly in HTML.',
simple:['[[<svg width="100" height="100">]] contains shapes.','Shapes: [[<circle>]], [[<rect>]], [[<line>]], [[<polygon>]], [[<ellipse>]], [[<path>]], [[<text>]].','Attributes: [[fill]], [[stroke]], [[stroke-width]].','SVG is XML — every shape is an element you can style with CSS and script with JS.'],
adv:['[[viewBox="0 0 100 100"]] defines the internal coordinate system so the drawing scales to any size.','SVG supports gradients ([[<linearGradient>]] in [[<defs>]]), filters and animation.','Add [[<title>]] inside SVG or [[role="img" aria-label]] for accessibility.'],
code:`<svg width="300" height="120" viewBox="0 0 300 120">
  <defs><linearGradient id="g"><stop offset="0" stop-color="#ff7043"/><stop offset="1" stop-color="#ffd54f"/></linearGradient></defs>
  <circle cx="55" cy="60" r="45" stroke="green" stroke-width="4" fill="yellow"/>
  <rect x="115" y="20" width="80" height="80" rx="12" fill="url(#g)"/>
  <polygon points="250,15 290,105 210,105" fill="lime" stroke="purple" stroke-width="3"/>
  <text x="120" y="115" font-size="12">SVG shapes</text>
</svg>`,prev:true,
q:['What does the viewBox attribute do?','It defines the SVG\'s internal coordinate system, so the graphic scales to fit whatever width/height it is displayed at.']},

{s:'media',t:'HTML Media',tag:'Formats overview',
why:'Before embedding audio or video you must pick formats every browser supports.',
simple:['Multimedia = anything you can hear or see: images, music, sound, video, animation.','Video formats: MP4 (best supported), WebM, Ogg.','Audio formats: MP3 (best supported), WAV, Ogg.','Old plug-ins (Flash) are gone; HTML5 [[<video>]] and [[<audio>]] are native.'],
adv:['A container (MP4, WebM) holds codecs (H.264, VP9, AV1 for video; AAC, Opus for audio).','Provide multiple [[<source>]] elements; the browser plays the first it supports.','Add [[<track kind="captions">]] (WebVTT file) for captions and subtitles.'],
code:`<!-- Choose formats supported everywhere -->
<video controls width="320">
  <source src="movie.mp4" type="video/mp4">
  <source src="movie.webm" type="video/webm">
  <track src="subs_en.vtt" kind="captions" srclang="en" label="English">
  Your browser does not support the video tag.
</video>`,prev:false,
q:['Which video format has the best browser support?','MP4 (H.264 codec) is supported by all major browsers.']},

{s:'media',t:'HTML Video',tag:'<video>',
why:'Native video playback with controls, autoplay and captions — no plugin needed.',
simple:['[[<video width="320" height="240" controls>]] shows play/pause/volume controls.','Inside, [[<source src="movie.mp4" type="video/mp4">]].','Text between the tags is shown in browsers that do not support video.','[[autoplay]], [[loop]], [[muted]], [[poster="thumb.jpg"]].'],
adv:['Browsers only allow [[autoplay]] when the video is also [[muted]].','[[playsinline]] keeps video inside the page on iPhone instead of full screen.','JavaScript API: [[video.play()]], [[pause()]], [[currentTime]], [[volume]], events [[ended]], [[timeupdate]].','[[preload="none|metadata|auto"]] controls how much is downloaded up front.'],
code:`<video width="320" height="180" controls muted loop poster="poster.jpg" playsinline>
  <source src="movie.mp4" type="video/mp4">
  <source src="movie.ogg" type="video/ogg">
  Your browser does not support the video tag.
</video>
<br>
<button onclick="document.querySelector('video').play()">Play</button>
<button onclick="document.querySelector('video').pause()">Pause</button>`,prev:false,
q:['Why does autoplay often not work?','Browsers block autoplay with sound. Add the muted attribute and autoplay is allowed.']},

{s:'media',t:'HTML Audio & YouTube',tag:'<audio>, embed',
why:'Add podcasts, music and sound effects, and embed YouTube videos without hosting them yourself.',
simple:['[[<audio controls><source src="song.mp3" type="audio/mpeg"></audio>]].','Same attributes as video: [[autoplay]], [[loop]], [[muted]].','YouTube: use an [[<iframe>]] with [[https://www.youtube.com/embed/VIDEO_ID]].','YouTube options in the URL: [[?autoplay=1&mute=1]], [[&loop=1&playlist=VIDEO_ID]], [[&controls=0]].'],
adv:['MIME types: MP3 [[audio/mpeg]], Ogg [[audio/ogg]], WAV [[audio/wav]].','Use the [[/embed/]] URL, not the normal [[/watch?v=]] page — the watch page refuses to be framed.','[[youtube-nocookie.com]] embeds reduce tracking; add [[allowfullscreen]] and a [[title]].'],
code:`<audio controls>
  <source src="horse.ogg" type="audio/ogg">
  <source src="horse.mp3" type="audio/mpeg">
  Your browser does not support the audio element.
</audio>

<iframe width="420" height="315" title="Tutorial video"
  src="https://www.youtube.com/embed/tgbNymZ7vqY?mute=1"
  allowfullscreen></iframe>`,prev:false,
q:['How do you make an embedded YouTube video autoplay?','Add ?autoplay=1&mute=1 to the embed URL (mute is needed because browsers block autoplay with sound).']},

{s:'a11y',t:'Web Accessibility',tag:'a11y for everyone',
why:'About 1 in 6 people live with a disability. Accessible HTML lets everyone use your site — and is a legal requirement in many countries.',
simple:['Use semantic HTML: real [[<button>]], [[<a>]], headings, lists, [[<label>]].','Give every image meaningful [[alt]] (or [[alt=""]] if decorative).','Set [[lang]] on [[<html>]].','Everything must work with a keyboard (Tab, Enter, Space, arrows).'],
adv:['WCAG (Web Content Accessibility Guidelines) has four principles: Perceivable, Operable, Understandable, Robust (POUR).','Levels A, AA (the usual legal target), AAA.','"No ARIA is better than bad ARIA" — native elements come with roles and keyboard support for free.','Test with a screen reader (NVDA, VoiceOver) and Lighthouse/axe.'],
code:`<!-- Bad: div pretending to be a button -->
<div onclick="go()">Submit</div>

<!-- Good: real button, keyboard + screen reader work automatically -->
<button type="button" onclick="go()">Submit</button>

<img src="chart.png" alt="Sales rose 40% from January to June">
<img src="divider.png" alt="">  <!-- decorative -->`,prev:false,
q:['What does POUR stand for?','Perceivable, Operable, Understandable, Robust — the four WCAG principles.']},

{s:'a11y',t:'ARIA Attributes',tag:'role, aria-*',
why:'ARIA adds accessibility information when native HTML cannot express a custom widget\'s meaning or state.',
simple:['[[role]] says what an element is: [[role="alert"]], [[role="tablist"]], [[role="dialog"]].','[[aria-label]] gives an accessible name: [[<button aria-label="Close">×</button>]].','[[aria-hidden="true"]] hides decorative content from screen readers.','[[aria-expanded]], [[aria-checked]], [[aria-selected]] describe state.'],
adv:['[[aria-labelledby]] / [[aria-describedby]] point to the ids of other elements that label or describe this one.','[[aria-live="polite|assertive"]] announces content changes (toast messages, form errors).','ARIA changes only what is announced — it adds no keyboard behaviour; you must script that yourself.'],
code:`<button aria-label="Close menu" aria-expanded="false"
  onclick="this.setAttribute('aria-expanded', this.getAttribute('aria-expanded')!=='true');m.hidden=!m.hidden">
  <span aria-hidden="true">☰</span>
</button>
<ul id="m" hidden><li>Home</li><li>About</li></ul>
<p role="status" aria-live="polite" id="msg"></p>
<button onclick="msg.textContent='Saved successfully!'">Save</button>`,prev:true,
q:['When should you use ARIA?','Only when native HTML cannot do the job (custom widgets). Prefer native elements first: "No ARIA is better than bad ARIA".']},

{s:'a11y',t:'Focus & tabindex',tag:'Keyboard navigation',
why:'Keyboard users move with Tab. You control which elements can receive focus and how focus looks.',
simple:['Links, buttons and form fields are focusable by default.','[[tabindex="0"]] makes any element focusable in normal order.','[[tabindex="-1"]] makes it focusable by script ([[el.focus()]]) but skipped by Tab.','Never remove the focus outline without replacing it.'],
adv:['Positive values ([[tabindex="5"]]) override the natural order — avoid them, they confuse users.','Style focus with [[:focus-visible]] so it shows for keyboard but not mouse clicks.','Modal dialogs must trap focus inside and return it to the trigger on close ([[<dialog>]] does this natively).'],
code:`<style>:focus-visible{outline:3px solid #ff2e7e;outline-offset:2px}</style>
<p>Press Tab repeatedly:</p>
<a href="#">Link</a>
<button>Button</button>
<div tabindex="0" style="display:inline-block;padding:6px;border:1px dashed">div with tabindex=0</div>
<div tabindex="-1" style="display:inline-block;padding:6px;border:1px dotted">tabindex=-1 (skipped)</div>`,prev:true,
q:['What does tabindex="-1" do?','The element can be focused with JavaScript (el.focus()) but is removed from the Tab key order.']},

{s:'a11y',t:'Landmarks & Skip Links',tag:'Jump around fast',
why:'Landmarks and skip links let keyboard and screen-reader users jump straight to the main content instead of tabbing through the whole menu.',
simple:['Landmarks come from semantic elements: [[<header>]] (banner), [[<nav>]] (navigation), [[<main>]] (main), [[<aside>]] (complementary), [[<footer>]] (contentinfo), [[<form>]] with a name, [[<search>]].','A skip link is the first link on the page: [[<a href="#main">Skip to main content</a>]].','It is usually hidden until it gets keyboard focus.'],
adv:['If a page has two [[<nav>]] elements, label them: [[<nav aria-label="Primary">]], [[<nav aria-label="Footer">]].','Only one [[<main>]] landmark per page.','Hide the skip link visually with CSS positioning — not [[display:none]], which makes it unreachable.'],
code:`<style>
 .skip{position:absolute;left:-999px}
 .skip:focus{left:8px;top:8px;background:#000;color:#fff;padding:8px;z-index:9}
</style>
<a class="skip" href="#main">Skip to main content</a>
<nav aria-label="Primary"><a href="#">Home</a> | <a href="#">About</a></nav>
<main id="main" tabindex="-1"><h3>Main content</h3><p>Click inside here and press Shift+Tab, then Tab to see the skip link.</p></main>`,prev:true,
q:['Why not hide a skip link with display:none?','display:none removes it from the keyboard order, so keyboard users could never reach it. Move it off-screen and bring it back on :focus.']},

{s:'a11y',t:'Color Contrast',tag:'Readable text',
why:'Low-contrast text is hard to read for people with low vision, colour blindness — and for anyone in sunlight.',
simple:['WCAG AA: normal text needs a contrast ratio of at least 4.5:1.','Large text (24px, or 18.66px bold) needs at least 3:1.','UI parts and icons need 3:1 against their background.','Never use colour alone to show meaning — add text or an icon (e.g. error messages).'],
adv:['AAA requires 7:1 for normal text.','Contrast ratio ranges from 1:1 (same colour) to 21:1 (black on white).','Check with DevTools, WebAIM Contrast Checker or Lighthouse.'],
code:`<p style="background:#fff;color:#767676;padding:6px">#767676 on white ≈ 4.5:1 – passes AA</p>
<p style="background:#fff;color:#aaaaaa;padding:6px">#aaaaaa on white ≈ 2.3:1 – fails</p>
<p style="background:#000;color:#fff;padding:6px">White on black = 21:1 – maximum</p>
<p style="color:#c00">✖ Error: email is required (colour + icon + text)</p>`,prev:true,
q:['Minimum contrast for normal text at WCAG AA?','4.5:1 (3:1 for large text).']},

{s:'apis',t:'Web APIs',tag:'Browser superpowers',
why:'APIs are built-in browser features that JavaScript can use — location, storage, drag and drop, background threads.',
simple:['API = Application Programming Interface: a set of ready-made functions.','Browser APIs are built into the browser: DOM, Geolocation, Web Storage, Canvas, Fetch, History.','Third-party APIs come from outside (YouTube, Google Maps) and must be loaded.'],
adv:['Many powerful APIs need a secure context (HTTPS) and user permission (geolocation, camera, notifications).','Check support before use: [[if ("geolocation" in navigator) {...}]].'],
code:`<p id="r"></p>
<script>
r.innerHTML =
 "Geolocation: " + ("geolocation" in navigator) + "<br>" +
 "localStorage: " + (typeof localStorage !== "undefined") + "<br>" +
 "Web Workers: " + (typeof Worker !== "undefined") + "<br>" +
 "EventSource (SSE): " + (typeof EventSource !== "undefined");
<\/script>`,prev:true,
q:['Name three built-in browser APIs.','Geolocation API, Web Storage API, Drag and Drop API (also Canvas, Fetch, History, Web Workers).']},

{s:'apis',t:'Geolocation API',tag:'navigator.geolocation',
why:'Finds the user\'s position for maps, delivery apps, "stores near me".',
simple:['[[navigator.geolocation.getCurrentPosition(success, error)]].','Result gives [[coords.latitude]], [[coords.longitude]], [[coords.accuracy]].','The user must give permission; works only over HTTPS.','Errors: PERMISSION_DENIED, POSITION_UNAVAILABLE, TIMEOUT.'],
adv:['[[watchPosition()]] tracks continuously (e.g. GPS navigation); stop with [[clearWatch(id)]].','Accuracy is better on phones with GPS than on laptops (Wi-Fi/IP based).','Options: [[{enableHighAccuracy:true, timeout:5000, maximumAge:0}]].'],
code:`<button onclick="getLocation()">Try It</button>
<p id="demo"></p>
<script>
function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      pos => demo.innerHTML = "Latitude: " + pos.coords.latitude +
                              "<br>Longitude: " + pos.coords.longitude,
      err => demo.innerHTML = "Error: " + err.message);
  } else {
    demo.innerHTML = "Geolocation is not supported.";
  }
}
<\/script>`,prev:false,
q:['Why might geolocation fail on a website?','The user denied permission, the page is not served over HTTPS, the position is unavailable, or the request timed out.']},

{s:'apis',t:'Drag and Drop API',tag:'draggable="true"',
why:'Lets users move items — reorder lists, upload by dropping files, kanban boards.',
simple:['Make an element draggable: [[draggable="true"]].','[[ondragstart]] stores data: [[e.dataTransfer.setData("text", e.target.id)]].','The drop target must call [[e.preventDefault()]] in [[ondragover]] to allow dropping.','[[ondrop]] reads the data and moves the element.'],
adv:['Images and links are draggable by default.','Other events: [[dragenter]], [[dragleave]], [[dragend]] — use them for hover highlights.','Files dropped from the desktop arrive in [[e.dataTransfer.files]].','The native API does not work on many touch devices without a polyfill.'],
code:`<style>.box{width:120px;height:70px;border:2px dashed #555;display:inline-block;margin:4px;vertical-align:top}</style>
<div class="box" ondrop="drop(event)" ondragover="event.preventDefault()">
  <p id="d1" draggable="true" ondragstart="event.dataTransfer.setData('text',event.target.id)"
     style="background:#ffd54f;margin:6px;padding:6px;cursor:grab">Drag me</p>
</div>
<div class="box" ondrop="drop(event)" ondragover="event.preventDefault()"></div>
<script>
function drop(e){ e.preventDefault(); const id=e.dataTransfer.getData('text');
  (e.target.closest('.box')).appendChild(document.getElementById(id)); }
<\/script>`,prev:true,
q:['Why must ondragover call preventDefault()?','By default, elements do not accept drops. Calling preventDefault() in dragover allows the drop.']},

{s:'apis',t:'Popover API',tag:'popover attribute',
why:'Builds tooltips, menus and pop-ups with plain HTML — no JavaScript needed.',
simple:['Add [[popover]] to an element with an [[id]]: [[<div id="p" popover>Hello</div>]].','A button opens it: [[<button popovertarget="p">]].','[[popovertargetaction="show|hide|toggle"]] chooses the action.','Clicking outside or pressing Esc closes it (light dismiss).'],
adv:['[[popover="auto"]] (default) closes other auto popovers and light-dismisses; [[popover="manual"]] stays until explicitly closed.','JS: [[el.showPopover()]], [[hidePopover()]], [[togglePopover()]].','Popovers render in the top layer, above everything, without z-index issues.'],
code:`<button popovertarget="tip">Toggle popover</button>
<div id="tip" popover style="padding:12px;border-radius:8px">
  I am a popover! Click outside or press Esc to close.
</div>
<button popovertarget="man" popovertargetaction="show">Show manual</button>
<div id="man" popover="manual">Manual popover
  <button popovertarget="man" popovertargetaction="hide">Close</button></div>`,prev:true,
q:['Difference between popover="auto" and popover="manual"?','auto closes on outside click/Esc and closes other auto popovers. manual stays open until closed by a button or script.']},

{s:'apis',t:'Web Storage API',tag:'localStorage, sessionStorage',
why:'Stores data in the browser — settings, carts, drafts — without a server or cookies.',
simple:['[[localStorage]] keeps data with no expiry (survives browser restart).','[[sessionStorage]] keeps data until the tab is closed.','[[setItem("key","value")]], [[getItem("key")]], [[removeItem("key")]], [[clear()]].','Values are always strings.'],
adv:['Store objects with [[JSON.stringify()]] and read with [[JSON.parse()]].','About 5 MB per origin — far more than cookies (4 KB), and never sent to the server automatically.','Not secure: any script on the page can read it — never store passwords or tokens carelessly.','The [[storage]] event fires in other tabs when data changes.'],
code:`<button onclick="count()">Click me</button>
<p id="out"></p>
<script>
function count(){
  try{
    let n = Number(sessionStorage.getItem("clicks") || 0) + 1;
    sessionStorage.setItem("clicks", n);
    out.textContent = "You clicked " + n + " time(s) this session.";
  }catch(e){ out.textContent = "Storage is blocked in this preview."; }
}
<\/script>`,prev:true,
q:['localStorage vs sessionStorage?','localStorage persists with no expiry; sessionStorage is cleared when the browser tab is closed. Both store strings per origin (~5 MB).']},

{s:'apis',t:'Web Workers API',tag:'Background JavaScript',
why:'Heavy work (big calculations, parsing) can freeze the page. Workers run it on a separate thread so the UI stays responsive.',
simple:['Create: [[const w = new Worker("worker.js")]].','Send data: [[w.postMessage(data)]]; receive: [[w.onmessage = e => e.data]].','Inside the worker: [[postMessage(result)]].','Stop it: [[w.terminate()]].'],
adv:['Workers cannot access the DOM, [[window]] or [[document]].','Data is copied (structured clone) between threads; large buffers can be transferred.','Types: dedicated workers, shared workers, service workers (offline caching, push).'],
code:`<button onclick="start()">Start counting in a worker</button>
<button onclick="w&&w.terminate()">Stop</button>
<p>Count: <b id="res">0</b></p>
<script>
let w;
function start(){
  const code = "let i=0;setInterval(()=>postMessage(++i),500)";
  w = new Worker(URL.createObjectURL(new Blob([code])));
  w.onmessage = e => res.textContent = e.data;
}
<\/script>`,prev:true,
q:['Can a Web Worker change the DOM?','No. Workers have no access to the DOM; they send messages back to the main thread, which updates the page.']},

{s:'apis',t:'Server-Sent Events',tag:'EventSource',
why:'Lets the server push live updates to the page — news feeds, stock prices, sports scores — over one HTTP connection.',
simple:['[[const src = new EventSource("updates.php")]].','[[src.onmessage = e => e.data]] runs on every new message.','The server sends [[Content-Type: text/event-stream]] lines like [[data: hello]].','One-way: server → browser only.'],
adv:['Reconnects automatically if the connection drops.','Events: [[onopen]], [[onmessage]], [[onerror]]; named events with [[addEventListener("name")]].','For two-way real-time (chat, games) use WebSockets instead.'],
code:`<div id="result"></div>
<script>
if (typeof EventSource !== "undefined") {
  const source = new EventSource("demo_sse.php");
  source.onmessage = function(event) {
    document.getElementById("result").innerHTML += event.data + "<br>";
  };
}
<\/script>
<!-- demo_sse.php sends:  data: The server time is 10:15 -->`,prev:false,
q:['SSE vs WebSockets?','SSE is one-way (server to browser) over plain HTTP with automatic reconnection. WebSockets are two-way, full-duplex — needed for chat or games.']},

{s:'exam',t:'Tag cheat sheet',tag:'Must-know tags',
why:'One-glance revision of the tags examiners ask most.',
simple:['Structure: [[html head body title meta link style script]].','Text: [[h1–h6 p br hr pre b strong i em mark small del ins sub sup q blockquote abbr]].','Links & media: [[a img picture map area video audio source track iframe canvas svg]].','Lists & tables: [[ul ol li dl dt dd table caption thead tbody tfoot tr th td colgroup col]].','Forms: [[form input label select option optgroup textarea button fieldset legend datalist output]].','Semantic: [[header nav main section article aside footer figure figcaption details summary time dialog]].'],
adv:['Obsolete in HTML5: [[<font> <center> <big> <strike> <frame> <frameset> <acronym> <tt>]] — use CSS or modern tags.','Global attributes: [[accesskey class contenteditable data-* dir draggable hidden id lang spellcheck style tabindex title translate popover]].','Event attributes: [[onclick onchange onsubmit oninput onload onkeydown onmouseover onfocus onblur]].'],
code:`<!-- HTML5 boilerplate to memorise -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header><nav></nav></header>
  <main></main>
  <footer></footer>
  <script src="app.js" defer><\/script>
</body>
</html>`,prev:false,
q:['Name two HTML tags removed in HTML5 and their replacement.','<font> and <center> — replaced by CSS (font-family/color, text-align:center or margin:auto).']},

{s:'exam',t:'HTTP basics',tag:'Methods & status codes',
why:'Forms and links talk to servers over HTTP. Status codes and methods are frequent short-answer questions.',
simple:['GET reads data; POST sends new data; PUT replaces; PATCH updates part; DELETE removes.','200 OK, 201 Created, 301 Moved Permanently, 302 Found (temporary redirect), 304 Not Modified.','400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found.','500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable.'],
adv:['Classes: 1xx info, 2xx success, 3xx redirection, 4xx client error, 5xx server error.','GET and HEAD are "safe" (no changes); GET, PUT, DELETE are idempotent (repeating gives the same result); POST is not.','HTML forms can only send GET or POST; PUT/DELETE need JavaScript ([[fetch]]).'],
code:`<!-- An HTML form uses GET or POST -->
<form action="/search" method="get">
  <input name="q" placeholder="Search…">
  <button>Search</button>   <!-- → GET /search?q=html -->
</form>`,prev:false,
q:['What does a 404 status code mean?','Not Found — the server cannot find the requested page or resource (client-side error class 4xx).']},

{s:'exam',t:'Top exam questions',tag:'Quick-fire revision',
why:'The short questions that appear again and again in HTML exams and interviews.',
simple:['HTML vs HTML5: HTML5 adds semantic tags, [[<audio>]]/[[<video>]], [[<canvas>]], new input types, Web Storage, Geolocation, simpler doctype.','Tag vs element: a tag is [[<p>]]; an element is the whole thing including content and end tag.','Attribute vs property: attribute is in the HTML source; property is the live value on the DOM object in JS.','Block vs inline, id vs class, GET vs POST, [[<b>]] vs [[<strong>]] — see their notes.'],
adv:['DOCTYPE missing → quirks mode.','[[<script>]] in head without [[defer]] blocks rendering.','[[<section>]] vs [[<div>]]: section is semantic and should have a heading; div is a neutral wrapper.','Void elements cannot have content or end tags.','[[<iframe sandbox>]], [[rel="noopener"]], server-side validation → basic security answers.'],
code:`<!-- Attribute vs property -->
<input id="x" value="initial">
<button onclick="alertBox.textContent='attribute: '+x.getAttribute('value')+' | property: '+x.value">Compare</button>
<p id="alertBox">Type something in the box, then click Compare.</p>`,prev:true,
q:['List five new features of HTML5.','Semantic elements (header, nav, article…), native audio/video, canvas & SVG, new form input types and attributes, Web Storage, Geolocation, Drag and Drop, Web Workers, simplified DOCTYPE.']}
);
