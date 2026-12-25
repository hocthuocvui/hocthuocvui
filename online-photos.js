
// Separate from user-supplied practice photos and quiz material.
const onlinePhotoParts=[
 [/thân rễ|rhizoma/i,'rhizome|rhizomes'],[/rễ|radix/i,'root|roots'],[/hạt|semen/i,'seed|seeds'],[/quả|fructus/i,'fruit|fruits|berry|berries'],[/vỏ|cortex/i,'bark|peel|rind'],[/hoa|flos/i,'flower|flowers|bud|buds'],[/lá|folium/i,'leaf|leaves'],[/cành|ramulus/i,'twig|twigs|branch|branches'],[/thân|caulis/i,'stem|stems'],[/củ|bulbus/i,'bulb|bulbs|tuber|tubers'],[/toàn cây|toàn thân|phần trên mặt đất|herba/i,'whole plant|aerial parts|herb'],[/gỗ|lignum/i,'wood'],[/vỏ sò|concha/i,'shell']
];
const onlineDry=/\b(dried|dry|dehydrated|sun.dried|air.dried|slices|desiccated)\b/i;
const onlineSpecimen=/\b(herbarium|illustration|drawing|painting|botanical plate|watercolor|engraving|scan|diagram)\b/i;
const onlineSafeUrl=(u)=>{try{const x=new URL(u);return x.protocol==='https:'&&['commons.wikimedia.org','upload.wikimedia.org','creativecommons.org'].includes(x.hostname)?x.href:''}catch{return ''}};
const onlinePlain=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
const onlineNorm=s=>onlinePlain(s).toLowerCase().replace(/[_-]/g,' ').replace(/\s+/g,' ');
const onlineSearchLink=q=>'https://commons.wikimedia.org/w/index.php?title=Special:MediaSearch&type=image&search='+encodeURIComponent(q);
function onlinePhotoInfo(h){
 const name=h.book?.name||h.name;
 const taxa=window.PHOTO_TAXA?.[name]||[];
 const latin=h.book?.scientific||h.scientific||'';
 const part=h.book?.part||h.part||'';
 const term=onlinePhotoParts.find(([p])=>p.test(part)||p.test(latin))?.[1]||'medicinal part';
 const species=taxa.length?taxa.map(x=>'"'+x+'"').join(' OR '):'"'+name+'"';
 const drug=latin?'"'+latin+'"':'"'+name+'"';
 const reverse=latin.split(' ').reverse().join(' ');
 return {name,taxa,latin,part,term,queries:[species,'('+species+') (dried OR dry OR medicinal) OR '+drug+(reverse&&reverse!==latin?' OR "'+reverse+'"':''),'('+species+') ('+term.split('|').map(x=>'"'+x+'"').join(' OR ')+') OR '+drug],seeds:window.PHOTO_SEEDS?.[name]||[]};
}
function onlinePhotoPanel(h){
 const p=onlinePhotoInfo(h);
 return '<section class="panel online-photos" id="online-photo-panel"><div class="sectionhead"><div><h3>Ảnh tham khảo trên mạng</h3><p class="muted">Ảnh nguồn tự nhiên, mẫu khô và bộ phận dùng · không dùng làm đề thi nhận diện.</p></div><button class="secondary" type="button" onclick="loadOnlinePhotoGallery(true)">Tìm lại ảnh</button></div>'+(p.taxa.length?'<p class="online-taxa">Tìm theo: '+esc(p.taxa.join(' · '))+'</p>':'<p class="online-taxa">Tìm theo tên dược liệu; chưa có định danh loài chắc chắn.</p>')+'<div id="online-photo-results" aria-live="polite"><p class="muted">Đang tải ảnh từ Wikimedia Commons…</p></div><p class="online-note">Ảnh được tìm tự động theo thông tin nguồn, chưa đối chiếu từng ảnh với giáo trình. Kiểm tra tên loài, dạng bào chế và mô tả gốc trước khi học nhận diện. Không có ảnh phù hợp sẽ ghi rõ, không dùng ảnh của loài khác để lấp chỗ trống.</p></section>';
}
async function onlineCommons(params){
 const url='https://commons.wikimedia.org/w/api.php?'+new URLSearchParams({action:'query',prop:'imageinfo',iiprop:'url|mime|extmetadata',iiurlwidth:'480',format:'json',formatversion:'2',origin:'*',...params});
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),14000);
 try{const r=await fetch(url,{signal:ctrl.signal});if(!r.ok)throw Error('HTTP '+r.status);const j=await r.json();if(j.error)throw Error(j.error.info);return j.query?.pages||[]}finally{clearTimeout(timer)}
}
function onlineNormalizeImage(page,p,seed=false){
 const i=page.imageinfo?.[0];if(!i||!/^image\/(jpeg|png|webp|tiff|gif)$/.test(i.mime||''))return null;
 const m=i.extmetadata||{},val=k=>onlinePlain(m[k]?.value),title=String(page.title||'').replace(/^File:/,'');
 const desc=val('ImageDescription'),license=val('LicenseShortName'),artist=val('Artist')||val('Credit');
 if(!/^(CC BY(?:-SA)?(?:\s|$)|CC0|Public domain|PDM)/i.test(license)||!artist)return null;
 const url=onlineSafeUrl(i.thumburl||i.url),source=onlineSafeUrl(i.descriptionurl);if(!url||!source)return null;
 const corpus=onlineNorm(title+' '+desc+' '+val('ObjectName')+' '+val('Categories'));
 const exact=p.taxa.some(t=>onlineNorm(t).split(' ').length>=2&&corpus.includes(onlineNorm(t)));
 const latin=onlineNorm(p.latin),reversed=latin.split(' ').reverse().join(' '),drug=latin.length>5&&(corpus.includes(latin)||corpus.includes(reversed));
 // Genus-only mappings may represent several species; do not present genus matches as exact.
 if(!exact&&!drug&&!seed)return null;
 if(onlineSpecimen.test(title+' '+desc))return null;
 const dry=onlineDry.test(title+' '+desc),part=new RegExp('\\b(?:'+p.term+')\\b','i').test(title+' '+desc);
 return {id:page.pageid||title,title,url,source,license,licenseUrl:onlineSafeUrl(m.LicenseUrl?.value),artist:artist.slice(0,180),dry,part,drug:!!drug,seed};
}
function onlinePhotoGroups(items){
 const sorted=[...new Map(items.map(x=>[x.id,x])).values()].sort((a,b)=>Number(b.seed)-Number(a.seed));
 const used=new Set(),take=(pred,n)=>{const out=sorted.filter(x=>!used.has(x.id)&&pred(x)).slice(0,n);out.forEach(x=>used.add(x.id));return out};
 // Reserve the more specific specimens first; display in the requested order.
 const dried=take(x=>x.dry,1),parts=take(x=>x.dry&&x.part,1);
 if(!parts.length)parts.push(...take(x=>x.part||x.drug,1));
 const fresh=take(x=>!x.dry&&!x.drug,1);
 if(!fresh.length)fresh.push(...take(x=>!x.dry,1));
 fresh.push(...take(x=>!x.dry&&!x.drug,3-fresh.length));
 dried.push(...take(x=>x.dry,3-dried.length));
 parts.push(...take(x=>x.part||x.drug,3-parts.length));
 return [fresh,dried,parts];
}
function onlinePhotoCard(x,k){
 const label=x.dry?'Mẫu được mô tả là khô':k===0?'Ảnh nguồn tự nhiên / chưa xác nhận tươi':x.part?'Ảnh bộ phận dùng · chưa xác nhận khô':'Mẫu tham khảo · chưa xác nhận khô';
 return '<figure class="online-photo-card"><a href="'+esc(x.source)+'" target="_blank" rel="noopener noreferrer"><img loading="lazy" referrerpolicy="no-referrer" src="'+esc(x.url)+'" alt="'+esc(x.title)+'" onerror="this.hidden=true;this.parentElement.classList.add(\'online-photo-missing\')"></a><figcaption><b>'+esc(label)+'</b><span>'+esc(x.title)+'</span><small>'+esc(x.artist)+' · '+(x.licenseUrl?'<a href="'+esc(x.licenseUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(x.license)+'</a>':esc(x.license))+' · <a href="'+esc(x.source)+'" target="_blank" rel="noopener noreferrer">Nguồn gốc</a></small></figcaption></figure>';
}
function showOnlinePhotos(el,p,items,failed=false){
 const groups=onlinePhotoGroups(items),count=groups.reduce((n,g)=>n+g.length,0),titles=['1. Cây tươi / nguồn tự nhiên','2. Dược liệu khô','3. Bộ phận dùng (ưu tiên mẫu phơi khô)'];
 el.innerHTML='<p class="online-photo-status">'+count+' ảnh tham khảo khác nhau'+(count<3?' · Chưa đủ mục tiêu 3 ảnh':'')+(failed?' · Một số truy vấn chưa tải được':'')+'</p>'+groups.map((g,k)=>'<section class="online-photo-group"><div class="online-group-head"><h4>'+titles[k]+'</h4><a href="'+esc(onlineSearchLink(p.queries[k]))+'" target="_blank" rel="noopener noreferrer">Tìm thêm ↗</a></div>'+(g.length?'<div class="online-photo-grid">'+g.map(x=>onlinePhotoCard(x,k)).join('')+'</div>':'<p class="online-photo-empty">Chưa tìm thấy ảnh có nguồn và mô tả phù hợp cho mục này.</p>')+'</section>').join('');
}
let onlinePhotoRun=0;
async function loadOnlinePhotoGallery(force=false){
 const el=document.getElementById('online-photo-results'),h=state.herbs.find(x=>x.id===routeParam);if(!el||!h)return;
 const run=++onlinePhotoRun,p=onlinePhotoInfo(h),key='yhctOnlinePhoto:v1:'+p.name;
 if(!force){try{const cached=JSON.parse(localStorage.getItem(key));if(cached&&Date.now()-cached.at<7*86400000&&Array.isArray(cached.items)){showOnlinePhotos(el,p,cached.items);return}}catch{}}
 el.innerHTML='<p class="muted">Đang tìm ảnh có ghi nguồn…</p>';
 const req=p.queries.map(q=>onlineCommons({generator:'search',gsrnamespace:'6',gsrlimit:'12',gsrsearch:q+' filetype:bitmap'}));
 if(p.seeds.length)req.push(onlineCommons({titles:p.seeds.map(x=>'File:'+x).join('|')}));
 const result=await Promise.allSettled(req);if(run!==onlinePhotoRun||!el.isConnected)return;
 const items=result.flatMap((r,k)=>r.status==='fulfilled'?r.value.map(x=>onlineNormalizeImage(x,p,k===3)).filter(Boolean):[]);
 const failed=result.some(r=>r.status==='rejected');
 if(!failed&&items.length)try{localStorage.setItem(key,JSON.stringify({at:Date.now(),items}))}catch{}
 showOnlinePhotos(el,p,items,failed);
}
