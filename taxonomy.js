/* Kho dược liệu: hệ thống bài học theo Giáo trình Thuốc Y học cổ truyền,
   Tập 1, ĐHYD TP.HCM, NXB Y học 2021, chương 2 (tr. 53–239).
   Phân loại chỉ ở lớp hiển thị; không ghi đè nhóm, ID hay tiến độ người học. */
const TEXTBOOK_CLASSES=[
 ['giai-bieu','Thuốc giải biểu',4,53,[['tan-on','Tân ôn giải biểu','Phát tán phong hàn'],['tan-luong','Tân lương giải biểu','Phát tán phong nhiệt'],['phong-thap','Phát tán phong thấp']],[['Phát tán phong thấp','tru-thap','khu-phong']]],
 ['khu-han','Thuốc khử hàn',5,73,[['hoi-duong','Hồi dương cứu nghịch'],['on-trung','Ôn trung khử hàn','Ôn lý trừ hàn']]],
 ['thanh-nhiet','Thuốc thanh nhiệt',6,83,[['giai-doc','Thanh nhiệt giải độc','Thanh nhiệt tiêu độc'],['giang-hoa','Thanh nhiệt giáng hỏa','Thanh nhiệt tả hỏa'],['tao-thap','Thanh nhiệt táo thấp'],['luong-huyet','Thanh nhiệt lương huyết']]],
 ['hoa-dom','Thuốc hóa đờm, chỉ khái, bình suyễn',7,103,[['dom-han','Ôn hóa đờm hàn','Hóa đờm hàn'],['dom-nhiet','Thanh hóa đờm nhiệt','Hóa đờm nhiệt'],['on-phe','Ôn Phế chỉ khái'],['thanh-phe','Thanh Phế chỉ khái'],['binh-suyen','Bình suyễn']]],
 ['binh-can','Thuốc bình Can tức phong, an thần, khai khiếu',8,116,[['tuc-phong','Bình Can tức phong'],['duong-tam','Dưỡng Tâm an thần'],['trong-tran','Trọng trấn an thần'],['khai-khieu','Phương hương khai khiếu','Khai khiếu']]],
 ['ly-khi','Thuốc lý khí',9,131,[['hanh-khi','Hành khí giải uất','Hành khí'],['giang-khi','Giáng khí'],['thong-khi','Thông khí khai khiếu']],[['Bổ khí','bo-duong','bo-khi']]],
 ['ly-huyet','Thuốc lý huyết',10,141,[['hoat-huyet','Hoạt huyết'],['pha-huyet','Phá huyết'],['khu-u-chi-huyet','Khử ứ chỉ huyết'],['luong-huyet-chi-huyet','Lương huyết chỉ huyết']],[['Bổ huyết','bo-duong','bo-huyet']]],
 ['loi-thuy','Thuốc lợi thủy, trục thủy',11,160,[['loi-thuy','Lợi thủy','Lợi thấp'],['truc-thuy','Trục thủy']]],
 ['tru-thap','Thuốc trừ thấp',12,172,[['khu-phong','Trừ phong thắng thấp','Khu phong trừ thấp','Khử phong thấp'],['hoa-thap','Hóa thấp hòa Vị','Hóa thấp tỉnh Tỳ','Phương hương hóa thấp']]],
 ['tieu-dao','Thuốc tiêu đạo',13,186,[]],
 ['ta-ha','Thuốc tả hạ',14,190,[['han-ha','Hàn hạ'],['on-ha','Ôn hạ'],['nhuan-ha','Nhuận hạ']],[['Trục thủy','loi-thuy','truc-thuy']]],
 ['co-sap','Thuốc cố sáp',15,197,[['liem-han','Cố biểu liễm hãn'],['sap-nieu','Cố tinh sáp niệu'],['chi-ta','Sáp trường chỉ tả']]],
 ['bo-duong','Thuốc bổ dưỡng',16,207,[['bo-khi','Bổ khí'],['bo-duong','Bổ dương'],['bo-huyet','Bổ huyết'],['bo-am','Bổ âm']]],
 ['tru-giun','Thuốc trừ giun sán',17,229,[]],
 ['dung-ngoai','Thuốc dùng ngoài',18,234,[]],
 ['gay-non','Thuốc gây nôn',19,239,[]]
];
const TEXTBOOK_BOOK_NAMES=[
 ['bo-duong','bo-khi','Bạch biển đậu|Bạch truật|Cam thảo bắc|Đại táo|Đảng sâm|Hoài sơn|Hoàng kỳ|Nhân sâm'],
 ['bo-duong','bo-duong','Ba kích|Câu kỷ tử|Cẩu tích|Cốt toái bổ|Dâm dương hoắc|Đỗ trọng|Ích trí nhân|Lộc giác giao|Nhục thung dung|Phá cố chỉ|Thỏ ty tử'],
 ['bo-duong','bo-huyet','A giao|Bạch thược|Đương quy|Hà thủ ô đỏ|Long nhãn|Tang thầm|Thục địa'],
 ['bo-duong','bo-am','Bách hợp|Mạch môn|Ngọc trúc|Thạch hộc|Thiên hoa phấn|Thiên môn|Sa sâm'],
 ['co-sap','liem-han','Ngũ vị tử|Ngũ bội tử|Mẫu lệ'],
 ['co-sap','sap-nieu','Tang phiêu tiêu|Ô mai|Khiếm thực|Kim anh tử|Kim anh|Liên tử|Sơn thù'],
 ['co-sap','chi-ta','Ổi|Măng cụt|Cỏ sữa'],
 ['tru-thap','khu-phong','Lá lốt|Hy thiêm|Tang chi|Tang ký sinh|Cỏ xước|Ngũ gia bì|Ké đầu ngựa|Mã tiền tử|Độc hoạt|Tần giao|Mắc cỡ|Thiên niên kiện|Mộc qua|Phòng kỷ|Uy linh tiên'],
 ['loi-thuy','loi-thuy','Tỳ giải|Phục linh|Thông thảo|Râu bắp'],
 ['loi-thuy','truc-thuy','Cam toại|Khiên ngưu|Thương lục']
];
function textbookKey(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim().replace(/^thuoc /,'')}
function textbookClass(h){
 if(h.book?.paths?.length&&(!h.bookGroupOverride))return h.book.paths[0];
 const k=textbookKey(h.group),n=textbookKey(h.name),raw=String(h.group||'').toLowerCase().normalize('NFC').trim().replace(/^thuốc /,'');
 // Specific labels entered by the student take precedence.
 for(const c of TEXTBOOK_CLASSES)for(const a of c[4])if(a.slice(1).some(x=>textbookKey(x)===k)&&!(c[0]==='bo-duong'&&a[0]==='bo-duong'&&raw!=='bổ dương'))return c[0]==='giai-bieu'&&a[0]==='phong-thap'?['tru-thap','khu-phong']:[c[0],a[0]];
 const broadAliases={'bo duong':'bo-duong','thu sap':'co-sap','co sap':'co-sap','an than':'binh-can','hoa dom':'hoa-dom','chi khai binh suyen':'hoa-dom','ly huyet':'ly-huyet','hanh huyet':'ly-huyet'};
 const main=TEXTBOOK_CLASSES.find(c=>textbookKey(c[1])===k||broadAliases[k]===c[0]);
 const match=TEXTBOOK_BOOK_NAMES.find(x=>(!main||x[0]===main[0])&&x[2].split('|').some(y=>textbookKey(y).replace(/\bky\b/g,'ki').replace(/\bty\b/g,'ti')===n.replace(/\bky\b/g,'ki').replace(/\bty\b/g,'ti')));
 if(match)return match.slice(0,2);
 if(main)return [main[0],main[4].length?'chua-ro':''];
 return ['chua-ro',''];
}
function textbookURL(main='',sub=''){return '#library'+(main?'/'+encodeURIComponent(main):'')+(sub?'/'+encodeURIComponent(sub):'')}
function textbookGroupLabels(){return [...new Set(TEXTBOOK_CLASSES.flatMap(c=>[c[1],...c[4].map(a=>a[1])]))]}
function textbookLabel(h){return textbookPathLabel(textbookPaths(h)[0])}
function textbookLocation(){const [main='',sub='']=String(routeParam||'').split('/');return {main,sub,c:TEXTBOOK_CLASSES.find(c=>c[0]===main)}}
function textbookTile(url,name,detail,count){
 return '<a class="textbook-folder" href="'+esc(url)+'"><span class="textbook-folder-icon" aria-hidden="true">▤</span><span class="textbook-folder-text"><strong>'+esc(name)+'</strong><small>'+esc(detail)+'</small></span><span class="textbook-folder-count">'+esc(count)+' <span aria-hidden="true">›</span></span></a>';
}
function textbookCards(list){
 return '<p class="textbook-result-count">'+list.length+' vị thuốc</p><div class="grid">'+list.map(h=>card(h,true)).join('')+'</div>'+(!list.length?'<div class="emptymsg">Chưa có vị thuốc phù hợp. Bà có thể thêm thuốc hoặc kiểm tra tài liệu đã đồng bộ.</div>':'');
}
function textbookResults(){
 const {main,sub,c}=textbookLocation(),pool=state.herbs.filter(h=>!libraryStudyOnly||bookStudyActive(h)),entries=pool.flatMap(h=>(textbookPaths(h)).map(path=>({h,path})));
 let scoped=entries.filter(x=>!main||x.path[0]===main).filter(x=>!sub||x.path[1]===sub);scoped=[...new Map(scoped.map(x=>[x.h.id,x])).values()];
 if(search.trim()){
  const q=norm(search);return textbookCards(scoped.filter(x=>norm([x.h.name,x.h.group,x.h.part,x.h.uses,x.h.mnemonic,x.h.scientific,x.h.book?.scientific,textbookLabel(x.h),TEXTBOOK_CLASSES.find(c=>c[0]===x.path[0])?.[1]].join(' ')).includes(q)).map(x=>x.h));
 }
 if(!main){
  let folders=TEXTBOOK_CLASSES.map(c=>textbookTile(textbookURL(c[0]),c[1],'Bài '+c[2]+' · trang '+c[3]+(c[4].length?' · '+(c[4].length+(c[5]?.length||0)-(c[0]==='giai-bieu'?1:0))+' phân nhóm':''),new Set(entries.filter(x=>x.path[0]===c[0]).map(x=>x.h.id)).size+' vị'));
  let unknown=entries.filter(x=>x.path[0]==='chua-ro').length;
  if(unknown)folders.push(textbookTile(textbookURL('chua-ro'),'Chưa phân nhóm','Dữ liệu chưa đủ căn cứ để phân loại',unknown+' vị'));
  return '<div class="textbook-folders">'+folders.join('')+'</div>';
 }
 if(c&&!sub&&c[4].length){
  let folders=c[4].filter(a=>!(c[0]==='giai-bieu'&&a[0]==='phong-thap')).map(a=>textbookTile(textbookURL(main,a[0]),a[1],a[2]||'Xem các vị thuốc',scoped.filter(x=>x.path[1]===a[0]).length+' vị'));
  for(const [name,targetMain,targetSub] of c[5]||[])folders.push(textbookTile(textbookURL(targetMain,targetSub),name,'Học ở bài '+TEXTBOOK_CLASSES.find(x=>x[0]===targetMain)[2],entries.filter(x=>x.path[0]===targetMain&&x.path[1]===targetSub).length+' vị'));
  const remaining=scoped.filter(x=>x.path[1]==='chua-ro').length;
  if(remaining)folders.push(textbookTile(textbookURL(main,'chua-ro'),'Chưa phân nhóm nhỏ','Có thể chỉnh lại nhóm thuốc',remaining+' vị'));
  return '<div class="textbook-folders">'+folders.join('')+'</div>';
 }
 return textbookCards(scoped.map(x=>x.h));
}
function textbookLibrary(){
 const {main,sub,c}=textbookLocation(),a=c?.[4].find(a=>a[0]===sub),heading=sub?(a?.[1]||'Chưa phân nhóm nhỏ'):main?(c?.[1]||'Chưa phân nhóm'):'Kho dược liệu';
 const crumb=main?'<div class="lesson-breadcrumb"><a href="#library">Kho dược liệu</a> / '+(sub?'<a href="'+textbookURL(main)+'">'+esc(c?.[1]||'Chưa phân nhóm')+'</a> / '+esc(heading):esc(heading))+'</div>':'';
 return crumb+title(esc(heading),main?(c?'Bài '+c[2]+' · Giáo trình Thuốc Y học cổ truyền · trang '+c[3]:'Các vị thuốc cần bổ sung phân loại.'):'Phân loại theo giáo trình Thuốc Y học cổ truyền, Tập 1 – Đại học Y Dược TP.HCM.')+'<div class="book-library-toggle"><button class="'+(!libraryStudyOnly?'primary':'secondary')+'" onclick="libraryStudyOnly=false;render()">Tất cả vị thuốc · '+state.herbs.length+'</button><button class="'+(libraryStudyOnly?'primary':'secondary')+'" onclick="libraryStudyOnly=true;render()">Đang học · '+state.herbs.filter(bookStudyActive).length+'</button></div><div class="toolbar textbook-toolbar"><input id="search" placeholder="'+(main?'Tìm trong nhóm này...':'Tìm bất kỳ vị thuốc hoặc nhóm thuốc...')+'" value="'+esc(search)+'" aria-label="Tìm thuốc"><button class="primary" onclick="editHerb()">＋ Thêm thuốc</button></div><div id="libresults"></div>';
}

/* A single classification source for every study mode; keep stored personal groups intact. */
function textbookPaths(h){
 const paths=h.book?.paths?.length&&!h.bookGroupOverride?h.book.paths:[textbookClass(h)];
 return [...new Map(paths.map(([m,s])=>{const path=m==='giai-bieu'&&s==='phong-thap'?['tru-thap','khu-phong']:[m,s||''];return [path.join('/'),path]})).values()];
}
function textbookPathKey(path){return path[0]+(path[1]?'/'+path[1]:'')}
function namDeckImages(h){return Array.isArray(h.namImages)?h.namImages.filter(src=>h.images?.includes(src)):[]}
function textbookMatches(h,key){if(!key)return true;if(key==='deck-thuoc-nam')return namDeckImages(h).length>0;return textbookPaths(h).some(p=>textbookPathKey(p)===key||p[0]===key)}
function textbookPathLabel(path){
 if(path==='deck-thuoc-nam'||Array.isArray(path)&&path[0]==='deck-thuoc-nam')return 'Thuốc Nam (bộ flashcard)';
 const [m,s]=Array.isArray(path)?path:String(path||'').split('/'),c=TEXTBOOK_CLASSES.find(x=>x[0]===m);
 return s?(c?.[4].find(x=>x[0]===s)?.[1]||'Chưa phân nhóm nhỏ'):(c?.[1]||'Chưa phân nhóm');
}
function textbookFullLabel(h){
 const [m,s]=textbookPaths(h)[0],main=textbookPathLabel([m,'']);
 return s?main+' › '+textbookPathLabel([m,s]):main;
}
function textbookTree(herbs,includeEmpty=false){
 const result=TEXTBOOK_CLASSES.map(c=>{
  const key=c[0],items=herbs.filter(h=>textbookMatches(h,key)),children=c[4].filter(a=>!(key==='giai-bieu'&&a[0]==='phong-thap')).map(a=>({key:key+'/'+a[0],label:a[1],count:herbs.filter(h=>textbookMatches(h,key+'/'+a[0])).length}));
  if(children.length){
   const unknown=items.filter(h=>textbookMatches(h,key+'/chua-ro')).length;
   if(unknown)children.push({key:key+'/chua-ro',label:'Chưa phân nhóm nhỏ',count:unknown});
  }
  return {key,label:c[1],count:items.length,children:includeEmpty?children:children.filter(x=>x.count)};
 });
 const unknown=herbs.filter(h=>textbookMatches(h,'chua-ro')).length;
 if(unknown)result.push({key:'chua-ro',label:'Chưa phân nhóm',count:unknown,children:[]});
 return result.filter(x=>includeEmpty||x.count);
}
function textbookRouteKey(g){
 if(TEXTBOOK_CLASSES.some(c=>g===c[0]||g.startsWith(c[0]+'/'))||g==='chua-ro')return g;
 const raw=String(g||'').toLowerCase().normalize('NFC').trim().replace(/^thuốc /,'');
 const main=TEXTBOOK_CLASSES.find(c=>c[1].toLowerCase().replace(/^thuốc /,'')===raw);
 if(main)return main[0];
 return textbookPathKey(textbookClass({name:'',group:g}));
}
