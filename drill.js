/* Exam practice inside a word group, in the question types of the Level 2 paper. Same line format as mock2.js, two questions a type.
   Only HSK 1 words and the words of this group and earlier groups. No question is repeated from the mock tests.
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
R3O|我们给他做什么菜？;我姓李，是新来的老师。;那是我哥哥，他个子最高。;他每天自己去上学。|Chúng ta nấu món gì cho ông?;Tôi họ Lý, là giáo viên mới đến.;Đó là anh trai tôi, anh ấy cao nhất.;Ngày nào nó cũng tự đi học.
R3|明天是爷爷的生日。|Ngày mai là sinh nhật ông nội.|A|gei|date|Nói đến sinh nhật của ông nên bàn nấu món gì cho ông (他).
R3|那个很高的男孩儿是谁？|Cậu con trai rất cao kia là ai?|C|wh|family|谁 hỏi người. Câu C trả lời: anh trai tôi, cao nhất.
R5|小月今年二十岁。她个子不高，眼睛很大。她爱笑，朋友们都喜欢她。|Tiểu Nguyệt năm nay 20 tuổi. Cô ấy không cao, mắt rất to. Cô ấy hay cười, bạn bè đều thích cô ấy.|小月怎么样？|Tiểu Nguyệt thế nào?|个子很高;爱笑;眼睛很小|rất cao;hay cười;mắt rất nhỏ|B|topicS|family|她爱笑 là cô ấy hay cười. 个子不高 là không cao.
R5|我儿子六岁了。他每天都自己穿衣服，自己吃饭。他说：“我不是小孩儿了！”|Con trai tôi sáu tuổi rồi. Ngày nào con cũng tự mặc quần áo, tự ăn cơm. Con nói: "Con không phải trẻ con nữa!"|儿子每天自己做什么？|Mỗi ngày con trai tự làm gì?|做饭;去学校;穿衣服|nấu ăn;đi học;mặc quần áo|C|mei|family|自己穿衣服 là tự mặc quần áo. 吃饭 là ăn cơm, không phải 做饭 (nấu ăn).
W1B|女;口;亻;日
W1|姓名|họ tên|0⿰_生|A||info|姓 = 女 (phụ nữ) + 生 (sinh ra).
W1|两位|hai vị|1⿰_立|C||family|位 = 亻 (người) + 立 (đứng): chỗ đứng của một người.
W2|明天是我的（）日。|Ngày mai là sinh nhật của tôi.|生||date|生日 là sinh nhật.
W2|我妈妈是一（）老师。|Mẹ tôi là một giáo viên.|名|mw|work|名 là lượng từ cho người theo nghề. 名 = 夕 trên, 口 dưới.` };
