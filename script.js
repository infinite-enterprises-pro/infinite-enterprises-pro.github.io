(function(){
var END=new Date('2027-01-03T00:00:00'); // festive greetings vanish automatically on 3 Jan 2027
var live=new Date()<END, B=document.body;
if(live){
 B.classList.add('has-fest');
 var bar=document.createElement('div');bar.id='festive';
 bar.innerHTML='🎄 <b>Happy December holidays, Merry Christmas &amp; a Prosperous New Year 2027!</b> — from all of us at Infinite Professional Organization and Enterprises <button aria-label="Close">×</button>';
 B.prepend(bar);bar.querySelector('button').onclick=function(){bar.remove();B.classList.remove('has-fest')};
 var c=document.createElement('canvas');c.id='snow';B.appendChild(c);var x=c.getContext('2d'),W,H,f=[];
 function rs(){W=c.width=innerWidth;H=c.height=innerHeight}rs();addEventListener('resize',rs);
 for(var i=0;i<70;i++)f.push({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*3,s:.4+Math.random()*1.1,d:Math.random()*6});
 (function t(){if(new Date()>=END){c.remove();return}x.clearRect(0,0,W,H);
  f.forEach(function(p,i){p.y+=p.s;p.d+=.01;p.x+=Math.sin(p.d)*.5;if(p.y>H){p.y=-5;p.x=Math.random()*W}
   x.beginPath();x.fillStyle=i%5?'rgba(255,255,255,.85)':'rgba(232,201,120,.9)';x.arc(p.x,p.y,p.r,0,7);x.fill()});requestAnimationFrame(t)})();
 try{if(!sessionStorage.getItem('fm')){sessionStorage.setItem('fm',1);
  var m=document.createElement('div');m.id='fmodal';
  m.innerHTML='<div class="box"><img src="'+(window.ROOT||'')+'images/logo-white.png" alt=""><h2>Happy Holidays!</h2><p>Wishing you a joyful December holiday, a blessed Christmas and a happy, prosperous New Year 2027. Thank you for being part of our journey.</p><button class="btn b-gold">Enter the site</button></div>';
  B.appendChild(m);m.onclick=function(e){if(e.target===m||e.target.tagName=='BUTTON')m.remove()}}}catch(e){}
}
var bg=document.getElementById('burger'),ul=document.querySelector('.nav ul');
if(bg)bg.onclick=function(){ul.classList.toggle('open')};
var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
var fm=document.getElementById('cform');
if(fm)fm.onsubmit=function(e){e.preventDefault();var d=new FormData(fm),to=d.get('to').split('|'),
 msg='Hello '+to[0]+', my name is '+d.get('name')+'. '+d.get('msg')+(d.get('contact')?' (Reach me on: '+d.get('contact')+')':'');
 if(d.get('via')=='wa')window.open('https://wa.me/'+to[1]+'?text='+encodeURIComponent(msg),'_blank');
 else window.open(to[2].indexOf('yahoo')>-1?'https://compose.mail.yahoo.com/?to='+encodeURIComponent(to[2])+'&subject='+encodeURIComponent('Inquiry from website')+'&body='+encodeURIComponent(msg):
 'https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(to[2])+'&su='+encodeURIComponent('Consultation request')+'&body='+encodeURIComponent(msg),'_blank')};
})();
