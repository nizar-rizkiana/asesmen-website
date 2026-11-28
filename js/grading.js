/* Penilaian otomatis + halaman hasil & pembahasan */
const Q=id=>QUESTION_BANK.find(q=>q.id===id);
const Grade={
 norm:s=>String(s==null?'':s).trim().toLowerCase().replace(/\s+/g,' '),
 answered(q,a){
  if(q.type==='matching')return !!a&&Object.values(a).some(v=>v!==''&&v!=null);
  return a!=null&&String(a).trim()!=='';
 },
 grade(q,a){
  let s=0,d={};
  if(q.type==='multiple_choice')s=a===q.correctAnswer?q.weight:0;
  else if(q.type==='short_answer')s=q.answers.some(x=>Grade.norm(x)===Grade.norm(a))?q.weight:0;
  else if(q.type==='matching'){
   let c=0;q.pairs.forEach((p,i)=>{if(a&&String(a[i])===String(i))c++});
   d.pairsCorrect=c;s=q.weight*c/q.pairs.length;
  }else{
   d.met=[];d.unmet=[];
   q.criteria.forEach(c=>{
    let ok=false;
    try{ok=!!a&&c.patterns.every(p=>new RegExp(p,'i').test(a))}catch(e){}
    (ok?d.met:d.unmet).push(c);if(ok)s+=c.weight;
   });
  }
  s=Math.round(s*100)/100;
  return Object.assign({score:s,max:q.weight,full:s>=q.weight-1e-9},d);
 },
 cat(n){return n>=90?{label:'Sangat Baik',cls:'success'}:n>=80?{label:'Baik',cls:'primary'}:n>=70?{label:'Cukup',cls:'warning'}:{label:'Perlu Peningkatan',cls:'danger'}},
 summarize(S){
  let score=0,max=0,correct=0,wrong=0,blank=0;
  S.order.forEach(id=>{
   const q=Q(id),a=S.answers[id],g=Grade.grade(q,a);
   score+=g.score;max+=g.max;
   if(!Grade.answered(q,a))blank++;else if(g.full)correct++;else wrong++;
  });
  return {id:S.id,student:S.student,startAt:S.startAt,endAt:S.finishedAt,
   durationSec:Math.round((S.finishedAt-S.startAt)/1000),score:Math.round(score*100)/100,max,
   final:Math.round(score/max*100),correct,wrong,blank,violations:S.violations,auto:!!S.auto,
   order:S.order,optOrder:S.optOrder,matchOrder:S.matchOrder,answers:S.answers};
 }
};

function showResult(r){
 const c=Grade.cat(r.final),st=r.student;
 $('#v-result').innerHTML=`<div class="row justify-content-center"><div class="col-lg-8"><div class="card card-main p-4 p-md-5">
 <div class="text-center"><h3 class="fw-bold text-primary">Hasil Asesmen</h3>
 <div class="score-circle" style="--p:${r.final}"><div><b>${r.final}</b><small class="text-secondary">dari 100</small></div></div>
 <span class="badge text-bg-${c.cls} fs-6">${c.label}</span></div>
 <div class="row g-3 mt-3">
  <div class="col-md-6"><table class="table table-sm"><tbody>
   <tr><th>Nama</th><td>${esc(st.name)}</td></tr><tr><th>Kelas</th><td>${esc(st.cls)}</td></tr>
   <tr><th>No. absen</th><td>${esc(st.absen)}</td></tr><tr><th>Tanggal</th><td>${fmtDate(r.startAt)}</td></tr>
   <tr><th>Durasi</th><td>${fmtDur(r.durationSec)}</td></tr></tbody></table></div>
  <div class="col-md-6"><table class="table table-sm"><tbody>
   <tr><th>Jawaban benar</th><td>${r.correct}</td></tr><tr><th>Salah/sebagian</th><td>${r.wrong}</td></tr>
   <tr><th>Belum dijawab</th><td>${r.blank}</td></tr><tr><th>Pelanggaran</th><td>${r.violations.length}</td></tr>
   <tr><th>Status</th><td>${r.auto?'Dikumpulkan otomatis (waktu habis)':'Dikumpulkan siswa'}</td></tr></tbody></table></div>
 </div>
 ${r.violations.length?`<div class="small text-secondary mb-3">Waktu pelanggaran: ${r.violations.map(v=>fmtDate(v.time)).join('; ')}</div>`:''}
 <div class="d-flex flex-wrap gap-2 no-print">
  <button id="rRev" class="btn btn-primary"><i class="bi bi-journal-check"></i> LIHAT PEMBAHASAN</button>
  <button id="rPrint" class="btn btn-outline-primary"><i class="bi bi-printer"></i> CETAK HASIL</button>
  <button id="rExp" class="btn btn-outline-primary"><i class="bi bi-download"></i> Export JSON</button>
  <button id="rHome" class="btn btn-outline-secondary ms-md-auto">KEMBALI KE HALAMAN AWAL</button></div>
 </div></div></div>`;
 $('#rRev').onclick=()=>showReview(r,'v-result');
 $('#rPrint').onclick=()=>window.print();
 $('#rExp').onclick=()=>download(`hasil-${st.name.replace(/\W+/g,'_')}.json`,r);
 $('#rHome').onclick=()=>{store.del('ak_session');S=null;const f=$('#idForm');f.reset();f.classList.remove('was-validated');show('v-home')};
 show('v-result');
}

function showReview(r,back){
 const items=r.order.map((id,n)=>{
  const q=Q(id),a=r.answers[id],g=Grade.grade(q,a),ans=Grade.answered(q,a);
  const st=!ans?['secondary','Belum dijawab']:g.full?['success','Benar']:g.score>0?['warning','Sebagian benar']:['danger','Salah'];
  let b='';
  if(q.type==='multiple_choice'){
   const f=x=>{const o=q.options.find(o=>o.id===x);return o?esc(o.text):'<i>(kosong)</i>'};
   b=`<div>Jawaban siswa: <b>${f(a)}</b></div><div>Kunci jawaban: <b>${f(q.correctAnswer)}</b></div>`;
  }else if(q.type==='short_answer'){
   b=`<div>Jawaban siswa: <b>${a?esc(a):'<i>(kosong)</i>'}</b></div><div>Kunci jawaban: <b>${q.answers.map(esc).join(' / ')}</b></div>`;
  }else if(q.type==='matching'){
   b='<ul class="list-unstyled mb-0">'+q.pairs.map((p,i)=>{
    const v=a&&a[i]!==undefined&&a[i]!==''?q.pairs[a[i]].right:null,ok=v===p.right;
    return `<li><i class="bi ${ok?'bi-check-circle-fill text-success':'bi-x-circle-fill text-danger'}"></i> <code>${esc(p.left)}</code> → ${v?esc(v):'<i>(kosong)</i>'}${ok?'':` <span class="text-success">(benar: ${esc(p.right)})</span>`}</li>`}).join('')+'</ul>';
  }else{
   b=`<div class="small text-secondary mb-1">${esc(q.instruction)}</div><div class="fw-semibold">Kode siswa:</div>
   ${ans?`<pre class="code">${esc(a)}</pre><iframe class="preview sm mb-2" sandbox="" srcdoc="${esc(a)}"></iframe>`:'<p><i>(kosong)</i></p>'}
   <div class="row"><div class="col-md-6"><b class="text-success">Kriteria terpenuhi</b><ul>${(g.met||[]).map(c=>`<li>${esc(c.label)} (+${c.weight})</li>`).join('')||'<li>-</li>'}</ul></div>
   <div class="col-md-6"><b class="text-danger">Belum terpenuhi</b><ul>${(g.unmet||[]).map(c=>`<li>${esc(c.label)} (${c.weight})</li>`).join('')||'<li>-</li>'}</ul></div></div>
   <details><summary>Contoh solusi</summary><pre class="code">${esc(q.solution)}</pre></details>`;
  }
  return `<div class="card card-main p-3 p-md-4 mb-3"><div class="d-flex justify-content-between flex-wrap gap-1"><b>Soal ${n+1} <small class="text-muted">(ID ${q.id})</small></b><span class="badge text-bg-${st[0]}">${st[1]} · ${g.score}/${g.max}</span></div>
  <p class="q-text mt-2">${esc(q.question)}</p>${b}<div class="alert alert-info mb-0 mt-2"><i class="bi bi-lightbulb"></i> ${esc(q.explanation)}</div></div>`;
 }).join('');
 $('#v-review').innerHTML=`<div class="d-flex justify-content-between align-items-center mb-3 no-print"><h4 class="mb-0">Pembahasan: ${esc(r.student.name)} (${r.final})</h4><button id="rvBack" class="btn btn-outline-primary">Kembali</button></div>${items}`;
 $('#rvBack').onclick=()=>show(back);
 show('v-review');
}
