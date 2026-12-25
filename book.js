/* Non-destructive textbook enrichment. All original photos, user notes and history stay in place. */
let libraryStudyOnly=false,studyIncludeBook=false;
const bookKey=v=>norm(v).replace(/\bky\b/g,'ki').replace(/\bty\b/g,'ti');
function bookNameKey(v){const key=bookKey(v),aliases={'tang bi':'tang bach bi','thien thoai':'thuyen thoai','trac bach diep':'trac ba diep','kim anh tu':'kim anh','xa tien':'xa tien tu','y di nhan':'y di','thien mon':'thien mon dong','phuc linh':'bach linh','xa tien tu':'xa tien tu'};return aliases[key]||key}
function bookStudyActive(h){return h.studyEnabled!==false}
function bookGroupName(paths){const [m,s]=paths[0],c=TEXTBOOK_CLASSES.find(x=>x[0]===m);return c?.[4].find(x=>x[0]===s)?.[1]||c?.[1]||''}
function bookSource(r){return 'Giáo trình Thuốc Y học cổ truyền, Tập 1 — Đại học Y Dược TP.HCM, NXB Y học 2021; Bài '+r.ch+', mục bắt đầu ở trang '+r.page+'.'}
function bookDoseValue(r){return r.dose||''}
function bookMerge(data){
 if((data.bookRevision||0)>=window.BOOK_REVISION)return false;
 for(const r of window.BOOK_RECORDS){
  const key=bookNameKey(r.name);let h=data.herbs.find(x=>bookNameKey(x.name)===key);
  if(!h){let id='book-'+key.replace(/ /g,'-');if(data.herbs.some(x=>x.id===id))id+='-'+r.page;h={id,name:r.name,group:bookGroupName(r.paths),images:[],recognition:'',mnemonic:'',explanation:'',source:bookSource(r),studyEnabled:false};data.herbs.push(h)}
  h.book=structuredClone(r);
  // Keep all existing study data; prefill only empty fields.
  for(const k of ['scientific','part','taste','meridian','uses','dose'])if(!String(h[k]||'').trim()&&r[k])h[k]=r[k];
  if(!h.group)h.group=bookGroupName(r.paths);
  if(!h.source)h.source=bookSource(r);
 }
 data.bookRevision=window.BOOK_REVISION;return true;
}
function bookDoseDisplay(h){if(h.dose)return esc(h.dose);if(h.book){return h.book.note?esc(h.book.note):'Xem mục liều dùng trong sách; chưa đưa số liều vào web (cần xác minh hoặc có nguy cơ độc tính).'}return 'Chưa có dữ liệu'}
function bookLessonPanel(h){
 const r=h.book;if(!r)return '';
 const keys=['scientific','part','taste','meridian','uses','dose'],different=keys.some(k=>r[k]&&norm(h[k])!==norm(r[k]));
 return '<details class="panel book-source-panel" '+(different?'open':'')+'><summary>Đối chiếu nguyên liệu theo giáo trình · trang '+r.page+'</summary><p class="muted">'+esc(bookSource(r))+'</p>'+keys.map(k=>'<div class="datafield"><b>'+esc(fields[k]||k)+'</b>'+esc(r[k]||(k==='dose'?(r.note||'Chưa công bố số liều — xem sách, không tự dùng.'):'Chưa có thông tin riêng tại mục này'))+'</div>').join('')+(different?'<p class="muted">Phần kiến thức trọng tâm phía trên giữ nội dung bạn đã học; bản đối chiếu này không ghi đè ghi chú cá nhân.</p>':'')+'<p class="notice">Liều trích theo giáo trình để ôn thi, không phải hướng dẫn kê đơn hoặc tự sử dụng. Cần kiểm tra dạng bào chế, độc tính và nguồn hiện hành khi áp dụng lâm sàng.</p></details>';
}
async function toggleBookStudy(id){const h=state.herbs.find(x=>x.id===id);if(!h)return;h.studyEnabled=!bookStudyActive(h);try{await save();render();toast(h.studyEnabled?'Đã đưa vào danh sách học':'Đã chuyển sang chỉ tra cứu')}catch{}}
