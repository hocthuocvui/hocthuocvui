// Merge once, retaining locally edited records, identifiers and progress.
function unifyData(data){
 if((data.unifiedRevision||0)>=window.UNIFIED_REV)return false;
 const originals=new Map(window.SEED.map(h=>[norm(h.name),h]));
 const sourcePdf='BẢNG QUY KINH THUỐC.pdf: '+window.UNIFIED_PDF,sourceDoc='LƯU Ý – Giống hình dạng: '+window.COMPARE_SOURCE.doc,sourceSheet='LƯU Ý – Bảng tính: '+window.COMPARE_SOURCE.sheet;
 const sourceExists=(name)=>window.COMPARE_GROUPS.some(z=>z.type==='shape'&&z.names.includes(name));
 for(const v of window.UNIFIED_NEW){
  const {docOnly,...rec}=v;let h=data.herbs.find(h=>norm(h.name)===norm(v.name));
  if(!h){
   let id=rec.id,i=1;while(data.herbs.some(x=>x.id===id))id=rec.id+'-'+i++;
   h={...rec,id,images:[],recognition:'',mnemonic:'',source:docOnly?sourceDoc:sourcePdf};
   data.herbs.push(h);
  }else{
   for(const k of ['group','part','taste','meridian','uses'])if(!String(h[k]||'').trim()&&rec[k])h[k]=rec[k];
  }
 }
 for(const h of data.herbs){
  const n=h.name,key=norm(n),seed=originals.get(key),canonical=seed?.name||window.UNIFIED_NEW.find(x=>norm(x.name)===key)?.name||n,old=window.UNIFIED_PARTS[canonical],notes=window.UNIFIED_NOTES[canonical];
  const append=(field,value)=>{if(!value)return;const before=String(h[field]||'').trim();if(!before.includes(value))h[field]=(before?before+'\n\n':'')+value};
  if(old){
   if(!String(h.part||'').trim()||(seed&&norm(h.part)===norm(seed.part)))h.part=old.part;
   if(old.older)append('source','Bộ phận dùng theo tài liệu mới của Ngọc: '+old.part+'. Cách ghi trước: '+old.older+'.');
  }
  if(notes){append('source',notes);append('source',sourceSheet)}
  if(sourceExists(canonical))append('source',sourceDoc);
  const visual=window.ATLAS_VISUAL_EXTRA[canonical]||window.COMPARE_VISUAL[canonical]||'';
  const custom=data.atlas?.cards?.[key]?.different;
  if(custom&&(!h.recognition||h.recognition===seed?.recognition||h.recognition===visual))h.recognition=custom;
  else if(custom&&custom!==h.recognition)append('source','Ghi chú nhận diện từng lưu ở mục So sánh: '+custom);
  if(!h.recognition?.trim()&&visual)h.recognition=visual;
  if(visual&&window.ATLAS_BOTANICAL_SOURCES[canonical])append('source','Ảnh hoa/mô tả tham khảo (chưa xác nhận đúng mẫu thực hành): '+window.ATLAS_BOTANICAL_SOURCES[canonical]);
  const memo=window.MN_INDIVIDUAL[canonical]||window.UNIFIED_MNEMONICS[canonical];
  if(memo){append('mnemonic',memo);const g=window.MN_GROUPS.find(x=>x.names.includes(canonical));if(g)append('source','Mẹo do Ngọc biên soạn: '+g.source);else append('source',sourceSheet)}
 }
 data.unifiedRevision=window.UNIFIED_REV;return true;
}
function unifiedPhoto(h){if(h.images?.[0])return photo(h);const p=atlasPhotos(h.name)?.[0];return p?photoButton(p.src):photo(h)}
function unifiedReferenceGallery(h){
 const originals=new Set(h.images||[]),extras=atlasPhotos(h.name).filter(p=>!originals.has(p.src));
 if(!extras.length)return '';
 return '<h3>Ảnh đối chiếu / minh họa</h3><p class="muted">Các ảnh này chỉ dùng học và so sánh, không đưa vào đề nhận diện.</p><div class="atlas-photo-grid">'+extras.map(p=>'<figure class="atlas-photo">'+photoButton(p.src)+'<figcaption>'+esc(p.label||'Ảnh tham khảo')+(/^https:\/\//i.test(p.source||'')?' · <a href="'+esc(p.source)+'" target="_blank" rel="noopener">Nguồn</a>':'')+'</figcaption></figure>').join('')+'</div>';
}
function syncHerbEdit(before,record){
 if(!before?.id)return;
 const a=atlasStore(),key=norm(before.name),next=norm(record.name),card=a.cards[key];
 if(card){
  card.different=record.recognition||'';
  if(Array.isArray(card.photos)){
   const old=new Set(before.images||[]),current=new Set(record.images||[]),notPractice=card.photos.filter(p=>!old.has(p.src));
   const retained=card.photos.filter(p=>old.has(p.src)&&current.has(p.src));
   for(const [i,src] of (record.images||[]).entries())if(!old.has(src))retained.push({src,label:i===0?'Mẫu khô thực hành':'Ảnh mẫu cận / góc khác',source:''});
   card.photos=[...retained,...notPractice];
  }
  if(key!==next){a.cards[next]=card;delete a.cards[key]}
 }
 if(key!==next){
  for(const z of atlasZones().filter(z=>z.names.some(n=>norm(n)===key))){
   const saved=a.zoneEdits[z.id]||{};
   a.zoneEdits[z.id]={...saved,title:z.title,description:z.description,similar:z.similar,difference:z.difference,names:z.names.map(n=>norm(n)===key?record.name:n)};
  }
 }
}
// Editable group mnemonic overview. Personal notes are kept in the same IndexedDB backup.
let mnSelected='all';
function mnData(){state.mnGroupEdits??={};state.mnExtra??=[];return [...window.MN_GROUPS,...state.mnExtra].map(g=>({...g,...state.mnGroupEdits[g.id],id:g.id}))}
function mnChoose(id){mnSelected=id;render()}
function mnMember(n){const h=comparisonHerb(n);return h?'<a class="mn-member" href="'+esc(lessonUrl(h.id))+'">'+esc(n)+'</a>':'<span class="tag">'+esc(n)+'</span>'}
function mnemonicPage(){
 const gs=mnData(),g=gs.find(x=>x.id===mnSelected),selected=g?[g]:gs;
 const menu='<div class="mn-filter"><button class="'+(!g?'primary':'ghost')+'" onclick="mnChoose(\'all\')">Tất cả nhóm</button>'+gs.map(x=>'<button class="'+(g?.id===x.id?'primary':'ghost')+'" onclick="mnChoose(\''+esc(x.id)+'\')">'+esc(x.title)+'</button>').join('')+'</div>';
 const groupCards=selected.map(x=>'<article class="panel mn-group"><div class="row between"><div><span class="tag">'+esc(x.category||'Nhóm tự thêm')+'</span><h3>'+esc(x.title)+'</h3></div><button class="secondary" onclick="mnEdit(\''+esc(x.id)+'\')">Sửa tổng quan</button></div><div class="mn-general"><div><h4>Điểm chung</h4><p>'+esc(x.common||'Chưa có ghi chú')+'</p></div><div><h4>Ngoại lệ / phân biệt</h4><p>'+esc(x.exceptions||'Chưa có ghi chú')+'</p></div></div><h4>Ghép nhóm con để nhớ</h4><div class="mn-clusters">'+esc(x.clusters||'Chưa có ghi chú')+'</div><div class="mn-members">'+(x.names||[]).map(mnMember).join('')+'</div>'+(/^https:\/\//i.test(x.source||'')?'<a class="textlink" href="'+esc(x.source)+'" target="_blank" rel="noopener">Tài liệu gốc của Ngọc</a>':'')+'</article>').join('');
 const names=g?new Set(g.names?.map(norm)||[]):null;
 const cards=state.herbs.filter(h=>h.mnemonic?.trim()&&(!names||names.has(norm(h.name)))).map(h=>'<article class="herb">'+unifiedPhoto(h)+'<div class="herbinfo"><h3>'+esc(h.name)+'</h3><span class="tag">'+esc(h.group||'Chưa phân nhóm')+'</span><p class="mn-text">'+esc(h.mnemonic)+'</p><div class="actions"><button class="secondary" onclick="editHerb(\''+esc(h.id)+'\')">Sửa mẹo</button></div></div></article>').join('');
 return title('Mẹo nhớ của Ngọc','Từ mẹo chung mỗi nhóm đến mẹo riêng từng vị thuốc.')+'<div class="row between mn-sectionhead"><h2>Tổng quan mẹo chung từng nhóm</h2><button class="primary" onclick="mnEdit()">＋ Thêm nhóm</button></div><p class="muted">Các câu liên tưởng là mẹo học, không thay cho lý thuyết chuẩn của từng vị. Có thể chỉnh sửa khi bà có tài liệu mới.</p>'+menu+'<div class="mn-overviews">'+groupCards+'</div><details class="panel mn-sheet"><summary>Mẹo chung bổ sung từ bảng tính</summary>'+comparisonTips()+'</details><div class="row between mn-sectionhead"><h2>Mẹo riêng từng vị'+(g?' · '+esc(g.title):'')+'</h2><button class="ghost" onclick="go(\'library\')">Thêm mẹo trong kho</button></div><div class="grid">'+(cards||'<div class="emptymsg">Chưa có mẹo riêng cho nhóm này.</div>')+'</div>';
}
function mnEdit(id){
 const entry=mnData().find(x=>x.id===id)||{title:'',category:'',common:'',exceptions:'',clusters:'',names:[],source:''};
 $('#modal').innerHTML='<div class="sectionhead"><h2>'+(id?'Sửa tổng quan':'Thêm mẹo nhóm')+'</h2><button class="ghost" onclick="closeModal()">Đóng ✕</button></div><form id="mnForm"><div class="formgrid"><label>Tên nhóm<input required name="title" value="'+esc(entry.title)+'"></label><label>Nhóm lớn<input name="category" value="'+esc(entry.category||'')+'"></label><label class="wide">Điểm chung<textarea name="common" rows="5">'+esc(entry.common||'')+'</textarea></label><label class="wide">Ngoại lệ / phân biệt<textarea name="exceptions" rows="4">'+esc(entry.exceptions||'')+'</textarea></label><label class="wide">Ghép nhóm con<textarea name="clusters" rows="5">'+esc(entry.clusters||'')+'</textarea></label><label class="wide">Các vị trong nhóm (cách nhau bằng xuống dòng)<textarea name="names" rows="4">'+esc((entry.names||[]).join('\n'))+'</textarea></label><label class="wide">Link nguồn (nếu có)<input name="source" type="url" value="'+esc(entry.source||'')+'"></label></div><div class="actions"><button class="primary" type="submit">Lưu mẹo nhóm</button></div></form>';
 $('#mnForm').onsubmit=async e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));f.names=f.names.split(/\n|;/).map(x=>x.trim()).filter(Boolean);f.title=f.title.trim();if(!f.title)return; if(id){state.mnGroupEdits[id]=f;mnSelected=id}else{const newId='mn-'+Date.now().toString(36);state.mnExtra.push({...f,id:newId});mnSelected=newId}try{await save();closeModal();render();toast('Đã lưu tổng quan mẹo nhớ')}catch{}};
 $('#modal').showModal();
}
function mnBackup(x){
 const validId=id=>typeof id==='string'&&/^[a-z0-9-]+$/i.test(id)&&id!=='constructor';
 const str=v=>typeof v==='string'?v:'';
 const entry=v=>({title:str(v.title),category:str(v.category),common:str(v.common),exceptions:str(v.exceptions),clusters:str(v.clusters),names:Array.isArray(v.names)?v.names.filter(n=>typeof n==='string'):[],source:/^https:\/\//i.test(str(v.source))?v.source:''});
 const edits={};for(const [id,v] of Object.entries(x?.mnGroupEdits||{}))if(validId(id)&&v&&typeof v==='object')edits[id]=entry(v);
 const extra=(Array.isArray(x?.mnExtra)?x.mnExtra:[]).filter(v=>v&&validId(v.id)&&v.id.startsWith('mn-')).map(v=>({id:v.id,...entry(v)}));
 return {mnGroupEdits:edits,mnExtra:extra};
}
function mnMerge(a,b){const x=mnBackup(a),y=mnBackup(b);return {mnGroupEdits:{...x.mnGroupEdits,...y.mnGroupEdits},mnExtra:[...new Map([...x.mnExtra,...y.mnExtra].map(g=>[g.id,g])).values()]}}
