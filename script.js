// script.js - interactive quiz logic
const questions = [
  {
    id:1,
    q: "Fungsi manajemen yang berkaitan dengan proses menetapkan tujuan organisasi dan menentukan langkah-langkah untuk mencapainya disebut...",
    choices: ["Organizing","Leading","Planning","Controlling"],
    answer: 2,
    explain: "Menetapkan tujuan dan langkah-langkah merupakan fungsi perencanaan (planning)."
  },
  {
    id:2,
    q: "Manakah yang termasuk fungsi 'organizing' dalam manajemen?",
    choices: ["Menyusun struktur organisasi","Menetapkan tujuan","Memotivasi karyawan","Mengawasi kinerja"],
    answer: 0,
    explain: "Organizing berkaitan dengan penataan struktur, pembagian tugas, dan sumber daya."
  },
  {
    id:3,
    q: "Fungsi manajemen yang fokus pada mengarahkan dan mempengaruhi karyawan agar mencapai tujuan disebut...",
    choices: ["Planning","Organizing","Leading","Controlling"],
    answer: 2,
    explain: "Leading berkaitan dengan kepemimpinan dan komunikasi untuk mempengaruhi anggota."
  },
  {
    id:4,
    q: "Proses membandingkan hasil aktual dengan standar dan melakukan koreksi disebut...",
    choices: ["Planning","Controlling","Organizing","Leading"],
    answer: 1,
    explain: "Controlling meliputi pengukuran, perbandingan, dan tindakan korektif."
  },
  {
    id:5,
    q: "Sistem informasi manajemen membantu manajer terutama pada aspek...",
    choices: ["Pengambilan keputusan","Motivasi karyawan","Rekrutmen","Pengembangan produk"],
    answer: 0,
    explain: "SIM menyediakan data yang mendukung keputusan manajerial."
  },
  {
    id:6,
    q: "Waktu pengerjaan UAS biasanya dibatasi; fitur manakah yang membantu latihan dengan simulasi waktu?",
    choices: ["Timer","Randomize Soal","Pembahasan Otomatis","Mode Presentasi"],
    answer: 0,
    explain: "Timer mensimulasikan kondisi ujian berwaktu."
  },
  {
    id:7,
    q: "Teknik delegasi yang baik membuat tugas menjadi lebih efektif karena...",
    choices: ["Mengurangi beban manajer","Meningkatkan konflik","Membuat struktur tidak jelas","Menurunkan produktivitas"],
    answer: 0,
    explain: "Delegasi menyalurkan wewenang sehingga manajer fokus pada fungsi strategis."
  },
  {
    id:8,
    q: "Pengendalian internal pada organisasi bertujuan untuk...",
    choices: ["Mencegah penyimpangan","Mengganti tujuan organisasi","Meningkatkan konflik","Menghapus sumber daya"],
    answer: 0,
    explain: "Pengendalian internal menjaga aset dan memastikan kepatuhan terhadap kebijakan."
  }
];

// App state
let state = {
  current: 0,
  selected: {},
  timerSec: 20*60, // default 20 minutes
  timerId: null,
  started: false
};

const refs = {
  startBtn: document.getElementById('startBtn'),
  resetBtn: document.getElementById('resetBtn'),
  nextBtn: document.getElementById('nextBtn'),
  prevBtn: document.getElementById('prevBtn'),
  submitBtn: document.getElementById('submitBtn'),
  retryBtn: document.getElementById('retryBtn'),
  questionCard: document.getElementById('questionCard'),
  resultCard: document.getElementById('resultCard'),
  questionText: document.getElementById('questionText'),
  choices: document.getElementById('choices'),
  qIndex: document.getElementById('qIndex'),
  qTotal: document.getElementById('qTotal'),
  feedback: document.getElementById('feedback'),
  timer: document.getElementById('timer'),
  scoreText: document.getElementById('scoreText'),
  reviewList: document.getElementById('reviewList'),
  downloadCSV: document.getElementById('downloadCSV')
};

function formatTime(s){
  const m = Math.floor(s/60).toString().padStart(2,'0');
  const sec = (s%60).toString().padStart(2,'0');
  return `${m}:${sec}`;
}

function startTimer(){
  refs.timer.textContent = formatTime(state.timerSec);
  state.timerId = setInterval(()=>{
    state.timerSec--;
    refs.timer.textContent = formatTime(state.timerSec);
    if(state.timerSec<=0){
      clearInterval(state.timerId);
      alert('Waktu habis! Quiz akan dinilai otomatis.');
      gradeQuiz();
    }
  },1000);
}

function stopTimer(){
  if(state.timerId) clearInterval(state.timerId);
}

function renderQuestion(){
  const q = questions[state.current];
  refs.qIndex.textContent = state.current + 1;
  refs.qTotal.textContent = questions.length;
  refs.questionText.textContent = q.q;
  refs.choices.innerHTML = '';
  refs.feedback.textContent = '';

  q.choices.forEach((c,i)=>{
    const div = document.createElement('div');
    div.className = 'choice';
    div.tabIndex = 0;
    div.dataset.index = i;
    div.innerHTML = `<strong>${String.fromCharCode(65+i)}.</strong> ${c}`;
    if(state.selected[q.id]===i) div.classList.add('selected');
    div.addEventListener('click', ()=> selectChoice(q.id, i));
    div.addEventListener('keyup', (e)=> { if(e.key==='Enter') selectChoice(q.id,i); });
    refs.choices.appendChild(div);
  });

  // Buttons visibility
  refs.prevBtn.style.display = state.current===0 ? 'none' : 'inline-block';
  refs.nextBtn.style.display = state.current===questions.length-1 ? 'none' : 'inline-block';
}

function selectChoice(qId, choiceIndex){
  state.selected[qId] = choiceIndex;
  renderQuestion();
  // instant feedback
  const q = questions.find(x=>x.id===qId);
  const isCorrect = q.answer === choiceIndex;
  refs.feedback.innerHTML = isCorrect ? `<span class="correct">Benar — ${q.explain}</span>` : `<span class="wrong">Salah — ${q.explain}</span>`;
}

refs.startBtn.addEventListener('click', ()=>{
  state.started = true;
  state.current = 0;
  state.selected = {};
  state.timerSec = 20*60; // reset 20 minutes
  refs.questionCard.classList.remove('hidden');
  refs.resultCard.classList.add('hidden');
  renderQuestion();
  stopTimer();
  startTimer();
});

refs.nextBtn.addEventListener('click', ()=>{
  if(state.current < questions.length-1) state.current++;
  renderQuestion();
});
refs.prevBtn.addEventListener('click', ()=>{
  if(state.current > 0) state.current--;
  renderQuestion();
});
refs.resetBtn.addEventListener('click', ()=>{
  if(confirm('Reset quiz? Semua jawaban akan hilang.')) {
    state.selected = {};
    state.current = 0;
    renderQuestion();
  }
});
refs.submitBtn.addEventListener('click', ()=>{
  if(!confirm('Kamu yakin ingin selesai dan menilai quiz?')) return;
  gradeQuiz();
});

refs.retryBtn.addEventListener('click', ()=>{
  refs.questionCard.classList.remove('hidden');
  refs.resultCard.classList.add('hidden');
  state.selected = {};
  state.current = 0;
  stopTimer();
  state.timerSec = 20*60;
  startTimer();
  renderQuestion();
});

function gradeQuiz(){
  stopTimer();
  const total = questions.length;
  let correct = 0;
  const review = [];
  questions.forEach(q=>{
    const sel = state.selected[q.id];
    const isCorrect = sel === q.answer;
    if(isCorrect) correct++;
    review.push({
      question: q.q,
      selected: typeof sel === 'number' ? q.choices[sel] : '(Belum dijawab)',
      correct: q.choices[q.answer],
      ok: isCorrect ? 'Benar' : 'Salah',
      explain: q.explain
    });
  });

  // show results
  refs.questionCard.classList.add('hidden');
  refs.resultCard.classList.remove('hidden');
  refs.scoreText.textContent = `Skor: ${correct} / ${total} (${Math.round((correct/total)*100)}%)`;
  refs.reviewList.innerHTML = '';
  review.forEach((r,idx)=>{
    const div = document.createElement('div');
    div.className = 'review-item';
    div.innerHTML = `<strong>Soal ${idx+1}.</strong> ${r.question}
      <div>Jawabanmu: <em>${r.selected}</em> — <strong>${r.ok}</strong></div>
      <div>Jawaban benar: <em>${r.correct}</em></div>
      <div>Penjelasan: ${r.explain}</div>`;
    refs.reviewList.appendChild(div);
  });

  // prepare CSV for download
  const csvRows = [['No','Soal','Jawabanmu','JawabanBenar','Status','Penjelasan']];
  review.forEach((r,i)=>{
    const row = [i+1, `"${r.question.replace(/"/g,'""')}"`, `"${r.selected.replace(/"/g,'""')}"`, `"${r.correct.replace(/"/g,'""')}"`, r.ok, `"${r.explain.replace(/"/g,'""')}"`];
    csvRows.push(row.join(','));
  });
  const csvContent = csvRows.join('\n');
  const blob = new Blob([csvContent], {type: 'text/csv'});
  const url = URL.createObjectURL(blob);
  refs.downloadCSV.href = url;
}

window.addEventListener('load', ()=>{
  refs.qTotal.textContent = questions.length;
});
