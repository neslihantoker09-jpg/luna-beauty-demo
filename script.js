(function(){
  // ⚠️ WhatsApp numarasını değiştirmek için: ülke kodu ile, boşluksuz yazın (örn. 905321234567)
  var WA_NUMBER = '905550000000';

  var header=document.getElementById('header'),burger=document.getElementById('burger'),nav=document.getElementById('nav');
  function onScroll(){header.classList.toggle('solid',window.scrollY>40)}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  function closeMenu(){nav.classList.remove('open');burger.setAttribute('aria-expanded','false')}
  burger.addEventListener('click',function(){
    var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',closeMenu)});

  var items=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    items.forEach(function(el,i){el.style.transitionDelay=(i%3)*80+'ms';io.observe(el)});
  }else{items.forEach(function(el){el.classList.add('in')})}

  document.getElementById('year').textContent=new Date().getFullYear();

  document.querySelectorAll('a[href*="wa.me/"]').forEach(function(a){
    a.href=a.href.replace(/wa\.me\/\d+/,'wa.me/'+WA_NUMBER)});

  var form=document.getElementById('form'),msg=document.getElementById('formMsg');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var d=new FormData(form),ad=(d.get('ad')||'').trim();
    if(!ad){msg.textContent='Lütfen adınızı yazın.';return}
    var t='Merhaba, ben '+ad+'. '+d.get('hizmet')+' için randevu almak istiyorum.'+(d.get('zaman')?' Tercihim: '+d.get('zaman')+'.':'');
    window.open('https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(t),'_blank','noopener');
    msg.textContent='WhatsApp açılıyor…';
  });
})();
