/* Meta Pixel for the Picks pages. Same dataset and events as shop.akshaycp.com. Only runs on the live site. */
(function(){
if(!/(^|\.)akshaycp\.com$/.test(location.hostname))return;
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','2570473966761359');
fbq('track','PageView');
  var m=location.pathname.match(/^\/products\/([^\/]+)\//),slug=m&&m[1]!=='show'?m[1]:'';
  function info(s){return{content_ids:[s],content_type:'product',content_category:'picks'}}
  if(slug)fbq('track','ViewContent',info(slug));
  /* A/B test: /products/go/ sends half the visitors to each page with ?v=a or ?v=b. Each browser counts once. */
  var v=(location.search.match(/[?&]v=([ab])(?:&|$)/)||[])[1];
  function once(what){if(!v)return;var k='pk_'+slug+'_'+v+'_'+what;try{if(localStorage[k])return;localStorage[k]=1}catch(e){}fbq('trackCustom','Picks'+v.toUpperCase()+what,{p:slug})}
  once('Seen');
  /* One named event per product, once per browser, because Meta reports do not show content_ids. */
  function tap(s){var k='pk_tap_'+s;try{if(localStorage[k])return;localStorage[k]=1}catch(e){}fbq('trackCustom',('Tap_'+s).slice(0,50),{p:s})}
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[rel~="sponsored"]'),s=a&&(a.getAttribute('data-slug')||slug);
    if(s){fbq('track','InitiateCheckout',info(s));once('Tap');tap(s)}
  },true);
})();
