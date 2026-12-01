const SECTIONS=[
 {id:'basics',name:'Basics',c:'y'},
 {id:'text',name:'Text & styling',c:'p'},
 {id:'links',name:'Links, images & tables',c:'b'},
 {id:'structure',name:'Structure & layout',c:'o'},
 {id:'chars',name:'Characters & quality',c:'y'},
 {id:'forms',name:'Forms',c:'p'},
 {id:'media',name:'Graphics & media',c:'b'},
 {id:'a11y',name:'Accessibility',c:'o'},
 {id:'apis',name:'Web APIs',c:'y'},
 {id:'exam',name:'Exam revision',c:'p'}
];
const NOTES=[
{s:'basics',t:'Introduction',tag:'What HTML is',fig:'tree',
why:'Every web page you have ever opened is built on HTML. It gives content its meaning and structure, so browsers, search engines and screen readers know what each piece is.',
simple:['HTML = HyperText Markup Language. It is a markup language, not a programming language (no logic, loops or variables).','A page is made of elements written with tags: [[<p>Hello</p>]].','The browser reads the HTML file and renders (draws) it; it never shows the tags themselves.','Current version is HTML5, a living standard maintained by WHATWG.'],
adv:['The browser parses HTML into the DOM (Document Object Model), a tree of nodes. CSS styles that tree and JavaScript changes it.','[[<!DOCTYPE html>]] switches the browser into standards mode; without it, quirks mode emulates old buggy browsers.','HTML is forgiving: the parser auto-closes many elements and fixes errors, so invalid code may still "work" but behave differently across tools.'],
code:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My First Page</title>
</head>
<body>
  <h1>My First Heading</h1>
  <p>My first paragraph.</p>
</body>
</html>`,prev:true,
q:['What does the <!DOCTYPE html> declaration do?','It tells the browser the document is HTML5 and makes it render in standards mode. It is not an HTML tag, and it must be the very first line.']},

{s:'basics',t:'HTML Editors',tag:'Where you write it',
why:'HTML is plain text, so any editor works. Knowing how to save and open a file correctly is the first practical skill examiners check.',
simple:['You can write HTML in Notepad (Windows) or TextEdit (Mac, set to plain text).','Professional editors: VS Code, Sublime Text, WebStorm — they add colour highlighting and auto-complete.','Save the file with the extension [[.html]] (or [[.htm]]) and UTF-8 encoding.','Open the file in any browser to view the result; refresh after each change.'],
adv:['VS Code extensions like Live Server reload the page automatically on save.','The Emmet shortcut [[!]] + Tab expands into a full HTML5 boilerplate.','Use the browser DevTools (F12 → Elements) to inspect the live DOM and see how the parser fixed your markup.'],
code:`<!-- Save as index.html, then double-click it -->
<!DOCTYPE html>
<html>
<body>
  <h1>Saved from Notepad!</h1>
</body>
</html>`,prev:true,
q:['Which file extensions can an HTML document use?','.html or .htm. Both work; .html is the modern convention. index.html is the default page a web server serves for a folder.']},

{s:'basics',t:'HTML Basic',tag:'Document skeleton',
why:'Every exam starts with the skeleton. These few tags are required on every page you build.',
simple:['[[<html>]] is the root element; everything goes inside it.','[[<head>]] holds information about the page (title, charset, links to CSS) — it is not shown on the page.','[[<body>]] holds everything visible: headings, paragraphs, images, links.','Headings: [[<h1>]]…[[<h6>]]. Paragraphs: [[<p>]]. Links: [[<a href>]]. Images: [[<img src alt>]].'],
adv:['Always set [[lang]] on [[<html>]] — screen readers use it for pronunciation and search engines for language targeting.','[[<meta charset="UTF-8">]] should appear in the first 1024 bytes of the file so the browser decodes text correctly.','Tags are case-insensitive, but lowercase is the standard and required in XHTML.'],
code:`<!DOCTYPE html>
<html lang="en">
<body>
  <h1>Heading</h1>
  <p>A paragraph.</p>
  <a href="https://www.w3schools.com">A link</a><br>
  <img src="logo.png" alt="Company logo" width="104" height="40">
</body>
</html>`,prev:true,
q:['What is the difference between <head> and <body>?','<head> contains metadata (title, meta tags, links to CSS/JS) that is not displayed. <body> contains all content that is displayed in the browser window.']},

{s:'basics',t:'HTML Elements',tag:'Start tag + content + end tag',
why:'Elements are the building blocks. Understanding nesting and empty elements prevents the most common markup bugs.',
simple:['An element = start tag + content + end tag: [[<h1>Title</h1>]].','Elements can be nested: [[<p>This is <b>bold</b></p>]].','Empty (void) elements have no content and no end tag: [[<br>]], [[<hr>]], [[<img>]], [[<input>]], [[<meta>]], [[<link>]].','Never skip end tags — it may work but gives unpredictable results.'],
adv:['Close nested elements in reverse order: [[<b><i>text</i></b>]], never [[<b><i>text</b></i>]].','Void elements may be written [[<br>]] or [[<br />]] in HTML5; the slash is ignored.','Some elements have content models: a [[<p>]] cannot contain block elements like [[<div>]] — the parser closes the [[<p>]] early.'],
code:`<p>This paragraph has a <strong>nested</strong> element.</p>
<p>Line one<br>Line two (br is an empty element)</p>
<hr>
<p>Above is a horizontal rule.</p>`,prev:true,
q:['Name four empty (void) elements.','<br>, <hr>, <img>, <input> (also <meta>, <link>, <source>, <area>, <col>, <wbr>, <track>, <embed>).']},

{s:'basics',t:'HTML Attributes',tag:'Extra info on a tag',
why:'Attributes configure elements: where a link goes, which image to show, how to identify an element for CSS and JavaScript.',
simple:['Attributes go in the start tag as [[name="value"]].','[[href]] on [[<a>]] gives the link address; [[src]] on [[<img>]] gives the image path.','[[alt]] gives alternative text for images; [[width]] / [[height]] set size.','[[style]], [[lang]], [[title]] (tooltip text), [[id]] and [[class]] are very common.'],
adv:['Global attributes work on every element: [[id class style title lang hidden tabindex data-* contenteditable draggable dir]].','Boolean attributes are true just by being present: [[<input disabled>]]. Writing [[disabled="false"]] still disables it.','Always quote values; double quotes are standard. Values containing double quotes need single quotes: [[title=\'John "Shotgun" Nelson\']].','Custom data: [[data-price="99"]] is read in JS with [[el.dataset.price]].'],
code:`<a href="https://www.w3schools.com" title="Go to W3Schools">Hover me</a>
<p style="color:red;" lang="en">Red paragraph</p>
<p title="I am a tooltip">Hover to see the title attribute</p>
<input type="text" value="read only" disabled>`,prev:true,
q:['Why is the alt attribute important on <img>?','It is shown if the image fails to load, is read aloud by screen readers (accessibility), and helps SEO. It is required for valid HTML.']},

{s:'basics',t:'HTML Headings',tag:'<h1> to <h6>',
why:'Headings build the outline of your page. Search engines and screen-reader users navigate by them.',
simple:['Six levels: [[<h1>]] is the most important (largest), [[<h6>]] the least.','Browsers add margin above and below headings automatically.','Use headings for structure, not to make text big or bold — use CSS for that.','[[<hr>]] draws a thematic break (horizontal line) between sections.'],
adv:['Use one [[<h1>]] per page (the main topic) and do not skip levels (h2 → h4) — it breaks the document outline.','Change heading size with CSS: [[<h1 style="font-size:60px">]].','Screen readers list headings so users can jump between them — this is one of the most-used navigation methods.'],
code:`<h1>Heading 1</h1>
<h2>Heading 2</h2>
<h3>Heading 3</h3>
<h4>Heading 4</h4>
<h5>Heading 5</h5>
<h6>Heading 6</h6>`,prev:true,
q:['Why should you not use headings just to make text bold?','Headings carry meaning (document structure). Misusing them confuses search engines and screen readers. Use CSS (font-weight, font-size) for visual styling.']},

{s:'basics',t:'HTML Paragraphs',tag:'<p>, <br>, <hr>, <pre>',
why:'Most page content is text. You must know how the browser treats spaces and line breaks — it ignores them unless told otherwise.',
simple:['[[<p>]] defines a paragraph; it always starts on a new line with margin around it.','Extra spaces and line breaks in your code are collapsed into one space when displayed.','[[<br>]] forces a line break inside a paragraph (no new paragraph).','[[<pre>]] shows preformatted text: keeps spaces and line breaks, uses a monospace font.'],
adv:['White-space collapsing is CSS behaviour ([[white-space: normal]]); [[<pre>]] uses [[white-space: pre]].','Use [[<br>]] only for line breaks that are part of the content (addresses, poems), not for spacing — use CSS margin.','[[&nbsp;]] is a non-breaking space: it is not collapsed and prevents a line break between two words.'],
code:`<p>This    has     many spaces
and a line break in the code — both ignored.</p>
<p>Line one<br>Line two</p>
<pre>
  Text in a pre element
  keeps   spaces
  and line breaks
</pre>`,prev:true,
q:['How do you show a poem with its exact line breaks?','Use <pre> to keep all spacing and line breaks, or use <br> at the end of each line inside a <p>.']},

{s:'text',t:'HTML Styles',tag:'style attribute',
why:'The style attribute is the quickest way to change colour, font and alignment of one element — and a common exam question.',
simple:['Syntax: [[<tagname style="property:value;">]].','[[background-color]] sets background, [[color]] sets text colour.','[[font-family]] sets the font, [[font-size]] the size, [[text-align]] the alignment (left, center, right).','Multiple properties are separated by semicolons.'],
adv:['Inline styles have the highest specificity (except [[!important]]), which makes them hard to override — prefer external CSS.','Inline styles cannot use media queries, pseudo-classes ([[:hover]]) or pseudo-elements.','[[<center>]] and [[<font>]] are obsolete in HTML5 — always use CSS instead.'],
code:`<body style="background-color:powderblue;">
  <h1 style="color:blue; font-family:verdana;">A heading</h1>
  <p style="color:red; font-size:160%;">A big red paragraph.</p>
  <p style="text-align:center;">Centered text.</p>
</body>`,prev:true,
q:['Write inline CSS to make a paragraph text green and centered.','<p style="color:green; text-align:center;">Text</p>']},

{s:'text',t:'HTML Formatting',tag:'<b> <strong> <i> <em> …',
why:'Formatting tags give text emphasis and meaning — and examiners love "difference between <b> and <strong>".',
simple:['[[<b>]] bold text, [[<strong>]] important text (also bold).','[[<i>]] italic text, [[<em>]] emphasized text (also italic).','[[<mark>]] highlighted, [[<small>]] smaller, [[<del>]] deleted (strike), [[<ins>]] inserted (underline).','[[<sub>]] subscript (H₂O), [[<sup>]] superscript (x²).'],
adv:['[[<strong>]] and [[<em>]] are semantic: screen readers can stress them. [[<b>]] and [[<i>]] are only visual (keywords, technical terms, foreign words).','[[<del>]] and [[<ins>]] accept [[cite]] and [[datetime]] attributes to record edits.','[[<u>]] in HTML5 means "unarticulated annotation" (e.g. misspelled word), not just underline.'],
code:`<p><b>Bold</b> and <strong>Strong</strong></p>
<p><i>Italic</i> and <em>Emphasized</em></p>
<p>Do not forget <mark>milk</mark> today.</p>
<p>My favourite colour is <del>blue</del> <ins>red</ins>.</p>
<p>H<sub>2</sub>O and E = mc<sup>2</sup></p>
<p><small>Small print</small></p>`,prev:true,
q:['Difference between <b> and <strong>?','Both look bold. <b> is purely visual. <strong> adds semantic meaning (strong importance) that assistive technologies and search engines understand.']},

{s:'text',t:'HTML Quotations',tag:'<blockquote> <q> <abbr> …',
why:'Quotes, abbreviations and addresses have dedicated tags so their meaning is clear to machines, not just humans.',
simple:['[[<blockquote cite="url">]] for a long quote from another source (indented block).','[[<q>]] for a short inline quote — the browser adds quotation marks.','[[<abbr title="World Health Organization">WHO</abbr>]] for abbreviations (tooltip on hover).','[[<address>]] for contact info, [[<cite>]] for the title of a work, [[<bdo dir="rtl">]] to reverse text direction.'],
adv:['The [[cite]] attribute is not shown; it is metadata for tools.','[[<address>]] is for the contact info of the nearest [[<article>]] or the [[<body>]] owner — not any random address.','[[<bdo>]] overrides the bidirectional algorithm; [[<bdi>]] isolates text of unknown direction (user names in Arabic/Hebrew).'],
code:`<blockquote cite="http://www.worldwildlife.org/who/index.html">
  For 60 years, WWF has worked to help people and nature thrive.
</blockquote>
<p>WWF's goal is to: <q>Build a future where people live in harmony with nature.</q></p>
<p>The <abbr title="World Health Organization">WHO</abbr> was founded in 1948.</p>
<address>Written by John Doe.<br>Box 564, Disneyland, USA</address>
<p><cite>The Scream</cite> by Edvard Munch.</p>
<bdo dir="rtl">This text will be written right-to-left</bdo>`,prev:true,
q:['Which tag adds quotation marks automatically?','<q> — for short inline quotations. <blockquote> is for long block quotes and does not add quote marks.']},

{s:'text',t:'HTML Comments',tag:'<!-- -->',
why:'Comments document your code and let you temporarily hide parts while debugging.',
simple:['Syntax: [[<!-- This is a comment -->]].','Comments are not displayed by the browser.','You can comment out code to hide it: [[<!-- <p>hidden</p> -->]].','Comments can span multiple lines.'],
adv:['Comments are still visible in View Source — never put passwords or secrets in them.','Comments cannot be nested; [[-->]] inside a comment ends it early.','Old IE conditional comments ([[<!--[if IE]>]]) are obsolete.'],
code:`<!-- This is a comment -->
<p>This is a paragraph.</p>
<!--
<p>This paragraph is hidden.</p>
<p>So is this one.</p>
-->
<p>This <!-- inline comment --> is visible.</p>`,prev:true,
q:['Are HTML comments private?','No. They are hidden on the page but anyone can read them with View Page Source.']},

{s:'text',t:'HTML Colors',tag:'Names, RGB, HEX, HSL',
why:'Colour sets the look and readability of a page. You must be able to write any colour four ways.',
simple:['140 colour names are supported: [[Tomato]], [[DodgerBlue]], [[MediumSeaGreen]].','RGB: [[rgb(255, 99, 71)]] — red, green, blue each 0–255.','HEX: [[#ff6347]] — two hex digits per channel (00–ff). Short form [[#f00]] = [[#ff0000]].','HSL: [[hsl(9, 100%, 64%)]] — hue 0–360°, saturation %, lightness %.'],
adv:['Transparency: [[rgba(255,99,71,0.5)]], [[hsla(9,100%,64%,0.5)]] or 8-digit hex [[#ff634780]].','Modern CSS also allows [[rgb(255 99 71 / 50%)]] space syntax.','HSL is easiest for designing shades: keep hue, change lightness.','Black = rgb(0,0,0) = #000000; white = rgb(255,255,255) = #ffffff; equal values give greys.'],
code:`<h3 style="background-color:Tomato;">Tomato (name)</h3>
<h3 style="background-color:rgb(255,99,71);">rgb(255,99,71)</h3>
<h3 style="background-color:#ff6347;">#ff6347</h3>
<h3 style="background-color:hsl(9,100%,64%);">hsl(9,100%,64%)</h3>
<h3 style="background-color:rgba(255,99,71,0.4);">rgba 40% opacity</h3>
<h3 style="color:DodgerBlue;border:2px solid Violet;">Text and border colour</h3>`,prev:true,
q:['Convert #ff0000 to RGB.','rgb(255, 0, 0) — pure red. ff in hex = 255 in decimal.']},

{s:'text',t:'HTML CSS',tag:'Inline, internal, external',
why:'CSS (Cascading Style Sheets) controls the look of many pages at once. Knowing the three ways to add it is a guaranteed exam question.',
simple:['Inline: [[style]] attribute on one element.','Internal: a [[<style>]] block inside [[<head>]] for one page.','External: a separate [[.css]] file linked with [[<link rel="stylesheet" href="styles.css">]] — best for whole websites.','Key properties: [[color]], [[font-family]], [[font-size]], [[border]], [[padding]] (inside space), [[margin]] (outside space).'],
adv:['Cascade priority: inline > internal/external (whichever comes later wins at equal specificity) > browser default.','Specificity: id (#) > class (.) > element. [[!important]] overrides everything — avoid it.','External CSS is cached by the browser, so pages after the first one load faster.'],
code:`<head>
<style>
  body { background-color: #eef; }
  h1   { color: blue; }
  p    { color: red; border: 2px solid powderblue; padding: 10px; margin: 20px; }
</style>
</head>
<body>
  <h1>Internal CSS heading</h1>
  <p>Paragraph with border, padding and margin.</p>
  <p style="color:green;">Inline style wins over internal.</p>
</body>`,prev:true,
q:['Which way of adding CSS is best for a large website and why?','External CSS: one file styles every page, so changes are made in one place, and the browser caches the file for faster loading.']}
];
