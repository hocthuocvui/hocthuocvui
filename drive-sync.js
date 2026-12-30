'use strict';
// Read-only public data feed. Local study records and photos remain in IndexedDB.
let driveSyncBusy=false,driveSyncError='';
const driveSyncFields=['group','part','taste','meridian','uses','recognition','mnemonic','explanation'];
function driveSyncMerge(data,payload){
  if(payload.version!==1||!Array.isArray(payload.herbs)||typeof payload.updatedAt!=='string'||!Number.isFinite(Date.parse(payload.updatedAt)))throw Error('Dữ liệu đồng bộ không hợp lệ');
  const meta=data.driveSync??={applied:{},revision:'',conflicts:[]};
  if(meta.revision===payload.updatedAt&&meta.namDeckSchema===1)return false;
  if(meta.revision&&Date.parse(meta.revision)>Date.parse(payload.updatedAt))return false;
  const conflicts=[], seen=new Set();
  let added=0,changed=0,photosAdded=0;
  for(const row of payload.herbs){
    if(!row||typeof row.name!=='string'||!norm(row.name)||seen.has(norm(row.name)))continue;
    const key=norm(row.name);seen.add(key);
    const matches=data.herbs.filter(h=>bookNameKey(h.name)===bookNameKey(row.name));
    if(matches.length>1){conflicts.push({name:row.name,field:'Tên vị thuốc',value:'Có nhiều bản ghi trùng tên'});continue;}
    let h=matches[0];
    if(!h&&meta.applied[key])continue; // A previously synced herb was removed or renamed locally.
    if(!h){
      let id='drive-'+key.replace(/ /g,'-');let i=2;
      while(data.herbs.some(x=>x.id===id))id='drive-'+key.replace(/ /g,'-')+'-'+i++;
      h={id,name:row.name.trim(),group:'',images:[],part:'',taste:'',meridian:'',uses:'',recognition:'',mnemonic:'',explanation:'',source:''};data.herbs.push(h);added++;
    }
    const previous=meta.applied[key]??={};
    let touched=false;
    for(const field of driveSyncFields){
      if(typeof row[field]!=='string'||!row[field].trim())continue;
      const value=row[field].trim(),local=String(h[field]??'');
      if(local===value){previous[field]=value;continue;}
      if(!local.trim()&&!(field in previous)||local===previous[field]||(h.studyEnabled===false&&h.book&&(field==='group'?local===bookGroupName(h.book.paths):local===h.book[field]))){
        h[field]=value;previous[field]=value;touched=true;changed++;
      }else if(norm(local)!==norm(value)){
        conflicts.push({name:h.name,field:fields[field]||'Nhóm thuốc',value});
      }
    }
    if(Array.isArray(row.images)){
      h.images=Array.isArray(h.images)?h.images:[];
      const prior=new Set(Array.isArray(previous.images)?previous.images:[]);
      for(const src of row.images){
        if(typeof src!=='string'||!/^images\/drive-sync\/[a-zA-Z0-9_-]+\.(?:jpg|jpeg|png|webp)$/i.test(src))continue;
        if(!prior.has(src)&&!h.images.includes(src)){h.images.push(src);photosAdded++;touched=true;}
        prior.add(src);
      }
      previous.images=[...prior];
    }
    if(Array.isArray(row.namImages)){const names=row.namImages.filter(src=>typeof src==='string'&&/^images\/drive-sync\/[a-zA-Z0-9_-]+\.(?:jpg|jpeg|png|webp)$/i.test(src)&&h.images?.includes(src));h.namImages=[...new Set([...(h.namImages||[]),...names])];}
    if(h.studyEnabled===false&&h.images?.length&&Array.isArray(row.images)&&row.images.length)h.studyEnabled=true;
    if(touched&&typeof row.source==='string'&&row.source.trim()){
      const label='Ghi chú học tập Drive: '+row.source.trim();
      if(!String(h.source??'').split('\n').includes(label))h.source=[h.source,label].filter(Boolean).join('\n');
    }
  }
  Object.assign(meta,{revision:payload.updatedAt,namDeckSchema:1,conflicts,added,changed,photosAdded});
  return true;
}
async function driveSyncRefresh(manual=false){
  if(driveSyncBusy||!db)return;
  driveSyncBusy=true;driveSyncError='';
  try{
    const res=await fetch('./drive-sync.json',{cache:'no-store',signal:AbortSignal.timeout(10000)});
    if(!res.ok)throw Error('Không tải được bản cập nhật');
    const payload=await res.json();
    const updated=driveSyncMerge(state,payload);
    if(updated)await save();
    if((['home','library','settings','thuoc','flash','recognize','theory'].includes(page)||page==='station'&&!stationRun)&&!session&&!document.querySelector('dialog[open]'))render();
    if(manual)toast(updated?'Đã kiểm tra và cập nhật kho thuốc.':'Đang dùng dữ liệu mới nhất đã tải.');
  }catch(e){driveSyncError='Chưa nhận được bản cập nhật. Dữ liệu đã lưu vẫn được giữ nguyên.';if(manual){toast(driveSyncError);if(page==='settings')render();}}
  finally{driveSyncBusy=false;}
}
function driveSyncPanel(){
  const m=state.driveSync||{},date=m.revision?new Date(m.revision).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'}):'Chưa nhận dữ liệu';
  const pending=m.conflicts||[];
  return '<div class="panel"><h3>Đồng bộ Google Drive</h3><p>Tài liệu được kiểm tra mỗi giờ. Bản cập nhật được tải khi mở web hoặc mỗi giờ nếu đang mở. Ảnh mẫu mới có tên vị thuốc rõ ràng sẽ được thêm vào kho. Ảnh cũ, tiến độ và nội dung bà tự chỉnh không bị ghi đè.</p><p><b>Bản dữ liệu:</b> '+esc(date)+'</p><p><b>Ảnh mới trong bản này:</b> '+esc(m.photosAdded??0)+'</p>'+(driveSyncError?'<p>'+esc(driveSyncError)+'</p>':'')+'<div class="actions"><button class="primary" onclick="driveSyncRefresh(true)">⟳ Kiểm tra cập nhật</button></div>'+(pending.length?'<details><summary>'+pending.length+' mục khác với dữ liệu đang lưu (giữ bản của bà)</summary><ul>'+pending.map(c=>'<li><b>'+esc(c.name)+' · '+esc(c.field)+'</b>: '+esc(c.value)+'</li>').join('')+'</ul><p>Vào kho dược liệu để chỉnh thủ công nếu muốn dùng nội dung mới.</p></details>':'')+'</div>';
}
