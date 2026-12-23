// Nội dung phiếu bài tập: 4 cấp HSK x 5 điểm ngữ pháp x 3 câu.
// type "choice": chọn đáp án (a = vị trí đáp án đúng). type "order": sắp xếp các mảnh theo đúng thứ tự (words là thứ tự đúng).
// hint: nghĩa tiếng Việt gợi ý. py: pinyin của đáp án đúng.
window.GRAMMAR = [
  {
    n: 1, title: "HSK 1", blurb: "Câu đơn giản, hỏi đáp, số lượng",
    points: [
      {
        id: "shi", title: "Câu chữ 是", pattern: "A 是 B  ·  A 不是 B",
        explain: "是 nối chủ ngữ với danh từ: “A là B”. Phủ định dùng 不是, không dùng 没是.",
        note: "Trước 是 không thêm 很. Nói 我是学生, không nói 我很是学生.",
        examples: [
          { zh: "我是越南人。", py: "Wǒ shì Yuènán rén.", vi: "Tôi là người Việt Nam." },
          { zh: "他不是老师。", py: "Tā bú shì lǎoshī.", vi: "Anh ấy không phải giáo viên." }
        ],
        qs: [
          { type: "choice", ask: "Điền từ vào chỗ trống", q: "她＿＿我的朋友。", hint: "Cô ấy là bạn của tôi.", opts: ["是", "有", "在", "很"], a: 0, zh: "她是我的朋友。", py: "Tā shì wǒ de péngyou." },
          { type: "order", ask: "Sắp xếp thành câu đúng", hint: "Tôi không phải bác sĩ.", words: ["我", "不", "是", "医生。"], py: "Wǒ bú shì yīshēng." },
          { type: "choice", ask: "Chọn câu tiếng Trung đúng", q: "“Đây là sách của tôi.”", opts: ["这是我的书。", "这有我的书。", "这是书我的。", "这不是我书。"], a: 0, zh: "这是我的书。", py: "Zhè shì wǒ de shū." }
        ]
      },
      {
        id: "ma", title: "Câu hỏi với 吗 và 呢", pattern: "câu trần thuật + 吗？  ·  A 呢？",
        explain: "Thêm 吗 vào cuối câu trần thuật để tạo câu hỏi có/không. 呢 dùng để hỏi lại: “còn … thì sao?”.",
        note: "Câu đã có 什么, 谁, 哪儿 thì không thêm 吗.",
        examples: [
          { zh: "你是学生吗？", py: "Nǐ shì xuésheng ma?", vi: "Bạn là học sinh à?" },
          { zh: "我很好，你呢？", py: "Wǒ hěn hǎo, nǐ ne?", vi: "Tôi khỏe, còn bạn?" }
        ],
        qs: [
          { type: "choice", ask: "Điền từ vào chỗ trống", q: "你是中国人＿＿？", hint: "Bạn là người Trung Quốc à?", opts: ["吗", "的", "了", "很"], a: 0, zh: "你是中国人吗？", py: "Nǐ shì Zhōngguó rén ma?" },
          { type: "order", ask: "Sắp xếp thành câu đúng", hint: "Bạn muốn uống gì?", words: ["你", "想", "喝", "什么？"], py: "Nǐ xiǎng hē shénme?" },
          { type: "choice", ask: "Chọn câu tiếng Trung đúng", q: "“Tôi khỏe, còn bạn?”", opts: ["我很好，你呢？", "我很好，你吗？", "我好很，你呢？", "我很好，呢你？"], a: 0, zh: "我很好，你呢？", py: "Wǒ hěn hǎo, nǐ ne?" }
        ]
      },
      {
        id: "you", title: "有 và 没有", pattern: "A 有 B  ·  A 没有 B",
        explain: "有 diễn tả sở hữu hoặc tồn tại. Phủ định luôn là 没有 (hoặc 没), không dùng 不有.",
        note: "Hỏi có/không: 你有……吗？ hoặc 你有没有……？",
        examples: [
          { zh: "我有一个哥哥。", py: "Wǒ yǒu yí gè gēge.", vi: "Tôi có một người anh trai." },
          { zh: "我没有钱。", py: "Wǒ méiyǒu qián.", vi: "Tôi không có tiền." }
        ],
        qs: [
          { type: "choice", ask: "Điền từ vào chỗ trống", q: "我＿＿手机。", hint: "Tôi không có điện thoại.", opts: ["不有", "没有", "没是", "不是"], a: 1, zh: "我没有手机。", py: "Wǒ méiyǒu shǒujī." },
          { type: "order", ask: "Sắp xếp thành câu đúng", hint: "Anh ấy có hai đứa con.", words: ["他", "有", "两", "个", "孩子。"], py: "Tā yǒu liǎng gè háizi." },
          { type: "choice", ask: "Chọn câu tiếng Trung đúng", q: "“Trong lớp có mười học sinh.”", opts: ["教室里有十个学生。", "教室里是十个学生。", "教室里十个学生有。", "教室里没十个学生。"], a: 0, zh: "教室里有十个学生。", py: "Jiàoshì lǐ yǒu shí gè xuésheng." }
        ]
      },
      {
        id: "zai", title: "在 chỉ nơi chốn", pattern: "A 在 + nơi chốn  ·  A 在 + nơi chốn + động từ",
        explain: "在 + nơi chốn nghĩa là “ở …”. Khi có động từ, cụm 在 + nơi chốn đứng trước động từ: 在北京工作.",
        note: "Phủ định đặt 不 trước 在: 他不在家.",
        examples: [
          { zh: "他在家。", py: "Tā zài jiā.", vi: "Anh ấy ở nhà." },
          { zh: "我在学校学习汉语。", py: "Wǒ zài xuéxiào xuéxí Hànyǔ.", vi: "Tôi học tiếng Trung ở trường." }
        ],
        qs: [
          { type: "choice", ask: "Điền từ vào chỗ trống", q: "我的书＿＿桌子上。", hint: "Sách của tôi ở trên bàn.", opts: ["在", "是", "有", "去"], a: 0, zh: "我的书在桌子上。", py: "Wǒ de shū zài zhuōzi shàng." },
          { type: "order", ask: "Sắp xếp thành câu đúng", hint: "Tôi làm việc ở Bắc Kinh.", words: ["我", "在", "北京", "工作。"], py: "Wǒ zài Běijīng gōngzuò." },
          { type: "choice", ask: "Chọn câu tiếng Trung đúng", q: "“Anh ấy không ở nhà.”", opts: ["他不在家。", "他不是家。", "他在不家。", "他不有家。"], a: 0, zh: "他不在家。", py: "Tā bú zài jiā." }
        ]
      },
      {
        id: "liang", title: "Số từ và lượng từ", pattern: "số từ + lượng từ + danh từ",
        explain: "Tiếng Trung cần lượng từ giữa số từ và danh từ: 三本书, 两杯茶. Mỗi nhóm đồ vật có lượng từ riêng: 本 (sách), 杯 (cốc), 只 (con vật nhỏ), 个 (dùng chung).",
        note: "Với số 2 trước lượng từ, dùng 两, không dùng 二: 两个人.",
        examples: [
          { zh: "我买三本书。", py: "Wǒ mǎi sān běn shū.", vi: "Tôi mua ba quyển sách." },
          { zh: "请给我两杯水。", py: "Qǐng gěi wǒ liǎng bēi shuǐ.", vi: "Xin cho tôi hai cốc nước." }
        ],
        qs: [
          { type: "choice", ask: "Điền lượng từ vào chỗ trống", q: "桌子上有三＿＿书。", hint: "Trên bàn có ba quyển sách.", opts: ["本", "杯", "只", "岁"], a: 0, zh: "桌子上有三本书。", py: "Zhuōzi shàng yǒu sān běn shū." },
          { type: "order", ask: "Sắp xếp thành câu đúng", hint: "Tôi muốn hai cốc cà phê.", words: ["我", "要", "两", "杯", "咖啡。"], py: "Wǒ yào liǎng bēi kāfēi." },
          { type: "choice", ask: "Chọn câu tiếng Trung đúng", q: "“Tôi có hai người anh trai.”", opts: ["我有两个哥哥。", "我有二个哥哥。", "我有哥哥两个。", "我两个有哥哥。"], a: 0, zh: "我有两个哥哥。", py: "Wǒ yǒu liǎng gè gēge." }
        ]
      }
    ]
  },
  {
    n: 2, title: "HSK 2", blurb: "Thì, so sánh, quan hệ nhân quả",
    points: [
      {
        id: "le", title: "了 chỉ hành động đã hoàn thành", pattern: "động từ + 了 + tân ngữ  ·  没(有) + động từ",
        explain: "了 đặt sau động từ cho biết hành động đã xảy ra xong. Phủ định dùng 没(有) và bỏ 了.",
        note: "了 không phải “thì quá khứ” cho mọi câu. Hành động thói quen trong quá khứ không dùng 了.",
        examples: [
          { zh: "我买了一本书。", py: "Wǒ mǎi le yì běn shū.", vi: "Tôi đã mua một quyển sách." },
          { zh: "昨天我没去学校。", py: "Zuótiān wǒ méi qù xuéxiào.", vi: "Hôm qua tôi không đi học." }
        ],
        qs: [
          { type: "choice", ask: "Điền từ vào chỗ trống", q: "昨天我没＿＿学校。", hint: "Hôm qua tôi không đi học.", opts: ["去了", "去", "了", "去的"], a: 1, zh: "昨天我没去学校。", py: "Zuótiān wǒ méi qù xuéxiào." },
          { type: "order", ask: "Sắp xếp thành câu đúng", hint: "Tôi đã ăn ba quả táo.", words: ["我", "吃", "了", "三", "个", "苹果。"], py: "Wǒ chī le sān gè píngguǒ." },
          { type: "choice", ask: "Chọn câu tiếng Trung đúng", q: "“Anh ấy đã về nhà rồi.”", opts: ["他回家了。", "他回家了的。", "他了回家。", "他没回家了。"], a: 0, zh: "他回家了。", py: "Tā huíjiā le." }
        ]
      },
      {
        id: "guo", title: "过 chỉ trải nghiệm", pattern: "động từ + 过  ·  没(有) + động từ + 过",
        explain: "过 đặt sau động từ cho biết đã từng làm việc gì trong đời. Phủ định: 没(有) + động từ + 过.",
        note: "Hỏi kinh nghiệm: 你去过……吗？ hoặc 你去过……没有？",
        examples: [
          { zh: "我去过北京。", py: "Wǒ qù guo Běijīng.", vi: "Tôi từng đến Bắc Kinh." },
          { zh: "我没吃过饺子。", py: "Wǒ méi chī guo jiǎozi.", vi: "Tôi chưa từng ăn sủi cảo." }
        ],
        qs: [
          { type: "choice", ask: "Điền từ vào chỗ trống", q: "你＿＿中国菜吗？", hint: "Bạn đã từng ăn món Trung Quốc chưa?", opts: ["吃过", "吃了", "吃着", "吃的"], a: 0, zh: "你吃过中国菜吗？", py: "Nǐ chī guo Zhōngguó cài ma?" },
          { type: "order", ask: "Sắp xếp thành câu đúng", hint: "Tôi chưa từng xem bộ phim này.", words: ["我", "没", "看过", "这个", "电影。"], py: "Wǒ méi kàn guo zhège diànyǐng." },
          { type: "choice", ask: "Chọn câu tiếng Trung đúng", q: "“Tôi từng học tiếng Trung.”", opts: ["我学过汉语。", "我学了过汉语。", "我过学汉语。", "我学汉语过。"], a: 0, zh: "我学过汉语。", py: "Wǒ xué guo Hànyǔ." }
        ]
      },
      {
        id: "bi", title: "So sánh với 比", pattern: "A 比 B + tính từ  ·  A 没有 B + tính từ",
        explain: "A 比 B + tính từ nghĩa là A hơn B. Thêm mức chênh lệch sau tính từ: 大三岁, 高一点儿. Muốn nói “không bằng” dùng 没有.",
        note: "Không thêm 很 trước tính từ trong câu 比. Nói 比我高, không nói 比我很高.",
        examples: [
          { zh: "今天比昨天热。", py: "Jīntiān bǐ zuótiān rè.", vi: "Hôm nay nóng hơn hôm qua." },
          { zh: "我没有他高。", py: "Wǒ méiyǒu tā gāo.", vi: "Tôi không cao bằng anh ấy." }
        ],
        qs: [
          { type: "choice", ask: "Điền từ vào chỗ trống", q: "这件衣服＿＿那件贵。", hint: "Cái áo này đắt hơn cái kia.", opts: ["比", "和", "没", "很"], a: 0, zh: "这件衣服比那件贵。", py: "Zhè jiàn yīfu bǐ nà jiàn guì." },
          { type: "order", ask: "Sắp xếp thành câu đúng", hint: "Anh trai lớn hơn tôi ba tuổi.", words: ["哥哥", "比", "我", "大", "三", "岁。"], py: "Gēge bǐ wǒ dà sān suì." },
          { type: "choice", ask: "Chọn câu tiếng Trung đúng", q: "“Hôm nay không nóng bằng hôm qua.”", opts: ["今天没有昨天热。", "今天比没有昨天热。", "今天没比昨天很热。", "今天昨天没有热。"], a: 0, zh: "今天没有昨天热。", py: "Jīntiān méiyǒu zuótiān rè." }
        ]
      },
      {
        id: "zhengzai", title: "Hành động đang diễn ra: 正在 / 在 / 呢", pattern: "A 正在 / 在 + động từ (+ 呢)",
        explain: "正在, 在 hoặc 呢 ở cuối câu cho biết hành động đang diễn ra ngay lúc nói. Có thể dùng riêng hoặc kết hợp: 正在……呢.",
        note: "Phủ định dùng 没(有) + 在, ví dụ 我没在看电视.",
        examples: [
          { zh: "他正在看电视。", py: "Tā zhèngzài kàn diànshì.", vi: "Anh ấy đang xem ti vi." },
          { zh: "我在做饭呢。", py: "Wǒ zài zuò fàn ne.", vi: "Tôi đang nấu cơm." }
        ],
        qs: [
          { type: "choice", ask: "Điền từ vào chỗ trống", q: "别说话，孩子们＿＿睡觉呢。", hint: "Đừng nói chuyện, bọn trẻ đang ngủ.", opts: ["在", "了", "过", "比"], a: 0, zh: "别说话，孩子们在睡觉呢。", py: "Bié shuōhuà, háizimen zài shuìjiào ne." },
          { type: "order", ask: "Sắp xếp thành câu đúng", hint: "Anh ấy đang gọi điện thoại.", words: ["他", "正在", "打", "电话。"], py: "Tā zhèngzài dǎ diànhuà." },
          { type: "choice", ask: "Chọn câu tiếng Trung đúng", q: "“Tôi đang học tiếng Trung.”", opts: ["我正在学习汉语。", "我学习汉语正在。", "我正在了学习汉语。", "我在学习过汉语。"], a: 0, zh: "我正在学习汉语。", py: "Wǒ zhèngzài xuéxí Hànyǔ." }
        ]
      },
      {
        id: "yinwei", title: "Nguyên nhân – kết quả: 因为……所以……", pattern: "因为 + nguyên nhân，所以 + kết quả",
        explain: "因为 nêu lý do, 所以 nêu kết quả. Tiếng Trung dùng cả hai từ cùng lúc, khác với tiếng Việt thường chỉ dùng một.",
        note: "Không dùng 因为……但是……. 但是 chỉ dùng khi hai vế đối lập.",
        examples: [
          { zh: "因为下雨，所以我没去。", py: "Yīnwèi xià yǔ, suǒyǐ wǒ méi qù.", vi: "Vì trời mưa nên tôi không đi." },
          { zh: "因为他病了，所以没来上课。", py: "Yīnwèi tā bìng le, suǒyǐ méi lái shàngkè.", vi: "Vì anh ấy bệnh nên không đến lớp." }
        ],
        qs: [
          { type: "choice", ask: "Điền từ vào chỗ trống", q: "因为他病了，＿＿没来上课。", hint: "Vì anh ấy bệnh nên không đến lớp.", opts: ["所以", "但是", "如果", "可是"], a: 0, zh: "因为他病了，所以没来上课。", py: "Yīnwèi tā bìng le, suǒyǐ méi lái shàngkè." },
          { type: "order", ask: "Sắp xếp thành câu đúng", hint: "Vì thời tiết tốt nên chúng tôi đi công viên.", words: ["因为", "天气", "很", "好，", "所以", "我们", "去", "公园。"], py: "Yīnwèi tiānqì hěn hǎo, suǒyǐ wǒmen qù gōngyuán." },
          { type: "choice", ask: "Chọn câu tiếng Trung đúng", q: "“Vì tôi không có tiền nên không mua.”", opts: ["因为我没有钱，所以没买。", "因为我没有钱，但是没买。", "所以我没有钱，因为没买。", "因为我没钱有，所以没买。"], a: 0, zh: "因为我没有钱，所以没买。", py: "Yīnwèi wǒ méiyǒu qián, suǒyǐ méi mǎi." }
        ]
      }
    ]
  },
  {
    n: 3, title: "HSK 3", blurb: "Câu 把, câu 被, bổ ngữ, liên từ",
    points: [
      {
        id: "ba", title: "Câu chữ 把", pattern: "A + 把 + B + động từ + thành phần khác",
        explain: "Câu 把 nhấn mạnh việc A xử lý B và B bị thay đổi hay chuyển chỗ. Sau động từ phải có thành phần khác như 了, 完, 在……, 到……, 给……. Không để động từ trơ trọi.",
        note: "B phải là vật đã xác định (cái sách này, cửa…), không dùng B mơ hồ như 一本书.",
        examples: [
          { zh: "我把作业做完了。", py: "Wǒ bǎ zuòyè zuò wán le.", vi: "Tôi đã làm xong bài tập." },
          { zh: "请把门关上。", py: "Qǐng bǎ mén guān shàng.", vi: "Xin hãy đóng cửa lại." }
        ],
        qs: [
          { type: "choice", ask: "Điền từ vào chỗ trống", q: "请你＿＿这本书放在桌子上。", hint: "Xin bạn đặt quyển sách này lên bàn.", opts: ["把", "被", "比", "跟"], a: 0, zh: "请你把这本书放在桌子上。", py: "Qǐng nǐ bǎ zhè běn shū fàng zài zhuōzi shàng." },
          { type: "order", ask: "Sắp xếp thành câu đúng", hint: "Tôi để quên điện thoại ở nhà rồi.", words: ["我", "把", "手机", "忘", "在", "家里", "了。"], py: "Wǒ bǎ shǒujī wàng zài jiālǐ le." },
          { type: "choice", ask: "Chọn câu tiếng Trung đúng", q: "“Anh ấy đã uống hết nước rồi.”", opts: ["他把水喝完了。", "他把喝水完了。", "他把水完喝了。", "他喝把水完了。"], a: 0, zh: "他把水喝完了。", py: "Tā bǎ shuǐ hē wán le." }
        ]
      },
      {
        id: "bei", title: "Câu bị động 被", pattern: "B + 被 + (A) + động từ + thành phần khác",
        explain: "Câu 被 cho biết B chịu tác động của hành động. Người thực hiện A có thể bỏ. Thường dùng cho việc không mong muốn, và sau động từ cũng cần thành phần khác.",
        note: "Trật tự khác tiếng Việt: vật bị tác động đứng đầu câu, 被 đứng trước động từ.",
        examples: [
          { zh: "我的自行车被弟弟骑走了。", py: "Wǒ de zìxíngchē bèi dìdi qí zǒu le.", vi: "Xe đạp của tôi bị em trai đi mất." },
          { zh: "杯子被打破了。", py: "Bēizi bèi dǎ pò le.", vi: "Cái cốc bị làm vỡ." }
        ],
        qs: [
          { type: "choice", ask: "Điền từ vào chỗ trống", q: "我的手机＿＿小偷偷走了。", hint: "Điện thoại của tôi bị kẻ trộm lấy mất.", opts: ["被", "把", "比", "跟"], a: 0, zh: "我的手机被小偷偷走了。", py: "Wǒ de shǒujī bèi xiǎotōu tōu zǒu le." },
          { type: "order", ask: "Sắp xếp thành câu đúng", hint: "Bánh ngọt bị bọn trẻ ăn hết rồi.", words: ["蛋糕", "被", "孩子们", "吃", "完", "了。"], py: "Dàngāo bèi háizimen chī wán le." },
          { type: "choice", ask: "Chọn câu tiếng Trung đúng", q: "“Cửa sổ bị gió thổi mở rồi.”", opts: ["窗户被风吹开了。", "窗户把风吹开了。", "窗户被吹风开了。", "被窗户风吹开了。"], a: 0, zh: "窗户被风吹开了。", py: "Chuānghu bèi fēng chuī kāi le." }
        ]
      },
      {
        id: "suiran", title: "Nhượng bộ: 虽然……但是……", pattern: "虽然 + vế 1，但是 + vế 2",
        explain: "虽然 nghĩa là “tuy”, 但是 nghĩa là “nhưng”. Hai vế đối lập nhau. Trong tiếng Trung dùng cả hai từ cùng lúc.",
        note: "但是 có thể thay bằng 可是 hoặc 不过. Thêm 还是 ở vế sau để nhấn mạnh “vẫn”.",
        examples: [
          { zh: "虽然很累，但是我很高兴。", py: "Suīrán hěn lèi, dànshì wǒ hěn gāoxìng.", vi: "Tuy rất mệt nhưng tôi rất vui." },
          { zh: "虽然下雨，但是我们还是去了。", py: "Suīrán xià yǔ, dànshì wǒmen hái shi qù le.", vi: "Tuy trời mưa nhưng chúng tôi vẫn đi." }
        ],
        qs: [
          { type: "choice", ask: "Điền từ vào chỗ trống", q: "虽然他很忙，＿＿还是来了。", hint: "Tuy anh ấy bận nhưng vẫn đến.", opts: ["但是", "所以", "因为", "如果"], a: 0, zh: "虽然他很忙，但是还是来了。", py: "Suīrán tā hěn máng, dànshì hái shi lái le." },
          { type: "order", ask: "Sắp xếp thành câu đúng", hint: "Tuy món này cay nhưng rất ngon.", words: ["虽然", "这个", "菜", "很", "辣，", "但是", "很", "好吃。"], py: "Suīrán zhège cài hěn là, dànshì hěn hǎochī." },
          { type: "choice", ask: "Chọn câu tiếng Trung đúng", q: "“Tuy trời mưa nhưng chúng tôi vẫn đi.”", opts: ["虽然下雨，但是我们还是去了。", "虽然下雨，所以我们还是去了。", "因为下雨，但是我们还是去了。", "虽然下雨，因为我们还是去了。"], a: 0, zh: "虽然下雨，但是我们还是去了。", py: "Suīrán xià yǔ, dànshì wǒmen hái shi qù le." }
        ]
      },
      {
        id: "de", title: "Bổ ngữ trạng thái với 得", pattern: "động từ + 得 + tính từ  ·  tân ngữ + động từ + 得 + tính từ",
        explain: "得 nối động từ với phần đánh giá cách làm: “làm … như thế nào”. Khi có tân ngữ, lặp lại động từ: 唱歌唱得好, hoặc đưa tân ngữ lên trước: 汉字写得好.",
        note: "Phân biệt ba chữ de: 的 (sở hữu), 得 (sau động từ, bổ ngữ), 地 (trước động từ, trạng ngữ).",
        examples: [
          { zh: "她说得很好。", py: "Tā shuō de hěn hǎo.", vi: "Cô ấy nói rất tốt." },
          { zh: "他汉语说得很流利。", py: "Tā Hànyǔ shuō de hěn liúlì.", vi: "Anh ấy nói tiếng Trung rất lưu loát." }
        ],
        qs: [
          { type: "choice", ask: "Điền từ vào chỗ trống", q: "他跑＿＿很快。", hint: "Anh ấy chạy rất nhanh.", opts: ["得", "的", "地", "了"], a: 0, zh: "他跑得很快。", py: "Tā pǎo de hěn kuài." },
          { type: "order", ask: "Sắp xếp thành câu đúng", hint: "Cô ấy hát rất hay.", words: ["她", "唱歌", "唱", "得", "很", "好。"], py: "Tā chànggē chàng de hěn hǎo." },
          { type: "choice", ask: "Chọn câu tiếng Trung đúng", q: "“Anh ấy viết chữ Hán rất đẹp.”", opts: ["他汉字写得很漂亮。", "他写汉字得很漂亮。", "他汉字得写很漂亮。", "他写得汉字很漂亮。"], a: 0, zh: "他汉字写得很漂亮。", py: "Tā Hànzì xiě de hěn piàoliang." }
        ]
      },
      {
        id: "yibian", title: "Hai việc cùng lúc: 一边……一边……", pattern: "A 一边 + động từ 1，一边 + động từ 2",
        explain: "一边……一边…… diễn tả một người làm hai việc cùng một lúc, giống “vừa … vừa …”. Chủ ngữ của hai vế là một người.",
        note: "Có thể rút gọn thành 边……边……: 边走边说.",
        examples: [
          { zh: "他一边吃饭，一边看电视。", py: "Tā yìbiān chī fàn, yìbiān kàn diànshì.", vi: "Anh ấy vừa ăn cơm vừa xem ti vi." },
          { zh: "我一边听音乐，一边学习。", py: "Wǒ yìbiān tīng yīnyuè, yìbiān xuéxí.", vi: "Tôi vừa nghe nhạc vừa học." }
        ],
        qs: [
          { type: "choice", ask: "Chọn cặp từ nối đúng cho hai chỗ trống", q: "她喜欢＿＿听音乐＿＿做作业。", hint: "Cô ấy thích vừa nghe nhạc vừa làm bài tập.", opts: ["一边……一边……", "一……就……", "越……越……", "不但……而且……"], a: 0, zh: "她喜欢一边听音乐一边做作业。", py: "Tā xǐhuan yìbiān tīng yīnyuè yìbiān zuò zuòyè." },
          { type: "order", ask: "Sắp xếp thành câu đúng", hint: "Anh ấy vừa đi bộ vừa gọi điện thoại.", words: ["他", "一边", "走路，", "一边", "打", "电话。"], py: "Tā yìbiān zǒulù, yìbiān dǎ diànhuà." },
          { type: "choice", ask: "Chọn câu tiếng Trung đúng", q: "“Tôi vừa nghe nhạc vừa học bài.”", opts: ["我一边听音乐，一边学习。", "我听音乐一边，学习一边。", "一边我听音乐，一边我学习。", "我一边听音乐一边，学习。"], a: 0, zh: "我一边听音乐，一边学习。", py: "Wǒ yìbiān tīng yīnyuè, yìbiān xuéxí." }
        ]
      }
    ]
  },
  {
    n: 4, title: "HSK 4", blurb: "Nhấn mạnh, bổ sung, loại trừ, hướng di chuyển",
    points: [
      {
        id: "lian", title: "Nhấn mạnh với 连……都/也……", pattern: "连 + A + 都/也 + vị ngữ",
        explain: "连……都/也…… nghĩa là “đến cả … cũng …”. A là điều bất ngờ nhất, nên nhấn mạnh mức độ. Thường dùng với phủ định để nói “ngay cả A cũng không”.",
        note: "Đừng nhầm với 连忙 (vội vàng), một từ khác.",
        examples: [
          { zh: "他忙得连饭都没吃。", py: "Tā máng de lián fàn dōu méi chī.", vi: "Anh ấy bận đến mức cơm cũng chưa ăn." },
          { zh: "这个问题连小孩子都知道。", py: "Zhège wèntí lián xiǎoháizi dōu zhīdào.", vi: "Vấn đề này đến trẻ con cũng biết." }
        ],
        qs: [
          { type: "choice", ask: "Điền từ vào chỗ trống", q: "他太累了，＿＿话都不想说。", hint: "Anh ấy mệt quá, đến nói cũng không muốn.", opts: ["连", "把", "被", "比"], a: 0, zh: "他太累了，连话都不想说。", py: "Tā tài lèi le, lián huà dōu bù xiǎng shuō." },
          { type: "order", ask: "Sắp xếp thành câu đúng", hint: "Tôi đến tên anh ấy cũng không biết.", words: ["我", "连", "他", "的", "名字", "都", "不", "知道。"], py: "Wǒ lián tā de míngzi dōu bù zhīdào." },
          { type: "choice", ask: "Chọn câu tiếng Trung đúng", q: "“Anh ấy bận đến mức cơm cũng không ăn.”", opts: ["他忙得连饭都没吃。", "他忙得连饭没都吃。", "他连忙得饭都没吃。", "他忙得饭连都没吃。"], a: 0, zh: "他忙得连饭都没吃。", py: "Tā máng de lián fàn dōu méi chī." }
        ]
      },
      {
        id: "budan", title: "Tăng tiến: 不但……而且……", pattern: "不但 + vế 1，而且 + vế 2",
        explain: "不但……而且…… nghĩa là “không những … mà còn …”. Vế sau mạnh hơn vế đầu. Thường thêm 也, 还 ở vế sau.",
        note: "Dùng 而且, không dùng 但是 vì hai vế không đối lập.",
        examples: [
          { zh: "他不但会说汉语，而且会写汉字。", py: "Tā búdàn huì shuō Hànyǔ, érqiě huì xiě Hànzì.", vi: "Anh ấy không những biết nói tiếng Trung mà còn biết viết chữ Hán." },
          { zh: "这家餐厅不但便宜，而且很干净。", py: "Zhè jiā cāntīng búdàn piányi, érqiě hěn gānjìng.", vi: "Nhà hàng này không những rẻ mà còn rất sạch." }
        ],
        qs: [
          { type: "choice", ask: "Điền từ vào chỗ trống", q: "这家餐厅不但便宜，＿＿很干净。", hint: "Nhà hàng này không những rẻ mà còn rất sạch.", opts: ["而且", "但是", "所以", "虽然"], a: 0, zh: "这家餐厅不但便宜，而且很干净。", py: "Zhè jiā cāntīng búdàn piányi, érqiě hěn gānjìng." },
          { type: "order", ask: "Sắp xếp thành câu đúng", hint: "Cô ấy không những thông minh mà còn chăm chỉ.", words: ["她", "不但", "聪明，", "而且", "很", "努力。"], py: "Tā búdàn cōngming, érqiě hěn nǔlì." },
          { type: "choice", ask: "Chọn câu tiếng Trung đúng", q: "“Anh ấy không những biết nấu ăn mà còn nấu rất ngon.”", opts: ["他不但会做饭，而且做得很好吃。", "他不但会做饭，但是做得很好吃。", "他虽然会做饭，而且做得很好吃。", "他不但会做饭，所以做得很好吃。"], a: 0, zh: "他不但会做饭，而且做得很好吃。", py: "Tā búdàn huì zuò fàn, érqiě zuò de hěn hǎochī." }
        ]
      },
      {
        id: "chule", title: "Loại trừ và bổ sung: 除了……以外", pattern: "除了 + A + 以外，……都 / 还 / 也 ……",
        explain: "Có hai nghĩa tùy từ đi sau. Với 都: loại trừ A, “ngoài A ra thì đều …”. Với 还/也: bổ sung, “ngoài A còn …”.",
        note: "Có thể bỏ 以外: 除了英语，他还会说法语.",
        examples: [
          { zh: "除了周日以外，我每天都上班。", py: "Chúle zhōurì yǐwài, wǒ měitiān dōu shàngbān.", vi: "Ngoài Chủ nhật, ngày nào tôi cũng đi làm." },
          { zh: "除了汉语以外，他还会说日语。", py: "Chúle Hànyǔ yǐwài, tā hái huì shuō Rìyǔ.", vi: "Ngoài tiếng Trung, anh ấy còn biết nói tiếng Nhật." }
        ],
        qs: [
          { type: "choice", ask: "Điền từ vào chỗ trống", q: "＿＿数学以外，我别的课都喜欢。", hint: "Ngoài toán ra, các môn khác tôi đều thích.", opts: ["除了", "连", "把", "对"], a: 0, zh: "除了数学以外，我别的课都喜欢。", py: "Chúle shùxué yǐwài, wǒ bié de kè dōu xǐhuan." },
          { type: "order", ask: "Sắp xếp thành câu đúng", hint: "Ngoài tiếng Trung, anh ấy còn biết nói tiếng Nhật.", words: ["除了", "汉语", "以外，", "他", "还", "会", "说", "日语。"], py: "Chúle Hànyǔ yǐwài, tā hái huì shuō Rìyǔ." },
          { type: "choice", ask: "Chọn câu tiếng Trung đúng", q: "“Ngoài tôi ra, mọi người đều đến rồi.”", opts: ["除了我以外，大家都来了。", "除了我以外，大家还来了。", "除了我以外，大家都没来。", "连我以外，大家都来了。"], a: 0, zh: "除了我以外，大家都来了。", py: "Chúle wǒ yǐwài, dàjiā dōu lái le." }
        ]
      },
      {
        id: "qux", title: "Bổ ngữ xu hướng", pattern: "động từ + 上/下/进/出/回/过/起 + 来/去",
        explain: "Bổ ngữ xu hướng cho biết hướng di chuyển. 来 là hướng về phía người nói, 去 là hướng ra xa người nói. 起来 còn có nghĩa “đứng dậy, bắt đầu”.",
        note: "Tân ngữ chỉ nơi chốn đứng giữa: 走进教室来, 跑下楼去.",
        examples: [
          { zh: "请进来。", py: "Qǐng jìn lái.", vi: "Mời vào." },
          { zh: "他跑下楼去了。", py: "Tā pǎo xià lóu qù le.", vi: "Anh ấy chạy xuống lầu rồi." }
        ],
        qs: [
          { type: "choice", ask: "Chọn 来 hay 去 phù hợp", q: "我在教室里。老师走进教室＿＿了。", hint: "Tôi đang ở trong lớp, thầy giáo đi vào.", opts: ["来", "去", "出来", "回去"], a: 0, zh: "我在教室里。老师走进教室来了。", py: "Wǒ zài jiàoshì lǐ. Lǎoshī zǒu jìn jiàoshì lái le." },
          { type: "order", ask: "Sắp xếp thành câu đúng", hint: "Anh ấy lấy từ trong cặp ra một quyển sách.", words: ["他", "从", "包里", "拿", "出", "一本", "书", "来。"], py: "Tā cóng bāo lǐ ná chū yì běn shū lái." },
          { type: "choice", ask: "Chọn câu tiếng Trung đúng", q: "“Xin hãy đứng dậy.”", opts: ["请站起来。", "请起来站。", "请站来起。", "请站起去。"], a: 0, zh: "请站起来。", py: "Qǐng zhàn qǐlái." }
        ]
      },
      {
        id: "yijiu", title: "Nối tiếp nhanh: 一……就……", pattern: "A 一 + động từ 1，就 + động từ 2",
        explain: "一……就…… nghĩa là “vừa … là …”. Việc thứ hai xảy ra ngay sau việc thứ nhất, hoặc là kết quả tất yếu của nó.",
        note: "一 thường đọc yí trước thanh 4, yì trước thanh 1, 2, 3.",
        examples: [
          { zh: "我一到家就给你打电话。", py: "Wǒ yí dào jiā jiù gěi nǐ dǎ diànhuà.", vi: "Tôi vừa về đến nhà là gọi điện cho bạn." },
          { zh: "他一说话就脸红。", py: "Tā yì shuōhuà jiù liǎn hóng.", vi: "Anh ấy vừa nói là đỏ mặt." }
        ],
        qs: [
          { type: "choice", ask: "Chọn cặp từ nối đúng cho hai chỗ trống", q: "他＿＿下班＿＿回家。", hint: "Anh ấy vừa tan làm là về nhà.", opts: ["一……就……", "不但……而且……", "除了……以外", "虽然……但是……"], a: 0, zh: "他一下班就回家。", py: "Tā yí xiàbān jiù huíjiā." },
          { type: "order", ask: "Sắp xếp thành câu đúng", hint: "Tôi vừa về nhà là đi tắm.", words: ["我", "一", "回家", "就", "洗澡。"], py: "Wǒ yì huíjiā jiù xǐzǎo." },
          { type: "choice", ask: "Chọn câu tiếng Trung đúng", q: "“Cô ấy vừa nghe là hiểu ngay.”", opts: ["她一听就懂。", "她听一就懂。", "她一就听懂。", "她一听懂就。"], a: 0, zh: "她一听就懂。", py: "Tā yì tīng jiù dǒng." }
        ]
      }
    ]
  }
];
