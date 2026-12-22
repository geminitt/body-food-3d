// Thực phẩm: [id, tên, nhóm, màu]
const FOODS=[
['oi','Ổi','qua','#b7d47a'],['cam','Cam','qua','#f39a2d'],['chanh','Chanh','qua','#c9de55'],['buoi','Bưởi','qua','#f0c96a'],['duadu','Đu đủ','qua','#f28a4b'],['xoai','Xoài','qua','#f6b93b'],['dau_tay','Dâu tây','qua','#ea4f57'],['vietquat','Việt quất','qua','#8d93e0'],['kiwi','Kiwi','qua','#a6bf4f'],['thanhlong','Thanh long','qua','#ea5f96'],['chuoi','Chuối','qua','#f7d84b'],['tao','Táo','qua','#e2574c'],['bo','Quả bơ','qua','#9dbb58'],['cachua','Cà chua','qua','#e9513c'],['duahau','Dưa hấu','qua','#ee6a62'],['gac','Gấc','qua','#f0532d'],
['raumuong','Rau muống','rau','#74b35a'],['caingot','Cải ngọt','rau','#8cc45f'],['caixanh','Cải xanh','rau','#6fae4d'],['caithia','Cải thìa','rau','#9ccc74'],['raungot','Rau ngót','rau','#5c9e4c'],['raubina','Rau bina','rau','#5fa550'],['mongtoi','Mồng tơi','rau','#69a94f'],['rauden','Rau dền','rau','#b04e74'],['suplo','Bông cải xanh','rau','#68a758'],['otchuong','Ớt chuông','rau','#ef5b38'],['bapcai','Bắp cải','rau','#b9d98a'],
['carot','Cà rốt','cu','#f58534'],['bido','Bí đỏ','cu','#f2a03a'],['khoailang','Khoai lang','cu','#d9775a'],['khoaitay','Khoai tây','cu','#d9b777'],
['gaolut','Gạo lứt','ngucoc','#c79a68'],['yenmach','Yến mạch','ngucoc','#dcc08e'],['ngo','Ngô','ngucoc','#f6cb3e'],
['dauphu','Đậu phụ','dau','#f2e6c6'],['daunanh','Đậu nành','dau','#dcc76e'],['dauden','Đậu đen','dau','#a79ab5'],['dauxanh','Đậu xanh','dau','#93b04a'],
['lac','Lạc (đậu phộng)','hat','#cf9557'],['vung','Vừng','hat','#e3d2a5'],['hatdieu','Hạt điều','hat','#e5c48d'],['hatbi','Hạt bí','hat','#a9ba7c'],['oc_cho','Óc chó','hat','#b98a5d'],['huongduong','Hạt hướng dương','hat','#b7a88f'],
['cahoi','Cá hồi','ca','#f58c6e'],['cathu','Cá thu','ca','#8fb3c9'],['canuc','Cá nục','ca','#86a9bd'],['camoi','Cá mòi','ca','#a7bfcb'],['cacom','Cá cơm ăn cả xương','ca','#c2d0d6'],['tom','Tôm','ca','#f48e6a'],['ngao','Ngao, hến','ca','#d8c3a5'],['hau','Hàu','ca','#b9bfc2'],['rongbien','Rong biển','ca','#5b9a78'],
['thitbo','Thịt bò nạc','thit','#d5554d'],['thitlon','Thịt lợn nạc','thit','#ee9a93'],['thitga','Thịt gà','thit','#efc08d'],['gan_dv','Gan động vật','thit','#a94b3f'],['tiet','Tiết','thit','#b3373b'],
['trung','Trứng','trung','#f5cf7c'],
['suatuoi','Sữa tươi','sua','#f4f0e6'],['suachua','Sữa chua','sua','#fbeee3'],['phomai','Phô mai','sua','#f7cf5a'],
['nam','Nấm','nam','#d8bfa2'],
['toi','Tỏi','giavi','#efe4d6'],['gung','Gừng','giavi','#dcae62'],['nghe','Nghệ','giavi','#f0a020'],['muoi_iot','Muối i-ốt','giavi','#ffffff'],['daudn','Dầu đậu nành','giavi','#f2ce54'],['dauoliu','Dầu ô liu','giavi','#c5c04a'],
['nuoc','Nước','uong','#8fd0ea'],['tra','Trà','uong','#a9b45c'],['caphe','Cà phê','uong','#a8744c']];
const GROUPS={qua:'Quả',rau:'Rau',cu:'Củ',ngucoc:'Ngũ cốc',dau:'Đậu đỗ',hat:'Hạt',ca:'Cá và hải sản',thit:'Thịt',trung:'Trứng',sua:'Sữa',nam:'Nấm',giavi:'Gia vị và dầu',uong:'Đồ uống'};
// Bộ phận: n = [chất, vai trò, mức bằng chứng 1-3, thực phẩm]
const PARTS=[
{id:'nao',t:'Não',m:['nao'],az:55,r:'Điều khiển, ghi nhớ, cảm xúc',n:[
 ['Vitamin B12','Giữ vỏ bọc dây thần kinh',3,'ngao gan_dv cathu trung suatuoi thitbo'],
 ['Vitamin B6','Tạo chất dẫn truyền thần kinh',3,'chuoi thitga khoaitay cahoi'],
 ['Choline','Nguyên liệu của acetylcholine',3,'trung gan_dv daunanh suplo'],
 ['Omega-3 (DHA)','Thành phần màng tế bào não',2,'cahoi cathu canuc camoi'],
 ['Chất béo không bão hoà','Tốt cho mạch máu nuôi não',2,'lac hatdieu oc_cho dauoliu'],
 ['Flavonoid','Liên quan tới trí nhớ khi có tuổi',1,'vietquat dau_tay raubina']],w:'Chưa có món nào được chứng minh là ngừa được Alzheimer.'},
{id:'mat',t:'Mắt',m:['mat'],az:28,r:'Thu nhận ánh sáng',n:[
 ['Vitamin A, beta-caroten','Tạo sắc tố võng mạc, nhìn trong tối',3,'gac carot bido khoailang gan_dv trung raungot'],
 ['Kẽm','Đưa vitamin A tới võng mạc',3,'hau thitbo hatbi'],
 ['Lutein, zeaxanthin','Lọc ánh sáng xanh ở điểm vàng',2,'raubina caixanh trung ngo otchuong'],
 ['Omega-3','Thành phần của võng mạc',2,'cahoi cathu canuc']],w:'Caroten cần chút dầu mỡ để hấp thu. Ăn cà rốt không chữa được cận thị.'},
{id:'toc',t:'Tóc và móng',m:['toc','mong'],az:-32,r:'Cấu tạo từ keratin',n:[
 ['Chất đạm','Nguyên liệu tạo keratin',3,'trung cathu thitga dauphu lac'],
 ['Kẽm','Thiếu nặng gây rụng tóc',3,'hau thitbo hatbi vung'],
 ['Sắt','Thiếu sắt có liên quan rụng tóc',2,'thitbo tiet rauden raumuong caingot'],
 ['Biotin','Chỉ có ích khi cơ thể bị thiếu',2,'trung lac khoailang gan_dv'],
 ['Vitamin A','Giúp da đầu tiết dầu; thừa lại gây rụng tóc',2,'khoailang carot caingot']],w:'Rụng tóc nhiều hoặc đột ngột nên đi khám, vì thường không phải do ăn uống.'},
{id:'rang',t:'Răng',m:['rang'],az:18,r:'Nhai và phát âm',n:[
 ['Canxi, phốt-pho','Khoáng chất của men và ngà răng',3,'suatuoi phomai suachua cacom dauphu'],
 ['Fluor','Làm men răng bền với axit',3,'tra nuoc'],
 ['Vitamin C','Giữ nướu khoẻ',3,'oi cam otchuong dau_tay'],
 ['Vitamin D','Giúp hấp thu canxi',3,'cahoi cathu trung nam'],
 ['Rau quả giòn','Kích thích tiết nước bọt',1,'tao carot']],w:'Lượng fluor trong nước tuỳ nơi. Kem đánh răng có fluor vẫn là chính.'},
{id:'giap',t:'Tuyến giáp',m:['giap'],az:20,r:'Điều hoà chuyển hoá',n:[
 ['I-ốt','Nguyên liệu tạo hormone giáp',3,'muoi_iot rongbien cathu tom trung suatuoi'],
 ['Selen','Kích hoạt hormone giáp',3,'canuc tom trung thitga nam'],
 ['Sắt','Cần cho enzyme tạo hormone',2,'thitbo tiet dauden']],w:'Thừa i-ốt cũng gây hại. Người có bệnh tuyến giáp nên hỏi bác sĩ trước khi ăn nhiều rong biển.'},
{id:'phoi',t:'Phổi',m:['phoi'],az:-24,r:'Trao đổi oxy',n:[
 ['Rau quả đa dạng','Người ăn nhiều có chức năng phổi tốt hơn',2,'tao cachua cam suplo carot'],
 ['Vitamin C, E','Chống oxy hoá ở niêm mạc phổi',1,'oi kiwi huongduong hatdieu'],
 ['Omega-3','Liên quan tới giảm viêm',1,'cahoi canuc camoi']],w:'Không khói thuốc quan trọng hơn mọi món ăn. Người hút thuốc không nên uống viên beta-caroten liều cao.'},
{id:'tim',t:'Tim mạch',m:['tim','mau'],az:22,r:'Bơm máu đi khắp cơ thể',n:[
 ['Chất xơ hoà tan','Giúp giảm cholesterol LDL',3,'yenmach dauden dauxanh tao'],
 ['Chất béo không bão hoà','Thay mỡ bão hoà để giảm LDL',3,'lac vung oc_cho bo daudn dauoliu hatdieu'],
 ['Kali','Giúp giữ huyết áp ổn định',3,'chuoi khoailang raumuong raubina bo'],
 ['Ngũ cốc nguyên hạt','Liên quan tới ít bệnh tim hơn',2,'gaolut yenmach ngo'],
 ['Omega-3 từ cá','Ăn cá đều liên quan tới ít bệnh tim hơn',2,'cahoi cathu canuc camoi'],
 ['Đạm đậu nành','Giảm LDL ở mức nhỏ',2,'dauphu daunanh']],w:'Đang uống warfarin: giữ lượng rau lá xanh đều mỗi ngày và hỏi bác sĩ.'},
{id:'mau',t:'Máu',m:['mau','tim'],az:-20,r:'Chở oxy và dinh dưỡng',n:[
 ['Sắt','Thành phần của hồng cầu',3,'tiet thitbo gan_dv ngao rauden dauden raungot'],
 ['Folate','Tạo tế bào máu mới',3,'raubina suplo dauxanh dauden cam'],
 ['Vitamin B12','Tạo hồng cầu',3,'ngao gan_dv thitbo cathu trung'],
 ['Vitamin C','Giúp hấp thu sắt từ thực vật',3,'oi cam chanh otchuong cachua'],
 ['Vitamin K','Giúp đông máu',3,'caixanh mongtoi raungot bapcai']],w:'Trà và cà phê làm giảm hấp thu sắt, nên uống cách bữa ăn. Người mang thai tránh ăn nhiều gan.'},
{id:'miendich',t:'Hệ miễn dịch',m:['miendich'],az:150,r:'Lách, tuyến ức chống nhiễm trùng',n:[
 ['Vitamin C','Hỗ trợ tế bào miễn dịch',3,'oi chanh cam kiwi otchuong'],
 ['Kẽm','Giúp tế bào miễn dịch phát triển',3,'hau thitbo hatbi trung'],
 ['Vitamin D','Điều hoà phản ứng miễn dịch',3,'cahoi cathu trung nam'],
 ['Vitamin A','Giữ hàng rào niêm mạc',3,'carot bido gac gan_dv'],
 ['Chất đạm','Nguyên liệu tạo kháng thể',3,'thitga trung dauphu cathu'],
 ['Lợi khuẩn','Có thể giảm nhẹ cảm lạnh',1,'suachua'],
 ['Hợp chất gia vị','Chủ yếu là nghiên cứu nhỏ',1,'toi gung nghe']],w:'Ăn đủ chất giúp hệ miễn dịch hoạt động bình thường, không làm nó mạnh vượt mức.'},
{id:'gan',t:'Gan',m:['gan'],az:-22,r:'Chuyển hoá và lọc chất',n:[
 ['Choline','Đưa mỡ ra khỏi gan',3,'trung daunanh thitga suplo'],
 ['Cà phê','Người uống đều ít bệnh gan hơn',2,'caphe'],
 ['Chất xơ, ngũ cốc nguyên hạt','Giúp giữ cân, giảm nguy cơ gan nhiễm mỡ',2,'yenmach gaolut dauden bapcai'],
 ['Chất béo không bão hoà','Có thể giảm mỡ gan khi thay mỡ bão hoà',2,'dauoliu cahoi oc_cho bo']],w:'Không có món "giải độc gan" nào được chứng minh. Bớt rượu bia có tác dụng rõ hơn.'},
{id:'tuy',t:'Tuỵ',m:['tuy'],az:24,r:'Tạo insulin, men tiêu hoá',n:[
 ['Ngũ cốc nguyên hạt','Liên quan tới ít tiểu đường típ 2 hơn',2,'gaolut yenmach ngo'],
 ['Chất xơ','Làm đường huyết tăng chậm hơn',3,'dauden dauxanh raumuong suplo oi'],
 ['Magie','Tham gia hoạt động của insulin',2,'hatbi hatdieu raubina vung'],
 ['Cà phê, trà','Liên quan tới ít tiểu đường típ 2 hơn',2,'caphe tra']],w:'Đang dùng thuốc tiểu đường: hỏi bác sĩ trước khi đổi chế độ ăn nhiều.'},
{id:'tieuhoa',t:'Tiêu hoá',m:['tieuhoa'],az:0,r:'Dạ dày, ruột, đại tràng',n:[
 ['Chất xơ','Giúp nhu động ruột đều',3,'raumuong mongtoi khoailang tao duadu dauden yenmach'],
 ['Nước','Giúp chất xơ làm mềm phân',3,'nuoc duahau'],
 ['Sữa chua','Dễ tiêu hơn sữa với người kém lactose',3,'suachua'],
 ['Kiwi','Giảm táo bón trong một số thử nghiệm',2,'kiwi'],
 ['Tinh bột kháng','Nuôi vi khuẩn có lợi',2,'chuoi khoaitay dauxanh'],
 ['Gừng','Giảm buồn nôn trong một số trường hợp',2,'gung']],w:'Tăng chất xơ từ từ và uống đủ nước để khỏi đầy bụng.'},
{id:'than',t:'Thận, bàng quang',m:['than'],az:180,r:'Lọc máu, tạo nước tiểu',n:[
 ['Nước','Làm loãng nước tiểu, ngừa sỏi',3,'nuoc'],
 ['Citrate','Cản tinh thể kết thành sỏi',2,'chanh cam buoi'],
 ['Canxi từ thức ăn','Giữ oxalat lại trong ruột',2,'suatuoi suachua dauphu'],
 ['Rau quả','Kiểu ăn DASH liên quan tới ít sỏi hơn',2,'bapcai tao otchuong duahau']],w:'Người suy thận có thể phải hạn chế nước, kali và đạm. Hãy theo chỉ định của bác sĩ.'},
{id:'xuong',t:'Xương và khớp',m:['xuong'],az:-28,r:'Nâng đỡ và vận động',n:[
 ['Canxi','Khoáng chất chính của xương',3,'suatuoi suachua phomai cacom camoi dauphu caithia caixanh'],
 ['Vitamin D','Giúp hấp thu canxi',3,'cahoi cathu trung nam'],
 ['Chất đạm','Tạo khung xương và sụn',3,'thitga cathu trung dauphu tom'],
 ['Vitamin K','Kích hoạt protein của xương',3,'mongtoi raungot caixanh suplo'],
 ['Vitamin C','Cần để tạo collagen của sụn',3,'oi cam otchuong'],
 ['Omega-3','Có thể giảm đau khi viêm khớp dạng thấp',2,'cahoi canuc camoi']],w:'Nấm chỉ giàu vitamin D khi đã phơi nắng hoặc chiếu UV. Vận động chịu lực cũng cần thiết.'},
{id:'co',t:'Cơ bắp',m:['co'],az:28,r:'Tạo lực và giữ tư thế',n:[
 ['Chất đạm','Xây dựng và sửa sợi cơ',3,'thitga thitbo thitlon trung cathu tom dauphu suatuoi'],
 ['Kali','Giúp cơ co bóp',3,'chuoi khoaitay khoailang bo'],
 ['Magie','Giúp cơ hoạt động bình thường',3,'hatbi hatdieu dauden raubina'],
 ['Canxi','Truyền tín hiệu co cơ',3,'suachua suatuoi cacom'],
 ['Vitamin D','Thiếu gây yếu cơ',3,'cahoi trung nam'],
 ['Tinh bột','Nạp lại năng lượng dự trữ',3,'gaolut khoailang yenmach']],w:'Đạm chỉ giúp tăng cơ rõ khi đi cùng tập kháng lực.'},
{id:'da',t:'Da',m:['da'],az:24,r:'Hàng rào bảo vệ cơ thể',n:[
 ['Vitamin C','Cần để tạo collagen',3,'oi cam chanh otchuong kiwi duadu'],
 ['Vitamin A','Giúp tế bào da đổi mới',3,'carot bido xoai khoailang raungot'],
 ['Chất đạm','Nguyên liệu tạo collagen',3,'trung cathu thitga dauphu'],
 ['Kẽm','Giúp lành vết thương',3,'hau thitbo hatbi'],
 ['Vitamin E','Bảo vệ màng tế bào',3,'huongduong bo lac daudn'],
 ['Lycopen','Giảm nhẹ đỏ da do nắng, không thay kem chống nắng',2,'cachua gac duahau'],
 ['Lợi khuẩn, polyphenol','Dữ liệu trên da còn ít',1,'suachua tra thanhlong']],w:'Chống nắng và không hút thuốc có tác dụng với da rõ hơn từng món ăn.'}];
