/*=========================================
        LOADER
=========================================*/

window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loader").style.opacity="0";

document.getElementById("loader").style.visibility="hidden";

},2500);

});


/*=========================================
        SMOOTH SCROLL
=========================================*/

const startBtn=document.getElementById("startBtn");

if(startBtn){

startBtn.onclick=()=>{

window.scrollTo({

top:window.innerHeight,

behavior:"smooth"

});

};

}


/*=========================================
        MOUSE SPOTLIGHT
=========================================*/

const mouseLight=document.getElementById("mouseLight");

document.addEventListener("mousemove",(e)=>{

mouseLight.style.background=`
radial-gradient(circle at ${e.clientX}px ${e.clientY}px,
rgba(255,215,0,.20),
transparent 220px)
`;

});


/*=========================================
        PHOTO 3D EFFECT
=========================================*/

const photo=document.querySelector(".photo-card");

if(photo){

photo.addEventListener("mousemove",(e)=>{

const rect=photo.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateY=((x/rect.width)-0.5)*18;

const rotateX=((rect.height/2-y)/rect.height)*18;

photo.style.transform=`
perspective(1400px)
rotateY(${rotateY}deg)
rotateX(${rotateX}deg)
scale(1.05)
`;

});

photo.addEventListener("mouseleave",()=>{

photo.style.transform="perspective(1400px) rotateX(0deg) rotateY(0deg)";

});

}


/*=========================================
        QUOTES
=========================================*/

const quotes=[

"A Guru lights the lamp of wisdom.",

"A teacher inspires hope.",

"Knowledge is the greatest gift.",

"Happy Guru Purnima ❤️",

"Thank You Mam 🌸"

];

const quote=document.getElementById("quote");

let q=0;

if(quote){

setInterval(()=>{

quote.style.opacity=0;

setTimeout(()=>{

q++;

if(q>=quotes.length){

q=0;

}

quote.innerHTML=quotes[q];

quote.style.opacity=1;

},500);

},3500);

}
/*=========================================
        FLOWER RAIN
=========================================*/

const flowers=document.getElementById("flowers");

function createFlower(){

const flower=document.createElement("div");

flower.innerHTML=["🌸","🌺","🌼","💮"][Math.floor(Math.random()*4)];

flower.style.position="fixed";

flower.style.left=Math.random()*100+"vw";

flower.style.top="-50px";

flower.style.fontSize=(18+Math.random()*25)+"px";

flower.style.opacity=Math.random();

flower.style.pointerEvents="none";

flower.style.zIndex="999";

flower.style.transition="transform linear";

flowers.appendChild(flower);

let y=-50;

let x=Math.random()*20-10;

const speed=2+Math.random()*3;

const fall=setInterval(()=>{

y+=speed;

flower.style.top=y+"px";

flower.style.left=(parseFloat(flower.style.left)+x/20)+"px";

flower.style.transform=`rotate(${y}deg)`;

if(y>window.innerHeight+50){

clearInterval(fall);

flower.remove();

}

},20);

}

setInterval(createFlower,250);


/*=========================================
        FLOATING HEARTS
=========================================*/

const hearts=document.getElementById("hearts");

function createHeart(){

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.bottom="-30px";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(18+Math.random()*18)+"px";

heart.style.pointerEvents="none";

heart.style.zIndex="999";

hearts.appendChild(heart);

let y=0;

const fly=setInterval(()=>{

y+=3;

heart.style.transform=`translateY(-${y}px) scale(${1+y/500})`;

heart.style.opacity=1-y/350;

if(y>350){

clearInterval(fly);

heart.remove();

}

},20);

}

setInterval(createHeart,1500);


/*=========================================
        GOLDEN SPARKLES
=========================================*/

const sparkles=document.getElementById("sparkles");

function sparkle(){

const dot=document.createElement("span");

dot.style.position="fixed";

dot.style.width="5px";

dot.style.height="5px";

dot.style.borderRadius="50%";

dot.style.background="gold";

dot.style.left=Math.random()*100+"vw";

dot.style.top=Math.random()*100+"vh";

dot.style.boxShadow="0 0 15px gold";

dot.style.opacity=Math.random();

sparkles.appendChild(dot);

dot.animate([

{transform:"scale(.2)",opacity:.2},

{transform:"scale(1.8)",opacity:1},

{transform:"scale(.2)",opacity:.2}

],{

duration:2000+Math.random()*3000,

iterations:Infinity

});

}

for(let i=0;i<80;i++){

sparkle();

}


/*=========================================
        SHOOTING STAR
=========================================*/

function shootingStar(){

const star=document.createElement("div");

star.style.position="fixed";

star.style.width="120px";

star.style.height="2px";

star.style.background="linear-gradient(to right,#fff,transparent)";

star.style.top=Math.random()*250+"px";

star.style.left="-150px";

star.style.transform="rotate(-20deg)";

star.style.pointerEvents="none";

document.body.appendChild(star);

star.animate([

{transform:"translateX(0) rotate(-20deg)"},

{transform:`translateX(${window.innerWidth+300}px) rotate(-20deg)`}

],{

duration:1800,

easing:"linear"

});

setTimeout(()=>{

star.remove();

},1800);

}

setInterval(shootingStar,6000);


/*=========================================
        ENVELOPE OPEN
=========================================*/

const envelope=document.getElementById("envelope");

if(envelope){

envelope.addEventListener("click",()=>{

envelope.classList.toggle("open");

});

}


/*=========================================
        SURPRISE BUTTON
=========================================*/

const surpriseBtn=document.getElementById("surpriseBtn");

if(surpriseBtn){

surpriseBtn.onclick=()=>{

window.scrollTo({

top:document.body.scrollHeight,

behavior:"smooth"

});

};

}


/*=========================================
        BACKGROUND MUSIC
=========================================*/

const bgMusic=document.getElementById("bgMusic");

document.body.addEventListener("click",()=>{

if(bgMusic){

bgMusic.play().catch(()=>{});

}

},{once:true});
/*=========================================
        CINEMATIC PHOTO VIEWER
=========================================*/

const viewer = document.getElementById("viewer");
const viewerImage = document.getElementById("viewerImage");
const guruPhoto = document.getElementById("guruPhoto");
const closeViewer = document.getElementById("closeViewer");

if(guruPhoto){

guruPhoto.onclick=()=>{

viewer.style.display="flex";

viewerImage.src=guruPhoto.src;

document.body.style.overflow="hidden";

viewer.animate([

{
opacity:0,
transform:"scale(.3)"
},

{
opacity:1,
transform:"scale(1)"
}

],{

duration:900,

fill:"forwards",

easing:"ease"

});

}

}

if(closeViewer){

closeViewer.onclick=()=>{

viewer.style.display="none";

document.body.style.overflow="auto";

}

}

viewer.onclick=(e)=>{

if(e.target===viewer){

viewer.style.display="none";

document.body.style.overflow="auto";

}

};



/*=========================================
        CINEMATIC CELEBRATION
=========================================*/

const celebrateBtn=document.getElementById("celebrateBtn");

if(celebrateBtn){

celebrateBtn.onclick=()=>{

for(let i=0;i<120;i++){

setTimeout(()=>{

createFlower();

createHeart();

},i*25);

}

fireworks();

};

}



/*=========================================
        FIREWORK ENGINE
=========================================*/

const canvas=document.getElementById("fireworks");

const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

window.addEventListener("resize",()=>{

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

});

function fireworks(){

for(let j=0;j<10;j++){

setTimeout(()=>{

explode(

Math.random()*canvas.width,

Math.random()*canvas.height/2

);

},j*300);

}

}



function explode(x,y){

const particles=[];

for(let i=0;i<120;i++){

particles.push({

x:x,

y:y,

vx:(Math.random()-0.5)*8,

vy:(Math.random()-0.5)*8,

life:100,

color:`hsl(${Math.random()*360},100%,60%)`

});

}



function animate(){

ctx.clearRect(0,0,canvas.width,canvas.height);

particles.forEach(p=>{

p.x+=p.vx;

p.y+=p.vy;

p.life--;

ctx.beginPath();

ctx.arc(p.x,p.y,2,0,Math.PI*2);

ctx.fillStyle=p.color;

ctx.fill();

});

if(particles[0].life>0){

requestAnimationFrame(animate);

}

}

animate();

}



/*=========================================
        GOLDEN CURSOR TRAIL
=========================================*/

document.addEventListener("mousemove",(e)=>{

const star=document.createElement("div");

star.style.position="fixed";

star.style.left=e.clientX+"px";

star.style.top=e.clientY+"px";

star.style.width="8px";

star.style.height="8px";

star.style.borderRadius="50%";

star.style.background="gold";

star.style.boxShadow="0 0 20px gold";

star.style.pointerEvents="none";

star.style.zIndex="9999";

document.body.appendChild(star);

star.animate([

{

opacity:1,

transform:"scale(1)"

},

{

opacity:0,

transform:"scale(0)"

}

],{

duration:700

});

setTimeout(()=>{

star.remove();

},700);

});



/*=========================================
        HERO TITLE ANIMATION
=========================================*/

const heroTitle=document.querySelector(".hero-left h1");

heroTitle.animate([

{

opacity:0,

transform:"translateY(100px)"

},

{

opacity:1,

transform:"translateY(0)"

}

],{

duration:1800,

fill:"forwards"

});



/*=========================================
        AUTO FIREWORKS
=========================================*/

setInterval(()=>{

fireworks();

},20000);



/*=========================================
        END MESSAGE
=========================================*/

setTimeout(()=>{

console.log("🌸 Happy Guru Purnima 🌸");

},4000);