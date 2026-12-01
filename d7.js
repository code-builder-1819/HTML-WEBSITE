MDX.push(
{n:'CC',title:'HTML COMPUTER CODE',md:`## 1 What are Computer Code Elements?

HTML has special elements to show computer code, keyboard keys, program output and variables. By default the browser shows them in a **monospace** font (every letter has the same width), which is how code is normally written.

## 2 The Elements

| Element | Meaning | Default look |
|---|---|---|
| \`<code>\` | A piece of computer code | Monospace |
| \`<kbd>\` | Keyboard input (keys the user presses) | Monospace |
| \`<samp>\` | Sample output from a program | Monospace |
| \`<var>\` | A variable in maths or programming | Italic |
| \`<pre>\` | Preformatted text (keeps spaces and line breaks) | Monospace, block |

## 3 code Element

\`\`\`html
<p>The <code>print()</code> function shows output in Python.</p>
\`\`\`

## 4 kbd Element

\`\`\`html
<p>Press <kbd>Ctrl</kbd> + <kbd>C</kbd> to copy and <kbd>Ctrl</kbd> + <kbd>V</kbd> to paste.</p>
\`\`\`

## 5 samp Element

\`\`\`html
<p>Message from my computer:</p>
<p><samp>File not found.<br>Press F1 to continue</samp></p>
\`\`\`

## 6 var Element

\`\`\`html
<p>Area of a rectangle = <var>l</var> × <var>b</var>, where <var>l</var> is length and <var>b</var> is breadth.</p>
\`\`\`

## 7 Multi-line Code with pre + code

\`<code>\` alone does NOT keep spaces and line breaks. Wrap it in \`<pre>\` for blocks of code.

\`\`\`html
<pre><code>function add(a, b) {
    return a + b;
}</code></pre>
\`\`\`

## 8 Important Points

- \`<code>\`, \`<kbd>\`, \`<samp>\` show in monospace; \`<var>\` shows in italic.
- Use \`<pre><code>\` for multi-line code.
- To show HTML tags as code, write them with entities: \`&lt;p&gt;\`.
- These elements are inline and semantic.`},
{n:'EN',title:'HTML ENTITIES',md:`## 1 What are HTML Entities?

Some characters are **reserved** in HTML. For example, if you type \`<p>\` in your text, the browser thinks it is a tag. To show reserved or special characters as text, we use **character entities**.

## 2 Syntax

\`\`\`text
&entity_name;     example: &lt;
&#entity_number;  example: &#60;
\`\`\`

Both start with \`&\` and end with \`;\`.

## 3 Most Important Entities

| Result | Description | Entity Name | Entity Number |
|---|---|---|---|
| (space) | Non-breaking space | \`&nbsp;\` | \`&#160;\` |
| < | Less than | \`&lt;\` | \`&#60;\` |
| > | Greater than | \`&gt;\` | \`&#62;\` |
| & | Ampersand | \`&amp;\` | \`&#38;\` |
| " | Double quote | \`&quot;\` | \`&#34;\` |
| ' | Single quote | \`&apos;\` | \`&#39;\` |
| © | Copyright | \`&copy;\` | \`&#169;\` |
| ® | Registered trademark | \`&reg;\` | \`&#174;\` |
| ™ | Trademark | \`&trade;\` | \`&#8482;\` |
| € | Euro | \`&euro;\` | \`&#8364;\` |
| £ | Pound | \`&pound;\` | \`&#163;\` |
| ₹ | Indian Rupee | — | \`&#8377;\` |
| × | Multiplication | \`&times;\` | \`&#215;\` |
| ÷ | Division | \`&divide;\` | \`&#247;\` |

## 4 Showing HTML Code as Text

\`\`\`html
<p>To make a paragraph, write: &lt;p&gt;Hello&lt;/p&gt;</p>
\`\`\`

## 5 Non-breaking Space

Browsers collapse many spaces into one. \`&nbsp;\` is a space that is **not collapsed** and **does not break** onto a new line.

\`\`\`html
<p>Normal:     many spaces</p>
<p>With nbsp:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;many spaces</p>
<p>Keep together: 10&nbsp;km/h never splits across lines.</p>
\`\`\`

## 6 Symbols and Prices

\`\`\`html
<p>&copy; 2026 My College. All rights reserved.</p>
<p>Price: &#8377;499 &nbsp; &euro;5 &nbsp; &pound;4</p>
<p>5 &times; 4 = 20 &nbsp; 20 &divide; 4 = 5</p>
\`\`\`

## 7 Important Points

- Entities start with \`&\` and end with \`;\`.
- Entity names are case-sensitive (\`&Alpha;\` ≠ \`&alpha;\`).
- Entity numbers work for any Unicode character.
- Use \`&lt;\` and \`&gt;\` to display tags as text.`},
{n:'HT',title:'HTTP METHODS & STATUS CODES',md:`## 1 What is HTTP?

HTTP (HyperText Transfer Protocol) is the set of rules the **browser** and the **server** use to talk. Every time you open a page or submit a form, the browser sends an **HTTP request**, and the server sends back an **HTTP response** with a **status code**.

HTTPS is HTTP with encryption (the "S" means Secure) — it protects form data such as passwords.

## 2 How a Form Uses HTTP

\`\`\`html
<form action="/register" method="post">
    <input type="text" name="username">
    <button type="submit">Register</button>
</form>
\`\`\`

1. \`action\` = **where** the request goes (the URL on the server).
2. \`method\` = **which HTTP method** is used (GET or POST).
3. The server processes the data and returns a response with a status code (for example 200 OK).

## 3 HTTP Request Methods

| Method | Meaning | Example use |
|---|---|---|
| GET | Request / read data | Open a page, search |
| POST | Send new data to the server | Register, login, upload |
| PUT | Replace existing data completely | Update full profile |
| PATCH | Update part of existing data | Change only the phone number |
| DELETE | Remove data | Delete an account |
| HEAD | Same as GET but only headers, no body | Check if a page exists |
| OPTIONS | Ask which methods are allowed | Browser checks before some requests |

**Exam point:** an HTML \`<form>\` can only use **GET** or **POST**. PUT, PATCH and DELETE need JavaScript (\`fetch()\`).

## 4 GET in Detail

\`\`\`html
<form action="/search" method="get">
    <input type="text" name="q" value="html notes">
    <button type="submit">Search</button>
</form>
\`\`\`

The browser builds this URL: \`/search?q=html+notes\`

- Data is visible in the URL (after \`?\`), pairs joined with \`&\`.
- Can be bookmarked and shared; stays in browser history.
- URL length is limited (about 2048 characters).
- Never use GET for passwords.

## 5 POST in Detail

\`\`\`html
<form action="/login" method="post">
    <input type="email" name="email">
    <input type="password" name="password">
    <button type="submit">Login</button>
</form>
\`\`\`

- Data is sent inside the request **body**, not the URL.
- No practical size limit; used for file uploads (with \`enctype="multipart/form-data"\`).
- Not bookmarked; refreshing asks "Resubmit form?".
- Still needs **HTTPS** to be secure.

## 6 GET vs POST

| GET | POST |
|---|---|
| Data in URL | Data in request body |
| Visible | Not visible in URL |
| Can be bookmarked | Cannot be bookmarked |
| Length limited | No practical limit |
| Cached by browser | Not cached |
| Safe to repeat | Repeating may create duplicates |
| For reading / searching | For creating / sending data |

## 7 HTTP Status Code Classes

| Range | Class | Meaning |
|---|---|---|
| 1xx | Informational | Request received, continuing |
| 2xx | Success | Request worked |
| 3xx | Redirection | Go to another URL |
| 4xx | Client error | Problem with the request (your side) |
| 5xx | Server error | Problem on the server |

## 8 Most Important Status Codes

| Code | Name | When you see it |
|---|---|---|
| 200 | OK | Page or form worked |
| 201 | Created | New record created (after POST) |
| 204 | No Content | Success, nothing to show |
| 301 | Moved Permanently | Page has a new permanent URL |
| 302 | Found | Temporary redirect (e.g. after login) |
| 304 | Not Modified | Use the cached copy |
| 400 | Bad Request | Wrong or missing form data |
| 401 | Unauthorized | You must log in |
| 403 | Forbidden | Logged in, but not allowed |
| 404 | Not Found | Page does not exist |
| 405 | Method Not Allowed | e.g. GET sent where only POST works |
| 408 | Request Timeout | Took too long |
| 429 | Too Many Requests | Rate limit reached |
| 500 | Internal Server Error | Bug on the server |
| 502 | Bad Gateway | Server got a bad reply from another server |
| 503 | Service Unavailable | Server down or overloaded |

## 9 Important Points

- Forms send data with GET or POST only.
- \`action\` = where, \`method\` = how.
- 2xx success, 3xx redirect, 4xx your mistake, 5xx server mistake.
- 404 = not found, 500 = server error, 200 = OK.`});
Object.assign(DEEP,{
'Computer Code':{ex:['Computer-code elements exist so that technical content has meaning, not just a font. A screen reader or search engine can tell that "print()" is code because it is inside <code>, and documentation tools can style every piece of code consistently.','<kbd> is for what the user types or presses, <samp> is for what the program prints back, <var> is for a placeholder or variable name, and <code> is for actual source code. A good technical tutorial uses all four together: "Type <kbd>python app.py</kbd>; you will see <samp>Server started</samp>."','Because <code> is inline and does not preserve whitespace, multi-line code must go inside <pre>. Characters like < and > inside code must be written as entities (&lt; &gt;), otherwise the browser treats them as real tags.'],
refH:['Element','Use'],ref:[['<code>','Source code fragment'],['<kbd>','Keys or text the user enters'],['<samp>','Output from a program'],['<var>','Variable / placeholder'],['<pre>','Preserve spaces and lines'],['<pre><code>','Multi-line code block']],
mis:['Using <code> for a multi-line block without <pre>.','Typing < and > directly inside <code> to show tags.','Using <code> just to get a monospace font for non-code text.'],
key:['code/kbd/samp = monospace, var = italic.','pre keeps whitespace.','All are inline except pre.']},
'HTML Entities':{ex:['HTML reserves a few characters for its own syntax: < and > start and end tags, & starts an entity, and quotes delimit attribute values. When you want these characters to appear as text, you must write them as entities, otherwise the browser misreads your page.','Every entity has a number (its Unicode code point) and many also have a name. &lt; and &#60; produce the same character. Numbers are universal — even characters with no name, like the Indian rupee sign ₹ (&#8377;), can be written as &#number; or in hexadecimal as &#x20B9;.','With UTF-8 (<meta charset="UTF-8">) you can type most symbols like © or ₹ directly into the file. Entities are still required for <, > and & in text, and &nbsp; is still useful to keep words together on one line.'],
refH:['Entity','Shows'],ref:[['&lt;','<'],['&gt;','>'],['&amp;','&'],['&quot;','"'],['&apos;',"'"],['&nbsp;','non-breaking space'],['&copy;','©'],['&reg;','®'],['&trade;','™'],['&#8377;','₹'],['&euro;','€'],['&times; / &divide;','× ÷']],
mis:['Forgetting the semicolon (&copy instead of &copy;).','Using many &nbsp; for layout instead of CSS.','Wrong case: &COPY; does not work.'],
key:['Format: &name; or &#number;','< > & must be escaped in text.','&nbsp; prevents line breaks.']},
'HTTP Methods':{ex:['HTTP is a request–response protocol. The browser (client) sends a request made of a method, a URL, headers and sometimes a body; the server replies with a status line (like 200 OK), headers and a body (usually the HTML page). HTML forms are simply a friendly way to build such a request.','Methods describe the intention. GET and HEAD are "safe" — they should never change data. GET, PUT and DELETE are "idempotent" — repeating them gives the same result. POST is neither, which is why refreshing after a POST shows "Confirm form resubmission": the browser warns that you may create a duplicate order or registration.','Status codes are three-digit numbers grouped by their first digit. A common pattern after a successful POST is "Post/Redirect/Get": the server answers 302/303 to redirect the browser to a result page loaded with GET, so a refresh does not resubmit the form.'],
refH:['Term','Meaning'],ref:[['Request','Browser → server message'],['Response','Server → browser message'],['Method','GET, POST, PUT, PATCH, DELETE…'],['Status code','3-digit result number'],['Header','Extra info, e.g. Content-Type'],['Body','The data (form fields / HTML)'],['Safe','Does not change data (GET, HEAD)'],['Idempotent','Same result if repeated (GET, PUT, DELETE)'],['HTTPS','HTTP + encryption (TLS)']],
mis:['Thinking POST is encrypted — only HTTPS encrypts.','Writing method="put" in a form (falls back to GET).','Confusing 401 (not logged in) with 403 (not allowed).'],
key:['Forms: GET or POST only.','2xx ok, 3xx redirect, 4xx client, 5xx server.','200 OK, 404 Not Found, 500 Server Error.']}
});
MORE['Computer Code']=[{h:'A tutorial line using all four',d:'kbd = what you type, samp = what you see, var = placeholder, code = source.',code:`<p>Type <kbd>node app.js</kbd> and you will see <samp>Server running on port 3000</samp>.</p>
<p>Change <var>port</var> in <code>app.listen(port)</code> to use another port.</p>`}];
MORE['HTML Entities']=[{h:'Footer with entities',d:'A real website footer.',code:`<footer style="text-align:center">&copy; 2026 Sri Sai College &middot; Fees from &#8377;30,000 &middot; Rated 4.5&#9733;</footer>`}];
MORE['HTTP Methods']=[{h:'See what GET builds',d:'Fill the form and press Search: the exact URL a GET request would use is shown.',code:`<form onsubmit="event.preventDefault();u.textContent='/search?'+new URLSearchParams(new FormData(this))">
  <input name="q" value="html notes"> <input name="page" value="2">
  <button>Search</button>
</form>
<p>GET URL: <b id="u"></b></p>`}];
EXTRA_NOTES.push(
{s:'x',t:'Computer Code',tag:'<code> <kbd> <samp> <var>',why:'Technical writing needs to show code, keyboard keys and program output clearly and meaningfully — every tutorial and documentation site uses these tags.',
simple:['[[<code>]] code, [[<kbd>]] keys, [[<samp>]] output, [[<var>]] variables.','Use [[<pre><code>]] for multi-line code.'],adv:['Escape [[<]] and [[>]] inside code with [[&lt;]] / [[&gt;]].','Style all code site-wide with CSS: [[code { background:#eee }]].','[[<kbd>]] can be nested: [[<kbd><kbd>Ctrl</kbd>+<kbd>S</kbd></kbd>]] for key combinations.'],
code:`<p>Press <kbd>Ctrl</kbd> + <kbd>S</kbd> to save.</p>
<p>Output: <samp>Saved successfully</samp></p>
<p>Formula: <var>a</var><sup>2</sup> + <var>b</var><sup>2</sup> = <var>c</var><sup>2</sup></p>
<pre><code>&lt;h1&gt;Hello&lt;/h1&gt;</code></pre>`,prev:true,q:['Which element keeps the spaces and line breaks of a code block?','<pre>. Use <pre><code>…</code></pre> for multi-line code because <code> alone collapses whitespace.']},
{s:'x',t:'HTML Entities',tag:'&lt; &gt; &amp; &nbsp; &copy;',why:'Some characters are reserved in HTML, and many symbols are not on the keyboard. Entities let you display them correctly.',
simple:['Syntax [[&name;]] or [[&#number;]].','[[&lt;]] <, [[&gt;]] >, [[&amp;]] &, [[&nbsp;]] space, [[&copy;]] ©.'],adv:['Hex form: [[&#x20B9;]] = ₹.','Inside attribute values, escape quotes with [[&quot;]].','Prefer CSS for spacing instead of repeated [[&nbsp;]].'],
code:`<p>&lt;h1&gt; is a heading tag.</p>
<p>Tom &amp; Jerry &copy; 2026</p>
<p>Price: &#8377;299 &nbsp;|&nbsp; 3 &times; 2 = 6</p>`,prev:true,q:['How do you display the text <b> on a web page?','Write &lt;b&gt;. The browser shows <b> as text instead of treating it as a bold tag.']},
{s:'x',t:'HTTP Methods',tag:'GET, POST · 200, 404, 500',why:'Every form you build sends an HTTP request. Knowing methods and status codes explains what action and method really do and what the server sends back.',
simple:['[[GET]] reads data, [[POST]] sends data.','Forms support only GET and POST.','[[200]] OK, [[404]] Not Found, [[500]] Server Error.'],adv:['Safe methods: GET, HEAD. Idempotent: GET, PUT, DELETE.','Post/Redirect/Get pattern avoids duplicate form submissions.','[[405 Method Not Allowed]] appears when you GET an URL that only accepts POST.','PUT/PATCH/DELETE are sent with JavaScript [[fetch(url, {method:"DELETE"})]].'],
code:`<form action="/search" method="get">
  <input name="q" placeholder="Search…">
  <button>GET search</button>
</form>
<form action="/register" method="post">
  <input name="email" type="email" placeholder="Email">
  <button>POST register</button>
</form>`,prev:true,q:['What do 404 and 500 status codes mean?','404 Not Found: the requested page does not exist (client-side error). 500 Internal Server Error: something failed on the server.']});
