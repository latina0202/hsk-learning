/* HSK 3.0 Level 1 mock tests. The structure follows the official Level 1 sample paper, HSK（一级）样卷, from chinesetest.cn:
   listening 4 x 5 and reading 4 x 5, each part with one worked example. Every question here is original.
   One question a line, fields split by |, lists by ; and the last three fields are grammar, topic and the explanation.
   L1 text|vi|pictures|answer      L2 question|vi|options|vi|answer      L3 dialogue|vi|answer (pictures: L3P)
   L4 and R4 text|vi|question|vi|options|vi|answer      R1 sentence|vi|answer (R1P)      R2 question|vi|answer (R2O)      R3 sentence|vi|answer (R3B)
   A line ending in E is the example of its part. L1E, L2E, L4E and R4E are shared by all five tests. */
const MOCK_EXAMPLES = `
L1E|两个面包|hai cái bánh mì|book;bread2;car|B
L2E|你好吗？|Bạn khỏe không?|我很好。;我三岁。;在家里。|Tôi khỏe.;Tôi ba tuổi.;Ở trong nhà.|A
L4E|我姐姐是老师，她非常喜欢小朋友。|Chị gái tôi là giáo viên, chị rất thích trẻ em.|谁是老师？|Ai là giáo viên?|妈妈;妹妹;姐姐|mẹ;em gái;chị gái|C
R4E|今天天气很好，我们去外边玩吧。|Hôm nay thời tiết đẹp, chúng ta ra ngoài chơi đi.|今天天气怎么样？|Hôm nay thời tiết thế nào?|很冷;很好;下雨|rất lạnh;rất đẹp;trời mưa|B`;
const MOCK_TESTS = [`
L1|一杯牛奶|một cốc sữa|tea;milk;bread|B|mw|food|杯 là lượng từ cho đồ uống, 牛奶 là sữa. Hình A là trà (茶).
L1|两只猫|hai con mèo|dog2;cat1;cat2|C|mw|daily|两只 là hai con, 猫 là mèo. Hình A là chó (狗), hình B chỉ có một con.
L1|妈妈和女儿|mẹ và con gái|momgirl;dadboy;friends|A|he|family|和 nối hai người: 妈妈 (mẹ) và 女儿 (con gái).
L1|坐火车|đi tàu hỏa|taxi;plane;train|C||trans|坐 là đi bằng, 火车 là tàu hỏa. Taxi là 出租车, máy bay là 飞机.
L1|在睡觉|đang ngủ|eating;sleeping;reading|B|prog|daily|在 trước động từ là đang làm, 睡觉 là ngủ.
L2|你叫什么名字？|Bạn tên là gì?|我叫小月。;我很好。;她是老师。|Tôi tên là Tiểu Nguyệt.;Tôi khỏe.;Cô ấy là giáo viên.|A|jiao|info|Hỏi tên 叫什么名字 thì trả lời bằng 叫 + tên.
L2|你儿子几岁了？|Con trai bạn mấy tuổi rồi?|十个。;十块钱。;十岁。|Mười cái.;Mười đồng.;Mười tuổi.|C|sui|info|几岁 hỏi tuổi nên câu trả lời có 岁.
L2|你喝什么？|Bạn uống gì?|我在家。;我喝茶。;很贵。|Tôi ở nhà.;Tôi uống trà.;Rất đắt.|B|wh|food|什么 đứng ở chỗ của câu trả lời: 喝什么 thì đáp 喝茶.
L2|这是谁的书？|Đây là sách của ai?|是我的书。;一本书。;在看书。|Là sách của tôi.;Một quyển sách.;Đang đọc sách.|A|de|school|谁的 hỏi của ai, nên đáp 我的书 (sách của tôi).
L2|你有几个姐姐？|Bạn có mấy chị gái?|两点。;二号。;两个。|Hai giờ.;Mùng hai.;Hai người.|C|ji|family|几个 hỏi số lượng: 两个. 点 là giờ, 号 là ngày.
L3P|noodles;doctorsick;cat1;bookprice;rain;phonecall
L3E|女：你的猫真漂亮！;男：谢谢！|Con mèo của bạn đẹp thật!;Cảm ơn!|C
L3|男：外边天气怎么样？;女：下雨了。|Bên ngoài thời tiết thế nào?;Mưa rồi.|E|newle|weather|下雨 là trời mưa, 了 báo tình hình mới.
L3|女：你想吃什么？;男：我想吃面条儿。|Bạn muốn ăn gì?;Tôi muốn ăn mì.|A|xiang|food|面条儿 là mì sợi.
L3|男：医生，我生病了。;女：请坐。|Bác sĩ ơi, tôi bị ốm rồi.;Mời ngồi.|B|qing|health|医生 (bác sĩ) và 生病 (bị ốm) cho biết đây là cảnh khám bệnh.
L3|女：这本书多少钱？;男：三十块。|Quyển sách này bao nhiêu tiền?;Ba mươi đồng.|D|kuai|shop|这本书 là quyển sách này, 多少钱 hỏi giá.
L3|男：喂，你在家吗？;女：我在学校。|A lô, bạn có ở nhà không?;Tôi ở trường.|F|zai|daily|喂 là "a lô", chỉ dùng khi gọi điện thoại.
L4|我爸爸是医生，他在医院工作。|Bố tôi là bác sĩ, ông làm việc ở bệnh viện.|爸爸在哪儿工作？|Bố làm việc ở đâu?|学校;医院;商店|trường học;bệnh viện;cửa hàng|B|zai|work|在 + nơi chốn + động từ: 在医院工作 là làm việc ở bệnh viện.
L4|今天是星期三，明天我不上班。|Hôm nay là thứ Tư, ngày mai tôi không đi làm.|今天星期几？|Hôm nay là thứ mấy?|星期二;星期四;星期三|thứ Ba;thứ Năm;thứ Tư|C|date|date|Nghe được 今天是星期三. Trong tiếng Trung thứ Hai là 星期一 nên 星期三 là thứ Tư.
L4|我早上吃面包，喝牛奶。|Buổi sáng tôi ăn bánh mì, uống sữa.|说话人早上喝什么？|Buổi sáng người nói uống gì?|牛奶;茶;水|sữa;trà;nước|A|time|food|吃 đi với 面包, 喝 đi với 牛奶. Câu hỏi hỏi 喝.
L4|我有一个姐姐，没有弟弟。|Tôi có một chị gái, không có em trai.|说话人有什么家人？|Người nói có người thân nào?|哥哥;姐姐;弟弟|anh trai;chị gái;em trai|B|you|family|有姐姐 là có chị gái, 没有弟弟 là không có em trai.
L4|小月坐出租车去学校。|Tiểu Nguyệt đi taxi đến trường.|小月怎么去学校？|Tiểu Nguyệt đến trường bằng gì?|坐火车;开车;坐出租车|đi tàu hỏa;lái xe;đi taxi|C|zenme|trans|怎么去 hỏi đi bằng cách nào: 坐出租车.
R1P|milk;teacher;parents;clock8;tv;doghouse
R1E|我的房间里有电视。|Trong phòng tôi có tivi.|E
R1|他们是我的爸爸和妈妈。|Họ là bố và mẹ của tôi.|C|he|family|爸爸和妈妈 là bố và mẹ.
R1|我喜欢喝牛奶。|Tôi thích uống sữa.|A||food|牛奶 là sữa bò.
R1|现在八点了。|Bây giờ tám giờ rồi.|D|dian|time|八点 là tám giờ.
R1|她是老师。|Cô ấy là giáo viên.|B|shi|work|老师 là giáo viên, đứng cạnh bảng.
R1|我家有一只狗。|Nhà tôi có một con chó.|F|you|family|一只狗 là một con chó.
R2O|五块钱。;会说一点儿。;我是中国人。;不是，她是我妹妹。;晚上六点。;不客气。|Năm đồng.;Biết nói một chút.;Tôi là người Trung Quốc.;Không phải, cô ấy là em gái tôi.;Sáu giờ tối.;Đừng khách sáo.
R2E|谢谢你！|Cảm ơn bạn!|F
R2|你是哪国人？|Bạn là người nước nào?|C|wh|info|哪国人 hỏi quốc tịch, nên đáp tên nước + 人.
R2|你什么时候回家？|Khi nào bạn về nhà?|E|wh|time|什么时候 hỏi thời gian: 晚上六点.
R2|苹果多少钱一个？|Táo bao nhiêu tiền một quả?|A|kuai|shop|多少钱 hỏi giá: 五块钱.
R2|她是你姐姐吗？|Cô ấy là chị gái bạn à?|D|ma|family|Câu hỏi 是…吗 trả lời bằng 是 hoặc 不是.
R2|你会说汉语吗？|Bạn biết nói tiếng Trung không?|B|xiang|school|Hỏi 会…吗 thì đáp bằng 会.
R3B|漂亮;住;本;喜欢;昨天;和|đẹp;sống, ở;quyển;thích;hôm qua;và
R3E|我（）吃水果。|Tôi thích ăn trái cây.|D
R3|我买了两（）书。|Tôi đã mua hai quyển sách.|C|mw|shop|Giữa số và danh từ cần lượng từ. 书 dùng 本.
R3|你现在（）哪儿？|Bây giờ bạn sống ở đâu?|B|wh|info|Trước 哪儿 cần một động từ: 住哪儿 là sống ở đâu.
R3|你的衣服真（）！|Quần áo của bạn đẹp thật!|A|hen|shop|Sau 真 (thật) cần một tính từ: 漂亮.
R3|（）我没有上班。|Hôm qua tôi không đi làm.|E|time|work|Từ chỉ thời gian đứng đầu câu. 没有 + động từ nói việc đã không xảy ra nên chọn 昨天.
R3|爸爸（）妈妈都在家。|Bố và mẹ đều ở nhà.|F|he|family|Hai người được nối bằng 和, sau đó mới dùng 都.
R4|我叫小月，今年二十岁，是大学生。|Tôi tên là Tiểu Nguyệt, năm nay hai mươi tuổi, là sinh viên.|小月是什么人？|Tiểu Nguyệt là ai?|老师;医生;大学生|giáo viên;bác sĩ;sinh viên|C|shi|info|Trong bài có 是大学生.
R4|我们中午在饭店吃饺子，晚上在家吃米饭。|Buổi trưa chúng tôi ăn sủi cảo ở nhà hàng, buổi tối ăn cơm ở nhà.|他们中午吃什么？|Buổi trưa họ ăn gì?|饺子;米饭;面包|sủi cảo;cơm;bánh mì|A|time|food|中午 (trưa) đi với 饺子, 晚上 (tối) đi với 米饭.
R4|今天很冷，你不要穿这件衣服。|Hôm nay rất lạnh, bạn đừng mặc chiếc áo này.|今天天气怎么样？|Hôm nay thời tiết thế nào?|很热;很冷;下雨|rất nóng;rất lạnh;trời mưa|B|hen|weather|今天很冷 là hôm nay rất lạnh.
R4|商店在书店后边，超市在书店前边。|Cửa hàng ở phía sau hiệu sách, siêu thị ở phía trước hiệu sách.|超市在哪儿？|Siêu thị ở đâu?|书店前边;书店后边;商店里|phía trước hiệu sách;phía sau hiệu sách;trong cửa hàng|A|zai|place|超市 ở 前边 (phía trước). Ở 后边 (phía sau) là 商店.
R4|这个手机太贵了，我不买。|Chiếc điện thoại này đắt quá, tôi không mua.|说话人觉得手机怎么样？|Người nói thấy điện thoại thế nào?|很小;很新;很贵|rất nhỏ;rất mới;rất đắt|C|tai|shop|太贵了 nghĩa là đắt quá.`,`
L1|三本书|ba quyển sách|book;book3;pencil3|B|mw|school|三本 là ba quyển. Hình A chỉ có một quyển.
L1|在打电话|đang gọi điện thoại|womanphone;womanlaptop;womantv|A|prog|daily|打电话 là gọi điện. Hình B dùng máy tính, hình C xem tivi.
L1|下雪|tuyết rơi|sun;rain;snow|C||weather|雪 là tuyết, 雨 là mưa.
L1|男医生|bác sĩ nam|mandoctor;manteacher;womandoctor|A||work|男 là nam, 医生 là bác sĩ. Hình C là 女医生.
L1|买衣服|mua quần áo|buyfruit;buybooks;buyclothes|C||shop|衣服 là quần áo. Hình A là 水果, hình B là 书.
L2|你去哪儿？|Bạn đi đâu?|我去商店。;星期一。;是我的书。|Tôi đi cửa hàng.;Thứ Hai.;Là sách của tôi.|A|wh|place|哪儿 hỏi nơi chốn, nên đáp một địa điểm.
L2|现在几点？|Bây giờ mấy giờ?|两个小时。;两点半。;二号。|Hai tiếng.;Hai giờ rưỡi.;Mùng hai.|B|dian|time|几点 hỏi giờ: 两点半. 两个小时 là khoảng thời gian hai tiếng.
L2|你妈妈做什么工作？|Mẹ bạn làm nghề gì?|她很高兴。;她四十岁。;她是老师。|Mẹ rất vui.;Mẹ bốn mươi tuổi.;Mẹ là giáo viên.|C|wh|work|做什么工作 hỏi nghề nghiệp.
L2|这件衣服怎么样？|Chiếc áo này thế nào?|很好看。;有两件。;我穿衣服。|Rất đẹp.;Có hai chiếc.;Tôi mặc quần áo.|A|zenme|shop|怎么样 hỏi nhận xét, nên đáp bằng tính từ.
L2|你想喝水吗？|Bạn muốn uống nước không?|我很冷。;不想，谢谢。;这是水。|Tôi rất lạnh.;Không, cảm ơn.;Đây là nước.|B|xiang|food|Hỏi 想…吗 thì đáp 想 hoặc 不想.
L3P|plane;mantv;dog1;girl;teapot;taxi
L3E|女：这是你的狗吗？;男：对，它叫小白。|Đây là chó của bạn à?;Đúng, nó tên là Tiểu Bạch.|C
L3|男：你的飞机几点到？;女：下午三点。|Máy bay của bạn mấy giờ đến?;Ba giờ chiều.|A|dian|trans|飞机 là máy bay.
L3|女：你在做什么？;男：我在看电视。|Bạn đang làm gì?;Tôi đang xem tivi.|B|prog|daily|看电视 là xem tivi.
L3|男：你好，我去医院。;女：好的，请坐。|Chào chị, tôi đi bệnh viện.;Vâng, mời lên xe.|F|qu|trans|Khách nói nơi muốn đến và được mời lên xe: đây là taxi.
L3|女：你的女儿真漂亮！;男：谢谢，她三岁了。|Con gái anh xinh thật!;Cảm ơn, cháu ba tuổi rồi.|D|sui|family|女儿 là con gái, 三岁 là ba tuổi.
L3|男：请喝茶。;女：谢谢，这个茶真好喝。|Mời uống trà.;Cảm ơn, trà này ngon thật.|E|qing|food|茶 là trà, trong hình có ấm trà.
L4|我星期六去看电影，星期天在家休息。|Thứ Bảy tôi đi xem phim, Chủ nhật nghỉ ở nhà.|说话人星期天做什么？|Chủ nhật người nói làm gì?|看电影;休息;工作|xem phim;nghỉ ngơi;làm việc|B|date|daily|星期天 đi với 在家休息. 看电影 là việc của thứ Bảy.
L4|我儿子八岁，他在上小学。|Con trai tôi tám tuổi, cháu đang học tiểu học.|他儿子几岁？|Con trai người ấy mấy tuổi?|六岁;七岁;八岁|sáu tuổi;bảy tuổi;tám tuổi|C|sui|family|Nghe được 八岁 là tám tuổi.
L4|这个杯子二十块，那个杯子三十块。|Cái cốc này hai mươi đồng, cái cốc kia ba mươi đồng.|那个杯子多少钱？|Cái cốc kia bao nhiêu tiền?|三十块;二十块;五十块|ba mươi đồng;hai mươi đồng;năm mươi đồng|A|kuai|shop|Phân biệt 这个 (cái này) và 那个 (cái kia). 那个 là 三十块.
L4|我会说汉语，不会写汉字。|Tôi biết nói tiếng Trung, không biết viết chữ Hán.|说话人会做什么？|Người nói biết làm gì?|写汉字;说汉语;开车|viết chữ Hán;nói tiếng Trung;lái xe|B|xiang|school|会说汉语 là biết, 不会写汉字 là không biết.
L4|我的手机在桌子上，电脑在椅子上。|Điện thoại của tôi ở trên bàn, máy tính ở trên ghế.|手机在哪儿？|Điện thoại ở đâu?|椅子上;杯子里;桌子上|trên ghế;trong cốc;trên bàn|C|zai|place|手机在桌子上. Ở trên ghế là 电脑.
R1P|mancar;eggs;hot;womansing;writing;womandoctor
R1E|他在写字。|Anh ấy đang viết chữ.|E
R1|妹妹在唱歌。|Em gái đang hát.|D|prog|daily|唱歌 là hát.
R1|桌子上有三个鸡蛋。|Trên bàn có ba quả trứng gà.|B|thereis|food|鸡蛋 là trứng gà. Nơi chốn + 有 + đồ vật.
R1|爸爸开车去上班。|Bố lái xe đi làm.|A|qu|trans|开车 là lái xe.
R1|她在医院工作。|Cô ấy làm việc ở bệnh viện.|F|zai|work|医院 là bệnh viện, hình là nữ bác sĩ.
R1|今天真热！|Hôm nay nóng thật!|C|hen|weather|热 là nóng.
R2O|没有，我不想吃。;他是我的同学。;他非常忙。;我坐车去。;在电影院前边。;再见！|Chưa, tôi không muốn ăn.;Cậu ấy là bạn học của tôi.;Bố rất bận.;Tôi đi xe.;Ở phía trước rạp chiếu phim.;Tạm biệt!
R2E|明天见！|Mai gặp nhé!|F
R2|你爸爸忙吗？|Bố bạn có bận không?|C|ma|work|Hỏi 忙吗 thì đáp về mức độ bận: 非常忙.
R2|饭店在哪儿？|Nhà hàng ở đâu?|E|zai|place|在哪儿 hỏi vị trí, đáp 在 + nơi chốn.
R2|你怎么去学校？|Bạn đi đến trường bằng gì?|D|zenme|trans|怎么去 hỏi phương tiện: 坐车去.
R2|你吃早饭了吗？|Bạn ăn sáng chưa?|A|lema|food|Câu hỏi 了吗, chưa làm thì đáp 没有.
R2|那个人是谁？|Người kia là ai?|B|wh|info|谁 hỏi người: 我的同学.
R3B|起床;贵;认识;水果;怎么;了|thức dậy;đắt;quen biết;trái cây;thế nào;(trợ từ) rồi
R3E|超市里有很多（）。|Trong siêu thị có rất nhiều trái cây.|D
R3|我早上六点（）。|Tôi thức dậy lúc sáu giờ sáng.|A|time|daily|Sau thời gian là động từ: 六点起床.
R3|你（）王老师吗？|Bạn có quen thầy Vương không?|C|ma|info|认识 + người là quen biết ai.
R3|请问，这个字（）读？|Xin hỏi, chữ này đọc thế nào?|E|zenme|school|怎么 + động từ hỏi cách làm.
R3|这个电脑太（）了，我不买。|Máy tính này đắt quá, tôi không mua.|B|tai|shop|太…了 kẹp một tính từ ở giữa: 太贵了.
R3|外边下雨（）。|Bên ngoài mưa rồi.|F|newle|weather|了 cuối câu báo tình hình mới.
R4|王先生有一个儿子和一个女儿。儿子是医生，女儿是老师。|Ông Vương có một con trai và một con gái. Con trai là bác sĩ, con gái là giáo viên.|谁是老师？|Ai là giáo viên?|王先生;儿子;女儿|ông Vương;con trai;con gái|C|he|family|女儿是老师. Con trai (儿子) là bác sĩ.
R4|我们学校有一个书店，书店里有很多中文书。|Trường chúng tôi có một hiệu sách, trong hiệu sách có rất nhiều sách tiếng Trung.|书店在哪儿？|Hiệu sách ở đâu?|学校里;医院里;公司里|trong trường;trong bệnh viện;trong công ty|A|thereis|school|学校有一个书店 nghĩa là hiệu sách ở trong trường.
R4|小月，今天晚上我不回家吃饭，你和妈妈吃吧。|Tiểu Nguyệt, tối nay bố không về nhà ăn cơm, con và mẹ ăn đi.|说话人晚上做什么？|Buổi tối người nói thế nào?|在家吃饭;不回家吃饭;和妈妈吃饭|ăn cơm ở nhà;không về nhà ăn cơm;ăn cơm với mẹ|B|ba|daily|Bài viết 我不回家吃饭.
R4|今天是八月三号，我朋友八月五号来中国。|Hôm nay là mùng 3 tháng 8, bạn tôi mùng 5 tháng 8 đến Trung Quốc.|朋友几号来？|Người bạn đến ngày mấy?|三号;五号;八号|mùng ba;mùng năm;mùng tám|B|date|date|Hôm nay là 三号, còn bạn đến ngày 五号.
R4|我昨天买了一件新衣服，很便宜，三十块钱。|Hôm qua tôi mua một chiếc áo mới, rất rẻ, ba mươi đồng.|说话人昨天买了什么？|Hôm qua người nói đã mua gì?|手机;杯子;衣服|điện thoại;cốc;quần áo|C|le|shop|买了一件新衣服: 件 là lượng từ của quần áo.`,`
L1|六点半|sáu giờ rưỡi|clock630;clock730;clock6|A|dian|time|半 là rưỡi, nên kim dài chỉ số 6. Hình C là 六点.
L1|爸爸在做饭|bố đang nấu ăn|womancook;manread;mancook|C|prog|family|爸爸 là bố, 做饭 là nấu ăn. Hình A là 妈妈.
L1|五个苹果|năm quả táo|apple3;apple5;apple4|B|mw|food|五个 là năm quả. Đếm kỹ số táo trong hình.
L1|去医院|đi bệnh viện|hospital;school;shop|A|qu|place|医院 là bệnh viện. 学校 là trường, 商店 là cửa hàng.
L1|很多人|rất nhiều người|oneman;friends;crowd|C||daily|很多 là rất nhiều.
L2|你昨天做什么了？|Hôm qua bạn đã làm gì?|我看电影了。;明天去。;是我的书。|Tôi đã xem phim.;Ngày mai đi.;Là sách của tôi.|A|le|daily|昨天…了 hỏi việc đã làm, nên câu đáp cũng có 了.
L2|你的房间大吗？|Phòng của bạn có rộng không?|两个房间。;在外边。;不太大。|Hai phòng.;Ở bên ngoài.;Không rộng lắm.|C|tai|place|大吗 thì đáp 大 hoặc 不太大 (không rộng lắm).
L2|你们几点上课？|Mấy giờ các bạn vào học?|上午九点。;星期三。;两个小时。|Chín giờ sáng.;Thứ Tư.;Hai tiếng.|A|dian|school|几点 hỏi giờ cụ thể, không hỏi thứ hay thời lượng.
L2|喂，你能听见吗？|A lô, bạn nghe thấy không?|很好听。;能，请说。;我不会写。|Rất hay.;Được, mời nói.;Tôi không biết viết.|B|neng|daily|Hỏi 能…吗 thì đáp bằng 能.
L2|您要几个包子？|Quý khách muốn mấy cái bánh bao?|很好吃。;三块钱。;我要三个。|Rất ngon.;Ba đồng.;Tôi muốn ba cái.|C|ji|food|几个 hỏi số lượng: 三个. 三块钱 là giá tiền.
L3P|blackboard;clothestry;clock9;babysleep;train;womanlaptop
L3E|男：现在几点了？;女：九点了。|Bây giờ mấy giờ rồi?;Chín giờ rồi.|C
L3|女：这件衣服太大了。;男：这件小，您看一下。|Chiếc áo này rộng quá.;Chiếc này nhỏ, chị xem thử.|B|tai|shop|衣服 và 太大了: đang chọn quần áo.
L3|男：你在学习吗？;女：没有，我在玩电脑。|Bạn đang học à?;Không, tôi đang chơi máy tính.|F|prog|daily|玩电脑 là chơi máy tính.
L3|女：你坐火车去吗？;男：对，火车很便宜。|Bạn đi tàu hỏa à?;Đúng, tàu hỏa rất rẻ.|E|qu|trans|火车 là tàu hỏa.
L3|男：老师，这个汉字怎么写？;女：你看我写。|Cô ơi, chữ Hán này viết thế nào?;Em xem cô viết nhé.|A|zenme|school|老师 (giáo viên) viết chữ Hán trên bảng.
L3|女：孩子睡了吗？;男：睡了，不要说话。|Con ngủ chưa?;Ngủ rồi, đừng nói chuyện.|D|lema|family|孩子睡了 là đứa bé đã ngủ.
L4|我上午有课，下午没有课，下午我去找你。|Buổi sáng tôi có tiết, buổi chiều không có, chiều tôi đến tìm bạn.|说话人什么时候没有课？|Khi nào người nói không có tiết học?|上午;下午;晚上|buổi sáng;buổi chiều;buổi tối|B|you|school|下午没有课. Buổi sáng (上午) thì có tiết.
L4|王医生今天很忙，中午没有时间吃饭。|Bác sĩ Vương hôm nay rất bận, buổi trưa không có thời gian ăn cơm.|王医生今天怎么样？|Hôm nay bác sĩ Vương thế nào?|很忙;生病了;很高兴|rất bận;bị ốm;rất vui|A|hen|work|Nghe được 很忙 (rất bận).
L4|我想买新电脑，我妹妹想买新手机。|Tôi muốn mua máy tính mới, em gái tôi muốn mua điện thoại mới.|妹妹想买什么？|Em gái muốn mua gì?|电脑;电视;手机|máy tính;tivi;điện thoại|C|xiang|shop|妹妹 muốn mua 手机. Người muốn mua 电脑 là người nói.
L4|昨天很冷，今天不冷，明天会下雨。|Hôm qua rất lạnh, hôm nay không lạnh, ngày mai sẽ mưa.|明天天气怎么样？|Ngày mai thời tiết thế nào?|很冷;会下雨;很热|rất lạnh;sẽ mưa;rất nóng|B|huif|weather|会 + động từ là dự đoán: 明天会下雨.
L4|现在六点，我们七点去看电影。|Bây giờ sáu giờ, bảy giờ chúng tôi đi xem phim.|他们几点去看电影？|Mấy giờ họ đi xem phim?|七点;六点;五点|bảy giờ;sáu giờ;năm giờ|A|dian|time|Bây giờ là 六点, nhưng đi xem phim lúc 七点.
R1P|sick;womancart;boyphone;hug;womanmusic;planedown
R1E|姐姐喜欢听歌。|Chị gái thích nghe nhạc.|E
R1|她在超市买东西。|Cô ấy đang mua đồ ở siêu thị.|B|zai|shop|超市 là siêu thị, 买东西 là mua đồ.
R1|他们是好朋友。|Họ là bạn tốt của nhau.|D|shi|info|朋友 là bạn bè.
R1|儿子在玩手机。|Con trai đang chơi điện thoại.|C|prog|family|玩手机 là chơi điện thoại.
R1|他生病了，在家休息。|Anh ấy bị ốm, đang nghỉ ở nhà.|A|newle|health|生病 là bị ốm.
R1|飞机到了。|Máy bay đến rồi.|F|newle|trans|飞机 là máy bay, 到了 là đến rồi.
R2O|有，什么事？;她十五岁。;可以，你看吧。;吃面条儿，怎么样？;不认识，她是谁？;爱吃。|Có, việc gì thế?;Em ấy mười lăm tuổi.;Được, bạn xem đi.;Ăn mì nhé, thế nào?;Không quen, cô ấy là ai?;Có, thích ăn.
R2E|你爱吃包子吗？|Bạn có thích ăn bánh bao không?|F
R2|我可以看你的书吗？|Tôi xem sách của bạn được không?|C|neng|school|Xin phép bằng 可以…吗, đồng ý thì đáp 可以.
R2|你认识那个女学生吗？|Bạn có quen bạn nữ sinh kia không?|E|ma|info|认识…吗, không quen thì đáp 不认识.
R2|晚饭我们吃什么？|Bữa tối chúng ta ăn gì?|D|wh|food|吃什么 hỏi món ăn: 面条儿.
R2|你妹妹多大了？|Em gái bạn bao nhiêu tuổi rồi?|B|sui|family|多大 hỏi tuổi, đáp bằng số + 岁.
R2|你现在有没有时间？|Bây giờ bạn có thời gian không?|A|vnv|time|有没有 là câu hỏi có hay không, đáp 有 hoặc 没有.
R3B|问题;多少;正在;便宜;开;没有|câu hỏi;bao nhiêu;đang;rẻ;lái, mở;không (đã không)
R3E|苹果不贵，很（）。|Táo không đắt, rất rẻ.|D
R3|这个手机（）钱？|Chiếc điện thoại này bao nhiêu tiền?|B|ji|shop|多少钱 là bao nhiêu tiền.
R3|我可以问你一个（）吗？|Tôi hỏi bạn một câu được không?|A|neng|school|一个 + danh từ: 问一个问题 là hỏi một câu.
R3|爸爸（）看电视，你不要说话。|Bố đang xem tivi, con đừng nói chuyện.|C|prog|family|正在 + động từ là đang làm.
R3|哥哥会（）车。|Anh trai biết lái xe.|E|xiang|trans|开车 là lái xe.
R3|我昨天（）去上课。|Hôm qua tôi không đi học.|F|bu|school|Việc đã không xảy ra dùng 没有, không dùng 不.
R4|我家前边有一个小学，我儿子在那儿上学。|Trước nhà tôi có một trường tiểu học, con trai tôi học ở đó.|小学在哪儿？|Trường tiểu học ở đâu?|家后边;家前边;书店里|sau nhà;trước nhà;trong hiệu sách|B|thereis|place|家前边有一个小学: trước nhà có trường tiểu học.
R4|小月会说中文，也会写汉字。她不会开车。|Tiểu Nguyệt biết nói tiếng Trung, cũng biết viết chữ Hán. Cô ấy không biết lái xe.|小月会做什么？|Tiểu Nguyệt biết làm gì?|开车;做饭;写汉字|lái xe;nấu ăn;viết chữ Hán|C|ye|school|也会写汉字 là cũng biết viết chữ Hán. 开车 thì không biết.
R4|这家店的菜很好吃，也不贵，我们星期天再来吧。|Món của tiệm này rất ngon, cũng không đắt, Chủ nhật chúng ta lại đến nhé.|说话人觉得菜怎么样？|Người nói thấy món ăn thế nào?|很好吃;太贵了;太少了|rất ngon;đắt quá;ít quá|A|hen|food|很好吃 là rất ngon, 不贵 là không đắt.
R4|爸爸昨天坐火车回家，晚上十点到家。|Hôm qua bố đi tàu hỏa về nhà, mười giờ tối thì đến nhà.|爸爸什么时候到家？|Bố đến nhà lúc nào?|早上十点;下午四点;晚上十点|mười giờ sáng;bốn giờ chiều;mười giờ tối|C|dian|trans|晚上十点 là mười giờ tối. 早上 là buổi sáng.
R4|我有两个哥哥，一个姐姐，没有弟弟和妹妹。|Tôi có hai anh trai, một chị gái, không có em trai và em gái.|说话人有几个哥哥？|Người nói có mấy anh trai?|一个;两个;三个|một;hai;ba|B|you|family|两个哥哥 là hai anh trai. 一个 là số chị gái.`,`
L1|他在开车|anh ấy đang lái xe|mancar;manbike;manwalk|A|prog|trans|开车 là lái xe ô tô.
L1|学生在读书|học sinh đang đọc sách|studentphone;studentbook;studentsleep|B|prog|school|读书 là đọc sách. Hình A chơi điện thoại, hình C ngủ.
L1|四十块钱|bốn mươi đồng|price14;price4;price40|C|kuai|shop|四十 là 40, 十四 là 14. Nghe kỹ thứ tự.
L1|女老师和学生们|cô giáo và các học sinh|womanclass;manclass;womanpatients|A|he|school|女老师 là cô giáo. Hình B là 男老师.
L1|桌子下边有一只狗|dưới bàn có một con chó|dogontable;catundertable;dogundertable|C|thereis|place|下边 là bên dưới, 狗 là chó. Hình A là 上边, hình B là 猫.
L2|你的手机呢？|Điện thoại của bạn đâu?|在房间里。;我有手机。;非常新。|Ở trong phòng.;Tôi có điện thoại.;Rất mới.|A|ne|daily|Danh từ + 呢？ khi tìm đồ nghĩa là "… đâu rồi?", nên đáp nơi chốn.
L2|我们去看电影，好吗？|Chúng ta đi xem phim nhé?|很好看。;好的，几点去？;我看见了。|Rất hay.;Được, mấy giờ đi?;Tôi nhìn thấy rồi.|B|haoma|daily|好吗 là lời rủ, đồng ý thì đáp 好的.
L2|你吃不吃苹果？|Bạn có ăn táo không?|一个苹果。;在桌子上。;不吃，谢谢。|Một quả táo.;Ở trên bàn.;Không ăn, cảm ơn.|C|vnv|food|吃不吃 là câu hỏi có hay không: 吃 hoặc 不吃.
L2|你们什么时候去中国？|Khi nào các bạn đi Trung Quốc?|坐飞机。;明年八月。;两个人。|Đi máy bay.;Tháng tám năm sau.;Hai người.|B|wh|date|什么时候 hỏi thời gian. 坐飞机 trả lời cho 怎么去.
L2|这个字你会写吗？|Chữ này bạn biết viết không?|会，你看。;我没有写。;很多字。|Biết, bạn xem này.;Tôi không viết.;Rất nhiều chữ.|A|xiang|school|会…吗 thì đáp 会 hoặc 不会.
L3P|ricemeal;snowman;water;hospital;momgirl;bookstack
L3E|女：你喜欢喝什么？;男：我喜欢喝水。|Bạn thích uống gì?;Tôi thích uống nước.|C
L3|男：女士，您想吃什么？;女：我要米饭和菜。|Thưa cô, cô muốn ăn gì?;Tôi muốn cơm và thức ăn.|A|xiang|food|米饭和菜 là cơm và thức ăn.
L3|女：你昨天去哪儿了？;男：我去医院看病了。|Hôm qua bạn đi đâu?;Tôi đi bệnh viện khám bệnh.|D|le|health|医院 là bệnh viện, 看病 là khám bệnh.
L3|男：外边冷吗？;女：很冷，下大雪了。|Bên ngoài có lạnh không?;Rất lạnh, tuyết rơi nhiều.|B|newle|weather|下大雪 là tuyết rơi nhiều.
L3|女：你的中文书真多！;男：我非常喜欢读书。|Sách tiếng Trung của bạn nhiều thật!;Tôi rất thích đọc sách.|F||school|中文书真多 là có rất nhiều sách tiếng Trung.
L3|男：她是你妹妹吗？;女：不是，她是我女儿。|Em ấy là em gái bạn à?;Không, cháu là con gái tôi.|E|shi|family|女儿 là con gái, nên hình là mẹ và bé gái.
L4|我今天开车上班，明天坐出租车上班。|Hôm nay tôi lái xe đi làm, ngày mai đi taxi.|说话人明天怎么上班？|Ngày mai người nói đi làm bằng gì?|开车;坐出租车;坐火车|lái xe;đi taxi;đi tàu hỏa|B|zenme|trans|Câu hỏi hỏi 明天: 坐出租车. 开车 là hôm nay.
L4|小月买了三本书，大明买了五本书。|Tiểu Nguyệt mua ba quyển sách, Đại Minh mua năm quyển.|大明买了几本书？|Đại Minh mua mấy quyển sách?|三本;八本;五本|ba quyển;tám quyển;năm quyển|C|le|shop|大明 mua 五本. 三本 là của 小月.
L4|我不喜欢喝牛奶，我喜欢喝茶，我爸爸也喜欢喝茶。|Tôi không thích uống sữa, tôi thích uống trà, bố tôi cũng thích uống trà.|爸爸喜欢喝什么？|Bố thích uống gì?|茶;水;牛奶|trà;nước;sữa|A|ye|food|也 là cũng: bố cũng thích 茶.
L4|现在是十点半，王老师十一点来学校。|Bây giờ là mười giờ rưỡi, thầy Vương mười một giờ đến trường.|王老师几点来学校？|Mấy giờ thầy Vương đến trường?|十点;十一点;十点半|mười giờ;mười một giờ;mười giờ rưỡi|B|dian|time|十点半 là bây giờ, còn thầy đến lúc 十一点.
L4|我女朋友在书店工作，她非常喜欢看书。|Bạn gái tôi làm việc ở hiệu sách, cô ấy rất thích đọc sách.|女朋友在哪儿工作？|Bạn gái làm việc ở đâu?|学校;电影院;书店|trường học;rạp chiếu phim;hiệu sách|C|zai|work|在书店工作 là làm việc ở hiệu sách.
R1P|school;kidsplay;water;manphone;bread3;frown
R1E|我买了三个面包。|Tôi đã mua ba cái bánh mì.|E
R1|我的朋友在打电话。|Bạn tôi đang gọi điện thoại.|D|prog|daily|打电话 là gọi điện thoại.
R1|他今天不高兴。|Hôm nay anh ấy không vui.|F|bu|daily|不高兴 là không vui.
R1|这是我们学校。|Đây là trường của chúng tôi.|A|shi|school|学校 là trường học.
R1|孩子们在外边玩。|Bọn trẻ đang chơi ở bên ngoài.|B|zai|daily|孩子们 là bọn trẻ, 在外边玩 là chơi ngoài trời.
R1|请给我一杯水。|Xin cho tôi một cốc nước.|C|qing|food|一杯水 là một cốc nước.
R2O|这儿有衣服，你穿吧。;坐出租车去吧。;不会，明天天气很好。;在大学。;是我哥哥的东西。;谢谢！|Ở đây có áo, bạn mặc đi.;Đi taxi đi.;Không, ngày mai thời tiết đẹp.;Ở trường đại học.;Là đồ của anh trai tôi.;Cảm ơn!
R2E|请坐！|Mời ngồi!|F
R2|你的汉语真好！你在哪儿学习？|Tiếng Trung của bạn tốt thật! Bạn học ở đâu?|D|wh|school|在哪儿 hỏi nơi chốn: 在大学.
R2|明天会下雨吗？|Ngày mai có mưa không?|C|huif|weather|Hỏi 会…吗, đáp 会 hoặc 不会.
R2|我有点儿冷。|Tôi hơi lạnh.|A|yidianr|weather|Có người kêu lạnh, câu đáp hợp lý là mời mặc áo: 你穿吧.
R2|这些是谁的东西？|Đây là đồ của ai?|E|de|daily|谁的 hỏi của ai: 我哥哥的东西.
R2|我们怎么去公司？|Chúng ta đến công ty bằng gì?|B|zenme|trans|怎么去 hỏi phương tiện: 坐出租车.
R3B|时间;给;一些;工作;觉得;里|thời gian;cho;một ít;làm việc;cảm thấy;trong
R3E|妈妈在公司（）。|Mẹ làm việc ở công ty.|D
R3|我（）这个电影很好看。|Tôi thấy bộ phim này rất hay.|E||daily|觉得 + nhận xét là "tôi thấy…".
R3|对不起，我今天没有（）。|Xin lỗi, hôm nay tôi không có thời gian.|A|you|time|没有时间 là không có thời gian.
R3|我想去超市买（）水果。|Tôi muốn đi siêu thị mua một ít trái cây.|C|mw|shop|一些 đứng trước danh từ, nghĩa là một ít.
R3|请（）我一个杯子。|Xin cho tôi một cái cốc.|B|qing|daily|给 + người + đồ vật là đưa cho ai cái gì.
R3|房间（）有四个人。|Trong phòng có bốn người.|F|thereis|place|Danh từ + 里 là ở bên trong.
R4|大明，我到电影院了。外边很冷，我在里边。|Đại Minh, tôi đến rạp phim rồi. Bên ngoài rất lạnh, tôi ở bên trong.|说话人在哪儿？|Người nói đang ở đâu?|电影院里边;电影院外边;家里|bên trong rạp phim;bên ngoài rạp phim;trong nhà|A|zai|place|我在里边 là tôi ở bên trong. 外边 chỉ nói về thời tiết.
R4|我妈妈会做很多中国菜，妈妈的饺子非常好吃。我不会做，我想学。|Mẹ tôi biết nấu nhiều món Trung Quốc, sủi cảo của mẹ rất ngon. Tôi không biết làm, tôi muốn học.|说话人想学什么？|Người nói muốn học gì?|说汉语;做菜;开车|nói tiếng Trung;nấu ăn;lái xe|B|xiang|food|Bài nói về món mẹ nấu, 我不会做，我想学 là muốn học nấu.
R4|我和姐姐都在医院工作。她是医生，我不是医生。|Tôi và chị gái đều làm việc ở bệnh viện. Chị là bác sĩ, tôi không phải bác sĩ.|谁是医生？|Ai là bác sĩ?|说话人;妈妈;姐姐|người nói;mẹ;chị gái|C|ye|work|她 chỉ 姐姐, và 她是医生.
R4|这个房间很大，也很便宜，在学校前边。我想住这儿。|Căn phòng này rất rộng, cũng rất rẻ, ở phía trước trường. Tôi muốn sống ở đây.|这个房间怎么样？|Căn phòng này thế nào?|很大;很小;很贵|rất rộng;rất nhỏ;rất đắt|A|hen|place|很大 và 很便宜: rộng và rẻ.
R4|明天是星期一，孩子们去上学，我和先生去上班。|Ngày mai là thứ Hai, bọn trẻ đi học, tôi và chồng đi làm.|今天星期几？|Hôm nay là thứ mấy?|星期一;星期日;星期二|thứ Hai;Chủ nhật;thứ Ba|B|date|date|Ngày mai là 星期一 thì hôm nay là 星期日. Đọc kỹ 明天 và 今天.`,`
L1|他们在看电影|họ đang xem phim|movie;familytv;twosing|A|prog|daily|看电影 là xem phim ở rạp. Hình B là 看电视.
L1|两杯牛奶和一个鸡蛋|hai cốc sữa và một quả trứng gà|milk1egg2;milk2egg2;milk2egg1|C|mw|food|Nghe đủ cả hai số: 两杯 và 一个.
L1|在椅子上看书|đọc sách trên ghế|chairphone;chairbook;bedbook|B|zai|daily|椅子 là ghế, 看书 là đọc sách. Phải đúng cả hai ý.
L1|三点十分|ba giờ mười phút|clock350;clock310;clock210|B|dian|time|三点 là kim ngắn ở số 3, 十分 là kim dài ở số 2.
L1|爸爸和儿子在做饭|bố và con trai đang nấu ăn|dadsoncook;momgirlcook;dadsontv|A|he|family|爸爸和儿子 là bố và con trai, 做饭 là nấu ăn.
L2|你觉得这个菜怎么样？|Bạn thấy món này thế nào?|我会做菜。;在饭店吃。;不太好吃。|Tôi biết nấu ăn.;Ăn ở nhà hàng.;Không ngon lắm.|C|zenme|food|觉得…怎么样 hỏi cảm nhận: 不太好吃.
L2|你爸爸在不在家？|Bố bạn có ở nhà không?|不在，他上班了。;我家很大。;他四十五岁。|Không, bố đi làm rồi.;Nhà tôi rất rộng.;Bố bốn mươi lăm tuổi.|A|vnv|family|在不在 thì đáp 在 hoặc 不在.
L2|今天是几月几号？|Hôm nay là ngày mấy tháng mấy?|我有两个。;十月八号。;现在八点。|Tôi có hai cái.;Mùng 8 tháng 10.;Bây giờ tám giờ.|B|date|date|几月几号 hỏi ngày tháng: 十月八号. 八点 là tám giờ.
L2|外边在下雨吗？|Bên ngoài đang mưa à?|我在外边。;下午去。;不下了。|Tôi ở bên ngoài.;Buổi chiều đi.;Tạnh rồi.|C|newle|weather|不下了 là không mưa nữa: 不 + động từ + 了 báo thay đổi.
L2|你找我有事吗？|Bạn tìm tôi có việc gì không?|没事，我想见你。;他在工作。;我不认识他。|Không có gì, tôi muốn gặp bạn thôi.;Anh ấy đang làm việc.;Tôi không quen anh ấy.|A|ma|daily|有事吗 thì đáp 有事 hoặc 没事.
L3P|laptop;dogchair;mancook;trainwait;calendar1;dressgift
L3E|女：你会做饭吗？;男：会，我会做很多菜。|Bạn biết nấu ăn không?;Biết, tôi biết nấu nhiều món.|C
L3|女：火车几点来？;男：八点，我们坐这儿吧。|Mấy giờ tàu đến?;Tám giờ, chúng ta ngồi đây đi.|D|dian|trans|火车 là tàu hỏa, hai người đang chờ tàu.
L3|男：你想买什么？;女：我想买一件漂亮的衣服。|Bạn muốn mua gì?;Tôi muốn mua một chiếc áo đẹp.|F|xiang|shop|一件漂亮的衣服 là một chiếc áo váy đẹp.
L3|女：这是你的新电脑吗？;男：对，我昨天买了电脑。|Đây là máy tính mới của bạn à?;Đúng, hôm qua tôi đã mua máy tính.|A|le|shop|电脑 là máy tính.
L3|男：你看见我的狗了吗？;女：它在椅子下边。|Bạn có thấy con chó của tôi không?;Nó ở dưới ghế.|B|zai|place|狗在椅子下边 là con chó ở dưới ghế.
L3|女：明天是几号？;男：明天是十月一号。|Ngày mai là mùng mấy?;Ngày mai là mùng một tháng mười.|E|date|date|Hỏi ngày tháng nên chọn tờ lịch.
L4|我去年在中国学习，今年在公司上班，明年想再去中国。|Năm ngoái tôi học ở Trung Quốc, năm nay đi làm ở công ty, năm sau muốn lại đi Trung Quốc.|说话人今年做什么？|Năm nay người nói làm gì?|学习;上班;去中国|học;đi làm;đi Trung Quốc|B|time|work|Ba mốc thời gian: 去年 học, 今年 đi làm, 明年 đi Trung Quốc.
L4|这本书三十块，我给他五十块，他给我二十块。|Quyển sách này ba mươi đồng, tôi đưa anh ấy năm mươi, anh ấy trả lại tôi hai mươi.|这本书多少钱？|Quyển sách này bao nhiêu tiền?|三十块;五十块;二十块|ba mươi đồng;năm mươi đồng;hai mươi đồng|A|kuai|shop|Giá sách nằm ở câu đầu: 三十块. Các số sau là tiền đưa và tiền thối.
L4|大明早上生病了，下午去看了医生，现在好了。|Buổi sáng Đại Minh bị ốm, buổi chiều đi khám bác sĩ, bây giờ khỏi rồi.|大明什么时候去看医生？|Đại Minh đi khám bác sĩ lúc nào?|早上;晚上;下午|buổi sáng;buổi tối;buổi chiều|C|time|health|下午去看了医生. Buổi sáng là lúc bị ốm.
L4|我家有四口人，爸爸、妈妈、哥哥和我。现在哥哥在外国工作，不在家。|Nhà tôi có bốn người: bố, mẹ, anh trai và tôi. Bây giờ anh trai làm việc ở nước ngoài, không ở nhà.|现在家里有几个人？|Bây giờ trong nhà có mấy người?|五个;三个;四个|năm;ba;bốn|B|ji|family|Nhà bốn người nhưng 哥哥不在家, nên bây giờ còn ba người.
L4|今天商店里人很多，东西很便宜。我买了很多水果，没有买衣服。|Hôm nay trong cửa hàng rất đông, đồ rất rẻ. Tôi mua nhiều trái cây, không mua quần áo.|说话人买了什么？|Người nói đã mua gì?|水果;衣服;面包|trái cây;quần áo;bánh mì|A|le|shop|买了很多水果 là đã mua. 没有买衣服 là không mua.
R1P|windowsnow;mansing;taxicall;girlsleepy;tablecup;class
R1E|桌子上有一个杯子和两本书。|Trên bàn có một cái cốc và hai quyển sách.|E
R1|同学们正在上课。|Các bạn học sinh đang trong giờ học.|F|prog|school|上课 là đang trong giờ học, hình có thầy và học sinh.
R1|她在出租车里打电话。|Cô ấy đang gọi điện thoại trong taxi.|C|zai|trans|出租车 và 打电话 phải cùng có trong hình.
R1|你看，外边下雪了，真漂亮！|Bạn xem, bên ngoài tuyết rơi rồi, đẹp thật!|A|newle|weather|外边下雪了: nhìn qua cửa sổ thấy tuyết.
R1|哥哥在唱歌，真好听！|Anh trai đang hát, hay thật!|B|prog|family|唱歌 là hát.
R1|妹妹不想吃饭，她想睡觉。|Em gái không muốn ăn cơm, em ấy muốn ngủ.|D|xiang|daily|想睡觉 là muốn ngủ, bát cơm vẫn để đó.
R2O|我们三个人。;我生病了，在家休息。;我想在家看电视。;在那个椅子上。;您看一下这件吧。;他不在，他去上课了。|Chúng tôi ba người.;Tôi bị ốm, nghỉ ở nhà.;Tôi muốn ở nhà xem tivi.;Ở trên cái ghế kia.;Chị xem thử chiếc này đi.;Thầy không có ở đây, thầy đi dạy rồi.
R2E|喂，请问王老师在吗？|A lô, xin hỏi thầy Vương có ở đó không?|F
R2|你看见我的手机了吗？|Bạn có thấy điện thoại của tôi không?|D|lema|daily|Tìm đồ thì câu đáp hợp lý là nơi chốn: 在椅子上.
R2|这件衣服有点儿小。|Chiếc áo này hơi nhỏ.|E|yidianr|shop|Áo hơi nhỏ, người bán mời xem chiếc khác: 这件.
R2|你昨天怎么没有来上课？|Sao hôm qua bạn không đến lớp?|B|zenme|health|怎么没有来 hỏi lý do, đáp 我生病了.
R2|请问，你们几个人？|Xin hỏi, các bạn mấy người?|A|ji|food|几个人 hỏi số người: 三个人.
R2|晚上你想做什么？|Buổi tối bạn muốn làm gì?|C|xiang|daily|想做什么 thì đáp 我想….
R3B|有点儿;再;哪些;看见;到;都|hơi;lại, nữa;những … nào;nhìn thấy;đến;đều
R3E|我昨天在超市（）你妈妈了。|Hôm qua tôi thấy mẹ bạn ở siêu thị.|D
R3|我们（）是大学生。|Chúng tôi đều là sinh viên.|F|ye|school|都 đứng sau chủ ngữ số nhiều và trước động từ.
R3|今天我（）忙，明天见吧。|Hôm nay tôi hơi bận, ngày mai gặp nhé.|A|yidianr|work|有点儿 + tính từ là hơi, thường có ý không vừa lòng.
R3|今天太晚了，你明天（）来吧。|Hôm nay muộn quá rồi, ngày mai bạn lại đến nhé.|B|ba|time|再 + động từ là làm lại vào lúc sau.
R3|你（）字不会写？|Bạn không biết viết những chữ nào?|C|wh|school|哪些 + danh từ hỏi những cái nào.
R3|飞机下午五点（）。|Máy bay năm giờ chiều đến.|E|dian|trans|Thời gian + động từ: 五点到.
R4|王女士，您好！您的新电脑今天下午到，请您三点在家。谢谢！|Chào bà Vương! Máy tính mới của bà chiều nay đến, xin bà có mặt ở nhà lúc ba giờ. Cảm ơn!|电脑什么时候到？|Khi nào máy tính đến?|今天上午;今天下午;明天下午|sáng nay;chiều nay;chiều mai|B|time|shop|今天下午到 là chiều nay đến.
R4|我的大学同学小李现在是医生。他工作很忙，晚上也不休息。|Bạn đại học của tôi là Tiểu Lý bây giờ là bác sĩ. Cậu ấy làm việc rất bận, buổi tối cũng không nghỉ.|小李怎么样？|Tiểu Lý thế nào?|很忙;生病了;没有工作|rất bận;bị ốm;không có việc làm|A|ye|work|工作很忙 là công việc rất bận. Cậu ấy là bác sĩ, không phải người bệnh.
R4|我家有一只猫和一只狗。猫两岁，狗三岁。猫爱睡觉，狗爱玩。|Nhà tôi có một con mèo và một con chó. Mèo hai tuổi, chó ba tuổi. Mèo thích ngủ, chó thích chơi.|猫怎么样？|Con mèo thế nào?|三岁了;爱玩;爱睡觉|ba tuổi rồi;thích chơi;thích ngủ|C|sui|family|猫爱睡觉. 三岁 và 爱玩 là của con chó.
R4|星期六上午我在家看书，下午和同学去看电影，晚上去饭店吃饭。|Sáng thứ Bảy tôi ở nhà đọc sách, chiều đi xem phim với bạn học, tối đi nhà hàng ăn cơm.|说话人星期六下午做什么？|Chiều thứ Bảy người nói làm gì?|看电影;看书;吃饭|xem phim;đọc sách;ăn cơm|A|time|daily|下午 đi với 看电影. Đọc kỹ từng buổi.
R4|这家饭店的面条儿很好吃，十五块钱，不贵。包子五块钱一个，有点儿贵。|Mì của nhà hàng này rất ngon, mười lăm đồng, không đắt. Bánh bao năm đồng một cái, hơi đắt.|说话人觉得什么贵？|Người nói thấy món nào đắt?|面条儿;包子;茶|mì;bánh bao;trà|B|yidianr|food|面条儿 thì 不贵, còn 包子 thì 有点儿贵.`];
