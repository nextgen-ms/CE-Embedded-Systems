/* NextGen Academy — interactive widgets (Embedded Systems) */
(function(){
  var W={};
  function q(el,s){return el.querySelector(s)}
  function qa(el,s){return Array.prototype.slice.call(el.querySelectorAll(s))}
  function num(el,n,d){var x=parseFloat((q(el,'[name='+n+']')||{}).value);return isNaN(x)?d:x}
  function val(el,n){return (q(el,'[name='+n+']')||{}).value}
  function bind(el,fn){qa(el,'input,select').forEach(function(i){i.addEventListener('input',fn);i.addEventListener('change',fn)});fn()}
  function pad(s,n){s=String(s);while(s.length<n)s='0'+s;return s}
  function fix(x,d){return (+x).toFixed(d).replace(/\.?0+$/,'')}
  function bin(x,n){return pad((x>>>0).toString(2),n).slice(-n)}
  function vtxt(el,n,t){var s=q(el,'[data-v='+n+']');if(s)s.textContent=t}
  function tm(us){return us>=1000?fix(us/1000,3)+' ms':fix(us,3)+' µs'}

  W.steps=function(el){var ol=q(el,'ol'),li=qa(ol,'li'),k=-1,t;
    function go(n){k=n;li.forEach(function(x,i){x.classList.toggle('on',i===k);x.classList.toggle('done',i<k)})}
    q(el,'[data-b=next]').addEventListener('click',function(){go(k+1>=li.length?0:k+1)});
    q(el,'[data-b=prev]').addEventListener('click',function(){go(k<=0?li.length-1:k-1)});
    var pl=q(el,'[data-b=play]');pl.addEventListener('click',function(){if(t){clearInterval(t);t=null;pl.textContent='▶ Play'}else{pl.textContent='⏸ Pause';go(k+1>=li.length?0:k+1);t=setInterval(function(){go(k+1>=li.length?0:k+1)},1500)}});
    go(0)};

  /* Unit 1 */
  W.power=function(el){var o=q(el,'.out');bind(el,function(){var c=num(el,'cap',2000),ia=num(el,'ia',15),is=num(el,'is',5),d=num(el,'d',2)/100;vtxt(el,'d',fix(d*100,0)+'%');
    var iv=d*ia+(1-d)*is/1000,h=iv>0?c/iv:Infinity,dy=h/24;
    o.innerHTML='I<sub>avg</sub> = '+fix(d,3)+' × '+ia+' mA + '+fix(1-d,3)+' × '+fix(is/1000,4)+' mA = <b>'+fix(iv,4)+' mA</b><br>عمر البطارية = '+c+' ÷ '+fix(iv,4)+' = <b>'+(isFinite(h)?fix(h,1)+' ساعة':'∞')+'</b> ≈ <b>'+(isFinite(dy)?fix(dy,1)+' يومًا ('+fix(dy/365,2)+' سنة)':'∞')+'</b>'})};

  /* Unit 2 */
  W.addr=function(el){var o=q(el,'.out');bind(el,function(){var n=Math.max(1,Math.min(40,num(el,'n',16))),w=Math.max(1,num(el,'w',8)),c=Math.pow(2,n);
    function sz(x){var u=['','K','M','G','T'],i=0;while(x>=1024&&i<4){x/=1024;i++}return fix(x,2)+' '+u[i]}
    o.innerHTML='عدد المواضع = 2<sup>'+n+'</sup> = <b>'+sz(c)+' word</b><br>السعة = '+sz(c)+' × '+w+' bit = <b>'+sz(c*w/8)+'Byte</b>'})};
  W.bitops=function(el){var o=q(el,'.out');bind(el,function(){var raw=String(val(el,'v')).replace(/[^01]/g,'');var v=parseInt(pad(raw,8).slice(-8),2),n=Math.max(0,Math.min(7,num(el,'n',0)|0)),op=val(el,'op'),m=1<<n,r=v,ex;
    if(op==='set'){r=v|m;ex='REG |= (1 << '+n+')'}else if(op==='clr'){r=v&~m&255;ex='REG &= ~(1 << '+n+')'}else if(op==='tog'){r=(v^m)&255;ex='REG ^= (1 << '+n+')'}else{ex='REG & (1 << '+n+')'}
    o.innerHTML='REG = <b>'+bin(v,8)+'</b><br>Mask (1 &lt;&lt; '+n+') = <b>'+bin(m,8)+'</b><br>'+ex+'<br>'+(op==='tst'?'النتيجة = <b>'+bin(v&m,8)+'</b> ← البتّ '+n+' = <b>'+((v>>n)&1)+'</b>':'النتيجة = <b>'+bin(r,8)+'</b> (Hex 0x'+pad(r.toString(16).toUpperCase(),2)+')')})};

  /* Unit 3 */
  /* Unit 4 */
  /* Unit 5 */
  /* Unit 6 */
  /* Unit 7 */
  /* Unit 8 */
  document.addEventListener('DOMContentLoaded',function(){qa(document,'[data-w]').forEach(function(el){var f=W[el.getAttribute('data-w')];if(f)try{f(el)}catch(e){console.error(e)}})});
})();
