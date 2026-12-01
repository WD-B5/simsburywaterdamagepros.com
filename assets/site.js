(function(){
var head=document.querySelector('.sitehead');
var tg=document.querySelector('.navtoggle');
if(tg&&head){tg.addEventListener('click',function(){var o=head.classList.toggle('open');tg.setAttribute('aria-expanded',o?'true':'false');tg.setAttribute('aria-label',o?'Close menu':'Open menu');});}
var bs=document.querySelectorAll('.navbtn');
for(var i=0;i<bs.length;i++){bs[i].addEventListener('click',function(e){var li=e.currentTarget.parentNode;var o=li.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o?'true':'false');});}
})();
