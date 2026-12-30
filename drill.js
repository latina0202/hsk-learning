/* Exam practice inside a word group, in the question types of the Level 2 paper. Same line format as mock2.js, two questions a type or more.
   Every word of the group appears. The rest is HSK 1 words and earlier groups. No question is repeated from the mock tests.
   Do not reorder: saved answers keep only the letters. */
const DRILLS = { b1: `
L1|这位是我奶奶，她喜欢看书。|Đây là bà nội tôi, bà thích đọc sách.|grandparead;grandmacook;grandmaread|C|mw|family|奶奶 là bà nội, 看书 là đọc sách. Hình A là ông nội (爷爷).
L1|女孩儿手里有一个苹果。|Trong tay cô bé có một quả táo.|girlapple;boyapple;girlbook|A|thereis|family|女孩儿 là cô bé, 手里 là trong tay. Hình B là cậu bé (男孩儿).
L2P|familyphoto;cake;twosing;mandoctor
L2|女：今天是你的生日吗？;男：对，我今天八岁了。|Hôm nay là sinh nhật bạn à?;Đúng, hôm nay tôi tám tuổi rồi.|B|sui|date|生日 là sinh nhật, thường có bánh kem.
L2|男：你丈夫做什么工作？;女：他是一名医生。|Chồng bạn làm nghề gì?;Anh ấy là một bác sĩ.|D|mw|work|丈夫 là chồng. 一名医生 là một bác sĩ.
L4|男：你们家谁最高？;女：我弟弟。爸爸也很高。|Nhà bạn ai cao nhất?;Em trai tôi. Bố cũng rất cao.|谁最高？|Ai cao nhất?|爸爸;弟弟;妈妈|bố;em trai;mẹ|B|zui|family|最高 là cao nhất. 爸爸也很高: bố cũng cao, nhưng không cao nhất.
L5|女：先生，请问您姓什么？;男：我姓张，这是我妻子，她姓李。;女：你们好，请坐，王老师八点来。;男：好的，谢谢您。|Thưa anh, xin hỏi anh họ gì?;Tôi họ Trương, đây là vợ tôi, cô ấy họ Lý.;Chào anh chị, mời ngồi, thầy Vương 8 giờ đến.;Vâng, cảm ơn chị.|男的姓什么？|Người nam họ gì?|王;李;张|Vương;Lý;Trương|C|jiao|info|我姓张. 李 là họ của vợ, 王 là họ của thầy giáo.
R1P|laughing;hug;grandpatv;familyphoto
R1|爷爷每天晚上都看电视。|Tối nào ông nội cũng xem tivi.|C|mei|family|爷爷 là ông nội. 每天…都…: ngày nào cũng.
R1|你看，这个小孩儿在笑呢。|Bạn xem, đứa bé này đang cười kìa.|A|prog|family|笑 là cười. 在…呢 là đang làm gì.
R2B|每;姓名;最;位|mỗi;họ tên;nhất;vị (lượng từ)
R2|请在这里写您的（）。|Xin viết họ tên của ngài ở đây.|B|phrase|info|姓名 là họ tên, dùng khi điền thông tin.
R2|A：这些菜里，你（）喜欢吃什么？;B：我喜欢吃饺子。|Trong những món này, bạn thích ăn gì nhất?;Tôi thích ăn sủi cảo.|C|zui|food|最喜欢 là thích nhất.
R2|爸爸（）天八点上班。|Ngày nào bố cũng 8 giờ đi làm.|A|mei|work|每天 là mỗi ngày, không cần lượng từ.
R2|我来介绍一下，这（）是王医生。|Để tôi giới thiệu, vị này là bác sĩ Vương.|D|mw|social|位 là lượng từ lịch sự cho người. 介绍 là giới thiệu.
R3O|我们给他做什么菜？;我姓李，是新来的老师。;那是我哥哥，他个子最高。;他每天自己去上学。|Chúng ta nấu món gì cho ông?;Tôi họ Lý, là giáo viên mới đến.;Đó là anh trai tôi, anh ấy cao nhất.;Ngày nào nó cũng tự đi học.
R3|明天是爷爷的生日。|Ngày mai là sinh nhật ông nội.|A|gei|date|Nói đến sinh nhật của ông nên bàn nấu món gì cho ông (他).
R3|那个很高的男孩儿是谁？|Cậu con trai rất cao kia là ai?|C|wh|family|谁 hỏi người. Câu C trả lời: anh trai tôi, cao nhất.
R5|小月今年二十岁。她个子不高，眼睛很大。她爱笑，朋友们都喜欢她。|Tiểu Nguyệt năm nay 20 tuổi. Cô ấy không cao, mắt rất to. Cô ấy hay cười, bạn bè đều thích cô ấy.|小月怎么样？|Tiểu Nguyệt thế nào?|个子很高;爱笑;眼睛很小|rất cao;hay cười;mắt rất nhỏ|B|topicS|family|她爱笑 là cô ấy hay cười. 个子不高 là không cao.
R5|我儿子六岁了。他每天都自己穿衣服，自己吃饭。他说：“我不是小孩儿了！”|Con trai tôi sáu tuổi rồi. Ngày nào con cũng tự mặc quần áo, tự ăn cơm. Con nói: "Con không phải trẻ con nữa!"|儿子每天自己做什么？|Mỗi ngày con trai tự làm gì?|做饭;去学校;穿衣服|nấu ăn;đi học;mặc quần áo|C|mei|family|自己穿衣服 là tự mặc quần áo. 吃饭 là ăn cơm, không phải 做饭 (nấu ăn).
R5|电影里有一个人，他头很大，眼睛很小，手很长，个子也很高。孩子们看见他都笑了。|Trong phim có một người, đầu rất to, mắt rất nhỏ, tay rất dài, vóc người cũng rất cao. Bọn trẻ thấy ông ấy đều cười.|电影里的那个人怎么样？|Người trong phim trông thế nào?|头很小;手很长;眼睛很大|đầu rất nhỏ;tay rất dài;mắt rất to|B|topicS|family|头 là đầu, 手 là tay, 长 (cháng) là dài.
W1B|女;口;亻;日
W1|姓名|họ tên|0⿰_生|A||info|姓 = 女 (phụ nữ) + 生 (sinh ra).
W1|两位|hai vị|1⿰_立|C||family|位 = 亻 (người) + 立 (đứng): chỗ đứng của một người.
W2|明天是我的（）日。|Ngày mai là sinh nhật của tôi.|生||date|生日 là sinh nhật.
W2|我妈妈是一（）老师。|Mẹ tôi là một giáo viên.|名|mw|work|名 là lượng từ cho người theo nghề. 名 = 夕 trên, 口 dưới.`, b2: `
L1|哥哥每天早上都去跑步。|Sáng nào anh trai cũng đi chạy bộ.|run;swim;basketball|A|mei|sport|跑步 là chạy bộ. Hình B là bơi (游泳), hình C là bóng rổ (篮球).
L1|弟弟和朋友一起踢足球。|Em trai và bạn cùng đá bóng.|basketball;twokidsball;dance|B|yiqi|sport|踢足球 là đá bóng. Bóng rổ là 打篮球.
L2P|swim;dance;artist;soccer
L2|男：你喜欢做什么？;女：我喜欢画画儿，每天都画。|Bạn thích làm gì?;Tôi thích vẽ tranh, ngày nào cũng vẽ.|C|wh|sport|画画儿 là vẽ tranh.
L2|女：今天太热了，我们做什么运动？;男：我们去游泳吧。|Hôm nay nóng quá, mình chơi môn gì?;Mình đi bơi đi.|A|ba|sport|游泳 là bơi.
L4|男：你一周打几次篮球？;女：两次，星期三和星期六。|Một tuần bạn chơi bóng rổ mấy lần?;Hai lần, thứ Tư và thứ Bảy.|女的一周打几次篮球？|Người nữ một tuần chơi bóng rổ mấy lần?|一次;两次;三次|một lần;hai lần;ba lần|B|ci|sport|两次 là hai lần. 三 ở đây nằm trong 星期三 (thứ Tư).
L5|女：你从小喜欢踢足球吗？;男：不，小时候我喜欢打篮球。;女：现在呢？;男：现在我经常跑步。|Từ nhỏ bạn đã thích đá bóng à?;Không, hồi nhỏ tôi thích chơi bóng rổ.;Còn bây giờ?;Bây giờ tôi hay chạy bộ.|男的现在经常做什么？|Bây giờ người nam hay làm gì?|踢足球;打篮球;跑步|đá bóng;chơi bóng rổ;chạy bộ|C|ne|sport|现在 là bây giờ. 打篮球 là hồi nhỏ (小时候).
R1P|dance;kidsswim;womansing;manbike
R1|孩子们在水里玩，非常快乐。|Bọn trẻ chơi dưới nước, rất vui.|B|zai|sport|在水里 là ở dưới nước.
R1|他们跳舞跳得很好。|Họ nhảy rất đẹp.|A|de2|sport|跳舞 là nhảy múa. Lặp lại 跳 rồi mới thêm 得.
R2B|跟;得;经常;爱好|cùng với;(trợ từ 得);thường xuyên;sở thích
R2|A：你有什么（）？;B：我喜欢看书和听歌。|Bạn có sở thích gì?;Tôi thích đọc sách và nghe nhạc.|D|wh|sport|爱好 là sở thích, đứng sau 什么 vì là danh từ.
R2|我姐姐游泳游（）很好。|Chị tôi bơi rất giỏi.|B|de2|sport|Động từ + 得 + tính từ: 游得很好.
R2|我（）爸爸一起去跑步。|Tôi đi chạy bộ cùng bố.|A|yiqi|sport|A + 跟 + B + 一起 + động từ.
R2|她很喜欢运动，（）去游泳。|Cô ấy rất thích vận động, thường xuyên đi bơi.|C|xiang|sport|经常 là thường xuyên, đứng trước động từ.
R3O|我跟你一起去。;他个子最高。;不经常，一周两次。;我不会游泳。|Tôi đi cùng bạn.;Anh ấy cao nhất.;Không thường xuyên, một tuần hai lần.;Tôi không biết bơi.
R3|下午我想去跑步。|Chiều nay tôi muốn đi chạy bộ.|A|yiqi|sport|Câu A rủ đi cùng: 跟你一起去.
R3|你经常运动吗？|Bạn có hay vận động không?|C|ci|sport|Hỏi 经常 thì trả lời mức độ: 一周两次.
R5|我小时候不喜欢运动。去年我认识了小李，他经常跟我一起去游泳。现在我觉得运动很快乐。|Hồi nhỏ tôi không thích vận động. Năm ngoái tôi quen Tiểu Lý, cậu ấy hay đi bơi cùng tôi. Bây giờ tôi thấy vận động rất vui.|说话人现在觉得运动怎么样？|Bây giờ người nói thấy vận động thế nào?|没时间;很快乐;不好玩儿|không có thời gian;rất vui;không vui|B|zenme|sport|现在 là bây giờ: 运动很快乐. 不喜欢 là hồi nhỏ.
R5|我哥哥的爱好是打篮球。他个子很高，打得很好。我个子不高，我喜欢跟爸爸一起跑步。|Sở thích của anh tôi là chơi bóng rổ. Anh ấy cao, chơi rất giỏi. Tôi không cao, tôi thích chạy bộ cùng bố.|说话人喜欢做什么？|Người nói thích làm gì?|打篮球;游泳;跑步|chơi bóng rổ;bơi;chạy bộ|C|yiqi|sport|打篮球 là sở thích của anh trai, người nói thích 跑步.
R5|星期天我们一起去运动，有时跑步，有时打球。今天妹妹不想动了，她说：“我跑不动了，我想回家睡觉。”|Chủ nhật chúng tôi cùng đi vận động, có lúc chạy bộ, có lúc chơi bóng. Hôm nay em gái không muốn động đậy nữa, em nói: "Em chạy không nổi nữa, em muốn về nhà ngủ."|今天妹妹想做什么？|Hôm nay em gái muốn làm gì?|跑步;打球;回家睡觉|chạy bộ;chơi bóng;về nhà ngủ|C|xiang|sport|有时…有时… là có lúc … có lúc …. 跑不动 là chạy không nổi.
W1B|足;氵;扌;口
W1|打球|chơi bóng|0⿰_丁|C||sport|打 có bộ 扌 (tay): dùng tay đánh.
W1|跑步|chạy bộ|0⿰_包|A||sport|跑 có bộ 足 (chân), 包 (bāo) cho âm.
W2|我哥哥喜欢（）篮球。|Anh trai tôi thích chơi bóng rổ.|打||sport|Chơi bóng bằng tay dùng 打, bằng chân dùng 踢.
W2|我（）常跟爸爸一起跑步。|Tôi thường chạy bộ cùng bố.|经||sport|经常 là thường xuyên.`, b3: `
L1|我们学校今天开学。|Trường chúng tôi hôm nay khai giảng.|schoolstart;hospital;shop|A|date|school|开学 là khai giảng. Hình B là bệnh viện, hình C là cửa hàng.
L1|老师在教室里教汉字。|Cô giáo đang dạy chữ Hán trong lớp.|reading;blackboard;womancook|B|zai|school|教汉字 là dạy chữ Hán.
L2P|exam;books3;studentsleep;mantv
L2|男：题多吗？;女：不多，我都写完了。|Câu hỏi có nhiều không?;Không nhiều, tôi làm xong hết rồi.|A|result|school|题 là câu hỏi, 写完 là viết xong.
L2|女：他怎么在睡觉？;男：他昨天准备考试，睡得太晚了。|Sao cậu ấy lại đang ngủ?;Hôm qua cậu ấy ôn thi, ngủ muộn quá.|C|zenmeq|school|在睡觉 là đang ngủ.
L4|女：这个词是什么意思？;男：我也不懂，去问王老师吧。|Từ này nghĩa là gì?;Tôi cũng không hiểu, đi hỏi thầy Vương đi.|他们不懂什么？|Họ không hiểu cái gì?|一个词;一个菜;一个电影|một từ;một món ăn;một bộ phim|A|wh|school|词 là từ. 我也不懂: tôi cũng không hiểu.
L5|男：你的书包呢？;女：我忘在教室里了。;男：我们现在去看看吧。;女：好，我的笔和本子都在书包里。|Cặp sách của bạn đâu?;Tôi để quên trong lớp rồi.;Bây giờ mình đi xem thử đi.;Được, bút và vở của tôi đều trong cặp.|书包在哪儿？|Cặp sách ở đâu?|家里;商店里;教室里|ở nhà;trong cửa hàng;trong lớp|C|zaiafter|school|忘在教室里 là để quên trong lớp.
R1P|exam100;studentbook;womanclass;movie
R1|他在准备明天的考试。|Cậu ấy đang ôn cho bài thi ngày mai.|B|prog|school|准备考试 là ôn thi.
R1|这次考试的题，他都写对了。|Câu nào của bài thi lần này cậu ấy cũng làm đúng.|A|result|school|都写对了 là đúng hết, được 100 điểm.
R2B|懂;完;开始;忘|hiểu;xong;bắt đầu;quên
R2|电影八点（），现在七点半。|Phim 8 giờ bắt đầu, bây giờ là 7 rưỡi.|C|time|time|开始 là bắt đầu.
R2|对不起，我（）了你的名字。|Xin lỗi, tôi quên tên bạn rồi.|D|le|social|忘了 là quên rồi.
R2|这个词我不（），你能教我吗？|Từ này tôi không hiểu, bạn dạy tôi được không?|A|neng|school|不懂 là không hiểu.
R2|我吃（）饭再去学校。|Tôi ăn cơm xong rồi mới đến trường.|B|result|school|吃完 là ăn xong.
R3O|没有，我写错了两个字。;下个星期一。;他教我们汉语。;很有意思，我还想看。|Không, tôi viết sai hai chữ.;Thứ Hai tuần sau.;Thầy ấy dạy chúng tôi tiếng Trung.;Rất thú vị, tôi còn muốn xem nữa.
R3|你们什么时候开学？|Khi nào các bạn khai giảng?|B|date|school|什么时候 hỏi thời gian.
R3|你都写对了吗？|Bạn viết đúng hết chưa?|A|result|school|写对 là viết đúng, 写错 là viết sai.
R5|小月上高中了。她们班有四十个学生。老师们教得很好，同学们也很好。小月很喜欢新学校。|Tiểu Nguyệt lên cấp ba rồi. Lớp cô ấy có 40 học sinh. Thầy cô dạy rất tốt, các bạn cũng rất tốt. Tiểu Nguyệt rất thích trường mới.|小月的班有多少个学生？|Lớp Tiểu Nguyệt có bao nhiêu học sinh?|十四个;四十个;四个|14;40;4|B|ji|school|四十 là 40, 十四 là 14.
R5|明天有考试，我准备了一个星期。今天晚上我不看书了，我想早点儿睡觉。|Ngày mai có bài thi, tôi đã chuẩn bị một tuần. Tối nay tôi không đọc sách nữa, tôi muốn ngủ sớm một chút.|说话人今天晚上想做什么？|Tối nay người nói muốn làm gì?|早点儿睡觉;看书;看电影|ngủ sớm một chút;đọc sách;xem phim|A|newle|school|不看书了 là không đọc sách nữa.
R5|弟弟这次考得很好。他高兴地说：“妈妈，我们去看电影吧！”那个电影很没意思，弟弟在电影院里睡觉了。|Em trai lần này thi rất tốt. Em vui vẻ nói: "Mẹ ơi, mình đi xem phim đi!" Bộ phim đó rất chán, em trai ngủ luôn trong rạp.|那个电影怎么样？|Bộ phim đó thế nào?|很好看;没意思;很有意思|rất hay;chán;rất thú vị|B|dede|school|没意思 là chán, trái nghĩa với 有意思. 高兴地说: 地 đứng trước động từ.
W1B|讠;钅;氵;忄
W1|考试|thi|1⿰_式|A||school|试 có bộ 讠 (lời nói), 式 (shì) cho âm.
W1|写错|viết sai|1⿰_昔|B||school|错 có bộ 钅 (kim loại).
W2|王老师（）我们汉语。|Thầy Vương dạy chúng tôi tiếng Trung.|教||school|教 là dạy, làm động từ thì đọc jiāo.
W2|你（）得她的名字吗？|Bạn có nhớ tên cô ấy không?|记||school|记得 là nhớ. 记 có bộ 讠.`, b4: `
L1|我想买这条白色的裤子。|Tôi muốn mua cái quần màu trắng này.|pantswhite;pantsblack;bagwhite|A|mw|shop|白色 là màu trắng, 裤子 là quần.
L1|这个红色的包很不错。|Cái túi màu đỏ này khá đẹp.|bagblack;dressgift;redbag|C|de|shop|红色的包 là túi màu đỏ.
L2P|flowers;redbag;watchtable;womancart
L2|男：这些花真漂亮！;女：是我丈夫送我的。|Những bông hoa này đẹp thật!;Chồng tôi tặng tôi đấy.|A|shide|social|花 là hoa.
L2|女：你买的是什么？;男：是手表，送给爸爸的。|Bạn mua gì thế?;Là đồng hồ đeo tay, tặng bố.|C|two|shop|手表 là đồng hồ đeo tay.
L4|女：你觉得红色的好看还是黑色的好看？;男：黑色的吧，红色的太贵了。|Bạn thấy cái màu đỏ đẹp hay cái màu đen đẹp?;Cái màu đen đi, cái màu đỏ đắt quá.|男的想要什么颜色的？|Người nam muốn cái màu gì?|红色的;黑色的;白色的|màu đỏ;màu đen;màu trắng|B|haishi|shop|黑色的吧: chọn màu đen. Màu đỏ thì đắt quá.
L5|男：你好，这条裤子多少钱？;女：两百八十块。;男：这么贵！那条呢？;女：那条便宜，一百五十块。|Chào chị, cái quần này bao nhiêu tiền?;280 tệ.;Đắt thế! Còn cái kia?;Cái kia rẻ, 150 tệ.|便宜的那条裤子多少钱？|Cái quần rẻ bao nhiêu tiền?|一百五十块;一百八十块;两百八十块|150 tệ;180 tệ;280 tệ|A|kuai|shop|那条便宜，一百五十块. 280 là giá cái đắt.
R1P|clothestry;shoppingmany;gift;watchtable
R1|生日快乐！这个送给你。|Sinh nhật vui vẻ! Cái này tặng bạn.|C|two|social|送给你 là tặng bạn: hộp quà.
R1|姐姐在商场买了很多东西。|Chị gái mua rất nhiều đồ ở trung tâm thương mại.|B|le|shop|很多东西 là rất nhiều đồ.
R2B|让;条;比;万|bảo, để cho;cái (lượng từ);so với;vạn, mười nghìn
R2|这个手机一（）块钱，太贵了。|Cái điện thoại này 10.000 tệ, đắt quá.|D|kuai|shop|一万 là mười nghìn.
R2|妈妈（）我早点儿回家。|Mẹ bảo tôi về nhà sớm một chút.|A|rang|family|A + 让 + B + động từ: A bảo B làm gì.
R2|你看，这（）裤子怎么样？|Bạn xem, cái quần này thế nào?|B|mw|shop|条 là lượng từ của quần.
R2|坐火车（）坐飞机便宜。|Đi tàu hỏa rẻ hơn đi máy bay.|C|bi|travel|A + 比 + B + tính từ.
R3O|绿色的，很好看。;我觉得大的好。;送给妈妈的。;我没有那么高。|Màu xanh lá, rất đẹp.;Tôi thấy cái to được hơn.;Tặng cho mẹ.;Tôi không cao như thế.
R3|这些花是送给谁的？|Những bông hoa này tặng cho ai?|C|gei|social|谁 hỏi người: 妈妈.
R3|你买的衣服是什么颜色的？|Quần áo bạn mua màu gì?|A|wh|shop|颜色 là màu sắc: 绿色 là xanh lá.
R5|昨天我和小月去商场。她想买一个手表，她觉得红色的比白色的好看。红色的太贵了，她买了白色的。|Hôm qua tôi và Tiểu Nguyệt đi trung tâm thương mại. Cô ấy muốn mua đồng hồ, thấy cái màu đỏ đẹp hơn cái màu trắng. Cái màu đỏ đắt quá, cô ấy mua cái màu trắng.|小月买了什么颜色的手表？|Tiểu Nguyệt mua đồng hồ màu gì?|白色;红色;黑色|trắng;đỏ;đen|A|bi|shop|Màu đỏ đẹp hơn nhưng đắt. Câu cuối nói 她买了白色的.
R5|儿子的裤子都小了，我今天给他买了两条新的。一条是黑色的，一条是绿色的。他说绿色的最好看。|Quần của con trai đều chật rồi, hôm nay tôi mua cho con hai cái mới. Một cái màu đen, một cái màu xanh lá. Con nói cái màu xanh lá đẹp nhất.|儿子觉得哪条裤子最好看？|Con trai thấy cái quần nào đẹp nhất?|黑色的;白色的;绿色的|màu đen;màu trắng;màu xanh lá|C|zui|shop|他说绿色的最好看.
R5|我和女儿去买花。我喜欢红色的，我说：“这样的最好看！”女儿不喜欢，她说：“我要那样的！”那样的花是白色的，也很漂亮。|Tôi và con gái đi mua hoa. Tôi thích màu đỏ, tôi nói: "Loại thế này đẹp nhất!" Con gái không thích, con nói: "Con muốn loại như thế kia!" Loại hoa kia màu trắng, cũng rất đẹp.|女儿喜欢什么颜色的花？|Con gái thích hoa màu gì?|红色;白色;绿色|đỏ;trắng;xanh lá|B|wh|shop|这样 là như thế này, 那样 là như thế kia. Con gái chọn 那样的: màu trắng.
W1B|纟;讠;衤;辶
W1|红色|màu đỏ|0⿰_工|A||shop|红 có bộ 纟 (sợi tơ), 工 (gōng) cho âm.
W1|裤子|cái quần|0⿰_库|C||shop|裤 có bộ 衤 (quần áo), 库 (kù) cho âm.
W2|这件衣服（）那件便宜。|Cái áo này rẻ hơn cái kia.|比||shop|A + 比 + B + tính từ.
W2|这些（）真漂亮！|Những bông hoa này đẹp thật!|花||shop|花 có bộ 艹 (cỏ) ở trên.`, b5: `
L1|我每天早上都喝一杯咖啡。|Sáng nào tôi cũng uống một cốc cà phê.|milk;coffee;water|B|mei|food|咖啡 là cà phê. Hình A là sữa (牛奶), hình C là nước (水).
L1|不好意思，请问洗手间在哪儿？|Xin lỗi, cho hỏi nhà vệ sinh ở đâu?|toiletdoor;hotel;hospital|A|wh|place|洗手间 là nhà vệ sinh.
L2P|fish;noodles;bubbletea;hotel
L2|男：你想吃什么？;女：我想吃面，我最喜欢吃面了。|Bạn muốn ăn gì?;Tôi muốn ăn mì, tôi thích ăn mì nhất.|B|zui|food|面 là mì.
L2|女：您好，请问还有房间吗？;男：有，您要住几天？|Chào anh, cho hỏi còn phòng không?;Còn, chị muốn ở mấy ngày?|D|hai|travel|Hỏi phòng và số ngày ở thì đang ở khách sạn (酒店).
L4|女：这家饭馆你来过吗？;男：来过一次，这儿的鱼很好吃。|Quán ăn này bạn đến bao giờ chưa?;Đến một lần rồi, cá ở đây rất ngon.|这家饭馆的什么很好吃？|Món gì của quán này rất ngon?|鱼;肉;面|cá;thịt;mì|A|guo|food|这儿的鱼很好吃. 来过一次 là từng đến một lần.
L5|男：喂，你在哪儿？我到饭馆了。;女：不好意思，我还在公司，你等我一会儿。;男：没关系，你想吃什么？;女：米饭和鱼。别要肉，我不吃肉。|Alo, bạn ở đâu? Tôi đến quán rồi.;Ngại quá, tôi vẫn ở công ty, bạn đợi tôi một lát.;Không sao, bạn muốn ăn gì?;Cơm và cá. Đừng gọi thịt, tôi không ăn thịt.|女的现在在哪儿？|Bây giờ người nữ ở đâu?|饭馆;家里;公司|quán ăn;ở nhà;công ty|C|hai|food|我还在公司: tôi vẫn ở công ty. Người ở quán là người nam.
R1P|washapple;washhands;eating;hotelroom
R1|这家酒店的房间很大，也很漂亮。|Phòng của khách sạn này rất to, cũng rất đẹp.|D|hen|travel|酒店的房间 là phòng khách sạn.
R1|苹果要洗一下，洗好了再吃。|Táo phải rửa một chút, rửa xong rồi hãy ăn.|A|zaiv|food|洗 là rửa. Hình B là rửa tay (洗手).
R2B|过;希望;别;拿|từng;hy vọng;đừng;cầm, lấy
R2|我（）明年能去中国学习。|Tôi hy vọng sang năm có thể đi Trung Quốc học.|B|neng|school|希望 là hy vọng, đứng trước cả câu mong muốn.
R2|上课了，（）说话了。|Vào học rồi, đừng nói chuyện nữa.|C|bie|school|别…了 là đừng … nữa.
R2|我没吃（）中国菜，很想吃一次。|Tôi chưa từng ăn món Trung Quốc, rất muốn ăn một lần.|A|guo|food|没 + động từ + 过 là chưa từng.
R2|请你（）一下我的书包。|Bạn cầm giúp cặp sách của tôi một chút.|D|qing|social|拿 là cầm, lấy.
R3O|好，我等你。;没有，我想明年去。;喝绿茶吧。;他在洗衣服。|Được, tôi đợi bạn.;Chưa, tôi định sang năm đi.;Uống trà xanh đi.;Anh ấy đang giặt quần áo.
R3|你去过中国吗？|Bạn từng đến Trung Quốc chưa?|B|guo|travel|Hỏi 去过…吗, chưa thì trả lời 没有.
R3|我去一下洗手间。|Tôi đi vệ sinh một chút.|A|ci|social|Bạn đi một lát nên người kia nói 我等你.
R5|过年的时候，我们一家人都去奶奶家。奶奶做很多菜，有鱼、有肉，还有饺子。我最喜欢吃奶奶做的鱼。|Khi ăn Tết, cả nhà tôi đều đến nhà bà nội. Bà nấu rất nhiều món, có cá, có thịt, còn có sủi cảo. Tôi thích ăn cá bà nấu nhất.|过年的时候他们去哪儿？|Khi ăn Tết họ đi đâu?|奶奶家;饭馆;酒店|nhà bà nội;quán ăn;khách sạn|A|qu|family|我们一家人都去奶奶家.
R5|我姐姐不喝咖啡，她喜欢喝茶。她早上喝红茶，下午喝绿茶。有时她也喝奶茶，一周喝一次。|Chị tôi không uống cà phê, chị thích uống trà. Buổi sáng chị uống hồng trà, buổi chiều uống trà xanh. Có lúc chị cũng uống trà sữa, một tuần một lần.|姐姐早上喝什么？|Buổi sáng chị gái uống gì?|绿茶;红茶;奶茶|trà xanh;hồng trà;trà sữa|B|time|food|早上喝红茶，下午喝绿茶: đọc kỹ thời gian.
R5|昨天是妈妈的生日，我五点就回家了。爸爸做鱼，我洗水果。妈妈说：“今天的菜真多啊！”她非常高兴。|Hôm qua là sinh nhật mẹ, 5 giờ tôi đã về nhà rồi. Bố nấu cá, tôi rửa hoa quả. Mẹ nói: "Hôm nay nhiều món thật đấy!" Mẹ rất vui.|昨天爸爸做什么了？|Hôm qua bố làm gì?|做鱼;洗水果;买东西|nấu cá;rửa hoa quả;mua đồ|A|jiu|food|爸爸做鱼，我洗水果. 五点就回家: 就 cho thấy sớm. 啊 làm câu khen tự nhiên hơn.
W1B|口;饣;木;扌
W1|饭馆|quán ăn|1⿰_官|B||food|馆 có bộ 饣 (đồ ăn), 官 (guān) cho âm.
W1|吃肉|ăn thịt|0⿰_乞|A||food|吃 có bộ 口 (miệng).
W2|请您（）我一会儿。|Xin ngài đợi tôi một lát.|等||social|等 là đợi, có bộ ⺮ ở trên.
W2|我想吃（），不想吃肉。|Tôi muốn ăn cá, không muốn ăn thịt.|鱼||food|鱼 là cá, vẽ hình con cá.`, b6: `
L1|小猫在桌子下面。|Con mèo nhỏ ở dưới bàn.|catundertable;catbed;dogontable|A|zai|place|下面 là bên dưới. Hình B là trên giường (床上).
L1|外面有两只鸟。|Bên ngoài có hai con chim.|dog2;cat2;birds|C|thereis|place|鸟 là chim. Chó là 狗, mèo là 猫.
L2P|brokenlaptop;door;phonetable;bed
L2|女：你的电脑怎么了？;男：坏了，打不开了。|Máy tính của bạn sao thế?;Hỏng rồi, không mở được nữa.|A|zenme|daily|坏了 là hỏng rồi.
L2|女：你看见我的手机了吗？;男：在桌子上面。|Bạn có thấy điện thoại của tôi không?;Ở trên bàn.|C|zai|place|桌子上面 là trên bàn.
L4|男：你家在几楼？;女：我家在八楼，小李家在七楼。|Nhà bạn ở tầng mấy?;Nhà tôi ở tầng 8, nhà Tiểu Lý ở tầng 7.|女的家在几楼？|Nhà người nữ ở tầng mấy?|六楼;七楼;八楼|tầng 6;tầng 7;tầng 8|C|ji|place|我家在八楼. Tầng 7 là nhà Tiểu Lý.
L5|女：请问，李老师在里面吗？;男：她不在，她去教室了。;女：教室在哪儿？;男：在后面那个楼，二楼左边第一间。|Cho hỏi, cô Lý có ở trong không?;Cô ấy không ở đây, cô ấy lên lớp rồi.;Phòng học ở đâu?;Ở tòa nhà phía sau, tầng hai, phòng đầu tiên bên trái.|李老师现在在哪儿？|Bây giờ cô Lý ở đâu?|教室里;医院里;商店里|trong phòng học;trong bệnh viện;trong cửa hàng|A|wh|school|她去教室了 là cô ấy đến phòng học rồi.
R1P|womanlaptop;door;birdsky;dogchair
R1|椅子上坐着一只小狗。|Trên ghế có một con chó nhỏ đang ngồi.|D|placezhe|place|Nơi chốn + động từ + 着: 椅子上坐着.
R1|她正坐在电脑前面工作。|Cô ấy đang ngồi trước máy tính làm việc.|A|zhe|work|电脑前面 là trước máy tính.
R2B|旁边;坏;间;着|bên cạnh;hỏng;phòng (lượng từ);đang (trợ từ)
R2|电视开（），没有人看。|Tivi đang bật mà không có ai xem.|D|zhe|daily|开着 là đang bật, trạng thái giữ nguyên.
R2|学校（）有一个小书店。|Bên cạnh trường có một hiệu sách nhỏ.|A|thereis|place|Nơi chốn + 旁边 + 有: bên cạnh … có.
R2|手表（）了，不能看时间了。|Đồng hồ hỏng rồi, không xem giờ được nữa.|B|newle|daily|坏了 là hỏng rồi.
R2|左边那（）房间是我的。|Phòng bên trái kia là của tôi.|C|mw|place|间 là lượng từ của phòng.
R3O|在三楼，右边第二间。;我打开看看。;他在楼下等我们。;不在，它们在外面玩呢。|Ở tầng ba, phòng thứ hai bên phải.;Tôi mở ra xem thử.;Anh ấy đợi chúng ta dưới lầu.;Không, chúng đang chơi bên ngoài.
R3|小猫和小狗在房间里吗？|Mèo con và chó con có ở trong phòng không?|D|zhe|place|它们 thay cho con vật.
R3|请问，王老师的房间在哪儿？|Cho hỏi, phòng của thầy Vương ở đâu?|A|wh|place|Hỏi 哪儿 thì trả lời tầng và phòng.
R5|我的新房间很大，里面有床、桌子和椅子。床在左边，桌子在右边。桌子上面有很多书。|Phòng mới của tôi rất to, bên trong có giường, bàn và ghế. Giường ở bên trái, bàn ở bên phải. Trên bàn có rất nhiều sách.|桌子在哪儿？|Cái bàn ở đâu?|床上面;房间左边;房间右边|trên giường;bên trái phòng;bên phải phòng|C|zai|place|床在左边，桌子在右边.
R5|我们公司旁边有一家小饭馆，门口有很多花。中午我经常去那里吃面。那里的面很好吃，也不贵。|Bên cạnh công ty tôi có một quán ăn nhỏ, trước cửa có rất nhiều hoa. Buổi trưa tôi hay đến đó ăn mì. Mì ở đó rất ngon, cũng không đắt.|小饭馆在哪儿？|Quán ăn nhỏ ở đâu?|学校前面;公司旁边;医院后面|trước trường học;cạnh công ty;sau bệnh viện|B|thereis|place|公司旁边有一家小饭馆.
R5|那个小孩儿左手拿着一本书，右手拿着一个苹果，坐在门前面等妈妈。|Đứa bé kia tay trái cầm một quyển sách, tay phải cầm một quả táo, ngồi trước cửa đợi mẹ.|小孩儿右手拿着什么？|Tay phải đứa bé cầm gì?|一本书;一个苹果;一个手机|một quyển sách;một quả táo;một cái điện thoại|B|zhe|family|左手 là tay trái, 右手 là tay phải. 门 là cửa.
W1B|土;门;木;彳
W1|楼上|trên lầu|0⿰_娄|C||place|楼 có bộ 木 (gỗ), 娄 (lóu) cho âm.
W1|坏了|hỏng rồi|0⿰_不|A||daily|坏 = 土 (đất) + 不.
W2|请（）开书。|Hãy mở sách ra.|打||school|打开 là mở ra.
W2|你看，那儿有一只（）！|Nhìn kìa, ở đó có một con chim!|鸟||place|鸟 là chim. Có chấm ở trong là mắt chim.`, b7: `
L1|飞机已经飞起来了。|Máy bay đã cất cánh rồi.|train;plane;car|B|yijing|travel|飞机 là máy bay, 飞起来 là bay lên.
L1|他每天走着去上班。|Ngày nào anh ấy cũng đi bộ đi làm.|manwalk;manbike;mancar|A|zhe|trans|走着去 là đi bộ đến. Hình C là lái xe (开车).
L2P|rain;clock7;sleeping;eating
L2|男：快起来吧，已经八点了。;女：今天星期天，让我再睡一会儿。|Mau dậy đi, đã 8 giờ rồi.;Hôm nay Chủ nhật, để tôi ngủ thêm một lát.|C|yijing|daily|再睡一会儿 là ngủ thêm một lát. 8 giờ, không phải 7 giờ như hình B.
L2|女：你怎么不出去玩？;男：外面下着大雨呢。|Sao bạn không ra ngoài chơi?;Bên ngoài đang mưa to.|A|zenmeq|weather|下着大雨 là đang mưa to.
L4|女：你妈妈回来了吗？;男：还没有，她说七点回来。|Mẹ bạn về chưa?;Chưa, mẹ nói 7 giờ về.|妈妈几点回来？|Mấy giờ mẹ về?|五点;六点;七点|5 giờ;6 giờ;7 giờ|C|dian|time|她说七点回来.
L5|男：我在你家楼下。;女：你上来坐一会儿吧。;男：不上去了，我还有事，你下来拿一下书吧。;女：好，我现在下去。|Tôi ở dưới nhà bạn.;Bạn lên ngồi một lát đi.;Không lên đâu, tôi còn có việc, bạn xuống lấy sách đi.;Được, tôi xuống ngay.|女的下去做什么？|Người nữ xuống làm gì?|拿书;坐车;买东西|lấy sách;đi xe;mua đồ|A|dir|daily|你下来拿一下书吧: bạn xuống lấy sách đi.
R1P|womanclass;snowman;run;sleeping
R1|他跑出去了，跑得真快！|Anh ấy chạy ra ngoài rồi, chạy nhanh thật!|C|dir|sport|跑出去 là chạy ra ngoài.
R1|他们走进教室的时候，老师已经来了。|Khi họ bước vào lớp thì cô giáo đã đến rồi.|A|yijing|school|教室 là phòng học, 老师 là cô giáo.
R2B|已经;慢;出门;进|đã;chậm;ra khỏi nhà;vào
R2|爸爸（）起床了，他在做早饭。|Bố đã dậy rồi, bố đang nấu bữa sáng.|A|yijing|family|已经…了 là đã … rồi.
R2|请（），王老师在里面等你。|Mời vào, thầy Vương đang đợi bạn bên trong.|D|qing|school|请进 là mời vào.
R2|你说得太快了，请（）一点儿。|Bạn nói nhanh quá, xin chậm một chút.|B|yidianr|social|慢 là chậm, trái nghĩa với 快.
R2|下大雨了，我今天不想（）。|Mưa to rồi, hôm nay tôi không muốn ra khỏi nhà.|C|xiang|weather|出门 là ra khỏi nhà.
R3O|你走得太慢了。;我已经吃过了。;他出去买东西了。;好，我们上去看看。|Bạn đi chậm quá.;Tôi ăn rồi.;Anh ấy ra ngoài mua đồ rồi.;Được, mình lên xem thử.
R3|你怎么不吃晚饭？|Sao bạn không ăn tối?|B|yijing|food|已经吃过了 là đã ăn rồi nên không ăn nữa.
R3|哥哥怎么不在家？|Sao anh trai không ở nhà?|C|dir|family|出去买东西了 là ra ngoài mua đồ rồi.
R5|小狗跑出去了，我叫它，它不听。我说：“回来吃饭！”它很快就跑回来了。|Con chó nhỏ chạy ra ngoài, tôi gọi mà nó không nghe. Tôi nói: "Về ăn cơm!" Nó chạy về rất nhanh.|小狗听见什么就回来了？|Chó con nghe thấy gì thì quay về?|回来吃饭;出去玩;快睡觉|về ăn cơm;ra ngoài chơi;mau đi ngủ|A|yijiu|family|Nghe 回来吃饭 thì nó chạy về ngay.
R5|我每天七点起床，七点半出门，八点到公司。今天我起来得很晚，出门的时候已经八点了。|Mỗi ngày tôi 7 giờ dậy, 7 rưỡi ra khỏi nhà, 8 giờ đến công ty. Hôm nay tôi dậy rất muộn, lúc ra khỏi nhà đã 8 giờ rồi.|说话人今天几点出门？|Hôm nay người nói ra khỏi nhà lúc mấy giờ?|七点;七点半;八点|7 giờ;7 giờ 30;8 giờ|C|dian|time|今天…出门的时候已经八点了. 7 rưỡi là mọi ngày.
R5|小月在外面叫我：“快出来，小狗过来了！”我走过去，跟小狗玩了一会儿。六点了，我们就都回去了。|Tiểu Nguyệt ở ngoài gọi tôi: "Mau ra đây, chó con đến kìa!" Tôi đi qua đó, chơi với chó con một lát. 6 giờ rồi, chúng tôi đều về.|他们在外面做什么了？|Họ đã làm gì ở bên ngoài?|跟小狗玩;吃饭;买东西|chơi với chó con;ăn cơm;mua đồ|A|dir|family|出来, 过来 là về phía người nói. 过去, 回去 là ra xa người nói.
R5|弟弟走出教室，外面下雨了。老师叫他：“快进来，雨很大！”弟弟等了一会儿，雨不下了，他就回家了。|Em trai bước ra khỏi lớp, bên ngoài mưa rồi. Cô giáo gọi: "Mau vào đây, mưa to lắm!" Em trai đợi một lát, hết mưa thì em về nhà.|老师叫弟弟做什么？|Cô giáo gọi em trai làm gì?|回家;出去玩;进教室|về nhà;ra ngoài chơi;vào lớp|C|dir|school|进来 là vào đây: cô giáo đang ở trong lớp. 走出 là bước ra.
W1B|忄;辶;车;扌
W1|很慢|rất chậm|1⿰_曼|A||daily|慢 có bộ 忄 (trái tim), 曼 (màn) cho âm.
W1|进去|đi vào|0⿺_井|B||place|进 có bộ 辶 (bước đi).
W2|外面很冷，别（）去了。|Bên ngoài rất lạnh, đừng ra ngoài nữa.|出||weather|出去 là đi ra ngoài.
W2|你跑得真（）！|Bạn chạy nhanh thật!|快||sport|快 là nhanh, có bộ 忄.`, b8: `
L1|我们坐公交车去机场。|Chúng tôi đi xe buýt ra sân bay.|taxi;bus;metro|B|qu|trans|公交车 là xe buýt. Hình C là tàu điện ngầm (地铁).
L1|她正在网上买东西。|Cô ấy đang mua đồ trên mạng.|womanlaptop;womancart;clothestry|A|prog|shop|网上 là trên mạng nên dùng máy tính.
L2P|map;ticket2;luggage;manbike
L2|女：你明天几点的飞机？;男：早上九点，我七点就去机场。|Mai bạn bay lúc mấy giờ?;9 giờ sáng, 7 giờ tôi đã ra sân bay rồi.|C|jiu|travel|飞机, 机场: đi máy bay, có va li.
L2|男：电影票买了吗？;女：买了，在网上买了两张。|Mua vé xem phim chưa?;Mua rồi, mua hai vé trên mạng.|B|lema|shop|票 là vé, 两张 là hai tấm.
L4|女：地铁站离这儿远吗？;男：很近，往前走五分钟就到。|Ga tàu điện ngầm cách đây xa không?;Rất gần, đi thẳng năm phút là đến.|走到地铁站要几分钟？|Đi bộ đến ga tàu điện ngầm mất mấy phút?|五分钟;十分钟;十五分钟|5 phút;10 phút;15 phút|A|li|trans|往前走五分钟就到.
L5|男：你怎么去机场？;女：我想坐地铁去。;男：地铁站有点儿远，你还是打车吧。;女：好，我现在在网上叫车。|Bạn ra sân bay bằng gì?;Tôi định đi tàu điện ngầm.;Ga hơi xa, bạn nên gọi taxi đi.;Được, tôi gọi xe trên mạng ngay.|女的怎么去机场？|Người nữ ra sân bay bằng gì?|坐地铁;打车;坐公交车|đi tàu điện ngầm;gọi taxi;đi xe buýt|B|haishiba|trans|Ban đầu định đi tàu điện ngầm, sau đó đồng ý (好) đi taxi.
R1P|mountain;arrowleft;taxi;train
R1|火车快要开了，快上车吧！|Tàu hỏa sắp chạy rồi, mau lên tàu đi!|D|kuaiyao|trans|火车 là tàu hỏa. 快要…了 là sắp.
R1|车站不远，从这儿往左走就到了。|Bến xe không xa, từ đây rẽ trái đi là đến.|B|wang|trans|往左走 là đi về bên trái.
R2B|离;从;票;旅游|cách;từ;vé;du lịch
R2|我（）家走路去学校，要十分钟。|Tôi đi bộ từ nhà đến trường, mất mười phút.|B|li|trans|从 + nơi xuất phát. 离 chỉ dùng để nói khoảng cách.
R2|明年我想去外国（）。|Sang năm tôi muốn đi nước ngoài du lịch.|D|xiang|travel|去 + nơi chốn + 旅游.
R2|酒店（）机场有点儿远。|Khách sạn cách sân bay hơi xa.|A|li|travel|A + 离 + B + 远 / 近.
R2|明天的火车（），你买好了吗？|Vé tàu ngày mai, bạn mua xong chưa?|C|lema|trans|火车票 là vé tàu hỏa.
R3O|坐地铁吧，最快。;不远，走路就能到。;还没有，这几天太贵了。;他在车站等你。|Đi tàu điện ngầm đi, nhanh nhất.;Không xa, đi bộ là đến được.;Chưa, mấy hôm nay đắt quá.;Anh ấy đợi bạn ở bến xe.
R3|你买机票了吗？|Bạn mua vé máy bay chưa?|C|lema|travel|还没有 là chưa. 太贵了 nói về giá vé.
R3|医院离这里远不远？|Bệnh viện cách đây xa không?|B|li|place|A + 离 + B + 远 / 近.
R5|下个月我要跟丈夫去中国旅游。我们在网上买了机票和门票。这是我们第一次出国，我们都很高兴。|Tháng sau tôi sẽ cùng chồng đi Trung Quốc du lịch. Chúng tôi đã mua vé máy bay và vé tham quan trên mạng. Đây là lần đầu chúng tôi ra nước ngoài, cả hai đều rất vui.|他们是第几次出国？|Đây là lần thứ mấy họ ra nước ngoài?|第一次;第二次;第三次|lần đầu;lần thứ hai;lần thứ ba|A|di|travel|这是我们第一次出国.
R5|我家离公司很近，我每天走路上班，路上要二十分钟。下雨的时候，我坐公交车。|Nhà tôi cách công ty rất gần, ngày nào tôi cũng đi bộ đi làm, trên đường mất 20 phút. Khi trời mưa, tôi đi xe buýt.|下雨的时候，说话人怎么去公司？|Khi trời mưa, người nói đến công ty bằng gì?|走路;坐地铁;坐公交车|đi bộ;đi tàu điện ngầm;đi xe buýt|C|zenme|trans|Bình thường đi bộ, trời mưa thì 坐公交车.
R5|昨天我想去一家新书店，我不认识路。我上网看了一下，书店在地铁站旁边。我走了十分钟就到了。|Hôm qua tôi muốn đến một hiệu sách mới, tôi không biết đường. Tôi lên mạng xem, hiệu sách ở cạnh ga tàu điện ngầm. Tôi đi bộ mười phút là đến.|书店在哪儿？|Hiệu sách ở đâu?|机场里;学校前面;地铁站旁边|trong sân bay;trước trường học;cạnh ga tàu điện ngầm|C|zai|place|路 là đường, 上网 là lên mạng.
W1B|足;钅;辶;木
W1|走路|đi bộ|1⿰_各|A||trans|路 có bộ 足 (chân).
W1|地铁|tàu điện ngầm|1⿰_失|B||trans|铁 có bộ 钅 (kim loại): sắt.
W2|我家（）学校很近。|Nhà tôi cách trường rất gần.|离||place|A + 离 + B + 近 / 远.
W2|我们坐飞（）去旅游。|Chúng tôi đi máy bay đi du lịch.|机||travel|飞机 là máy bay. 机 có bộ 木.`, b9: `
L1|他生病了，身体很不舒服。|Anh ấy bị ốm, người rất khó chịu.|run;eating;sick|C|hen|health|生病 là bị ốm, 不舒服 là khó chịu.
L1|今天是阴天，可能会下雨。|Hôm nay trời âm u, có thể sẽ mưa.|sun;cloud;snow|B|keneng|weather|阴天 là trời nhiều mây. Trời nắng là 晴天.
L2P|pharmacy;tired;headache;womandoctor
L2|男：请问，这里有药店吗？;女：有，在医院旁边。|Cho hỏi, ở đây có hiệu thuốc không?;Có, ở cạnh bệnh viện.|A|thereis|health|药店 là hiệu thuốc.
L2|女：你怎么这么累？;男：因为我昨天工作到十二点。|Sao bạn mệt thế?;Vì hôm qua tôi làm việc đến 12 giờ.|B|yinwei|work|累 là mệt. Không nói đau đầu (头疼).
L4|男：你为什么不去打球？;女：因为我的手疼，医生让我休息。|Sao bạn không đi chơi bóng?;Vì tay tôi đau, bác sĩ bảo tôi nghỉ ngơi.|女的怎么了？|Người nữ bị sao?|头疼;手疼;太忙了|đau đầu;đau tay;bận quá|B|yinwei|health|我的手疼 là tay tôi đau.
L5|女：这些东西太多了，我拿不了。;男：我来帮你吧。;女：太谢谢你了！;男：不客气，你住几楼？|Mấy thứ này nhiều quá, tôi không xách nổi.;Để tôi giúp bạn.;Cảm ơn bạn nhiều lắm!;Không có gì, bạn ở tầng mấy?|男的帮女的做什么？|Người nam giúp người nữ làm gì?|做饭;开门;拿东西|nấu ăn;mở cửa;xách đồ|C|topicS|social|拿不了 là không xách nổi nên anh ấy giúp xách đồ.
R1P|medicine;umbrella;suncloud;doctorsick
R1|虽然下雨，但是我还要去上班。|Tuy trời mưa nhưng tôi vẫn phải đi làm.|B|suiran|weather|下雨 là trời mưa nên có ô. 虽然…但是…: tuy … nhưng ….
R1|医生告诉他，要多休息，多喝水。|Bác sĩ nói với anh ấy phải nghỉ nhiều, uống nhiều nước.|D|topicS|health|医生 là bác sĩ, 告诉 là nói cho biết.
R2B|因为;告诉;帮忙;疼|bởi vì;nói cho biết;giúp đỡ;đau
R2|你一个人做得完吗？要不要我（）？|Một mình bạn làm xong được không? Có cần tôi giúp không?|C|vnv|social|帮忙 là giúp đỡ, không có tân ngữ phía sau.
R2|（）他病了，所以没去上课。|Vì cậu ấy ốm nên không đi học.|A|yinwei|health|因为…所以… là vì … nên ….
R2|明天几点上课？请（）我。|Ngày mai mấy giờ vào học? Xin cho tôi biết.|B|qing|school|告诉 + người: nói cho ai biết. 帮忙 thì không có tân ngữ.
R2|我的眼睛有点儿（），要去医院。|Mắt tôi hơi đau, phải đi bệnh viện.|D|yidianr|health|疼 là đau.
R3O|我头疼，想休息一下。;因为他今天很忙。;可能在药店旁边。;虽然有点儿累，但是很快乐。|Tôi đau đầu, muốn nghỉ một chút.;Vì hôm nay anh ấy rất bận.;Có thể ở cạnh hiệu thuốc.;Tuy hơi mệt nhưng rất vui.
R3|你怎么不说话了？|Sao bạn không nói gì nữa?|A|zenmeq|health|怎么 hỏi lý do: vì đau đầu.
R3|你觉得今天的运动怎么样？|Bạn thấy buổi vận động hôm nay thế nào?|D|suiran|sport|怎么样 hỏi cảm nhận: hơi mệt nhưng vui.
R5|昨天虽然是晴天，但是很冷。我穿得太少了，所以今天生病了。妈妈给我买了药，还让我多喝水。|Hôm qua tuy trời nắng nhưng rất lạnh. Tôi mặc ít quá nên hôm nay bị ốm. Mẹ mua thuốc cho tôi, còn bảo tôi uống nhiều nước.|说话人为什么生病了？|Vì sao người nói bị ốm?|太累了;穿得太少;吃得太多|mệt quá;mặc ít quá;ăn nhiều quá|B|yinwei|health|我穿得太少了，所以今天生病了.
R5|奶奶身体很好。她每天早上都去走路，晚上很早就睡觉。她告诉我们，多运动，身体就会好。|Bà nội rất khỏe. Sáng nào bà cũng đi bộ, buổi tối ngủ rất sớm. Bà nói với chúng tôi, vận động nhiều thì người sẽ khỏe.|奶奶每天早上做什么？|Mỗi sáng bà nội làm gì?|走路;睡觉;看书|đi bộ;ngủ;đọc sách|A|mei|health|每天早上都去走路. 睡觉 là buổi tối.
R5|上班时我事情很多，经常很累。虽然工作很忙，但我每天都去跑步。跑步时我什么事情都不想，觉得很舒服。|Khi đi làm tôi có rất nhiều việc, thường xuyên mệt. Tuy công việc rất bận nhưng ngày nào tôi cũng chạy bộ. Khi chạy tôi không nghĩ gì cả, thấy rất dễ chịu.|跑步时，说话人觉得怎么样？|Khi chạy bộ, người nói thấy thế nào?|很累;很舒服;很忙|rất mệt;rất dễ chịu;rất bận|B|suiran|health|时 là khi, 事情 là việc, 但 giống 但是.
W1B|木;艹;忄;日
W1|吃药|uống thuốc|1⿱_约|B||health|药 có bộ 艹 (cỏ): thuốc làm từ cây cỏ.
W1|晴天|trời nắng|0⿰_青|D||weather|晴 = 日 (mặt trời) + 青 (qīng, cho âm).
W2|你能（）我一下吗？|Bạn giúp tôi một chút được không?|帮||social|帮 là giúp.
W2|我太（）了，想睡觉。|Tôi mệt quá, muốn đi ngủ.|累||health|累 = 田 trên, 糸 dưới.` };
