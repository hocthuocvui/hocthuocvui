/* Editable personal visual atlas, independent of quiz photos. */
let atlasSelected='seed',atlasEditingName='',atlasDraftPhotos=[],atlasSearch='';
function atlasStore(){state.atlas??={zoneEdits:{},cards:{},extraZones:[]};state.atlas.zoneEdits??={};state.atlas.cards??={};state.atlas.extraZones??=[];return state.atlas}
function atlasKey(name){return norm(name)}
function atlasNames(){return [...new Map([...state.herbs.map(h=>h.name),...window.ATLAS_ZONES.flatMap(z=>z.names),...atlasStore().extraZones.flatMap(z=>z.names||[]),...Object.values(atlasStore().zoneEdits).flatMap(z=>z.names||[])].map(n=>[atlasKey(n),n])).values()].sort((a,b)=>a.localeCompare(b,'vi'))}
function atlasZones(){
 const st=atlasStore(), zs=[...window.ATLAS_ZONES,...st.extraZones].map(z=>({...z,...st.zoneEdits[z.id],id:z.id}));
 const assigned=new Set(zs.filter(z=>z.id!=='other').flatMap(z=>z.names.map(atlasKey)));
 const other=zs.find(z=>z.id==='other');other.names=[...new Map([...other.names,...atlasNames().filter(n=>!assigned.has(atlasKey(n)))].map(n=>[atlasKey(n),n])).values()];
 return zs;
}
function atlasCardData(name){return Object.hasOwn(atlasStore().cards,atlasKey(name))?atlasStore().cards[atlasKey(name)]:{}}
function atlasDefaultPhotos(name){
 const h=comparisonHerb(name), labeled=window.COMPARE_PHOTOS[name]?.[0],p=[];
 for(const [i,src] of (h?.images||[]).entries())if(src)p.push({src,label:i===0?'Mẫu khô thực hành':'Ảnh mẫu cận / góc khác',source:''});
 if(!p.length&&labeled)p.push({src:comparePhotoPath(labeled),label:'Mẫu từ tài liệu của Ngọc',source:window.COMPARE_SOURCE.doc});
 if(window.ATLAS_FLOWER_PHOTOS[name])p.push(window.ATLAS_FLOWER_PHOTOS[name]);
 if(name==='Tang diệp')p.push({src:comparePhotoPath(19),label:'Sơ đồ phiến lá',source:window.COMPARE_SOURCE.doc});
 if(name==='Lá lốt'||name==='Đạm trúc diệp')p.push({src:comparePhotoPath(26),label:'Sơ đồ so lá',source:window.COMPARE_SOURCE.doc});
 if(name==='Ô dược'||name==='Thăng ma')p.push({src:comparePhotoPath(29),label:'Ảnh so mặt cắt có chú thích',source:window.COMPARE_SOURCE.doc});
 if(!p.length&&['Xa tiền tử','Ké đầu ngựa'].includes(name))p.push({src:comparePhotoPath(22),label:'Sơ đồ so hình hạt / quả',source:window.COMPARE_SOURCE.doc});
 return p;
}
function atlasPhotos(name){return atlasCardData(name).photos??atlasDefaultPhotos(name)}
function atlasVisual(name){return comparisonHerb(name)?.recognition||window.ATLAS_VISUAL_EXTRA[name]||window.COMPARE_VISUAL[name]||''}
function atlasSelect(id){atlasSelected=id;atlasSearch='';render()}
function atlasCard(name,index,zone){
 const h=comparisonHerb(name),record=atlasCardData(name),note=window.COMPARE_NOTES[name]||{},images=atlasPhotos(name),similar=record.similar??window.ATLAS_SIMILAR[name]??'',different=h?.recognition??record.different??atlasVisual(name),source=window.ATLAS_BOTANICAL_SOURCES[name];
 const pics=images.map(im=>'<figure class="atlas-photo">'+photoButton(im.src)+'<figcaption>'+esc(im.label||'Ảnh bổ sung')+(/^https:\/\//i.test(im.source||'')?' · <a href="'+esc(im.source)+'" target="_blank" rel="noopener">Nguồn</a>':'')+'</figcaption></figure>').join('');
 const content='<div class="atlas-card-note"><b>Điểm giống với nhóm</b><p>'+esc(similar||'Xem điểm giống chung của khu; có thể thêm ghi chú riêng.')+'</p></div><div class="atlas-card-note distinct"><b>Điểm khác – dấu hiệu nhận diện</b><p>'+esc(different||'Chưa có mô tả riêng. Bà có thể bổ sung dựa trên mẫu.')+'</p>'+(source?'<a class="textlink" href="'+esc(source)+'" target="_blank" rel="noopener">Nguồn mô tả thực vật</a>':'')+'</div>';
 return '<article class="panel atlas-card"><div class="row between"><h3>'+esc(name)+'</h3><button class="secondary atlas-edit-btn" onclick="atlasEditCard('+index+')">Sửa / thêm ảnh</button></div><span class="tag">'+esc(h?.part||note.part||'Chưa có bộ phận dùng')+'</span><div class="atlas-photo-grid">'+(pics||'<div class="atlas-no-photo">Chưa có ảnh riêng</div>')+(images.length<2?'<button class="atlas-photo-add" onclick="atlasEditCard('+index+')">＋ Thêm ảnh cận<br><small>Hoa, lá, hạt hoặc mặt cắt</small></button>':'')+'</div>'+content+'<details class="atlas-theory"><summary>Thông tin lý thuyết</summary>'+['part','taste','meridian','uses'].map(k=>'<div class="datafield"><b>'+fields[k]+'</b>'+esc(h?.[k]||note[k]||'Chưa có dữ liệu')+'</div>').join('')+(h?'<button class="secondary" onclick="editHerb(\''+esc(h.id)+'\')">Sửa vị trong kho</button>':'<button class="secondary" onclick="atlasAddToLibrary('+index+')">Thêm vị vào kho</button>')+'</details></article>';
}
let atlasShownNames=[];
function atlasDrawCards(zone){
 atlasShownNames=zone.names.filter(n=>!atlasSearch||norm(n).includes(norm(atlasSearch)));return atlasShownNames.map((n,i)=>atlasCard(n,i,zone)).join('')||'<div class="emptymsg">Không có vị phù hợp.</div>';
}
function atlasSearchChange(v){atlasSearch=v;const z=atlasZones().find(z=>z.id===atlasSelected);$('#atlasResults').innerHTML=atlasDrawCards(z)}
function atlasPage(){
 const zones=atlasZones(),z=zones.find(x=>x.id===atlasSelected)||zones[0];atlasSelected=z.id;
 const head=title('So sánh dược liệu','Chọn phân khu hình thái để xem các mẫu dễ nhầm cùng lúc.');
 if(atlasSelected==='tips')return head+comparisonTips();
 const buttons=zones.map((x,i)=>'<button class="atlas-zone '+(x.id===z.id?'selected':'')+'" onclick="atlasSelect(\''+esc(x.id)+'\')" aria-pressed="'+(x.id===z.id)+'"><div><b>'+esc(x.title)+'</b><span>'+esc(x.description||'')+'</span></div><small>'+x.names.length+' vị</small></button>').join('');
 const dia=z.diagram?.length?'<details class="panel atlas-diagrams"><summary>Ảnh đối chiếu chung của nhóm</summary><div class="atlas-photo-grid">'+z.diagram.map(n=>photoButton(comparePhotoPath(n))).join('')+'</div></details>':'';
 return head+'<div class="atlas-toolbar"><button class="secondary" onclick="atlasEditZone(true)">＋ Tạo phân khu</button><button class="ghost" onclick="atlasTips()">Mẹo trong bảng tính</button></div><div class="atlas-layout"><div class="atlas-zones">'+buttons+'</div><section class="atlas-main"><div class="row between atlas-zone-head"><div><h2>'+esc(z.title)+'</h2><p>'+z.names.length+' vị thuốc · '+esc(z.description||'')+'</p></div><button class="secondary" onclick="atlasEditZone(false)">Sửa phân khu</button></div><div class="panel atlas-common"><div><b>Điểm giống</b><p>'+esc(z.similar||'Chưa có ghi chú chung')+'</p></div><div><b>Điểm khác – cách phân biệt</b><p>'+esc(z.difference||'Chưa có ghi chú phân biệt')+'</p></div></div>'+dia+'<input id="atlasSearch" class="atlas-search" type="search" value="'+esc(atlasSearch)+'" placeholder="Tìm trong phân khu..." oninput="atlasSearchChange(this.value)" aria-label="Tìm trong phân khu"><div id="atlasResults" class="atlas-results">'+atlasDrawCards(z)+'</div><p class="muted">Phân khu dựa trên hình thái mẫu, có thể trùng vị giữa các khu. Ảnh hoa tham khảo không xác nhận chính xác loài của mẫu lớp.</p><div class="actions"><a class="textlink" href="'+window.COMPARE_SOURCE.doc+'" target="_blank" rel="noopener">Tài liệu ảnh của Ngọc</a><a class="textlink" href="'+window.COMPARE_SOURCE.sheet+'" target="_blank" rel="noopener">Bảng ghi chú của Ngọc</a></div></section></div>';
}
function atlasTips(){ $('#app').innerHTML=title('Mẹo từ bảng của Ngọc','Ghi chú học tập từ tài liệu.')+'<button class="secondary" onclick="render()">Quay lại phân khu</button>'+comparisonTips()}
function atlasEditZone(isNew){
 const zs=atlasZones(),z=isNew?{title:'',description:'',similar:'',difference:'',names:[]}:zs.find(x=>x.id===atlasSelected);
 const nameSet=new Set(z.names.map(atlasKey));
 $('#modal').innerHTML='<div class="sectionhead"><h2>'+(isNew?'Tạo phân khu':'Sửa phân khu')+'</h2><button class="ghost" onclick="closeModal()">Đóng ✕</button></div><form id="atlasZoneForm"><div class="formgrid"><label class="wide">Tên phân khu<input required name="title" value="'+esc(z.title)+'"></label><label class="wide">Mô tả ngắn<input name="description" value="'+esc(z.description||'')+'"></label><label class="wide">Điểm giống<textarea name="similar" rows="3">'+esc(z.similar||'')+'</textarea></label><label class="wide">Điểm khác / cách phân biệt<textarea name="difference" rows="3">'+esc(z.difference||'')+'</textarea></label></div><h3>Chọn các vị trong phân khu</h3><div class="atlas-members">'+atlasNames().map(n=>'<label><input name="members" type="checkbox" value="'+esc(n)+'" '+(nameSet.has(atlasKey(n))?'checked':'')+'> '+esc(n)+'</label>').join('')+'</div><div class="actions"><button class="primary" type="submit">Lưu phân khu</button></div></form>';
 $('#atlasZoneForm').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target),data={title:String(f.get('title')).trim(),description:String(f.get('description')),similar:String(f.get('similar')),difference:String(f.get('difference')),names:f.getAll('members')};if(!data.title)return;
 const st=atlasStore();if(isNew){const id='zone-'+Date.now().toString(36);st.extraZones.push({...data,id});atlasSelected=id}else st.zoneEdits[z.id]=data;
 try{await save();closeModal();atlasSearch='';render();toast('Đã lưu phân khu')}catch{}};
 $('#modal').showModal();
}
function atlasEditCard(index){
 const name=atlasShownNames[index];if(!name)return;atlasEditingName=name;const record=atlasCardData(name);atlasDraftPhotos=structuredClone(atlasPhotos(name));
 $('#modal').innerHTML='<div class="sectionhead"><h2>Sửa '+esc(name)+'</h2><button class="ghost" onclick="closeModal()">Đóng ✕</button></div><form id="atlasCardForm"><div class="formgrid"><label class="wide">Điểm giống với nhóm<textarea name="similar" rows="3">'+esc(record.similar??window.ATLAS_SIMILAR[name]??'')+'</textarea></label><label class="wide">Điểm khác – dấu hiệu nhận diện<textarea name="different" rows="4">'+esc(comparisonHerb(name)?.recognition??record.different??atlasVisual(name))+'</textarea></label></div><h3>Ảnh để so sánh</h3><p class="muted">Ghi chú từng ảnh: mẫu khô, hoa, lá, mặt cắt… Ảnh này chỉ dùng cho so sánh, không đưa vào đề thi.</p><div id="atlasPhotoEditor" class="atlas-photo-editor"></div><label>Tải thêm ảnh (nhiều ảnh)<input id="atlasUpload" type="file" accept="image/*" multiple></label><div class="actions"><button type="submit" class="primary" id="atlasSaveCard">Lưu thay đổi</button></div></form>';
 atlasRenderDraftPhotos();$('#atlasUpload').onchange=async e=>{const files=[...e.target.files],saveBtn=$('#atlasSaveCard');saveBtn.disabled=true;for(const file of files){if(!file.type.startsWith('image/'))continue;try{atlasDraftPhotos.push({src:await resizeImage(file),label:'Ảnh bổ sung',source:''})}catch{toast('Không đọc được ảnh '+file.name)}}atlasRenderDraftPhotos();saveBtn.disabled=false;e.target.value=''};
 $('#atlasCardForm').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);atlasStore().cards[atlasKey(name)]={similar:String(f.get('similar')),different:String(f.get('different')),photos:atlasDraftPhotos.map(p=>({...p,source:/^https:\/\//i.test(p.source||'')?p.source:''}))};const h=comparisonHerb(name);if(h)h.recognition=String(f.get('different'));try{await save();closeModal();render();toast('Đã lưu '+name)}catch{}};
 $('#modal').showModal();
}
function atlasRenderDraftPhotos(){
 $('#atlasPhotoEditor').innerHTML=atlasDraftPhotos.map((p,i)=>'<div class="atlas-photo-edit"><img src="'+esc(p.src)+'" alt="Ảnh '+(i+1)+'"><label>Chú thích ảnh<input value="'+esc(p.label||'')+'" oninput="atlasDraftPhotos['+i+'].label=this.value"></label><label>Nguồn (URL tùy chọn)<input value="'+esc(p.source||'')+'" oninput="atlasDraftPhotos['+i+'].source=this.value"></label><button type="button" class="ghost" onclick="atlasDraftPhotos.splice('+i+',1);atlasRenderDraftPhotos()">Bỏ ảnh</button></div>').join('')||'<p>Chưa có ảnh</p>';
}
function atlasAddToLibrary(index){
 const name=atlasShownNames[index],note=window.COMPARE_NOTES[name]||{};if(!name)return;editHerb();const f=$('#editform');f.elements.name.value=name;for(const k of ['group','part','taste','meridian','uses'])if(note[k])f.elements[k].value=note[k];f.elements.recognition.value=atlasCardData(name).different??atlasVisual(name);f.elements.source.value='Tài liệu ôn tập: '+window.COMPARE_SOURCE.doc+'\n'+window.COMPARE_SOURCE.sheet;
}
// Validate imported atlas notes, membership and safe image references.
function atlasImport(a){
 if(!a||typeof a!=='object'||Array.isArray(a))return {zoneEdits:{},cards:{},extraZones:[]};
 const str=v=>typeof v==='string'?v:'', arr=v=>Array.isArray(v)?v.filter(n=>typeof n==='string'&&n.trim()):[];
 const zone=z=>({title:str(z.title),description:str(z.description),similar:str(z.similar),difference:str(z.difference),names:arr(z.names)});
 const result={zoneEdits:{},cards:{},extraZones:[]};
 for(const [k,v] of Object.entries(a.zoneEdits||{}))if(/^[a-zA-Z0-9_-]+$/.test(k)&&v&&typeof v==='object')result.zoneEdits[k]=zone(v);
 for(const z of Array.isArray(a.extraZones)?a.extraZones:[])if(z&&/^zone-[a-z0-9]+$/.test(z.id)&&z.title)result.extraZones.push({id:z.id,...zone(z)});
 for(const [k,v] of Object.entries(a.cards||{}))if(k!=='__proto__'&&k!=='constructor'&&v&&typeof v==='object'){
  result.cards[k]={similar:str(v.similar),different:str(v.different),photos:(Array.isArray(v.photos)?v.photos:[]).filter(p=>p&&typeof p.src==='string'&&/^(data:image\/(jpeg|png|webp|gif);base64,|images\/|https:\/\/)/i.test(p.src)).map(p=>({src:p.src,label:str(p.label),source:/^https:\/\//i.test(str(p.source))?p.source:''}))};
 }
 return result;
}
function atlasMerge(old,next){const a=atlasImport(old),b=atlasImport(next);return {zoneEdits:{...a.zoneEdits,...b.zoneEdits},cards:{...a.cards,...b.cards},extraZones:[...new Map([...a.extraZones,...b.extraZones].map(z=>[z.id,z])).values()]}}
