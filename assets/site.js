(function(){
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.menu-btn');if(!b)return;var n=document.getElementById('nav');var o=n.classList.toggle('open');b.setAttribute('aria-expanded',String(o));});
try{localStorage.setItem('zl',document.documentElement.lang)}catch(e){}
})();