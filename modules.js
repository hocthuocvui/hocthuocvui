'use strict';
// Three main learning folders, each with nested pages. Legacy hashes still work.
const MODULES=[
 {id:'thuoc',name:'Thuốc YHCT',icon:'✿',image:'images/Anh_17.jpg',description:'Nhận diện, học lý thuyết và luyện thi thực hành dược liệu.',items:[
   ['library','▤','Kho dược liệu','Hồ sơ từng vị thuốc, ảnh mẫu, nhóm công dụng.'],
   ['station','◷','Chạy trạm','Thi thực hành mỗi trạm 60 giây.'],
   ['compare','◫','So sánh dược liệu','Phân khu hạt, lá, thân, rễ và các dạng dễ nhầm.'],
   ['mnemonic','♡','Mẹo nhớ','Mẹo chung từng nhóm và liên tưởng từng vị.'],
   ['flash','▣','Flashcard','Lật thẻ và tự đánh giá mức độ nhớ.'],
   ['recognize','◎','Thi nhận diện','Nhìn ảnh mẫu thực hành và nhập tên vị thuốc.'],
   ['theory','✎','Trả bài lý thuyết','Ôn bộ phận dùng, tính vị, quy kinh, công dụng.']
 ]},
 {id:'phuong-te',name:'Phương tễ',icon:'▤',description:'Học các bài thuốc, thành phần và cách phối ngũ.',items:[
   ['formulas','▤','Kho phương tễ','Tra cứu từng bài thuốc và liên kết với dược liệu.'],
   ['formulagroups','◫','Nhóm công dụng','Học các phương thuốc theo nhóm và phân nhóm công dụng.']
 ]},
 {id:'kho-thuoc',name:'Kho thuốc',icon:'▥',description:'Thư mục Thuốc Nam và Thuốc Bắc, phân loại theo nhóm chính và nhóm nhỏ.',items:[
   ['nam','✿','Thuốc Nam','Ảnh dược liệu và nhóm công dụng theo thuốc Nam.'],
   ['bac','▤','Thuốc Bắc','Ảnh dược liệu và nhóm công dụng theo thuốc Bắc.']
 ]}
];
function moduleParent(p){const leaf=p==='herb'||p==='herbgroup'?'library':p==='formula'?'formulas':p==='formulagroup'?'formulagroups':p==='catalogpending'?'kho-thuoc':p;return {leaf,module:MODULES.find(m=>m.id===leaf||m.items.some(t=>t[0]===leaf))}}
function renderNavigation(){
 const {leaf,module}=moduleParent(page);
 const name=page==='herb'?'Bài học vị thuốc':page==='herbgroup'?'Tổng quan nhóm thuốc':page==='formula'?'Bài phương tễ':page==='formulagroup'?'Nhóm phương tễ':module?.items.find(t=>t[0]===leaf)?.[2]||module?.name||nav.find(n=>n[0]===page)?.[2]||'Tổng quan';
 $('#crumb').innerHTML=module&&leaf!==module.id?'<a href="#'+module.id+'">'+esc(module.name)+'</a><span class="crumb-sep"> / </span><span>'+esc(name)+'</span>':esc(name);
 $('#nav').innerHTML='<a href="#home" class="nav-home '+(page==='home'?'active':'')+'" '+(page==='home'?'aria-current="page"':'')+'><span class="navicon">⌂</span>Tổng quan</a>'+MODULES.map(m=>{const opened=module?.id===m.id;return '<div class="module-nav"><a href="#'+m.id+'" class="module-nav-main '+(opened?'open-module':'')+' '+(page===m.id?'active':'')+'" '+(page===m.id?'aria-current="page"':'')+'><span class="navicon">'+m.icon+'</span><span>'+esc(m.name)+'</span><span class="module-caret" aria-hidden="true">'+(opened?'▾':'›')+'</span></a>'+(opened?'<div class="module-nav-children">'+m.items.map(([id,ico,title])=>'<a href="#'+id+'" class="'+(leaf===id?'active':'')+'" '+(leaf===id?'aria-current="page"':'')+'><span class="navicon">'+ico+'</span>'+esc(title)+'</a>').join('')+'</div>':'')+'</div>'}).join('')+'<div class="nav-utility"><a href="#stats" class="'+(page==='stats'?'active':'')+'"><span class="navicon">▥</span>Tiến độ</a><a href="#settings" class="'+(page==='settings'?'active':'')+'"><span class="navicon">⚙</span>Dữ liệu &amp; sao lưu</a></div>';
 const btn=$('#headerAction');if(module?.id==='phuong-te'){btn.textContent='＋ Thêm phương thuốc';btn.onclick=()=>editFormula();btn.hidden=false}else if(['stats','settings'].includes(page)){btn.hidden=true}else{btn.textContent='＋ Thêm vị thuốc';btn.onclick=()=>editHerb();btn.hidden=false}
}
function submoduleTiles(m){return '<div class="module-tiles">'+m.items.map(([id,ico,t,d])=>'<a class="module-tile" href="#'+id+'"><span class="module-tile-icon">'+ico+'</span><div><h3>'+esc(t)+'</h3><p>'+esc(d)+'</p></div></a>').join('')+'</div>'}
function modulePage(id){const m=MODULES.find(m=>m.id===id);return '<div class="lesson-breadcrumb"><a href="#home">Tổng quan</a> / '+esc(m.name)+'</div><div class="module-heading"><span class="module-heading-icon">'+m.icon+'</span><div><h2>'+esc(m.name)+'</h2><p>'+esc(m.description)+'</p></div></div>'+submoduleTiles(m)+(id==='thuoc'?statCards():id==='kho-thuoc'?catalogPendingCard():'')}
function moduleHome(){
 return '<div class="module-welcome"><div><h1>Bản Thảo của Ngọc</h1><p>Chọn học phần để tiếp tục ôn tập.</p></div><div class="module-welcome-samples"><img src="images/Anh_17.jpg" alt="Mẫu lá"><img src="images/Anh_09.jpg" alt="Mẫu rễ cắt lát"></div></div><div class="module-cards">'+MODULES.map(m=>'<a class="module-folder" href="#'+m.id+'"><span class="folder-tab"></span><span class="folder-icon">'+m.icon+'</span><h2>'+esc(m.name)+'</h2><p>'+esc(m.description)+'</p><div class="folder-items">'+m.items.slice(0,4).map(i=>'<span>'+esc(i[2])+'</span>').join('')+(m.items.length>4?'<span>+ '+(m.items.length-4)+' mục</span>':'')+'</div><span class="folder-open">Mở học phần</span></a>').join('')+'</div><h2 class="module-progress-title">Tiến độ của Ngọc</h2>'+statCards();
}
function formulaGroupsPage(){const gs=[...new Set(allFormulas().map(f=>f.group||'Chưa phân nhóm'))].sort((a,b)=>a.localeCompare(b,'vi'));return title('Nhóm công dụng phương tễ','Chọn nhóm để xem các phân nhóm và bài thuốc liên quan.')+'<div class="module-tiles">'+gs.map(g=>{const fs=allFormulas().filter(f=>(f.group||'Chưa phân nhóm')===g);const sub=[...new Set(fs.map(f=>f.subgroup).filter(Boolean))];return '<a class="module-tile" href="#formulagroup/'+encodeURIComponent(g)+'"><span class="module-tile-icon">▤</span><div><h3>'+esc(g)+'</h3><p>'+fs.length+' bài phương tễ · '+esc(sub.join(' · ')||'Chưa có phân nhóm')+'</p></div></a>'}).join('')+'</div>'+(!gs.length?'<div class="emptymsg">Chưa có bài phương thuốc.</div>':'')}
function formulaGroupPage(){const fs=allFormulas().filter(f=>(f.group||'Chưa phân nhóm')===routeParam);const sub=[...new Set(fs.map(f=>f.subgroup||'Chưa phân nhóm'))];return '<div class="lesson-breadcrumb"><a href="#phuong-te">Phương tễ</a> / <a href="#formulagroups">Nhóm công dụng</a></div>'+title(esc(routeParam),fs.length+' bài thuốc')+sub.map(g=>'<section class="formula-section"><h3>'+esc(g)+'</h3><div class="formula-grid">'+fs.filter(f=>(f.subgroup||'Chưa phân nhóm')===g).map(formulaCard).join('')+'</div></section>').join('')+(!fs.length?'<div class="emptymsg">Chưa có bài trong nhóm.</div>':'')}
