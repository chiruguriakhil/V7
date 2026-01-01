
let qIndex=0;

const questions=[
{
 q:`“Therefore a man shall leave his father and his mother and hold fast to his wife, and they shall become one flesh.”<br><br>
 According to the Bible, I can leave everyone for you.<br>
 Could you leave your family for me according to the Bible?<br>
 (leave ante permanent ga vadhileyatam kaadhule...)`,
 o:["Yes","No","I don't know","My mind is not working"],
 a:0
},
{
 q:`I have Rights In your Body I can see whenever I want ??`,
 o:["Yes u have rights","No U don't have","Who the hell are you man","Chempa paguludhi"],
 a:0
},
{
 q:`I created this application for you only for u get so pressure and mad while creating this . After I share this application could you please help me reduce my mental pressure?`,
 o:["No","YES","Your My Husband i will do whenever you want","Go away"],
 a:2
}
];

function renderQuestion(){
 document.getElementById('questionBox').innerHTML=questions[qIndex].q;
 const opt=document.getElementById('options');
 opt.innerHTML='';
 questions[qIndex].o.forEach((t,i)=>{
  const b=document.createElement('button');
  b.className='glow-btn';
  b.innerText=t;
  b.onclick=()=>check(i);
  opt.appendChild(b);
 });
}

function check(i){
 if(i===questions[qIndex].a){
  qIndex++;
  if(qIndex<questions.length){
   renderQuestion();
  } else {
   document.getElementById('entry').style.display='none';
   document.getElementById('app').style.display='block';
   goToPage(1);
  }
 } else {
  alert("❌ You can't enter. You don't have that right. Go away.");
 }
}

renderQuestion();

let currentQuote=0;
const quotes=[
`Love is patient and kind.<br>Marriage is built on trust.<br>God stands at the center.<br>Faith strengthens our bond.<br>Prayer guides our hearts.<br>Commitment defines us.<br>Forever is our promise.`
];

function goToPage(n){
 document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
 document.getElementById('page'+n).classList.add('active');
}

function nextQuote(){
 if(currentQuote<quotes.length){
  document.getElementById('quoteBox').innerHTML=quotes[currentQuote++];
 } else {
  goToPage(3);
 }
}

function showLock(){
 document.getElementById('lockPopup').style.display='flex';
}
function unlock(){
 if(document.getElementById('lockPass').value==='7'){
  document.getElementById('lockPopup').style.display='none';
 }
}

function saveBride(){
 const name=document.getElementById('brideName').value||'My Love';
 document.getElementById('certificateText').innerHTML='— Akhil & '+name;
 goToPage(5);
}

function emojiRain(e){
 for(let i=0;i<25;i++){
  let s=document.createElement('span');
  s.innerText=e;
  s.style.position='fixed';
  s.style.left=Math.random()*100+'%';
  s.style.top='0';
  document.body.appendChild(s);
  s.animate([{top:'0px'},{top:'100vh'}],{duration:2000});
  setTimeout(()=>s.remove(),2000);
 }
}

for(let i=0;i<20;i++){
 let f=document.createElement('span');
 f.innerText='🌸';
 f.style.left=Math.random()*100+'%';
 f.style.animationDuration=10+Math.random()*10+'s';
 document.querySelector('.flowers').appendChild(f);
}
