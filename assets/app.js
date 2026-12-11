const tools = [
{id:'json',name:'JSON Formatter',desc:'Format, validate and beautify JSON data.',cat:'developer',icon:'{ }',kind:'json'},
{id:'base64',name:'Base64 Encoder',desc:'Encode and decode Base64 text.',cat:'developer',icon:'⇄',kind:'base64'},
{id:'url',name:'URL Encoder',desc:'Encode or decode URL components.',cat:'developer',icon:'↗',kind:'url'},
{id:'html',name:'HTML Entity',desc:'Escape and unescape HTML characters.',cat:'developer',icon:'</>',kind:'html'},
{id:'uuid',name:'UUID Generator',desc:'Generate unique random identifiers.',cat:'developer',icon:'⌗',kind:'uuid'},
{id:'timestamp',name:'Unix Timestamp',desc:'Convert dates and Unix timestamps.',cat:'developer',icon:'◷',kind:'timestamp'},
{id:'ip',name:'IP Address Info',desc:'View your public IP using an external lookup.',cat:'network',icon:'◉',kind:'ip'},
{id:'subnet',name:'Subnet Calculator',desc:'Calculate IPv4 network ranges and masks.',cat:'network',icon:'⌁',kind:'subnet'},
{id:'dns',name:'DNS Lookup',desc:'Query public DNS records via DNS over HTTPS.',cat:'network',icon:'⌘',kind:'dns'},
{id:'word',name:'Word Counter',desc:'Count words, characters and reading time.',cat:'text',icon:'¶',kind:'word'},
{id:'case',name:'Case Converter',desc:'Switch text between common letter cases.',cat:'text',icon:'Aa',kind:'case'},
{id:'lorem',name:'Lorem Ipsum',desc:'Generate placeholder text for layouts.',cat:'text',icon:'≋',kind:'lorem'},
{id:'slug',name:'Slug Generator',desc:'Turn titles into clean URL slugs.',cat:'text',icon:'#',kind:'slug'},
{id:'password',name:'Password Generator',desc:'Create strong random passwords locally.',cat:'security',icon:'⚿',kind:'password'},
{id:'hash',name:'SHA-256 Hash',desc:'Create a SHA-256 digest from text.',cat:'security',icon:'⬡',kind:'hash'},
{id:'strength',name:'Password Check',desc:'Get a basic local password strength estimate.',cat:'security',icon:'◈',kind:'strength'},
{id:'notes',name:'Quick Notes',desc:'Save notes in this browser using local storage.',cat:'productivity',icon:'▤',kind:'notes'},
{id:'todo',name:'To-do List',desc:'Manage a simple task list on this device.',cat:'productivity',icon:'☑',kind:'todo'},
{id:'calc',name:'Calculator',desc:'A simple everyday calculator.',cat:'productivity',icon:'＋',kind:'calc'},
{id:'timer',name:'Focus Timer',desc:'A simple 25-minute focus countdown.',cat:'productivity',icon:'◴',kind:'timer'},
{id:'image',name:'Image to Data URL',desc:'Convert an image file to a Data URL.',cat:'converter',icon:'▧',kind:'image'},
{id:'csv',name:'CSV to JSON',desc:'Convert comma-separated data to JSON.',cat:'converter',icon:'▦',kind:'csv'},
{id:'units',name:'Unit Converter',desc:'Convert common length and weight units.',cat:'converter',icon:'⇌',kind:'units'},
{id:'binary',name:'Text to Binary',desc:'Convert text to binary and back.',cat:'converter',icon:'010',kind:'binary'},
{id:'color',name:'Color Picker',desc:'Choose a color and copy HEX or RGB values.',cat:'design',icon:'✳',kind:'color'},
{id:'gradient',name:'Gradient Maker',desc:'Create a CSS linear gradient.',cat:'design',icon:'◒',kind:'gradient'},
{id:'contrast',name:'Contrast Checker',desc:'Estimate contrast ratio for two colors.',cat:'design',icon:'◐',kind:'contrast'},
{id:'qr',name:'QR Code',desc:'Create a QR code using a public QR service.',cat:'design',icon:'▦',kind:'qr'},
{id:'markdown',name:'Markdown Preview',desc:'Preview basic Markdown as formatted text.',cat:'developer',icon:'M↓',kind:'markdown'},
{id:'regex',name:'Regex Tester',desc:'Test a JavaScript regular expression.',cat:'developer',icon:'.*',kind:'regex'}
];
const labels={developer:'DEVELOPER',network:'NETWORK',text:'TEXT & WRITING',security:'SECURITY',productivity:'PRODUCTIVITY',converter:'CONVERTER',design:'DESIGN'};
let activeCategory='all', query='', favorites=JSON.parse(localStorage.getItem('zenya-favs')||'[]');
const $=s=>document.querySelector(s);
const grid=$('#toolsGrid'), modal=$('#modalBackdrop'), body=$('#modalBody');
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}
function render(){let list=tools.filter(t=>(activeCategory==='all'||t.cat===activeCategory)&&(`${t.name} ${t.desc} ${t.cat}`).toLowerCase().includes(query));if($('#sortSelect').value==='az')list.sort((a,b)=>a.name.localeCompare(b.name));grid.innerHTML=list.map((t,i)=>`<article class="tool-card" data-id="${t.id}" style="animation-delay:${Math.min(i,12)*35}ms"><div class="card-top"><span class="tool-icon">${t.icon}</span><button class="favorite ${favorites.includes(t.id)?'active':''}" data-fav="${t.id}" aria-label="Favorite ${t.name}">${favorites.includes(t.id)?'♥':'♡'}</button></div><h3>${t.name}</h3><p>${t.desc}</p><span class="card-category">${labels[t.cat]}</span></article>`).join('');$('#emptyState').classList.toggle('hidden',list.length>0);$('#toolCount').textContent=tools.length+'+';$('#favoriteCount').textContent=favorites.length;$('#sectionTitle').textContent=activeCategory==='all'?'Explore all tools':labels[activeCategory].replace('&','&');document.querySelectorAll('[data-category]').forEach(b=>b.classList.toggle('active',b.dataset.category===activeCategory));}
function field(label,placeholder='',type='text',value=''){return `<label class="field"><span>${label}</span><input type="${type}" placeholder="${placeholder}" value="${value}" id="f1"></label>`}
function area(label,placeholder='',value=''){return `<label class="field"><span>${label}</span><textarea id="f1" placeholder="${placeholder}">${value}</textarea></label>`}
function btn(text,action='run'){return `<div class="tool-actions"><button class="action-button" data-action="${action}">${text}</button></div>`}
function result(text='Your result will appear here.') {return `<div class="result-box" id="result">${text}</div>`}
function openTool(id){const t=tools.find(x=>x.id===id);if(!t)return;$('#modalTitle').textContent=t.name;$('#modalCategory').textContent=labels[t.cat];let html='';
switch(t.kind){
case'json':html=area('JSON input','Paste JSON here...')+btn('Format JSON')+result();break;
case'base64':html=area('Text input','Enter text...')+`<div class="tool-actions"><button class="action-button" data-action="encode">Encode</button><button class="action-button" data-action="decode">Decode</button></div>`+result();break;
case'url':html=area('Text or URL','Enter text...')+`<div class="tool-actions"><button class="action-button" data-action="encode">Encode</button><button class="action-button" data-action="decode">Decode</button></div>`+result();break;
case'html':html=area('HTML text','Enter text...')+`<div class="tool-actions"><button class="action-button" data-action="encode">Escape</button><button class="action-button" data-action="decode">Unescape</button></div>`+result();break;
case'uuid':html='<p class="muted">Generate a random UUID using the browser crypto API.</p>'+btn('Generate UUID')+result();break;
case'timestamp':html=field('Date and time','', 'datetime-local')+btn('Convert')+result();break;
case'ip':html='<p class="muted">This tool asks an external public service for your IP address. Your browser connects directly to that service.</p>'+btn('Check public IP')+result();break;
case'subnet':html=field('IPv4 address','192.168.1.10')+field('CIDR prefix','24','number')+btn('Calculate network')+result();break;
case'dns':html=field('Domain name','example.com')+`<label class="field"><span>Record type</span><select id="f2"><option>A</option><option>AAAA</option><option>MX</option><option>TXT</option><option>NS</option><option>CNAME</option></select></label>`+btn('Lookup DNS')+result();break;
case'word':html=area('Your text','Start typing or paste text...')+result('0 words · 0 characters · 0 min read');break;
case'case':html=area('Your text','Enter text...')+`<div class="tool-actions"><button class="action-button" data-action="upper">UPPERCASE</button><button class="action-button" data-action="lower">lowercase</button><button class="action-button" data-action="title">Title Case</button><button class="action-button" data-action="sentence">Sentence case</button></div>`+result();break;
case'lorem':html=field('Paragraphs','3','number')+btn('Generate text')+result();break;
case'slug':html=field('Title','Your awesome title')+btn('Generate slug')+result();break;
case'password':html=field('Length (8–64)','20','number','20')+`<label class="field"><span><input type="checkbox" id="upper" checked> Uppercase &nbsp; <input type="checkbox" id="numbers" checked> Numbers &nbsp; <input type="checkbox" id="symbols" checked> Symbols</span></label>`+btn('Generate password')+result();break;
case'hash':html=area('Text to hash','Enter text...')+btn('Generate SHA-256')+result();break;
case'strength':html=field('Password to check','Enter password','password')+btn('Check strength')+result('Basic estimate only — do not enter a password you currently use.');break;
case'notes':html=area('Your note','Your notes are saved only in this browser.',localStorage.getItem('zenya-note')||'')+btn('Save note')+result('Notes are stored locally on this device.');break;
case'todo':html=field('New task','What needs to get done?')+btn('Add task')+`<div id="todoList" class="result-box"></div>`;break;
case'calc':html=field('Expression','(12 + 8) * 3')+btn('Calculate')+result();break;
case'timer':html='<div class="timer-display" id="timerDisplay">25:00</div><p class="muted">A simple focus session. Keep this tab open while it runs.</p>'+`<div class="tool-actions"><button class="action-button" data-action="start">Start</button><button class="action-button" data-action="pause">Pause</button><button class="action-button" data-action="reset">Reset</button></div>`;break;
case'image':html=`<label class="field"><span>Choose image</span><input type="file" id="fileInput" accept="image/*"></label>`+result('Select an image to convert it to a Data URL.');break;
case'csv':html=area('CSV input','name,age\\nAlex,20\\nSam,22')+btn('Convert to JSON')+result();break;
case'units':html=field('Value','1','number','1')+`<label class="field"><span>Conversion</span><select id="f2"><option value="km-mi">Kilometers → Miles</option><option value="mi-km">Miles → Kilometers</option><option value="kg-lb">Kilograms → Pounds</option><option value="lb-kg">Pounds → Kilograms</option><option value="c-f">Celsius → Fahrenheit</option><option value="f-c">Fahrenheit → Celsius</option></select></label>`+btn('Convert')+result();break;
case'binary':html=area('Input','Enter text or binary...')+`<div class="tool-actions"><button class="action-button" data-action="encode">Text → Binary</button><button class="action-button" data-action="decode">Binary → Text</button></div>`+result();break;
case'color':html=`<label class="field"><span>Choose a color</span><input id="colorInput" type="color" value="#9365f5"></label>`+result('#9365f5');break;
case'gradient':html=`<label class="field"><span>Start color</span><input id="colorInput" type="color" value="#9365f5"></label><label class="field"><span>End color</span><input id="color2" type="color" value="#241044"></label>`+btn('Generate CSS')+result();break;
case'contrast':html=`<label class="field"><span>Foreground HEX</span><input id="f1" value="#ffffff"></label><label class="field"><span>Background HEX</span><input id="f2" value="#171323"></label>`+btn('Check contrast')+result();break;
case'qr':html=field('Text or URL','https://example.com')+btn('Generate QR code')+result('QR code is generated by an external service.');break;
case'markdown':html=area('Markdown','## Hello\\nWrite **Markdown** here...')+btn('Preview')+result();break;
case'regex':html=field('Regular expression','\\b\\w+\\b')+field('Test text','Try a sample text')+btn('Test regex')+result();break;
}
body.innerHTML=html;modal.classList.add('show');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
if(t.kind==='todo')drawTodos();if(t.kind==='word')$('#f1').addEventListener('input',wordCount);if(t.kind==='color')$('#colorInput')?.addEventListener('input',()=>$('#result').textContent=$('#colorInput').value);if(t.kind==='image')$('#fileInput').addEventListener('change',readImage);
}
function getInput(){return $('#f1')?.value??''}function show(v){const r=$('#result');if(r)r.textContent=String(v)}
function run(action){const v=getInput();try{switch(currentKind){
case'json':show(JSON.stringify(JSON.parse(v),null,2));break;
case'base64':show(action==='encode'?btoa(unescape(encodeURIComponent(v))):decodeURIComponent(escape(atob(v.trim()))));break;
case'url':show(action==='encode'?encodeURIComponent(v):decodeURIComponent(v));break;
case'html':if(action==='encode'){const d=document.createElement('div');d.textContent=v;show(d.innerHTML)}else{const d=document.createElement('textarea');d.innerHTML=v;show(d.value)}break;
case'uuid':show(crypto.randomUUID?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==='x'?r:(r&3|8)).toString(16)}));break;
case'timestamp':{const d=new Date(v);show(Number.isNaN(+d)?'Invalid date':`Unix seconds: ${Math.floor(+d/1000)}\\nUnix milliseconds: ${+d}`);break}
case'ip':show('Looking up…');fetch('https://api.ipify.org?format=json').then(r=>r.json()).then(x=>show('Public IP: '+x.ip)).catch(()=>show('Could not reach the IP lookup service.'));break;
case'subnet':{const ip=v.split('.').map(Number),p=Number($('#f2').value);if(ip.length!==4||ip.some(n=>!Number.isInteger(n)||n<0||n>255)||p<0||p>32)throw Error('Enter a valid IPv4 address and CIDR (0–32).');const n=ip.reduce((a,b)=>(a<<8)+b,0)>>>0,mask=p===0?0:(0xffffffff<<(32-p))>>>0,net=(n&mask)>>>0,bcast=(net|(~mask>>>0))>>>0,fmt=x=>[x>>>24,(x>>>16)&255,(x>>>8)&255,x&255].join('.');show(`Network: ${fmt(net)}\\nBroadcast: ${fmt(bcast)}\\nNetmask: ${fmt(mask)}\\nAddresses: ${p>=31?Math.pow(2,32-p):Math.pow(2,32-p)-2}`);break}
case'dns':{const host=v.trim(),type=$('#f2').value;show('Querying DNS…');fetch(`https://dns.google/resolve?name=${encodeURIComponent(host)}&type=${type}`).then(r=>r.json()).then(x=>show((x.Answer||[]).map(a=>`${a.name}  ${a.type}  ${a.data}`).join('\\n')||'No records returned.')).catch(()=>show('DNS query failed.'));break}
case'word':wordCount();break;
case'case':show(({upper:()=>v.toUpperCase(),lower:()=>v.toLowerCase(),title:()=>v.toLowerCase().replace(/\b\p{L}/gu,c=>c.toUpperCase()),sentence:()=>v.toLowerCase().replace(/(^\s*|[.!?]\s+)(\p{L})/gu,(m,a,b)=>a+b.toUpperCase())})[action]());break;
case'lorem':{const n=Math.max(1,Math.min(20,Number(v)||1));const p='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.';show(Array.from({length:n},()=>p).join('\\n\\n'));break}
case'slug':show(v.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));break;
case'password':{const len=Math.max(8,Math.min(64,Number(v)||20));let chars='abcdefghijklmnopqrstuvwxyz';if($('#upper').checked)chars+='ABCDEFGHIJKLMNOPQRSTUVWXYZ';if($('#numbers').checked)chars+='0123456789';if($('#symbols').checked)chars+='!@#$%^&*()-_=+[]{}';const bytes=crypto.getRandomValues(new Uint8Array(len));show([...bytes].map(x=>chars[x%chars.length]).join(''));break}
case'hash':crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)).then(buf=>show([...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join(''))).catch(()=>show('SHA-256 is not available in this context.'));break;
case'strength':{const s=v.length,score=[s>=12,/[a-z]/.test(v)&&/[A-Z]/.test(v),/\\d/.test(v),/[^A-Za-z0-9]/.test(v)].filter(Boolean).length;show(`Basic estimate: ${['Very weak','Weak','Fair','Good','Strong'][score]}\\nLength: ${s} characters\\nThis is a simple offline estimate, not a security audit.`);break}
case'notes':localStorage.setItem('zenya-note',v);show('Saved on this device.');toast('Note saved');break;
case'todo':{if(!v.trim())return;let a=JSON.parse(localStorage.getItem('zenya-todos')||'[]');a.push({text:v.trim(),done:false});localStorage.setItem('zenya-todos',JSON.stringify(a));$('#f1').value='';drawTodos();break}
case'calc':if(!/^[0-9+*/().%\\s-]+$/.test(v))throw Error('Only basic arithmetic characters are allowed.');show(Function(`"use strict";return (${v})`)());break;
case'csv':{const rows=v.trim().split(/\\r?\\n/).map(x=>x.split(',')),head=rows.shift();show(JSON.stringify(rows.map(r=>Object.fromEntries(head.map((h,i)=>[h.trim(),r[i]?.trim()??'']))),null,2));break}
case'units':{const x=Number(v),f={'km-mi':x=>x*.621371,'mi-km':x=>x*1.60934,'kg-lb':x=>x*2.20462,'lb-kg':x=>x*.453592,'c-f':x=>x*9/5+32,'f-c':x=>(x-32)*5/9}[$('#f2').value];show(f(x));break}
case'binary':show(action==='encode'?[...new TextEncoder().encode(v)].map(b=>b.toString(2).padStart(8,'0')).join(' '):new TextDecoder().decode(new Uint8Array(v.trim().split(/\\s+/).map(x=>parseInt(x,2)))));break;
case'gradient':show(`background: linear-gradient(135deg, ${$('#colorInput').value}, ${$('#color2').value});`);break;
case'contrast':{const a=hexLum(v),b=hexLum($('#f2').value),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);show(`Contrast ratio: ${ratio.toFixed(2)}:1\\n${ratio>=7?'AAA (normal text)':ratio>=4.5?'AA (normal text)':ratio>=3?'AA (large text)':'Does not meet WCAG AA for normal text'}`);break}
case'qr':{const url='https://api.qrserver.com/v1/create-qr-code/?size=220x220&data='+encodeURIComponent(v);$('#result').innerHTML=`<img alt="Generated QR code" width="220" height="220" style="display:block;margin:auto;border-radius:8px" src="${url}"><p><a href="${url}" target="_blank" rel="noopener">Open QR image</a></p>`;break}
case'markdown':$('#result').innerHTML=markdownSafe(v);break;
case'regex':{const pattern=new RegExp(v,'g');const text=$('#f2').value;const matches=text.match(pattern)||[];show(`Matches: ${matches.length}\\n${matches.join('\\n')||'No matches'}`);break}
}}
catch(e){show('Error: '+e.message)}}
let currentKind='',timerInterval=null,timerSeconds=1500,timerRunning=false;
function hexLum(hex){const c=hex.replace('#','');if(!/^[0-9a-f]{6}$/i.test(c))throw Error('Use a 6-digit HEX color.');const vals=[0,2,4].map(i=>parseInt(c.slice(i,i+2),16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*vals[0]+.7152*vals[1]+.0722*vals[2]}
function wordCount(){const v=getInput(),words=v.trim()?v.trim().split(/\\s+/).length:0;show(`${words} words · ${v.length} characters · ${Math.max(1,Math.ceil(words/200))} min read`)}
function drawTodos(){const el=$('#todoList');if(!el)return;const a=JSON.parse(localStorage.getItem('zenya-todos')||'[]');el.innerHTML=a.length?a.map((x,i)=>`<div style="display:flex;gap:9px;align-items:center;padding:7px 0;border-bottom:1px solid #332b43"><input type="checkbox" data-check="${i}" ${x.done?'checked':''}><span style="flex:1;${x.done?'text-decoration:line-through;opacity:.5':''}">${escapeHtml(x.text)}</span><button data-delete="${i}" style="background:none;border:0;color:#b99aff">×</button></div>`).join(''):'No tasks yet.'}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function markdownSafe(s){return escapeHtml(s).replace(/^### (.*)$/gm,'<h3>$1</h3>').replace(/^## (.*)$/gm,'<h2>$1</h2>').replace(/^# (.*)$/gm,'<h1>$1</h1>').replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\*(.*?)\*/g,'<em>$1</em>').replace(/`(.*?)`/g,'<code>$1</code>').replace(/\n/g,'<br>')}
function readImage(e){const file=e.target.files[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{const r=$('#result');r.textContent=reader.result;const b=document.createElement('button');b.className='action-button';b.textContent='Copy Data URL';b.onclick=()=>copyText(reader.result);r.after(b)};reader.readAsDataURL(file)}
async function copyText(s){try{await navigator.clipboard.writeText(s);toast('Copied to clipboard')}catch{toast('Clipboard permission unavailable')}}
grid.addEventListener('click',e=>{const fav=e.target.closest('[data-fav]');if(fav){const id=fav.dataset.fav;favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];localStorage.setItem('zenya-favs',JSON.stringify(favorites));render();return}const card=e.target.closest('.tool-card');if(card){const t=tools.find(x=>x.id===card.dataset.id);currentKind=t.kind;openTool(t.id)}});
body.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b)return;const action=b.dataset.action;if(currentKind==='timer'){if(action==='start'&&!timerRunning){timerRunning=true;timerInterval=setInterval(()=>{if(timerSeconds>0)timerSeconds--;else{clearInterval(timerInterval);timerRunning=false;toast('Focus session complete')}} ,1000)}if(action==='pause'){clearInterval(timerInterval);timerRunning=false}if(action==='reset'){clearInterval(timerInterval);timerRunning=false;timerSeconds=1500}const d=$('#timerDisplay');if(d)d.textContent=String(Math.floor(timerSeconds/60)).padStart(2,'0')+':'+String(timerSeconds%60).padStart(2,'0');return}run(action)});
body.addEventListener('change',e=>{if(e.target.matches('[data-check]')){let a=JSON.parse(localStorage.getItem('zenya-todos')||'[]');a[+e.target.dataset.check].done=e.target.checked;localStorage.setItem('zenya-todos',JSON.stringify(a));drawTodos()}});
body.addEventListener('click',e=>{if(e.target.matches('[data-delete]')){let a=JSON.parse(localStorage.getItem('zenya-todos')||'[]');a.splice(+e.target.dataset.delete,1);localStorage.setItem('zenya-todos',JSON.stringify(a));drawTodos()}});
document.querySelectorAll('[data-category]').forEach(b=>b.addEventListener('click',()=>{activeCategory=b.dataset.category;$('#crumb').textContent=activeCategory==='all'?'Overview':labels[activeCategory];render()}));
$('#searchInput').addEventListener('input',e=>{query=e.target.value.toLowerCase();render()});$('#sortSelect').addEventListener('change',render);
$('#closeModal').onclick=$('#modalDone').onclick=()=>{modal.classList.remove('show');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';if(timerInterval){clearInterval(timerInterval);timerRunning=false}};
modal.addEventListener('click',e=>{if(e.target===modal)$('#closeModal').click()});
$('#exploreButton').onclick=()=>$('#toolsSection').scrollIntoView({behavior:'smooth'});
$('#themeButton').onclick=()=>document.body.classList.toggle('light-mode');
$('#year').textContent=new Date().getFullYear();
$('#menuButton').onclick=()=>{$('#sidebar').classList.add('open');$('#overlay').classList.add('show')};function closeSide(){$('#sidebar').classList.remove('open');$('#overlay').classList.remove('show')}$('#closeSidebar').onclick=$('#overlay').onclick=closeSide;
document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){e.preventDefault();$('#searchInput').focus()}if(e.key==='Escape'){if(modal.classList.contains('show'))$('#closeModal').click();closeSide()}});
render();