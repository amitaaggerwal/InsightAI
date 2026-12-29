/* InsightAI site: links, forms and reveals used on every page.
   PAGES is filled in by the build. A link to a page that is not built yet opens the homepage, never the staging site. */
{
const PAGES=["/", "/about", "/ae", "/blog", "/blog/ai-case-investigations", "/blog/aml-investigations", "/blog/big-data", "/blog/device-fraud", "/blog/dpdp-consent", "/blog/evolving-financial-crime", "/blog/graph-analytics", "/blog/graph-databases", "/blog/harnessing-ai", "/blog/image-generation", "/blog/introducing-insightai", "/blog/large-language-models", "/blog/llm-training", "/blog/personal-brand", "/blog/proactive-fraud-detection", "/cancellation-and-refund-policy", "/careers", "/contact", "/cookie-policy", "/developers", "/deviceshield", "/deviceshield/api-attestation", "/deviceshield/app-hardening", "/deviceshield/app-scanner", "/deviceshield/device-intelligence", "/deviceshield/device-sim-binding", "/deviceshield/npci-upi-security", "/deviceshield/rasp", "/deviceshield/sdk-protection", "/deviceshield/silent-verification", "/deviceshield/sms-otp-protection", "/deviceshield/threat-console", "/deviceshield/transaction-mfa", "/events", "/fraud/account-takeover", "/fraud/bots-and-api-abuse", "/fraud/forged-documents", "/fraud/mule-accounts", "/fraud/promo-and-bonus-abuse", "/fraud/screen-sharing-scams", "/free-app-audit", "/funding", "/industries/banks", "/industries/commerce", "/industries/crypto", "/industries/gaming", "/industries/lending", "/industries/payments", "/labs", "/labs/insightgraph", "/labs/reports", "/partners", "/press", "/privacy-policy", "/products/aml-investigation", "/products/aml-investigation/edd", "/products/document-fraud", "/products/frm", "/resources", "/resources/case-studies", "/resources/case-studies/deviceshield-account-takeover", "/resources/case-studies/document-forgery", "/resources/case-studies/frm-scam-payments", "/resources/case-studies/mashreq-mule-detection", "/resources/case-studies/security-testing", "/resources/faqs", "/resources/glossary", "/services/api-security-testing", "/services/app-testing", "/services/binding-assessment", "/services/black-box-testing", "/services/readiness-review", "/services/red-teaming", "/sg", "/terms-and-conditions", "/trust"];
const ROOT=document.currentScript.dataset.root;
/* a link from outside can open one page: ...#go-about, or #go-products--frm for a page in a folder */
const jump=()=>{const m=/^#go-([a-z0-9-]+)$/.exec(location.hash),p=m&&'/'+m[1].replace(/--/g,'/');if(p&&PAGES.includes(p))location.replace(ROOT+p.slice(1)+'.html')};
jump();addEventListener('hashchange',jump);
const link=a=>{const h=a.getAttribute('href'),m=/^(\/[^?#]*)(\?[^#]*)?(#.*)?$/.exec(h);if(!m)return;
 const p=m[1];
 if(PAGES.includes(p)){a.setAttribute('href',ROOT+(p==='/'?'index':p.slice(1))+'.html'+(m[3]||''));a.removeAttribute('target');const q=/interest=([^&]+)/.exec(m[2]||'');if(q)a.dataset.i=q[1]}
 else a.setAttribute('href',ROOT+'index.html')};
const scan=r=>{if(r.nodeType!==1)return;if(r.matches('a[href^="/"]'))link(r);r.querySelectorAll('a[href^="/"]').forEach(link)};
scan(document.body);
new MutationObserver(l=>l.forEach(m=>m.addedNodes.forEach(scan))).observe(document.body,{childList:true,subtree:true});

/* the short audit form carries its two answers over to the full form on the audit page */
const store=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch{return null}};
document.querySelectorAll('.fm').forEach(f=>f.onsubmit=e=>{e.preventDefault();const [m,n]=f.querySelectorAll('input');store('audit',JSON.stringify([m.value,n.value]));location.href=ROOT+'free-app-audit.html#audit'});
document.addEventListener('click',e=>{const a=e.target.closest('a[data-i]');if(a)store('interest',a.dataset.i)},true);
const mail=document.getElementById('fa-email');
if(mail){try{const [m,n]=JSON.parse(store('audit')||'[]'),app=document.querySelector('.fa-details [name=app]');if(m&&!mail.value)mail.value=m;if(n&&app&&!app.value)app.value=n}catch{}}

/* reveals, scroll line and review-copy forms, for pages with no script of their own */
if(document.body.dataset.shared!==undefined){
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,H=document.documentElement;
 if(!calm&&'IntersectionObserver'in window){H.classList.add('js');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.classList.add('seen')}}),{threshold:.08});document.querySelectorAll('.rv').forEach(e=>io.observe(e))}
 document.querySelectorAll('form:not(.fm)').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const b=f.querySelector('button:not([type=button])'),t=b.innerHTML;b.textContent='Preview only';setTimeout(()=>b.innerHTML=t,1800)}));
 const L=['Mashreq Bank','Google for Startups','Small finance bank','HEC Paris Incubator','Global Fintech Fest','Payment companies','PayU Infinity','Singapore FinTech Festival','Station F','PedalStart','CyberCon'];
 document.querySelectorAll('.mq').forEach(m=>m.innerHTML=L.map(x=>`<div class="lg">${x}</div>`).join('').repeat(4));
}
{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// GRAPH: the homepage hero graph behind every section with the class gs. Branches come in on both sides, close up, then open out around the heading
document.querySelectorAll('.gs').forEach((box,z)=>{const G=box.querySelector('.gsg'),GOLD='#CDA548',BLUE='#45ABE1',SKY='#6DBCEB',GREEN='#2FBE9A',rnd=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)},n1=v=>Math.round(v*10)/10;
/* top to bottom: [left colour, right colour, start height, height after joining, where it joins 0-1, where it turns in 0-1] */
const B=[[GOLD,SKY,.05,.08,.13,.18],[GOLD,SKY,.14,.17,.2,.26],[BLUE,GOLD,.24,.26,.11,.17],[BLUE,GOLD,.36,.35,.19,.25],[SKY,BLUE,.49,.46,.12,.18],[SKY,BLUE,.62,.58,.19,.24],[GREEN,SKY,.76,.71,.11,.16],[GREEN,GREEN,.9,.84,.17,.2]];
const draw=()=>{const o=box.getBoundingClientRect(),W=o.width,H=o.height,h=box.querySelector('h2').getBoundingClientRect(),cx=W/2,cy=(h.top+h.bottom)/2-o.top-8,hf=Math.max(cx,330),off=cx-hf,small=W<1000;let L='',D='',M='';
 [1,-1].forEach((d,side)=>{const X=v=>n1(d>0?off+v:W-off-v),cv=(a,b,c,e)=>`C${X((a+c)/2)} ${n1(b)} ${X((a+c)/2)} ${n1(e)} ${X(c)} ${n1(e)}`;let k=0;
  B.forEach((b,q)=>{const c=b[side],ym=b[3]*H,ye=cy+(q-3.5)*22,yc=cy+(q-3.5)*44,a=b[4]*hf,t=b[5]*hf,e=t+hf*.38;
   for(let i=0;i<3;i++){k++;const y=b[2]*H+(i-1)*26,a0=a-hf*(.05+.05*rnd(k)),p=`M${X(-4)} ${n1(y)}L${X(a0)} ${n1(y)}${cv(a0,y,a0+hf*.11,ym)}L${X(t)} ${n1(ym)}${cv(t,ym,e,ye)}${i?'':cv(e,ye,hf,yc)}`;
    L+=`<path d="${p}" stroke="${c}"/>`;D+=`<circle cx="${X(Math.max(8,a0*rnd(k+9)))}" cy="${n1(y)}" r="${rnd(k+3)>.5?4.2:2.4}" fill="${c}"/>`;
    if(!i){D+=`<circle cx="${X(a0+hf*.11)}" cy="${n1(ym)}" r="4.6" fill="${c}"/>`;if(!calm){const s=n1(8+4*rnd(k+2)),g=-n1(9*rnd(k+4));M+=`<g opacity="0"><circle r="9" fill="${c}" opacity=".22"/><circle r="3.6" fill="${c}"/><animateMotion dur="${s}s" begin="${g}s" repeatCount="indefinite" path="${p}"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.75;1" dur="${s}s" begin="${g}s" repeatCount="indefinite"/></g>`}}}})});
 /* lightest behind the heading, full strength towards the edges */
 G.innerHTML=`<defs><radialGradient id="mf${z}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(${cx} ${cy}) scale(${small?W*.62:600} ${small?260:300})"><stop stop-color="#fff" stop-opacity=".05"/><stop offset=".5" stop-color="#fff" stop-opacity=".1"/><stop offset=".75" stop-color="#fff" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity="${small?.5:1}"/></radialGradient><mask id="mm${z}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="url(#mf${z})"/></mask></defs><g mask="url(#mm${z})"><g fill="none" stroke-width="1.2" opacity=".8">${L}</g>${D}${M}</g>`};
let was='';const re=()=>{const n=box.offsetWidth+'x'+box.offsetHeight;if(n!==was){was=n;draw()}};re();new ResizeObserver(re).observe(box);document.fonts?.ready.then(draw)});}
// HUB: on module pages, one line from each module to the one in the middle. Dots show which way the information moves; pointing at a module lights its line
{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;document.querySelectorAll('.hub').forEach(hub=>{const ln=hub.querySelector('.ln'),mods=[...hub.querySelectorAll('.hg a')],core=hub.querySelector('.core');if(!ln||!core)return;
const wire=()=>{const o=hub.getBoundingClientRect(),c=core.getBoundingClientRect(),y0=c.top-o.top,n=v=>Math.round(v*10)/10;if(!o.width)return;
 ln.innerHTML=mods.map((a,i)=>{const r=a.getBoundingClientRect(),left=r.left<c.left,side=mods.filter(b=>(b.getBoundingClientRect().left<c.left)===left),q=(side.indexOf(a)+1)/(side.length+1),x1=n((left?r.right:r.left)-o.left),y1=n(r.top+r.height/2-o.top),x2=n((left?c.left:c.right)-o.left),y2=n(y0+50+(c.height-100)*q),mx=n((x1+x2)/2),g=a.parentNode.className.split(' ')[1],
  into=`M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`,out=`M${x2} ${y2}C${mx} ${y2} ${mx} ${y1} ${x1} ${y1}`,both=a.href.includes('threat-console')&&a.parentNode.dataset.d==='out',dot=(p,b)=>calm?'':`<circle r="4" fill="var(--k)"><animateMotion dur="3.4s" begin="${b}s" repeatCount="indefinite" path="${p}"/></circle>`;
  return `<g class="${g}"><path d="${into}"/><circle cx="${x1}" cy="${y1}" r="4.500" fill="#fff" stroke="var(--k)" stroke-width="2"/>${dot(a.parentNode.dataset.d==='out'?out:into,-n(i*.7))}${both?dot(into,-1.7):''}</g>`}).join('')};
wire();new ResizeObserver(wire).observe(hub);document.fonts?.ready.then(wire);
mods.forEach((a,i)=>{const on=v=>()=>ln.children[i]?.querySelector('path').classList.toggle('on',v);a.onmouseenter=a.onfocus=on(true);a.onmouseleave=a.onblur=on(false)});
});}
const bar=document.getElementById('prog'),hd=document.querySelector('header'),roll=()=>{const h=document.documentElement;bar.style.width=100*scrollY/(h.scrollHeight-innerHeight||1)+'%';hd.classList.toggle('on',scrollY>50)};
addEventListener('scroll',roll,{passive:true});roll();
}
