/* Konfigurasi, helper, anti-cheat, panel guru, inisialisasi */
const CFG={DURATION:60,CLOSE_CODE:'TUTUP21',TEACHER_PIN:'GURU21'};
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={
 get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},
 set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){alert('Gagal menyimpan ke Local Storage.')}},
 del(k){try{localStorage.removeItem(k)}catch(e){}}
};
let authoredQuestions=store.get('ak_question_drafts',[]);
if(!Array.isArray(authoredQuestions))authoredQuestions=[];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pad=n=>String(n).padStart(2,'0');
const fmtDur=s=>`${Math.floor(s/60)} mnt ${pad(s%60)} dtk`;
const fmtDate=t=>new Date(t).toLocaleString('id-ID');
function show(id){document.querySelectorAll('.view').forEach(v=>v.classList.add('d-none'));$('#'+id).classList.remove('d-none');window.scrollTo(0,0)}
function download(name,obj){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(obj,null,2)],{type:'application/json'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}

/* ---- Anti-cheat dasar (Visibility API + blur). Bukan sistem anti-manipulasi. ---- */
const Anti={enabled:false,on:false,open:false,allow:false,modal:null,
 init(){
  const el=$('#warnModal');this.modal=bootstrap.Modal.getOrCreateInstance(el);
  el.addEventListener('hide.bs.modal',e=>{if(!this.allow)e.preventDefault()});
  el.addEventListener('shown.bs.modal',()=>$('#warnCode').focus());
  document.addEventListener('visibilitychange',()=>{if(document.hidden)this.trigger()});
  window.addEventListener('blur',()=>setTimeout(()=>{if(!document.hasFocus())this.trigger()},100)); // klik iframe preview tetap dianggap fokus
  $('#warnForm').addEventListener('submit',e=>{
   e.preventDefault();
   if($('#warnCode').value.trim().toUpperCase()===CFG.CLOSE_CODE){S.pendingWarning=false;save();this.closeNow()}
   else{$('#warnErr').classList.remove('d-none');$('#warnCode').select()}
  });
 },
 trigger(){
  if(!this.enabled||!this.on||this.open||!S)return;
  this.open=true;S.violations.push({time:new Date().toISOString()});S.pendingWarning=true;save();this.show();
 },
 show(){$('#warnCount').textContent=S.violations.length;$('#warnCode').value='';$('#warnErr').classList.add('d-none');this.allow=false;this.modal.show()},
 closeNow(){this.allow=true;this.open=false;this.modal.hide()}
};

/* ---- Halaman awal ---- */
let pending=null;
$('#idForm').addEventListener('submit',e=>{
 e.preventDefault();const f=e.target;f.classList.add('was-validated');
 if(!f.checkValidity())return;
 pending={name:$('#inName').value.trim().replace(/\s+/g,' '),cls:$('#inCls').value.trim(),absen:$('#inAbsen').value};
 $('#cfInfo').innerHTML=`<tr><th>Nama</th><td>${esc(pending.name)}</td></tr><tr><th>Kelas</th><td>${esc(pending.cls)}</td></tr><tr><th>No. absen</th><td>${esc(pending.absen)}</td></tr>`;
 show('v-confirm');
});
$('#cfBack').onclick=()=>show('v-home');
$('#cfStart').onclick=()=>{S=newSession(pending);save();startExam()};
$('#bPrevQ').onclick=()=>go(S.current-1);
$('#bNextQ').onclick=()=>go(S.current+1);
$('#navGrid').onclick=e=>{const b=e.target.closest('.nb');if(b)go(+b.dataset.i)};
$('#bFinish').onclick=openFinish;
$('#finOk').onclick=()=>finish(false);

/* ---- Panel guru (PIN hanya pembatas sederhana, bukan autentikasi aman) ---- */
function isImportableResult(r){
 if(!r||typeof r!=='object'||Array.isArray(r)||
  !r.student||typeof r.student.name!=='string'||typeof r.student.cls!=='string'||typeof r.student.absen!=='string'||
  !Number.isFinite(r.final)||r.final<0||r.final>100||!Number.isFinite(r.durationSec)||r.durationSec<0||
  !Number.isFinite(r.startAt)||!Array.isArray(r.violations)||!r.violations.every(v=>v&&typeof v.time==='string'&&!Number.isNaN(Date.parse(v.time)))||
  !Array.isArray(r.order)||r.order.length!==QUESTION_BANK.length||
  !r.answers||typeof r.answers!=='object'||Array.isArray(r.answers))return false;
 const ids=new Set(QUESTION_BANK.map(q=>q.id));
 if(new Set(r.order).size!==r.order.length||!r.order.every(id=>ids.has(id)))return false;
 return r.order.every(id=>{
  if(!Object.prototype.hasOwnProperty.call(r.answers,id))return true;
  const q=Q(id),a=r.answers[id];
  if(q.type==='multiple_choice')return typeof a==='string'&&q.options.some(o=>o.id===a);
  if(q.type==='short_answer'||q.type==='coding')return typeof a==='string';
  return a&&typeof a==='object'&&!Array.isArray(a)&&Object.entries(a).every(([i,v])=>
   /^\d+$/.test(i)&&Number(i)<q.pairs.length&&typeof v==='string'&&(v===''||(/^\d+$/.test(v)&&Number(v)<q.pairs.length)));
 });
}
function questionPairRow(){
 return `<div class="qb-pair-row row g-2 align-items-center">
  <div class="col"><input class="form-control qb-pair-left" placeholder="Pernyataan" aria-label="Pernyataan pasangan" required></div>
  <div class="col"><input class="form-control qb-pair-right" placeholder="Pasangan yang benar" aria-label="Jawaban pasangan" required></div>
  <div class="col-auto"><button type="button" class="btn btn-outline-danger" data-qb-action="remove-pair" aria-label="Hapus pasangan"><i class="bi bi-x-lg"></i></button></div>
 </div>`;
}
function questionCriterionRow(){
 return `<div class="qb-criterion-row row g-2 align-items-center">
  <div class="col-md-3"><input class="form-control qb-criterion-label" placeholder="Nama kriteria" aria-label="Nama kriteria" required></div>
  <div class="col-md-6"><input class="form-control qb-criterion-pattern" placeholder="Pola regex, contoh: &lt;h1[\\s&gt;]" aria-label="Pola untuk mendeteksi kriteria" required></div>
  <div class="col-md-2"><input class="form-control qb-criterion-weight" type="number" min="0.1" step="0.1" value="1" aria-label="Skor kriteria" required></div>
  <div class="col-md-1"><button type="button" class="btn btn-outline-danger" data-qb-action="remove-criterion" aria-label="Hapus kriteria"><i class="bi bi-x-lg"></i></button></div>
 </div>`;
}
function questionTypeFields(type){
 if(type==='multiple_choice')return `<div class="row g-2"><div class="col-12"><b>Pilihan jawaban</b><div class="small text-secondary">Pilih satu jawaban benar.</div></div>
  ${['A','B','C','D'].map((id,i)=>`<div class="col-md-6"><div class="input-group">
   <span class="input-group-text"><input type="radio" name="qbCorrect" value="${id}" aria-label="Jawaban ${id} benar" ${i===0?'checked':''}></span>
   <span class="input-group-text">${id}</span><input class="form-control qb-option" aria-label="Pilihan ${id}" required></div></div>`).join('')}</div>`;
 if(type==='short_answer')return `<label class="form-label fw-semibold" for="qbAnswers">Jawaban benar</label>
  <textarea id="qbAnswers" class="form-control" rows="3" placeholder="Satu jawaban benar per baris" required></textarea>
  <div class="form-text">Setiap baris diterima sebagai jawaban benar.</div>`;
 if(type==='matching')return `<div class="d-flex justify-content-between align-items-center mb-2"><div><b>Pasangan jawaban benar</b><div class="small text-secondary">Setiap baris membentuk satu pasangan.</div></div>
  <button type="button" class="btn btn-outline-primary btn-sm" data-qb-action="add-pair"><i class="bi bi-plus"></i> Tambah pasangan</button></div>
  <div id="qbPairs" class="d-grid gap-2">${questionPairRow()}${questionPairRow()}</div>`;
 return `<div class="row g-3">
  <div class="col-md-6"><label class="form-label fw-semibold" for="qbInstruction">Instruksi pengerjaan</label><textarea id="qbInstruction" class="form-control" rows="2" required></textarea></div>
  <div class="col-md-6"><label class="form-label fw-semibold" for="qbSolution">Contoh jawaban / solusi</label><textarea id="qbSolution" class="form-control" rows="2"></textarea></div>
  <div class="col-12"><div class="d-flex justify-content-between align-items-center mb-2"><div><b>Kriteria penilaian</b><div class="small text-secondary">Gunakan regex untuk mendeteksi pola pada kode. Total skor kriteria harus sama dengan skor maksimal soal.</div></div>
   <button type="button" class="btn btn-outline-primary btn-sm" data-qb-action="add-criterion"><i class="bi bi-plus"></i> Tambah kriteria</button></div>
   <div id="qbCriteria" class="d-grid gap-2">${questionCriterionRow()}${questionCriterionRow()}</div></div>
 </div>`;
}
function setQuestionBuilderStatus(message,isError){
 const status=$('#qbStatus');
 status.className=`alert alert-${isError?'danger':'success'} py-2 mt-3`;
 status.textContent=message;
}
function buildAuthoredQuestion(){
 const type=$('#qbType').value,weight=Number($('#qbWeight').value);
 const question=$('#qbQuestion').value.trim();
 if(!question)throw new Error('Isi teks pertanyaan terlebih dahulu.');
 if(!Number.isFinite(weight)||weight<=0)throw new Error('Skor maksimal harus lebih dari 0.');
 const id=Math.max(0,...QUESTION_BANK.map(q=>Number(q.id)||0),...authoredQuestions.map(q=>Number(q.id)||0))+1;
 const q={id,type,level:$('#qbLevel').value,question,weight,explanation:$('#qbExplanation').value.trim()};
 if(type==='multiple_choice'){
  q.options=Array.from(document.querySelectorAll('#qbTypeFields .qb-option'),(input,i)=>({id:'ABCD'[i],text:input.value.trim()}));
  if(q.options.some(o=>!o.text))throw new Error('Lengkapi semua pilihan jawaban.');
  q.correctAnswer=$('#qbTypeFields input[name="qbCorrect"]:checked').value;
 }else if(type==='short_answer'){
  q.answers=$('#qbAnswers').value.split(/\r?\n/).map(answer=>answer.trim()).filter(Boolean);
  if(!q.answers.length)throw new Error('Masukkan setidaknya satu jawaban benar.');
 }else if(type==='matching'){
  q.pairs=Array.from(document.querySelectorAll('#qbPairs .qb-pair-row'),row=>({
   left:row.querySelector('.qb-pair-left').value.trim(),right:row.querySelector('.qb-pair-right').value.trim()
  }));
  if(q.pairs.length<2||q.pairs.some(pair=>!pair.left||!pair.right))throw new Error('Lengkapi minimal dua pasangan jawaban.');
 }else{
  q.instruction=$('#qbInstruction').value.trim();
  q.solution=$('#qbSolution').value;
  q.criteria=Array.from(document.querySelectorAll('#qbCriteria .qb-criterion-row'),row=>{
   const label=row.querySelector('.qb-criterion-label').value.trim();
   const pattern=row.querySelector('.qb-criterion-pattern').value;
   const criterionWeight=Number(row.querySelector('.qb-criterion-weight').value);
   if(!label||!pattern||!Number.isFinite(criterionWeight)||criterionWeight<=0)throw new Error('Lengkapi label, regex, dan skor setiap kriteria.');
   try{new RegExp(pattern,'i')}catch(error){throw new Error(`Regex tidak valid pada kriteria "${label}".`)}
   return {label,weight:criterionWeight,patterns:[pattern]};
  });
  const criteriaScore=q.criteria.reduce((total,criterion)=>total+criterion.weight,0);
  if(Math.abs(criteriaScore-weight)>0.001)throw new Error('Jumlah skor kriteria harus sama dengan skor maksimal soal.');
 }
 return q;
}
function bindQuestionBuilder(){
 const fields=$('#qbTypeFields');
 const renderFields=()=>{fields.innerHTML=questionTypeFields($('#qbType').value)};
 $('#qbType').onchange=renderFields;renderFields();
 fields.onclick=e=>{
  const button=e.target.closest('[data-qb-action]');
  if(!button)return;
  const action=button.dataset.qbAction;
  if(action==='add-pair')$('#qbPairs').insertAdjacentHTML('beforeend',questionPairRow());
  if(action==='remove-pair'&&$('#qbPairs .qb-pair-row').length>2)button.closest('.qb-pair-row').remove();
  if(action==='add-criterion')$('#qbCriteria').insertAdjacentHTML('beforeend',questionCriterionRow());
  if(action==='remove-criterion'&&$('#qbCriteria .qb-criterion-row').length>1)button.closest('.qb-criterion-row').remove();
 };
 $('#qbForm').onsubmit=e=>{
  e.preventDefault();
  if(!e.currentTarget.reportValidity())return;
  try{
   authoredQuestions.push(buildAuthoredQuestion());
   store.set('ak_question_drafts',authoredQuestions);
   renderTeacher();
   setQuestionBuilderStatus('Soal berhasil ditambahkan.');
  }catch(error){setQuestionBuilderStatus(error.message,true)}
 };
 $('#qbList').onclick=e=>{
  const button=e.target.closest('[data-qb-remove]');
  if(!button)return;
  const index=Number(button.dataset.qbRemove);
  if(!confirm('Hapus soal ini dari daftar soal yang dibuat?'))return;
  authoredQuestions.splice(index,1);
  store.set('ak_question_drafts',authoredQuestions);
  renderTeacher();
  setQuestionBuilderStatus('Soal dihapus dari daftar.');
 };
 $('#qbExport').onclick=()=>download('soal-asesmen.json',authoredQuestions);
 $('#tOut').onclick=()=>show('v-home');
}
$('#goTeacher').onclick=e=>{
 e.preventDefault();
 $('#v-teacher').innerHTML=`<div class="row justify-content-center"><div class="col-md-5"><div class="card card-main p-4"><h4>Panel Guru</h4>
 <form id="pinForm"><input id="pin" type="password" class="form-control mb-2" placeholder="PIN guru" autocomplete="off"><div id="pinErr" class="text-danger small d-none mb-2">PIN salah.</div>
 <div class="d-flex gap-2"><button type="button" id="pinBack" class="btn btn-outline-secondary">Kembali</button><button class="btn btn-primary flex-grow-1">Masuk</button></div></form></div></div></div>`;
 $('#pinBack').onclick=()=>show(S&&S.status==='ongoing'?'v-exam':'v-home');
 $('#pinForm').onsubmit=ev=>{ev.preventDefault();if($('#pin').value===CFG.TEACHER_PIN)renderTeacher();else $('#pinErr').classList.remove('d-none')};
 show('v-teacher');$('#pin').focus();
};
function renderTeacher(importMessage='',importError=false){
 const R=store.get('ak_results',[]);
 $('#v-teacher').innerHTML=`<div class="card card-main p-3 p-md-4 mb-4">
 <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3"><h4 class="mb-0">Pembuat Soal</h4>
 <div class="d-flex gap-2"><button id="qbExport" class="btn btn-primary btn-sm" ${authoredQuestions.length?'':'disabled'}><i class="bi bi-download"></i> Export Soal JSON</button>
 <button id="tOut" class="btn btn-outline-secondary btn-sm">Keluar</button></div></div>
 <p class="small text-secondary">Soal diekspor sebagai JSON dengan struktur yang digunakan bank soal asesmen. Soal yang dibuat tersimpan di browser ini sampai dihapus.</p>
 <form id="qbForm">
  <div class="row g-3">
   <div class="col-md-6"><label class="form-label" for="qbQuestion">Pertanyaan</label><textarea id="qbQuestion" class="form-control" rows="2" required></textarea></div>
   <div class="col-md-3"><label class="form-label" for="qbType">Jenis soal</label><select id="qbType" class="form-select">
    <option value="multiple_choice">Pilihan ganda</option><option value="short_answer">Isian singkat</option>
    <option value="matching">Menjodohkan</option><option value="coding">Coding</option></select></div>
   <div class="col-md-3"><label class="form-label" for="qbLevel">Tingkat</label><select id="qbLevel" class="form-select"><option value="basic">Dasar</option><option value="intermediate">Menengah</option></select></div>
   <div class="col-md-3"><label class="form-label" for="qbWeight">Skor maksimal</label><input id="qbWeight" type="number" class="form-control" min="0.1" step="0.1" value="2" required></div>
   <div class="col-md-9"><label class="form-label" for="qbExplanation">Pembahasan (opsional)</label><input id="qbExplanation" class="form-control"></div>
   <div class="col-12" id="qbTypeFields"></div>
   <div class="col-12"><button class="btn btn-success" type="submit"><i class="bi bi-plus-circle"></i> Tambahkan Soal</button></div>
  </div>
 </form>
 <div id="qbStatus" class="d-none mt-3" role="status"></div>
 <hr><h5>Soal dibuat <span class="text-secondary">(${authoredQuestions.length})</span></h5>
 <div id="qbList">${authoredQuestions.length?`<div class="list-group">${authoredQuestions.map((q,i)=>`<div class="list-group-item d-flex justify-content-between align-items-center gap-2">
  <div><b>${i+1}. ${esc(q.question||'(tanpa pertanyaan)')}</b><div class="small text-secondary">${esc(q.type||'')} · skor maksimal ${esc(q.weight)}</div></div>
  <button type="button" class="btn btn-sm btn-outline-danger" data-qb-remove="${i}" aria-label="Hapus soal ${i+1}"><i class="bi bi-trash"></i></button></div>`).join('')}</div>`:'<p class="small text-secondary mb-0">Belum ada soal dibuat.</p>'}</div>
 </div>
 <div class="card card-main p-3 p-md-4"><div class="d-flex flex-wrap gap-2 justify-content-between align-items-center mb-3"><h4 class="mb-0">Hasil Asesmen <small class="text-secondary">(${R.length} hasil)</small></h4>
 <div class="d-flex flex-wrap gap-2"><button id="tImport" class="btn btn-outline-primary btn-sm"><i class="bi bi-upload"></i> Import JSON</button><input id="tImportFile" type="file" class="d-none" accept=".json,application/json">
 <button id="tExp" class="btn btn-primary btn-sm" ${R.length?'':'disabled'}><i class="bi bi-download"></i> Export JSON</button>
 <button id="tDel" class="btn btn-outline-danger btn-sm"><i class="bi bi-trash"></i> Hapus semua data</button></div></div>
 ${importMessage?`<div class="alert alert-${importError?'danger':'success'} py-2" role="status">${esc(importMessage)}</div>`:''}
 <div class="table-responsive"><table class="table table-hover align-middle"><thead><tr><th>#</th><th>Nama</th><th>Kelas</th><th>Absen</th><th>Nilai</th><th>Pelanggaran</th><th>Durasi</th><th>Waktu mulai</th><th></th></tr></thead><tbody>
 ${R.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r.student.name)}</td><td>${esc(r.student.cls)}</td><td>${esc(r.student.absen)}</td><td><b>${r.final}</b></td><td>${r.violations.length}</td><td>${fmtDur(r.durationSec)}</td><td>${fmtDate(r.startAt)}</td><td><button class="btn btn-sm btn-outline-primary" data-i="${i}">Detail</button></td></tr>`).join('')||'<tr><td colspan="9" class="text-center text-secondary">Belum ada hasil tersimpan.</td></tr>'}
 </tbody></table></div></div>`;
 bindQuestionBuilder();
 $('#tImport').onclick=()=>$('#tImportFile').click();
 $('#tImportFile').onchange=async e=>{
  const file=e.target.files[0];e.target.value='';
  if(!file)return;
  try{
   const data=JSON.parse(await file.text()),incoming=Array.isArray(data)?data:[data];
   if(!incoming.length||!incoming.every(isImportableResult)){
    renderTeacher('File tidak berisi hasil asesmen JSON yang valid.',true);return;
   }
   const existing=store.get('ak_results',[]);
   if(!Array.isArray(existing)){
    renderTeacher('Data hasil asesmen yang tersimpan tidak valid; impor dibatalkan.',true);return;
   }
   const merged=existing.concat(incoming);
   store.set('ak_results',merged);
   const saved=store.get('ak_results',[]);
   if(!Array.isArray(saved)||saved.length!==merged.length){
    renderTeacher('Gagal menyimpan hasil impor. Periksa ruang penyimpanan browser.',true);return;
   }
   renderTeacher(`${incoming.length} hasil berhasil diimpor.`);
  }catch(error){
   renderTeacher('File tidak dapat dibaca. Pastikan file JSON valid.',true);
  }
 };
 $('#tExp').onclick=()=>download('hasil-asesmen-koding.json',R);
 $('#tDel').onclick=()=>{if(confirm('Hapus SEMUA hasil dan sesi aktif di browser ini?')){store.del('ak_results');store.del('ak_session');S=null;renderTeacher()}};
 document.querySelectorAll('#v-teacher [data-i]').forEach(b=>b.onclick=()=>showReview(R[+b.dataset.i],'v-teacher'));
}

/* ---- Inisialisasi / lanjut sesi setelah refresh ---- */
Anti.init();
S=store.get('ak_session',null);
if(S&&S.status==='ongoing'){
 startExam(); // jika waktu sudah habis, tick() langsung mengumpulkan otomatis
}else if(S&&S.status==='done'){
 const r=store.get('ak_results',[]).find(x=>x.id===S.id);
 if(r)showResult(r);else{store.del('ak_session');S=null}
}
