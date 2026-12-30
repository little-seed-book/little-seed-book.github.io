/* Counts page views and PDF downloads in Google Analytics. No cookies, no stored ids. */
(function(){
if(location.hostname!=='little-seed-book.github.io')return;
['_ga','_ga_MV9359H220'].forEach(function(n){['','; domain=.little-seed-book.github.io','; domain=little-seed-book.github.io'].forEach(function(d){document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+d})});
var now=Math.floor(Date.now()/1000),cid=Math.floor(Math.random()*2147483647)+'.'+now,n=0,t0=Date.now(),sent=0;
function send(name,extra){
var p={v:2,tid:'G-MV9359H220',_p:cid.split('.')[0],cid:cid,sid:now,sct:1,seg:1,_s:++n,ul:(navigator.language||'').toLowerCase(),sr:screen.width+'x'+screen.height,npa:1,dl:location.origin+location.pathname,dt:document.title,en:name};
if(n===1){p._ss=1;p._fv=1;p._nsi=1}
if(document.referrer)p.dr=document.referrer;
for(var k in extra||{})p[k]=extra[k];
var u='https://www.google-analytics.com/g/collect?'+new URLSearchParams(p);
if(!(navigator.sendBeacon&&navigator.sendBeacon(u)))fetch(u,{method:'POST',mode:'no-cors',keepalive:true});
}
send('page_view',{'ep.content_language':document.documentElement.lang});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href$=".pdf"]');if(a)send('file_download',{'ep.file_name':a.pathname,'ep.file_extension':'pdf','ep.link_url':a.href,'ep.link_text':a.textContent.trim(),'ep.content_language':document.documentElement.lang})});
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden'&&!sent){sent=1;send('user_engagement',{_et:Date.now()-t0})}});
})();
