(function(){
  var KEY='jpp-newsletter', DAYS=30, DELAY=20000;
  function get(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}}
  function set(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
  var form=document.querySelector('.ml-subscribe-form-40433431');
  if(!form)return;
  var home=document.createComment('signup-form'); form.parentNode.insertBefore(home,form);
  var ov=document.createElement('div'); ov.className='jpp-ov';
  ov.innerHTML='<div class="jpp-box" role="dialog" aria-modal="true" aria-labelledby="jpp-t">'+
    '<button class="jpp-x" type="button" aria-label="Close">&times;</button>'+
    '<p class="jpp-k">The Reader List</p><h2 class="jpp-t" id="jpp-t">Never miss a free book.</h2>'+
    '<p class="jpp-p">Sign up for new releases, special offers and ebook giveaways from every Jet Pack Productions author, straight to your inbox.</p>'+
    '<div class="jpp-slot"></div><p class="jpp-n">Once a month, plus deal alerts. Unsubscribe any time.</p></div>';
  document.body.appendChild(ov);
  var slot=ov.querySelector('.jpp-slot'), last=null, isOpen=false;
  function open(){ if(isOpen)return; isOpen=true; last=document.activeElement; slot.appendChild(form); ov.classList.add('open');
    var i=form.querySelector('input[type=text],input[type=email]'); if(i)setTimeout(function(){i.focus()},300); }
  function close(){ if(!isOpen)return; isOpen=false; ov.classList.remove('open'); var s=get(); s.closed=Date.now(); set(s);
    setTimeout(function(){ if(!isOpen) home.parentNode.insertBefore(form,home.nextSibling); },400); if(last&&last.focus)last.focus(); }
  ov.querySelector('.jpp-x').addEventListener('click',close);
  ov.addEventListener('click',function(e){if(e.target===ov)close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
  form.addEventListener('submit',function(){var s=get(); s.joined=Date.now(); set(s);},true);
  document.querySelectorAll('[data-join]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();open();});});
  if(/[?&]join\b/.test(location.search)||location.hash==='#join'){open();return;}
  var s=get();
  if(s.joined || (s.closed && Date.now()-s.closed < DAYS*864e5)) return;
  function visible(){var r=home.parentNode.getBoundingClientRect(); return r.top<innerHeight && r.bottom>0;}
  var done=false;
  function auto(){ if(done)return; done=true; window.removeEventListener('scroll',onScroll); if(!visible()) open(); }
  function onScroll(){ var h=document.documentElement; if((h.scrollTop+innerHeight)/h.scrollHeight>0.45) auto(); }
  setTimeout(auto,DELAY); window.addEventListener('scroll',onScroll,{passive:true});
})();
