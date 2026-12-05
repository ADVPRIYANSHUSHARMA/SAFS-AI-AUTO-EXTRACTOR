const $=id=>document.getElementById(id);let connected=false;
function base(){return $('agent').value.trim().replace(/\/$/,'')}
async function api(path,opts={}){const r=await fetch(base()+path,{...opts,headers:{'Content-Type':'application/json',...(opts.headers||{})}});const d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.error||'Agent request failed');return d}
function msg(t){$('message').textContent=t}
async function connect(){try{await api('/api/status');connected=true;$('connection').textContent='Local agent: connected';$('connection').style.color='#167348';msg('Connected to your Windows agent.');await refresh()}catch(e){connected=false;$('connection').textContent='Local agent: not connected';msg(e.message+' Start the local agent on your Windows PC.');}}
$('connect').onclick=connect;
$('openBrowser').onclick=async()=>{try{await api('/api/browser/open',{method:'POST'});msg('Chrome opened. Complete sign-in and OTP/CAPTCHA yourself, then navigate to the permitted lookup page.')}catch(e){msg(e.message)}};
$('file').onchange=async e=>{const f=e.target.files[0];if(f)$('numbers').value=await f.text()};
$('start').onclick=async()=>{try{if(!$('consent').checked)throw Error('Please confirm customer permission and permitted use.');const numbers=$('numbers').value.split(/[\s,;]+/).filter(Boolean);const selectors={};['mobileInput','lookupButton','customerName','provider','agency','distributorId'].forEach(k=>selectors[k]=$(k).value.trim());const d=await api('/api/automation/start',{method:'POST',body:JSON.stringify({numbers,selectors,delayMs:Number($('delay').value)*1000,consentConfirmed:true})});msg(d.message);poll()}catch(e){msg(e.message)}};
$('stop').onclick=async()=>{try{const d=await api('/api/automation/stop',{method:'POST'});msg(d.message)}catch(e){msg(e.message)}};
async function refresh(){try{const d=await api('/api/results');$('rows').innerHTML=d.results.map(r=>`<tr>${[r.mobile,r.customerName,r.provider,r.agency,r.distributorId,r.status].map(v=>'<td>'+esc(v)+'</td>').join('')}</tr>`).join('');}catch(e){msg(e.message)}}
function esc(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
$('refresh').onclick=refresh;
$('csv').onclick=()=>location.href=base()+'/api/export.csv';
$('pdf').onclick=()=>location.href=base()+'/api/export.pdf';
async function poll(){await refresh();try{const s=await api('/api/status');if(s.running)setTimeout(poll,2500);else msg('Processing finished or stopped. Results are ready to export.')}catch(e){msg(e.message)}}
