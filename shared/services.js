/* "How it works" on service pages. Each page sets window.LAB just before this file:
   n: stops on the route [icon,label] · sw: the two switch labels · io: the two panel labels · mono: 1 for code-style text
   sc: scenarios {i:icon,t:title,s:subtitle,a:[left text, or one per side],p:[path before,path after],b:[right text x2],v:[[verdict,why] x2], n:own stops (optional)}
   path: one letter per stop. n passed, w went wrong, k control worked, x not reached. The run ends at the last letter that is not x */
{
const L=window.LAB,box=document.getElementById('lab'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,q=s=>box.querySelector(s),ic=i=>`<i><svg class="ic" aria-hidden="true"><use href="#${i}"/></svg></i>`;
box.innerHTML=`<div class="pk" role="group" aria-label="Choose an example">${L.sc.map(s=>`<button type="button">${ic(s.i)}<span><b>${s.t}</b>${s.s}</span></button>`).join('')}</div><div class="st${L.mono?' mo':''}"><div class="tp"><div class="sw" role="group" aria-label="Compare">${L.sw.map(x=>`<button type="button">${x}</button>`).join('')}</div><span>Illustrative example</span></div><ol class="rt"></ol><div class="io"><div><small>${L.io[0]}</small><p class="l"></p></div><div class="r"><small>${L.io[1]}</small><p></p></div></div><div class="vd" aria-live="polite"><b></b><span></span></div></div>`;
const pk=[...box.querySelectorAll('.pk button')],sw=[...box.querySelectorAll('.sw button')];let c=0,m=0,own=false,run=0;
const show=()=>{const s=L.sc[c],n=s.n||L.n,p=s.p[m],end=p.replace(/x+$/,'').length-1,me=++run,rt=q('.rt');
 pk.forEach((b,i)=>b.setAttribute('aria-pressed',i===c));sw.forEach((b,i)=>b.setAttribute('aria-pressed',i===m));
 box.classList.toggle('ok',m===1);box.classList.remove('dn');rt.style.setProperty('--n',n.length);rt.style.setProperty('--at',0);
 rt.innerHTML='<div class="fil" role="presentation"></div>'+n.map(x=>`<li>${ic(x[0])}${x[1]}</li>`).join('');
 q('.l').textContent=Array.isArray(s.a)?s.a[m]:s.a;q('.r p').textContent=s.b[m];q('.vd b').textContent=s.v[m][0];q('.vd span').textContent=s.v[m][1];
 const li=[...rt.querySelectorAll('li')],step=i=>{if(me!==run)return;rt.style.setProperty('--at',i);li[i].className=p[i]+(i===end?' end':'');if(i<end)calm?step(i+1):setTimeout(step,480,i+1);else{li.forEach((l,k)=>{if(k>end)l.className='x'});box.classList.add('dn')}};
 calm?step(0):requestAnimationFrame(()=>step(0))};
pk.forEach((b,i)=>b.onclick=()=>{own=true;c=i;show()});sw.forEach((b,i)=>b.onclick=()=>{own=true;m=i;show()});
/* plays once in view: the first example, then the same one with the fix. Stops as soon as someone clicks */
show();
if(!calm&&'IntersectionObserver'in window){const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){o.disconnect();if(!own){show();setTimeout(()=>{if(!own){m=1;show()}},6500)}}},{threshold:.35});o.observe(box)}
}
