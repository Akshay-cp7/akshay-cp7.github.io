/* Meta Pixel for the Picks pages. Same dataset and events as shop.akshaycp.com. */
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','2570473966761359');
fbq('track','PageView');
(function(){
  var m=location.pathname.match(/^\/products\/([^\/]+)\//),slug=m?m[1]:'';
  var d=slug?{content_ids:[slug],content_type:'product',content_category:'picks'}:null;
  if(d)fbq('track','ViewContent',d);
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[rel~="sponsored"]');
    if(a&&d)fbq('track','InitiateCheckout',d);
  },true);
})();
