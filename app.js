const quiz = [
 {q:"Apa fungsi utama sistem gerak pada hewan?",a:["Mengedarkan darah","Membantu tubuh bergerak dan beraktivitas","Mencerna makanan","Menghasilkan hormon"],c:1,why:"Sistem gerak membantu hewan berpindah tempat dan melakukan berbagai aktivitas."},
 {q:"Jenis rangka yang berada di bagian luar tubuh disebut ...",a:["Endoskeleton","Hidrostatik","Eksoskeleton","Tulang belakang"],c:2,why:"Eksoskeleton merupakan rangka atau penutup keras di bagian luar tubuh, misalnya pada serangga."},
 {q:"Otot yang menyusun dinding usus adalah ...",a:["Otot polos","Otot lurik","Otot jantung","Tendon"],c:0,why:"Otot polos bekerja tidak sadar dan terdapat pada dinding berbagai organ dalam."},
 {q:"Bagian tubuh ikan yang terutama menghasilkan dorongan saat berenang adalah ...",a:["Sirip dada","Sirip ekor","Insang","Sisik"],c:1,why:"Gerakan ekor membantu mendorong tubuh ikan ke depan."},
 {q:"Saat siku ditekuk, pasangan otot yang berkontraksi adalah ...",a:["Trisep","Bisep","Keduanya selalu relaksasi","Tidak ada otot yang bekerja"],c:1,why:"Saat siku ditekuk, bisep berkontraksi sedangkan trisep relaksasi."}
];
let current=0,score=0,answered=false;
const qEl=document.getElementById('question'), answersEl=document.getElementById('answers');
const countEl=document.getElementById('question-count'),scoreEl=document.getElementById('score');
const feedbackEl=document.getElementById('feedback'),nextBtn=document.getElementById('next');
function render(){
 const item=quiz[current];answered=false;
 countEl.textContent=`Pertanyaan ${current+1} dari ${quiz.length}`;
 scoreEl.textContent=`Skor: ${score}`;
 document.getElementById('progress-bar').style.width=`${(current/quiz.length)*100}%`;
 qEl.textContent=item.q;feedbackEl.textContent='';answersEl.innerHTML='';
 item.a.forEach((answer,i)=>{const b=document.createElement('button');b.className='answer';b.textContent=String.fromCharCode(65+i)+'. '+answer;b.onclick=()=>choose(i);answersEl.appendChild(b)});
 nextBtn.disabled=true;nextBtn.textContent=current===quiz.length-1?'Lihat Hasil':'Berikutnya →';
}
function choose(index){
 if(answered)return;answered=true;const item=quiz[current];const buttons=[...answersEl.children];
 buttons.forEach((b,i)=>{b.disabled=true;if(i===item.c)b.classList.add('correct');else if(i===index)b.classList.add('wrong')});
 if(index===item.c){score++;feedbackEl.textContent='Benar! '+item.why;feedbackEl.style.color='#3c7135'}else{feedbackEl.textContent='Belum tepat. '+item.why;feedbackEl.style.color='#a24e3d'}
 scoreEl.textContent=`Skor: ${score}`;nextBtn.disabled=false;
}
nextBtn.onclick=()=>{if(current<quiz.length-1){current++;render()}else{document.getElementById('progress-bar').style.width='100%';qEl.textContent=`Kuis selesai! Skor kamu ${score} dari ${quiz.length}.`;answersEl.innerHTML='';feedbackEl.textContent=score>=4?'Hebat! Pemahamanmu sudah bagus.':'Terus belajar dan coba lagi, ya!';nextBtn.textContent='Ulangi kuis';nextBtn.disabled=false;nextBtn.onclick=()=>{current=0;score=0;nextBtn.onclick=advance;render()}}};
function advance(){if(current<quiz.length-1){current++;render()}else{qEl.textContent=`Kuis selesai! Skor kamu ${score} dari ${quiz.length}.`;answersEl.innerHTML='';feedbackEl.textContent=score>=4?'Hebat! Pemahamanmu sudah bagus.':'Terus belajar dan coba lagi, ya!';nextBtn.textContent='Ulangi kuis';nextBtn.onclick=()=>{current=0;score=0;nextBtn.onclick=advance;render()}}}
nextBtn.onclick=advance;
const navLinks=[...document.querySelectorAll('.nav-link')];
navLinks.forEach(link=>link.addEventListener('click',()=>{navLinks.forEach(n=>n.classList.remove('active'));link.classList.add('active')}));
render();
