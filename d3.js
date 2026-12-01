NOTES.push(
{s:'structure',t:'HTML Layout',tag:'Semantic page layout',fig:'layout',
why:'Real websites have a header, navigation, content, sidebar and footer. HTML5 gives a tag for each part.',
simple:['[[<header>]] top area / intro, [[<nav>]] navigation links, [[<section>]] a themed section, [[<article>]] self-contained content.','[[<aside>]] sidebar content, [[<footer>]] bottom area, [[<main>]] the main unique content.','Layout techniques: CSS frameworks, float, flexbox, grid.'],
adv:['CSS Grid is best for two-dimensional page layout; Flexbox for one-dimensional rows or columns.','Float layouts are old and need clearing ([[clear:both]] / clearfix).','Use media queries to stack columns on small screens.'],
code:`<style>
 *{box-sizing:border-box} body{margin:0;font-family:sans-serif}
 header{background:#666;color:#fff;padding:12px;text-align:center}
 .wrap{display:flex;flex-wrap:wrap}
 nav{flex:1 1 120px;background:#ccc;padding:10px}
 article{flex:3 1 200px;background:#f1f1f1;padding:10px}
 footer{background:#777;color:#fff;padding:8px;text-align:center}
</style>
<header><h3 style="margin:0">Cities</h3></header>
<div class="wrap">
  <nav><ul><li>London</li><li>Paris</li><li>Tokyo</li></ul></nav>
  <article><h4>London</h4><p>London is the capital city of England.</p></article>
</div>
<footer>Footer</footer>`,prev:true,
q:['Which HTML5 element holds the dominant, unique content of a page?','<main> — there should be only one visible <main> per page.']},

{s:'structure',t:'HTML Responsive',tag:'Works on every screen',
why:'Most visitors use phones. Responsive design makes one page look good on mobile, tablet and desktop.',
simple:['Always add the viewport meta tag.','Responsive images: [[style="max-width:100%;height:auto"]] — never larger than the container.','Responsive text: [[font-size:10vw]] (vw = 1% of viewport width).','Media queries change styles at breakpoints: [[@media (max-width:600px) { ... }]].'],
adv:['Mobile-first: write base styles for small screens, add [[min-width]] media queries for larger ones.','[[<picture>]] and [[srcset]] deliver smaller files to small screens.','Frameworks: Bootstrap, W3.CSS; modern CSS: [[clamp()]], container queries, grid [[auto-fit]] with [[minmax()]].'],
code:`<style>
 .col{float:left;width:33.33%;padding:10px;color:#fff}
 @media (max-width:500px){ .col{width:100%} }
 .row::after{content:"";display:table;clear:both}
</style>
<p style="font-size:4vw">Resize the window – this text scales (4vw).</p>
<div class="row">
  <div class="col" style="background:#e91e63">Column 1</div>
  <div class="col" style="background:#3f51b5">Column 2</div>
  <div class="col" style="background:#009688">Column 3</div>
</div>`,prev:true,
q:['What is a media query?','A CSS rule that applies styles only when a condition is true, e.g. @media (max-width:600px) for screens 600px wide or smaller.']},

{s:'text',t:'Computer Code',tag:'<code> <kbd> <samp> <var>',
why:'Technical writing needs to show code, keyboard keys and program output clearly.',
simple:['[[<code>]] a piece of computer code (monospace).','[[<kbd>]] keyboard input: [[<kbd>Ctrl</kbd> + <kbd>C</kbd>]].','[[<samp>]] sample output from a program.','[[<var>]] a variable in maths or programming (italic).'],
adv:['[[<code>]] does not keep whitespace — wrap it in [[<pre>]] for multi-line code blocks.','These tags are semantic: tools and screen readers can identify them.'],
code:`<p>Press <kbd>Ctrl</kbd> + <kbd>S</kbd> to save.</p>
<p>Message from computer: <samp>File not found.</samp></p>
<p>Area = <var>l</var> × <var>b</var></p>
<pre><code>x = 5;
y = 6;
z = x + y;</code></pre>`,prev:true,
q:['How do you display multi-line code keeping its indentation?','Wrap <code> in <pre>: <pre><code>...</code></pre>.']},

{s:'structure',t:'HTML Semantics',tag:'Meaningful tags',
why:'Semantic tags describe their content. They improve accessibility, SEO and make code easier to read.',
simple:['Semantic = the tag name tells the meaning: [[<form> <table> <article>]]. Non-semantic: [[<div> <span>]].','HTML5 semantic elements: [[<header> <nav> <main> <section> <article> <aside> <footer> <figure> <figcaption> <details> <summary> <mark> <time>]].','[[<figure>]] + [[<figcaption>]] = an image with its caption.','[[<details>]] + [[<summary>]] = a built-in show/hide box.'],
adv:['[[<article>]] makes sense on its own (blog post, news story, comment). [[<section>]] groups related content, usually with a heading.','[[<time datetime="2026-12-01">]] gives machines a readable date.','Screen readers expose [[<nav>]], [[<main>]], [[<header>]], [[<footer>]] as landmarks users can jump to.'],
code:`<article>
  <header><h3>Learning HTML</h3><time datetime="2026-12-01">1 Dec 2026</time></header>
  <p>Semantic tags make pages easier for everyone.</p>
  <figure>
    <div style="width:120px;height:60px;background:linear-gradient(135deg,#ff7043,#ffd54f)"></div>
    <figcaption>Fig.1 – A gradient box</figcaption>
  </figure>
  <details><summary>Click to show the answer</summary><p>Hidden text revealed!</p></details>
</article>`,prev:true,
q:['Article vs section?','<article> is independent, self-contained content that could be distributed alone. <section> is a thematic grouping of content inside a page, typically with a heading.']},

{s:'structure',t:'HTML Dialog',tag:'<dialog>',
why:'<dialog> gives you a native popup/modal box without any library — focus handling and the Esc key are built in.',
simple:['[[<dialog id="d">...</dialog>]] is hidden by default.','[[d.showModal()]] opens it as a modal (background blocked); [[d.show()]] opens it non-modal.','[[d.close()]] closes it; Esc also closes a modal.','The [[open]] attribute marks it as visible.'],
adv:['Style the backdrop with [[dialog::backdrop { background: rgba(0,0,0,.5) }]].','A form inside with [[method="dialog"]] closes the dialog on submit and sets [[returnValue]] to the button\'s value.','Use the [[closedby]] attribute ([[any]], [[closerequest]], [[none]]) to control light-dismiss in newer browsers.'],
code:`<dialog id="dlg" style="border-radius:10px">
  <p>Hello! I am a modal dialog.</p>
  <form method="dialog"><button value="ok">Close</button></form>
</dialog>
<button onclick="document.getElementById('dlg').showModal()">Open dialog</button>`,prev:true,
q:['Difference between show() and showModal()?','showModal() opens it on top with a backdrop and makes the rest of the page inert; show() opens it inline without blocking the page.']},

{s:'chars',t:'HTML Style Guide',tag:'Clean code habits',
why:'Consistent, clean code is easier to read, debug and maintain — and graders notice it.',
simple:['Always declare [[<!DOCTYPE html>]] and use lowercase element and attribute names.','Close all elements; quote attribute values.','Always add [[alt]], [[width]] and [[height]] to images.','Indent nested elements with 2 spaces; avoid long lines.'],
adv:['Do not omit [[<html>]], [[<head>]], [[<body>]] even though browsers tolerate it.','Use lowercase file names — servers like Apache are case-sensitive ([[London.jpg]] ≠ [[london.jpg]]).','No spaces around [[=]] in attributes; keep one style for the whole project.','Validate with validator.w3.org.'],
code:`<!-- Good -->
<img src="html5.gif" alt="HTML5" style="width:128px;height:128px">
<ul>
  <li>London</li>
  <li>Paris</li>
</ul>

<!-- Bad -->
<IMG SRC=html5.gif>
<UL><LI>London<LI>Paris</UL>`,prev:false,
q:['Why should file names be lowercase?','Many web servers are case-sensitive, so "Photo.JPG" and "photo.jpg" are different files. Lowercase avoids broken links.']},

{s:'chars',t:'HTML Entities',tag:'&lt; &gt; &amp; &nbsp;',
why:'Some characters are reserved in HTML. Entities let you display them as text.',
simple:['Syntax: [[&name;]] or [[&#number;]].','[[&lt;]] = <, [[&gt;]] = >, [[&amp;]] = &, [[&quot;]] = ", [[&apos;]] = \'.','[[&nbsp;]] = non-breaking space (also stops a line break between words).','[[&copy;]] ©, [[&reg;]] ®, [[&euro;]] €, [[&pound;]] £, [[&yen;]] ¥.'],
adv:['Entity names are case-sensitive.','Numbers are more widely supported than names: [[&#60;]] = <.','Diacritical marks combine with letters: [[a&#768;]] = à.'],
code:`<p>To show a tag write: &lt;p&gt; text &lt;/p&gt;</p>
<p>Tom &amp; Jerry &copy; 2026 &reg;</p>
<p>Price: &euro;10 &nbsp; &pound;8 &nbsp; &#8377;900</p>
<p>10&nbsp;km never breaks between 10 and km.</p>`,prev:true,
q:['How do you display "<p>" as text on a page?','Write &lt;p&gt; — the browser shows <p> instead of treating it as a tag.']},

{s:'chars',t:'Symbols & Emojis',tag:'&#8364; &#128512;',
why:'Maths symbols, arrows, Greek letters and emojis are all characters you can insert with codes.',
simple:['Maths: [[&forall;]] ∀, [[&part;]] ∂, [[&sum;]] ∑, [[&infin;]] ∞.','Greek: [[&Alpha;]] Α, [[&beta;]] β, [[&pi;]] π.','Arrows: [[&larr;]] ←, [[&rarr;]] →, [[&uarr;]] ↑.','Emojis are UTF-8 characters: [[&#128512;]] 😀, [[&#128525;]] 😍.'],
adv:['Emojis display only if the page uses UTF-8 and the device has an emoji font.','Emojis are text, so [[font-size]] makes them bigger.','Hex form also works: [[&#x1F600;]].'],
code:`<p>Maths: &sum; &infin; &radic;2 &ne; 1.4 &le; &pi;</p>
<p>Arrows: &larr; &uarr; &rarr; &darr;</p>
<p style="font-size:40px">&#128512; &#128525; &#128151;</p>`,prev:true,
q:['Why might an emoji not display?','The page is not using UTF-8, or the device/font does not support that emoji.']},

{s:'chars',t:'Charsets & URL Encoding',tag:'UTF-8, %20',
why:'The browser must know how to decode text, and URLs may only contain certain characters.',
simple:['Set character set: [[<meta charset="UTF-8">]] — UTF-8 covers almost every language and symbol.','History: ASCII (128 chars) → ANSI/Windows-1252 → ISO-8859-1 → UTF-8 (HTML5 default).','URLs can only use ASCII; other characters are encoded as [[%]] + two hex digits.','Space in a URL becomes [[%20]] (or [[+]] in form data).'],
adv:['UTF-8 is backward compatible with ASCII for the first 128 characters.','Common encodings: [[%2F]] = /, [[%3F]] = ?, [[%26]] = &, [[%3D]] = =.','JavaScript: [[encodeURIComponent("a b&c")]] → [[a%20b%26c]].'],
code:`<form onsubmit="event.preventDefault();o.textContent=encodeURIComponent(t.value)">
  <input id="t" value="Hello World & Co?">
  <button>Encode</button>
</form>
<p>Encoded: <b id="o"></b></p>`,prev:true,
q:['What is the URL-encoded form of a space?','%20 (form submissions may use + instead).']},

{s:'chars',t:'HTML Performance',tag:'Fast pages',
why:'Slow pages lose visitors and rank lower in search. Small HTML choices make a big difference.',
simple:['Set [[width]] and [[height]] on images to avoid layout shifts.','Use [[loading="lazy"]] on images below the fold.','Put scripts at the end or use [[defer]].','Compress images and use modern formats (WebP, AVIF).'],
adv:['Core Web Vitals: LCP (load), INP (responsiveness), CLS (visual stability).','[[<link rel="preload">]] for critical fonts/images; [[preconnect]] for third-party domains.','Minify HTML/CSS/JS and enable gzip/brotli on the server; reduce DOM size.','[[fetchpriority="high"]] on the hero image.'],
code:`<link rel="preconnect" href="https://fonts.gstatic.com">
<link rel="preload" href="hero.webp" as="image">
<img src="hero.webp" width="1200" height="600" alt="Hero" fetchpriority="high">
<img src="footer.jpg" width="400" height="300" alt="Team" loading="lazy">
<script src="app.js" defer><\/script>`,prev:false,
q:['What does loading="lazy" do?','The browser delays loading the image until it is about to scroll into view, saving bandwidth and speeding up the first load.']},

{s:'chars',t:'HTML SEO',tag:'Search engine optimisation',
why:'Good HTML helps Google understand and rank your page, bringing free visitors.',
simple:['Unique, descriptive [[<title>]] and [[<meta name="description">]] on every page.','One [[<h1>]], then logical [[<h2>]]–[[<h6>]].','Descriptive [[alt]] text on images and meaningful link text (not "click here").','Use semantic elements and a mobile-friendly viewport.'],
adv:['Structured data (JSON-LD in [[<script type="application/ld+json">]]) enables rich results.','[[<link rel="canonical" href="...">]] tells search engines the preferred URL for duplicate pages.','[[<meta name="robots" content="noindex">]] keeps a page out of search.','Clean, readable URLs and fast loading also matter.'],
code:`<head>
  <title>Best Biryani in Hyderabad | Foodie Guide</title>
  <meta name="description" content="Top 10 biryani spots in Hyderabad, tested and rated.">
  <link rel="canonical" href="https://example.com/biryani-hyderabad">
</head>
<body>
  <h1>Best Biryani in Hyderabad</h1>
  <img src="biryani.jpg" alt="Plate of Hyderabadi dum biryani">
  <a href="/menu">See the full menu</a>
</body>`,prev:false,
q:['Why is "click here" bad link text?','It tells search engines and screen-reader users nothing about the destination. Descriptive text like "See the full menu" is better.']},

{s:'forms',t:'HTML Forms',tag:'<form>',fig:'form',
why:'Forms collect user input — login, registration, search, payment. They are how users send data to a server.',
simple:['[[<form action="/action.php" method="get|post">]] wraps all inputs.','[[<input type="text" name="fname">]] — the [[name]] is required, or the value is not sent.','[[<label for="fname">]] links a caption to an input with the same [[id]].','[[<input type="submit">]] sends the form to the [[action]] URL.'],
adv:['GET adds data to the URL ([[?fname=John]]) — bookmarkable, visible, length-limited; never for passwords.','POST sends data in the request body — for sensitive or large data, not bookmarkable.','[[<fieldset>]] + [[<legend>]] group related inputs.','Clicking a [[<label>]] focuses its input — bigger click target and required for accessibility.'],
code:`<form action="/action_page.php" method="get">
  <fieldset>
    <legend>Personal info</legend>
    <label for="fname">First name:</label><br>
    <input type="text" id="fname" name="fname" value="John"><br>
    <label for="lname">Last name:</label><br>
    <input type="text" id="lname" name="lname" value="Doe"><br>
    <input type="radio" id="m" name="g" value="m"><label for="m">Male</label>
    <input type="radio" id="f" name="g" value="f"><label for="f">Female</label><br>
    <input type="checkbox" id="c" name="agree"><label for="c">I agree</label><br><br>
    <input type="submit" value="Submit">
  </fieldset>
</form>`,prev:true,
q:['GET vs POST?','GET sends form data in the URL (visible, bookmarkable, limited length). POST sends it in the request body (not visible in the URL, no size limit) — use POST for sensitive data.']},

{s:'forms',t:'Form Attributes',tag:'action, method, target…',
why:'Form attributes decide where data goes, how it is sent and how the browser behaves.',
simple:['[[action]] — URL that receives the data.','[[method]] — [[get]] (default) or [[post]].','[[target]] — [[_blank]] shows the response in a new tab.','[[autocomplete="on|off"]] and [[novalidate]] (skip built-in validation).'],
adv:['[[enctype="multipart/form-data"]] is required for file uploads (with POST).','[[accept-charset]] sets encoding; [[name]] identifies the form in scripts.','[[rel]] sets the relationship of the linked resource.'],
code:`<form action="/upload" method="post" enctype="multipart/form-data"
      target="_blank" autocomplete="on">
  <input type="file" name="photo">
  <input type="submit" value="Upload">
</form>`,prev:true,
q:['Which enctype is needed to upload files?','multipart/form-data, together with method="post".']},

{s:'forms',t:'Form Elements',tag:'<select> <textarea> …',
why:'Beyond text boxes, forms need dropdowns, multi-line text, grouped options and autocomplete lists.',
simple:['[[<select>]] + [[<option>]] = dropdown. [[selected]] pre-selects one.','[[<textarea rows="4" cols="40">]] = multi-line text.','[[<button>]] = clickable button.','[[<fieldset>]]/[[<legend>]] group fields.'],
adv:['[[<optgroup label="...">]] groups options; [[multiple]] allows several selections; [[size]] shows several rows.','[[<datalist>]] gives suggestions for an [[<input list="id">]] while still allowing free text.','[[<output>]] shows the result of a calculation; [[<meter>]] and [[<progress>]] show values.'],
code:`<form oninput="r.value=parseInt(a.value)+parseInt(b.value)">
  <select name="cars">
    <optgroup label="Swedish"><option>Volvo</option><option>Saab</option></optgroup>
    <optgroup label="German"><option selected>Audi</option></optgroup>
  </select>
  <input list="browsers" placeholder="Browser…">
  <datalist id="browsers"><option value="Chrome"><option value="Firefox"><option value="Edge"></datalist><br><br>
  <textarea rows="2" cols="30">Multi-line text…</textarea><br>
  <input type="range" id="a" value="50"> + <input type="number" id="b" value="10" style="width:60px">
  = <output name="r" for="a b">60</output>
</form>`,prev:true,
q:['How is <datalist> different from <select>?','<datalist> only suggests values for an <input>; the user can still type anything. <select> forces a choice from the list.']},

{s:'forms',t:'Input Types',tag:'type="email|date|range…"',
why:'HTML5 input types give the right keyboard on phones, built-in validation and native pickers — without JavaScript.',
simple:['Text-like: [[text]], [[password]], [[email]], [[url]], [[tel]], [[search]], [[number]].','Pickers: [[date]], [[time]], [[datetime-local]], [[month]], [[week]], [[color]], [[file]].','Choices: [[checkbox]] (many), [[radio]] (one per [[name]] group), [[range]] (slider).','Buttons: [[submit]], [[reset]], [[button]], [[image]]; [[hidden]] stores invisible data.'],
adv:['[[email]] and [[url]] validate format on submit.','[[number]]/[[range]]/[[date]] accept [[min]], [[max]], [[step]].','Mobile browsers show a numeric keypad for [[tel]] and [[number]], [[@]] key for [[email]].','Hidden inputs are still visible in the source — never trust them for security.'],
code:`<form>
  <input type="email" placeholder="email" required>
  <input type="password" placeholder="password"><br><br>
  <input type="date"> <input type="time"> <input type="color" value="#ff6347"><br><br>
  <input type="number" min="1" max="5" value="3">
  <input type="range" min="0" max="10"><br><br>
  <input type="search" placeholder="search"> <input type="file"><br><br>
  <input type="submit"> <input type="reset">
</form>`,prev:true,
q:['Checkbox vs radio?','Checkboxes let the user choose zero or more options. Radio buttons with the same name let the user choose exactly one.']},

{s:'forms',t:'Input Attributes',tag:'required, pattern, placeholder…',
why:'These attributes add validation and hints so users fill forms correctly before data reaches the server.',
simple:['[[value]] initial value, [[placeholder]] hint text, [[required]] must be filled.','[[readonly]] cannot be edited but is submitted; [[disabled]] cannot be edited and is NOT submitted.','[[maxlength]], [[size]], [[min]], [[max]], [[step]].','[[autofocus]] focuses on page load; [[multiple]] allows several files/emails.'],
adv:['[[pattern="[A-Za-z]{3}"]] validates with a regular expression; add [[title]] to explain the rule.','Input-form attributes: [[form="formId"]] places an input outside its form; [[formaction]], [[formmethod]], [[formtarget]], [[formnovalidate]] override form settings on a submit button.','[[autocomplete="email|current-password|one-time-code"]] helps password managers.','Client-side validation is for user experience only — always validate again on the server.'],
code:`<form onsubmit="event.preventDefault();this.querySelector('p').textContent='Valid! Submitted.'">
  <input name="code" pattern="[A-Za-z]{3}" title="Three letters" placeholder="3 letters" required>
  <input value="Read only" readonly>
  <input value="Disabled" disabled><br><br>
  <input type="number" min="18" max="60" step="1" placeholder="Age 18-60">
  <input maxlength="5" placeholder="max 5 chars"><br><br>
  <button>Submit</button> <button formnovalidate>Submit without validation</button>
  <p style="color:green"></p>
</form>`,prev:true,
q:['readonly vs disabled?','Both prevent editing. A readonly field can be focused and IS submitted; a disabled field cannot be focused and is NOT submitted.']}
);
