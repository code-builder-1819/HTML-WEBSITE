NOTES.push(
{s:'links',t:'HTML Links',tag:'<a href>',
why:'Links are the "hyper" in HyperText — they connect pages and sites together, and they are how users and search engines move around the web.',
simple:['Syntax: [[<a href="url">link text</a>]].','[[target="_blank"]] opens in a new tab; [[_self]] (default) opens in the same tab.','Absolute URL: [[https://www.w3schools.com/]]. Relative URL: [[about.html]] (same site).','Email link: [[href="mailto:someone@example.com"]]; phone: [[href="tel:+911234567890"]].','An image can be a link: put [[<img>]] inside [[<a>]].'],
adv:['Bookmarks: give an element [[id="ch4"]] and link to it with [[href="#ch4"]]; from another page [[page.html#ch4]].','Use [[rel="noopener noreferrer"]] with [[target="_blank"]] to external sites for security.','[[download]] attribute makes the browser download the file instead of opening it.','Link states styled with CSS: [[a:link]], [[a:visited]], [[a:hover]], [[a:active]] (LVHA order).'],
code:`<a href="https://www.w3schools.com/" target="_blank">Visit W3Schools (new tab)</a><br>
<a href="mailto:someone@example.com">Send email</a><br>
<a href="#c2">Jump to Chapter 2</a>
<style>
  a:link{color:green} a:visited{color:pink} a:hover{color:red}
  .btn{background:#f44336;color:#fff;padding:10px 18px;text-decoration:none;display:inline-block;margin-top:8px}
</style>
<br><a class="btn" href="#">Link styled as a button</a>
<h3 id="c2">Chapter 2</h3>`,prev:true,
q:['How do you open a link in a new tab?','Add target="_blank" to the <a> tag (and rel="noopener" for external sites).']},

{s:'links',t:'HTML Images',tag:'<img>, <map>, <picture>',
why:'Images make pages visual. You need to know required attributes, formats and the responsive <picture> element.',
simple:['[[<img src="pic.jpg" alt="Description">]] — [[src]] and [[alt]] are required.','Set size with [[width]] / [[height]] attributes or CSS; setting them prevents page jumping while loading.','Images can come from another folder ([[images/pic.jpg]]) or another site (full URL).','Formats: JPEG (photos), PNG (transparency), GIF (animation), SVG (vector), WebP/AVIF (modern, smaller).'],
adv:['Image maps: [[<img usemap="#m">]] + [[<map name="m"><area shape="rect" coords="..." href="...">]] create clickable regions.','[[<picture>]] with [[<source media="(min-width:650px)" srcset="big.jpg">]] serves different images by screen size or format; the [[<img>]] inside is the fallback.','[[loading="lazy"]] defers off-screen images; [[srcset]]/[[sizes]] let the browser pick a resolution.','[[float:right]] in CSS wraps text around an image; background images use CSS [[background-image]].'],
code:`<!-- This preview uses an inline SVG "image" so it works offline -->
<img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='100'%3E%3Crect width='160' height='100' fill='%23ffd54f'/%3E%3Ccircle cx='50' cy='50' r='30' fill='%23ff7043'/%3E%3C/svg%3E"
     alt="Orange sun on yellow" width="160" height="100" style="float:right;margin-left:10px">
<p>This paragraph wraps around a floated image. In real code use
<code>src="images/sun.jpg"</code>. Always give alt text so screen readers
and broken images still make sense.</p>
<img src="missing.jpg" alt="This alt text shows because the file is missing">`,prev:true,
q:['What happens if an image cannot be found?','The browser shows a broken-image icon and the alt text. Screen readers always read the alt text.']},

{s:'links',t:'HTML Favicon',tag:'Tab icon',
why:'The favicon is the small icon in the browser tab and bookmarks — it makes your site recognisable.',
simple:['Add in [[<head>]]: [[<link rel="icon" type="image/x-icon" href="/images/favicon.ico">]].','Usually a small square image: 16×16 or 32×32 px.','Formats: ICO, PNG, GIF, SVG, JPEG.','Easiest: put favicon.ico in the site\'s root folder.'],
adv:['Provide [[<link rel="apple-touch-icon" href="apple-touch-icon.png">]] (180×180) for iOS home screens.','An SVG favicon scales perfectly and can even adapt to dark mode with a CSS media query inside it.','A web app manifest ([[manifest.json]]) lists larger icons for installed Progressive Web Apps.'],
code:`<!DOCTYPE html>
<html>
<head>
  <title>My Page Title</title>
  <link rel="icon" type="image/x-icon" href="/images/favicon.ico">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
</head>
<body>
  <h1>Look at the browser tab for the icon</h1>
</body>
</html>`,prev:false,
q:['Where do you add the favicon link?','Inside <head>, using <link rel="icon" href="...">.']},

{s:'links',t:'HTML Page Title',tag:'<title>',
why:'The title is shown in the browser tab, bookmarks and as the clickable headline in search results — it is critical for SEO.',
simple:['[[<title>]] goes inside [[<head>]] and is required in every HTML document.','It contains text only — no tags.','Shown in the browser tab, favourites list and search engine results.'],
adv:['Keep it about 50–60 characters so Google does not cut it off.','Put the most important keyword first, then the brand: "HTML Tables Tutorial | My Site".','Each page needs a unique, descriptive title — duplicate titles hurt SEO.'],
code:`<head>
  <title>HTML Tutorial – Learn HTML Step by Step</title>
</head>`,prev:false,
q:['Is <title> displayed on the page itself?','No. It appears in the browser tab, bookmarks and search results, not in the page body.']},

{s:'links',t:'HTML Tables',tag:'<table> <tr> <th> <td>',fig:'table',
why:'Tables display data in rows and columns — timetables, marksheets, price lists. Never use them for page layout.',
simple:['[[<table>]] contains rows [[<tr>]]; each row contains cells.','[[<th>]] = header cell (bold, centered). [[<td>]] = data cell.','Add borders with CSS: [[table, th, td { border:1px solid black; border-collapse:collapse; }]].','[[<caption>]] gives the table a title (first child of the table).'],
adv:['[[colspan="2"]] makes a cell span two columns; [[rowspan="2"]] spans two rows.','Group rows with [[<thead>]], [[<tbody>]], [[<tfoot>]] — helps printing, scrolling and screen readers.','[[<colgroup>]] + [[<col span="2" style="background:yellow">]] style whole columns.','[[scope="col"]] / [[scope="row"]] on [[<th>]] tells screen readers which cells a header describes.','Zebra stripes: [[tr:nth-child(even){background:#eee}]].'],
code:`<style>
 table,th,td{border:1px solid #333;border-collapse:collapse;padding:6px}
 tbody tr:nth-child(even){background:#eef}
</style>
<table>
  <caption>Exam Marks</caption>
  <thead>
    <tr><th scope="col">Name</th><th scope="col" colspan="2">Marks (Theory | Lab)</th></tr>
  </thead>
  <tbody>
    <tr><td>Ravi</td><td>78</td><td>45</td></tr>
    <tr><td>Anu</td><td>88</td><td>48</td></tr>
    <tr><td rowspan="2">Kiran</td><td>65</td><td>40</td></tr>
    <tr><td>70</td><td>42</td></tr>
  </tbody>
  <tfoot><tr><td>Average</td><td>75</td><td>44</td></tr></tfoot>
</table>`,prev:true,
q:['Difference between colspan and rowspan?','colspan merges a cell across multiple columns (horizontally); rowspan merges it across multiple rows (vertically).']},

{s:'links',t:'HTML Lists',tag:'<ul> <ol> <dl>',
why:'Lists group related items — menus, steps, features. Navigation bars are built from lists.',
simple:['Unordered list [[<ul>]] — bullets. Each item is [[<li>]].','Ordered list [[<ol>]] — numbers. Each item is [[<li>]].','Description list [[<dl>]] — term [[<dt>]] + description [[<dd>]].','Lists can be nested: a [[<ul>]] inside an [[<li>]].'],
adv:['[[<ol type="A|a|I|i|1">]] changes numbering; [[start="5"]] begins at 5; [[reversed]] counts down.','[[list-style-type: square|circle|disc|none]] changes bullets in CSS.','A horizontal nav bar = [[<ul>]] with [[list-style:none]] and [[<li>]] set to [[display:inline-block]] or a flex container.'],
code:`<ul style="list-style-type:square">
  <li>Coffee</li>
  <li>Tea
    <ul><li>Black tea</li><li>Green tea</li></ul>
  </li>
</ul>
<ol type="I" start="3">
  <li>Third</li><li>Fourth</li>
</ol>
<dl>
  <dt>HTML</dt><dd>- structure of a page</dd>
  <dt>CSS</dt><dd>- style of a page</dd>
</dl>`,prev:true,
q:['Which list uses <dt> and <dd>?','The description list <dl>: <dt> is the term and <dd> is its description.']},

{s:'structure',t:'Block & Inline',tag:'display: block vs inline',fig:'blockinline',
why:'Every element is either block or inline by default. This one idea explains most layout surprises.',
simple:['Block elements start on a new line and take the full width: [[<div> <p> <h1> <ul> <li> <table> <form> <section>]].','Inline elements stay in the line and take only needed width: [[<span> <a> <img> <b> <strong> <em> <input> <label>]].','Inline elements cannot contain block elements.','[[<div>]] is the generic block container; [[<span>]] is the generic inline container.'],
adv:['Inline elements ignore top/bottom margin and [[width]]/[[height]]; use [[display:inline-block]] to keep them inline but sizeable.','Change behaviour with CSS [[display:block|inline|inline-block|flex|grid|none]].','[[<img>]] and [[<input>]] are "replaced" inline elements, so width/height do work on them.'],
code:`<div style="border:2px solid tomato">A div (block) – full width</div>
<p style="border:2px solid steelblue">A paragraph (block)</p>
<p>Here is a <span style="border:2px solid seagreen">span (inline)</span>
and a <a href="#">link (inline)</a> inside one line.</p>`,prev:true,
q:['Name three block and three inline elements.','Block: <div>, <p>, <h1>. Inline: <span>, <a>, <img>.']},

{s:'structure',t:'HTML Div',tag:'<div>',
why:'<div> is the general-purpose box used to group content and build layouts with CSS.',
simple:['[[<div>]] is a block container with no meaning of its own.','Groups elements so they can be styled or positioned together.','No required attributes; usually given [[class]] or [[id]].'],
adv:['Center a div horizontally: [[margin:auto]] with a [[width]].','Put divs side by side: [[display:flex]] on the parent (modern), or [[display:grid]], or the old [[float:left]].','Prefer semantic tags ([[<header> <nav> <main> <section>]]) when the content has a meaning; use div only for pure styling hooks.'],
code:`<style>
 .row{display:flex;gap:10px}
 .row>div{flex:1;padding:12px;color:#fff}
</style>
<div style="background:#333;color:#fff;padding:10px;width:60%;margin:auto">Centered div</div><br>
<div class="row">
  <div style="background:#e91e63">London</div>
  <div style="background:#3f51b5">Oslo</div>
  <div style="background:#009688">Rome</div>
</div>`,prev:true,
q:['How do you place three divs side by side?','Make their parent display:flex (or display:grid with grid-template-columns). Older method: float:left on each div.']},

{s:'structure',t:'HTML Classes',tag:'class=""',
why:'Classes let you style many elements the same way and select them in JavaScript.',
simple:['Add with [[class="city"]]; many elements can share one class.','Select in CSS with a dot: [[.city { background: tomato; }]].','An element can have several classes separated by spaces: [[class="city main"]].','Class names are case-sensitive.'],
adv:['JavaScript: [[document.getElementsByClassName("city")]] or [[document.querySelectorAll(".city")]].','[[el.classList.add/remove/toggle("active")]] switches styles dynamically.','Different element types can share a class — [[<h2 class="city">]] and [[<p class="city">]].'],
code:`<style>
 .city{background:tomato;color:#fff;padding:8px}
 .main{text-align:center;border:3px solid #000}
</style>
<h2 class="city">London</h2>
<p class="city main">Paris (two classes)</p>
<button onclick="document.querySelectorAll('.city').forEach(e=>e.style.display=e.style.display==='none'?'':'none')">Hide / show all .city</button>`,prev:true,
q:['Class vs id?','A class can be used on many elements (CSS selector .name). An id must be unique on the page (CSS selector #name).']},

{s:'structure',t:'HTML Id',tag:'id=""',
why:'An id identifies one unique element — for styling, JavaScript and in-page bookmark links.',
simple:['[[id="myHeader"]] must be unique in the page.','Select in CSS with a hash: [[#myHeader { color: blue; }]].','Id names are case-sensitive, need at least one character, and must not contain spaces.','Bookmark: [[<a href="#myHeader">]] jumps to that element.'],
adv:['JavaScript: [[document.getElementById("myHeader")]] — the fastest DOM lookup.','Id selectors have higher specificity than classes, so they override class rules.','Duplicate ids break [[getElementById]], label [[for]] links and accessibility relations ([[aria-labelledby]]).'],
code:`<style>#myHeader{background:lightblue;color:black;padding:10px}</style>
<h2 id="myHeader">My Header</h2>
<button onclick="document.getElementById('myHeader').innerHTML='Changed by id!'">Change header</button>`,prev:true,
q:['Can two elements share the same id?','No. An id must be unique within the page. Use a class for multiple elements.']},

{s:'structure',t:'HTML Buttons',tag:'<button>',
why:'Buttons trigger actions — submitting forms, opening menus, running JavaScript.',
simple:['[[<button>Click me</button>]] creates a clickable button.','Use [[onclick]] to run JavaScript.','Inside a form, set [[type="submit"]], [[type="reset"]] or [[type="button"]].','[[disabled]] makes it unclickable.'],
adv:['The default type inside a form is [[submit]] — always set [[type="button"]] for non-submit buttons to avoid accidental submits.','Use [[<button>]] for actions and [[<a>]] for navigation — screen readers announce them differently.','A button can contain HTML (icons + text), unlike [[<input type="button">]].'],
code:`<button type="button" onclick="this.nextElementSibling.textContent='Clicked at '+new Date().toLocaleTimeString()">Click me</button>
<span></span><br><br>
<button disabled>Disabled</button>
<button style="background:#04AA6D;color:#fff;border:0;padding:10px 20px;border-radius:6px">Styled</button>`,prev:true,
q:['What is the default type of a <button> inside a form?','submit — clicking it submits the form unless you set type="button".']},

{s:'structure',t:'HTML Iframes',tag:'<iframe>',
why:'An iframe embeds another web page inside yours — maps, videos, widgets.',
simple:['[[<iframe src="url" title="description"></iframe>]].','Set size with [[width]] and [[height]] or CSS.','Remove the border with CSS [[border:none]].','A link can open inside an iframe: give the iframe [[name="f1"]] and the link [[target="f1"]].'],
adv:['Always add a [[title]] for screen readers.','[[sandbox]] restricts what the embedded page can do (scripts, forms, popups) — important for untrusted content.','Many sites block being framed with the [[X-Frame-Options]] or CSP [[frame-ancestors]] header.','[[srcdoc]] embeds HTML directly instead of a URL; [[loading="lazy"]] defers it.'],
code:`<iframe title="Inline demo" style="border:2px solid red;width:100%;height:90px"
 srcdoc="<h3 style='font-family:sans-serif'>I am a page inside an iframe</h3>"></iframe>
<!-- Real use: -->
<!-- <iframe src="https://www.w3schools.com" width="600" height="400" title="W3Schools"></iframe> -->`,prev:true,
q:['How can a link open a page inside an iframe?','Give the iframe a name (name="iframe_a") and set the link\'s target to that name (target="iframe_a").']},

{s:'structure',t:'HTML JavaScript',tag:'<script>, <noscript>',
why:'JavaScript makes pages interactive: reacting to clicks, changing content, validating forms.',
simple:['[[<script>]] holds JavaScript code or links to a file: [[<script src="app.js"><\/script>]].','JS can change content: [[document.getElementById("demo").innerHTML = "Hi"]].','JS can change styles and attributes too.','[[<noscript>]] shows content if JavaScript is disabled.'],
adv:['Scripts block page parsing; put them at the end of [[<body>]] or use [[defer]] (runs after parsing, in order) or [[async]] (runs as soon as loaded, any order).','[[type="module"]] enables ES modules ([[import]]/[[export]]) and is deferred by default.','Avoid inline [[onclick]] in large apps — use [[addEventListener]] to separate behaviour from markup.'],
code:`<p id="demo">Original text</p>
<button onclick="change()">Run JavaScript</button>
<script>
function change(){
  const p = document.getElementById("demo");
  p.innerHTML = "Hello JavaScript!";
  p.style.color = "red";
  p.style.fontSize = "24px";
}
<\/script>
<noscript>Your browser does not support JavaScript!</noscript>`,prev:true,
q:['Difference between async and defer?','Both download without blocking. defer runs after HTML parsing, in document order. async runs as soon as it downloads, in any order.']},

{s:'structure',t:'HTML File Paths',tag:'Absolute vs relative',
why:'Wrong paths are the number-one reason images, CSS and links break when a site goes live.',
simple:['[[picture.jpg]] — same folder as the current page.','[[images/picture.jpg]] — inside the images folder of the current folder.','[[/images/picture.jpg]] — images folder at the root of the website.','[[../picture.jpg]] — one folder up.'],
adv:['Absolute URL = full address ([[https://site.com/img/a.jpg]]); relative = path from current location.','Prefer relative paths inside your own site — they keep working on localhost and when the domain changes.','[[<base href="https://site.com/">]] in [[<head>]] changes what all relative URLs resolve against.'],
code:`<!-- Folder: /site/blog/post.html -->
<img src="photo.jpg">            <!-- /site/blog/photo.jpg -->
<img src="images/photo.jpg">     <!-- /site/blog/images/photo.jpg -->
<img src="/images/photo.jpg">    <!-- /images/photo.jpg (site root) -->
<img src="../photo.jpg">         <!-- /site/photo.jpg -->`,prev:false,
q:['What does ../ mean in a path?','Go up one folder level from the current file\'s folder.']},

{s:'structure',t:'HTML Head',tag:'<head> <meta> <link> <base>',
why:'The head holds the page\'s settings: title, character set, viewport, CSS, scripts and SEO descriptions.',
simple:['Elements allowed in head: [[<title> <style> <meta> <link> <script> <base>]].','[[<meta charset="UTF-8">]] sets the character set.','[[<meta name="viewport" content="width=device-width, initial-scale=1.0">]] makes the page mobile-friendly.','[[<meta name="description" content="...">]] and [[keywords]], [[author]] describe the page.'],
adv:['[[<meta http-equiv="refresh" content="30">]] reloads every 30s (avoid — bad for accessibility).','Open Graph tags ([[<meta property="og:title">]]) control previews when shared on social media.','[[<link rel="preload">]] / [[preconnect]] speed up loading of critical resources.','Only one [[<base>]] element is allowed per page.'],
code:`<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Free HTML exam notes">
  <meta name="keywords" content="HTML, CSS, notes">
  <meta name="author" content="Kotireddy">
  <title>HTML Notes</title>
  <link rel="stylesheet" href="styles.css">
  <base href="https://www.w3schools.com/" target="_blank">
</head>`,prev:false,
q:['Why is the viewport meta tag important?','It tells mobile browsers to use the device width instead of a zoomed-out desktop width, which is required for responsive design.']}
);
