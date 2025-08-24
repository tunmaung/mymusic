let index=0;
const slides=document.getElementById('slides');
const dotsEl=document.getElementById('dots');
const total=slides.children.length;

for(let i=0;i<total;i++){
  let d=document.createElement('div');
  d.className='dot';
  dotsEl.appendChild(d);
}
const dots=dotsEl.children;

function showSlide(i){
  index=(i+total)%total;
  slides.style.transform=`translateX(-${index*100}%)`;
  for(let j=0;j<dots.length;j++){
    dots[j].classList.toggle('active',j===index);
  }
}
function next(){showSlide(index+1);}
function prev(){showSlide(index-1);}

document.getElementById('nextBtn').onclick=()=>{next();};
document.getElementById('prevBtn').onclick=()=>{prev();};

showSlide(0);
setInterval(next,6000);

// Falling boxes
const fb=document.getElementById('falling-boxes');
for(let i=0;i<60;i++){
  let b=document.createElement('div');
  b.className='box';
  b.style.left=Math.random()*100+'vw';
  b.style.animationDuration=(5+Math.random()*10)+'s';
  b.style.opacity=Math.random();
  fb.appendChild(b);
}
