(function(){
var n=document.querySelector('.ages [aria-current]');if(n)n.parentNode.scrollLeft=n.offsetLeft-n.parentNode.offsetLeft-60;
var K='little-seed-v2',cfg=document.getElementById('cfg');
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-pdf]');if(a&&window.lsTrack)window.lsTrack('pdf_download',a.href)});
if(!cfg)return;cfg=JSON.parse(cfg.textContent);
var d={};try{d=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
function save(){try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}}
var all=[];
document.querySelectorAll('.dots').forEach(function(g){var k=g.dataset.k,n=g.closest('.h').querySelector('h3').textContent.trim();
for(var i=0;i<28;i++)(function(i){var b=document.createElement('button');b.type='button';
function show(){var v=+((d[k]||'')[i]||0);b.dataset.v=v;b.textContent=v?cfg.m[v-1][0]:'';b.setAttribute('aria-label',cfg.d.replace('{}',i+1)+', '+(v?cfg.m[v-1][1]:cfg.b))}
b.onclick=function(){var s=((d[k]||'')+'0'.repeat(28)).slice(0,28).split('');s[i]=(+s[i]+1)%4;d[k]=s.join('');save();show()};show();all.push(show);g.appendChild(b)})(i)});
var f=document.querySelector('.filter');f.hidden=false;document.getElementById('tools').hidden=false;
f.onclick=function(e){var b=e.target.closest('button');if(!b)return;f.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});document.querySelectorAll('.h').forEach(function(h){h.hidden=b.dataset.f!==''&&h.dataset.cat!==b.dataset.f})};
document.querySelector('[data-print]').onclick=function(){print()};
var c=document.querySelector('[data-clear]'),t=c.textContent,on=0;
c.onclick=function(){if(!on){on=1;c.textContent=c.dataset.q;setTimeout(function(){on=0;c.textContent=t},5000);return}d={};save();on=0;c.textContent=t;all.forEach(function(s){s()})};
})();
