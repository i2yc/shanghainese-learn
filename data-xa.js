/* Dialect dataset: Xi'an / Guanzhong (西安话) */
const XA_DATA = {
  "version": 1,
  "dialect_id": "xa",
  "name": "西安话",
  "title": "西安话入门",
  "variety": "西安城区关中话（中原官话关中片）",
  "romanization_name": "关中话（西安话）拼音",
  "welcome_greeting": "你好！开始学西安话",
  "welcome_sub": "西安话属于中原官话关中片，共 4 个单字调（阴平 21 · 阳平 24 · 上声 53 · 去声 44）。",
  "tone_tag": "标注：单字调（关中话拼音）",
  "ask_prompt": "用西安话怎么说？",
  "tone_help_lesson": "g2",
  "pinyin_help_lesson": "g1",
  "themes": [
    {
      "id": "xa_t1",
      "name": "问候与道别"
    },
    {
      "id": "xa_t2",
      "name": "礼貌用语与回应"
    },
    {
      "id": "xa_t3",
      "name": "自我介绍与交流"
    },
    {
      "id": "xa_t4",
      "name": "买东西与吃饭"
    },
    {
      "id": "xa_t5",
      "name": "问路与出行"
    },
    {
      "id": "xa_t6",
      "name": "日常生活与地道表达"
    }
  ],
  "lessons": [
    {
      "id": "g1",
      "title": "关中话拼音入门",
      "subtitle": "西安话的拼写规则与特色符号",
      "intro": "西安话属于中原官话关中片，和普通话亲缘较近，但声调走向差异很大。本课程用数字 1–4 写在音节末尾标示四个单字调（0 为轻声），并保留 ng-、v-、pf/pfh 等关中话特色声母。",
      "table": {
        "head": [
          "写法",
          "读音特点",
          "例字"
        ],
        "rows": [
          [
            "1–4 / 0",
            "四个单字调：1 阴平(21)、2 阳平(24)、3 上声(53)、4 去声(44)，0 为轻声",
            "妈 ma1 · 麻 ma2 · 马 ma3 · 骂 ma4"
          ],
          [
            "ng-",
            "舌根鼻音声母 /ŋ/，常出现在普通话零声母开口字前",
            "额 nge3 · 西安 xi1 ngan1"
          ],
          [
            "v-",
            "唇齿浊擦音 /v/，对应普通话部分 w- 声母字",
            "碎娃 suei4 va2 · 一碗 yi1 van3"
          ],
          [
            "pf / pfh",
            "老派西安话唇齿塞擦音，对应普通话 zh/ch + u 韵母",
            "猪 pfu1 · 喝水 he1 fei3"
          ]
        ]
      },
      "examples": [
        [
          "额",
          "nge3",
          "西安话最常用的第一人称“我”"
        ],
        [
          "碎娃",
          "suei4 va2",
          "“娃”带唇齿声母 v-"
        ],
        [
          "西安",
          "xi1 ngan1",
          "“安”带舌根鼻音声母 ng-"
        ],
        [
          "嘹咋咧",
          "liao2 za3 lie0",
          "地道夸赞“太棒了”"
        ]
      ],
      "drill": [
        {
          "q": "本课程用哪几个数字标注西安话的四个单字调？",
          "options": [
            "1–4（0 为轻声）",
            "1–6（含入声）",
            "1、5、6、7、8",
            "不标声调"
          ],
          "answer": 0,
          "explain": "西安话有阴平(1)、阳平(2)、上声(3)、去声(4)四个单字调，轻声标 0。"
        },
        {
          "q": "西安话里“额（nge3）”是什么意思？",
          "options": [
            "我",
            "你",
            "他",
            "我们"
          ],
          "answer": 0,
          "explain": "“额 nge3”是关中话最具代表性的第一人称代词“我”。"
        },
        {
          "q": "拼写中的声母 v-（如“碎娃 suei4 va2”）怎么读？",
          "options": [
            "唇齿浊擦音 /v/，上齿轻触下唇",
            "普通话双唇音 w",
            "卷舌音 r",
            "喉塞音"
          ],
          "answer": 0,
          "explain": "关中话里普通话的“娃、碗、味”等 w- 字常读唇齿音 v-。"
        },
        {
          "q": "“西安”的“安”在西安话中常带哪个声母？",
          "options": [
            "ng-（ngan1）",
            "m-（man1）",
            "v-（van1）",
            "z-（zan1）"
          ],
          "answer": 0,
          "explain": "普通话开口呼零声母字（如安、爱、饿、我/额）在西安话中常带舌根鼻音 ng-。"
        },
        {
          "q": "“嘹咋咧”在西安话里通常表示什么？",
          "options": [
            "太棒了 / 好极了",
            "没关系",
            "快一点",
            "不知道"
          ],
          "answer": 0,
          "explain": "“嘹咋咧 liao2 za3 lie0”是西安最有名的夸赞语，意为“太好了、太棒了”。"
        },
        {
          "q": "听下面这段发音，选出对应的词语。",
          "listen": "audio/xa/lessons/nge3.mp3",
          "options": [
            "额（我）",
            "碎娃（小孩）",
            "咥饭（吃饭）",
            "猪（pfu1）"
          ],
          "answer": 0,
          "explain": "这段音频读的是“额 nge3”，意思是“我”。"
        },
        {
          "q": "听下面这段发音，选出对应的词义。",
          "listen": "audio/xa/lessons/liao2.mp3",
          "options": [
            "嘹咋咧（太棒了）",
            "咥饭（吃饭）",
            "一碗（van3）",
            "喝水（fei3）"
          ],
          "answer": 0,
          "explain": "这段音频读的是“嘹咋咧 liao2 za3 lie0”。"
        }
      ]
    },
    {
      "id": "g2",
      "title": "西安话四个声调",
      "subtitle": "阴平 21 · 阳平 24 · 上声 53 · 去声 44",
      "intro": "西安话和普通话一样有四个单字调，但调值几乎“错位”：普通话高平的一声(55)在西安话里变成低降调(21)；普通话降调的四声(51)在西安话里变成高平调(44)！掌握这组对应，听西安话立刻就不晕了。",
      "tones": [
        {
          "num": 1,
          "name": "阴平",
          "pitch": 21,
          "shape": "低降调",
          "example": "妈 ma1",
          "compare": "普通话阴平是高平(55)，西安话降到很低(21)，听起来像普通话半三声。"
        },
        {
          "num": 2,
          "name": "阳平",
          "pitch": 24,
          "shape": "低升调",
          "example": "麻 ma2",
          "compare": "和普通话阳平(35)都是升调，但起调稍低(24)。"
        },
        {
          "num": 3,
          "name": "上声",
          "pitch": 53,
          "shape": "高降调",
          "example": "马 ma3",
          "compare": "普通话上声先降后升(214)，西安话直接从高往下降(53)，听着像普通话四声！"
        },
        {
          "num": 4,
          "name": "去声",
          "pitch": 44,
          "shape": "高平调",
          "example": "骂 ma4",
          "compare": "普通话去声是全降(51)，西安话反而是平平的高音(44)，听着像普通话一声！"
        }
      ],
      "mandarin": [
        [
          "普通话 一声（阴平）",
          "55 高平",
          "西安话读 21 低降（如“妈 ma1”）"
        ],
        [
          "普通话 二声（阳平）",
          "35 高升",
          "西安话读 24 低升（如“麻 ma2”）"
        ],
        [
          "普通话 三声（上声）",
          "214 降升",
          "西安话读 53 高降（如“马 ma3”）"
        ],
        [
          "普通话 四声（去声）",
          "51 全降",
          "西安话读 44 高平（如“骂 ma4”）"
        ]
      ],
      "examples": [
        [
          "妈",
          "ma1",
          "阴平 21（低降）"
        ],
        [
          "麻",
          "ma2",
          "阳平 24（低升）"
        ],
        [
          "马",
          "ma3",
          "上声 53（高降）"
        ],
        [
          "骂",
          "ma4",
          "去声 44（高平）"
        ]
      ],
      "drill": [
        {
          "q": "西安话的阴平（1 调）调值是多少？",
          "options": [
            "21（低降调）",
            "55（高平调）",
            "53（高降调）",
            "44（高平调）"
          ],
          "answer": 0,
          "explain": "西安话阴平是 21 低降调，和普通话高平的 55 正好相反。"
        },
        {
          "q": "西安话的去声（4 调）听起来最像普通话的哪个声调？",
          "options": [
            "一声（高平调）",
            "三声（降升调）",
            "四声（全降调）",
            "轻声"
          ],
          "answer": 0,
          "explain": "西安话去声调值为 44（高平），听起来像普通话的一声。"
        },
        {
          "q": "西安话的上声（3 调，53）是什么调形？",
          "options": [
            "高降调",
            "低降调",
            "低升调",
            "高平调"
          ],
          "answer": 0,
          "explain": "西安话上声是 53 高降调，常被外地人听成普通话的四声。"
        },
        {
          "q": "哪个声调在西安话和普通话中都是升调？",
          "options": [
            "阳平（西安 24 / 普通话 35）",
            "阴平",
            "上声",
            "去声"
          ],
          "answer": 0,
          "explain": "两地阳平都是升调，西安话 24 比普通话 35 略低。"
        },
        {
          "q": "“西安 xi1 ngan1”两个字都是阴平，单字调值都是？",
          "options": [
            "21 低降",
            "55 高平",
            "53 高降",
            "44 高平"
          ],
          "answer": 0,
          "explain": "两字单字调均为阴平 21（实际连读时前字会变调为 24，第 5 课会讲）。"
        },
        {
          "q": "听下面这段发音，选出对应的例字。",
          "listen": "audio/xa/lessons/ma1.mp3",
          "options": [
            "妈（阴平 21）",
            "麻（阳平 24）",
            "马（上声 53）",
            "骂（去声 44）"
          ],
          "answer": 0,
          "explain": "这段音频读的是低降调“妈 ma1”。"
        },
        {
          "q": "听下面这段发音，选出对应的例字。",
          "listen": "audio/xa/lessons/ma4.mp3",
          "options": [
            "骂（去声 44）",
            "妈（阴平 21）",
            "麻（阳平 24）",
            "马（上声 53）"
          ],
          "answer": 0,
          "explain": "这段音频读的是高平调“骂 ma4”。"
        }
      ]
    },
    {
      "id": "g3",
      "title": "特色代词与声母：额、ng- 与 v-",
      "subtitle": "听懂“额”“碎娃”“一碗”的关键",
      "intro": "西安话有两个辨识度极高的声母习惯：一是普通话零声母开口呼（爱、安、饿、我）前常加舌根鼻音 ng-（所以“我”说成“额 nge3”）；二是普通话合口呼 w- 在非圆唇元音前常读成唇齿音 v-（如“娃 va2”“碗 van3”“问 ven4”）。",
      "table": {
        "head": [
          "现象",
          "普通话",
          "西安话读法",
          "例词"
        ],
        "rows": [
          [
            "第一人称",
            "我 wǒ",
            "额 nge3（/ŋɤ⁵³/）",
            "额是西安人 · 额不知道"
          ],
          [
            "开口零声母 → ng-",
            "安 ān / 爱 ài",
            "ngan1 / ngai4",
            "西安 xi1 ngan1"
          ],
          [
            "w- → v-",
            "娃 wá / 碗 wǎn / 问 wèn",
            "va2 / van3 / ven4",
            "碎娃 suei4 va2 · 来碗泡馍"
          ],
          [
            "n- 腭化",
            "你 nǐ",
            "nyi3（略带舌面鼻音）",
            "你好 nyi3 hau3"
          ]
        ]
      },
      "examples": [
        [
          "额",
          "nge3",
          "“我”的关中话说法"
        ],
        [
          "碎娃",
          "suei4 va2",
          "小孩，“娃”读 va2"
        ],
        [
          "一碗",
          "yi1 van3",
          "“碗”读 van3"
        ],
        [
          "西安",
          "xi1 ngan1",
          "“安”读 ngan1"
        ]
      ],
      "drill": [
        {
          "q": "西安话中“额不知道”的“额”对应普通话哪个字？",
          "options": [
            "我",
            "你",
            "他",
            "哎"
          ],
          "answer": 0,
          "explain": "“额 nge3”就是第一人称“我”。"
        },
        {
          "q": "下列哪个词在西安话中常带唇齿声母 v-？",
          "options": [
            "碎娃（va2）",
            "泡馍（mo2）",
            "钟楼（lou2）",
            "泡茶（cha2）"
          ],
          "answer": 0,
          "explain": "普通话的 w- 在“娃、碗、问、往”等字中，西安话常读作 v-。"
        },
        {
          "q": "“一碗泡馍”的“碗”在西安话里常读作？",
          "options": [
            "van3",
            "ngan3",
            "ban3",
            "pfan3"
          ],
          "answer": 0,
          "explain": "“碗”带唇齿声母 v-，上声 53，读作 van3。"
        },
        {
          "q": "普通话零声母开口字“安”在西安话里常加上什么声母？",
          "options": [
            "舌根鼻音 ng-",
            "唇齿音 v-",
            "送气音 h-",
            "卷舌音 r-"
          ],
          "answer": 0,
          "explain": "关中话保留古疑母/影母开口字的舌根鼻音 /ŋ/，如“安 ngan1”。"
        },
        {
          "q": "“碎娃”在西安话中指什么人？",
          "options": [
            "小孩子",
            "老年人",
            "老板",
            "司机"
          ],
          "answer": 0,
          "explain": "“碎”在关中话里表示“小”，“碎娃”就是小孩子。"
        },
        {
          "q": "听下面这段发音，选出对应的词语。",
          "listen": "audio/xa/lessons/va2.mp3",
          "options": [
            "碎娃（小孩）",
            "一碗（van3）",
            "西安（ngan1）",
            "额（我）"
          ],
          "answer": 0,
          "explain": "这段音频读的是“碎娃 suei4 va2”。"
        },
        {
          "q": "听下面这段发音，选出对应的词语。",
          "listen": "audio/xa/lessons/van3.mp3",
          "options": [
            "一碗",
            "西安",
            "碎娃",
            "喝水"
          ],
          "answer": 0,
          "explain": "这段音频读的是“一碗 yi1 van3”。"
        }
      ]
    },
    {
      "id": "g4",
      "title": "老派声母 pf / pfh 与平翘舌",
      "subtitle": "为什么“猪、水、书”听起来带 f 音",
      "intro": "在老派关中话和西安周边口音里，普通话 zh/ch/sh 配 u 韵母（如猪、出、书、水）会变成唇齿音 pf / pfh / f：比如“猪”读 pfu1，“书”读 fu1，“水”读 fei3。年轻一代受普通话影响大多改读回 zh/ch/sh，但听懂老派读音在西安街头非常实用。",
      "table": {
        "head": [
          "普通话声韵",
          "老派西安话",
          "例字",
          "说明"
        ],
        "rows": [
          [
            "zh + u",
            "pf + u",
            "猪 pfu1 · 住 pfu4",
            "唇齿塞擦音，像把 p 和 f 一起发"
          ],
          [
            "ch + u",
            "pfh + u",
            "出 pfhu1 · 吹 pfhei1",
            "送气唇齿塞擦音"
          ],
          [
            "sh + u",
            "f + u / ei",
            "书 fu1 · 水 fei3",
            "“喝水”老派常听成“喝匪”"
          ],
          [
            "r + u",
            "v + u",
            "如 vu2 · 软 van3",
            "对应浊擦音 v-"
          ]
        ]
      },
      "examples": [
        [
          "猪",
          "pfu1",
          "老派读唇齿塞擦音 pfu1"
        ],
        [
          "喝水",
          "he1 fei3",
          "“水”老派常读 fei3"
        ],
        [
          "咥饭",
          "die2 fan4",
          "大口吃饭"
        ],
        [
          "嘹咋咧",
          "liao2 za3 lie0",
          "太棒了"
        ]
      ],
      "drill": [
        {
          "q": "老派西安话把“水”读成 fei3，这是哪一类音变？",
          "options": [
            "sh + u/ui 唇齿化为 f",
            "n/l 合流",
            "古浊声母清化",
            "入声喉塞尾"
          ],
          "answer": 0,
          "explain": "关中话老派把合口呼翘舌音 zh/ch/sh 读为唇齿音 pf/pfh/f，所以“水”读 fei3。"
        },
        {
          "q": "老派西安话里“猪”可能读作？",
          "options": [
            "pfu1",
            "zu1",
            "vu1",
            "ngu1"
          ],
          "answer": 0,
          "explain": "zh + u 对应唇齿塞擦音 pf + u，即 pfu1。"
        },
        {
          "q": "现在西安年轻人的口音中，pf/pfh 声母的情况是？",
          "options": [
            "多已向普通话 zh/ch/sh 靠拢，但在老派和郊县仍常见",
            "所有人必须读 pf",
            "已经完全不存在",
            "只用于英语借词"
          ],
          "answer": 0,
          "explain": "城区年轻人多读回 zh/ch/sh，但听懂老派发音对日常交流很有帮助。"
        },
        {
          "q": "“咥饭”的“咥（die2）”在西安话里是什么意思？",
          "options": [
            "大口吃、痛快地吃",
            "做饭",
            "洗碗",
            "买单"
          ],
          "answer": 0,
          "explain": "“咥 die2”是关中话极地道的词，形容大口痛快地吃饭。"
        },
        {
          "q": "老派西安话把“书”读作 fu1，是因为“书”在普通话里是？",
          "options": [
            "sh + u",
            "s + u",
            "x + ü",
            "h + u"
          ],
          "answer": 0,
          "explain": "sh + u 唇齿化为 f + u，故“书”读 fu1。"
        },
        {
          "q": "听下面这段发音，选出对应的词语。",
          "listen": "audio/xa/lessons/fei3.mp3",
          "options": [
            "喝水",
            "咥饭",
            "碎娃",
            "西安"
          ],
          "answer": 0,
          "explain": "这段音频读的是“喝水”。"
        },
        {
          "q": "听下面这段发音，选出对应的词语。",
          "listen": "audio/xa/lessons/die2.mp3",
          "options": [
            "咥饭（吃饭）",
            "喝水",
            "嘹咋咧",
            "一碗"
          ],
          "answer": 0,
          "explain": "这段音频读的是“咥饭 die2 fan4”。"
        }
      ]
    },
    {
      "id": "g5",
      "title": "入声派入与连读变调",
      "subtitle": "没有独立入声，但有两条高频变调规律",
      "intro": "和普通话一样，西安话没有独立的入声调类：古清入声和次浊入声字大多派入阴平(21)，古全浊入声字大多派入阳平(24)（比普通话更有规律）。此外，西安话连读时有两条很常见的变调：两个阴平(21+21)连读，前字变成阳平(24)；两个上声(53+53)连读，前字常变成阴平(21)。",
      "table": {
        "head": [
          "规律",
          "单字调",
          "连读实际读音",
          "例词"
        ],
        "rows": [
          [
            "清入/次浊入 → 阴平",
            "古入声",
            "多归阴平 21",
            "一 yi1 · 不 bu1 · 客 ke1 · 热 re1"
          ],
          [
            "全浊入 → 阳平",
            "古入声",
            "多归阳平 24",
            "十 si2 · 直 zhi2 · 白 bai2"
          ],
          [
            "阴平 + 阴平",
            "21 + 21",
            "前字变 24（24 + 21）",
            "西安 xi1 ngan1 → 24 + 21"
          ],
          [
            "上声 + 上声",
            "53 + 53",
            "前字变 21（21 + 53）",
            "你好 nyi3 hau3 → 21 + 53"
          ]
        ]
      },
      "examples": [
        [
          "西安",
          "xi1 ngan1",
          "阴平+阴平，连读前字变 24"
        ],
        [
          "妈",
          "ma1",
          "阴平 21 单字调"
        ],
        [
          "麻",
          "ma2",
          "阳平 24 单字调"
        ],
        [
          "马",
          "ma3",
          "上声 53 单字调"
        ]
      ],
      "drill": [
        {
          "q": "西安话有没有像上海话或长沙话那样独立的入声调类？",
          "options": [
            "没有，古入声已派入平声（主要是阴平与阳平）",
            "有，带明显喉塞尾",
            "有两个独立入声",
            "全部派入去声"
          ],
          "answer": 0,
          "explain": "中原官话关中片没有独立入声，古清入/次浊入多归阴平 21，全浊入多归阳平 24。"
        },
        {
          "q": "两个阴平（21 + 21）连读时（如“西安”），前字会变成什么调？",
          "options": [
            "阳平 24（低升）",
            "去声 44（高平）",
            "上声 53（高降）",
            "轻声"
          ],
          "answer": 0,
          "explain": "关中话 21 + 21 连读时，前字变调为 24，避免连续低降。"
        },
        {
          "q": "两个上声（53 + 53）连读时（如“你好”），前字常变成？",
          "options": [
            "阴平 21",
            "去声 44",
            "阳平 24",
            "不变"
          ],
          "answer": 0,
          "explain": "关中话 53 + 53 连读时，前字常降为 21。"
        },
        {
          "q": "为什么“天气忒热咧”里的“热”和“客气”的“客”在西安话常读阴平 21？",
          "options": [
            "因为它们是古清入/次浊入声字，规则派入阴平",
            "因为所有字都读阴平",
            "因为后面有轻声",
            "因为是外来词"
          ],
          "answer": 0,
          "explain": "关中话古入声分派极有规律：次浊入“热”、清入“客”多归阴平 21。"
        },
        {
          "q": "听下面这段短句，选出对应的意思。",
          "listen": "audio/xa/phrases/p01.mp3",
          "options": [
            "你好",
            "谢谢你",
            "额不知道",
            "慢走，回见"
          ],
          "answer": 0,
          "explain": "短句是“你好 nyi3 hau3”。"
        },
        {
          "q": "听下面这段短句，选出对应的意思。",
          "listen": "audio/xa/phrases/p11.mp3",
          "options": [
            "我是西安人",
            "我听不懂",
            "我不知道",
            "我不要"
          ],
          "answer": 0,
          "explain": "短句是“额是西安人”。"
        },
        {
          "q": "听下面这段短句，选出对应的意思。",
          "listen": "audio/xa/phrases/p30.mp3",
          "options": [
            "天气太热了",
            "这小孩真结实",
            "麻利点，快走",
            "太棒了"
          ],
          "answer": 0,
          "explain": "短句是“天气忒热咧”，其中“忒”意为“太”。"
        }
      ]
    },
    {
      "id": "g6",
      "title": "综合听辨练习",
      "subtitle": "把声调、特色声母和地道高频词串起来听",
      "intro": "这一课通过真实短句巩固前面学过的四个声调、额(ng-)、v- 声母和西安高频日常表达。建议先不看文字听一遍，再对照意思。",
      "examples": [
        [
          "额",
          "nge3",
          "我"
        ],
        [
          "咥饭",
          "die2 fan4",
          "吃饭"
        ],
        [
          "嘹咋咧",
          "liao2 za3 lie0",
          "太棒了"
        ],
        [
          "碎娃",
          "suei4 va2",
          "小孩"
        ]
      ],
      "drill": [
        {
          "q": "听下面这段短句，选出对应的意思。",
          "listen": "audio/xa/phrases/p02.mp3",
          "options": [
            "你吃饭了吗？",
            "你在干什么呢？",
            "好久不见了",
            "慢走，回头见"
          ],
          "answer": 0,
          "explain": "短句是“你吃了没？”。"
        },
        {
          "q": "听下面这段短句，选出对应的意思。",
          "listen": "audio/xa/phrases/p03.mp3",
          "options": [
            "你在干什么呢？",
            "你吃饭了吗？",
            "你干什么去了？",
            "你说慢一点"
          ],
          "answer": 0,
          "explain": "短句是“你弄啥呢？”。"
        },
        {
          "q": "听下面这段短句，选出对应的意思。",
          "listen": "audio/xa/phrases/p09.mp3",
          "options": [
            "没问题 / 没事儿",
            "对不起",
            "谢谢你",
            "我不要"
          ],
          "answer": 0,
          "explain": "短句是“没麻达！”，“麻达”意为麻烦、问题。"
        },
        {
          "q": "听下面这段短句，选出对应的意思。",
          "listen": "audio/xa/phrases/p13.mp3",
          "options": [
            "我不知道",
            "我听不懂",
            "我是西安人",
            "我不要"
          ],
          "answer": 0,
          "explain": "短句是“额不知道。”。"
        },
        {
          "q": "听下面这段短句，选出对应的意思。",
          "listen": "audio/xa/phrases/p16.mp3",
          "options": [
            "老板，来一碗羊肉泡馍",
            "再来一个肉夹馍",
            "这个卖多少钱？",
            "吃饭去！"
          ],
          "answer": 0,
          "explain": "短句是“老板，来碗泡馍。”。"
        },
        {
          "q": "听下面这段短句，选出对应的意思。",
          "listen": "audio/xa/phrases/p20.mp3",
          "options": [
            "太棒了，非常好吃 / 舒服！",
            "麻利点，快走！",
            "很给力！",
            "天气太热了！"
          ],
          "answer": 0,
          "explain": "短句是“嘹咋咧，美得很！”。"
        },
        {
          "q": "听下面这段短句，选出对应的意思。",
          "listen": "audio/xa/phrases/p21.mp3",
          "options": [
            "朋友/师傅，钟楼怎么走？",
            "一直往前走",
            "前面向左转",
            "离这里远不远？"
          ],
          "answer": 0,
          "explain": "短句是“伙计，钟楼咋走？”。"
        },
        {
          "q": "听下面这段短句，选出对应的意思。",
          "listen": "audio/xa/phrases/p25.mp3",
          "options": [
            "麻利点，快走！",
            "一直往前走",
            "慢走，回头见",
            "咱们聊会儿天"
          ],
          "answer": 0,
          "explain": "短句是“克里马擦，快走！”，“克里马擦”意为麻利、赶紧。"
        }
      ]
    }
  ],
  "lesson_audio": {
    "妈": "audio/xa/lessons/ma1.mp3",
    "麻": "audio/xa/lessons/ma2.mp3",
    "马": "audio/xa/lessons/ma3.mp3",
    "骂": "audio/xa/lessons/ma4.mp3",
    "额": "audio/xa/lessons/nge3.mp3",
    "碎娃": "audio/xa/lessons/va2.mp3",
    "一碗": "audio/xa/lessons/van3.mp3",
    "西安": "audio/xa/lessons/ngan1.mp3",
    "猪": "audio/xa/lessons/pfu1.mp3",
    "喝水": "audio/xa/lessons/fei3.mp3",
    "咥饭": "audio/xa/lessons/die2.mp3",
    "嘹咋咧": "audio/xa/lessons/liao2.mp3"
  },
  "phrases": [
    {
      "id": "p01",
      "theme_id": "xa_t1",
      "theme": "问候与道别",
      "characters": "你好",
      "romanization": "nyi3 hau3",
      "syllables": [
        {
          "character": "你",
          "romanization": "nyi3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "好",
          "romanization": "hau3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "你好",
      "usage_note": "两个上声(53)连读时，前字“你”常变调为低降 21。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p01.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p02",
      "theme_id": "xa_t1",
      "theme": "问候与道别",
      "characters": "你吃了没？",
      "romanization": "nyi3 chi1 le0 mei2",
      "syllables": [
        {
          "character": "你",
          "romanization": "nyi3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "吃",
          "romanization": "chi1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 21
        },
        {
          "character": "了",
          "romanization": "le0",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": 0
        },
        {
          "character": "没",
          "romanization": "mei2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        }
      ],
      "sandhi_pitch": null,
      "meaning": "你吃饭了吗？",
      "usage_note": "西安街头最常见的熟人问候语，语气亲切随和。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p02.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p03",
      "theme_id": "xa_t1",
      "theme": "问候与道别",
      "characters": "你弄啥呢？",
      "romanization": "nyi3 nung4 sa4 ne0",
      "syllables": [
        {
          "character": "你",
          "romanization": "nyi3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "弄",
          "romanization": "nung4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "啥",
          "romanization": "sa4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "呢",
          "romanization": "ne0",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": 0
        }
      ],
      "sandhi_pitch": null,
      "meaning": "你在干什么呢？",
      "usage_note": "“弄啥”即干什么，口语里也常说“你做啥呢”或“你干啥呢”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p03.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p04",
      "theme_id": "xa_t1",
      "theme": "问候与道别",
      "characters": "好久没见咧",
      "romanization": "hau3 jiu3 mei2 jian4 lie0",
      "syllables": [
        {
          "character": "好",
          "romanization": "hau3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "久",
          "romanization": "jiu3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "没",
          "romanization": "mei2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        },
        {
          "character": "见",
          "romanization": "jian4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "咧",
          "romanization": "lie0",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": 0
        }
      ],
      "sandhi_pitch": null,
      "meaning": "好久不见了",
      "usage_note": "句尾语气助词“咧 lie0”相当于普通话的“了”，极具陕西味。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p04.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p05",
      "theme_id": "xa_t1",
      "theme": "问候与道别",
      "characters": "慢走，回见",
      "romanization": "man4 zou3, huei2 jian4",
      "syllables": [
        {
          "character": "慢",
          "romanization": "man4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "走",
          "romanization": "zou3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "回",
          "romanization": "huei2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        },
        {
          "character": "见",
          "romanization": "jian4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        }
      ],
      "sandhi_pitch": null,
      "meaning": "慢走，回头见",
      "usage_note": "去声字“慢 man4”“见 jian4”在西安话中读高平调 44。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p05.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p06",
      "theme_id": "xa_t2",
      "theme": "礼貌用语与回应",
      "characters": "谢谢你",
      "romanization": "xie4 xie0 nyi3",
      "syllables": [
        {
          "character": "谢",
          "romanization": "xie4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "谢",
          "romanization": "xie0",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": 0
        },
        {
          "character": "你",
          "romanization": "nyi3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "谢谢你",
      "usage_note": "“谢”为去声 44 高平调，听起来干脆利落。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p06.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p07",
      "theme_id": "xa_t2",
      "theme": "礼貌用语与回应",
      "characters": "没啥，甭客气",
      "romanization": "mei2 sa4, beng2 ke1 qi0",
      "syllables": [
        {
          "character": "没",
          "romanization": "mei2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        },
        {
          "character": "啥",
          "romanization": "sa4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "甭",
          "romanization": "beng2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        },
        {
          "character": "客",
          "romanization": "ke1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 21
        },
        {
          "character": "气",
          "romanization": "qi0",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": 0
        }
      ],
      "sandhi_pitch": null,
      "meaning": "没什么，别客气",
      "usage_note": "“甭 beng2”是“不用”的合音；“客”属古清入声，在西安话中读阴平 21。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p07.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p08",
      "theme_id": "xa_t2",
      "theme": "礼貌用语与回应",
      "characters": "对不住",
      "romanization": "duei4 bu1 zhu4",
      "syllables": [
        {
          "character": "对",
          "romanization": "duei4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "不",
          "romanization": "bu1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 21
        },
        {
          "character": "住",
          "romanization": "zhu4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        }
      ],
      "sandhi_pitch": null,
      "meaning": "对不起",
      "usage_note": "关中话里道谦常说“对不住”，比“对不起”更口语化。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p08.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p09",
      "theme_id": "xa_t2",
      "theme": "礼貌用语与回应",
      "characters": "没麻达",
      "romanization": "mei2 ma2 da0",
      "syllables": [
        {
          "character": "没",
          "romanization": "mei2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        },
        {
          "character": "麻",
          "romanization": "ma2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        },
        {
          "character": "达",
          "romanization": "da0",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": 0
        }
      ],
      "sandhi_pitch": null,
      "meaning": "没问题 / 没事儿",
      "usage_note": "“麻达”是地道关中话，指麻烦、问题；“没麻达”就是“包在我身上/没问题”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p09.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p10",
      "theme_id": "xa_t2",
      "theme": "礼貌用语与回应",
      "characters": "行，没问题",
      "romanization": "xing2, mei2 ven4 ti2",
      "syllables": [
        {
          "character": "行",
          "romanization": "xing2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        },
        {
          "character": "没",
          "romanization": "mei2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        },
        {
          "character": "问",
          "romanization": "ven4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "题",
          "romanization": "ti2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        }
      ],
      "sandhi_pitch": null,
      "meaning": "好的，没问题",
      "usage_note": "注意“问”在西安话中常带唇齿声母 v-，读 ven4。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p10.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p11",
      "theme_id": "xa_t3",
      "theme": "自我介绍与交流",
      "characters": "额是西安人",
      "romanization": "nge3 si4 xi1 ngan1 ren2",
      "syllables": [
        {
          "character": "额",
          "romanization": "nge3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "是",
          "romanization": "si4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "西",
          "romanization": "xi1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 21
        },
        {
          "character": "安",
          "romanization": "ngan1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 21
        },
        {
          "character": "人",
          "romanization": "ren2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        }
      ],
      "sandhi_pitch": null,
      "meaning": "我是西安人",
      "usage_note": "“额 nge3”即“我”；“安 ngan1”带舌根鼻音声母 ng-。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p11.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p12",
      "theme_id": "xa_t3",
      "theme": "自我介绍与交流",
      "characters": "额听不懂",
      "romanization": "nge3 ting1 bu1 dung3",
      "syllables": [
        {
          "character": "额",
          "romanization": "nge3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "听",
          "romanization": "ting1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 21
        },
        {
          "character": "不",
          "romanization": "bu1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 21
        },
        {
          "character": "懂",
          "romanization": "dung3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "我听不懂",
      "usage_note": "“听”“不”都是阴平 21，连读时前字常变调上扬为 24。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p12.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p13",
      "theme_id": "xa_t3",
      "theme": "自我介绍与交流",
      "characters": "额不知道",
      "romanization": "nge3 bu1 zhi1 dau4",
      "syllables": [
        {
          "character": "额",
          "romanization": "nge3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "不",
          "romanization": "bu1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 21
        },
        {
          "character": "知",
          "romanization": "zhi1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 21
        },
        {
          "character": "道",
          "romanization": "dau4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        }
      ],
      "sandhi_pitch": null,
      "meaning": "我不知道",
      "usage_note": "西安口语里表达不知道，用“额 nge3”开头立刻地道。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p13.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p14",
      "theme_id": "xa_t3",
      "theme": "自我介绍与交流",
      "characters": "你慢点说",
      "romanization": "nyi3 man4 dian3 shuo1",
      "syllables": [
        {
          "character": "你",
          "romanization": "nyi3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "慢",
          "romanization": "man4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "点",
          "romanization": "dian3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "说",
          "romanization": "shuo1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 21
        }
      ],
      "sandhi_pitch": null,
      "meaning": "你说慢一点",
      "usage_note": "“说”为古清入声，在西安话里读阴平 21。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p14.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p15",
      "theme_id": "xa_t3",
      "theme": "自我介绍与交流",
      "characters": "咱谝会儿闲传",
      "romanization": "zan2 pian3 huer4 xian2 chuan2",
      "syllables": [
        {
          "character": "咱",
          "romanization": "zan2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        },
        {
          "character": "谝",
          "romanization": "pian3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "会儿",
          "romanization": "huer4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "闲",
          "romanization": "xian2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        },
        {
          "character": "传",
          "romanization": "chuan2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        }
      ],
      "sandhi_pitch": null,
      "meaning": "咱们聊会儿天",
      "usage_note": "“谝闲传”是关中经典词，指拉家常、闲聊。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p15.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p16",
      "theme_id": "xa_t4",
      "theme": "买东西与吃饭",
      "characters": "老板，来碗泡馍",
      "romanization": "lau3 ban3, lai2 van3 pau4 mo2",
      "syllables": [
        {
          "character": "老",
          "romanization": "lau3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "板",
          "romanization": "ban3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "来",
          "romanization": "lai2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        },
        {
          "character": "碗",
          "romanization": "van3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "泡",
          "romanization": "pau4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "馍",
          "romanization": "mo2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        }
      ],
      "sandhi_pitch": null,
      "meaning": "老板，来一碗羊肉泡馍",
      "usage_note": "“碗”读 van3；在西安点泡馍，老板通常会问你自己掰还是机器切。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p16.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p17",
      "theme_id": "xa_t4",
      "theme": "买东西与吃饭",
      "characters": "再来个肉夹馍",
      "romanization": "zai4 lai2 ge0 rou4 jia1 mo2",
      "syllables": [
        {
          "character": "再",
          "romanization": "zai4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "来",
          "romanization": "lai2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        },
        {
          "character": "个",
          "romanization": "ge0",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": 0
        },
        {
          "character": "肉",
          "romanization": "rou4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "夹",
          "romanization": "jia1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 21
        },
        {
          "character": "馍",
          "romanization": "mo2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        }
      ],
      "sandhi_pitch": null,
      "meaning": "再来一个肉夹馍",
      "usage_note": "“夹”是古清入声，在西安话里读阴平 21。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p17.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p18",
      "theme_id": "xa_t4",
      "theme": "买东西与吃饭",
      "characters": "咥饭去！",
      "romanization": "die2 fan4 qu4",
      "syllables": [
        {
          "character": "咥",
          "romanization": "die2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        },
        {
          "character": "饭",
          "romanization": "fan4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "去",
          "romanization": "qu4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        }
      ],
      "sandhi_pitch": null,
      "meaning": "吃饭去！（大口痛快地吃）",
      "usage_note": "“咥 die2”专指大口痛快地吃面、吃馍，充满关中豪爽气。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p18.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p19",
      "theme_id": "xa_t4",
      "theme": "买东西与吃饭",
      "characters": "这卖啥价钱？",
      "romanization": "zhe4 mai4 sa4 jia4 qian2",
      "syllables": [
        {
          "character": "这",
          "romanization": "zhe4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "卖",
          "romanization": "mai4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "啥",
          "romanization": "sa4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "价",
          "romanization": "jia4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "钱",
          "romanization": "qian2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        }
      ],
      "sandhi_pitch": null,
      "meaning": "这个卖多少钱？",
      "usage_note": "买东西问价常用“卖啥价钱”或“多少钱”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p19.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p20",
      "theme_id": "xa_t4",
      "theme": "买东西与吃饭",
      "characters": "嘹咋咧，美得很！",
      "romanization": "liao2 za3 lie0, mei3 de0 hen3",
      "syllables": [
        {
          "character": "嘹",
          "romanization": "liao2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        },
        {
          "character": "咋",
          "romanization": "za3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "咧",
          "romanization": "lie0",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": 0
        },
        {
          "character": "美",
          "romanization": "mei3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "得",
          "romanization": "de0",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": 0
        },
        {
          "character": "很",
          "romanization": "hen3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "太棒了，非常好吃 / 舒服！",
      "usage_note": "西安最著名的两句夸赞连用，夸饭菜好吃或心情舒坦都百搭。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p20.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p21",
      "theme_id": "xa_t5",
      "theme": "问路与出行",
      "characters": "伙计，钟楼咋走？",
      "romanization": "huo3 ji0, zhung1 lou2 za3 zou3",
      "syllables": [
        {
          "character": "伙",
          "romanization": "huo3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "计",
          "romanization": "ji0",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": 0
        },
        {
          "character": "钟",
          "romanization": "zhung1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 21
        },
        {
          "character": "楼",
          "romanization": "lou2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        },
        {
          "character": "咋",
          "romanization": "za3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "走",
          "romanization": "zou3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "朋友/师傅，钟楼怎么走？",
      "usage_note": "在西安称呼同龄人或熟人常叫“伙计”，问“怎么”说“咋 za3”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p21.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p22",
      "theme_id": "xa_t5",
      "theme": "问路与出行",
      "characters": "一直往前走",
      "romanization": "yi1 zhi2 vang3 qian2 zou3",
      "syllables": [
        {
          "character": "一",
          "romanization": "yi1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 21
        },
        {
          "character": "直",
          "romanization": "zhi2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        },
        {
          "character": "往",
          "romanization": "vang3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "前",
          "romanization": "qian2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        },
        {
          "character": "走",
          "romanization": "zou3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "一直往前走",
      "usage_note": "“往”常带唇齿声母 v-，读 vang3。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p22.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p23",
      "theme_id": "xa_t5",
      "theme": "问路与出行",
      "characters": "前头往左拐",
      "romanization": "qian2 tou2 vang3 zuo3 guai3",
      "syllables": [
        {
          "character": "前",
          "romanization": "qian2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        },
        {
          "character": "头",
          "romanization": "tou2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        },
        {
          "character": "往",
          "romanization": "vang3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "左",
          "romanization": "zuo3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "拐",
          "romanization": "guai3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "前面向左转",
      "usage_note": "口语指“前面”常说“前头”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p23.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p24",
      "theme_id": "xa_t5",
      "theme": "问路与出行",
      "characters": "离这儿远不远？",
      "romanization": "li2 zher4 yuan3 bu1 yuan3",
      "syllables": [
        {
          "character": "离",
          "romanization": "li2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        },
        {
          "character": "这儿",
          "romanization": "zher4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "远",
          "romanization": "yuan3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "不",
          "romanization": "bu1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 21
        },
        {
          "character": "远",
          "romanization": "yuan3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "离这里远不远？",
      "usage_note": "关中话儿化音自然，“这儿”读 zher4。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p24.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p25",
      "theme_id": "xa_t5",
      "theme": "问路与出行",
      "characters": "克里马擦，快走！",
      "romanization": "ke1 li0 ma3 ca1, kuai4 zou3",
      "syllables": [
        {
          "character": "克",
          "romanization": "ke1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 21
        },
        {
          "character": "里",
          "romanization": "li0",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": 0
        },
        {
          "character": "马",
          "romanization": "ma3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "擦",
          "romanization": "ca1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 21
        },
        {
          "character": "快",
          "romanization": "kuai4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "走",
          "romanization": "zou3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "麻利点，快走！",
      "usage_note": "“克里马擦”是陕西高频口头禅，意思是赶紧、动作麻利。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p25.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p26",
      "theme_id": "xa_t6",
      "theme": "日常生活与地道表达",
      "characters": "额不要",
      "romanization": "nge3 bu1 yao4",
      "syllables": [
        {
          "character": "额",
          "romanization": "nge3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "不",
          "romanization": "bu1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 21
        },
        {
          "character": "要",
          "romanization": "yao4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        }
      ],
      "sandhi_pitch": null,
      "meaning": "我不要",
      "usage_note": "拒绝推销或摆手推辞时简洁明了。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p26.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p27",
      "theme_id": "xa_t6",
      "theme": "日常生活与地道表达",
      "characters": "你干啥去咧？",
      "romanization": "nyi3 gan4 sa4 qu4 lie0",
      "syllables": [
        {
          "character": "你",
          "romanization": "nyi3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "干",
          "romanization": "gan4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "啥",
          "romanization": "sa4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "去",
          "romanization": "qu4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "咧",
          "romanization": "lie0",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": 0
        }
      ],
      "sandhi_pitch": null,
      "meaning": "你干什么去了？",
      "usage_note": "“干啥”+句尾“咧”，是关中日常问去向的典型句式。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p27.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p28",
      "theme_id": "xa_t6",
      "theme": "日常生活与地道表达",
      "characters": "这碎娃真瓷实",
      "romanization": "zhe4 suei4 va2 zhen1 ci2 si0",
      "syllables": [
        {
          "character": "这",
          "romanization": "zhe4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "碎",
          "romanization": "suei4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "娃",
          "romanization": "va2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        },
        {
          "character": "真",
          "romanization": "zhen1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 21
        },
        {
          "character": "瓷",
          "romanization": "ci2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 24
        },
        {
          "character": "实",
          "romanization": "si0",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": 0
        }
      ],
      "sandhi_pitch": null,
      "meaning": "这小孩真结实 / 靠谱",
      "usage_note": "“碎娃”指小孩，“瓷实”形容身体结实、做事实在靠谱。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p28.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p29",
      "theme_id": "xa_t6",
      "theme": "日常生活与地道表达",
      "characters": "攒劲得很",
      "romanization": "zan3 jin4 de0 hen3",
      "syllables": [
        {
          "character": "攒",
          "romanization": "zan3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "劲",
          "romanization": "jin4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "得",
          "romanization": "de0",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": 0
        },
        {
          "character": "很",
          "romanization": "hen3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "很给力 / 很带劲",
      "usage_note": "“攒劲”夸人做事有劲头、东西特别给力。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p29.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p30",
      "theme_id": "xa_t6",
      "theme": "日常生活与地道表达",
      "characters": "天气忒热咧",
      "romanization": "tian1 qi4 tei1 re1 lie0",
      "syllables": [
        {
          "character": "天",
          "romanization": "tian1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 21
        },
        {
          "character": "气",
          "romanization": "qi4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 44
        },
        {
          "character": "忒",
          "romanization": "tei1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 21
        },
        {
          "character": "热",
          "romanization": "re1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 21
        },
        {
          "character": "咧",
          "romanization": "lie0",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": 0
        }
      ],
      "sandhi_pitch": null,
      "meaning": "天气太热了",
      "usage_note": "“忒 tei1”表示“太、非常”；“热 re1”属古次浊入声，读阴平 21。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/xa/phrases/p30.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照《西安方言词典》（王军虎）与关中话音系资料核对单字调与常用词义。"
      },
      "sources": [
        "Wikipedia:Guanzhong dialect",
        "王军虎《西安方言词典》"
      ],
      "tone_type": "citation"
    }
  ],
  "audio_credit": {
    "provider": "FunAudioLLM Fun-CosyVoice3-0.5B-2512",
    "url": "https://huggingface.co/FunAudioLLM/Fun-CosyVoice3-0.5B-2512",
    "license": "Apache-2.0（实验性 AI 合成语音）",
    "reference": "https://commons.wikimedia.org/wiki/File:Zh,_cmn,_zgyu,_Dàlì_Dialect_(Xicheng),_维基百科,_自由的百科全书.ogg",
    "reference_license": "CC0",
    "note": "西安话音频由 Fun-CosyVoice3（Apache-2.0）以 Commons 大荔西城话 CC0 录音为参考音色合成，属于实验性 AI 合成语音。"
  },
  "dialogues": [
    {
      "id": "xa_d1",
      "title": "在老字号点泡馍",
      "subtitle": "点餐、掰馍、糖蒜",
      "lines": [
        {
          "speaker": "顾客",
          "text": "老板，来一碗羊肉泡馍。",
          "rom": "lau3 ban3, lai2 yi1 van3 yang2 rou4 pau4 mo2.",
          "meaning": "老板，来一碗羊肉泡馍。",
          "audio": "audio/xa/dialogues/d1_1.mp3"
        },
        {
          "speaker": "老板",
          "text": "行，自己掰馍还是机子切？",
          "rom": "xing2, zi4 ji3 bai1 mo2 hai2 si4 ji1 zi0 qie1?",
          "meaning": "好的，自己掰馍还是机器切？",
          "audio": "audio/xa/dialogues/d1_2.mp3"
        },
        {
          "speaker": "顾客",
          "text": "额自己掰，再来一碟糖蒜。",
          "rom": "nge3 zi4 ji3 bai1, zai4 lai2 yi1 die2 tang2 suan4.",
          "meaning": "我自己掰，再来一碟糖蒜。",
          "audio": "audio/xa/dialogues/d1_3.mp3"
        },
        {
          "speaker": "老板",
          "text": "没麻达，你先坐着等会儿。",
          "rom": "mei2 ma2 da0, nyi3 xian1 zuo4 zhe0 deng3 huer4.",
          "meaning": "没问题，你先坐着等一会儿。",
          "audio": "audio/xa/dialogues/d1_4.mp3"
        }
      ]
    },
    {
      "id": "xa_d2",
      "title": "问路去钟楼",
      "subtitle": "打听方向与距离",
      "lines": [
        {
          "speaker": "路人",
          "text": "伙计，请问钟楼咋走？",
          "rom": "huo3 ji0, qing3 ven4 zhung1 lou2 za3 zou3?",
          "meaning": "朋友，请问钟楼怎么走？",
          "audio": "audio/xa/dialogues/d2_1.mp3"
        },
        {
          "speaker": "本地人",
          "text": "一直往前走，前头往左拐就是。",
          "rom": "yi1 zhi2 vang3 qian2 zou3, qian2 tou2 vang3 zuo3 guai3 jiu4 si4.",
          "meaning": "一直往前走，前面向左转就到了。",
          "audio": "audio/xa/dialogues/d2_2.mp3"
        },
        {
          "speaker": "路人",
          "text": "离这儿远不远？",
          "rom": "li2 zher4 yuan3 bu1 yuan3?",
          "meaning": "离这里远不远？",
          "audio": "audio/xa/dialogues/d2_3.mp3"
        },
        {
          "speaker": "本地人",
          "text": "不远，走十分钟就到咧。",
          "rom": "bu1 yuan3, zou3 si2 fen1 zhung1 jiu4 dau4 lie0.",
          "meaning": "不远，走十分钟就到了。",
          "audio": "audio/xa/dialogues/d2_4.mp3"
        }
      ]
    },
    {
      "id": "xa_d3",
      "title": "街边买肉夹馍",
      "subtitle": "问价、口味、夸赞",
      "lines": [
        {
          "speaker": "顾客",
          "text": "老板，这肉夹馍卖啥价钱？",
          "rom": "lau3 ban3, zhe4 rou4 jia1 mo2 mai4 sa4 jia4 qian2?",
          "meaning": "老板，这个肉夹馍多少钱？",
          "audio": "audio/xa/dialogues/d3_1.mp3"
        },
        {
          "speaker": "摊主",
          "text": "十块钱一个，现烤的馍。",
          "rom": "si2 kuai4 qian2 yi1 ge0, xian4 kau3 de0 mo2.",
          "meaning": "十块钱一个，刚烤好的白吉馍。",
          "audio": "audio/xa/dialogues/d3_2.mp3"
        },
        {
          "speaker": "顾客",
          "text": "来两个，肥瘦相间的，多浇点汁。",
          "rom": "lai2 liang3 ge0, fei2 shou4 xiang1 jian1 de0, duo1 jiao1 dian3 zhi1.",
          "meaning": "来两个，要肥瘦相间的，多浇点肉汁。",
          "audio": "audio/xa/dialogues/d3_3.mp3"
        },
        {
          "speaker": "摊主",
          "text": "好咧，拿好，吃着美得很！",
          "rom": "hau3 lie0, na2 hau3, chi1 zhe0 mei3 de0 hen3!",
          "meaning": "好嘞，拿好了，吃着可香了！",
          "audio": "audio/xa/dialogues/d3_4.mp3"
        }
      ]
    },
    {
      "id": "xa_d4",
      "title": "老友见面谝闲传",
      "subtitle": "寒暄与约饭",
      "lines": [
        {
          "speaker": "老张",
          "text": "老伙计，好久没见咧，最近弄啥呢？",
          "rom": "lau3 huo3 ji0, hau3 jiu3 mei2 jian4 lie0, zuei4 jin4 nung4 sa4 ne0?",
          "meaning": "老朋友，好久不见了，最近忙什么呢？",
          "audio": "audio/xa/dialogues/d4_1.mp3"
        },
        {
          "speaker": "小李",
          "text": "忙着呢，你吃了没？",
          "rom": "mang2 zhe0 ne0, nyi3 chi1 le0 mei2?",
          "meaning": "一直挺忙的，你吃饭了吗？",
          "audio": "audio/xa/dialogues/d4_2.mp3"
        },
        {
          "speaker": "老张",
          "text": "还没呢，走，咱咥饭去，顺便谝会儿闲传！",
          "rom": "hai2 mei2 ne0, zou3, zan2 die2 fan4 qu4, shun4 bian4 pian3 huer4 xian2 chuan2!",
          "meaning": "还没呢，走，咱们去吃饭，顺便聊会儿天！",
          "audio": "audio/xa/dialogues/d4_3.mp3"
        }
      ]
    },
    {
      "id": "xa_d5",
      "title": "催朋友出门",
      "subtitle": "克里马擦、甭急",
      "lines": [
        {
          "speaker": "小王",
          "text": "克里马擦，快迟到咧！",
          "rom": "ke1 li0 ma3 ca1, kuai4 chi2 dau4 lie0!",
          "meaning": "动作麻利点，快迟到了！",
          "audio": "audio/xa/dialogues/d5_1.mp3"
        },
        {
          "speaker": "朋友",
          "text": "甭急，额马上就收拾好咧。",
          "rom": "beng2 ji2, nge3 ma3 shang4 jiu4 shou1 si0 hau3 lie0.",
          "meaning": "别急，我马上就收拾好了。",
          "audio": "audio/xa/dialogues/d5_2.mp3"
        },
        {
          "speaker": "小王",
          "text": "行，那额在门口等你。",
          "rom": "xing2, na4 nge3 zai4 men2 kou3 deng3 nyi3.",
          "meaning": "好的，那我在门口等你。",
          "audio": "audio/xa/dialogues/d5_3.mp3"
        }
      ]
    }
  ]
};

if (typeof window !== "undefined") window.XA_DATA = XA_DATA;
if (typeof module !== "undefined" && module.exports) module.exports = XA_DATA;
