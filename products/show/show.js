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

/* keep a watch clear of the words under it: height and centre that end just above the caption (up = share of the picture above its centre) */
function fit(c,h,cy,up){var L=c.offsetTop-8;if(L<150)return[h,cy];h=Math.min(h,L-46);return[h,Math.min(cy,L-h*(1-up))]}

/* 1. The car stops, its wheel keeps spinning, and the wheel is a watch */
function car(el){
  var q=function(s){return $(s,el)},cr=q('.car'),rw=q('.rw'),wt=q('.wt'),body=q('.body'),hands=q('.hands'),ty=q('.wt .ty'),rot=$$('.rot',el),blr=$$('.rotb',el),hs=$$('.hand',el),
  glow=q('.glow'),floor=q('.floor'),c1=q('.c1'),c2=q('.c2'),c3=q('.c3'),c5=q('.c5'),was=q('.was i'),now=q('.now'),hit=q('.hit'),
  th=0,om=-1150,pt=0,wide=false,CW,k,Hw,y1,y2,r2,from=+now.dataset.from,to=+now.dataset.to,cxw=438.5,cyw=755,TB=972;
  function size(){wide=vw>vh;CW=vw<820?vw*1.72:Math.min(vw*.84,vh*1.7);k=CW/1536;var F=fit(c3,Math.min(vh*(wide?.57:.60),vw*1.36),vh*(wide?.40:.415),.485);Hw=F[0];y1=F[1];F=fit(c5,Hw*(wide?.68:.72),vh*(wide?.255:.29),.485);r2=F[0]/Hw;y2=F[1];cr.style.width=CW+'px'}
  spinner(hit,function(d){om+=d});
  return{size:size,len:5.1,hold:2.42,frame:function(dt,f,s){
    var drive=out(p01(f,0,1.55)),push=io(p01(f,2.45,3.5)),pull=io(p01(f,3.6,4.8)),morph=io(p01(f,3.02,3.5));
    var w0=285*k/TB,w1=Math.min(vw,vh)*.60/365,w2=Hw/1556,ws=push<1?elerp(w0,w1,push):elerp(w1,w2,pull);
    var rx=vw<820?vw*.44:vw*.5-CW*.5+307*k,ry=vh*(wide?.62:.55),cx=lerp(rx+(1-drive)*vw*(wide?1.15:1.25),vw*.5,push),cy=lerp(ry,y1,push);
    var b=io(p01(s,.12,.48));ws*=lerp(1,r2,b);cy=lerp(cy,y2,b);
    var idle=f<1.25?-1150:f<3?-400:-52;om+=(idle-om)*Math.min(1,dt*(f<3?3:1.05));om-=spin*.26*dt*60;om=cl(om,-1500,1500);th=(th+om*dt)%360;
    var bl=io(p01(Math.abs(om),420,1100))*.9,ks=ws*TB/285,ca=1-io(p01(f,2.95,3.4));
    O(cr,ca);O(rw,ca);if(ca>0){var dip=Math.sin(p01(f,1.3,1.95)*Math.PI)*.35;T(cr,cx-307*ks,cy-(589-250)*ks,ks/k,-dip);T(rw,cx+(1276.5-307)*ks-cxw*ws,cy-cyw*ws,ws)}
    T(wt,cx-cxw*ws,cy-cyw*ws,ws,0,f>0?1:0);O(body,morph);O(hands,morph);O(ty,1-morph);
    rot.forEach(function(e){e.style.transform='rotate('+th.toFixed(2)+'deg)';O(e,1-bl)});blr.forEach(function(e){O(e,bl)});if(morph>0)clock(hs);
    O(floor,ca*.9);O(glow,Math.max(morph*.7,b));
    cap(c1,band(f,1.35,1.6,2.75,3.0),(1-out(p01(f,1.35,1.7)))*26);cap(c2,band(f,1.98,2.2,2.75,3.0),(1-out(p01(f,1.98,2.3)))*26);
    cap(c3,io(p01(f,4.1,4.7))*(1-io(p01(s,.05,.17))),(1-out(p01(f,4.1,4.8)))*30-p01(s,.05,.17)*40);
    var pr=p01(s,.38,.58);cap(c5,io(pr),(1-out(pr))*40);c5.classList.toggle('on',pr>.5);
    pt=s>.46?Math.min(1.5,pt+dt):s<.36?0:pt;was.style.transform='scaleX('+io(p01(pt,0,.35))+')';price(now,from,to,still?1:p01(pt,.2,1.3));
    var hr=433*ws;hit.style.cssText='left:'+(cx-hr)+'px;top:'+(cy-hr)+'px;width:'+2*hr+'px;height:'+2*hr+'px;display:'+(f>3.6?'block':'none');
  }}
}
function clock(hs){var d=new Date(),s=d.getSeconds()+d.getMilliseconds()/1000,m=d.getMinutes()+s/60,h=d.getHours()%12+m/60;[h*30,m*6,s*6].forEach(function(a,i){hs[i].setAttribute('transform','rotate('+a.toFixed(2)+')')})}
function spinner(hit,add){var lx=null;hit.addEventListener('click',function(){add(-900)});hit.addEventListener('pointerdown',function(e){lx=e.clientX});hit.addEventListener('pointermove',function(e){if(lx!=null){add((e.clientX-lx)*9);lx=e.clientX}});['pointerup','pointercancel','pointerleave'].forEach(function(n){hit.addEventListener(n,function(){lx=null})})}

/* 1b. Birds cross a red moon, the moon becomes an eye, the eye blinks and the real watch dial turns inside it */
function eye(el){
  var q=function(s){return $(s,el)},moon=q('.moon'),fe=q('.fea'),bd=$$('.bd',el),ey=q('.eye'),l1=q('.l1'),l2=q('.l2'),wt=q('.wt'),rot=q('.rot'),rotb=q('.rotb'),face=q('.face'),wb=q('.wb'),hs=$$('.hand',el),glow=q('.glow'),emb=q('.embs'),gl=q('.gloss'),pup=q('.pup'),veil=q('.veil'),
  c1=q('.c1'),c2=q('.c2'),c3=q('.c3'),c5=q('.c5'),was=q('.was i'),now=q('.now'),hit=q('.hit'),th=0,om=-60,pt=0,tb=0,wide=false,IW,Hw,y1,y2,r2,from=+now.dataset.from,to=+now.dataset.to,M=JSON.parse(moon.dataset.m);
  /* start x, start y, speed, size, flap speed, offset */
  var B=[[-.1,.62,.30,.17,2.6,.02],[-.1,.55,.27,.12,3.1,.10],[-.1,.68,.33,.14,2.9,.16],[-.1,.50,.25,.09,3.5,.24],[-.1,.74,.36,.20,2.3,.30],[-.1,.60,.28,.10,3.3,.40],[-.1,.57,.31,.13,2.8,.52],[-.1,.90,.62,.62,1.9,.80]];
  function size(){wide=vw>vh;IW=Math.max(vw,vh/1.5*1.04);ey.style.width=moon.style.width=IW+'px';var F=fit(c3,Math.min(vh*(wide?.57:.61),vw*1.42),vh*(wide?.40:.41),.454);Hw=F[0];y1=F[1];F=fit(c5,Hw*(wide?.68:.66),vh*(wide?.255:.29),.454);r2=F[0]/Hw;y2=F[1]}
  spinner(hit,function(d){om+=d});
  return{size:size,len:6.1,hold:1.3,frame:function(dt,f,s){
    var k=IW/1024,push=io(p01(f,3.8,4.7)),pull=io(p01(f,4.6,5.7)),shut=band(f,2.25,2.41,2.49,2.75),on=f>=2.45;
    l1.style.transform='translate3d(0,'+((shut-1)*101).toFixed(2)+'%,0)';l2.style.transform='translate3d(0,'+((1-shut)*101).toFixed(2)+'%,0)';
    var a=io(p01(s,.16,.48)),mo=f<1.95?io(p01(f,0,.35)):0,eo=io(p01(f,1.5,1.9))*(1-io(p01(f,4.15,4.65))),cx=vw/2,cy=lerp(lerp(vh*(wide?.46:.43),y1,pull),y2,a),
    ez=lerp(1,1.07,p01(f,1.5,3.8))*elerp(1,2.6,push);
    /* the moon grows until it is exactly the iris */
    O(moon,mo);if(mo>0){var mz=elerp(1,288*ez/M[2],io(p01(f,.15,1.8)));T(moon,cx-M[0]*k*mz,cy-M[1]*k*mz,mz)}
    tb+=dt;var fly=mo*(1-io(p01(f,1.45,1.85))),sp=Math.min(vw,vh*.8),lift=p01(f,.6,1.8)*vh*.10;
    bd.forEach(function(e,n){var b=B[n],u=(tb*b[2]*.55+b[5])%1,w=b[3]*sp,x=lerp(-w,vw+w*.2,u),y=vh*(b[1]-.42*u)+Math.sin(tb*1.7+n*2)*vh*.008-lift*b[3]*3,c=(tb*b[4]*(n==7?.7:1)+n*.37)%1,fr=c<.5?Math.floor(c*8):Math.floor((1-c)*8),z=w/300;
      O(e,fly>0?1:0);if(fly>0){e.style.opacity=fly.toFixed(3);T(e,x,y,z,-14);e.firstChild.style.transform='translate3d('+(-25*Math.min(3,fr))+'%,0,0)'}});
    var ff=p01(f,.1,1.75);O(fe,fly);T(fe,vw*(wide?.56:.60)+Math.sin(ff*7)*vw*.05,lerp(.04,.70,ff)*vh,sp*.00062,lerp(-50,120,ff)+Math.sin(ff*9)*16);
    O(ey,eo);if(eo>0)T(ey,cx-505*k*ez,cy-752*k*ez,ez);
    /* the pupil opens around the real dial of the watch */
    var dil=on?lerp(200,244,out(p01(f,2.45,3.2))):97,w0=dil*.97/391*k*ez,w1=Math.max(Math.min(vw,vh)*.62/300,.75*k),ws=(push<1?elerp(w0,w1,push):elerp(w1,Hw/1500,pull))*lerp(1,r2,a),real=io(p01(f,4.25,4.75));
    om+=((!on?-60:f<4.6?-400:-46)-om)*Math.min(1,dt*(f<4.6?5:1.3));om-=spin*.26*dt*60;om=cl(om,-1500,1500);th=(th+om*dt)%360;
    O(wt,on?1:0);if(on){T(wt,cx-404.5*ws,cy-680.5*ws,ws);rot.style.transform='rotate('+th.toFixed(2)+'deg)';O(face,1);O(wb,real);O(rotb,io(p01(Math.abs(om),480,1100))*.95);clock(hs)}
    O(pup,eo>0&&on?1:0);if(eo>0&&on)T(pup,cx-200*dil*k*ez/180,cy-200*dil*k*ez/180,dil*k*ez/180);
    var g=IW*.62/300;O(gl,eo*(1-io(p01(f,3.75,4.1)))*.7);T(gl,cx-150*g*ez,cy-150*g*ez,g*ez);
    O(veil,Math.max(mo*.55,eo*(wide?1:.55)));O(glow,io(p01(f,4.4,5.3))*lerp(.75,1,a));O(emb,io(p01(f,.2,.9))*(1-io(p01(f,4.7,5.7))*.4));
    cap(c1,band(f,.35,.7,1.35,1.6),(1-out(p01(f,.35,.8)))*26);cap(c2,band(f,1.95,2.2,3.7,3.95),(1-out(p01(f,1.95,2.35)))*26);
    cap(c3,io(p01(f,5.4,6))*(1-io(p01(s,.06,.18))),(1-out(p01(f,5.4,6.05)))*30-p01(s,.06,.18)*40);
    var pr=p01(s,.40,.60);cap(c5,io(pr),(1-out(pr))*40);c5.classList.toggle('on',pr>.5);
    pt=s>.48?Math.min(1.5,pt+dt):s<.38?0:pt;was.style.transform='scaleX('+io(p01(pt,0,.35))+')';price(now,from,to,still?1:p01(pt,.2,1.3));
    var hr=391*ws;hit.style.cssText='left:'+(cx-hr)+'px;top:'+(cy-hr)+'px;width:'+2*hr+'px;height:'+2*hr+'px;display:'+(f>5.5?'block':'none');
  }}
}

/* 2. Headlights far away, a car arrives, the earbuds land in front of it */
function must(el){
  var q=function(s){return $(s,el)},road=q('.road'),car=q('.fc'),h1=q('.h1'),h2=q('.h2'),r1=q('.r1'),r2=q('.r2'),fl=q('.flare'),sh=q('.shade'),cs=q('.case'),bl=q('.bl'),br=q('.br'),
  c0=q('.c0'),c1=q('.c1'),c2=q('.c2'),c3=q('.c3'),big=q('.big'),was=q('.was i'),now=q('.now'),pt=0,tt=0,W2=false,RW,CW,CH,U,from=+now.dataset.from,to=+now.dataset.to;
  function size(){RW=Math.max(vw,vh*.72);road.style.width=RW+'px';CW=Math.min(vw*1.0,vh*.86);CH=CW*767/1200;car.style.width=CW+'px';W2=vw>vh;U=Math.min(vw*.80,vh*(W2?.43:.50))/1090;var L=c1.offsetTop-6;if(L>150)U=Math.min(U,(L-vh*(W2?.27:.31))/1110)}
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
  var q=function(s){return $(s,el)},w=q('.aw'),sh=q('.sh'),pan=q('.pan'),inn=q('.in'),nm=$$('.nm',el),c1=q('.c1'),c2=q('.c2'),H,y1,y2,r2;
  function size(){var F=fit(c1,Math.min(vh*.53,vw*1.28,vh<720&&vh>vw?vh*.49:9e9),vh*.525,.476);H=F[0];y1=F[1];F=fit(c2,H*.94,vh*.36,.476);r2=F[0]/H;y2=F[1];w.style.height='1345px'}
  return{size:size,len:3.4,frame:function(dt,f,s){
    var z=out5(p01(f,.1,3)),s0=H/1345,b=io(p01(s,.50,.72)),k=s0*lerp(3.5,1,z)*lerp(1,r2,b),cx=vw/2+lerp(-vw*.10,0,z),dial=lerp(vh*.5,y1,z);
    dial=lerp(dial,y2,b);T(w,cx-360*k,dial-640*k,k,lerp(-7,0,z),io(p01(f,.05,.7)));
    var ss=H/1345*1.5;T(sh,vw/2-200*ss,dial+690*k-26*ss,ss,0,io(p01(f,1.6,2.8))*(1-io(p01(s,.2,.4))));
    var p=(1-io(p01(s,.12,.46)))*vw;pan.style.transform='translate3d('+p.toFixed(1)+'px,0,0)';inn.style.transform='translate3d('+(-p).toFixed(1)+'px,0,0)';
    var no=io(p01(f,1.3,2.3));nm.forEach(function(e){O(e,no*(1-b));e.style.transform='translate3d(0,'+((1-out(p01(f,1.3,2.5)))*24).toFixed(1)+'px,0)'});
    cap(c1,io(p01(f,2.2,3))*(1-io(p01(s,.06,.16))),0);
    var pr=p01(s,.66,.80);cap(c2,io(pr),(1-out(pr))*30);c2.classList.toggle('on',pr>.5);
  }}
}

/* 4. A big name on midnight blue */
function titan(el){
  var q=function(s){return $(s,el)},w=q('.tw'),kw=q('.kw'),word=q('.word'),rs=$$('.ring',el),c1=q('.c1'),c2=q('.c2'),sw=q('.sweep'),si=q('.sweep i'),tt=0,H,WW,y1;
  function size(){var F=fit(c1,Math.min(vh*(vw>vh?.47:.505),vw*1.24),vh*(vw<820?.455:.425),.474);H=F[0];y1=F[1];WW=word.offsetWidth||300}
  return{size:size,len:4,frame:function(dt,f,s){tt+=dt;
    var u=out(p01(f,.3,2.1)),b=io(p01(s,.14,.44)),narrow=vw<820,H2=Math.min(vh*.42,vw*.80),h=lerp(H,H2,b),k=h/1360,gap=narrow?vw*.245:Math.min(vw*.13,210);
    var cx=lerp(vw/2,vw/2-gap,b),cy=lerp(lerp(vh*1.1,y1,u),vh*.42,b);
    T(w,cx-352*k,cy-645*k,k,(1-u)*5,io(p01(f,.3,1)));
    var k2=H2/1360*.9;T(kw,lerp(vw*1.2,vw/2+gap-372*k2,b),vh*.42-660*k2,k2,(1-b)*9,b>0?1:0);
    T(sw,cx-352*k,cy-645*k,k,0,f>2&&f<3.4&&s<.12?1:0);si.style.transform='translate3d('+lerp(-480,1000,io(p01(f,2.05,3.3)))+'px,0,0) skewX(-14deg)';
    var ws=Math.min(vw*.94,vh*1.15)/WW,wo=io(p01(f,.9,1.9));T(word,vw/2-WW*ws/2,vh*(narrow?.085:.05)-(1-out(p01(f,.9,2.2)))*-40-b*vh*.02,ws*lerp(1,narrow?.62:.42,b),0,wo);
    if(b>0)T(word,vw/2-WW*ws*lerp(1,narrow?.62:.42,b)/2,lerp(vh*(narrow?.085:.05),vh*(narrow?.075:.04),b),ws*lerp(1,narrow?.62:.42,b),0,wo);
    rs.forEach(function(r,i){var g=p01(f,.5+i*.22,2.4+i*.22),z=lerp(.3,1,out(g))*(.72+i*.34)*(1+Math.sin(tt*.55+i)*.012)*h/900;T(r,cx-300*z,cy-300*z,z,0,io(g)*(.55-i*.11)*(1-b))});
    cap(c1,io(p01(f,2,2.9))*(1-io(p01(s,.05,.17))),(1-out(p01(f,2,3)))*26);
    var pr=p01(s,.38,.56);cap(c2,io(pr),(1-out(pr))*36);c2.classList.toggle('on',pr>.5);
  }}
}

var mk={car:car,eye:eye,must:must,allen:allen,titan:titan},chs=$$('.ch').map(function(el){var o=mk[el.dataset.k](el);o.el=el;o.f=still?99:0;o.on=0;o.run=0;o.pc=$('.cap.pr',el);return o});
var bar=$('.bar'),bn=$('.bar .n span'),bp=$('.bar .n b'),ba=$('.bar a'),cur=null;
function setBar(el){if(cur===el||!el)return;cur=el;bn.textContent=el.dataset.name;bp.textContent=el.dataset.price;$('.bar .n small').textContent=el.dataset.seen.replace('Price seen on ','seen ').replace(/ \d{4}$/,'');ba.href=el.dataset.buy;ba.setAttribute('data-slug',el.dataset.slug)}
function load(el){if(el._l)return;el._l=1;$$('img[data-src]',el).forEach(function(i){i.src=i.dataset.src;i.removeAttribute('data-src')})}
function done(l){return l.every(function(i){return i.complete})}
function ready(el){var n=$$('.stage img[data-need]',el);return done(n.length?n:$$('.stage img',el))}
function all(c){return c.all||(c.all=done($$('.stage img',c.el)))}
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
function sizes(){chs.forEach(function(c){c.size()})}
/* fonts arrive late on purpose, so measure the words again when they do */
if(D.fonts&&D.fonts.ready){D.fonts.ready.then(sizes);if(D.fonts.addEventListener)D.fonts.addEventListener('loadingdone',sizes)}
$$('[data-share]').forEach(function(b){if(!navigator.share){b.textContent='Copy link'}b.addEventListener('click',function(){var u=b.dataset.url,x=b.dataset.share;
  if(navigator.share)navigator.share({text:x,url:u}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){b.textContent='Link copied'},function(){b.textContent=u})})});
W.__show={chs:chs,seek:function(i,f){chs[i].go=1;chs[i].f=f}};
})();
