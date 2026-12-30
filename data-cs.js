/* Dialect dataset */
const CS_DATA = {
  "version": 1,
  "dialect_id": "cs",
  "name": "长沙话",
  "title": "长沙话入门",
  "variety": "长沙城区新湘语",
  "romanization_name": "维基词典湘语（长沙话）拼音",
  "welcome_greeting": "你好！开始学长沙话",
  "welcome_sub": "长沙话采用维基词典湘语拼音，共 6 个声调（含入声）。",
  "tone_tag": "标注：单字调（湘语拼音）",
  "ask_prompt": "用长沙话怎么说？",
  "tone_help_lesson": "x2",
  "pinyin_help_lesson": "x1",
  "themes": [
    {
      "id": "cs_t1",
      "name": "问候与道别"
    },
    {
      "id": "cs_t2",
      "name": "礼貌用语与回应"
    },
    {
      "id": "cs_t3",
      "name": "自我介绍与交流"
    },
    {
      "id": "cs_t4",
      "name": "买东西与吃饭"
    },
    {
      "id": "cs_t5",
      "name": "问路与出行"
    },
    {
      "id": "cs_t6",
      "name": "日常生活与地道表达"
    }
  ],
  "lessons": [
    {
      "id": "x1",
      "title": "湘语拼音入门",
      "subtitle": "维基词典长沙话拼音的拼写规则",
      "intro": "本课程使用维基词典湘语（长沙话）拼音（依据鲍厚星《长沙方言词典》体系）。声调写在音节末尾，共 1–6 六个声调，轻声不标数字。鼻化韵母用双写 nn 表示（如 onn、ienn）。",
      "table": {
        "head": [
          "写法",
          "读音特点",
          "例字"
        ],
        "rows": [
          [
            "l",
            "n/l 合流，多读作边音或鼻化边音 /l̃/",
            "拿 la2 · 来 lai2"
          ],
          [
            "ny / ng",
            "舌面鼻音 /nʲ/ 与舌根鼻音 /ŋ/",
            "你 nyi3 · 我 ngo3"
          ],
          [
            "onn / ienn",
            "鼻化元音 /õ/、/iẽ/，无明显 -n 尾",
            "碗 onn3 · 天 tienn1"
          ],
          [
            "1–6",
            "六个声调（含独立入声 6，无喉塞尾）",
            "诗 shr1 · 食 shr6"
          ]
        ]
      },
      "examples": [
        [
          "我",
          "ngo3",
          "舌根鼻音声母 ng"
        ],
        [
          "恰",
          "qia6",
          "入声 6 调，意为“吃”"
        ],
        [
          "冇",
          "mau5",
          "阳去 5 调，意为“没有”"
        ]
      ],
      "drill": [
        {
          "q": "长沙话拼音中，数字 6 表示哪个声调？",
          "options": [
            "入声（24）",
            "阳去（21）",
            "阴平（33）",
            "轻声"
          ],
          "answer": 0,
          "explain": "长沙话 1–6 依次为阴平、阳平、上声、阴去、阳去、入声。"
        },
        {
          "q": "拼写 ienn（如“天 tienn1”）中的 nn 表示什么？",
          "options": [
            "鼻化元音",
            "卷舌音",
            "入声喉塞尾",
            "双音节"
          ],
          "answer": 0,
          "explain": "维基词典湘语拼音用 nn 标示鼻化元音（/iẽ/、/õ/ 等）。"
        },
        {
          "q": "“我”在长沙话中常带哪个声母？",
          "options": [
            "ng（ngo3）",
            "w（wo3）",
            "h（ho3）",
            "z（zo3）"
          ],
          "answer": 0,
          "explain": "长沙话“我”保留舌根鼻音声母，读 ngo3。"
        },
        {
          "q": "“恰饭”的“恰”是什么意思？",
          "options": [
            "吃",
            "喝",
            "买",
            "做"
          ],
          "answer": 0,
          "explain": "“恰 qia6”是长沙话里最常用的“吃”。"
        },
        {
          "q": "“冇 mau5”在长沙话中表示什么？",
          "options": [
            "没有",
            "不要",
            "很多",
            "很好"
          ],
          "answer": 0,
          "explain": "“冇 mau5”对应普通话的“没有”；“不要”则是“莫 mo6”。"
        },
        {
          "q": "听下面这段发音，选出对应的例字。",
          "listen": "audio/cs/lessons/ngo3.mp3",
          "options": [
            "我（ngo3）",
            "花（fa1）",
            "拿（la2）",
            "停（din2）"
          ],
          "answer": 0,
          "explain": "这段音频读的是“我 ngo3”。"
        },
        {
          "q": "听下面这段发音，选出对应的词义。",
          "listen": "audio/cs/lessons/mau5.mp3",
          "options": [
            "冇（没有）",
            "恰（吃）",
            "停（停止）",
            "拿（拿取）"
          ],
          "answer": 0,
          "explain": "这段音频读的是“冇 mau5”，意思是“没有”。"
        }
      ]
    },
    {
      "id": "x2",
      "title": "长沙话六个声调",
      "subtitle": "六个声调（含入声）与普通话对比",
      "intro": "长沙话有六个单字调：阴平(33)、阳平(13)、上声(41)、阴去(45)、阳去(21)和入声(24)。最特别的是去声分阴阳，且保留独立的入声调类（但已丢失塞音韵尾，不再像上海话那样短促带喉塞）。",
      "tones": [
        {
          "num": 1,
          "name": "阴平",
          "pitch": 33,
          "shape": "中平调",
          "example": "诗 shr1",
          "compare": "比普通话阴平(55)低，平平稳稳。"
        },
        {
          "num": 2,
          "name": "阳平",
          "pitch": 13,
          "shape": "低升调",
          "example": "时 shr2",
          "compare": "比普通话阳平(35)起调更低。"
        },
        {
          "num": 3,
          "name": "上声",
          "pitch": 41,
          "shape": "高降调",
          "example": "使 shr3",
          "compare": "听起来像普通话去声(51)的降调！"
        },
        {
          "num": 4,
          "name": "阴去",
          "pitch": 45,
          "shape": "高升调",
          "example": "世 shr4",
          "compare": "不降反升，接近高平/高升。"
        },
        {
          "num": 5,
          "name": "阳去",
          "pitch": 21,
          "shape": "低降调",
          "example": "是 shr5",
          "compare": "低沉微降，区别于阴去(45)。"
        },
        {
          "num": 6,
          "name": "入声",
          "pitch": 24,
          "shape": "中升调",
          "example": "食 shr6",
          "compare": "独立调类，但无塞音尾，音长正常。"
        }
      ],
      "mandarin": [
        [
          "阴平（一声）",
          "55",
          "高平（妈）"
        ],
        [
          "阳平（二声）",
          "35",
          "中升（麻）"
        ],
        [
          "上声（三声）",
          "214",
          "降升（马）"
        ],
        [
          "去声（四声）",
          "51",
          "全降（骂）"
        ]
      ],
      "examples": [
        [
          "诗",
          "shr1",
          "阴平 33（中平）"
        ],
        [
          "时",
          "shr2",
          "阳平 13（低升）"
        ],
        [
          "使",
          "shr3",
          "上声 41（高降）"
        ],
        [
          "世",
          "shr4",
          "阴去 45（高升）"
        ],
        [
          "是",
          "shr5",
          "阳去 21（低降）"
        ],
        [
          "食",
          "shr6",
          "入声 24（中升）"
        ]
      ],
      "drill": [
        {
          "q": "长沙话一共有几个单字调？",
          "options": [
            "6 个",
            "4 个",
            "5 个",
            "7 个"
          ],
          "answer": 0,
          "explain": "长沙话有阴平、阳平、上声、阴去、阳去、入声共 6 个声调。"
        },
        {
          "q": "长沙话的上声（3 调，41）听起来最像普通话的哪个声调？",
          "options": [
            "去声（四声 51）",
            "阴平（一声 55）",
            "阳平（二声 35）",
            "上声（三声 214）"
          ],
          "answer": 0,
          "explain": "长沙上声是高降调 41，普通话母语者初听容易觉得像四声。"
        },
        {
          "q": "关于长沙话的入声（6 调，24），哪项正确？",
          "options": [
            "保留独立入声调，但没有塞音韵尾",
            "和普通话一样完全消失",
            "一定以 -q 喉塞音结尾",
            "和阴平调值相同"
          ],
          "answer": 0,
          "explain": "长沙话入声已丢失古塞音韵尾，读作中升调 24。"
        },
        {
          "q": "“世 shr4”和“是 shr5”的区别在于：",
          "options": [
            "阴去(45) 与 阳去(21)",
            "阴平 与 阳平",
            "送气 与 不送气",
            "入声 与 上声"
          ],
          "answer": 0,
          "explain": "长沙话去声分阴阳：阴去高升 45，阳去低降 21。"
        },
        {
          "q": "长沙话阴平（1 调）的调值是：",
          "options": [
            "33（中平）",
            "55（高平）",
            "51（全降）",
            "214（曲折）"
          ],
          "answer": 0,
          "explain": "长沙阴平为中平调 33，比普通话 55 低。"
        },
        {
          "q": "听下面这段发音，选出对应的声调例字。",
          "listen": "audio/cs/lessons/shr1.mp3",
          "options": [
            "诗（阴平 33）",
            "使（上声 41）",
            "是（阳去 21）",
            "食（入声 24）"
          ],
          "answer": 0,
          "explain": "音频为中平调“诗 shr1”。"
        },
        {
          "q": "听下面这段发音，选出对应的入声例字。",
          "listen": "audio/cs/lessons/shr6.mp3",
          "options": [
            "食（入声 24）",
            "诗（阴平 33）",
            "我（上声 41）",
            "花（阴平 33）"
          ],
          "answer": 0,
          "explain": "音频为入声“食 shr6”。"
        }
      ]
    },
    {
      "id": "x3",
      "title": "n/l 不分与无翘舌",
      "subtitle": "声母合并：边鼻音与平翘舌",
      "intro": "长沙话最著名的两个声母特征：一是 n、l 不分，通常读作边音或鼻化边音 l（如“拿 la2”“奶 lai3”）；二是市区新派长沙话没有翘舌音，zh、ch、sh 大多并入平舌 z、c、s。",
      "table": {
        "head": [
          "现象",
          "普通话",
          "长沙话",
          "例词"
        ],
        "rows": [
          [
            "n/l 合流",
            "n / l 区分",
            "合为 l（/l̃/）",
            "拿 la2 · 哪 la3 · 奶 lai3"
          ],
          [
            "平翘舌合并",
            "zh / ch / sh",
            "市区多读 z / c / s",
            "长沙 zhan2 sa1 · 站 zan4"
          ],
          [
            "舌面鼻音",
            "ni-",
            "ny-（/nʲ/）",
            "你 nyi3"
          ]
        ]
      },
      "examples": [
        [
          "拿",
          "la2",
          "n/l 合流，读作 la2"
        ],
        [
          "诗",
          "shr1",
          "新派多读近平舌 sr1"
        ]
      ],
      "drill": [
        {
          "q": "长沙话里，“拿”和“拉”的声母通常：",
          "options": [
            "不分，都读 l",
            "严格区分 n 和 l",
            "都读 ng",
            "都读 r"
          ],
          "answer": 0,
          "explain": "长沙话 n/l 合流，写作 l。"
        },
        {
          "q": "在市区新派长沙话中，普通话的 zh/ch/sh 通常：",
          "options": [
            "并入平舌 z/c/s",
            "变成 f/h",
            "变成浊音",
            "全部脱落"
          ],
          "answer": 0,
          "explain": "城区新派长沙话一般不区分平翘舌（老派及郊区部分保留）。"
        },
        {
          "q": "“请问，厕所在哪？”中的“哪”读作：",
          "options": [
            "la3",
            "na3",
            "nga3",
            "fa3"
          ],
          "answer": 0,
          "explain": "n/l 合流，“哪”读 la3。"
        },
        {
          "q": "“你”在长沙话拼音中写作 nyi3，因为：",
          "options": [
            "声母是舌面鼻音 /nʲ/",
            "声母是 l",
            "是入声字",
            "带鼻化韵"
          ],
          "answer": 0,
          "explain": "在 i 前保留舌面鼻音 ny，故“你”读 nyi3。"
        },
        {
          "q": "“奶奶”在长沙话中按 n/l 合流规律读作：",
          "options": [
            "lai3 lai3",
            "nai3 nai3",
            "mai3 mai3",
            "zai3 zai3"
          ],
          "answer": 0,
          "explain": "“奶”读 lai3。"
        },
        {
          "q": "听下面这段发音，选出对应例字。",
          "listen": "audio/cs/lessons/la2.mp3",
          "options": [
            "拿（la2）",
            "花（fa1）",
            "我（ngo3）",
            "恰（qia6）"
          ],
          "answer": 0,
          "explain": "音频为“拿 la2”。"
        },
        {
          "q": "听下面这段短句，选出其中的“哪”对应意思。",
          "listen": "audio/cs/phrases/p21.mp3",
          "options": [
            "请问，厕所在哪里？",
            "前面左转",
            "来一碗米粉",
            "我不晓得"
          ],
          "answer": 0,
          "explain": "短句是“请问，厕所在哪？”。"
        }
      ]
    },
    {
      "id": "x4",
      "title": "古浊声母与 f/h",
      "subtitle": "新湘语清化规律与“塑料普通话” f/h 来源",
      "intro": "长沙话属于新湘语：中古全浊塞音和塞擦音已经清化，并且无论平仄大多变成不送气清音（如“停 din2”“头 dou2”“茶 za2”），同时声调走阳调。另外，长沙话的 f 是双唇擦音 /ɸ/，许多普通话读 hu- 的字在长沙话里读 f-（如“花 fa1”“话 fa5”“回 fei2”），反过来“风”又可读 hong1。",
      "table": {
        "head": [
          "规律",
          "普通话",
          "长沙话",
          "例字"
        ],
        "rows": [
          [
            "古全浊清化（不送气）",
            "送气 t/p/ch",
            "不送气 d/b/z（配阳调）",
            "停 din2 · 头 dou2 · 朋 bong2"
          ],
          [
            "hu- 读 f-",
            "hua / hui",
            "fa / fei（双唇 /ɸ/）",
            "花 fa1 · 话 fa5 · 会 fei5 · 回 fei2"
          ],
          [
            "部分 f- 读 h-",
            "feng",
            "hong",
            "风 hong1"
          ]
        ]
      },
      "examples": [
        [
          "花",
          "fa1",
          "普通话 huā → 长沙 fa1"
        ],
        [
          "停",
          "din2",
          "古全浊平声清化不送气，读 din2"
        ]
      ],
      "drill": [
        {
          "q": "“花”在长沙话中的读音是：",
          "options": [
            "fa1",
            "hua1",
            "ha1",
            "ba1"
          ],
          "answer": 0,
          "explain": "长沙话许多普通话 hu- 字读双唇擦音 f-，如“花 fa1”“话 fa5”。"
        },
        {
          "q": "“前面停一下”中的“停”为什么读 din2 而不是 tin2？",
          "options": [
            "新湘语古全浊声母清化为不送气清音",
            "因为是轻声",
            "因为是入声",
            "因为 n/l 合流"
          ],
          "answer": 0,
          "explain": "新湘语古全浊塞音不论平仄大多变不送气清音，如“停 din2”“头 dou2”。"
        },
        {
          "q": "“你会讲长沙话不？”中的“会”和“话”声母都是：",
          "options": [
            "f（fei5、fa5）",
            "h（hei5、ha5）",
            "w（wei5、wa5）",
            "k（kei5、ka5）"
          ],
          "answer": 0,
          "explain": "“会 fei5”“话 fa5”均读 f-。"
        },
        {
          "q": "老湘语与新湘语（如长沙话）的主要区别是：",
          "options": [
            "新湘语已失去古全浊塞音/塞擦音",
            "新湘语没有声调",
            "新湘语保留 -p/-t/-k 韵尾",
            "新湘语区分平翘舌"
          ],
          "answer": 0,
          "explain": "老湘语保留古全浊音，新湘语（长沙）已清化为不送气清音。"
        },
        {
          "q": "“回屋里”中的“回”在长沙话中读作：",
          "options": [
            "fei2",
            "hui2",
            "lei2",
            "dei2"
          ],
          "answer": 0,
          "explain": "“回”读 fei2。"
        },
        {
          "q": "听下面这段发音，选出对应例字。",
          "listen": "audio/cs/lessons/fa1.mp3",
          "options": [
            "花（fa1）",
            "停（din2）",
            "拿（la2）",
            "冇（mau5）"
          ],
          "answer": 0,
          "explain": "音频为“花 fa1”。"
        },
        {
          "q": "听下面这段发音，选出对应例字。",
          "listen": "audio/cs/lessons/din2.mp3",
          "options": [
            "停（din2）",
            "花（fa1）",
            "我（ngo3）",
            "食（shr6）"
          ],
          "answer": 0,
          "explain": "音频为“停 din2”。"
        }
      ]
    },
    {
      "id": "x5",
      "title": "特色韵母与鼻化音",
      "subtitle": "鼻化元音、前后鼻音合并与常用虚词",
      "intro": "长沙话有鲜明的鼻化韵（onn、enn、ienn、yenn），比如“碗 onn3”“天 tienn1”“钱 zienn2”“见 jienn4”。新派长沙话也常把后鼻音 -ng（如 ong/iong）并入前鼻音 en/in。日常句尾常用“咯 go6”“哒 da”“冇 mau5”。",
      "table": {
        "head": [
          "韵母/词",
          "特点",
          "例词"
        ],
        "rows": [
          [
            "onn / ienn / yenn",
            "元音直接鼻化，舌尖不抵上齿龈",
            "碗 onn3 · 明天 min2 tienn1 · 左转 zo3 jyenn3"
          ],
          [
            "en / in 合并",
            "新派 eng/ing/ong 多并入前鼻音",
            "明 min2 · 听 tin1 · 冷 len3"
          ],
          [
            "高频功能词",
            "长沙味最浓的语气与否定词",
            "冇 mau5 · 莫 mo6 · 哒 da · 咯 go6"
          ]
        ]
      },
      "examples": [
        [
          "恰",
          "qia6",
          "“恰饭”的“恰”，入声 24"
        ],
        [
          "冇",
          "mau5",
          "否定词“没有”"
        ],
        [
          "我",
          "ngo3",
          "舌根鼻音声母"
        ]
      ],
      "drill": [
        {
          "q": "“来一碗粉”中的“碗”读作：",
          "options": [
            "onn3（鼻化韵）",
            "wan3",
            "ang3",
            "en3"
          ],
          "answer": 0,
          "explain": "“碗”读圆唇鼻化元音 onn3（/õ/）。"
        },
        {
          "q": "“外面落雨哒”句尾的“哒 da”相当于普通话的：",
          "options": [
            "了",
            "吗",
            "的",
            "呢"
          ],
          "answer": 0,
          "explain": "“哒 da”相当于普通话表变化或完成的“了”。"
        },
        {
          "q": "“莫客气”中的“莫 mo6”意思是：",
          "options": [
            "不要 / 别",
            "没有",
            "很",
            "为什么"
          ],
          "answer": 0,
          "explain": "“莫 mo6”表示“不要、别”。"
        },
        {
          "q": "新派长沙话中，“听”“明”等字的韵尾倾向于：",
          "options": [
            "并入前鼻音 -n（tin1、min2）",
            "变成入声",
            "变成 -m",
            "全部脱落"
          ],
          "answer": 0,
          "explain": "新派长沙话前、后鼻音 en/eng、in/ing 多合并。"
        },
        {
          "q": "“明天见”里带有鼻化韵 ienn 的字是：",
          "options": [
            "天、见",
            "明",
            "全部没有",
            "只有明和天"
          ],
          "answer": 0,
          "explain": "“天 tienn1”“见 jienn4”都带鼻化韵 ienn。"
        },
        {
          "q": "听下面这段发音，选出对应例字。",
          "listen": "audio/cs/lessons/qia6.mp3",
          "options": [
            "恰（吃）",
            "冇（没有）",
            "花（花朵）",
            "拿（拿取）"
          ],
          "answer": 0,
          "explain": "音频为“恰 qia6”。"
        },
        {
          "q": "听下面这段短句，选出普通话意思。",
          "listen": "audio/cs/phrases/p29.mp3",
          "options": [
            "外面下雨了",
            "明天见",
            "多少钱？",
            "我听不懂"
          ],
          "answer": 0,
          "explain": "短句是“外面落雨哒”。"
        }
      ]
    },
    {
      "id": "x6",
      "title": "发音小测",
      "subtitle": "综合检验长沙话声调与声韵特征",
      "intro": "把前面五课的声调、n/l 合流、f/h、古浊声母清化与鼻化韵放在一起测一测。",
      "examples": [
        [
          "诗",
          "shr1",
          "阴平 33"
        ],
        [
          "食",
          "shr6",
          "入声 24"
        ]
      ],
      "drill": [
        {
          "q": "“恰饭了冇？”的意思是：",
          "options": [
            "吃饭了吗？",
            "买菜了吗？",
            "睡觉了吗？",
            "出门了吗？"
          ],
          "answer": 0,
          "explain": "“恰饭”= 吃饭，“冇”= 没有。"
        },
        {
          "q": "长沙话六个声调中，高降调 41 是：",
          "options": [
            "上声（3 调）",
            "阴平（1 调）",
            "阴去（4 调）",
            "入声（6 调）"
          ],
          "answer": 0,
          "explain": "上声（3 调）为高降调 41。"
        },
        {
          "q": "“何解 o2 gai3”的意思是：",
          "options": [
            "为什么？",
            "在哪里？",
            "多少钱？",
            "叫什么？"
          ],
          "answer": 0,
          "explain": "“何解”是长沙话的“为什么”。"
        },
        {
          "q": "“搞么子？”的意思是：",
          "options": [
            "干什么？",
            "吃什么？",
            "去哪里？",
            "几点了？"
          ],
          "answer": 0,
          "explain": "“搞”= 做/干，“么子”= 什么。"
        },
        {
          "q": "“花 fa1”“话 fa5”“回 fei2”共同体现了长沙话的：",
          "options": [
            "普通话 hu- 多读 f-",
            "入声带喉塞",
            "n/l 合流",
            "平翘舌区分"
          ],
          "answer": 0,
          "explain": "长沙话双唇擦音 f 常对应普通话 hu-。"
        },
        {
          "q": "“霸得蛮”常用来形容：",
          "options": [
            "吃得苦、韧劲足、很厉害",
            "太贵了",
            "迷路了",
            "下雨了"
          ],
          "answer": 0,
          "explain": "“霸得蛮”是长沙极具代表性的夸赞词。"
        },
        {
          "q": "听下面这段短句，选出普通话意思。",
          "listen": "audio/cs/phrases/p02.mp3",
          "options": [
            "吃饭了吗？",
            "不客气",
            "前面左转",
            "这个太贵了"
          ],
          "answer": 0,
          "explain": "短句是“恰饭了冇？”。"
        },
        {
          "q": "听下面这段短句，选出普通话意思。",
          "listen": "audio/cs/phrases/p13.mp3",
          "options": [
            "我不知道",
            "你好",
            "慢走",
            "结账，谢谢"
          ],
          "answer": 0,
          "explain": "短句是“我不晓得”。"
        }
      ]
    }
  ],
  "lesson_audio": {
    "诗": "audio/cs/lessons/shr1.mp3",
    "时": "audio/cs/lessons/shr2.mp3",
    "使": "audio/cs/lessons/shr3.mp3",
    "世": "audio/cs/lessons/shr4.mp3",
    "是": "audio/cs/lessons/shr5.mp3",
    "食": "audio/cs/lessons/shr6.mp3",
    "花": "audio/cs/lessons/fa1.mp3",
    "拿": "audio/cs/lessons/la2.mp3",
    "停": "audio/cs/lessons/din2.mp3",
    "我": "audio/cs/lessons/ngo3.mp3",
    "恰": "audio/cs/lessons/qia6.mp3",
    "冇": "audio/cs/lessons/mau5.mp3"
  },
  "phrases": [
    {
      "id": "p01",
      "theme_id": "cs_t1",
      "theme": "问候与道别",
      "characters": "你好",
      "romanization": "nyi3 hau3",
      "syllables": [
        {
          "character": "你",
          "romanization": "nyi3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        },
        {
          "character": "好",
          "romanization": "hau3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        }
      ],
      "sandhi_pitch": null,
      "meaning": "你好",
      "usage_note": "长沙话“你”读 nyi3（带舌面鼻音 ny），两个上声都是高降调 41。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p01.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p02",
      "theme_id": "cs_t1",
      "theme": "问候与道别",
      "characters": "恰饭了冇？",
      "romanization": "qia6 fan5 liau3 mau5",
      "syllables": [
        {
          "character": "恰",
          "romanization": "qia6",
          "tone": 6,
          "tone_name": "入声",
          "pitch": 24
        },
        {
          "character": "饭",
          "romanization": "fan5",
          "tone": 5,
          "tone_name": "阳去",
          "pitch": 21
        },
        {
          "character": "了",
          "romanization": "liau3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        },
        {
          "character": "冇",
          "romanization": "mau5",
          "tone": 5,
          "tone_name": "阳去",
          "pitch": 21
        }
      ],
      "sandhi_pitch": null,
      "meaning": "吃饭了吗？",
      "usage_note": "长沙最地道的日常问候。“恰”是入声 qia6（24 调），“冇 mau5”意为“没有”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p02.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p03",
      "theme_id": "cs_t1",
      "theme": "问候与道别",
      "characters": "蛮好咯",
      "romanization": "man2 hau3 go6",
      "syllables": [
        {
          "character": "蛮",
          "romanization": "man2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 13
        },
        {
          "character": "好",
          "romanization": "hau3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        },
        {
          "character": "咯",
          "romanization": "go6",
          "tone": 6,
          "tone_name": "入声",
          "pitch": 24
        }
      ],
      "sandhi_pitch": null,
      "meaning": "挺好的",
      "usage_note": "“蛮 man2”表示“很、挺”，“咯 go6”是长沙话高频句末语气词。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p03.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p04",
      "theme_id": "cs_t1",
      "theme": "问候与道别",
      "characters": "慢走",
      "romanization": "man5 zou3",
      "syllables": [
        {
          "character": "慢",
          "romanization": "man5",
          "tone": 5,
          "tone_name": "阳去",
          "pitch": 21
        },
        {
          "character": "走",
          "romanization": "zou3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        }
      ],
      "sandhi_pitch": null,
      "meaning": "慢走 / 再见",
      "usage_note": "送客道别常用，“慢”读阳去 man5（21 调）。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p04.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p05",
      "theme_id": "cs_t1",
      "theme": "问候与道别",
      "characters": "明天见",
      "romanization": "min2 tienn1 jienn4",
      "syllables": [
        {
          "character": "明",
          "romanization": "min2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 13
        },
        {
          "character": "天",
          "romanization": "tienn1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 33
        },
        {
          "character": "见",
          "romanization": "jienn4",
          "tone": 4,
          "tone_name": "阴去",
          "pitch": 45
        }
      ],
      "sandhi_pitch": null,
      "meaning": "明天见",
      "usage_note": "“天 tienn1”“见 jienn4”都带长沙特色鼻化韵 ienn（/iẽ/）。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p05.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p06",
      "theme_id": "cs_t2",
      "theme": "礼貌用语与回应",
      "characters": "多谢",
      "romanization": "do1 sie4",
      "syllables": [
        {
          "character": "多",
          "romanization": "do1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 33
        },
        {
          "character": "谢",
          "romanization": "sie4",
          "tone": 4,
          "tone_name": "阴去",
          "pitch": 45
        }
      ],
      "sandhi_pitch": null,
      "meaning": "谢谢",
      "usage_note": "长沙口语比“谢谢”更常说“多谢 do1 sie4”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p06.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p07",
      "theme_id": "cs_t2",
      "theme": "礼貌用语与回应",
      "characters": "莫客气",
      "romanization": "mo6 ke6 qi4",
      "syllables": [
        {
          "character": "莫",
          "romanization": "mo6",
          "tone": 6,
          "tone_name": "入声",
          "pitch": 24
        },
        {
          "character": "客",
          "romanization": "ke6",
          "tone": 6,
          "tone_name": "入声",
          "pitch": 24
        },
        {
          "character": "气",
          "romanization": "qi4",
          "tone": 4,
          "tone_name": "阴去",
          "pitch": 45
        }
      ],
      "sandhi_pitch": null,
      "meaning": "不客气",
      "usage_note": "“莫 mo6”意为“不要、别”，入声 24 调。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p07.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p08",
      "theme_id": "cs_t2",
      "theme": "礼貌用语与回应",
      "characters": "对不起",
      "romanization": "dei4 bu6 qi3",
      "syllables": [
        {
          "character": "对",
          "romanization": "dei4",
          "tone": 4,
          "tone_name": "阴去",
          "pitch": 45
        },
        {
          "character": "不",
          "romanization": "bu6",
          "tone": 6,
          "tone_name": "入声",
          "pitch": 24
        },
        {
          "character": "起",
          "romanization": "qi3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        }
      ],
      "sandhi_pitch": null,
      "meaning": "对不起",
      "usage_note": "“对”读 dei4，“不”为入声 bu6。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p08.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p09",
      "theme_id": "cs_t2",
      "theme": "礼貌用语与回应",
      "characters": "冇关系",
      "romanization": "mau5 guan1 xi5",
      "syllables": [
        {
          "character": "冇",
          "romanization": "mau5",
          "tone": 5,
          "tone_name": "阳去",
          "pitch": 21
        },
        {
          "character": "关",
          "romanization": "guan1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 33
        },
        {
          "character": "系",
          "romanization": "xi5",
          "tone": 5,
          "tone_name": "阳去",
          "pitch": 21
        }
      ],
      "sandhi_pitch": null,
      "meaning": "没关系",
      "usage_note": "用“冇 mau5”替代普通话的“没”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p09.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p10",
      "theme_id": "cs_t2",
      "theme": "礼貌用语与回应",
      "characters": "要得",
      "romanization": "iau4 de6",
      "syllables": [
        {
          "character": "要",
          "romanization": "iau4",
          "tone": 4,
          "tone_name": "阴去",
          "pitch": 45
        },
        {
          "character": "得",
          "romanization": "de6",
          "tone": 6,
          "tone_name": "入声",
          "pitch": 24
        }
      ],
      "sandhi_pitch": null,
      "meaning": "好的 / 行 / 可以",
      "usage_note": "长沙最高频的答应词，表示同意或称赞“不错”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p10.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p11",
      "theme_id": "cs_t3",
      "theme": "自我介绍与交流",
      "characters": "你叫么子名字？",
      "romanization": "nyi3 jiau4 mo3 zr min2 zr5",
      "syllables": [
        {
          "character": "你",
          "romanization": "nyi3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        },
        {
          "character": "叫",
          "romanization": "jiau4",
          "tone": 4,
          "tone_name": "阴去",
          "pitch": 45
        },
        {
          "character": "么",
          "romanization": "mo3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        },
        {
          "character": "子",
          "romanization": "zr",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": null
        },
        {
          "character": "名",
          "romanization": "min2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 13
        },
        {
          "character": "字",
          "romanization": "zr5",
          "tone": 5,
          "tone_name": "阳去",
          "pitch": 21
        }
      ],
      "sandhi_pitch": null,
      "meaning": "你叫什么名字？",
      "usage_note": "“么子 mo3 zr”是长沙话的“什么”，后字“子”读轻声 zr。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p11.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p12",
      "theme_id": "cs_t3",
      "theme": "自我介绍与交流",
      "characters": "我叫……",
      "romanization": "ngo3 jiau4",
      "syllables": [
        {
          "character": "我",
          "romanization": "ngo3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        },
        {
          "character": "叫",
          "romanization": "jiau4",
          "tone": 4,
          "tone_name": "阴去",
          "pitch": 45
        }
      ],
      "sandhi_pitch": null,
      "meaning": "我叫……",
      "usage_note": "“我”保留舌根鼻音声母 ng，读 ngo3。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p12.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p13",
      "theme_id": "cs_t3",
      "theme": "自我介绍与交流",
      "characters": "我不晓得",
      "romanization": "ngo3 bu6 xiau3 de",
      "syllables": [
        {
          "character": "我",
          "romanization": "ngo3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        },
        {
          "character": "不",
          "romanization": "bu6",
          "tone": 6,
          "tone_name": "入声",
          "pitch": 24
        },
        {
          "character": "晓",
          "romanization": "xiau3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        },
        {
          "character": "得",
          "romanization": "de",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": null
        }
      ],
      "sandhi_pitch": null,
      "meaning": "我不知道",
      "usage_note": "“晓得 xiau3 de”即“知道”，后字“得”读轻声。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p13.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p14",
      "theme_id": "cs_t3",
      "theme": "自我介绍与交流",
      "characters": "我听不懂",
      "romanization": "ngo3 tin1 bu6 dong3",
      "syllables": [
        {
          "character": "我",
          "romanization": "ngo3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        },
        {
          "character": "听",
          "romanization": "tin1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 33
        },
        {
          "character": "不",
          "romanization": "bu6",
          "tone": 6,
          "tone_name": "入声",
          "pitch": 24
        },
        {
          "character": "懂",
          "romanization": "dong3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        }
      ],
      "sandhi_pitch": null,
      "meaning": "我听不懂",
      "usage_note": "“听 tin1”前鼻音，与新派长沙话前后鼻音合并趋势一致。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p14.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p15",
      "theme_id": "cs_t3",
      "theme": "自我介绍与交流",
      "characters": "你会讲长沙话不？",
      "romanization": "nyi3 fei5 gan3 zhan2 sa1 fa5 bu6",
      "syllables": [
        {
          "character": "你",
          "romanization": "nyi3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        },
        {
          "character": "会",
          "romanization": "fei5",
          "tone": 5,
          "tone_name": "阳去",
          "pitch": 21
        },
        {
          "character": "讲",
          "romanization": "gan3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        },
        {
          "character": "长",
          "romanization": "zhan2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 13
        },
        {
          "character": "沙",
          "romanization": "sa1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 33
        },
        {
          "character": "话",
          "romanization": "fa5",
          "tone": 5,
          "tone_name": "阳去",
          "pitch": 21
        },
        {
          "character": "不",
          "romanization": "bu6",
          "tone": 6,
          "tone_name": "入声",
          "pitch": 24
        }
      ],
      "sandhi_pitch": null,
      "meaning": "你会说长沙话吗？",
      "usage_note": "“会 fei5”“话 fa5”体现 f/h 读音特点；句末用“不”提问。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p15.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p16",
      "theme_id": "cs_t4",
      "theme": "买东西与吃饭",
      "characters": "几多钱？",
      "romanization": "ji3 do1 zienn2",
      "syllables": [
        {
          "character": "几",
          "romanization": "ji3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        },
        {
          "character": "多",
          "romanization": "do1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 33
        },
        {
          "character": "钱",
          "romanization": "zienn2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 13
        }
      ],
      "sandhi_pitch": null,
      "meaning": "多少钱？",
      "usage_note": "“几多 ji3 do1”即“多少”，“钱 zienn2”带鼻化韵 ienn。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p16.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p17",
      "theme_id": "cs_t4",
      "theme": "买东西与吃饭",
      "characters": "咯个太贵哒",
      "romanization": "go6 go4 tai4 guei4 da",
      "syllables": [
        {
          "character": "咯",
          "romanization": "go6",
          "tone": 6,
          "tone_name": "入声",
          "pitch": 24
        },
        {
          "character": "个",
          "romanization": "go4",
          "tone": 4,
          "tone_name": "阴去",
          "pitch": 45
        },
        {
          "character": "太",
          "romanization": "tai4",
          "tone": 4,
          "tone_name": "阴去",
          "pitch": 45
        },
        {
          "character": "贵",
          "romanization": "guei4",
          "tone": 4,
          "tone_name": "阴去",
          "pitch": 45
        },
        {
          "character": "哒",
          "romanization": "da",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": null
        }
      ],
      "sandhi_pitch": null,
      "meaning": "这个太贵了",
      "usage_note": "“咯个 go6 go4”即“这个”，“哒 da”相当于普通话句末的“了”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p17.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p18",
      "theme_id": "cs_t4",
      "theme": "买东西与吃饭",
      "characters": "便宜点要得不？",
      "romanization": "bienn2 i die3 iau4 de6 bu6",
      "syllables": [
        {
          "character": "便",
          "romanization": "bienn2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 13
        },
        {
          "character": "宜",
          "romanization": "i",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": null
        },
        {
          "character": "点",
          "romanization": "die3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        },
        {
          "character": "要",
          "romanization": "iau4",
          "tone": 4,
          "tone_name": "阴去",
          "pitch": 45
        },
        {
          "character": "得",
          "romanization": "de6",
          "tone": 6,
          "tone_name": "入声",
          "pitch": 24
        },
        {
          "character": "不",
          "romanization": "bu6",
          "tone": 6,
          "tone_name": "入声",
          "pitch": 24
        }
      ],
      "sandhi_pitch": null,
      "meaning": "便宜一点行吗？",
      "usage_note": "“便宜 bienn2 i”后字读轻声，“要得不”即“行不行”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p18.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p19",
      "theme_id": "cs_t4",
      "theme": "买东西与吃饭",
      "characters": "来一碗粉",
      "romanization": "lai2 i6 onn3 fen3",
      "syllables": [
        {
          "character": "来",
          "romanization": "lai2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 13
        },
        {
          "character": "一",
          "romanization": "i6",
          "tone": 6,
          "tone_name": "入声",
          "pitch": 24
        },
        {
          "character": "碗",
          "romanization": "onn3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        },
        {
          "character": "粉",
          "romanization": "fen3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        }
      ],
      "sandhi_pitch": null,
      "meaning": "来一碗米粉",
      "usage_note": "长沙早餐必说，“碗 onn3”为圆唇鼻化韵 /õ/。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p19.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p20",
      "theme_id": "cs_t4",
      "theme": "买东西与吃饭",
      "characters": "结账，多谢",
      "romanization": "jie6 zhan4 do1 sie4",
      "syllables": [
        {
          "character": "结",
          "romanization": "jie6",
          "tone": 6,
          "tone_name": "入声",
          "pitch": 24
        },
        {
          "character": "账",
          "romanization": "zhan4",
          "tone": 4,
          "tone_name": "阴去",
          "pitch": 45
        },
        {
          "character": "多",
          "romanization": "do1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 33
        },
        {
          "character": "谢",
          "romanization": "sie4",
          "tone": 4,
          "tone_name": "阴去",
          "pitch": 45
        }
      ],
      "sandhi_pitch": null,
      "meaning": "结账，谢谢",
      "usage_note": "“结 jie6”为入声 24 调，无喉塞尾。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p20.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p21",
      "theme_id": "cs_t5",
      "theme": "问路与出行",
      "characters": "请问，厕所在哪？",
      "romanization": "cin3 un5 cr4 so3 dou5 la3",
      "syllables": [
        {
          "character": "请",
          "romanization": "cin3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        },
        {
          "character": "问",
          "romanization": "un5",
          "tone": 5,
          "tone_name": "阳去",
          "pitch": 21
        },
        {
          "character": "厕",
          "romanization": "cr4",
          "tone": 4,
          "tone_name": "阴去",
          "pitch": 45
        },
        {
          "character": "所",
          "romanization": "so3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        },
        {
          "character": "在",
          "romanization": "dou5",
          "tone": 5,
          "tone_name": "阳去",
          "pitch": 21
        },
        {
          "character": "哪",
          "romanization": "la3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        }
      ],
      "sandhi_pitch": null,
      "meaning": "请问，厕所在哪里？",
      "usage_note": "“在”口语常读 dou5，“哪”读 la3（n/l 不分）。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p21.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p22",
      "theme_id": "cs_t5",
      "theme": "问路与出行",
      "characters": "一直走",
      "romanization": "i6 zhr6 zou3",
      "syllables": [
        {
          "character": "一",
          "romanization": "i6",
          "tone": 6,
          "tone_name": "入声",
          "pitch": 24
        },
        {
          "character": "直",
          "romanization": "zhr6",
          "tone": 6,
          "tone_name": "入声",
          "pitch": 24
        },
        {
          "character": "走",
          "romanization": "zou3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        }
      ],
      "sandhi_pitch": null,
      "meaning": "一直走",
      "usage_note": "“一 i6”“直 zhr6”均为入声 24 调。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p22.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p23",
      "theme_id": "cs_t5",
      "theme": "问路与出行",
      "characters": "前面左转",
      "romanization": "zienn2 mienn5 zo3 jyenn3",
      "syllables": [
        {
          "character": "前",
          "romanization": "zienn2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 13
        },
        {
          "character": "面",
          "romanization": "mienn5",
          "tone": 5,
          "tone_name": "阳去",
          "pitch": 21
        },
        {
          "character": "左",
          "romanization": "zo3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        },
        {
          "character": "转",
          "romanization": "jyenn3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        }
      ],
      "sandhi_pitch": null,
      "meaning": "前面左转",
      "usage_note": "“前 zienn2”“面 mienn5”“转 jyenn3”均含鼻化韵。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p23.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p24",
      "theme_id": "cs_t5",
      "theme": "问路与出行",
      "characters": "师傅，去火车站",
      "romanization": "sr1 fu4 ke4 ho3 che1 zan4",
      "syllables": [
        {
          "character": "师",
          "romanization": "sr1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 33
        },
        {
          "character": "傅",
          "romanization": "fu4",
          "tone": 4,
          "tone_name": "阴去",
          "pitch": 45
        },
        {
          "character": "去",
          "romanization": "ke4",
          "tone": 4,
          "tone_name": "阴去",
          "pitch": 45
        },
        {
          "character": "火",
          "romanization": "ho3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        },
        {
          "character": "车",
          "romanization": "che1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 33
        },
        {
          "character": "站",
          "romanization": "zan4",
          "tone": 4,
          "tone_name": "阴去",
          "pitch": 45
        }
      ],
      "sandhi_pitch": null,
      "meaning": "师傅，去火车站",
      "usage_note": "“去”长沙白读 ke4，“火”读 ho3。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p24.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p25",
      "theme_id": "cs_t5",
      "theme": "问路与出行",
      "characters": "前面停一下",
      "romanization": "zienn2 mienn5 din2 i6 ha5",
      "syllables": [
        {
          "character": "前",
          "romanization": "zienn2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 13
        },
        {
          "character": "面",
          "romanization": "mienn5",
          "tone": 5,
          "tone_name": "阳去",
          "pitch": 21
        },
        {
          "character": "停",
          "romanization": "din2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 13
        },
        {
          "character": "一",
          "romanization": "i6",
          "tone": 6,
          "tone_name": "入声",
          "pitch": 24
        },
        {
          "character": "下",
          "romanization": "ha5",
          "tone": 5,
          "tone_name": "阳去",
          "pitch": 21
        }
      ],
      "sandhi_pitch": null,
      "meaning": "前面停一下",
      "usage_note": "“停 din2”体现新湘语古全浊声母清化为不送气清音的特点。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p25.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p26",
      "theme_id": "cs_t6",
      "theme": "日常生活与地道表达",
      "characters": "搞么子？",
      "romanization": "gau3 mo3 zr",
      "syllables": [
        {
          "character": "搞",
          "romanization": "gau3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        },
        {
          "character": "么",
          "romanization": "mo3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        },
        {
          "character": "子",
          "romanization": "zr",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": null
        }
      ],
      "sandhi_pitch": null,
      "meaning": "干什么？/ 做什么？",
      "usage_note": "长沙极高频口语，“搞”可泛指做各种事情。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p26.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p27",
      "theme_id": "cs_t6",
      "theme": "日常生活与地道表达",
      "characters": "何解？",
      "romanization": "o2 gai3",
      "syllables": [
        {
          "character": "何",
          "romanization": "o2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 13
        },
        {
          "character": "解",
          "romanization": "gai3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        }
      ],
      "sandhi_pitch": null,
      "meaning": "为什么？",
      "usage_note": "长沙特色疑问词，“何”读零声母 o2，“解”读 gai3。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p27.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p28",
      "theme_id": "cs_t6",
      "theme": "日常生活与地道表达",
      "characters": "好咯，你坐一下",
      "romanization": "hau3 go6 nyi3 zo5 i6 ha5",
      "syllables": [
        {
          "character": "好",
          "romanization": "hau3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        },
        {
          "character": "咯",
          "romanization": "go6",
          "tone": 6,
          "tone_name": "入声",
          "pitch": 24
        },
        {
          "character": "你",
          "romanization": "nyi3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        },
        {
          "character": "坐",
          "romanization": "zo5",
          "tone": 5,
          "tone_name": "阳去",
          "pitch": 21
        },
        {
          "character": "一",
          "romanization": "i6",
          "tone": 6,
          "tone_name": "入声",
          "pitch": 24
        },
        {
          "character": "下",
          "romanization": "ha5",
          "tone": 5,
          "tone_name": "阳去",
          "pitch": 21
        }
      ],
      "sandhi_pitch": null,
      "meaning": "好的，你坐一会儿",
      "usage_note": "“好咯 hau3 go6”表示爽快答应，“一下”口语读 i6 ha5。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p28.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p29",
      "theme_id": "cs_t6",
      "theme": "日常生活与地道表达",
      "characters": "外面落雨哒",
      "romanization": "uai5 mienn5 lo6 y3 da",
      "syllables": [
        {
          "character": "外",
          "romanization": "uai5",
          "tone": 5,
          "tone_name": "阳去",
          "pitch": 21
        },
        {
          "character": "面",
          "romanization": "mienn5",
          "tone": 5,
          "tone_name": "阳去",
          "pitch": 21
        },
        {
          "character": "落",
          "romanization": "lo6",
          "tone": 6,
          "tone_name": "入声",
          "pitch": 24
        },
        {
          "character": "雨",
          "romanization": "y3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 41
        },
        {
          "character": "哒",
          "romanization": "da",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": null
        }
      ],
      "sandhi_pitch": null,
      "meaning": "外面下雨了",
      "usage_note": "“落雨 lo6 y3”即“下雨”，“哒 da”表状态变化。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p29.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p30",
      "theme_id": "cs_t6",
      "theme": "日常生活与地道表达",
      "characters": "霸得蛮！",
      "romanization": "ba4 de6 man2",
      "syllables": [
        {
          "character": "霸",
          "romanization": "ba4",
          "tone": 4,
          "tone_name": "阴去",
          "pitch": 45
        },
        {
          "character": "得",
          "romanization": "de6",
          "tone": 6,
          "tone_name": "入声",
          "pitch": 24
        },
        {
          "character": "蛮",
          "romanization": "man2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 13
        }
      ],
      "sandhi_pitch": null,
      "meaning": "吃得苦、耐得烦、很厉害！",
      "usage_note": "长沙最具代表性的地道表达，形容韧劲足、能坚持。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cs/phrases/p30.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Xiang (|x=) 词条与《长沙方言词典》体系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Xiang",
        "Wikipedia:Changsha dialect"
      ],
      "tone_type": "citation"
    }
  ],
  "audio_credit": "LLaDA3.0-Live Talker（Apache-2.0，实验性长沙话语音）",
  "dialogues": [
    {
      "id": "cs_d1",
      "title": "在粉店点粉",
      "subtitle": "点粉、辣度、等候",
      "lines": [
        {
          "speaker": "顾客",
          "text": "老板，来一碗粉。",
          "rom": "lau3 ban3, lai2 i6 onn3 fen3",
          "meaning": "老板，来一碗米粉。",
          "audio": "audio/cs/dialogues/d1_1.mp3"
        },
        {
          "speaker": "老板",
          "text": "你要辣不？",
          "rom": "nyi3 iau4 la6 bu6?",
          "meaning": "你要辣吗？",
          "audio": "audio/cs/dialogues/d1_2.mp3"
        },
        {
          "speaker": "顾客",
          "text": "莫放太辣，多谢。",
          "rom": "mo6 fan4 tai4 la6, do1 sie4",
          "meaning": "别放太辣，谢谢。",
          "audio": "audio/cs/dialogues/d1_3.mp3"
        },
        {
          "speaker": "老板",
          "text": "要得，你先坐一下。",
          "rom": "iau4 de6, nyi3 sienn1 zo5 i6 ha5",
          "meaning": "好的，你先坐一会儿。",
          "audio": "audio/cs/dialogues/d1_4.mp3"
        }
      ]
    },
    {
      "id": "cs_d2",
      "title": "买东西讲价",
      "subtitle": "问价、还价、成交",
      "lines": [
        {
          "speaker": "顾客",
          "text": "咯个几多钱？",
          "rom": "go6 go4 ji3 do1 zienn2?",
          "meaning": "这个多少钱？",
          "audio": "audio/cs/dialogues/d2_1.mp3"
        },
        {
          "speaker": "老板",
          "text": "五十块。",
          "rom": "u3 shr6 kuai3",
          "meaning": "五十块。",
          "audio": "audio/cs/dialogues/d2_2.mp3"
        },
        {
          "speaker": "顾客",
          "text": "太贵哒，便宜点要得不？",
          "rom": "tai4 guei4 da, bienn2 i die3 iau4 de6 bu6?",
          "meaning": "太贵了，便宜一点行吗？",
          "audio": "audio/cs/dialogues/d2_3.mp3"
        },
        {
          "speaker": "老板",
          "text": "好咯，四十块。",
          "rom": "hau3 go6, sr4 shr6 kuai3",
          "meaning": "好的，四十块。",
          "audio": "audio/cs/dialogues/d2_4.mp3"
        }
      ]
    },
    {
      "id": "cs_d3",
      "title": "打车去火车站",
      "subtitle": "报地址、下车点、道别",
      "lines": [
        {
          "speaker": "乘客",
          "text": "师傅，去火车站。",
          "rom": "sr1 fu4, ke4 ho3 che1 zan4",
          "meaning": "师傅，去火车站。",
          "audio": "audio/cs/dialogues/d3_1.mp3"
        },
        {
          "speaker": "司机",
          "text": "要得，你在哪个门下车？",
          "rom": "iau4 de6, nyi3 dou5 la3 go4 men2 xia5 che1?",
          "meaning": "好的，你在哪个门下车？",
          "audio": "audio/cs/dialogues/d3_2.mp3"
        },
        {
          "speaker": "乘客",
          "text": "前面停一下，多谢！",
          "rom": "zienn2 mienn5 din2 i6 ha5, do1 sie4!",
          "meaning": "前面停一下，谢谢！",
          "audio": "audio/cs/dialogues/d3_3.mp3"
        },
        {
          "speaker": "司机",
          "text": "到了，慢走。",
          "rom": "dau4 liau3, man5 zou3",
          "meaning": "到了，慢走。",
          "audio": "audio/cs/dialogues/d3_4.mp3"
        }
      ]
    },
    {
      "id": "cs_d4",
      "title": "路上遇到朋友",
      "subtitle": "打招呼、问去向、道别",
      "lines": [
        {
          "speaker": "朋友",
          "text": "你好！恰饭了冇？",
          "rom": "nyi3 hau3! qia6 fan5 liau3 mau5?",
          "meaning": "你好！吃饭了吗？",
          "audio": "audio/cs/dialogues/d4_1.mp3"
        },
        {
          "speaker": "我",
          "text": "恰了，你搞么子去？",
          "rom": "qia6 liau3, nyi3 gau3 mo3 zr ke4?",
          "meaning": "吃了，你去干什么？",
          "audio": "audio/cs/dialogues/d4_2.mp3"
        },
        {
          "speaker": "朋友",
          "text": "回屋里，明天见！",
          "rom": "fei2 u6 li3, min2 tienn1 jienn4!",
          "meaning": "回家，明天见！",
          "audio": "audio/cs/dialogues/d4_3.mp3"
        }
      ]
    },
    {
      "id": "cs_d5",
      "title": "关心朋友",
      "subtitle": "聊天气、感冒、叮嘱",
      "lines": [
        {
          "speaker": "朋友",
          "text": "今天好冷，外面落雨哒。",
          "rom": "jin1 tienn1 hau3 len3, uai5 mienn5 lo6 y3 da",
          "meaning": "今天好冷，外面下雨了。",
          "audio": "audio/cs/dialogues/d5_1.mp3"
        },
        {
          "speaker": "我",
          "text": "我头痛，感冒哒。",
          "rom": "ngo3 dou2 tong4, gan3 mau4 da",
          "meaning": "我头痛，感冒了。",
          "audio": "audio/cs/dialogues/d5_2.mp3"
        },
        {
          "speaker": "朋友",
          "text": "多喝水，早点休息。",
          "rom": "do1 ho6 xyei3, zau3 die3 xiou1 si6",
          "meaning": "多喝水，早点休息。",
          "audio": "audio/cs/dialogues/d5_3.mp3"
        }
      ]
    }
  ]
};
if (typeof window !== "undefined") window.CS_DATA = CS_DATA;
if (typeof module !== "undefined") module.exports = CS_DATA;
