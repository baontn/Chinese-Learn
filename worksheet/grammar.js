// Bài tập ngữ pháp theo chủ đề: 18 chủ đề x 10 câu.
// Quy ước viết dữ liệu:
//   B(câu có ＿＿, gợi ý, [đáp án đúng, sai, sai, sai], zh, pinyin)  điền từ, đáp án đúng luôn ở vị trí đầu, trang sẽ tự trộn thứ tự khi hiển thị
//   T(tiếng Việt, [câu đúng, sai, sai, sai], pinyin)                chọn câu tiếng Trung đúng
//   O(gợi ý, [các mảnh theo đúng thứ tự], pinyin)                   sắp xếp các mảnh thành câu
const B = (q, hint, opts, zh, py, ask) => ({ type: "choice", ask: ask || "Điền từ vào chỗ trống", q, hint, opts, a: 0, zh, py });
const T = (vi, opts, py) => ({ type: "choice", ask: "Chọn câu tiếng Trung đúng", q: "“" + vi + "”", opts, a: 0, zh: opts[0], py });
const O = (hint, words, py) => ({ type: "order", ask: "Sắp xếp thành câu đúng", hint, words, py });

window.TOPICS = [
  {
    id: "shi", lv: 1, hsk: "HSK 1", title: "Câu chữ 是", sub: "A 是 B, 不是, 是不是",
    rules: [
      { p: "A 是 B", t: "是 nối chủ ngữ với danh từ: “A là B”." },
      { p: "A 不是 B", t: "Phủ định dùng 不是, không dùng 没是 hay 不有." },
      { p: "A 是不是 B？", t: "Hỏi “có phải … không”. Cũng có thể dùng 吗 ở cuối câu." }
    ],
    note: "Trước tính từ không dùng 是: nói 她很漂亮, không nói 她是漂亮.",
    examples: [
      { zh: "我是越南人。", py: "Wǒ shì Yuènán rén.", vi: "Tôi là người Việt Nam." },
      { zh: "他不是老师。", py: "Tā bú shì lǎoshī.", vi: "Anh ấy không phải giáo viên." },
      { zh: "你是不是学生？", py: "Nǐ shì bu shì xuésheng?", vi: "Bạn có phải học sinh không?" }
    ],
    qs: [
      B("这＿＿我的手机。", "Đây là điện thoại của tôi.", ["是", "有", "在", "很"], "这是我的手机。", "Zhè shì wǒ de shǒujī."),
      B("他＿＿美国人，他是英国人。", "Anh ấy không phải người Mỹ, anh ấy là người Anh.", ["不是", "没有", "不在", "不"], "他不是美国人，他是英国人。", "Tā bú shì Měiguó rén, tā shì Yīngguó rén."),
      B("你＿＿学生？", "Bạn có phải là học sinh không?", ["是不是", "有没有", "是吗", "在不在"], "你是不是学生？", "Nǐ shì bu shì xuésheng?"),
      B("她＿＿漂亮。", "Cô ấy rất đẹp.", ["很", "是", "有", "在"], "她很漂亮。", "Tā hěn piàoliang."),
      B("我哥哥是医生，我＿＿医生。", "Anh tôi là bác sĩ, tôi cũng là bác sĩ.", ["也是", "也有", "是也", "也在"], "我哥哥是医生，我也是医生。", "Wǒ gēge shì yīshēng, wǒ yě shì yīshēng."),
      O("Anh ấy là thầy giáo của tôi.", ["他", "是", "我的", "老师。"], "Tā shì wǒ de lǎoshī."),
      O("Đây không phải sách của tôi.", ["这", "不", "是", "我的", "书。"], "Zhè bú shì wǒ de shū."),
      O("Bạn có phải người Việt Nam không?", ["你", "是", "不", "是", "越南人？"], "Nǐ shì bu shì Yuènán rén?"),
      T("Cô ấy không phải giáo viên.", ["她不是老师。", "她没是老师。", "她不有老师。", "她是不老师。"], "Tā bú shì lǎoshī."),
      T("Hôm nay là thứ Hai.", ["今天是星期一。", "今天有星期一。", "今天星期一是。", "今天是在星期一。"], "Jīntiān shì xīngqīyī.")
    ]
  },
  {
    id: "wh", lv: 1, hsk: "HSK 1–2", title: "Câu hỏi", sub: "吗, 呢, 什么, 谁, 几, 多少, V不V",
    rules: [
      { p: "câu trần thuật + 吗？", t: "Hỏi có/không. Câu đã có từ để hỏi (什么, 谁…) thì không thêm 吗." },
      { p: "A 呢？", t: "Hỏi lại: “còn … thì sao?”." },
      { p: "什么 / 谁 / 哪儿 / 几 / 多少", t: "Từ để hỏi đứng đúng vị trí của phần được hỏi, không đảo lên đầu câu như tiếng Việt." },
      { p: "V 不 V", t: "Hỏi chính phản: 去不去, 好不好, 有没有." }
    ],
    note: "几 hỏi số lượng nhỏ (dưới 10), 多少 hỏi số lượng bất kỳ.",
    examples: [
      { zh: "你叫什么名字？", py: "Nǐ jiào shénme míngzi?", vi: "Bạn tên là gì?" },
      { zh: "你去不去？", py: "Nǐ qù bu qù?", vi: "Bạn có đi không?" },
      { zh: "我很忙，你呢？", py: "Wǒ hěn máng, nǐ ne?", vi: "Tôi bận, còn bạn?" }
    ],
    qs: [
      B("你喜欢吃中国菜＿＿？", "Bạn thích ăn món Trung Quốc không?", ["吗", "的", "了", "很"], "你喜欢吃中国菜吗？", "Nǐ xǐhuan chī Zhōngguó cài ma?"),
      B("你叫＿＿名字？", "Bạn tên là gì?", ["什么", "谁", "哪儿", "几"], "你叫什么名字？", "Nǐ jiào shénme míngzi?"),
      B("他是＿＿？", "Anh ấy là ai?", ["谁", "什么", "哪", "几"], "他是谁？", "Tā shì shéi?"),
      B("你家有＿＿口人？", "Nhà bạn có mấy người?", ["几", "什么", "谁", "哪儿"], "你家有几口人？", "Nǐ jiā yǒu jǐ kǒu rén?"),
      B("这个＿＿钱？", "Cái này bao nhiêu tiền?", ["多少", "几个", "什么", "怎么样"], "这个多少钱？", "Zhège duōshao qián?"),
      B("我很忙，你＿＿？", "Tôi bận, còn bạn?", ["呢", "吗", "吧", "的"], "我很忙，你呢？", "Wǒ hěn máng, nǐ ne?"),
      O("Bạn có đi học không?", ["你", "去", "不", "去", "学校？"], "Nǐ qù bu qù xuéxiào?"),
      O("Bạn làm việc ở đâu?", ["你", "在", "哪儿", "工作？"], "Nǐ zài nǎr gōngzuò?"),
      T("Hôm nay là thứ mấy?", ["今天星期几？", "今天几星期？", "今天是什么星期？", "今天星期什么？"], "Jīntiān xīngqī jǐ?"),
      T("Bạn thích uống gì?", ["你喜欢喝什么？", "你喜欢什么喝？", "你喜欢喝什么吗？", "你喜欢喝谁？"], "Nǐ xǐhuan hē shénme?")
    ]
  },
  {
    id: "youzai", lv: 1, hsk: "HSK 1–2", title: "有 và 在", sub: "sở hữu, tồn tại, vị trí",
    rules: [
      { p: "A 有 B  ·  A 没有 B", t: "Sở hữu: “A có B”. Phủ định luôn là 没有, không dùng 不有." },
      { p: "nơi chốn + 有 + vật", t: "Tồn tại: “ở đó có …”. Vật chưa xác định." },
      { p: "vật + 在 + nơi chốn", t: "Vị trí: “… ở …”. Vật đã xác định. Phủ định: 不在." }
    ],
    note: "Phân biệt: 桌子上有一本书 (trên bàn có một quyển sách) và 书在桌子上 (quyển sách ở trên bàn).",
    examples: [
      { zh: "我有一个妹妹。", py: "Wǒ yǒu yí gè mèimei.", vi: "Tôi có một em gái." },
      { zh: "桌子上有一本书。", py: "Zhuōzi shàng yǒu yì běn shū.", vi: "Trên bàn có một quyển sách." },
      { zh: "我的书在桌子上。", py: "Wǒ de shū zài zhuōzi shàng.", vi: "Sách của tôi ở trên bàn." }
    ],
    qs: [
      B("我＿＿钱，不能买。", "Tôi không có tiền, không thể mua.", ["没有", "不有", "不是", "没在"], "我没有钱，不能买。", "Wǒ méiyǒu qián, bù néng mǎi."),
      B("教室里＿＿很多学生。", "Trong lớp có nhiều học sinh.", ["有", "在", "到", "从"], "教室里有很多学生。", "Jiàoshì lǐ yǒu hěn duō xuésheng."),
      B("你的手机＿＿哪儿？", "Điện thoại của bạn ở đâu?", ["在", "有", "是", "去"], "你的手机在哪儿？", "Nǐ de shǒujī zài nǎr?"),
      B("他＿＿家，他在学校。", "Anh ấy không ở nhà, anh ấy ở trường.", ["不在", "没有", "不是", "不有"], "他不在家，他在学校。", "Tā bú zài jiā, tā zài xuéxiào."),
      B("商店＿＿银行旁边。", "Cửa hàng ở bên cạnh ngân hàng.", ["在", "有", "没", "对"], "商店在银行旁边。", "Shāngdiàn zài yínháng pángbiān."),
      O("Trên bàn có một cốc nước.", ["桌子", "上", "有", "一", "杯", "水。"], "Zhuōzi shàng yǒu yì bēi shuǐ."),
      O("Con chó của tôi ở ngoài cửa.", ["我的", "狗", "在", "门", "外边。"], "Wǒ de gǒu zài mén wàibian."),
      O("Bạn có anh chị em không?", ["你", "有没有", "兄弟姐妹？"], "Nǐ yǒu méiyǒu xiōngdì jiěmèi?"),
      T("Trong túi của tôi không có sách.", ["我的包里没有书。", "我的包里不有书。", "我的包里没在书。", "书没有我的包里。"], "Wǒ de bāo lǐ méiyǒu shū."),
      T("Ngân hàng ở phía trước trường học.", ["银行在学校前面。", "银行有学校前面。", "银行学校在前面。", "在银行学校前面。"], "Yínháng zài xuéxiào qiánmiàn.")
    ]
  },
  {
    id: "liang", lv: 1, hsk: "HSK 1–3", title: "Số từ và lượng từ", sub: "个, 本, 杯, 只, 条, 张, 件, 辆, 瓶, 家",
    rules: [
      { p: "số từ + lượng từ + danh từ", t: "Giữa số và danh từ phải có lượng từ: 三本书, 两杯茶." },
      { p: "两 và 二", t: "Trước lượng từ dùng 两 (两个人). 二 dùng khi đếm số, số thứ tự." },
      { p: "lượng từ thường gặp", t: "本: sách · 杯: cốc · 只: con vật nhỏ · 条: vật dài (cá, quần) · 张: vật phẳng (giấy, vé) · 件: áo, việc · 辆: xe · 瓶: chai · 家: cửa hàng, công ty · 个: dùng chung." }
    ],
    note: "Ngoài 个, mỗi lượng từ gợi ra hình dạng của vật. Học lượng từ cùng danh từ theo cụm.",
    examples: [
      { zh: "我要一张票。", py: "Wǒ yào yì zhāng piào.", vi: "Tôi cần một vé." },
      { zh: "他有两条鱼。", py: "Tā yǒu liǎng tiáo yú.", vi: "Anh ấy có hai con cá." },
      { zh: "我买了三件衣服。", py: "Wǒ mǎi le sān jiàn yīfu.", vi: "Tôi mua ba cái áo." }
    ],
    qs: [
      B("我要一＿＿票。", "Tôi cần một vé.", ["张", "本", "只", "条"], "我要一张票。", "Wǒ yào yì zhāng piào."),
      B("他养了一＿＿猫。", "Anh ấy nuôi một con mèo.", ["只", "条", "张", "件"], "他养了一只猫。", "Tā yǎng le yì zhī māo."),
      B("这＿＿裤子很便宜。", "Chiếc quần này rất rẻ.", ["条", "件", "双", "本"], "这条裤子很便宜。", "Zhè tiáo kùzi hěn piányi."),
      B("我买了三＿＿衣服。", "Tôi mua ba cái áo.", ["件", "条", "张", "杯"], "我买了三件衣服。", "Wǒ mǎi le sān jiàn yīfu."),
      B("他在一＿＿大公司工作。", "Anh ấy làm việc ở một công ty lớn.", ["家", "本", "条", "辆"], "他在一家大公司工作。", "Tā zài yì jiā dà gōngsī gōngzuò."),
      B("门口停着一＿＿车。", "Ở cửa có đỗ một chiếc xe.", ["辆", "张", "条", "本"], "门口停着一辆车。", "Ménkǒu tíngzhe yí liàng chē."),
      B("我有＿＿个朋友。", "Tôi có hai người bạn.", ["两", "二", "双", "对"], "我有两个朋友。", "Wǒ yǒu liǎng gè péngyou."),
      O("Xin cho tôi một chai nước.", ["请", "给", "我", "一", "瓶", "水。"], "Qǐng gěi wǒ yì píng shuǐ."),
      O("Anh ấy mua hai quyển sách tiếng Trung.", ["他", "买", "了", "两", "本", "汉语", "书。"], "Tā mǎi le liǎng běn Hànyǔ shū."),
      T("Anh ấy có một chiếc xe đạp.", ["他有一辆自行车。", "他有一张自行车。", "他有一条自行车。", "他有一本自行车。"], "Tā yǒu yí liàng zìxíngchē.")
    ]
  },
  {
    id: "neng", lv: 1, hsk: "HSK 1–3", title: "Động từ năng nguyện", sub: "想, 要, 会, 能, 可以",
    rules: [
      { p: "想 + V", t: "Muốn, có ý định. Phủ định: 不想." },
      { p: "会 + V", t: "Biết (do học được) hoặc “sẽ” (dự đoán). Phủ định: 不会." },
      { p: "能 + V", t: "Có khả năng hoặc có điều kiện làm. Phủ định: 不能 (không thể)." },
      { p: "可以 + V", t: "Được phép. Hỏi xin phép: 可以……吗？ Phủ định: 不可以 (không được)." }
    ],
    note: "Người Việt hay lẫn 会 và 能. 会 là kỹ năng học được (会游泳), 能 là điều kiện lúc đó cho phép (今天不能游泳).",
    examples: [
      { zh: "我会说汉语。", py: "Wǒ huì shuō Hànyǔ.", vi: "Tôi biết nói tiếng Trung." },
      { zh: "今天我有事，不能去。", py: "Jīntiān wǒ yǒu shì, bù néng qù.", vi: "Hôm nay tôi có việc, không đi được." },
      { zh: "这里可以拍照吗？", py: "Zhèlǐ kěyǐ pāizhào ma?", vi: "Ở đây có được chụp ảnh không?" }
    ],
    qs: [
      B("我＿＿游泳，但是今天不能游。", "Tôi biết bơi, nhưng hôm nay không bơi được.", ["会", "可以", "想", "要"], "我会游泳，但是今天不能游。", "Wǒ huì yóuyǒng, dànshì jīntiān bù néng yóu."),
      B("我感冒了，今天不＿＿去上班。", "Tôi bị cảm, hôm nay không thể đi làm.", ["能", "会", "可以", "要"], "我感冒了，今天不能去上班。", "Wǒ gǎnmào le, jīntiān bù néng qù shàngbān."),
      B("他是中国人，＿＿说汉语。", "Anh ấy là người Trung Quốc, biết nói tiếng Trung.", ["会", "想", "要", "可以"], "他是中国人，会说汉语。", "Tā shì Zhōngguó rén, huì shuō Hànyǔ."),
      B("这里＿＿拍照吗？", "Ở đây có được chụp ảnh không?", ["可以", "会", "想", "喜欢"], "这里可以拍照吗？", "Zhèlǐ kěyǐ pāizhào ma?"),
      B("明天可能＿＿下雨。", "Ngày mai có thể sẽ mưa.", ["会", "能", "想", "可以"], "明天可能会下雨。", "Míngtiān kěnéng huì xià yǔ."),
      B("我＿＿喝一杯咖啡。", "Tôi muốn uống một cốc cà phê.", ["想", "会", "能", "可以"], "我想喝一杯咖啡。", "Wǒ xiǎng hē yì bēi kāfēi."),
      O("Bạn biết nói tiếng Trung không?", ["你", "会", "说", "汉语", "吗？"], "Nǐ huì shuō Hànyǔ ma?"),
      O("Tôi không muốn đi xem phim.", ["我", "不", "想", "去", "看", "电影。"], "Wǒ bù xiǎng qù kàn diànyǐng."),
      T("Bạn có thể giúp tôi một chút không?", ["你能帮我一下吗？", "你吗能帮我一下？", "你帮能我一下吗？", "你能一下帮我吗？"], "Nǐ néng bāng wǒ yíxià ma?"),
      T("Anh ấy không biết lái xe.", ["他不会开车。", "他会不开车。", "他没会开车。", "他不开会车。"], "Tā bú huì kāichē.")
    ]
  },
  {
    id: "le", lv: 2, hsk: "HSK 2", title: "Trợ từ 了", sub: "hành động hoàn thành, trạng thái mới",
    rules: [
      { p: "V + 了 + (số lượng) + O", t: "Hành động đã hoàn thành: 我买了三个苹果." },
      { p: "…… 了 (cuối câu)", t: "Tình huống mới hoặc thay đổi: 天黑了, 我已经毕业了." },
      { p: "没(有) + V", t: "Phủ định hành động đã xảy ra, bỏ 了: 昨天我没去." }
    ],
    note: "了 không phải “thì quá khứ”. Thói quen trong quá khứ không dùng 了: 去年他每天跑步.",
    examples: [
      { zh: "我吃了早饭。", py: "Wǒ chī le zǎofàn.", vi: "Tôi đã ăn sáng." },
      { zh: "天黑了。", py: "Tiān hēi le.", vi: "Trời tối rồi." },
      { zh: "昨天我没去学校。", py: "Zuótiān wǒ méi qù xuéxiào.", vi: "Hôm qua tôi không đi học." }
    ],
    qs: [
      B("他昨天没＿＿课。", "Hôm qua anh ấy không lên lớp.", ["上", "上了", "了上", "上过"], "他昨天没上课。", "Tā zuótiān méi shàngkè."),
      B("我买＿＿三个苹果。", "Tôi đã mua ba quả táo.", ["了", "过", "着", "的"], "我买了三个苹果。", "Wǒ mǎi le sān gè píngguǒ."),
      B("天黑＿＿，我们回家吧。", "Trời tối rồi, chúng ta về nhà thôi.", ["了", "过", "着", "吗"], "天黑了，我们回家吧。", "Tiān hēi le, wǒmen huí jiā ba."),
      B("我已经毕业＿＿。", "Tôi đã tốt nghiệp rồi.", ["了", "过", "的", "着"], "我已经毕业了。", "Wǒ yǐjīng bìyè le."),
      B("现在九点＿＿，该上课了。", "Bây giờ chín giờ rồi, đến giờ học rồi.", ["了", "过", "吗", "呢"], "现在九点了，该上课了。", "Xiànzài jiǔ diǎn le, gāi shàngkè le."),
      O("Hôm qua tôi mua một cái áo.", ["我", "昨天", "买", "了", "一", "件", "衣服。"], "Wǒ zuótiān mǎi le yí jiàn yīfu."),
      O("Anh ấy không đến trường.", ["他", "没", "来", "学校。"], "Tā méi lái xuéxiào."),
      O("Tôi đã ăn cơm rồi.", ["我", "已经", "吃", "饭", "了。"], "Wǒ yǐjīng chī fàn le."),
      T("Năm ngoái ngày nào anh ấy cũng chạy bộ.", ["去年他每天都跑步。", "去年他每天都跑了步。", "去年他每天都了跑步。", "去年他每天没跑步了。"], "Qùnián tā měitiān dōu pǎobù."),
      T("Hôm qua tôi không mua sách.", ["昨天我没买书。", "昨天我没买了书。", "昨天我不买了书。", "昨天我买没书。"], "Zuótiān wǒ méi mǎi shū.")
    ]
  },
  {
    id: "guo", lv: 2, hsk: "HSK 2", title: "Trợ từ 过", sub: "đã từng, trải nghiệm",
    rules: [
      { p: "V + 过", t: "Đã từng làm việc gì (một lần hoặc nhiều lần trong đời)." },
      { p: "没(有) + V + 过", t: "Chưa từng làm. Dùng 没, không dùng 不." },
      { p: "V + 过 + số lần + nơi chốn", t: "Số lần đứng sau 过, trước tân ngữ chỉ nơi chốn: 去过三次中国." }
    ],
    note: "了 nói việc đã xong, 过 nói về trải nghiệm. 我吃了饺子 (vừa ăn xong) khác 我吃过饺子 (từng ăn).",
    examples: [
      { zh: "我去过北京。", py: "Wǒ qù guo Běijīng.", vi: "Tôi từng đến Bắc Kinh." },
      { zh: "我没吃过饺子。", py: "Wǒ méi chī guo jiǎozi.", vi: "Tôi chưa từng ăn sủi cảo." },
      { zh: "他去过两次中国。", py: "Tā qù guo liǎng cì Zhōngguó.", vi: "Anh ấy từng đến Trung Quốc hai lần." }
    ],
    qs: [
      B("你＿＿北京吗？", "Bạn từng đến Bắc Kinh chưa?", ["去过", "去了", "去着", "去的"], "你去过北京吗？", "Nǐ qù guo Běijīng ma?"),
      B("我从来没＿＿这种水果。", "Tôi chưa bao giờ ăn loại trái cây này.", ["吃过", "吃了", "吃着", "吃的"], "我从来没吃过这种水果。", "Wǒ cónglái méi chī guo zhè zhǒng shuǐguǒ."),
      B("他＿＿三次中国。", "Anh ấy từng đến Trung Quốc ba lần.", ["去过", "去了过", "过去", "去着"], "他去过三次中国。", "Tā qù guo sān cì Zhōngguó."),
      B("我们以前见＿＿面。", "Trước đây chúng ta từng gặp nhau.", ["过", "了", "着", "的"], "我们以前见过面。", "Wǒmen yǐqián jiàn guo miàn."),
      B("我＿＿学过法语。", "Tôi chưa từng học tiếng Pháp.", ["没", "不", "别", "非"], "我没学过法语。", "Wǒ méi xué guo Fǎyǔ."),
      B("他以前当＿＿老师。", "Trước đây anh ấy từng làm giáo viên.", ["过", "了", "着", "的"], "他以前当过老师。", "Tā yǐqián dāng guo lǎoshī."),
      O("Tôi chưa từng ăn vịt quay Bắc Kinh.", ["我", "没", "吃过", "北京", "烤鸭。"], "Wǒ méi chī guo Běijīng kǎoyā."),
      O("Bạn đã xem bộ phim này chưa?", ["你", "看过", "这个", "电影", "吗？"], "Nǐ kàn guo zhège diànyǐng ma?"),
      O("Anh ấy từng học tiếng Trung hai năm.", ["他", "学过", "两年", "汉语。"], "Tā xué guo liǎng nián Hànyǔ."),
      T("Tôi chưa từng thấy gấu trúc.", ["我没见过大熊猫。", "我没见了大熊猫。", "我不见过大熊猫。", "我没过见大熊猫。"], "Wǒ méi jiàn guo dàxióngmāo.")
    ]
  },
  {
    id: "bi", lv: 2, hsk: "HSK 2–3", title: "So sánh", sub: "比, 没有, 跟……一样, 更, 最, 越来越",
    rules: [
      { p: "A 比 B + tính từ", t: "A hơn B. Thêm mức chênh lệch sau tính từ: 一点儿, 得多, 三岁." },
      { p: "A 没有 B + tính từ", t: "A không bằng B." },
      { p: "A 跟 B 一样 + tính từ", t: "A giống B, bằng B." },
      { p: "更 · 最 · 越来越", t: "更: hơn nữa · 最: nhất · 越来越: càng lúc càng." }
    ],
    note: "Không thêm 很 trước tính từ trong câu 比. Nói 比我高, không nói 比我很高.",
    examples: [
      { zh: "今天比昨天热。", py: "Jīntiān bǐ zuótiān rè.", vi: "Hôm nay nóng hơn hôm qua." },
      { zh: "我没有他高。", py: "Wǒ méiyǒu tā gāo.", vi: "Tôi không cao bằng anh ấy." },
      { zh: "这个跟那个一样贵。", py: "Zhège gēn nàge yíyàng guì.", vi: "Cái này đắt bằng cái kia." }
    ],
    qs: [
      B("今天＿＿昨天冷。", "Hôm nay lạnh hơn hôm qua.", ["比", "很", "在", "把"], "今天比昨天冷。", "Jīntiān bǐ zuótiān lěng."),
      B("他的汉语比我＿＿。", "Tiếng Trung của anh ấy tốt hơn tôi.", ["好", "很好", "非常好", "真好"], "他的汉语比我好。", "Tā de Hànyǔ bǐ wǒ hǎo."),
      B("这个房间比那个大＿＿。", "Phòng này lớn hơn phòng kia một chút.", ["一点儿", "很", "非常", "太"], "这个房间比那个大一点儿。", "Zhège fángjiān bǐ nàge dà yìdiǎnr."),
      B("我没有他＿＿。", "Tôi không cao bằng anh ấy.", ["高", "很高", "更高", "比高"], "我没有他高。", "Wǒ méiyǒu tā gāo."),
      B("这件衣服＿＿那件一样贵。", "Cái áo này đắt bằng cái kia.", ["跟", "比", "没有", "更"], "这件衣服跟那件一样贵。", "Zhè jiàn yīfu gēn nà jiàn yíyàng guì."),
      B("他是我们班＿＿高的人。", "Anh ấy là người cao nhất lớp chúng tôi.", ["最", "更", "比", "很"], "他是我们班最高的人。", "Tā shì wǒmen bān zuì gāo de rén."),
      B("天气＿＿热了。", "Thời tiết càng lúc càng nóng.", ["越来越", "越来比", "比越来", "更来越"], "天气越来越热了。", "Tiānqì yuèláiyuè rè le."),
      O("Em trai nhỏ hơn tôi hai tuổi.", ["弟弟", "比", "我", "小", "两", "岁。"], "Dìdi bǐ wǒ xiǎo liǎng suì."),
      O("Món này không ngon bằng món kia.", ["这个", "菜", "没有", "那个", "好吃。"], "Zhège cài méiyǒu nàge hǎochī."),
      T("Quyển sách này đắt hơn quyển kia.", ["这本书比那本贵。", "这本书比那本很贵。", "这本书很比那本贵。", "这本书那本比贵。"], "Zhè běn shū bǐ nà běn guì.")
    ]
  },
  {
    id: "jie", lv: 2, hsk: "HSK 2–3", title: "Giới từ thường gặp", sub: "在, 从……到, 离, 给, 对, 跟",
    rules: [
      { p: "从 A 到 B", t: "Từ A đến B (thời gian hoặc nơi chốn)." },
      { p: "A 离 B + (không) + 远/近", t: "A cách B. 离 nói khoảng cách giữa hai điểm." },
      { p: "给 / 对 / 跟 + người + V", t: "给: cho, gọi cho · 对: đối với · 跟: cùng với, hoặc nói với." },
      { p: "在 + nơi chốn + V", t: "Làm việc gì ở đâu. Cụm giới từ đứng trước động từ." }
    ],
    note: "Cụm giới từ luôn đứng trước động từ. Tiếng Việt “gọi điện cho mẹ” thành 给妈妈打电话.",
    examples: [
      { zh: "学校离我家很近。", py: "Xuéxiào lí wǒ jiā hěn jìn.", vi: "Trường học cách nhà tôi rất gần." },
      { zh: "我从八点到十二点上课。", py: "Wǒ cóng bā diǎn dào shí'èr diǎn shàngkè.", vi: "Tôi học từ tám giờ đến mười hai giờ." },
      { zh: "我给妈妈打电话。", py: "Wǒ gěi māma dǎ diànhuà.", vi: "Tôi gọi điện cho mẹ." }
    ],
    qs: [
      B("我家＿＿学校很近。", "Nhà tôi cách trường rất gần.", ["离", "从", "到", "给"], "我家离学校很近。", "Wǒ jiā lí xuéxiào hěn jìn."),
      B("＿＿这儿到火车站要二十分钟。", "Từ đây đến ga tàu mất hai mươi phút.", ["从", "离", "在", "对"], "从这儿到火车站要二十分钟。", "Cóng zhèr dào huǒchēzhàn yào èrshí fēnzhōng."),
      B("我每天晚上＿＿妈妈打电话。", "Mỗi tối tôi gọi điện cho mẹ.", ["给", "对", "从", "离"], "我每天晚上给妈妈打电话。", "Wǒ měitiān wǎnshang gěi māma dǎ diànhuà."),
      B("他＿＿我很好。", "Anh ấy tốt với tôi.", ["对", "给", "从", "离"], "他对我很好。", "Tā duì wǒ hěn hǎo."),
      B("我想＿＿你一起去。", "Tôi muốn đi cùng bạn.", ["跟", "从", "离", "对"], "我想跟你一起去。", "Wǒ xiǎng gēn nǐ yìqǐ qù."),
      B("会议＿＿九点开始。", "Cuộc họp bắt đầu từ chín giờ.", ["从", "离", "对", "给"], "会议从九点开始。", "Huìyì cóng jiǔ diǎn kāishǐ."),
      O("Tôi đọc sách ở thư viện.", ["我", "在", "图书馆", "看", "书。"], "Wǒ zài túshūguǎn kàn shū."),
      O("Trường học cách bệnh viện không xa.", ["学校", "离", "医院", "不", "远。"], "Xuéxiào lí yīyuàn bù yuǎn."),
      O("Anh ấy rất hứng thú với tiếng Trung.", ["他", "对", "汉语", "很", "感兴趣。"], "Tā duì Hànyǔ hěn gǎn xìngqù."),
      T("Tôi làm việc từ thứ Hai đến thứ Sáu.", ["我从星期一到星期五工作。", "我离星期一到星期五工作。", "我从星期一给星期五工作。", "我星期一到星期五从工作。"], "Wǒ cóng xīngqīyī dào xīngqīwǔ gōngzuò.")
    ]
  },
  {
    id: "zheng", lv: 2, hsk: "HSK 2–3", title: "Đang làm và trạng thái kéo dài", sub: "正在, 在, 呢, 着",
    rules: [
      { p: "正在 / 在 + V (+ 呢)", t: "Hành động đang diễn ra lúc nói. Phủ định: 没在 + V." },
      { p: "V + 着", t: "Trạng thái kéo dài sau khi hành động xong: 门开着 (cửa đang mở), 穿着 (đang mặc)." },
      { p: "V1 + 着 + V2", t: "Vừa làm V1 vừa làm V2, V1 là cách thức: 躺着看书." }
    ],
    note: "Phủ định của 在 + V là 没在 + V, không dùng 不在. Phủ định của 着 dùng 没: 门没开着.",
    examples: [
      { zh: "他正在看电视。", py: "Tā zhèngzài kàn diànshì.", vi: "Anh ấy đang xem ti vi." },
      { zh: "门开着。", py: "Mén kāi zhe.", vi: "Cửa đang mở." },
      { zh: "他躺着看书。", py: "Tā tǎng zhe kàn shū.", vi: "Anh ấy nằm đọc sách." }
    ],
    qs: [
      B("他＿＿听音乐呢。", "Anh ấy đang nghe nhạc.", ["正在", "正是", "正好", "正常"], "他正在听音乐呢。", "Tā zhèngzài tīng yīnyuè ne."),
      B("墙上挂＿＿一幅画。", "Trên tường treo một bức tranh.", ["着", "的", "吗", "很"], "墙上挂着一幅画。", "Qiáng shàng guà zhe yì fú huà."),
      B("他没＿＿看电视，他在睡觉。", "Anh ấy không xem ti vi, anh ấy đang ngủ.", ["在", "了", "着", "过"], "他没在看电视，他在睡觉。", "Tā méi zài kàn diànshì, tā zài shuìjiào."),
      B("外面＿＿下雨呢。", "Bên ngoài trời đang mưa.", ["在", "过", "的", "把"], "外面在下雨呢。", "Wàimiàn zài xià yǔ ne."),
      B("他躺＿＿看书。", "Anh ấy nằm đọc sách.", ["着", "了", "过", "在"], "他躺着看书。", "Tā tǎng zhe kàn shū."),
      B("她穿＿＿一件红衣服。", "Cô ấy mặc một chiếc áo đỏ.", ["着", "过", "在", "吗"], "她穿着一件红衣服。", "Tā chuān zhe yí jiàn hóng yīfu."),
      O("Họ đang họp.", ["他们", "正在", "开会", "呢。"], "Tāmen zhèngzài kāihuì ne."),
      O("Trên bàn có đặt một quyển sách.", ["桌子", "上", "放", "着", "一", "本", "书。"], "Zhuōzi shàng fàng zhe yì běn shū."),
      O("Bạn đang làm gì thế?", ["你", "在", "做", "什么", "呢？"], "Nǐ zài zuò shénme ne?"),
      T("Bọn trẻ đang chơi ở công viên.", ["孩子们正在公园里玩儿。", "孩子们玩儿正在公园里。", "孩子们正在玩儿公园里。", "正在孩子们公园里玩儿。"], "Háizimen zhèngzài gōngyuán lǐ wánr.")
    ]
  },
  {
    id: "lian", lv: 3, hsk: "HSK 3–4", title: "Liên từ và quan hệ câu", sub: "因为……所以, 虽然……但是, 如果……就, 只有……才, 只要……就, 先……再",
    rules: [
      { p: "因为 …，所以 …", t: "Nguyên nhân – kết quả. Dùng cả hai từ cùng lúc." },
      { p: "虽然 …，但是 …", t: "Tuy … nhưng …. Vế sau thường thêm 还是 (vẫn)." },
      { p: "如果 …，就 …", t: "Nếu … thì …." },
      { p: "只有 …，才 … · 只要 …，就 …", t: "只有……才: chỉ có … mới … (điều kiện duy nhất). 只要……就: chỉ cần … là …." },
      { p: "先 …，再 …", t: "Trước … rồi mới …." }
    ],
    note: "Không ghép 因为……但是……. 但是 chỉ dùng khi hai vế đối lập.",
    examples: [
      { zh: "因为下雨，所以我没去。", py: "Yīnwèi xià yǔ, suǒyǐ wǒ méi qù.", vi: "Vì trời mưa nên tôi không đi." },
      { zh: "只有努力，才能成功。", py: "Zhǐyǒu nǔlì, cái néng chénggōng.", vi: "Chỉ có cố gắng mới thành công." },
      { zh: "我们先吃饭，再看电影。", py: "Wǒmen xiān chī fàn, zài kàn diànyǐng.", vi: "Chúng ta ăn cơm trước, rồi xem phim." }
    ],
    qs: [
      B("＿＿天气不好，所以我们没去爬山。", "Vì thời tiết xấu nên chúng tôi không đi leo núi.", ["因为", "虽然", "如果", "只要"], "因为天气不好，所以我们没去爬山。", "Yīnwèi tiānqì bù hǎo, suǒyǐ wǒmen méi qù páshān."),
      B("虽然很贵，＿＿我还是买了。", "Tuy rất đắt nhưng tôi vẫn mua.", ["但是", "所以", "因为", "如果"], "虽然很贵，但是我还是买了。", "Suīrán hěn guì, dànshì wǒ hái shi mǎi le."),
      B("＿＿你有时间，我们就一起去吧。", "Nếu bạn có thời gian thì chúng ta cùng đi nhé.", ["如果", "虽然", "因为", "不但"], "如果你有时间，我们就一起去吧。", "Rúguǒ nǐ yǒu shíjiān, wǒmen jiù yìqǐ qù ba."),
      B("只有多听多说，＿＿能学好汉语。", "Chỉ có nghe nói nhiều mới học tốt tiếng Trung.", ["才", "就", "都", "也"], "只有多听多说，才能学好汉语。", "Zhǐyǒu duō tīng duō shuō, cái néng xuéhǎo Hànyǔ."),
      B("只要努力，＿＿一定能成功。", "Chỉ cần cố gắng thì nhất định sẽ thành công.", ["就", "才", "却", "而"], "只要努力，就一定能成功。", "Zhǐyào nǔlì, jiù yídìng néng chénggōng."),
      B("我们先吃饭，＿＿看电影。", "Chúng ta ăn cơm trước, rồi xem phim.", ["再", "了", "着", "过"], "我们先吃饭，再看电影。", "Wǒmen xiān chī fàn, zài kàn diànyǐng."),
      O("Nếu ngày mai không mưa, chúng ta sẽ đi công viên.", ["如果", "明天", "不", "下", "雨，", "我们", "就", "去", "公园。"], "Rúguǒ míngtiān bú xià yǔ, wǒmen jiù qù gōngyuán."),
      O("Tuy anh ấy rất mệt nhưng vẫn tiếp tục làm việc.", ["虽然", "他", "很", "累，", "但是", "他", "还是", "继续", "工作。"], "Suīrán tā hěn lèi, dànshì tā háishi jìxù gōngzuò."),
      O("Vì kẹt xe nên tôi đến muộn.", ["因为", "路上", "堵车，", "所以", "我", "迟到", "了。"], "Yīnwèi lùshang dǔchē, suǒyǐ wǒ chídào le."),
      T("Chỉ có luyện tập nhiều mới nói tốt được.", ["只有多练习，才能说好。", "只有多练习，就能说好。", "只要多练习，才能说好。", "只有多练习，但是能说好。"], "Zhǐyǒu duō liànxí, cái néng shuō hǎo.")
    ]
  },
  {
    id: "dedi", lv: 3, hsk: "HSK 3", title: "Phân biệt 的, 地, 得", sub: "định ngữ, trạng ngữ, bổ ngữ",
    rules: [
      { p: "… 的 + danh từ", t: "的 nối định ngữ với danh từ: 我的手机, 漂亮的衣服, 妈妈做的菜." },
      { p: "tính từ + 地 + động từ", t: "地 nối trạng ngữ với động từ, chỉ cách thức: 慢慢地说, 高兴地跑." },
      { p: "động từ + 得 + tính từ", t: "得 nối động từ với bổ ngữ đánh giá cách làm: 说得很好, 跑得很快." }
    ],
    note: "Mẹo nhớ: thành phần đứng trước danh từ dùng 的, đứng trước động từ dùng 地, đứng sau động từ dùng 得.",
    examples: [
      { zh: "这是我的手机。", py: "Zhè shì wǒ de shǒujī.", vi: "Đây là điện thoại của tôi." },
      { zh: "请你慢慢地说。", py: "Qǐng nǐ mànman de shuō.", vi: "Xin bạn nói chậm thôi." },
      { zh: "他跑得很快。", py: "Tā pǎo de hěn kuài.", vi: "Anh ấy chạy rất nhanh." }
    ],
    qs: [
      B("这是我＿＿手机。", "Đây là điện thoại của tôi.", ["的", "地", "得", "了"], "这是我的手机。", "Zhè shì wǒ de shǒujī."),
      B("孩子们高兴＿＿跑进教室。", "Bọn trẻ vui vẻ chạy vào lớp.", ["地", "的", "得", "过"], "孩子们高兴地跑进教室。", "Háizimen gāoxìng de pǎo jìn jiàoshì."),
      B("他说汉语说＿＿很流利。", "Anh ấy nói tiếng Trung rất lưu loát.", ["得", "的", "地", "着"], "他说汉语说得很流利。", "Tā shuō Hànyǔ shuō de hěn liúlì."),
      B("请你慢慢＿＿说。", "Xin bạn nói chậm thôi.", ["地", "的", "得", "着"], "请你慢慢地说。", "Qǐng nǐ mànman de shuō."),
      B("那是一个很有意思＿＿故事。", "Đó là một câu chuyện rất thú vị.", ["的", "地", "得", "着"], "那是一个很有意思的故事。", "Nà shì yí gè hěn yǒu yìsi de gùshi."),
      B("他跑＿＿比我快。", "Anh ấy chạy nhanh hơn tôi.", ["得", "的", "地", "了"], "他跑得比我快。", "Tā pǎo de bǐ wǒ kuài."),
      B("妈妈做＿＿菜很好吃。", "Món mẹ nấu rất ngon.", ["的", "得", "地", "着"], "妈妈做的菜很好吃。", "Māma zuò de cài hěn hǎochī."),
      O("Anh ấy chăm chú nghe thầy giảng bài.", ["他", "认真", "地", "听", "老师", "讲课。"], "Tā rènzhēn de tīng lǎoshī jiǎngkè."),
      O("Cô ấy viết rất đẹp.", ["她", "写", "得", "非常", "漂亮。"], "Tā xiě de fēicháng piàoliang."),
      T("Anh ấy chạy rất nhanh.", ["他跑得很快。", "他跑地很快。", "他得跑很快。", "他跑很得快。"], "Tā pǎo de hěn kuài.")
    ]
  },
  {
    id: "ba", lv: 3, hsk: "HSK 3", title: "Câu chữ 把", sub: "xử lý một vật cụ thể",
    rules: [
      { p: "A + 把 + B + V + thành phần khác", t: "A xử lý B và B bị thay đổi, di chuyển hay có kết quả. Sau động từ phải có thành phần khác." },
      { p: "thành phần sau động từ", t: "了, kết quả (完, 好, 干净), hướng (进, 出), 在/到 + nơi chốn, 给 + người." },
      { p: "A + 没 / 不 + 把 + B + V", t: "Phủ định đặt trước 把." }
    ],
    note: "B phải là vật đã xác định. Không dùng 把 với các động từ như 有, 是, 知道, 喜欢, 觉得.",
    examples: [
      { zh: "我把作业做完了。", py: "Wǒ bǎ zuòyè zuò wán le.", vi: "Tôi đã làm xong bài tập." },
      { zh: "请把书放在桌子上。", py: "Qǐng bǎ shū fàng zài zhuōzi shàng.", vi: "Xin hãy đặt sách lên bàn." },
      { zh: "他没把钥匙带来。", py: "Tā méi bǎ yàoshi dài lái.", vi: "Anh ấy không mang chìa khóa đến." }
    ],
    qs: [
      B("请你＿＿门关上。", "Xin bạn đóng cửa lại.", ["把", "被", "比", "对"], "请你把门关上。", "Qǐng nǐ bǎ mén guān shàng."),
      B("我已经＿＿作业做完了。", "Tôi đã làm xong bài tập rồi.", ["把", "被", "让", "比"], "我已经把作业做完了。", "Wǒ yǐjīng bǎ zuòyè zuò wán le."),
      B("他没＿＿钥匙带来。", "Anh ấy không mang chìa khóa đến.", ["把", "被", "比", "给"], "他没把钥匙带来。", "Tā méi bǎ yàoshi dài lái."),
      B("请把这些衣服洗＿＿。", "Hãy giặt sạch những quần áo này.", ["干净", "得干净", "了干净", "着"], "请把这些衣服洗干净。", "Qǐng bǎ zhèxiē yīfu xǐ gānjìng."),
      B("我把手机放＿＿包里了。", "Tôi để điện thoại vào trong túi rồi.", ["在", "给", "从", "对"], "我把手机放在包里了。", "Wǒ bǎ shǒujī fàng zài bāo lǐ le."),
      B("请把这本书还＿＿图书馆。", "Xin hãy trả quyển sách này cho thư viện.", ["给", "在", "从", "着"], "请把这本书还给图书馆。", "Qǐng bǎ zhè běn shū huán gěi túshūguǎn."),
      O("Xin hãy mở cửa sổ.", ["请", "把", "窗户", "打开。"], "Qǐng bǎ chuānghu dǎkāi."),
      O("Anh ấy làm mất sách của tôi.", ["他", "把", "我的", "书", "弄", "丢", "了。"], "Tā bǎ wǒ de shū nòng diū le."),
      O("Tôi đặt tiền lên bàn.", ["我", "把", "钱", "放", "在", "桌子", "上。"], "Wǒ bǎ qián fàng zài zhuōzi shàng."),
      T("Tôi đã uống hết cà phê rồi.", ["我把咖啡喝完了。", "我把咖啡喝。", "我把喝咖啡完了。", "我喝把咖啡完了。"], "Wǒ bǎ kāfēi hē wán le.")
    ]
  },
  {
    id: "bei", lv: 3, hsk: "HSK 3", title: "Câu bị động 被", sub: "被, 让, 叫",
    rules: [
      { p: "B + 被 + (A) + V + thành phần khác", t: "B chịu tác động của A. Có thể lược A: 我的钱包被偷了." },
      { p: "B + 让 / 叫 + A + V", t: "Văn nói. Sau 让 và 叫 phải có A, không được lược." },
      { p: "B + 没 + 被 + V", t: "Phủ định đặt trước 被." }
    ],
    note: "Câu 被 thường chỉ việc không mong muốn (bị mất, bị phê bình). Sau động từ cần có thành phần khác như 了, 走, 完.",
    examples: [
      { zh: "我的钱包被偷了。", py: "Wǒ de qiánbāo bèi tōu le.", vi: "Ví của tôi bị trộm." },
      { zh: "他被老师批评了。", py: "Tā bèi lǎoshī pīpíng le.", vi: "Anh ấy bị thầy phê bình." },
      { zh: "杯子被打破了。", py: "Bēizi bèi dǎ pò le.", vi: "Cái cốc bị làm vỡ." }
    ],
    qs: [
      B("我的自行车＿＿偷了。", "Xe đạp của tôi bị trộm.", ["被", "把", "比", "从"], "我的自行车被偷了。", "Wǒ de zìxíngchē bèi tōu le."),
      B("他＿＿老师批评了。", "Anh ấy bị thầy phê bình.", ["被", "把", "比", "对"], "他被老师批评了。", "Tā bèi lǎoshī pīpíng le."),
      B("这个杯子＿＿我弟弟打破了。", "Cái cốc này bị em trai tôi làm vỡ.", ["被", "把", "在", "对"], "这个杯子被我弟弟打破了。", "Zhège bēizi bèi wǒ dìdi dǎ pò le."),
      B("蛋糕让孩子们吃＿＿了。", "Bánh bị bọn trẻ ăn sạch rồi.", ["光", "着", "过", "的"], "蛋糕让孩子们吃光了。", "Dàngāo ràng háizimen chī guāng le."),
      B("书没＿＿他借走。", "Sách không bị anh ấy mượn đi.", ["被", "把", "了", "过"], "书没被他借走。", "Shū méi bèi tā jiè zǒu."),
      B("我的作业被风吹＿＿了。", "Bài tập của tôi bị gió thổi đi mất.", ["走", "着", "过", "的"], "我的作业被风吹走了。", "Wǒ de zuòyè bèi fēng chuī zǒu le."),
      O("Điện thoại bị kẻ trộm lấy mất.", ["手机", "被", "小偷", "偷", "走", "了。"], "Shǒujī bèi xiǎotōu tōu zǒu le."),
      O("Tôi bị lời anh ấy làm cảm động.", ["我", "被", "他的", "话", "感动", "了。"], "Wǒ bèi tā de huà gǎndòng le."),
      O("Cửa sổ bị ai làm vỡ vậy?", ["窗户", "被", "谁", "打破", "了？"], "Chuānghu bèi shéi dǎpò le?"),
      T("Áo của tôi bị mưa làm ướt rồi.", ["我的衣服被雨淋湿了。", "我的衣服把雨淋湿了。", "我的衣服被淋雨湿了。", "被我的衣服雨淋湿了。"], "Wǒ de yīfu bèi yǔ lín shī le.")
    ]
  },
  {
    id: "bu", lv: 3, hsk: "HSK 3–4", title: "Bổ ngữ kết quả, trạng thái, khả năng", sub: "做完, 说得好, 听不懂",
    rules: [
      { p: "V + kết quả", t: "Kết quả của hành động: 做完 (làm xong), 看见 (nhìn thấy), 听懂 (nghe hiểu), 写错 (viết sai), 吃饱 (ăn no)." },
      { p: "V + 得 + tính từ", t: "Đánh giá cách làm: 说得太快, 打得很好. Có tân ngữ thì lặp động từ hoặc đưa tân ngữ lên trước." },
      { p: "V + 得 / 不 + kết quả", t: "Có thể / không thể đạt kết quả: 听得懂, 听不懂, 吃不完." }
    ],
    note: "Phủ định kết quả dùng 没: 我没听懂 (tôi chưa nghe hiểu). Phủ định khả năng dùng 不: 我听不懂 (tôi không thể nghe hiểu).",
    examples: [
      { zh: "我已经做完作业了。", py: "Wǒ yǐjīng zuò wán zuòyè le.", vi: "Tôi đã làm xong bài tập." },
      { zh: "他篮球打得很好。", py: "Tā lánqiú dǎ de hěn hǎo.", vi: "Anh ấy chơi bóng rổ rất giỏi." },
      { zh: "老师说得太快，我听不懂。", py: "Lǎoshī shuō de tài kuài, wǒ tīng bu dǒng.", vi: "Thầy nói nhanh quá, tôi nghe không hiểu." }
    ],
    qs: [
      B("作业我已经做＿＿了。", "Bài tập tôi đã làm xong rồi.", ["完", "得", "着", "过"], "作业我已经做完了。", "Zuòyè wǒ yǐjīng zuò wán le."),
      B("老师说得太快，我听不＿＿。", "Thầy nói quá nhanh, tôi nghe không hiểu.", ["懂", "完", "到", "好"], "老师说得太快，我听不懂。", "Lǎoshī shuō de tài kuài, wǒ tīng bu dǒng."),
      B("你看＿＿黑板上的字吗？", "Bạn nhìn thấy chữ trên bảng không?", ["见", "完", "懂", "好"], "你看见黑板上的字吗？", "Nǐ kànjiàn hēibǎn shàng de zì ma?"),
      B("他篮球打＿＿很好。", "Anh ấy chơi bóng rổ rất giỏi.", ["得", "的", "地", "了"], "他篮球打得很好。", "Tā lánqiú dǎ de hěn hǎo."),
      B("这个字我写＿＿了。", "Chữ này tôi viết sai rồi.", ["错", "完", "懂", "见"], "这个字我写错了。", "Zhège zì wǒ xiě cuò le."),
      B("这么多菜，我们吃＿＿完。", "Nhiều món thế này, chúng ta ăn không hết.", ["不", "没", "得", "不得"], "这么多菜，我们吃不完。", "Zhème duō cài, wǒmen chī bu wán."),
      O("Bạn nói nhanh quá.", ["你", "说", "得", "太", "快", "了。"], "Nǐ shuō de tài kuài le."),
      O("Tôi chưa nghe hiểu lời anh ấy.", ["我", "没", "听", "懂", "他的", "话。"], "Wǒ méi tīng dǒng tā de huà."),
      O("Anh ấy nói tiếng Trung rất lưu loát.", ["他", "汉语", "说", "得", "很", "流利。"], "Tā Hànyǔ shuō de hěn liúlì."),
      T("Tôi chưa ăn no.", ["我还没吃饱。", "我还吃没饱。", "我没吃得饱。", "我还没饱吃。"], "Wǒ hái méi chī bǎo.")
    ]
  },
  {
    id: "chuan", lv: 3, hsk: "HSK 3–4", title: "Chuỗi hành động", sub: "一边……一边, 一……就, 越……越, 又……又",
    rules: [
      { p: "一边 V1，一边 V2", t: "Vừa … vừa …. Một người làm hai việc cùng lúc." },
      { p: "一 V1 就 V2", t: "Vừa … là …. Việc hai xảy ra ngay sau việc một." },
      { p: "越 V 越 adj", t: "Càng … càng …." },
      { p: "又 adj1 又 adj2", t: "Vừa … vừa …. Hai tính chất cùng có." }
    ],
    note: "一 đọc yí trước thanh 4, đọc yì trước thanh 1, 2, 3. 一边 và 一 V 就 đều là kết cấu ghép đôi: không bỏ một nửa.",
    examples: [
      { zh: "他一边走路，一边听音乐。", py: "Tā yìbiān zǒulù, yìbiān tīng yīnyuè.", vi: "Anh ấy vừa đi bộ vừa nghe nhạc." },
      { zh: "我一到家就给你打电话。", py: "Wǒ yí dào jiā jiù gěi nǐ dǎ diànhuà.", vi: "Tôi vừa về đến nhà là gọi điện cho bạn." },
      { zh: "汉语越学越有意思。", py: "Hànyǔ yuè xué yuè yǒu yìsi.", vi: "Tiếng Trung càng học càng thú vị." }
    ],
    qs: [
      B("他喜欢＿＿走路＿＿听音乐。", "Anh ấy thích vừa đi bộ vừa nghe nhạc.", ["一边……一边……", "一……就……", "虽然……但是……", "因为……所以……"], "他喜欢一边走路一边听音乐。", "Tā xǐhuan yìbiān zǒulù yìbiān tīng yīnyuè.", "Chọn cặp từ cho hai chỗ trống"),
      B("我＿＿到家＿＿给你打电话。", "Tôi vừa về đến nhà là gọi điện cho bạn.", ["一……就……", "一边……一边……", "越……越……", "不但……而且……"], "我一到家就给你打电话。", "Wǒ yí dào jiā jiù gěi nǐ dǎ diànhuà.", "Chọn cặp từ cho hai chỗ trống"),
      B("汉语＿＿学＿＿有意思。", "Tiếng Trung càng học càng thú vị.", ["越……越……", "一……就……", "一边……一边……", "虽然……但是……"], "汉语越学越有意思。", "Hànyǔ yuè xué yuè yǒu yìsi.", "Chọn cặp từ cho hai chỗ trống"),
      B("这家饭馆的菜＿＿便宜＿＿好吃。", "Món ở quán này vừa rẻ vừa ngon.", ["又……又……", "一……就……", "越……越……", "先……再……"], "这家饭馆的菜又便宜又好吃。", "Zhè jiā fànguǎn de cài yòu piányi yòu hǎochī.", "Chọn cặp từ cho hai chỗ trống"),
      B("你先做作业，＿＿看电视。", "Bạn làm bài tập trước, rồi xem ti vi.", ["再", "又", "更", "最"], "你先做作业，再看电视。", "Nǐ xiān zuò zuòyè, zài kàn diànshì."),
      B("雨＿＿下＿＿大了。", "Mưa càng lúc càng to.", ["越……越……", "一……就……", "一边……一边……", "又……又……"], "雨越下越大了。", "Yǔ yuè xià yuè dà le.", "Chọn cặp từ cho hai chỗ trống"),
      O("Anh ấy vừa tan học là đi chơi bóng.", ["他", "一", "下课", "就", "去", "打球。"], "Tā yí xiàkè jiù qù dǎqiú."),
      O("Chúng tôi vừa ăn vừa trò chuyện.", ["我们", "一边", "吃", "一边", "聊天。"], "Wǒmen yìbiān chī yìbiān liáotiān."),
      O("Cô ấy vừa cao vừa đẹp.", ["她", "又", "高", "又", "漂亮。"], "Tā yòu gāo yòu piàoliang."),
      T("Anh ấy càng nói càng nhanh.", ["他越说越快。", "他一说就快。", "他又说又快。", "他越说越很快。"], "Tā yuè shuō yuè kuài.")
    ]
  },
  {
    id: "qiang", lv: 4, hsk: "HSK 4", title: "Nhấn mạnh, bổ sung, loại trừ", sub: "连……都, 不但……而且, 除了……以外",
    rules: [
      { p: "连 A 都 / 也 + vị ngữ", t: "Đến cả A cũng …. A là điều bất ngờ nhất, thường đi với phủ định." },
      { p: "不但 …，而且 …", t: "Không những … mà còn …. Vế sau mạnh hơn." },
      { p: "除了 A 以外，都 …", t: "Ngoài A ra, tất cả đều …. Loại trừ A." },
      { p: "除了 A 以外，还 / 也 …", t: "Ngoài A ra, còn …. Bổ sung thêm." }
    ],
    note: "Đừng nhầm 连 (đến cả) với 连忙 (vội vàng). Có thể bỏ 以外: 除了英语，他还会说法语.",
    examples: [
      { zh: "他忙得连饭都没吃。", py: "Tā máng de lián fàn dōu méi chī.", vi: "Anh ấy bận đến mức cơm cũng chưa ăn." },
      { zh: "他不但会说汉语，而且会写汉字。", py: "Tā búdàn huì shuō Hànyǔ, érqiě huì xiě Hànzì.", vi: "Anh ấy không những biết nói tiếng Trung mà còn biết viết chữ Hán." },
      { zh: "除了周日以外，我每天都上班。", py: "Chúle zhōurì yǐwài, wǒ měitiān dōu shàngbān.", vi: "Ngoài Chủ nhật, ngày nào tôi cũng đi làm." }
    ],
    qs: [
      B("他太忙了，＿＿饭都没时间吃。", "Anh ấy bận quá, đến cơm cũng không có thời gian ăn.", ["连", "把", "被", "比"], "他太忙了，连饭都没时间吃。", "Tā tài máng le, lián fàn dōu méi shíjiān chī."),
      B("这个问题很简单，＿＿小孩子也会。", "Vấn đề này rất đơn giản, đến trẻ con cũng biết.", ["连", "除了", "不但", "虽然"], "这个问题很简单，连小孩子也会。", "Zhège wèntí hěn jiǎndān, lián xiǎoháizi yě huì."),
      B("她不但会唱歌，＿＿会跳舞。", "Cô ấy không những biết hát mà còn biết nhảy.", ["而且", "但是", "所以", "如果"], "她不但会唱歌，而且会跳舞。", "Tā búdàn huì chànggē, érqiě huì tiàowǔ."),
      B("这里的夏天＿＿热，＿＿很潮湿。", "Mùa hè ở đây không những nóng mà còn ẩm.", ["不但……而且……", "一边……一边……", "因为……所以……", "越……越……"], "这里的夏天不但热，而且很潮湿。", "Zhèlǐ de xiàtiān búdàn rè, érqiě hěn cháoshī.", "Chọn cặp từ cho hai chỗ trống"),
      B("＿＿星期天以外，我每天都工作。", "Ngoài Chủ nhật, ngày nào tôi cũng làm việc.", ["除了", "连", "把", "对"], "除了星期天以外，我每天都工作。", "Chúle xīngqītiān yǐwài, wǒ měitiān dōu gōngzuò."),
      B("除了英语，他＿＿会说法语。", "Ngoài tiếng Anh, anh ấy còn biết nói tiếng Pháp.", ["还", "都", "就", "才"], "除了英语，他还会说法语。", "Chúle Yīngyǔ, tā hái huì shuō Fǎyǔ."),
      O("Tôi đến số điện thoại của anh ấy cũng quên rồi.", ["我", "连", "他的", "电话", "号码", "都", "忘", "了。"], "Wǒ lián tā de diànhuà hàomǎ dōu wàng le."),
      O("Cửa hàng này không những rẻ mà dịch vụ cũng rất tốt.", ["这家店", "不但", "便宜，", "而且", "服务", "也", "很", "好。"], "Zhè jiā diàn búdàn piányi, érqiě fúwù yě hěn hǎo."),
      O("Ngoài cuối tuần, anh ấy đều ở công ty.", ["除了", "周末", "以外，", "他", "都", "在", "公司。"], "Chúle zhōumò yǐwài, tā dōu zài gōngsī."),
      T("Đến cả giáo viên cũng không biết chữ này.", ["连老师都不认识这个字。", "老师连都不认识这个字。", "连老师不都认识这个字。", "老师都连不认识这个字。"], "Lián lǎoshī dōu bú rènshi zhège zì.")
    ]
  },
  {
    id: "qux", lv: 4, hsk: "HSK 4", title: "Bổ ngữ xu hướng", sub: "上下进出回过起 + 来/去",
    rules: [
      { p: "V + 上/下/进/出/回/过/起 + 来/去", t: "Chỉ hướng di chuyển. 来: về phía người nói. 去: ra xa người nói." },
      { p: "V + 起来 / 下去", t: "起来: đứng dậy, bắt đầu (笑起来). 下去: tiếp tục (说下去)." },
      { p: "V + 进/出/回 + nơi chốn + 来/去", t: "Tân ngữ nơi chốn đứng giữa: 走进教室来, 跑下楼去." }
    ],
    note: "Chọn 来 hay 去 theo vị trí người nói: người nói ở đâu, hướng về phía đó dùng 来.",
    examples: [
      { zh: "请进来。", py: "Qǐng jìn lái.", vi: "Mời vào." },
      { zh: "他跑下楼去了。", py: "Tā pǎo xià lóu qù le.", vi: "Anh ấy chạy xuống lầu rồi." },
      { zh: "请站起来。", py: "Qǐng zhàn qǐlái.", vi: "Xin hãy đứng dậy." }
    ],
    qs: [
      B("老师走进教室＿＿了。", "Tôi đang ở trong lớp, thầy giáo đi vào.", ["来", "去", "出来", "回去"], "老师走进教室来了。", "Lǎoshī zǒu jìn jiàoshì lái le.", "Chọn 来 hay 去 phù hợp"),
      B("他跑下楼＿＿了。", "Anh ấy chạy xuống lầu, đi xa người nói.", ["去", "来", "起来", "出来"], "他跑下楼去了。", "Tā pǎo xià lóu qù le.", "Chọn 来 hay 去 phù hợp"),
      B("请大家站＿＿。", "Xin mọi người đứng dậy.", ["起来", "出去", "下来", "过去"], "请大家站起来。", "Qǐng dàjiā zhàn qǐlái."),
      B("他从口袋里拿＿＿一把钥匙。", "Anh ấy lấy ra từ túi một chiếc chìa khóa.", ["出", "进", "上", "回"], "他从口袋里拿出一把钥匙。", "Tā cóng kǒudài lǐ ná chū yì bǎ yàoshi."),
      B("别停，请说＿＿。", "Đừng dừng, hãy nói tiếp.", ["下去", "起来", "出来", "上来"], "别停，请说下去。", "Bié tíng, qǐng shuō xiàqù."),
      B("听了这个笑话，大家都笑＿＿了。", "Nghe chuyện cười này, mọi người bật cười.", ["起来", "出去", "进来", "下去"], "听了这个笑话，大家都笑起来了。", "Tīng le zhège xiàohua, dàjiā dōu xiào qǐlái le."),
      O("Anh ấy lấy quyển sách ra.", ["他", "把", "书", "拿", "出来", "了。"], "Tā bǎ shū ná chūlái le."),
      O("Mời bạn vào.", ["请", "你", "进", "来。"], "Qǐng nǐ jìn lái."),
      O("Đứa trẻ chạy về nhà rồi.", ["孩子", "跑", "回", "家", "去", "了。"], "Háizi pǎo huí jiā qù le."),
      T("Con chim bay ra khỏi lồng.", ["鸟从笼子里飞出来了。", "鸟从笼子里出飞来了。", "鸟从笼子里飞来出了。", "鸟飞从笼子里出来了。"], "Niǎo cóng lóngzi lǐ fēi chūlái le.")
    ]
  }
];
