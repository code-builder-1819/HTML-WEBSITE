/* ---- Site v2: keep only the requested topics, enrich forms ---- */
const KEEP=['Introduction','HTML Editors','HTML Basic','HTML Elements','HTML Attributes','HTML Headings','HTML Paragraphs','HTML Styles','HTML Formatting','HTML Quotations','HTML Comments','HTML Colors','HTML CSS','HTML Links','HTML Images','HTML Favicon','HTML Page Title','HTML Tables','HTML Lists','Block & Inline','HTML Div','HTML Classes','HTML Id','HTML Buttons','HTML Iframes','HTML Semantics','HTML Forms','Form Attributes','Form Elements','Input Types','Input Attributes'];
const SITE=[
 {id:'basics',name:'HTML Basics',topics:['Introduction','HTML Editors','HTML Basic','HTML Elements','HTML Attributes','HTML Headings','HTML Paragraphs']},
 {id:'text',name:'Text & Style',topics:['HTML Styles','HTML Formatting','HTML Quotations','HTML Comments','HTML Colors','HTML CSS']},
 {id:'links',name:'Links, Images & Tables',topics:['HTML Links','HTML Images','HTML Favicon','HTML Page Title','HTML Tables','HTML Lists']},
 {id:'structure',name:'Structure',topics:['Block & Inline','HTML Div','HTML Classes','HTML Id','HTML Buttons','HTML Iframes','HTML Semantics']},
 {id:'forms',name:'HTML Forms',topics:['HTML Forms','Form Attributes','Form Elements','Input Types','Input Attributes','Input Form Attributes']}
];
/* sub-examples: each {h, d, code} */
const MORE={
'HTML Forms':[
 {h:'Text box',d:'Single-line text. Always pair with a <label>; the name is the key sent to the server.',code:`<label for="user">Username</label><br>
<input type="text" id="user" name="user" placeholder="e.g. koti123">`},
 {h:'Radio buttons',d:'Pick exactly ONE. All radios in a group share the same name; each has its own value.',code:`<p>Gender:</p>
<input type="radio" id="m" name="gender" value="male" checked>
<label for="m">Male</label>
<input type="radio" id="f" name="gender" value="female">
<label for="f">Female</label>
<input type="radio" id="o" name="gender" value="other">
<label for="o">Other</label>`},
 {h:'Checkboxes',d:'Pick ZERO or MORE. Unchecked boxes send nothing; checked send name=value.',code:`<p>Skills:</p>
<input type="checkbox" id="s1" name="skill" value="html" checked><label for="s1">HTML</label><br>
<input type="checkbox" id="s2" name="skill" value="css"><label for="s2">CSS</label><br>
<input type="checkbox" id="s3" name="skill" value="js"><label for="s3">JavaScript</label>`},
 {h:'Submit and the name attribute',d:'Only fields WITH a name are submitted. Watch the URL the form would build.',code:`<form action="/action_page.php" onsubmit="event.preventDefault();out.textContent='/action_page.php?'+new URLSearchParams(new FormData(this))">
  <input name="fname" value="John">
  <input value="I have no name, I am not sent">
  <input type="submit">
</form>
<p>Would send: <b id="out"></b></p>`}
],
'Form Attributes':[
 {h:'action + method="get"',d:'Data goes into the URL. Good for search forms.',code:`<form action="/search" method="get"><input name="q" value="html"><button>Search</button></form>
<!-- URL becomes /search?q=html -->`},
 {h:'method="post"',d:'Data travels in the request body. Use for logins, payments, anything private.',code:`<form action="/login" method="post">
  <input name="email" type="email" placeholder="email">
  <input name="pass" type="password" placeholder="password">
  <button>Login</button>
</form>`},
 {h:'target="_blank"',d:'Show the server response in a new tab (_self = same tab, the default).',code:`<form action="/result" target="_blank"><button>Open result in new tab</button></form>`},
 {h:'autocomplete="off"',d:'Stops the browser suggesting previously typed values (whole form or one input).',code:`<form autocomplete="off">
  <input name="otp" placeholder="OTP – no suggestions">
  <input name="city" autocomplete="on" placeholder="City – suggestions allowed">
</form>`},
 {h:'novalidate',d:'Turns off built-in browser validation (required, pattern, type=email…) for the whole form.',code:`<form novalidate>
  <input type="email" required placeholder="not checked">
  <button>Submit anyway</button>
</form>`}
],
'Form Elements':[
 {h:'<select> dropdown',d:'selected = default choice, multiple = pick several (Ctrl+click), size = visible rows.',code:`<select name="city">
  <option value="hyd" selected>Hyderabad</option>
  <option value="blr">Bengaluru</option>
  <option value="che">Chennai</option>
</select>
<select name="langs" multiple size="3">
  <option>Telugu</option><option>Hindi</option><option>English</option>
</select>`},
 {h:'<textarea>',d:'Multi-line text. rows/cols set size; maxlength limits characters.',code:`<textarea name="msg" rows="4" cols="40" maxlength="100" placeholder="Max 100 characters"></textarea>`},
 {h:'<fieldset> + <legend>',d:'Draws a box around related fields with a caption.',code:`<fieldset>
  <legend>Address</legend>
  <input placeholder="Street"> <input placeholder="PIN">
</fieldset>`},
 {h:'<datalist>',d:'Suggestions while typing, but any value is allowed.',code:`<input list="fruits" placeholder="Type a fruit">
<datalist id="fruits"><option value="Mango"><option value="Banana"><option value="Apple"></datalist>`},
 {h:'<output>',d:'Shows a calculated result.',code:`<form oninput="r.value=+a.value + +b.value">
  <input type="number" id="a" value="5"> + <input type="number" id="b" value="7"> =
  <output name="r">12</output>
</form>`}
],
'Input Types':[
 {h:'type="text"',d:'Default single-line text field.',code:`<input type="text" name="name" placeholder="Your name">`},
 {h:'type="password"',d:'Characters are masked with dots.',code:`<input type="password" name="pwd" placeholder="Password">`},
 {h:'type="email"',d:'Must contain @ and a domain; phone shows an @ key.',code:`<form><input type="email" name="mail" required placeholder="you@example.com"><button>Check</button></form>`},
 {h:'type="number"',d:'Numbers only, with spinner arrows; use min, max, step.',code:`<input type="number" name="qty" min="1" max="10" step="1" value="1">`},
 {h:'type="tel"',d:'Phone number – numeric keypad on mobile. Not validated unless you add pattern.',code:`<input type="tel" name="phone" pattern="[0-9]{10}" placeholder="10-digit mobile">`},
 {h:'type="url"',d:'Must be a full web address.',code:`<form><input type="url" name="site" placeholder="https://..." required><button>Check</button></form>`},
 {h:'type="search"',d:'Text field styled for searching (often has a clear ✕).',code:`<input type="search" name="q" placeholder="Search...">`},
 {h:'type="radio"',d:'Choose one option from a group (same name).',code:`<input type="radio" name="size" value="S" id="s"><label for="s">S</label>
<input type="radio" name="size" value="M" id="mm" checked><label for="mm">M</label>
<input type="radio" name="size" value="L" id="l"><label for="l">L</label>`},
 {h:'type="checkbox"',d:'Tick zero or more options.',code:`<input type="checkbox" id="t" name="terms" required><label for="t">I accept the terms</label>`},
 {h:'type="date" / "time" / "datetime-local"',d:'Native date and time pickers.',code:`<input type="date" name="dob" min="2000-01-01" max="2026-12-31">
<input type="time" name="t">
<input type="datetime-local" name="dt">`},
 {h:'type="month" / "week"',d:'Pick a month or a week of the year.',code:`<input type="month" name="m"> <input type="week" name="w">`},
 {h:'type="color"',d:'Colour picker – value is a hex code.',code:`<input type="color" name="fav" value="#ff5a5f">`},
 {h:'type="range"',d:'Slider for a number in a range.',code:`<input type="range" min="0" max="100" value="40" oninput="v.textContent=this.value"> <span id="v">40</span>`},
 {h:'type="file"',d:'Choose files. accept limits types, multiple allows many.',code:`<input type="file" name="photos" accept="image/*" multiple>`},
 {h:'type="hidden"',d:'Invisible value sent with the form (e.g. an id). Users can still see it in source.',code:`<input type="hidden" name="studentId" value="3487">
<p>(Nothing visible – check the code.)</p>`},
 {h:'type="submit" / "reset" / "button" / "image"',d:'submit sends, reset clears to defaults, button does nothing without JS, image is a picture submit button.',code:`<form>
  <input value="Change me">
  <input type="submit" value="Send">
  <input type="reset" value="Clear">
  <input type="button" value="Plain button" onclick="this.value='Clicked!'">
</form>`}
],
'Input Attributes':[
 {h:'value',d:'The starting value of the field.',code:`<input type="text" value="John">`},
 {h:'placeholder',d:'Grey hint shown while empty; it is NOT a value and not a label replacement.',code:`<input type="text" placeholder="Enter mobile number">`},
 {h:'required',d:'Form will not submit while empty.',code:`<form><input name="n" required placeholder="Required"><button>Submit</button></form>`},
 {h:'maxlength',d:'Maximum number of characters – typing stops at the limit.',code:`<input type="text" maxlength="10" placeholder="Max 10 chars">`},
 {h:'minlength',d:'Minimum number of characters – checked when you submit.',code:`<form><input type="password" minlength="8" required placeholder="At least 8 chars"><button>Submit</button></form>`},
 {h:'min and max',d:'Lowest and highest allowed value for number, range, date, time.',code:`<form>
  <input type="number" min="18" max="60" placeholder="Age 18–60">
  <input type="date" min="2026-01-01" max="2026-12-31">
  <button>Submit</button>
</form>`},
 {h:'step',d:'Allowed intervals: step="5" means 0, 5, 10…; step="0.01" allows money values.',code:`<input type="number" step="5" value="0"> <input type="number" step="0.01" value="9.99">`},
 {h:'pattern',d:'A regular expression the value must match. Use title to explain the rule.',code:`<form>
  <input name="pin" pattern="[0-9]{6}" title="6-digit PIN code" placeholder="PIN code" required>
  <input name="pan" pattern="[A-Z]{5}[0-9]{4}[A-Z]" title="PAN format ABCDE1234F" placeholder="PAN">
  <button>Submit</button>
</form>`},
 {h:'size',d:'Visible width of the box in characters (does not limit input).',code:`<input type="text" size="5" value="short"> <input type="text" size="40" value="this box is wider">`},
 {h:'readonly',d:'Cannot be changed but IS submitted and can be focused/copied.',code:`<input type="text" value="Roll no: 21A01" readonly>`},
 {h:'disabled',d:'Greyed out, not focusable and NOT submitted.',code:`<input type="text" value="Not available" disabled>`},
 {h:'autofocus',d:'Cursor goes into this field when the page loads (use once per page).',code:`<input type="text" placeholder="I get focus" autofocus>`},
 {h:'multiple',d:'Allow more than one value – for email and file inputs.',code:`<input type="email" multiple placeholder="a@x.com, b@y.com">`},
 {h:'list',d:'Connect the input to a <datalist> of suggestions.',code:`<input list="c" placeholder="Course"><datalist id="c"><option value="B.Tech"><option value="MCA"><option value="BSc"></datalist>`},
 {h:'height and width',d:'Only for type="image" submit buttons.',code:`<input type="image" alt="Submit" width="60" height="30" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='30'%3E%3Crect width='60' height='30' rx='6' fill='%23ff5a5f'/%3E%3Ctext x='30' y='20' font-size='12' text-anchor='middle' fill='white'%3EGo%3C/text%3E%3C/svg%3E">`},
 {h:'autocomplete',d:'Hint for the browser/password manager: on, off, email, name, tel, new-password…',code:`<input type="email" autocomplete="email" placeholder="email">
<input type="password" autocomplete="new-password" placeholder="new password">`}
],
'Input Form Attributes':[
 {h:'form',d:'Lets an input OUTSIDE the <form> still belong to it, by the form\'s id.',code:`<form id="f1" onsubmit="event.preventDefault();o.textContent=new URLSearchParams(new FormData(this))">
  <input name="fname" value="John"><button>Submit</button>
</form>
<input name="lname" value="Doe" form="f1">  <!-- outside, but still sent -->
<p>Sent: <b id="o"></b></p>`},
 {h:'formaction',d:'This submit button sends to a different URL than the form\'s action.',code:`<form action="/save">
  <input name="n" value="Koti">
  <button>Save</button>
  <button formaction="/save-as-admin">Save as admin</button>
</form>`},
 {h:'formmethod',d:'Overrides the form\'s method for this button.',code:`<form action="/page" method="get">
  <input name="n"><button>GET</button><button formmethod="post">POST instead</button>
</form>`},
 {h:'formenctype',d:'Overrides encoding (only with POST), e.g. multipart/form-data for files.',code:`<form action="/upload" method="post">
  <input type="file" name="f">
  <button formenctype="multipart/form-data">Upload</button>
</form>`},
 {h:'formtarget',d:'Opens the response for this button in a new tab (_blank) or a named frame.',code:`<form action="/preview"><button>Normal</button><button formtarget="_blank">Preview in new tab</button></form>`},
 {h:'formnovalidate',d:'This button skips validation (e.g. "Save draft").',code:`<form><input required placeholder="Required"><button>Submit</button><button formnovalidate>Save draft</button></form>`},
 {h:'novalidate (on <form>)',d:'Skips validation for the entire form.',code:`<form novalidate><input type="email" required><button>Submit</button></form>`}
]};
const EXTRA_NOTES=[
{s:'forms',t:'Input Form Attributes',tag:'form, formaction, formmethod…',
why:'Sometimes one form needs two submit buttons that behave differently (Save vs Save draft), or an input placed outside the form. These attributes handle that.',
simple:['[[form="id"]] — an input outside a form still belongs to it.','[[formaction]] — send this button\'s data to another URL.','[[formmethod]] — use GET or POST for this button only.','[[formnovalidate]] — skip validation for this button.'],
adv:['All [[form*]] attributes go on [[type="submit"]] or [[type="image"]] buttons and override the matching [[<form>]] attribute.','[[formenctype]] only matters with POST.','[[formtarget]] accepts [[_blank]], [[_self]], [[_parent]], [[_top]] or a frame name.'],
code:`<form action="/submit" method="post" id="reg">
  <input name="email" type="email" required placeholder="email">
  <button>Register</button>
  <button formnovalidate formaction="/draft">Save draft</button>
</form>
<input name="ref" form="reg" placeholder="Referral (outside form)">`,prev:true,
q:['What does the form attribute on an input do?','It associates the input with a form by that form\'s id, so the input is submitted with the form even if it is placed outside the <form> element.']}
];
