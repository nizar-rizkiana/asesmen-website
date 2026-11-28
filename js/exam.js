/* Logika pengerjaan soal: sesi, timer, render soal, navigasi, autosave */
let S=null,timerId=null;
const TYPE={multiple_choice:'Pilihan Ganda',short_answer:'Isian Singkat',matching:'Menjodohkan',coding:'Coding HTML/Bootstrap'};

function save(){store.set('ak_session',S)}
function newSession(student){
 const optOrder={},matchOrder={};
 QUESTION_BANK.forEach(q=>{
  if(q.type==='multiple_choice')optOrder[q.id]=shuffle(q.options.map(o=>o.id));
  if(q.type==='matching')matchOrder[q.id]=shuffle(q.pairs.map((_,i)=>i));
 });
 const now=Date.now();
 return {id:'S'+now,student,order:shuffle(QUESTION_BANK.map(q=>q.id)),optOrder,matchOrder,answers:{},marked:{},
  current:0,startAt:now,endAt:now+CFG.DURATION*60000,status:'ongoing',violations:[],pendingWarning:false};
}
function startExam(){
 $('#exName').textContent=S.student.name;
 $('#exCls').textContent=`Kelas ${S.student.cls} · Absen ${S.student.absen}`;
 show('v-exam');Anti.on=true;renderQ();renderNav();tick();
 clearInterval(timerId);timerId=setInterval(tick,500);
 if(Anti.enabled&&S.pendingWarning){Anti.open=true;Anti.show()}
}
function tick(){
 const r=Math.max(0,S.endAt-Date.now()),m=Math.floor(r/60000),s=Math.floor(r%60000/1000);
 $('#timerTxt').textContent=pad(m)+':'+pad(s);
 $('#timer').className='timer'+(r<=300000?' danger':r<=600000?' warn':'');
 if(r===0)finish(true);
}
function setAns(id,v){S.answers[id]=v;save();renderNav()}
function go(i){S.current=Math.max(0,Math.min(S.order.length-1,i));save();renderQ();renderNav()}
function renderNav(){
 const n=S.order.filter(id=>Grade.answered(Q(id),S.answers[id])).length,t=S.order.length;
 $('#exProg').textContent=`${n}/${t} terjawab`;$('#exBar').style.width=(n/t*100)+'%';
 $('#navGrid').innerHTML=S.order.map((id,i)=>{
  const c=S.marked[id]?'marked':Grade.answered(Q(id),S.answers[id])?'done':'';
  return `<button class="nb ${c} ${i===S.current?'cur':''}" data-i="${i}">${i+1}</button>`}).join('');
 $('#bPrevQ').disabled=S.current===0;$('#bNextQ').disabled=S.current===t-1;
}
function renderQ(){
 const id=S.order[S.current],q=Q(id),a=S.answers[id],mk=S.marked[id];
 let h=`<div class="d-flex justify-content-between align-items-start gap-2 mb-3"><div>
  <span class="badge text-bg-primary">Soal ${S.current+1} / ${S.order.length}</span>
  <span class="badge text-bg-light border">${TYPE[q.type]}</span>
  <span class="badge text-bg-light border">${q.level==='basic'?'Dasar':'Menengah'}</span></div>
  <button id="bMark" class="btn btn-sm ${mk?'btn-warning':'btn-outline-warning'}"><i class="bi bi-flag${mk?'-fill':''}"></i> ${mk?'Ditandai':'Tandai soal'}</button></div>
  <h5 class="q-text">${esc(q.question)}</h5>`;
 if(q.type==='multiple_choice'){
  h+=S.optOrder[id].map((oid,i)=>`<label class="opt ${a===oid?'sel':''}"><input type="radio" name="mc" value="${oid}" hidden ${a===oid?'checked':''}><b>${'ABCD'[i]}</b>${esc(q.options.find(o=>o.id===oid).text)}</label>`).join('');
 }else if(q.type==='short_answer'){
  h+=`<input id="sa" class="form-control form-control-lg" placeholder="Ketik jawaban Anda" autocomplete="off" value="${esc(a||'')}">`;
 }else if(q.type==='matching'){
  h+='<div class="row g-2 fw-semibold text-secondary small"><div class="col-5">Pernyataan</div><div class="col-7">Pasangan</div></div>'+q.pairs.map((p,i)=>
   `<div class="row g-2 align-items-center mb-2"><div class="col-5"><code>${esc(p.left)}</code></div><div class="col-7"><select class="form-select" data-i="${i}"><option value="">-- pilih --</option>${S.matchOrder[id].map(j=>`<option value="${j}" ${a&&String(a[i])===String(j)?'selected':''}>${esc(q.pairs[j].right)}</option>`).join('')}</select></div></div>`).join('');
 }else{
  h+=`<div class="alert alert-light border"><b>Instruksi:</b> ${esc(q.instruction)}<div class="small mt-1 text-secondary">Kriteria: ${q.criteria.map(c=>esc(c.label)+' ('+c.weight+')').join(' · ')}</div></div>
  <div class="row g-3"><div class="col-xl-6"><label class="form-label fw-semibold" for="code">Editor kode</label>
   <textarea id="code" class="form-control code-area" spellcheck="false" placeholder="Tulis kode HTML + Bootstrap di sini...">${esc(a||'')}</textarea>
   <div class="d-flex flex-wrap gap-2 mt-2"><button id="bPrev" class="btn btn-outline-primary"><i class="bi bi-eye"></i> PREVIEW</button>
   <button id="bRun" class="btn btn-primary"><i class="bi bi-play-fill"></i> RUN CODE</button>
   <button id="bReset" class="btn btn-outline-danger"><i class="bi bi-arrow-counterclockwise"></i> RESET CODE</button></div></div>
   <div class="col-xl-6"><label class="form-label fw-semibold">Live preview</label><iframe id="pv" class="preview" sandbox="" title="Preview"></iframe></div></div>`;
 }
 $('#qBody').innerHTML=h;
 $('#bMark').onclick=()=>{S.marked[id]=!S.marked[id];save();renderQ();renderNav()};
 document.querySelectorAll('#qBody input[name=mc]').forEach(i=>i.onchange=()=>{setAns(id,i.value);renderQ()});
 if($('#sa'))$('#sa').oninput=e=>setAns(id,e.target.value);
 document.querySelectorAll('#qBody select').forEach(s=>s.onchange=()=>{
  const cur=Object.assign({},S.answers[id]);if(s.value==='')delete cur[s.dataset.i];else cur[s.dataset.i]=s.value;setAns(id,cur)});
 if(q.type==='coding'){
  const ta=$('#code'),pv=()=>{$('#pv').srcdoc=ta.value};let t;
  ta.oninput=()=>{setAns(id,ta.value);clearTimeout(t);t=setTimeout(pv,500)};
  ta.onkeydown=e=>{if(e.key==='Tab'){e.preventDefault();ta.setRangeText('  ',ta.selectionStart,ta.selectionEnd,'end');ta.dispatchEvent(new Event('input'))}};
  $('#bPrev').onclick=pv;$('#bRun').onclick=()=>{pv();$('#pv').scrollIntoView({behavior:'smooth',block:'center'})};
  $('#bReset').onclick=()=>{if(confirm('Hapus semua kode pada soal ini?')){ta.value='';setAns(id,'');pv()}};
  pv();
 }
}
function openFinish(){
 const un=S.order.filter(id=>!Grade.answered(Q(id),S.answers[id])).length;
 $('#finMsg').innerHTML=un?`Masih ada <b class="text-danger">${un}</b> soal yang belum dijawab. Setelah dikumpulkan, jawaban tidak dapat diubah.`:'Semua soal sudah dijawab. Setelah dikumpulkan, jawaban tidak dapat diubah.';
 bootstrap.Modal.getOrCreateInstance('#finModal').show();
}
function finish(auto){
 if(!S||S.status==='done')return;
 clearInterval(timerId);Anti.on=false;Anti.closeNow();
 S.status='done';S.auto=!!auto;S.finishedAt=Math.min(Date.now(),S.endAt);S.pendingWarning=false;
 const r=Grade.summarize(S),res=store.get('ak_results',[]);
 if(!res.some(x=>x.id===r.id)){res.push(r);store.set('ak_results',res)}
 save();bootstrap.Modal.getOrCreateInstance('#finModal').hide();showResult(r);
}
