(function(){
'use strict';
var D=document,W=window,vw=0,vh=0,still=W.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,r){return(r||D).querySelector(s)}function $$(s,r){return[].slice.call((r||D).querySelectorAll(s))}
function cl(x,a,b){return x<a?a:x>b?b:x}function p01(x,a,b){return cl((x-a)/(b-a),0,1)}
function lerp(a,b,t){return a+(b-a)*t}function elerp(a,b,t){return a*Math.pow(b/a,t)}
function io(t){return t*t*(3-2*t)}function out(t){return 1-Math.pow(1-t,3)}function out5(t){return 1-Math.pow(1-t,5)}
function back(t){var c=1.4;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)}
function band(x,a,b,c,d){return io(p01(x,a,b))*(1-io(p01(x,c,d)))}
function T(e,x,y,s,r,o){e.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0)'+(r?' rotate('+r.toFixed(3)+'deg)':'')+(s!=null&&s!==1?' scale('+s.toFixed(5)+')':'');if(o!=null)O(e,o)}
function O(e,o){o=o<.004?0:o>.996?1:o;if(e._o!==o){e._o=o;e.style.opacity=o;e.style.visibility=o?'visible':'hidden'}}
function cap(e,o,dy){O(e,o);e.style.transform='translate3d(0,'+(dy||0).toFixed(1)+'px,0)'}
function inr(n){var s=String(Math.round(n));return'\u20B9'+(s.length<4?s:s.slice(0,-3)+','+s.slice(-3))}
function price(e,from,to,t){var v=inr(lerp(from,to,out5(t)));if(e._v!==v){e._v=v;e.textContent=v}}
var spin=0;

/* 1. The car stops, the wheel does not, the wheel becomes the watch */
function wheel(el){
  var q=function(s){return $(s,el)},car=q('.car'),rw=q('.rw'),fw=q('.fw'),wt=q('.wt'),rim=$$('.rim',el),rb=$$('.rimb',el),rot=q('.rot'),rotb=q('.rotb'),
  hs=$$('.hand',el),glow=q('.glow'),sw=q('.sword'),scr=q('.scrim'),emb=q('.embs'),c1=q('.c1'),c2=q('.c2'),c3=q('.c3'),c4=q('.c4'),c5=q('.c5'),was=q('.was i'),now=q('.now'),hit=q('.hit'),floor=q('.floor'),
  th=0,om=-400,pt=0,wide=false,ar=1.5,CW,k,Hw,Rr,B=720,from=+now.dataset.from,to=+now.dataset.to;
  function size(){CW=vw<820?vw*1.72:Math.min(vw*.84,vh*1.7);k=CW/1536;Hw=Math.min(vh*(vw<vh?.61:.57),vw*1.42);
    car.style.width=CW+'px';wide=vw>vh;ar=wide?2/3:1.5;var h=Math.max(vw,vh/ar);sw.style.width=h+'px';sw._w=h;var ws=wide?sw.dataset.wide:sw._s||(sw._s=sw.dataset.src||sw.getAttribute('src'));if(!sw._s)sw._s=sw.dataset.src;if(sw.dataset.src)sw.dataset.src=ws;else if(sw.getAttribute('src')!==ws)sw.src=ws;Rr=285*k}
  function clock(){var d=new Date(),s=d.getSeconds()+d.getMilliseconds()/1000,m=d.getMinutes()+s/60,h=d.getHours()%12+m/60;
    [h*30,m*6,s*6].forEach(function(a,i){hs[i].setAttribute('transform','rotate('+a.toFixed(2)+')')})}
  hit.addEventListener('click',function(){om-=900});var lx=null;
  hit.addEventListener('pointerdown',function(e){lx=e.clientX});hit.addEventListener('pointermove',function(e){if(lx!=null){om+=(e.clientX-lx)*9;lx=e.clientX}});
  ['pointerup','pointercancel','pointerleave'].forEach(function(n){hit.addEventListener(n,function(){lx=null})});
  return{size:size,len:5.1,hold:2.42,frame:function(dt,f,s){
    /* film */
    var drive=out(p01(f,0,1.55)),push=io(p01(f,2.45,3.5)),pull=io(p01(f,3.6,4.8)),morph=io(p01(f,3.0,3.42));
    var Rmax=Math.min(vw,vh)*.66*2*450/391, Rfin=Hw/1500*391*2*450/391;
    var S=push<1?elerp(Rr,Rmax,push):elerp(Rmax,Rfin,pull);
    var restX=vw<820?vw*.44:vw*.5-CW*.5+307*k,restY=vh*(wide?.62:.55);
    var cx=lerp(restX+(1-drive)*vw*(wide?1.15:1.25),vw*.5,push),cy=lerp(restY,vh*.41,push);
    /* scroll keys: 0 watch, 1 swordsman, 2 price */
    var a=io(p01(s,.16,.36)),b=io(p01(s,.60,.78)),sc=1;
    sc=lerp(1,wide?.72:.56,a);sc=lerp(sc,wide?.68:.66,b);cx=lerp(cx,vw*(wide?.64:.67),a);cx=lerp(cx,vw*.5,b);cy=lerp(cy,vh*(wide?.33:.27),a);cy=lerp(cy,vh*(wide?.255:.29),b);S*=sc;
    /* spin */
    var idle=f<3?-400:-46;om+=(idle-om)*Math.min(1,dt*(f<3?3:1.05));om-=spin*2.2*dt*60*.12;om=cl(om,-1500,1500);th=(th+om*dt)%360;
    var bl=io(p01(Math.abs(om),260,1100))*.95+.14*io(p01(Math.abs(om),200,390));
    var ks=S/285,ca=(1-io(p01(f,2.95,3.4)));
    O(car,ca);if(ca>0){var dip=Math.sin(p01(f,1.3,1.95)*Math.PI)*.35;T(car,cx-307*ks,cy-(589-250)*ks,ks/k,-dip);}
    O(rw,ca);if(ca>0)T(rw,cx+(1276.5-307)*ks-S/2,cy-S/2,S/B);
    O(fw,(1-morph)*(f>0?1:0));if(morph<1)T(fw,cx-S/2,cy-S/2,S/B);
    rim.forEach(function(e){e.style.transform='rotate('+th.toFixed(2)+'deg)'});rb.forEach(function(e){O(e,bl)});
    O(wt,morph);if(morph>0){var ws=S*391/450/2/391;T(wt,cx-404.5*ws,cy-680.5*ws,ws);rot.style.transform='rotate('+th.toFixed(2)+'deg)';O(rotb,bl);clock()}
    O(floor,ca*.9);O(glow,Math.max(morph*.75*(1-a),b));
    /* captions */
    cap(c1,band(f,1.35,1.6,2.75,3.0)*(1-a),(1-out(p01(f,1.35,1.7)))*26);
    cap(c2,band(f,1.98,2.2,2.75,3.0)*(1-a),(1-out(p01(f,1.98,2.3)))*26);
    var c3o=io(p01(f,4.1,4.7))*(1-io(p01(s,.08,.18)));cap(c3,c3o,(1-out(p01(f,4.1,4.8)))*30-p01(s,.08,.18)*40);
    var so=a*(1-io(p01(s,.60,.72)));O(sw,so);O(scr,so);O(emb,so);
    if(so>0){var z=lerp(1.16,1,p01(s,.16,.66)),hh=sw._w*ar*z;T(sw,(vw-sw._w*z)/2,vh-hh+(hh-vh)*lerp(.05,.24,p01(s,.16,.66)),z)}
    cap(c4,band(s,.30,.38,.58,.64),(1-out(p01(s,.30,.40)))*30);
    var pr=p01(s,.72,.82);cap(c5,io(pr),(1-out(pr))*40);c5.classList.toggle('on',pr>.5);
    pt=s>.76?Math.min(1.5,pt+dt):s<.7?0:pt;was.style.transform='scaleX('+io(p01(pt,0,.35))+')';price(now,from,to,still?1:p01(pt,.2,1.3));
    var hr=Hw/1500*391*sc;hit.style.cssText='left:'+(cx-hr)+'px;top:'+(cy-hr)+'px;width:'+2*hr+'px;height:'+2*hr+'px;display:'+(f>3.6?'block':'none');
  }}
}

/* 2. Headlights far away, a car arrives, the earbuds land in front of it */
function must(el){
  var q=function(s){return $(s,el)},road=q('.road'),car=q('.fc'),h1=q('.h1'),h2=q('.h2'),r1=q('.r1'),r2=q('.r2'),fl=q('.flare'),sh=q('.shade'),cs=q('.case'),bl=q('.bl'),br=q('.br'),
  c0=q('.c0'),c1=q('.c1'),c2=q('.c2'),c3=q('.c3'),big=q('.big'),was=q('.was i'),now=q('.now'),pt=0,tt=0,W2=false,RW,CW,CH,U,from=+now.dataset.from,to=+now.dataset.to;
  function size(){RW=Math.max(vw,vh*.72);road.style.width=RW+'px';CW=Math.min(vw*1.0,vh*.86);CH=CW*767/1200;car.style.width=CW+'px';W2=vw>vh;U=Math.min(vw*.80,vh*(W2?.43:.50))/1090}
  return{size:size,len:4.6,hold:.62,frame:function(dt,f,s){tt+=dt;
    var hy=vh*.46,ap=p01(f,.1,2.05),d=lerp(26,1,1-Math.pow(1-ap,1.7)),sc=1/d,land=io(p01(f,2.2,3.1));
    T(road,(vw-RW)/2,hy-.525*RW*1.5,1);
    var a=io(p01(s,.18,.36)),b=io(p01(s,.58,.74));
    var sk=(ap>0&&ap<1)?1:0,jx=Math.sin(tt*47)*1.4*sk*sc,jy=Math.sin(tt*61)*1.8*sk*sc+(ap>=1?Math.sin(tt*34)*.35:0);
    var y0=lerp(vh*.74,vh*.47,land),yb=lerp(hy,y0,sc),k2=sc*lerp(1,.94,land),x=vw/2-CW*k2/2+jx,y=yb-CH*k2+jy;
    T(car,x,y,k2,0,io(p01(sc,.07,.5))*(1-.72*Math.max(a*.6,b)));
    var g=Math.max(CW*k2*lerp(.62,.56,land),34)/300,on=(1-.8*Math.max(a*.6,b))*io(p01(f,0,.35));
    [[h1,.145],[h2,.855]].forEach(function(v){T(v[0],x+CW*k2*v[1]-150*g,y+CH*k2*.505-150*g,g,0,on)});
    var ro=on*(1-land)*.85;[[r1,.145],[r2,.855]].forEach(function(v){var w=g*1.5;T(v[0],x+CW*k2*v[1]-60*w,yb-8*sc,w,0,ro)});
    O(fl,.94*io(p01(f,1.86,2.12))*(1-io(p01(f,2.16,2.85))));O(sh,land*.95);
    /* product */
    var c=back(p01(f,2.35,3.15)),l=back(p01(f,2.5,3.3)),r=back(p01(f,2.62,3.45)),fy=Math.sin(tt*1.3)*5,u=U*lerp(1,.74,a);u=lerp(u,U*.80,b);
    var px=vw/2-545*u,py=lerp(vh*(W2?.27:.31),vh*(W2?.08:.115),a);py=lerp(py,vh*(W2?.10:.13),b);
    var o=io(p01(f,2.3,2.6));
    T(cs,px+57*u,py+fy+(1-c)*vh*.10,u*lerp(1.5,1,cl(c,0,1.2)),0,o);
    T(bl,px+(1-l)*-vw*.5,py+603*u+fy*1.7+(1-l)*vh*.3,u,(1-l)*-38,io(p01(f,2.45,2.65)));
    T(br,px+650*u+(1-r)*vw*.5,py+574*u-fy*1.4+(1-r)*vh*.3,u,(1-r)*40,io(p01(f,2.55,2.75)));
    cap(c0,band(f,.25,.6,1.5,1.85)*(1-a),0);
    cap(c1,io(p01(f,3.2,3.8))*(1-io(p01(s,.08,.2))),(1-out(p01(f,3.2,3.9)))*30-p01(s,.08,.2)*30);
    var so=band(s,.24,.36,.56,.64);cap(c2,so,(1-out(p01(s,.24,.36)))*40);var n=String(Math.round(60*io(p01(s,.26,.48))));if(big._n!==n){big._n=n;big.firstChild.nodeValue=n}
    var pr=p01(s,.68,.80);cap(c3,io(pr),(1-out(pr))*40);c3.classList.toggle('on',pr>.5);
    pt=s>.74?Math.min(1.5,pt+dt):s<.66?0:pt;was.style.transform='scaleX('+io(p01(pt,0,.35))+')';price(now,from,to,still?1:p01(pt,.2,1.3));
  }}
}

/* 3. White, then black */
function allen(el){
  var q=function(s){return $(s,el)},w=q('.aw'),sh=q('.sh'),pan=q('.pan'),inn=q('.in'),nm=$$('.nm',el),c1=q('.c1'),c2=q('.c2'),H;
  function size(){H=Math.min(vh*.53,vw*1.28);w.style.height='1345px'}
  return{size:size,len:3.4,frame:function(dt,f,s){
    var z=out5(p01(f,.1,3)),s0=H/1345,b=io(p01(s,.50,.72)),k=s0*lerp(3.5,1,z)*lerp(1,.94,b),cx=vw/2+lerp(-vw*.10,0,z),dial=lerp(vh*.5,vh*.525,z);
    dial=lerp(dial,vh*.36,b);T(w,cx-360*k,dial-640*k,k,lerp(-7,0,z),io(p01(f,.05,.7)));
    var ss=H/1345*1.5;T(sh,vw/2-200*ss,dial+690*k-26*ss,ss,0,io(p01(f,1.6,2.8))*(1-io(p01(s,.2,.4))));
    var p=(1-io(p01(s,.12,.46)))*vw;pan.style.transform='translate3d('+p.toFixed(1)+'px,0,0)';inn.style.transform='translate3d('+(-p).toFixed(1)+'px,0,0)';
    var no=io(p01(f,1.3,2.3));nm.forEach(function(e){O(e,no*(1-b));e.style.transform='translate3d(0,'+((1-out(p01(f,1.3,2.5)))*24).toFixed(1)+'px,0)'});
    cap(c1,io(p01(f,2.2,3))*(1-io(p01(s,.06,.16))),0);
    var pr=p01(s,.66,.80);cap(c2,io(pr),(1-out(pr))*30);c2.classList.toggle('on',pr>.5);
  }}
}

/* 4. A big name on midnight blue */
function titan(el){
  var q=function(s){return $(s,el)},w=q('.tw'),kw=q('.kw'),word=q('.word'),rs=$$('.ring',el),c1=q('.c1'),c2=q('.c2'),sw=q('.sweep'),si=q('.sweep i'),tt=0,H,WW;
  function size(){H=Math.min(vh*(vw>vh?.51:.545),vw*1.32);WW=word.offsetWidth||300}
  return{size:size,len:4,frame:function(dt,f,s){tt+=dt;
    var u=out(p01(f,.3,2.1)),b=io(p01(s,.34,.62)),narrow=vw<820,H2=Math.min(vh*.42,vw*.80),h=lerp(H,H2,b),k=h/1360,gap=narrow?vw*.245:Math.min(vw*.13,210);
    var cx=lerp(vw/2,vw/2-gap,b),cy=lerp(lerp(vh*1.1,vh*(narrow?.475:.44),u),vh*.42,b);
    T(w,cx-352*k,cy-645*k,k,(1-u)*5,io(p01(f,.3,1)));
    var k2=H2/1360*.9;T(kw,lerp(vw*1.2,vw/2+gap-372*k2,b),vh*.42-660*k2,k2,(1-b)*9,b>0?1:0);
    T(sw,cx-352*k,cy-645*k,k,0,f>2&&f<3.4&&s<.3?1:0);si.style.transform='translate3d('+lerp(-480,1000,io(p01(f,2.05,3.3)))+'px,0,0) skewX(-14deg)';
    var ws=Math.min(vw*.94,vh*1.15)/WW,wo=io(p01(f,.9,1.9));T(word,vw/2-WW*ws/2,vh*(narrow?.085:.05)-(1-out(p01(f,.9,2.2)))*-40-b*vh*.02,ws*lerp(1,narrow?.62:.42,b),0,wo);
    if(b>0)T(word,vw/2-WW*ws*lerp(1,narrow?.62:.42,b)/2,lerp(vh*(narrow?.085:.05),vh*(narrow?.075:.04),b),ws*lerp(1,narrow?.62:.42,b),0,wo);
    rs.forEach(function(r,i){var g=p01(f,.5+i*.22,2.4+i*.22),z=lerp(.3,1,out(g))*(.72+i*.34)*(1+Math.sin(tt*.55+i)*.012)*h/900;T(r,cx-300*z,cy-300*z,z,0,io(g)*(.55-i*.11)*(1-b))});
    cap(c1,io(p01(f,2,2.9))*(1-io(p01(s,.14,.28))),(1-out(p01(f,2,3)))*26);
    var pr=p01(s,.56,.72);cap(c2,io(pr),(1-out(pr))*36);c2.classList.toggle('on',pr>.5);
  }}
}

var mk={wheel:wheel,must:must,allen:allen,titan:titan},chs=$$('.ch').map(function(el){var o=mk[el.dataset.k](el);o.el=el;o.f=still?99:0;o.on=0;o.run=0;o.pc=$('.cap.pr',el);return o});
var bar=$('.bar'),bn=$('.bar .n span'),bp=$('.bar .n b'),ba=$('.bar a'),cur=null;
function setBar(el){if(cur===el||!el)return;cur=el;bn.textContent=el.dataset.name;bp.textContent=el.dataset.price;$('.bar .n small').textContent=el.dataset.seen.replace('Price seen on ','seen ').replace(/ \d{4}$/,'');ba.href=el.dataset.buy;ba.setAttribute('data-slug',el.dataset.slug)}
function load(el){if(el._l)return;el._l=1;$$('img[data-src]',el).forEach(function(i){i.src=i.dataset.src;i.removeAttribute('data-src')})}
function done(l){return l.every(function(i){return i.complete})}
function ready(el){var n=$$('.stage img[data-need]',el);return done(n.length?n:$$('.stage img',el))}
function all(c){return c.all||(c.all=done($$('.stage img:not(.sword)',c.el)))}
function resize(){var h=($('.stage')||D.body).clientHeight||innerHeight,w=D.documentElement.clientWidth;if(w===vw&&Math.abs(h-vh)<2)return;vw=w;vh=h;chs.forEach(function(c){c.size()})}
var last=0,ly=W.pageYOffset,t0=0;
function loop(t){requestAnimationFrame(loop);var dt=Math.min(.05,(t-last)/1000||0);last=t;if(!t0)t0=t;var y=W.pageYOffset;spin=cl((y-ly),-60,60);ly=y;resize();var own=0;
  chs.forEach(function(c){var r=c.el.getBoundingClientRect();if(r.top<vh*2.2)load(c.el);
    if(r.bottom<-40||r.top>vh+40){if(c.run){c.run=0}return}
    if(r.top<vh*.55&&r.bottom>vh*.45)setBar(c.el);
    var s=cl(-r.top/(r.height-vh),0,1);
    if(!c.go){c.go=(r.top<vh*.45)&&(ready(c.el)||t-t0>6000);c.t1=t}
    if(c.go&&c.f<c.len){var nf=c.f+dt*(s>.05?3.2:1);if(c.hold&&c.f<=c.hold&&nf>c.hold&&!all(c)&&t-c.t1<20000)nf=c.hold;c.f=nf}
    c.frame(dt,c.f,s);if(c.pc&&c.pc.classList.contains('on')&&r.bottom>vh*.6)own=1});if(bar._w!==own){bar._w=own;bar.classList.toggle('off',!!own)}}
if(chs[0]){load(chs[0].el);setBar(chs[0].el)}
resize();requestAnimationFrame(loop);
if(D.fonts&&D.fonts.ready)D.fonts.ready.then(function(){chs.forEach(function(c){c.size()})});
$$('[data-share]').forEach(function(b){if(!navigator.share){b.textContent='Copy link'}b.addEventListener('click',function(){var u=b.dataset.url,x=b.dataset.share;
  if(navigator.share)navigator.share({text:x,url:u}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){b.textContent='Link copied'},function(){b.textContent=u})})});
W.__show={chs:chs,seek:function(i,f){chs[i].go=1;chs[i].f=f}};
})();
