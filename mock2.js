/* HSK 3.0 Level 2 mock tests. The structure follows the official Level 2 sample paper, HSK（二级）样卷, from chinesetest.cn:
   listening 25 (L1 to L5), reading 25 (R1 to R5), writing 10 (W1, W2). Every question here is original.
   One question a line, fields split by |, lists by ; and the last three fields are grammar, topic and the explanation.
   L1 sentence|vi|pictures|answer      L2, L3 dialogue|vi|answer (pictures: L2P, L3P)      L4, L5 dialogue|vi|question|vi|options|vi|answer
   R1 sentence|vi|answer (R1P)      R2 sentence|vi|answer (words: R2B)      R3, R4 sentence|vi|answer (sentences: R3O, R4O)      R5 text|vi|question|vi|options|vi|answer
   W1 word|vi|which character, its layout and the part that is shown (_ is the missing part)|answer (parts: W1B)      W2 sentence|vi|the missing character
   A line ending in E is the example of its part. Do not reorder: saved attempts keep only the answers. */
const MOCK2_EXAMPLES = `
L1E|我每天走路去学校。|Mỗi ngày tôi đi bộ đến trường.|manwalk;bus;metro|A
L4E|女：你要喝茶还是咖啡？;男：我喝咖啡，谢谢。|Bạn muốn uống trà hay cà phê?;Tôi uống cà phê, cảm ơn.|男的想喝什么？|Người nam muốn uống gì?|水;茶;咖啡|nước;trà;cà phê|C
R5E|我姐姐很喜欢运动，她每天早上都跑步。|Chị tôi rất thích thể thao, sáng nào chị cũng chạy bộ.|姐姐每天早上做什么？|Mỗi sáng chị làm gì?|跑步;打球;游泳|chạy bộ;chơi bóng;bơi|A
W2E|今天天气很（）。|Hôm nay thời tiết rất đẹp.|好`;
const MOCK2_TESTS = [`
L1|我弟弟喜欢打篮球。|Em trai tôi thích chơi bóng rổ.|swim;basketball;soccer|B|xiang|sport|篮球 là bóng rổ. Hình C là bóng đá (足球).
L1|他坐地铁去上班。|Anh ấy đi tàu điện ngầm đi làm.|metro;bus;taxi|A||trans|地铁 là tàu điện ngầm. Xe buýt là 公交车.
L1|奶奶在洗苹果。|Bà nội đang rửa táo.|washhands;eating;washapple|C|prog|daily|洗 là rửa, 苹果 là táo. Hình A là rửa tay (洗手).
L1|明天是晴天。|Ngày mai trời nắng.|sun;cloud;rain|A||weather|晴 là trời nắng, 阴 là trời âm u.
L1|这条黑色的裤子很长。|Cái quần màu đen này rất dài.|bagblack;pantsblack;pantswhite|B|mw|shop|条 là lượng từ của quần, 黑色 là màu đen.
L2P|coffee;birds;headache;flowers;dance;exam
L2E|女：你看，那里有两只鸟。;男：真漂亮！|Bạn xem, ở đó có hai con chim.;Đẹp thật!|B
L2|男：生日快乐！这些花送给你。;女：谢谢，我很喜欢。|Sinh nhật vui vẻ! Tặng bạn những bông hoa này.;Cảm ơn, tôi rất thích.|D|two|social|送给你 là tặng bạn, 花 là hoa.
L2|女：你跳舞跳得真好！;男：我从小就学跳舞。|Bạn nhảy đẹp thật!;Tôi học nhảy từ nhỏ.|E|de2|sport|跳舞 là nhảy múa. 得 nối động từ với lời khen.
L2|男：你为什么喝咖啡？;女：我太累了，还要工作。|Vì sao bạn uống cà phê?;Tôi mệt quá, còn phải làm việc.|A|yinwei|work|喝咖啡 là uống cà phê.
L2|女：昨天的考试怎么样？;男：题不多，我都会做。|Bài thi hôm qua thế nào?;Câu hỏi không nhiều, tôi đều biết làm.|F|zenme|school|考试 là bài thi, 题 là câu hỏi.
L2|男：你怎么了？;女：我头疼，不想吃东西。|Bạn sao thế?;Tôi đau đầu, không muốn ăn gì.|C|topicS|health|头疼 là đau đầu.
L3P|fish;door;bed;gift;swim
L3|女：谁在门口？;男：是你姐姐，我去开门。|Ai ở cửa thế?;Là chị bạn, tôi đi mở cửa.|B|wh|daily|门口 là cửa ra vào, 开门 là mở cửa.
L3|男：都九点了，你怎么还在床上？;女：今天我休息。|Đã chín giờ rồi, sao bạn vẫn ở trên giường?;Hôm nay tôi nghỉ.|C|doule|daily|在床上 là ở trên giường.
L3|女：这条鱼真大！;男：我们中午吃鱼吧。|Con cá này to thật!;Trưa nay chúng ta ăn cá đi.|A|mw|food|鱼 là cá, lượng từ là 条.
L3|男：你一周游几次泳？;女：两次，我游得很慢。|Một tuần bạn bơi mấy lần?;Hai lần, tôi bơi rất chậm.|E|ci|sport|游泳 là bơi. Có thể tách ra: 游几次泳.
L3|女：这是什么？;男：是送给你的，快打开看看。|Đây là gì?;Là tặng bạn đấy, mau mở ra xem.|D|vv|social|送给你的 là đồ tặng bạn, tức món quà.
L4|男：你下班怎么回家？;女：我走路回去，我家很近。|Tan làm bạn về nhà bằng gì?;Tôi đi bộ về, nhà tôi rất gần.|女的怎么回家？|Người nữ về nhà bằng gì?|走路;打车;坐地铁|đi bộ;bắt taxi;đi tàu điện ngầm|A|zenme|trans|走路回去 là đi bộ về.
L4|女：先生，您要点儿什么？;男：一碗面，一杯绿茶。|Thưa anh, anh dùng gì?;Một bát mì, một cốc trà xanh.|他们可能在哪儿？|Họ có thể đang ở đâu?|机场;饭馆;教室|sân bay;quán ăn;phòng học|B|keneng|food|Gọi mì và trà thì đang ở 饭馆 (quán ăn).
L4|男：今天比昨天冷。;女：是啊，外面还下雪了。|Hôm nay lạnh hơn hôm qua.;Đúng vậy, bên ngoài còn có tuyết nữa.|今天天气怎么样？|Hôm nay thời tiết thế nào?|很热;下雨了;很冷|rất nóng;mưa rồi;rất lạnh|C|bi|weather|A 比 B 冷 là A lạnh hơn B.
L4|女：你的新手表真好看。;男：是我妻子送我的。|Đồng hồ mới của bạn đẹp thật.;Vợ tôi tặng tôi đấy.|手表是谁送的？|Đồng hồ là ai tặng?|他妈妈;他妻子;他朋友|mẹ anh ấy;vợ anh ấy;bạn anh ấy|B|shide|family|妻子 là vợ.
L4|男：电影几点开始？;女：七点半，还有十分钟。|Phim mấy giờ bắt đầu?;Bảy giờ rưỡi, còn mười phút nữa.|现在几点？|Bây giờ mấy giờ?|七点二十;七点半;七点四十|bảy giờ hai mươi;bảy giờ rưỡi;bảy giờ bốn mươi|A|dian|time|7 giờ rưỡi bớt 10 phút là 7 giờ 20.
L5|女：你在找什么？;男：我的书包不见了。;女：是不是在教室里？;男：对，我忘了拿。|Bạn đang tìm gì?;Cặp sách của tôi không thấy đâu.;Có phải ở trong lớp không?;Đúng rồi, tôi quên cầm.|书包可能在哪儿？|Cặp sách có thể ở đâu?|家里;车上;教室里|ở nhà;trên xe;trong lớp|C|zai|school|Người nữ đoán 在教室里, người nam nói 对.
L5|男：星期六你有时间吗？;女：有，什么事？;男：我们一起去踢足球吧。;女：好，我还没踢过呢。|Thứ Bảy bạn có thời gian không?;Có, chuyện gì thế?;Chúng ta cùng đi đá bóng đi.;Được, tôi chưa đá bao giờ.|他们星期六要做什么？|Thứ Bảy họ sẽ làm gì?|踢足球;看电影;打篮球|đá bóng;xem phim;chơi bóng rổ|A|yiqi|sport|一起去踢足球 là cùng đi đá bóng.
L5|女：这两个包，你觉得哪个好？;男：红色的好看，但是太贵了。;女：那我买白色的吧。;男：好，白色的也不错。|Hai cái túi này, bạn thấy cái nào đẹp?;Cái màu đỏ đẹp, nhưng đắt quá.;Vậy tôi mua cái màu trắng nhé.;Được, cái màu trắng cũng khá đẹp.|女的要买什么颜色的包？|Người nữ sẽ mua túi màu gì?|红色;白色;黑色|màu đỏ;màu trắng;màu đen|B|suiran|shop|Màu đỏ đắt nên người nữ chọn 白色 (màu trắng).
L5|男：你学了几年汉语了？;女：一年多了。;男：你说得真不错！;女：谢谢，但是我写得不太好。|Bạn học tiếng Trung mấy năm rồi?;Hơn một năm rồi.;Bạn nói khá thật!;Cảm ơn, nhưng tôi viết không giỏi lắm.|女的觉得自己什么不太好？|Người nữ thấy mình kém gì?|说汉语;听汉语;写汉字|nói tiếng Trung;nghe tiếng Trung;viết chữ Hán|C|de2|school|写得不太好 là viết không giỏi lắm.
L5|女：喂，你到哪儿了？;男：我还在路上，车太多了。;女：没关系，我们等你。;男：好，我十分钟就到。|A lô, bạn đến đâu rồi?;Tôi vẫn trên đường, xe đông quá.;Không sao, chúng tôi đợi bạn.;Được, mười phút nữa tôi đến.|男的现在在哪儿？|Người nam bây giờ ở đâu?|家里;路上;车站|ở nhà;trên đường;bến xe|B|jiu|trans|还在路上 là vẫn còn trên đường.
R1P|redbag;grandpa;bus;run;notebookpen;hotel
R1E|他正在路上跑步。|Anh ấy đang chạy bộ trên đường.|D
R1|我买了一个本子和一支笔。|Tôi đã mua một quyển vở và một cây bút.|E|mw|school|本子 là quyển vở, 笔 là bút.
R1|爷爷今年八十岁了，身体还很好。|Ông nội năm nay 80 tuổi rồi, vẫn còn khỏe.|B|sui|family|爷爷 là ông nội.
R1|公交车来了，我们上车吧。|Xe buýt đến rồi, chúng ta lên xe đi.|C|ba|trans|公交车 là xe buýt.
R1|你看，这个红色的包怎么样？|Bạn xem, cái túi màu đỏ này thế nào?|A|zenme|shop|红色 là màu đỏ, 包 là túi.
R1|我们住的酒店就在前面。|Khách sạn chúng tôi ở ngay phía trước.|F|phrase|place|酒店 là khách sạn.
R2B|懂;离;帮忙;最;准备;颜色|hiểu;cách;giúp đỡ;nhất;chuẩn bị;màu sắc
R2E|三个孩子里，他（）高。|Trong ba đứa trẻ, cậu ấy cao nhất.|D
R2|我家（）学校很远。|Nhà tôi cách trường rất xa.|B|li|place|A 离 B 远 nói khoảng cách giữa hai nơi.
R2|老师说的话，你听（）了吗？|Lời cô giáo nói, bạn nghe hiểu chưa?|A|result|school|听懂 là nghe hiểu.
R2|你喜欢什么（）的衣服？|Bạn thích quần áo màu gì?|F|phrase|shop|什么颜色 là màu gì.
R2|谢谢你来（），你真好！|Cảm ơn bạn đến giúp, bạn tốt thật!|C||social|来帮忙 là đến giúp.
R2|A：明天的考试你（）好了吗？;B：好了，没问题。|Bài thi ngày mai bạn chuẩn bị xong chưa?;Xong rồi, không vấn đề gì.|E|result|school|准备好 là chuẩn bị xong.
R3O|我想给妈妈买一件衣服。;对不起，我不知道。;这是我丈夫。;他忘了吃早饭。;你可以坐地铁去。;快进来，外面太冷了。|Tôi muốn mua cho mẹ một chiếc áo.;Xin lỗi, tôi không biết.;Đây là chồng tôi.;Anh ấy quên ăn sáng.;Bạn có thể đi tàu điện ngầm.;Mau vào đây, bên ngoài lạnh quá.
R3E|请问，这个字怎么读？|Xin hỏi, chữ này đọc thế nào?|B
R3|去机场怎么走最快？|Đi ra sân bay cách nào nhanh nhất?|E|zui|trans|Hỏi cách đi, câu E gợi ý đi tàu điện ngầm.
R3|介绍一下，他姓张。|Giới thiệu một chút, anh ấy họ Trương.|C|jiao|family|Đang giới thiệu người: 这是我丈夫.
R3|谁在外面？是小月吗？|Ai ở ngoài đấy? Tiểu Nguyệt à?|F|dir|daily|Người ở ngoài được mời 进来 (vào đây).
R3|下个星期是她的生日。|Tuần sau là sinh nhật mẹ.|A|gei|shop|她 ở đây là 妈妈, nên muốn mua quà.
R3|因为他今天起床太晚了。|Vì hôm nay anh ấy dậy rất muộn.|D|yinwei|daily|Dậy muộn nên quên ăn sáng.
R4O|没有，我是第一次来。;三楼，左边第二间。;一天三次，一次一片。;我也觉得，我们走吧。;不，这是我自己画的。|Chưa, đây là lần đầu tôi đến.;Tầng ba, phòng thứ hai bên trái.;Một ngày ba lần, mỗi lần một viên.;Tôi cũng thấy vậy, chúng ta đi thôi.;Không, đây là tôi tự vẽ.
R4|王老师在哪个教室？|Thầy Vương ở phòng học nào?|B|wh|place|哪个教室 hỏi nơi chốn: tầng ba, bên trái.
R4|这个药怎么吃？|Thuốc này uống thế nào?|C|zenme|health|Cách uống thuốc: ngày ba lần.
R4|你来过北京吗？|Bạn từng đến Bắc Kinh chưa?|A|guo|travel|过 hỏi đã từng chưa. 第一次 là lần đầu.
R4|这张画是买的吗？|Bức tranh này là mua à?|E|shide|daily|自己画的 là tự vẽ.
R4|这个电影真没意思。|Bộ phim này chán thật.|D||daily|Người kia đồng ý (也觉得) và rủ đi về.
R5|我们家旁边新开了一家饭馆，菜很好吃，也不贵，所以每天人都很多。|Cạnh nhà chúng tôi mới mở một quán ăn, món ngon, lại không đắt, nên ngày nào cũng đông.|那家饭馆：|Quán ăn đó:|菜很贵;人很多;离家很远|món rất đắt;rất đông người;xa nhà|B|yinwei|food|Trong bài có 每天人都很多.
R5|妹妹今年上高中了，她每天七点就出门，晚上六点回来。|Em gái năm nay lên trung học phổ thông, mỗi ngày 7 giờ đã ra khỏi nhà, 6 giờ tối về.|妹妹几点回家？|Em gái mấy giờ về nhà?|七点;八点;六点|bảy giờ;tám giờ;sáu giờ|C|jiu|time|七点 là giờ đi, 六点 là giờ về.
R5|虽然今天下雨，但是爸爸还是去跑步了。他说运动对身体好。|Tuy hôm nay mưa nhưng bố vẫn đi chạy bộ. Bố nói thể thao tốt cho sức khỏe.|爸爸觉得运动：|Bố thấy vận động:|对身体好;很累;没意思|tốt cho sức khỏe;rất mệt;chán|A|suiran|sport|对身体好 là tốt cho sức khỏe.
R5|小李，你下来的时候，请帮我拿一下桌子上的书，红色的那本。|Tiểu Lý, lúc bạn xuống đây, làm ơn cầm giúp tôi quyển sách trên bàn, quyển màu đỏ.|说话人让小李拿什么？|Người nói nhờ Tiểu Lý lấy gì?|手机;一本书;红色的包|điện thoại;một quyển sách;túi màu đỏ|B|rang|daily|拿书 là lấy sách. 红色的那本 chỉ quyển sách, không phải túi.
R5|我从小就喜欢画画儿，现在我是一名老师，教孩子们画画儿。|Tôi thích vẽ từ nhỏ, bây giờ tôi là giáo viên, dạy trẻ em vẽ.|说话人做什么工作？|Người nói làm nghề gì?|医生;学生;老师|bác sĩ;học sinh;giáo viên|C||work|一名老师 là một giáo viên.
W1B|女;木;人;口;田;讠
W1E|你们|các bạn|1⿰_门|C
W1|妈妈|mẹ|0⿰_马|A||family|妈 = 女 (phụ nữ) + 马 (mǎ, cho âm).
W1|说话|nói chuyện|0⿰_兑|F||school|说 có bộ 讠 (lời nói).
W1|男人|đàn ông|0⿱_力|E||family|男 = 田 (ruộng) + 力 (sức): người làm ruộng.
W1|喝茶|uống trà|0⿰_曷|D||food|喝 có bộ 口 (miệng).
W1|茶杯|cốc trà|1⿰_不|B||food|杯 có bộ 木 (gỗ).
W2|你叫什么（）字？|Bạn tên là gì?|名|jiao|info|名字 là tên. 名 = 夕 trên, 口 dưới.
W2|我（）喜欢喝红茶。|Tôi rất thích uống hồng trà.|很|hen|food|很 là rất, có bộ 彳.
W2|他是中（）人。|Anh ấy là người Trung Quốc.|国||info|中国 là Trung Quốc. 国 = 囗 bao quanh 玉.
W2|姐姐（）大学工作。|Chị gái làm việc ở trường đại học.|在|zai|work|在 đứng trước nơi chốn.
W2|今（）星期五。|Hôm nay thứ Sáu.|天|date|date|今天 là hôm nay.`,`
L1|这个女孩儿在画画儿。|Cô bé này đang vẽ.|girldraw;girlsleepy;dance|A|prog|sport|画画儿 là vẽ tranh.
L1|桌子上有一个手表。|Trên bàn có một cái đồng hồ đeo tay.|phonetable;watchtable;booktable|B|thereis|daily|手表 là đồng hồ đeo tay, 手机 là điện thoại.
L1|他们七点吃晚饭。|Họ ăn tối lúc 7 giờ.|clock6;clock730;clock7|C|time|time|七点 là 7 giờ đúng. Hình B là 七点半.
L1|小猫在床上睡觉。|Con mèo nhỏ ngủ trên giường.|catbed;catundertable;dogchair|A|zai|daily|在床上 là ở trên giường.
L1|请往左走。|Xin đi về bên trái.|arrowright;arrowup;arrowleft|C|wang|place|左 là trái, 右 là phải.
L2P|luggage;bubbletea;soccer;bagwhite;pharmacy;grandma
L2E|男：你要去旅游吗？;女：对，我明天出国。|Bạn sắp đi du lịch à?;Đúng, ngày mai tôi ra nước ngoài.|A
L2|女：你每天都喝奶茶吗？;男：不，一周喝一次。|Ngày nào bạn cũng uống trà sữa à?;Không, một tuần uống một lần.|B|mei|food|奶茶 là trà sữa.
L2|男：你奶奶多大了？;女：七十五了，她爱笑。|Bà nội bạn bao nhiêu tuổi rồi?;75 rồi, bà hay cười.|F|duo|family|奶奶 là bà nội.
L2|女：你踢得真好！踢了几年了？;男：小时候就开始踢了。|Bạn đá giỏi thật! Đá mấy năm rồi?;Hồi nhỏ đã bắt đầu đá rồi.|C|dur|sport|踢 là đá, ở đây là đá bóng.
L2|男：请问，这个药多少钱？;女：二十八块，一天吃两次。|Xin hỏi, thuốc này bao nhiêu tiền?;28 tệ, một ngày uống hai lần.|E|kuai|health|Mua thuốc ở 药店 (hiệu thuốc).
L2|女：你觉得这个白色的包好看吗？;男：好看，但是太小了。|Bạn thấy cái túi màu trắng này đẹp không?;Đẹp, nhưng nhỏ quá.|D|tai|shop|白色的包 là túi màu trắng.
L3P|tired;meat;brokenlaptop;umbrella;familyphoto
L3|男：你的电脑怎么了？;女：坏了，不能上网了。|Máy tính của bạn sao thế?;Hỏng rồi, không lên mạng được nữa.|C|newle|daily|电脑坏了 là máy tính hỏng.
L3|女：这是你的家人吗？;男：对，旁边这位是我爷爷。|Đây là người nhà bạn à?;Đúng, người bên cạnh này là ông nội tôi.|E|mw|family|家人 là người nhà.
L3|男：外面阴天了，可能会下雨。;女：那你拿着这个吧。|Bên ngoài âm u rồi, có thể sẽ mưa.;Vậy bạn cầm cái này đi.|D|keneng|weather|Trời sắp mưa thì cần mang ô.
L3|女：你今天怎么这么累？;男：昨天晚上我只睡了四个小时。|Sao hôm nay bạn mệt thế?;Tối qua tôi chỉ ngủ bốn tiếng.|A|dur|health|累 là mệt. Ngủ ít nên mệt.
L3|男：晚上我们吃什么？;女：我买了肉，在家做吧。|Tối nay chúng ta ăn gì?;Tôi mua thịt rồi, nấu ở nhà đi.|B|ba|food|肉 là thịt.
L4|女：你怎么不吃了？;男：我吃完了，不想再吃了。|Sao bạn không ăn nữa?;Tôi ăn xong rồi, không muốn ăn thêm nữa.|男的怎么了？|Người nam thế nào?|吃完了;生病了;没吃饭|ăn xong rồi;bị ốm rồi;chưa ăn|A|result|food|吃完了 là ăn xong rồi.
L4|男：你家离公司远吗？;女：不远，坐公交车两站就到。|Nhà bạn cách công ty có xa không?;Không xa, đi xe buýt hai trạm là đến.|女的怎么去公司？|Người nữ đến công ty bằng gì?|开车;坐公交车;走路|lái xe;đi xe buýt;đi bộ|B|li|trans|坐公交车两站 là đi xe buýt hai trạm.
L4|女：你弟弟真高啊！;男：他比我高，但是我比他大三岁。|Em trai bạn cao thật!;Nó cao hơn tôi, nhưng tôi lớn hơn nó ba tuổi.|弟弟怎么样？|Em trai thế nào?|比哥哥大;不太高;比哥哥高|lớn hơn anh trai;không cao lắm;cao hơn anh trai|C|biamt|family|他比我高: em cao hơn anh.
L4|男：我的手机呢？;女：在你书包里面，我看见了。|Điện thoại của tôi đâu?;Ở trong cặp sách của bạn, tôi thấy rồi.|手机在哪儿？|Điện thoại ở đâu?|桌子上面;书包里面;椅子下面|trên bàn;trong cặp sách;dưới ghế|B|zai|daily|书包里面 là bên trong cặp sách.
L4|女：你好，两张票，多少钱？;男：一张四十，两张八十。|Chào anh, hai vé, bao nhiêu tiền?;Một vé 40, hai vé 80.|两张票多少钱？|Hai vé bao nhiêu tiền?|八十;四十;二十|80;40;20|A|kuai|shop|Một vé 40, hai vé là 80.
L5|男：你在看什么书？;女：一本介绍中国菜的书。;男：你想学做菜吗？;女：对，我已经会做鱼了。|Bạn đang đọc sách gì?;Một quyển giới thiệu món ăn Trung Quốc.;Bạn muốn học nấu ăn à?;Đúng, tôi đã biết nấu cá rồi.|女的会做什么？|Người nữ biết nấu gì?|面条儿;鱼;包子|mì;cá;bánh bao|B|yijing|food|已经会做鱼了 là đã biết nấu cá rồi.
L5|女：你怎么来得这么晚？;男：对不起，路上车太多了。;女：没关系，电影还没开始。;男：太好了，我们进去吧。|Sao bạn đến muộn thế?;Xin lỗi, trên đường đông xe quá.;Không sao, phim chưa bắt đầu.;Tốt quá, chúng ta vào đi.|他们可能在哪儿？|Họ có thể đang ở đâu?|车站;学校;电影院|bến xe;trường học;rạp chiếu phim|C|keneng|place|电影还没开始 và 进去 cho biết họ ở rạp phim.
L5|男：你明天去不去游泳？;女：不去，我明天有考试。;男：那我自己去吧。;女：好，下次我跟你一起去。|Ngày mai bạn đi bơi không?;Không, ngày mai tôi có bài thi.;Vậy tôi tự đi nhé.;Được, lần sau tôi đi cùng bạn.|女的明天要做什么？|Ngày mai người nữ làm gì?|考试;游泳;休息|đi thi;đi bơi;nghỉ ngơi|A|vnv|school|明天有考试 là ngày mai có bài thi.
L5|女：您好，请问您找谁？;男：我找李先生，我们九点见。;女：他还没来，您坐一会儿。;男：好的，谢谢。|Chào anh, anh tìm ai ạ?;Tôi tìm ông Lý, chúng tôi hẹn 9 giờ gặp.;Ông ấy chưa đến, anh ngồi một lát.;Vâng, cảm ơn.|男的要等谁？|Người nam phải đợi ai?|王老师;张医生;李先生|thầy Vương;bác sĩ Trương;ông Lý|C|qing|work|找李先生 là tìm ông Lý, ông ấy chưa đến nên phải đợi.
L5|男：你喜欢红色的还是绿色的？;女：我都不太喜欢。;男：那这件白色的呢？;女：这件不错，就买这件吧。|Bạn thích cái màu đỏ hay màu xanh lá?;Tôi đều không thích lắm.;Vậy cái màu trắng này thì sao?;Cái này được, mua cái này đi.|女的要买哪件？|Người nữ mua cái nào?|红色的;白色的;绿色的|màu đỏ;màu trắng;màu xanh lá|B|haishi|shop|这件 là chiếc 白色的 vừa được nhắc.
R1P|artist;cake;washhands;bedbook;stationwait;pantswhite
R1E|明天是我妈妈的生日。|Ngày mai là sinh nhật mẹ tôi.|B
R1|吃饭了，快去洗手。|Ăn cơm thôi, mau đi rửa tay.|C|qu|daily|洗手 là rửa tay.
R1|这条白色的裤子多少钱？|Cái quần màu trắng này bao nhiêu tiền?|F|ji|shop|白色的裤子 là quần màu trắng.
R1|她每天都画画儿，画得很好。|Ngày nào cô ấy cũng vẽ, vẽ rất đẹp.|A|de2|sport|画得很好 là vẽ rất đẹp.
R1|他喜欢晚上在床上看书。|Anh ấy thích đọc sách trên giường vào buổi tối.|D|zai|daily|在床上看书 là đọc sách trên giường.
R1|我在车站等朋友。|Tôi đợi bạn ở bến xe.|E|zai|trans|车站 là bến xe, 等 là đợi.
R2B|虽然;位;完;往;希望;经常|tuy;vị;xong;về phía;hy vọng;thường xuyên
R2E|我（）去那家书店看书。|Tôi thường xuyên đến hiệu sách đó đọc sách.|F
R2|请（）前走，洗手间在右边。|Xin đi về phía trước, nhà vệ sinh ở bên phải.|D|wang|place|往 + hướng + động từ.
R2|（）很累，但是大家都很高兴。|Tuy rất mệt nhưng mọi người đều vui.|A|suiran|daily|Vế sau có 但是 nên vế trước dùng 虽然.
R2|我（）明天是晴天。|Tôi hy vọng ngày mai trời nắng.|E||weather|希望 là hy vọng.
R2|A：那（）女士是谁？;B：是我们的新老师。|Người phụ nữ kia là ai?;Là giáo viên mới của chúng tôi.|B|mw|school|位 là lượng từ lịch sự cho người.
R2|A：书你看（）了吗？;B：还没有，还有几页。|Sách bạn đọc xong chưa?;Chưa, còn mấy trang nữa.|C|result|school|看完 là đọc xong.
R3O|你可以帮我一下吗？;他现在走路还很慢。;我们明天早上去看他。;你慢一点儿说。;路上车太多了。;她是我最好的朋友。|Bạn giúp tôi một chút được không?;Bây giờ ông ấy đi lại vẫn rất chậm.;Sáng mai chúng tôi đi thăm ông ấy.;Bạn nói chậm một chút.;Trên đường nhiều xe quá.;Cô ấy là bạn thân nhất của tôi.
R3E|对不起，我来晚了。|Xin lỗi, tôi đến muộn.|E
R3|我听不懂。|Tôi nghe không hiểu.|D||school|Nghe không hiểu nên nhờ nói chậm.
R3|这个门我打不开。|Cửa này tôi mở không được.|A||daily|Không mở được nên nhờ giúp.
R3|我和小月从小就认识。|Tôi và Tiểu Nguyệt quen nhau từ nhỏ.|F|zui|social|Quen từ nhỏ, là bạn thân nhất.
R3|爷爷的身体好一点儿了。|Sức khỏe ông nội khá hơn một chút rồi.|B|youdian|health|Khỏe hơn nhưng đi vẫn chậm.
R3|大明生病了，在医院里。|Đại Minh bị ốm rồi, đang ở bệnh viện.|C|zai|health|Bạn ốm nên sẽ đi thăm: 去看他.
R4O|是啊，我们快回家吧。;我姓王，叫王小月。;就在你后面。;很有意思，我还想再看一次。;他说喝了晚上睡不好。|Ừ, chúng ta mau về nhà đi.;Tôi họ Vương, tên Vương Tiểu Nguyệt.;Ở ngay phía sau bạn.;Rất thú vị, tôi còn muốn xem lại lần nữa.;Anh ấy nói uống rồi thì tối ngủ không ngon.
R4|您的姓名是？|Họ tên của bạn là gì?|B|jiao|info|姓名 là họ tên.
R4|这本书怎么样？|Quyển sách này thế nào?|D|zaiv|school|有意思 là thú vị.
R4|我的椅子呢？|Ghế của tôi đâu?|C|zai|daily|Hỏi đồ vật ở đâu: ở phía sau.
R4|小李怎么不喝咖啡？|Sao Tiểu Lý không uống cà phê?|E|zenmeq|food|Lý do: uống cà phê thì tối không ngủ được.
R4|都十点了，太晚了。|Đã mười giờ rồi, muộn quá rồi.|A|doule|time|Muộn nên rủ về nhà.
R5|大明昨天给我打电话，他说他有新家了，让我星期天去他家玩。|Hôm qua Đại Minh gọi điện cho tôi, bảo anh ấy có nhà mới rồi, mời tôi Chủ nhật đến nhà chơi.|星期天说话人可能去哪儿？|Chủ nhật người nói có thể đi đâu?|大明家;公司;书店|nhà Đại Minh;công ty;hiệu sách|A|rang|social|让我去他家玩 là mời đến nhà anh ấy chơi.
R5|我姐姐是医生，她工作很忙，经常没有时间吃午饭。|Chị tôi là bác sĩ, công việc rất bận, thường không có thời gian ăn trưa.|姐姐为什么经常不吃午饭？|Vì sao chị thường không ăn trưa?|不想吃;工作忙;饭不好吃|không muốn ăn;công việc bận;cơm không ngon|B|yinwei|work|工作很忙 nên 没有时间.
R5|这里的水果比超市便宜，但是没有超市的好吃。|Trái cây ở đây rẻ hơn siêu thị, nhưng không ngon bằng của siêu thị.|这里的水果：|Trái cây ở đây:|很贵;非常好吃;很便宜|rất đắt;vô cùng ngon;rất rẻ|C|meiyou|shop|比超市便宜 là rẻ hơn siêu thị.
R5|我丈夫不会做饭，每天都是我做。但是饭后，他会帮我洗碗。|Chồng tôi không biết nấu ăn, ngày nào cũng là tôi nấu. Nhưng sau bữa ăn, anh ấy giúp tôi rửa bát.|丈夫会做什么？|Chồng làm gì?|做饭;洗碗;买菜|nấu ăn;rửa bát;đi chợ|B|xiang|family|帮我洗碗 là giúp tôi rửa bát.
R5|女儿第一天上学，很高兴。她回来告诉我，老师很好，她认识了三个新朋友。|Ngày đầu con gái đi học, con rất vui. Con về kể rằng cô giáo rất tốt, con đã quen ba bạn mới.|女儿觉得学校怎么样？|Con gái thấy trường thế nào?|没意思;很累;很好|chán;rất mệt;rất tốt|C|di|school|很高兴, 老师很好 cho biết con thích trường.
W1B|氵;宀;亻;日;女;辶
W1E|明天|ngày mai|0⿰_月|D
W1|汉语|tiếng Trung|0⿰_又|A||school|汉 có bộ 氵 (nước).
W1|她们|họ (nữ)|0⿰_也|E||family|她 có bộ 女 (phụ nữ). 他 thì có bộ 亻.
W1|家人|người nhà|0⿱_豕|B||family|家 có mái nhà 宀 ở trên.
W1|工作|công việc|1⿰_乍|C||work|作 có bộ 亻 (người).
W1|这里|ở đây|0⿺_文|F||place|这 có bộ 辶 (bước đi).
W2|我想买两（）书。|Tôi muốn mua hai quyển sách.|本|mw|shop|本 là lượng từ của sách.
W2|你家（）几口人？|Nhà bạn có mấy người?|有|you|family|有 là có.
W2|他（）在在睡觉。|Bây giờ anh ấy đang ngủ.|现|prog|time|现在 là bây giờ. 现 = 王 + 见.
W2|请（）里面坐。|Mời vào trong ngồi.|去|qu|daily|去 là đi.
W2|我（）说一点儿汉语。|Tôi biết nói một chút tiếng Trung.|会|xiang|school|会 là biết làm. 会 = 人 trên, 云 dưới.`,`
L1|公交车还没来，她在等车。|Xe buýt chưa đến, cô ấy đang đợi xe.|stationwait;taxicall;womancart|A|hai|trans|等车 là đợi xe.
L1|爷爷喜欢早上喝茶。|Ông nội thích uống trà vào buổi sáng.|grandpacoffee;grandpanews;grandpatea|C|time|food|喝茶 là uống trà. Hình A là cà phê.
L1|房间里开着电视，没有人。|Trong phòng tivi đang bật, không có ai.|familytv;tvroom;studentbook|B|placezhe|daily|没有人 là không có ai. 开着电视 là tivi đang bật.
L1|哥哥比弟弟高多了。|Anh trai cao hơn em trai nhiều.|tallright;same;girls2|A|biamt|family|A 比 B 高多了: A cao hơn B nhiều.
L1|她买了很多东西，拿不动了。|Cô ấy mua nhiều đồ, xách không nổi nữa.|womansing;phonecall;shoppingmany|C||shop|买了很多东西 là mua nhiều đồ.
L2P|movie;planeticket;kidsswim;doctorsick;catwindow;phonephoto
L2E|女：两张电影票，谢谢。;男：好的，请拿好。|Cho hai vé xem phim, cảm ơn.;Vâng, xin cầm lấy.|A
L2|男：机票买了吗？;女：买了，明天上午十点的飞机。|Vé máy bay mua chưa?;Mua rồi, chuyến bay 10 giờ sáng mai.|B|lema|travel|机票 là vé máy bay.
L2|女：那只猫在看什么？;男：它在看外面的鸟。|Con mèo kia đang nhìn gì?;Nó đang nhìn chim bên ngoài.|E|prog|daily|猫 là mèo, nó nhìn ra ngoài.
L2|男：你哪里不舒服？;女：头疼，昨天晚上开始的。|Bạn khó chịu ở đâu?;Đau đầu, bắt đầu từ tối qua.|D|shide|health|哪里不舒服 là câu bác sĩ hay hỏi.
L2|女：孩子们在做什么？;男：在水里玩呢，他们都会游泳。|Bọn trẻ đang làm gì?;Đang chơi dưới nước, chúng đều biết bơi.|C|ye|sport|在水里玩 là chơi dưới nước.
L2|男：你可以帮我们一下吗？这是我的手机。;女：好，大家笑一笑！|Bạn giúp chúng tôi một chút được không? Đây là điện thoại của tôi.;Được, mọi người cười lên nào!|F|vv|social|手机 và 笑一笑 (cười lên): đang nhờ chụp ảnh.
L3P|exam100;twocup;redblackbag;manrun;hotelroom
L3|女：你考了多少？;男：一百，我太高兴了！|Bạn thi được bao nhiêu?;100, tôi vui quá!|A|tai|school|考了一百 là thi được 100 điểm.
L3|男：我们再跑十分钟吧。;女：我太累了，你自己跑，我走回去。|Chúng ta chạy thêm mười phút nữa đi.;Tôi mệt quá, bạn tự chạy đi, tôi đi bộ về.|D|zaiv|sport|Họ đang chạy bộ (跑).
L3|女：红色的和黑色的，哪个好？;男：黑色的吧，红色的太大了。|Cái đỏ và cái đen, cái nào đẹp?;Cái đen đi, cái đỏ to quá.|C|ba|shop|So sánh màu đỏ và màu đen.
L3|男：这个房间真大，床也很舒服。;女：是啊，这家酒店很不错。|Phòng này to thật, giường cũng êm.;Ừ, khách sạn này rất được.|E|hai|travel|酒店 là khách sạn.
L3|女：我们坐下喝杯咖啡吧。;男：好，我也走累了。|Chúng ta ngồi xuống uống cốc cà phê đi.;Được, tôi cũng đi mệt rồi.|B|ba|food|喝咖啡 là uống cà phê.
L4|女：下雨了，你别走路回去了。;男：没关系，我打车。|Mưa rồi, bạn đừng đi bộ về.;Không sao, tôi bắt taxi.|男的怎么回去？|Người nam về bằng gì?|走路;坐公交车;打车|đi bộ;đi xe buýt;bắt taxi|C|bie|trans|打车 là bắt taxi.
L4|男：这个字我写错了。;女：慢慢来，再写一次。|Chữ này tôi viết sai rồi.;Từ từ thôi, viết lại một lần nữa.|女的让男的做什么？|Người nữ bảo người nam làm gì?|再写一次;问老师;休息一下|viết lại một lần;hỏi cô giáo;nghỉ một chút|A|zaiv|school|再写一次 là viết lại một lần nữa.
L4|女：你妹妹也喜欢唱歌吗？;男：她不唱歌，她最爱跳舞。|Em gái bạn cũng thích hát à?;Em ấy không hát, em ấy thích nhảy múa nhất.|妹妹喜欢什么？|Em gái thích gì?|唱歌;跳舞;画画儿|hát;nhảy múa;vẽ|B|zui|sport|最爱跳舞 là thích nhảy múa nhất.
L4|男：昨天你为什么没来上课？;女：我妈妈生病了，我去医院了。|Hôm qua sao bạn không đi học?;Mẹ tôi bị ốm, tôi đi bệnh viện.|谁生病了？|Ai bị ốm?|女的;老师;女的的妈妈|người nữ;giáo viên;mẹ của người nữ|C|yinwei|health|我妈妈生病了: người ốm là mẹ.
L4|女：你的生日是几月几号？;男：五月二号，比你早一天。|Sinh nhật bạn là ngày mấy tháng mấy?;Mùng 2 tháng 5, sớm hơn bạn một ngày.|女的的生日是哪天？|Sinh nhật người nữ là ngày nào?|五月一号;五月三号;五月二号|mùng 1 tháng 5;mùng 3 tháng 5;mùng 2 tháng 5|B|biamt|date|Người nam 2/5, sớm hơn một ngày, nên người nữ 3/5.
L5|男：你好，我想住两天，还有房间吗？;女：有，您要大的还是小的？;男：小的就可以。;女：好，请写一下您的姓名。|Chào chị, tôi muốn ở hai ngày, còn phòng không?;Còn, anh muốn phòng lớn hay nhỏ?;Phòng nhỏ là được.;Vâng, xin viết họ tên của anh.|男的要住几天？|Người nam muốn ở mấy ngày?|两天;一天;三天|hai ngày;một ngày;ba ngày|A|dur|travel|想住两天 là muốn ở hai ngày.
L5|女：你昨天做什么了？;男：我去爷爷家了。;女：你爷爷身体好吗？;男：很好，他每天都走一个小时的路。|Hôm qua bạn làm gì?;Tôi về nhà ông nội.;Ông nội bạn khỏe không?;Rất khỏe, ngày nào ông cũng đi bộ một tiếng.|爷爷每天做什么？|Mỗi ngày ông nội làm gì?|打球;看电视;走路|chơi bóng;xem tivi;đi bộ|C|dur|health|走一个小时的路 là đi bộ một tiếng.
L5|男：这件衣服真漂亮，在哪儿买的？;女：在网上买的。;男：贵不贵？;女：不贵，不到一百块。|Chiếc áo này đẹp thật, mua ở đâu thế?;Mua trên mạng.;Có đắt không?;Không đắt, chưa đến 100 tệ.|衣服是在哪儿买的？|Áo mua ở đâu?|商场;网上;超市|trung tâm thương mại;trên mạng;siêu thị|B|shide|shop|在网上买的 là mua trên mạng.
L5|女：火车几点开？;男：三点，快要到时间了。;女：我们走快一点儿吧。;男：别跑，还有二十分钟呢。|Tàu mấy giờ chạy?;Ba giờ, sắp đến giờ rồi.;Chúng ta đi nhanh một chút đi.;Đừng chạy, còn 20 phút mà.|现在几点？|Bây giờ mấy giờ?|三点;三点二十;两点四十|ba giờ;ba giờ hai mươi;hai giờ bốn mươi|C|kuaiyao|time|3 giờ bớt 20 phút là 2 giờ 40.
L5|男：你会说汉语吗？;女：会说一点儿。;男：你在哪儿学的？;女：在大学学的，老师是北京人。|Bạn biết nói tiếng Trung không?;Biết nói một chút.;Bạn học ở đâu?;Học ở đại học, giáo viên là người Bắc Kinh.|女的在哪儿学的汉语？|Người nữ học tiếng Trung ở đâu?|大学;北京;家里|đại học;Bắc Kinh;ở nhà|A|shide|school|在大学学的. Giáo viên là người Bắc Kinh, không phải học ở Bắc Kinh.
R1P|headphones;twokidsball;twosing;fishmeal;rainwindow;mansleepbook
R1E|孩子们在外面玩球。|Bọn trẻ đang chơi bóng ở bên ngoài.|B
R1|他太累了，看着书就睡了。|Anh ấy mệt quá, đang đọc sách thì ngủ luôn.|F|jiu|daily|看着书就睡了 là đang đọc sách thì ngủ.
R1|外面在下雨，我不想出门。|Bên ngoài đang mưa, tôi không muốn ra ngoài.|E|prog|weather|下雨 là mưa.
R1|我今天做了鱼，你们多吃一点儿。|Hôm nay tôi nấu cá, các bạn ăn nhiều một chút.|D||food|鱼 là cá.
R1|她听歌的时候，不喜欢别人说话。|Lúc nghe nhạc, cô ấy không thích người khác nói chuyện.|A|phrase|daily|听歌 là nghe nhạc.
R1|他们两个人一起唱了一首歌。|Hai người họ cùng hát một bài.|C|yiqi|sport|一起唱歌 là cùng hát.
R2B|起来;比;门口;介绍;次;就|dậy;so với;cửa;giới thiệu;lần;thì, ngay
R2E|他在学校（）等你。|Anh ấy đợi bạn ở cổng trường.|C
R2|我一下课（）给你打电话。|Tôi vừa tan học là gọi cho bạn ngay.|F|yijiu|school|一…就…: vừa… là… ngay.
R2|今天（）昨天热多了。|Hôm nay nóng hơn hôm qua nhiều.|B|bi|weather|So sánh A với B dùng 比.
R2|都七点半了，快（）吧！|Đã 7 giờ rưỡi rồi, mau dậy đi!|A|doule|daily|快起来 là mau dậy.
R2|A：你去过几（）中国？;B：三，每年去一回。|Bạn đi Trung Quốc mấy lần rồi?;Ba, mỗi năm đi một lần.|E|ci|travel|几次 là mấy lần.
R2|A：我来（）一下，这是我妻子。;B：您好，很高兴认识您。|Để tôi giới thiệu, đây là vợ tôi.;Chào chị, rất vui được quen chị.|D||social|介绍一下 là giới thiệu một chút.
R3O|你帮我打开吧。;所以我不想再看了。;明天还要上班呢。;我们坐在这儿休息一会儿。;我给你买了药。;他个子高高的，眼睛很大。|Bạn mở giúp tôi đi.;Nên tôi không muốn xem nữa.;Ngày mai còn phải đi làm mà.;Chúng ta ngồi đây nghỉ một lát.;Tôi mua thuốc cho bạn rồi.;Anh ấy cao cao, mắt rất to.
R3E|走了两个小时，我累了。|Đi hai tiếng rồi, tôi mệt rồi.|D
R3|别看电视了，早点儿睡。|Đừng xem tivi nữa, ngủ sớm đi.|C|bie|daily|Ngủ sớm vì mai còn đi làm.
R3|你的头还疼吗？|Đầu bạn còn đau không?|E|gei|health|Đau đầu nên mua thuốc.
R3|那个男孩儿真好看。|Cậu con trai kia đẹp trai thật.|F|aa|family|Câu F tả ngoại hình.
R3|房间里太热了，门没开。|Trong phòng nóng quá, cửa không mở.|A|hen|daily|Cửa chưa mở nên nhờ mở.
R3|这个电影我看过三次了。|Phim này tôi xem ba lần rồi.|B|guo|daily|Xem ba lần nên không muốn xem nữa.
R4O|可以，但是别太晚回来。;因为她忘了拿手机。;往右走，走路五分钟。;还没有，我在找工作。;红色的那件是我的。|Được, nhưng đừng về muộn quá.;Vì cô ấy quên cầm điện thoại.;Đi về bên phải, đi bộ năm phút.;Chưa, tôi đang tìm việc.;Chiếc màu đỏ là của tôi.
R4|请问，地铁站怎么走？|Xin hỏi, ga tàu điện ngầm đi thế nào?|C|wang|place|怎么走 hỏi đường: đi về bên phải.
R4|妈妈，我能出去玩一会儿吗？|Mẹ ơi, con ra ngoài chơi một lát được không?|A|neng|daily|能…吗 xin phép, trả lời 可以.
R4|哪件衣服是你的？|Chiếc áo nào là của bạn?|E|wh|shop|哪件 hỏi cái nào: chiếc màu đỏ.
R4|你已经上班了吗？|Bạn đã đi làm chưa?|D|yijing|work|还没有 là chưa.
R4|她怎么没给你打电话？|Sao cô ấy không gọi điện cho bạn?|B|zenmeq|daily|怎么没… hỏi lý do, trả lời bằng 因为.
R5|我和朋友想去上海旅游。坐飞机很快，但是票太贵，所以我们准备坐火车去。|Tôi và bạn muốn đi du lịch Thượng Hải. Đi máy bay nhanh nhưng vé đắt quá, nên chúng tôi định đi tàu hỏa.|他们为什么不坐飞机？|Vì sao họ không đi máy bay?|太慢;票贵;太累|chậm quá;vé đắt;mệt quá|B|yinwei|travel|票太贵 là vé đắt quá.
R5|这个教室没有那个教室大，但是桌子和椅子都是新的，我们就在这儿上课吧。|Phòng học này không to bằng phòng kia, nhưng bàn ghế đều mới, chúng ta học ở đây đi.|这个教室怎么样？|Phòng học này thế nào?|很大;没有椅子;桌子很新|rất to;không có ghế;bàn rất mới|C|meiyou|school|桌子和椅子都是新的: bàn ghế đều mới.
R5|小李的爱好很多，跑步、游泳、打球什么的。但他最喜欢的还是画画儿。|Tiểu Lý có nhiều sở thích, chạy bộ, bơi, chơi bóng vân vân. Nhưng anh ấy thích nhất vẫn là vẽ.|小李最喜欢什么？|Tiểu Lý thích gì nhất?|画画儿;跑步;打球|vẽ;chạy bộ;chơi bóng|A|shenmede|sport|最喜欢的还是画画儿: thích nhất vẫn là vẽ.
R5|妈妈让我去买牛奶。但是到了超市，我没有买，因为我忘了拿钱和手机。|Mẹ bảo tôi đi mua sữa. Nhưng đến siêu thị rồi tôi không mua, vì tôi quên cầm tiền và điện thoại.|说话人忘了什么？|Người nói quên gì?|买水果;拿钱和手机;回家|mua trái cây;cầm tiền và điện thoại;về nhà|B|yinwei|daily|忘了拿钱和手机 là quên cầm tiền và điện thoại.
R5|我来中国三年了，一开始我不喜欢吃中国菜，现在我自己都会包饺子了。|Tôi đến Trung Quốc ba năm rồi, lúc đầu tôi không thích ăn món Trung Quốc, bây giờ tôi còn tự biết gói sủi cảo.|说话人现在：|Bây giờ người nói:|不吃中国菜;想回国;会做饺子|không ăn món Trung Quốc;muốn về nước;biết làm sủi cảo|C|newle|food|会包饺子 là biết gói sủi cảo.
W1B|子;日;心;土;口;忄
W1E|吃饭|ăn cơm|0⿰_乞|E
W1|您好|chào ngài|0⿱你_|C||social|您 = 你 + 心 (trái tim): gọi bằng cả tấm lòng.
W1|汉字|chữ Hán|1⿱宀_|A||school|字 = 宀 (mái nhà) + 子 (đứa trẻ).
W1|早上|buổi sáng|0⿱_十|B||time|早 = 日 (mặt trời) trên 十.
W1|快乐|vui vẻ|0⿰_夬|F||daily|快 có bộ 忄 (trái tim đứng).
W1|地铁|tàu điện ngầm|0⿰_也|D||trans|地 có bộ 土 (đất).
W2|她是我的好朋（），我们经常一起玩。|Cô ấy là bạn thân của tôi, chúng tôi hay chơi cùng nhau.|友||social|朋友 là bạn bè.
W2|今天比昨天（）一点儿。|Hôm nay khá hơn hôm qua một chút.|好|bi|daily|好一点儿 là khá hơn một chút. 好 = 女 + 子.
W2|妹妹六（）了，要上小学了。|Em gái sáu tuổi rồi, sắp vào tiểu học.|岁|sui|family|岁 là tuổi. 岁 = 山 trên, 夕 dưới.
W2|你（）天晚上有时间吗？|Tối nay bạn có thời gian không?|今|time|time|今天 là hôm nay. Có thể nghĩ tới 明天, nhưng pinyin là jīn.
W2|请坐，喝（）还是喝咖啡？|Mời ngồi, uống trà hay cà phê?|茶|haishi|food|茶 có 艹 (cỏ) ở trên.`,`
L1|她给妈妈买了一些花。|Cô ấy mua cho mẹ một ít hoa.|giftcake;momflowers;momgirlcook|B|gei|family|花 là hoa, 给妈妈 là cho mẹ.
L1|手机坏了，不能打电话。|Điện thoại hỏng rồi, không gọi được.|phonebroken;womanphone;laptop|A|newle|daily|坏了 là hỏng rồi. Hình C là máy tính (电脑).
L1|爸爸正在开车，别跟他说话。|Bố đang lái xe, đừng nói chuyện với bố.|mantv;manbike;mancar|C|bie|trans|开车 là lái xe.
L1|洗手间在门的右边。|Nhà vệ sinh ở bên phải cánh cửa.|toiletright;toiletleft;toiletdoor|A|zai|place|右边 là bên phải, 左边 là bên trái.
L1|弟弟吃了三个苹果，现在只有一个了。|Em trai ăn ba quả táo, giờ chỉ còn một quả.|apple3;apple1;apple4|B|newle|food|只有一个了 là chỉ còn một quả.
L2P|mountain;phonephoto;tired;medicine;books3;cake
L2E|男：这个药怎么吃？;女：一天两次，一次一片。|Thuốc này uống thế nào?;Ngày hai lần, mỗi lần một viên.|D
L2|女：你怎么拿了这么多书？;男：下个月有考试，我都要看。|Sao bạn cầm nhiều sách thế?;Tháng sau có bài thi, tôi đều phải đọc.|E|zenmeq|school|这么多书 là nhiều sách thế này.
L2|男：这里真高啊！;女：我们慢慢走，三个小时就到上面了。|Chỗ này cao thật!;Chúng ta đi từ từ, ba tiếng là lên đến trên rồi.|A|aa|travel|Đi bộ ba tiếng lên phía trên: đang leo núi.
L2|女：这是给我准备的吗？;男：对，今天是你二十岁生日！|Đây là chuẩn bị cho tôi à?;Đúng, hôm nay là sinh nhật 20 tuổi của bạn!|F|shide|social|生日 là sinh nhật, có bánh kem.
L2|男：你怎么不走了？;女：我走不动了，让我坐一会儿。|Sao bạn không đi nữa?;Tôi đi không nổi nữa, để tôi ngồi một lát.|C|rang|health|走不动了 là đi không nổi, rất mệt.
L2|女：你站在花旁边，看我的手机。;男：好，你也过来，我们一起吧。|Bạn đứng cạnh hoa, nhìn vào điện thoại của tôi.;Được, bạn cũng qua đây, chúng ta cùng chụp.|B|zaiafter|travel|看我的手机 (nhìn vào điện thoại): đang chụp ảnh.
L3P|metro;pantsblack;taxicall;dadsoncook;schoolstart
L3|男：你女儿这么高了！;女：是啊，明天就开学了，她上小学了。|Con gái chị cao thế này rồi!;Vâng, ngày mai khai giảng, cháu vào tiểu học rồi.|E|zenmeq|school|开学 là khai giảng, 上小学 là vào tiểu học.
L3|女：这么晚了，还有地铁吗？;男：没有了，我们打车回去吧。|Muộn thế này rồi, còn tàu điện ngầm không?;Hết rồi, chúng ta bắt taxi về đi.|C|ba|trans|Không còn 地铁 nên họ 打车.
L3|男：爸爸，我来帮你洗菜。;女：你们两个在做什么好吃的？|Bố ơi, con giúp bố rửa rau.;Hai bố con đang nấu món gì ngon thế?|D|gei|family|洗菜, 做好吃的: hai bố con đang nấu ăn.
L3|女：您觉得这条怎么样？黑色的。;男：有点儿长，还有别的吗？|Anh thấy cái quần đen này thế nào?;Hơi dài, còn cái nào khác không?|B|youdian|shop|这条 chỉ quần (裤子), màu đen.
L3|男：我们在哪一站下车？;女：还有三站，坐这个比坐公交车快。|Chúng ta xuống trạm nào?;Còn ba trạm nữa, đi cái này nhanh hơn xe buýt.|A|bi|trans|Có trạm, nhanh hơn xe buýt: 地铁.
L4|男：你怎么还不睡？都十一点了。;女：我还有两道题没做完。|Sao bạn còn chưa ngủ? Đã 11 giờ rồi.;Tôi còn hai câu chưa làm xong.|女的在做什么？|Người nữ đang làm gì?|看电视;做题;打电话|xem tivi;làm bài;gọi điện|B|result|school|两道题没做完 là còn hai câu chưa làm xong.
L4|女：我们坐前面还是后面？;男：前面吧，后面听不见。|Chúng ta ngồi trước hay sau?;Phía trước đi, phía sau không nghe thấy.|男的为什么想坐前面？|Vì sao người nam muốn ngồi trước?|前面人少;他个子高;后面听不见|phía trước ít người;anh ấy cao;phía sau không nghe thấy|C|haishi|school|后面听不见 là ngồi sau không nghe thấy.
L4|男：你的汉字写得比我好。;女：我每天都写，你也可以的。|Chữ Hán bạn viết đẹp hơn tôi.;Ngày nào tôi cũng viết, bạn cũng làm được.|女的汉字为什么写得好？|Vì sao người nữ viết chữ Hán đẹp?|每天都写;老师教得好;从小就学|ngày nào cũng viết;giáo viên dạy giỏi;học từ nhỏ|A|bi|school|每天都写 là ngày nào cũng viết.
L4|女：这个菜你喜欢吗？;男：还不错，就是有点儿贵。|Bạn thích món này không?;Cũng được, chỉ là hơi đắt.|男的觉得菜怎么样？|Người nam thấy món ăn thế nào?|不好吃;不错;太少了|không ngon;khá được;ít quá|B|youdian|food|还不错 là cũng khá được. Anh ấy chỉ chê hơi đắt.
L4|男：公司旁边那家药店还开着吗？;女：开着，那里晚上也有人。|Hiệu thuốc cạnh công ty còn mở không?;Còn mở, buổi tối ở đó cũng có người.|男的可能要做什么？|Người nam có thể muốn làm gì?|上班;看病;买药|đi làm;khám bệnh;mua thuốc|C|zhe|health|Hỏi 药店 (hiệu thuốc) còn mở không thì có thể muốn mua thuốc.
L5|女：你儿子会游泳了吗？;男：会了，他学了一个月。;女：真快！我女儿学了半年还不会。;男：没事，让她慢慢学。|Con trai anh biết bơi chưa?;Biết rồi, cháu học một tháng.;Nhanh thật! Con gái tôi học nửa năm vẫn chưa biết.;Không sao, để cháu học từ từ.|男的的儿子学了多长时间？|Con trai người nam học bao lâu?|半年;一个月;一年|nửa năm;một tháng;một năm|B|dur|sport|Con trai học 一个月. 半年 là con gái của người nữ.
L5|男：您好，您的咖啡。;女：不好意思，我要的是红茶。;男：对不起，我拿错了，请等一下。;女：好的，没关系。|Chào cô, cà phê của cô.;Ngại quá, tôi gọi hồng trà.;Xin lỗi, tôi lấy nhầm, xin đợi một chút.;Vâng, không sao.|女的要的是什么？|Người nữ gọi gì?|咖啡;绿茶;红茶|cà phê;trà xanh;hồng trà|C|result|food|我要的是红茶. 咖啡 là món bị lấy nhầm.
L5|女：你怎么买了这么多水果？;男：明天我爸爸妈妈要来。;女：他们坐什么来？;男：坐火车，中午十二点到。|Sao anh mua nhiều trái cây thế?;Ngày mai bố mẹ tôi đến.;Hai bác đi bằng gì?;Đi tàu hỏa, 12 giờ trưa đến.|男的为什么买水果？|Vì sao người nam mua trái cây?|爸妈要来;水果便宜;他生病了|bố mẹ sắp đến;trái cây rẻ;anh ấy bị ốm|A|yinwei|family|爸爸妈妈要来 là lý do mua trái cây.
L5|男：你是什么时候来北京的？;女：去年九月，我来这儿上大学。;男：你喜欢这里的天气吗？;女：还可以，就是有点儿冷。|Bạn đến Bắc Kinh khi nào?;Tháng 9 năm ngoái, tôi đến đây học đại học.;Bạn thích thời tiết ở đây không?;Cũng được, chỉ là hơi lạnh.|女的来北京做什么？|Người nữ đến Bắc Kinh làm gì?|旅游;上大学;工作|du lịch;học đại học;làm việc|B|shide|school|来这儿上大学 là đến đây học đại học.
L5|女：我们几点见？;男：八点半，在书店门口。;女：太早了，九点可以吗？;男：可以，九点，别忘了。|Chúng ta gặp lúc mấy giờ?;8 giờ rưỡi, ở cửa hiệu sách.;Sớm quá, 9 giờ được không?;Được, 9 giờ, đừng quên nhé.|他们几点见？|Họ gặp nhau lúc mấy giờ?|八点;八点半;九点|8 giờ;8 giờ rưỡi;9 giờ|C|dian|time|Người nữ xin đổi sang 九点, người nam đồng ý.
R1P|birdsky;brokenlaptop;manrun;grandmacook;ticket2;hug
R1E|这是我们的门票，两张。|Đây là vé vào cửa của chúng tôi, hai tấm.|E
R1|奶奶做饭做得非常好吃。|Bà nội nấu ăn vô cùng ngon.|D|de2|food|奶奶 là bà nội, 做饭 là nấu ăn.
R1|鸟飞得很高，都快看不见了。|Chim bay rất cao, sắp không nhìn thấy nữa.|A|de2|weather|鸟 là chim, 飞 là bay.
R1|她一年没看见爸爸了，今天非常高兴。|Cô ấy một năm rồi không gặp bố, hôm nay vô cùng vui.|F|dur|family|Hai bố con gặp lại nhau, ôm nhau.
R1|他每天早上跑半个小时。|Mỗi sáng anh ấy chạy nửa tiếng.|C|dur|sport|跑 là chạy, 半个小时 là nửa tiếng.
R1|电脑坏了，我今天不能工作了。|Máy tính hỏng rồi, hôm nay tôi không làm việc được.|B|newle|work|电脑坏了 là máy tính hỏng.
R2B|过;一会儿;送;那么;题;左边|từng;một lát;tặng, đưa;như thế;câu hỏi;bên trái
R2E|你等我（），我就下来。|Bạn đợi tôi một lát, tôi xuống ngay.|B
R2|我没有他（）高。|Tôi không cao như anh ấy.|D|meiyou|family|A 没有 B 那么 + tính từ.
R2|这本书我看（），很有意思。|Quyển sách này tôi từng đọc, rất thú vị.|A|guo|school|过 sau động từ là đã từng.
R2|太晚了，我开车（）你回去吧。|Muộn quá rồi, tôi lái xe đưa bạn về nhé.|C|dir|trans|送 còn có nghĩa là đưa, tiễn ai đó.
R2|A：今天的（）你都会做吗？;B：最后一个不会。|Các câu hôm nay bạn đều biết làm à?;Câu cuối thì không.|E|ye|school|做题 là làm bài.
R2|A：哪个是你姐姐？;B：（）穿白色衣服的那个。|Người nào là chị bạn?;Người mặc áo trắng bên trái.|F|phrase|family|左边…的那个: người ở bên trái.
R3O|他可能还不知道这件事。;我们都要准备一下。;给你，这是热的。;他走路去要十分钟。;我想学唱这首。;你往前面坐吧。|Có lẽ anh ấy vẫn chưa biết chuyện này.;Chúng ta đều phải chuẩn bị một chút.;Cho bạn, cái này nóng đấy.;Anh ấy đi bộ mất mười phút.;Tôi muốn học hát bài này.;Bạn ngồi lên phía trước đi.
R3E|公司离他家不远。|Công ty cách nhà anh ấy không xa.|D
R3|老师说下周有考试。|Cô giáo nói tuần sau có bài thi.|B||school|Có bài thi nên phải chuẩn bị.
R3|这是什么歌？真好听！|Đây là bài gì? Hay thật!|E||sport|Khen bài hát rồi muốn học hát.
R3|太冷了，我想喝点儿水。|Lạnh quá, tôi muốn uống chút nước.|C|xiang|food|Lạnh và khát nên đưa nước nóng.
R3|你告诉大明了吗？|Bạn nói với Đại Minh chưa?|A|keneng|social|Chưa ai nói nên có lẽ anh ấy chưa biết.
R3|我坐在这儿看不见老师写的字。|Tôi ngồi đây không nhìn thấy chữ cô giáo viết.|F|wang|school|Không nhìn thấy nên ngồi lên phía trước.
R4O|我儿子，他今年十八了。;别忘了拿手机。;妈妈，她每天五点就起床。;坐了三个小时飞机，有点儿累。;他正在洗手呢。|Con trai tôi, năm nay nó 18 rồi.;Đừng quên cầm điện thoại.;Mẹ, ngày nào mẹ cũng dậy lúc 5 giờ.;Ngồi máy bay ba tiếng, hơi mệt.;Anh ấy đang rửa tay.
R4|我出门了，晚上回来。|Con đi đây, tối con về.|B|bie|daily|Trước khi ra khỏi nhà: đừng quên điện thoại.
R4|旁边这个高个子男孩儿是谁？|Cậu con trai cao cao bên cạnh này là ai?|A|wh|family|谁 hỏi người: 我儿子.
R4|路上怎么样？|Đi đường thế nào?|D|zenme|travel|Hỏi chuyến đi: hơi mệt.
R4|小李怎么还没来吃饭？|Sao Tiểu Lý chưa đến ăn cơm?|E|zenmeq|daily|Lý do: đang rửa tay.
R4|你家谁早上最早起床？|Nhà bạn ai dậy sớm nhất?|C|zui|family|谁 hỏi người, 最早起床 là dậy sớm nhất.
R5|这家商场一楼卖吃的，二楼卖衣服，三楼有电影院。我们去二楼看看，再去看电影。|Trung tâm này tầng một bán đồ ăn, tầng hai bán quần áo, tầng ba có rạp phim. Chúng ta lên tầng hai xem thử, rồi đi xem phim.|买衣服要去几楼？|Mua quần áo phải lên tầng mấy?|一楼;三楼;二楼|tầng một;tầng ba;tầng hai|C|thereis|shop|二楼卖衣服: tầng hai bán quần áo.
R5|我女儿一岁半了，会走路了，但是还不太会说话，只会叫“爸爸”“妈妈”。|Con gái tôi một tuổi rưỡi rồi, biết đi rồi nhưng chưa biết nói nhiều, chỉ biết gọi "bố", "mẹ".|女儿现在会做什么？|Con gái bây giờ biết làm gì?|走路;唱歌;写字|đi;hát;viết chữ|A|xiang|family|会走路了 là biết đi rồi.
R5|今天我坐公交车的时候，看见一位老师站着，就让她坐我的椅子。她笑着说谢谢。|Hôm nay lúc đi xe buýt, tôi thấy một cô giáo đang đứng, liền nhường cô ngồi ghế của tôi. Cô cười nói cảm ơn.|老师为什么说谢谢？|Vì sao cô giáo nói cảm ơn?|他送她回家;他让她坐;他帮她买票|anh ấy đưa cô về;anh ấy nhường chỗ;anh ấy mua vé giúp|B|rang|social|让她坐 là nhường cho cô ngồi.
R5|很多人喜欢晚上喝咖啡，但是我不喝。我一喝咖啡，晚上就睡不好。|Nhiều người thích uống cà phê buổi tối, nhưng tôi không uống. Tôi cứ uống cà phê là tối ngủ không ngon.|说话人为什么晚上不喝咖啡？|Vì sao người nói không uống cà phê buổi tối?|会睡不好;不好喝;太贵了|sẽ ngủ không ngon;không ngon;đắt quá|A|yijiu|health|一喝咖啡就睡不好: cứ uống là ngủ không ngon.
R5|朋友送给我一只小狗，它是白色的，跑得很快。我每天下班都跟它一起玩。|Bạn tặng tôi một con chó nhỏ, nó màu trắng, chạy rất nhanh. Ngày nào tan làm tôi cũng chơi với nó.|小狗：|Con chó nhỏ:|是买的;是黑色的;跑得快|là mua;màu đen;chạy nhanh|C|two|daily|跑得很快. Chó được tặng và màu trắng.
W1B|亻;艹;讠;父;又;禾
W1E|他们|họ|0⿰_也|A
W1|爸爸|bố|0⿱_巴|D||family|爸 = 父 (cha) + 巴 (bā, cho âm).
W1|喜欢|thích|1⿰_欠|E||daily|欢 = 又 + 欠.
W1|喝茶|uống trà|1⿱_余|B||food|茶 có bộ 艹 (cỏ, cây) ở trên.
W1|汉语|tiếng Trung|1⿰_吾|C||school|语 có bộ 讠 (lời nói).
W1|和|và|0⿰_口|F||daily|和 = 禾 (lúa) + 口 (miệng).
W2|（）午我们去踢足球吧。|Buổi chiều chúng ta đi đá bóng đi.|下|time|sport|下午 là buổi chiều. 上午 là buổi sáng, nhưng pinyin là xià.
W2|你（）得这个菜怎么样？|Bạn thấy món này thế nào?|觉|zenme|food|觉得 là cảm thấy. 觉 có 见 ở dưới.
W2|我们学校有三（）多个学生。|Trường tôi có hơn ba trăm học sinh.|百|duoji|school|三百多 là hơn ba trăm. 百 = 一 + 白.
W2|外面太冷了，快回（）吧。|Bên ngoài lạnh quá, mau về nhà đi.|家|ba|daily|回家 là về nhà.
W2|对不起，我没（）懂，请再说一次。|Xin lỗi, tôi nghe không hiểu, xin nói lại lần nữa.|听|result|school|听懂 là nghe hiểu. 听 có bộ 口.`,`
L1|他每天八点半上班。|Mỗi ngày anh ấy đi làm lúc 8 giờ rưỡi.|clock830;clock9;clock930|A|dian|time|八点半 là 8 giờ rưỡi. Hình C là 九点半.
L1|这两件衣服都是红色的，但是一件大，一件小。|Hai chiếc áo này đều màu đỏ, nhưng một chiếc to, một chiếc nhỏ.|shirtscolor;shirtssize;shirtone|B|ye|shop|都是红色的 là cùng màu đỏ, 一件大一件小 là khác cỡ.
L1|手机不在床上，在桌子上。|Điện thoại không ở trên giường, ở trên bàn.|phonebed;booktable;phonetable|C|zai|daily|在桌子上 là ở trên bàn.
L1|雨已经不下了，我们出去走走吧。|Mưa đã tạnh rồi, chúng ta ra ngoài đi dạo đi.|suncloud;rain;snow|A|yijing|weather|雨不下了 là hết mưa.
L1|她做饭的时候喜欢听歌。|Lúc nấu ăn cô ấy thích nghe nhạc.|womanmusic;womancook;cookmusic|C|phrase|daily|Hai việc cùng lúc: 做饭 và 听歌.
L2P|interview;toiletleft;shoppingmany;grandparead;kidsplay;planedown
L2E|女：你爷爷每天都看书吗？;男：对，他一看就是两个小时。|Ngày nào ông nội bạn cũng đọc à?;Đúng, ông đọc một lần là hai tiếng.|D
L2|男：你什么时候可以来上班？;女：我下个星期一就可以开始。|Khi nào bạn có thể đi làm?;Thứ Hai tuần sau tôi có thể bắt đầu.|A|jiu|work|Hỏi khi nào đi làm được: cảnh phỏng vấn xin việc.
L2|女：飞机就要到了，你准备好了吗？;男：好了，我们去门口等他们吧。|Máy bay sắp đến rồi, bạn chuẩn bị xong chưa?;Xong rồi, chúng ta ra cửa đợi họ đi.|F|kuaiyao|travel|飞机就要到了 là máy bay sắp đến.
L2|男：你别再买了，我拿不了了。;女：再看一家，看完就走。|Em đừng mua nữa, anh xách không nổi rồi.;Xem thêm một cửa hàng nữa, xem xong là đi.|C|zaiv|shop|别再买了, 拿不了了: đã mua rất nhiều đồ.
L2|女：不好意思，请问这儿有洗手间吗？;男：有，往里面走，在左边。|Xin lỗi, xin hỏi ở đây có nhà vệ sinh không?;Có, đi vào trong, ở bên trái.|B|wang|place|洗手间在左边: nhà vệ sinh ở bên trái.
L2|男：孩子们玩得真高兴！;女：是啊，我们小时候也经常这样玩。|Bọn trẻ chơi vui thật!;Ừ, hồi nhỏ chúng ta cũng hay chơi thế này.|E|de2|family|孩子们玩 là bọn trẻ đang chơi.
L3P|snowman;womanpatients;exam;twosing;map
L3|女：你看，我们现在在这儿。;男：那我们要往右走，不是往左。|Bạn xem, chúng ta đang ở đây.;Vậy chúng ta nên đi bên phải, không phải bên trái.|E|wang|travel|Xem bản đồ để tìm đường.
L3|男：昨天晚上下了很大的雪。;女：太好了，我们出去玩雪吧！|Tối qua tuyết rơi rất lớn.;Tuyệt quá, chúng ta ra ngoài chơi tuyết đi!|A|le|weather|玩雪 là chơi tuyết.
L3|女：那个题你做对了吗？;男：不知道，时间太少了，我没做完。|Câu đó bạn làm đúng không?;Không biết, ít thời gian quá, tôi làm chưa xong.|C|result|school|做题, 没做完: chuyện làm bài thi.
L3|男：这首歌我们一起唱吧。;女：好，但是我唱得不太好。|Bài này chúng ta cùng hát đi.;Được, nhưng tôi hát không hay lắm.|D|yiqi|sport|一起唱 là cùng hát.
L3|女：今天来看病的孩子真多。;男：是啊，天气太冷了，很多孩子都病了。|Hôm nay nhiều trẻ em đến khám thật.;Ừ, trời lạnh quá, nhiều trẻ em bị ốm.|B|zhen|health|看病 là khám bệnh.
L4|男：这么多菜，我们两个人吃得完吗？;女：没关系，吃不完就拿回去。|Nhiều món thế, hai chúng ta ăn hết không?;Không sao, ăn không hết thì mang về.|女的是什么意思？|Ý người nữ là gì?|不想吃了;可以拿回家;再要一个菜|không muốn ăn nữa;có thể mang về nhà;gọi thêm một món|B||food|吃不完就拿回去: ăn không hết thì mang về.
L4|女：你不是说今天要去打球吗？;男：外面那么热，还是明天去吧。|Chẳng phải bạn nói hôm nay đi chơi bóng sao?;Bên ngoài nóng thế, để mai đi thì hơn.|男的今天为什么不去打球？|Vì sao hôm nay người nam không đi chơi bóng?|天气热;太累了;没有时间|trời nóng;mệt quá;không có thời gian|A|haishiba|sport|外面那么热 là lý do.
L4|男：你跟小王是在哪儿认识的？;女：我们是高中同学，认识十年了。|Bạn và Tiểu Vương quen nhau ở đâu?;Chúng tôi là bạn học cấp ba, quen mười năm rồi.|小王是女的的什么人？|Tiểu Vương là gì của người nữ?|丈夫;弟弟;同学|chồng;em trai;bạn học|C|shide|social|高中同学 là bạn học cấp ba.
L4|女：请问，有大一点儿的房间吗？;男：有，三楼有一间，我们去看看吧。|Xin hỏi, có phòng nào to hơn một chút không?;Có, tầng ba có một phòng, chúng ta đi xem nhé.|女的觉得现在的房间怎么样？|Người nữ thấy phòng hiện tại thế nào?|太小;太贵;太热|nhỏ quá;đắt quá;nóng quá|A|youdian|travel|Muốn phòng to hơn nghĩa là phòng này nhỏ.
L4|男：这次考试我只对了一半。;女：没关系，下次早点儿准备。|Lần thi này tôi chỉ đúng một nửa.;Không sao, lần sau chuẩn bị sớm hơn.|男的考得怎么样？|Người nam thi thế nào?|非常好;不太好;没去考|vô cùng tốt;không tốt lắm;không đi thi|B|de2|school|只对了一半 là chỉ đúng một nửa.
L5|女：你昨天给我打电话了吗？;男：打了三次，你都没说话。;女：对不起，我手机忘在公司了。;男：没事，我就是想问你明天去不去游泳。|Hôm qua bạn gọi cho tôi à?;Gọi ba lần, không lần nào bạn trả lời.;Xin lỗi, tôi quên điện thoại ở công ty.;Không sao, tôi chỉ muốn hỏi ngày mai bạn đi bơi không.|女的的手机昨天在哪儿？|Hôm qua điện thoại của người nữ ở đâu?|家里;书包里;公司|ở nhà;trong cặp;công ty|C|zaiafter|daily|手机忘在公司了: điện thoại để quên ở công ty.
L5|男：您好，我想买今天去北京的票。;女：今天的没有了，明天的可以吗？;男：明天上午有吗？;女：上午没有，下午两点有一张。|Chào chị, tôi muốn mua vé đi Bắc Kinh hôm nay.;Hôm nay hết rồi, ngày mai được không?;Sáng mai có không?;Buổi sáng không có, 2 giờ chiều có một vé.|什么时候还有票？|Khi nào còn vé?|今天晚上;明天上午;明天下午|tối nay;sáng mai;chiều mai|C|time|travel|Chỉ còn vé 明天下午两点.
L5|女：你怎么不高兴？;男：我的新手表坏了，我买了还不到一个月。;女：你去商店问问吧，可能会给你一个新的。;男：你说得对，我下午就去。|Sao bạn không vui?;Đồng hồ mới của tôi hỏng rồi, mua chưa đến một tháng.;Bạn ra cửa hàng hỏi thử, có thể họ sẽ đưa bạn cái mới.;Bạn nói đúng, chiều nay tôi đi.|男的下午要去哪儿？|Chiều nay người nam đi đâu?|商店;朋友家;公司|cửa hàng;nhà bạn;công ty|A|vv|shop|去商店问问: ra cửa hàng hỏi thử.
L5|男：这两个家，你觉得哪个好？;女：第一个离地铁站近，但是太小。;男：第二个大，就是远了一点儿。;女：远一点儿没关系，我们有孩子，还是大一点儿好。|Hai căn nhà này, bạn thấy căn nào tốt?;Căn đầu gần ga tàu điện ngầm, nhưng nhỏ quá.;Căn thứ hai to, chỉ là hơi xa.;Xa một chút không sao, chúng ta có con, to hơn vẫn tốt hơn.|女的喜欢哪个家？|Người nữ thích căn nhà nào?|近的;大的;便宜的|căn gần;căn to;căn rẻ|B|li|place|还是大一点儿好: to hơn vẫn tốt hơn.
L5|女：你每天工作到几点？;男：六点下班，但是经常七八点走。;女：那你什么时候吃晚饭？;男：回到家都快九点了，有时就不吃了。|Mỗi ngày bạn làm đến mấy giờ?;6 giờ tan làm, nhưng thường 7, 8 giờ mới về.;Vậy bạn ăn tối lúc nào?;Về đến nhà gần 9 giờ rồi, có lúc không ăn luôn.|男的怎么样？|Người nam thế nào?|他六点回家;他工作很忙;他不会做饭|anh ấy về nhà lúc 6 giờ;công việc rất bận;anh ấy không biết nấu ăn|B|doule|work|Tan làm muộn, gần 9 giờ mới về nhà: công việc bận.
R1P|twocup;swim;suncloud;map;gift;sleepyclass
R1E|雨不下了，天晴了。|Hết mưa rồi, trời nắng lên rồi.|C
R1|这是我第一次来这儿，不知道怎么走。|Đây là lần đầu tôi đến đây, không biết đi thế nào.|D|di|travel|Không biết đường nên xem bản đồ.
R1|他昨天睡得太晚，上课的时候很想睡觉。|Hôm qua anh ấy ngủ quá muộn, lúc học cứ buồn ngủ.|F|de2|school|上课的时候想睡觉 là buồn ngủ trong giờ học.
R1|我和朋友喝着咖啡说话。|Tôi và bạn vừa uống cà phê vừa nói chuyện.|A|zhe|social|喝着咖啡说话: vừa uống cà phê vừa nói chuyện.
R1|我不知道里面是什么，你自己打开看吧。|Tôi không biết bên trong là gì, bạn tự mở ra xem đi.|E|vv|social|打开看: mở ra xem, là hộp quà.
R1|虽然水有点儿冷，但是他游得很快。|Tuy nước hơi lạnh nhưng anh ấy bơi rất nhanh.|B|suiran|sport|游 là bơi.
R2B|地;告诉;帮;从;外国;错|(trợ từ);nói cho biết;giúp;từ;nước ngoài;sai
R2E|（）我家到公司要半个小时。|Từ nhà tôi đến công ty mất nửa tiếng.|D
R2|孩子们高兴（）跑过来了。|Bọn trẻ vui vẻ chạy tới.|A|dede|family|Tính từ + 地 + động từ.
R2|不好意思，我打（）电话了。|Xin lỗi, tôi gọi nhầm số.|F|result|social|打错电话 là gọi nhầm số.
R2|他有很多（）朋友，有的是美国人。|Anh ấy có nhiều bạn nước ngoài, có người là người Mỹ.|E||social|外国朋友 là bạn nước ngoài.
R2|A：你能（）我拿一下书包吗？;B：可以，给我吧。|Bạn cầm giúp tôi cặp sách được không?;Được, đưa tôi.|C|neng|social|帮我拿 là cầm giúp tôi.
R2|A：这件事你别（）他。;B：好，我什么都不说。|Chuyện này bạn đừng nói cho anh ấy.;Được, tôi không nói gì cả.|B|bie|social|告诉 + người là nói cho ai biết.
R3O|你怎么一个人在这儿？;但是他每天都在学。;虽然不大，但是很舒服。;我也想知道是谁送的。;我三点就开始等你了。;那我们坐后面吧。|Sao bạn ở đây một mình?;Nhưng ngày nào anh ấy cũng học.;Tuy không to nhưng rất dễ chịu.;Tôi cũng muốn biết ai tặng.;Tôi đợi bạn từ ba giờ rồi.;Vậy chúng ta ngồi phía sau đi.
R3E|前面已经没有椅子了。|Phía trước hết ghế rồi.|F
R3|这是我的新房间。|Đây là phòng mới của tôi.|C|suiran|place|Câu C tả căn phòng.
R3|都四点了，你怎么来得这么晚？|Đã bốn giờ rồi, sao bạn đến muộn thế?|E|doule|time|Đợi từ ba giờ, giờ đã bốn giờ.
R3|他汉语说得还不太好。|Anh ấy nói tiếng Trung chưa giỏi lắm.|B|de2|school|Chưa giỏi, nhưng ngày nào cũng học.
R3|桌子上怎么有这么多花？|Sao trên bàn có nhiều hoa thế?|D|zenmeq|social|送 đi với 花: không biết ai tặng.
R3|他们都回家了，就你还没走。|Họ về nhà hết rồi, chỉ còn bạn chưa về.|A|jiu|daily|Mọi người về hết nên bạn ở một mình.
R4O|是的，我每天都走着上班。;不是，是我姐姐给我做的。;没有，他只学了两个月。;坐第二个，第一个太小了。;对，所以我早上就准备好了。|Đúng, ngày nào tôi cũng đi bộ đi làm.;Không, chị tôi làm cho tôi đấy.;Không, anh ấy chỉ học hai tháng.;Ngồi cái thứ hai, cái thứ nhất nhỏ quá.;Đúng, nên tôi chuẩn bị xong từ sáng rồi.
R4|他是不是学过很多年？|Có phải anh ấy học nhiều năm rồi không?|C|dur|school|没有: không, chỉ hai tháng.
R4|这件衣服是买的吗？|Chiếc áo này là mua à?|B|shide|shop|不是…是…给我做的: không phải mua.
R4|你家离公司很近吧？|Nhà bạn gần công ty lắm nhỉ?|A|li|work|Gần nên đi bộ đi làm.
R4|今天晚上你爸爸妈妈要来吃饭？|Tối nay bố mẹ bạn đến ăn cơm à?|E|yinwei|family|Có khách nên chuẩn bị từ sáng.
R4|这里有两把椅子，坐哪个？|Ở đây có hai cái ghế, ngồi cái nào?|D|di|daily|哪个 hỏi cái nào: 第二个.
R5|我去年不喜欢运动，走一会儿路就累。今年开始，我每周游泳两次，现在身体好多了。|Năm ngoái tôi không thích vận động, đi một lát đã mệt. Từ năm nay, mỗi tuần tôi bơi hai lần, giờ khỏe hơn nhiều.|说话人现在怎么样？|Bây giờ người nói thế nào?|身体很好;走路很累;不运动|khỏe;đi bộ là mệt;không vận động|A|biamt|health|现在身体好多了 là giờ khỏe hơn nhiều.
R5|小月说她六点到，但是都六点半了她还没来，也没打电话。我准备去车站看看。|Tiểu Nguyệt nói 6 giờ đến, nhưng 6 rưỡi rồi vẫn chưa đến, cũng không gọi điện. Tôi định ra bến xe xem.|说话人为什么要去车站？|Vì sao người nói ra bến xe?|去坐车;去买票;去找小月|đi xe;mua vé;tìm Tiểu Nguyệt|C|yinwei|social|Tiểu Nguyệt chưa đến nên ra bến xe tìm.
R5|这个包颜色很好看，也不贵，就是有点儿小，没有我的电脑大。我还是再看看别的吧。|Cái túi này màu đẹp, cũng không đắt, chỉ là hơi nhỏ, không to bằng máy tính của tôi. Tôi xem cái khác thì hơn.|说话人为什么不买这个包？|Vì sao người nói không mua túi này?|太贵;太小;颜色不好|đắt quá;nhỏ quá;màu không đẹp|B|haishiba|shop|有点儿小，没有电脑大: túi nhỏ quá.
R5|哥哥开了一家小饭馆。一开始来吃饭的人很少，但是他做的面真好吃，现在每天中午都要等。|Anh trai mở một quán ăn nhỏ. Lúc đầu ít khách, nhưng mì anh nấu ngon thật, giờ trưa nào cũng phải đợi.|现在饭馆怎么样？|Bây giờ quán ăn thế nào?|人很多;没有人;不卖面了|rất đông;không có ai;không bán mì nữa|A|mei|food|Phải đợi nghĩa là rất đông.
R5|儿子问我：“爸爸，为什么飞机那么大，我们看它那么小？”我告诉他，因为它飞得很高，离我们很远。|Con trai hỏi tôi: "Bố ơi, sao máy bay to thế mà mình thấy nó nhỏ vậy?" Tôi nói với con, vì nó bay rất cao, cách chúng ta rất xa.|飞机看上去为什么很小？|Vì sao máy bay trông rất nhỏ?|飞得快;它不大;离我们远|bay nhanh;nó không to;cách chúng ta xa|C|yinwei|family|飞得很高，离我们很远 là lý do.
W1B|囗;目;钅;彳;门;阝
W1E|都|đều|0⿰者_|F
W1|很多|rất nhiều|0⿰_艮|D||daily|很 có bộ 彳 (bước chân).
W1|时间|thời gian|1⿵_日|E||time|间 = 日 (mặt trời) trong 门 (cửa).
W1|回家|về nhà|0⿴_口|A||daily|回 = 口 nhỏ trong 囗 lớn.
W1|睡觉|ngủ|0⿰_垂|B||daily|睡 có bộ 目 (mắt).
W1|分钟|phút|1⿰_中|C||time|钟 = 钅 (kim loại) + 中 (zhōng, cho âm).
W2|弟弟（）我高，但是没有我大。|Em trai cao hơn tôi, nhưng không lớn tuổi bằng tôi.|比|bi|family|A 比 B 高: A cao hơn B.
W2|我吃（）这家的饺子，很好吃。|Tôi từng ăn sủi cảo của quán này, rất ngon.|过|guo|food|过 sau động từ là đã từng. 过 có bộ 辶.
W2|因（）下雨，我们没去。|Vì trời mưa, chúng tôi không đi.|为|yinwei|weather|因为 là vì.
W2|（）年我上大学了，我很高兴。|Năm nay tôi vào đại học rồi, tôi rất vui.|今|time|school|今年 là năm nay.
W2|你不要一个人去，我们一（）去。|Bạn đừng đi một mình, chúng ta cùng đi.|起|yiqi|social|一起 là cùng nhau. 起 có bộ 走.`];
