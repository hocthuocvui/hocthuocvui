// Consolidation of Ngọc's Google Docs "GIỐNG HÌNH DẠNG", Google Sheets "LƯU Ý",
// and BẢNG QUY KINH THUỐC.pdf. New entries are limited to the existing study list.
window.UNIFIED_REV=1;
window.UNIFIED_PDF='https://drive.google.com/file/d/1XM_A9R87VWSsxpvrhX9zDqbW4ZAj-GcR/view';
window.UNIFIED_NEW=[
{id:'src-tang-chi',name:'Tang chi',group:'Khu phong trừ thấp',part:'Cành non',taste:'Đắng, bình',meridian:'Can',uses:'Khử phong thấp; thông lợi khớp; lợi thủy'},
{id:'src-tang-ky-sinh',name:'Tang ký sinh',group:'Khu phong trừ thấp',part:'Thân, cành, lá',taste:'Đắng, bình',meridian:'Can, Thận',uses:'Trừ phong thấp; bổ Can Thận; mạnh gân cốt; an thai; lợi sữa'},
{id:'src-khuong-hoat',name:'Khương hoạt',group:'Khu phong trừ thấp',part:'Rễ và thân rễ',taste:'Cay, đắng, ôn',meridian:'Can, Thận, Bàng quang',uses:'Trừ phong thấp; chỉ thống; tán phong hàn'},
{id:'src-khuong-hoang',name:'Khương hoàng',group:'Phá huyết',part:'Thân rễ',taste:'Cay, đắng, ôn',meridian:'Can, Tỳ',uses:'Phá huyết; hành khí; chỉ thống; sinh cơ'},
{id:'src-o-duoc',name:'Ô dược',group:'Hành khí giải uất',part:'Rễ',taste:'Cay, ôn',meridian:'Phế, Tỳ, Thận, Bàng quang',uses:'Hành khí chỉ thống; kiện Vị tiêu thực; ôn Thận tán hàn'},
{id:'src-la-lot',name:'Lá lốt',group:'',part:'Lá',taste:'',meridian:'',uses:'',docOnly:true},
{id:'src-hy-thiem',name:'Hy thiêm',group:'Khu phong trừ thấp',part:'Thân, lá, hoa',taste:'Đắng, hàn',meridian:'Can, Thận',uses:'Khu phong trừ thấp; bình Can, tiềm dương; an thần; thanh nhiệt giải độc'},
{id:'src-hoac-huong',name:'Hoắc hương',group:'Hóa thấp hòa Vị',part:'Thân, lá, hoa',taste:'Cay, ôn',meridian:'Phế, Tỳ, Vị',uses:'Phương hương hóa thấp; giải thử; chỉ ẩu'},
{id:'src-xa-tien-tu',name:'Xa tiền tử',group:'Lợi thủy',part:'Hạt',taste:'Ngọt, lương',meridian:'Can, Phế, Thận, Tiểu trường, Bàng quang',uses:'Lợi thủy thông lâm; thanh Can minh mục'},
{id:'src-ke-dau-ngua',name:'Ké đầu ngựa',group:'Khu phong trừ thấp',part:'Quả',taste:'Cay, đắng, ôn',meridian:'Phế',uses:'Trừ phong thấp; tiêu độc; tán phong; thông Tỵ khiếu'}
];
// Newest user-authored body-part descriptions, with explicit previous PDF wording retained as notes.
window.UNIFIED_PARTS={
'Ma hoàng':{part:'Toàn thân bỏ rễ và đốt',older:'Thân (PDF)'},
'Đạm trúc diệp':{part:'Toàn cây bỏ rễ',older:'Thân, lá (PDF)'},
'Long đởm thảo':{part:'Rễ và thân rễ',older:'Rễ (PDF)'},
'Cỏ mực':{part:'Toàn cây trên mặt đất',older:'Thân, lá, hoa (PDF)'},
'Diệp hạ châu':{part:'Toàn thân',older:'Thân (PDF)'},
'Nhân trần':{part:'Thân, cành, lá, hoa',older:''}
};
window.UNIFIED_NOTES={
'Tang chi':'CÙNG TÊN: Cành non; đắng bình; Can; thông lợi khớp, lợi thủy.',
'Tang ký sinh':'CÙNG TÊN: Thân cành; Can, Thận; mạnh gân cốt, bổ Can Thận; lợi sữa, an thai. PDF ghi thân, cành, lá.',
'Tang diệp':'CÙNG TÊN: Lá; đắng, ngọt, hàn; Can, Phế; thanh Phế chỉ khái, thanh Can minh mục.',
'Đạm trúc diệp':'CÙNG TÊN: Toàn cây bỏ rễ; nhạt, ngọt, hàn; Tâm, Phế, Tiểu trường; lợi tiểu, trừ phiền nhiệt.',
'Khương hoạt':'CÙNG TÊN / CÙNG BỘ PHẬN DÙNG: Rễ và thân rễ; cay, đắng, ôn; Can, Thận, Bàng quang; tán phong hàn, chỉ thống.',
'Khương hoàng':'CÙNG TÊN: Thân rễ; Can, Tỳ; lợi mật, lợi niệu, chỉ thống. PDF ghi công dụng phá huyết, hành khí, chỉ thống, sinh cơ; giữ cả hai cách ghi để đối chiếu.',
'Bạch tật lê':'CÙNG TÊN: Quả; cay, đắng, ấm, độc; Phế, Can; minh mục, chỉ dương. PDF ghi “hơi độc”; giữ nguyên mức ghi trong PDF.',
'Bạch chỉ':'CÙNG TÊN: Rễ; cay ấm; Phế, Vị, Đại trường; bài nùng.',
'Ma hoàng':'CÙNG TÊN: Toàn thân bỏ rễ và đốt; cay, ấm, đắng; Phế, Bàng quang; thông khí.',
'Thăng ma':'CÙNG TÊN: Thân rễ; cay, hơi ngọt, hơi hàn; Phế, Tỳ, Vị, Đại trường; thăng dương khí, thấu chẩn. PDF ghi “hàn”; giữ khác biệt để đối chiếu.',
'Uy linh tiên':'CÙNG BỘ PHẬN DÙNG: Rễ và thân rễ; khu phong trừ thấp.',
'Tế tân':'CÙNG BỘ PHẬN DÙNG: Rễ và thân rễ; tân ôn giải biểu. PDF ghi Rễ.',
'Long đởm thảo':'CÙNG BỘ PHẬN DÙNG: Rễ và thân rễ; thanh nhiệt táo thấp.',
'Cỏ mực':'CÙNG BỘ PHẬN DÙNG: Toàn cây trên mặt đất; thanh nhiệt lương huyết.',
'Diệp hạ châu':'CÙNG BỘ PHẬN DÙNG: Toàn thân.'
};
window.UNIFIED_MNEMONICS={
'Kim anh':'Mẹo của Ngọc: tên các bạn thì ngọt (Quế chi, Trúc diệp, Kim ngân, Kim anh).',
'Quế chi':'Mẹo của Ngọc: nhóm phát tán phong hàn cay, ấm; Quế chi thêm vị ngọt.',
'Đạm trúc diệp':'Mẹo của Ngọc: liên tưởng chữ Diệp với ngọt, hàn; kiểm tra ngoại lệ theo từng vị.',
'Kim ngân hoa':'Mẹo của Ngọc: tên có chữ Kim Ngân gợi vị ngọt.',
'Thảo quả':'Mẹo bảng của Ngọc: Thảo quả – triệt ngược.',
'Mạn kinh tử':'Mẹo bảng của Ngọc: cay, đắng, hơi hàn (ngoại lệ trong nhóm cay đắng thường ấm); thanh Can minh mục.',
'Thăng ma':'Mẹo bảng của Ngọc: cay, ngọt, hàn; xem chính xác tính vị và sự khác biệt nguồn trong hồ sơ.',
'Ma hoàng':'Mẹo bảng của Ngọc: phát tán phong hàn cay ấm, Ma hoàng thêm đắng.',
'Kinh giới':'Mẹo bảng của Ngọc: phát tán phong hàn cay ấm, Kinh giới hơi đắng.',
'Ngưu bàng tử':'Mẹo bảng của Ngọc: ghép Ngưu bàng tử với Thuyền thoái – thấu chẩn, thanh nhiệt, giải độc.',
'Thuyền thoái':'Mẹo bảng của Ngọc: ghép Thuyền thoái với Ngưu bàng tử – thấu chẩn, thanh nhiệt, giải độc.'
};
