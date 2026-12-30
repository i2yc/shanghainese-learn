/* Dialect dataset */
const CD_DATA = {
  "version": 1,
  "dialect_id": "cd",
  "name": "成都话",
  "title": "方言入门",
  "variety": "成都话（西南官话成渝片）",
  "romanization_name": "四川话拼音",
  "welcome_greeting": "你好！开始学成都话",
  "welcome_sub": "专为会说普通话的学习者设计：声调对比、30 句地道成都日常用语，加上间隔复习。",
  "tone_tag": "标注：四川话拼音（本调）",
  "ask_prompt": "用成都话怎么说？",
  "tone_help_lesson": "c2",
  "pinyin_help_lesson": "c1",
  "themes": [
    {
      "id": "cd_t1",
      "name": "问候与道别",
      "subtitle": "打招呼、问近况、道别"
    },
    {
      "id": "cd_t2",
      "name": "礼貌用语与回应",
      "subtitle": "道谢、道歉、答应"
    },
    {
      "id": "cd_t3",
      "name": "自我介绍与交流",
      "subtitle": "姓名、听懂与询问"
    },
    {
      "id": "cd_t4",
      "name": "买东西与吃饭",
      "subtitle": "问价、结账、夸赞"
    },
    {
      "id": "cd_t5",
      "name": "问路与出行",
      "subtitle": "问路、方向、距离"
    },
    {
      "id": "cd_t6",
      "name": "日常生活",
      "subtitle": "时间、节奏、玩耍"
    },
    {
      "id": "cd_t7",
      "name": "吃饭点菜",
      "subtitle": "点单、口味、打包"
    },
    {
      "id": "cd_t8",
      "name": "买东西讲价",
      "subtitle": "讲价、试穿、付款"
    },
    {
      "id": "cd_t9",
      "name": "打车问路",
      "subtitle": "目的地、转弯、停车"
    },
    {
      "id": "cd_t10",
      "name": "家人朋友",
      "subtitle": "介绍、称呼、寒暄"
    },
    {
      "id": "cd_t11",
      "name": "天气与健康",
      "subtitle": "冷热下雨、看病休息"
    },
    {
      "id": "cd_t12",
      "name": "夸人与感叹",
      "subtitle": "夸赞、开心、致谢"
    }
  ],
  "lessons": [
    {
      "id": "c1",
      "title": "四川话拼音入门",
      "subtitle": "声母差异与数字声调",
      "intro": "本课程使用维基词典（Wiktionary）的四川话拼音，用 1–4 标出成都话的四个声调。声母和普通话大多接近，但有几个关键区别。",
      "table": {
        "head": [
          "写法",
          "读音说明",
          "例字"
        ],
        "rows": [
          [
            "ng",
            "舌根鼻音 /ŋ/（像英语 sing 结尾）",
            "我 ngo3、安 ngan1"
          ],
          [
            "ny",
            "舌面鼻音 /nʲ/（像普通话 ni 的声母）",
            "你 nyi3"
          ],
          [
            "n",
            "同时代表 n 和 l（自由变体，不区分）",
            "南 nan2、辣 na2、老 nao3"
          ],
          [
            "z c s r",
            "全是平舌音，没有 zh ch sh",
            "吃 ci2、说 so2、是 si4"
          ],
          [
            "w",
            "在 u 前常读轻唇浊擦音 /v/",
            "五 wu3"
          ],
          [
            "1 2 3 4",
            "分别代表阴平、阳平、上声、去声",
            "妈 ma1、麻 ma2、马 ma3、骂 ma4"
          ]
        ]
      },
      "examples": [
        [
          "我",
          "ngo3",
          "舌根鼻音 ng · 上声 53"
        ],
        [
          "你",
          "nyi3",
          "舌面鼻音 ny · 上声 53"
        ],
        [
          "要得",
          "yao4 de2",
          "去声 213 + 阳平 21"
        ]
      ],
      "tip": "成都话和普通话同属官话，但四个声调的调值和普通话大不相同。数字 1–4 表示调类，不要按普通话的调形去读。",
      "drill": [
        {
          "prompt": "“我 ngo3”开头的 ng 是什么音？",
          "show": "ngo3",
          "options": [
            "舌根鼻音 /ŋ/",
            "普通话的 w",
            "普通话的 l",
            "不发音"
          ],
          "answer": 0,
          "explain": "ng 是舌根鼻音 /ŋ/，如“我 ngo3”“安 ngan1”。"
        },
        {
          "prompt": "四川话拼音里，为什么“老 nao3”和“辣 na2”都写 n？",
          "show": "nao3 · na2",
          "options": [
            "成都话 n 和 l 不分，统一记作 n",
            "成都话没有 l 也没 n",
            "这是拼写错误",
            "只有古入声才写 n"
          ],
          "answer": 0,
          "explain": "成都话里 n 和 l 合并为同一声母，在 [n]/[l] 之间自由变化，四川话拼音统一写作 n。"
        },
        {
          "prompt": "“你 nyi3”开头的 ny 表示什么？",
          "show": "nyi3",
          "options": [
            "舌面鼻音 /nʲ/",
            "普通话的 r",
            "送气清音",
            "喉塞音"
          ],
          "answer": 0,
          "explain": "ny 是舌面鼻音 /nʲ/。"
        },
        {
          "prompt": "成都话有没有普通话的翘舌音 zh、ch、sh？",
          "show": "吃 ci2 · 说 so2",
          "options": [
            "没有，全部读平舌 z、c、s",
            "有，和普通话完全一样",
            "只有 sh 没有 zh、ch",
            "只在外来词里有"
          ],
          "answer": 0,
          "explain": "成都话没有卷舌声母 zh、ch、sh，统一归入平舌 z、c、s。"
        },
        {
          "prompt": "四川话拼音末尾的数字 1–4 表示什么？",
          "show": "ma1 ma2 ma3 ma4",
          "options": [
            "成都话的四个声调调类",
            "普通话的四个声调音高",
            "字数",
            "轻声"
          ],
          "answer": 0,
          "explain": "1 阴平 55、2 阳平 21、3 上声 53、4 去声 213。"
        },
        {
          "listen": "audio/cd/lessons/ngo3.mp3",
          "prompt": "听一听，听到的是哪个例字？",
          "options": [
            "我 ngo3",
            "你 nyi3",
            "要得 yao4 de2",
            "妈 ma1"
          ],
          "answer": 0,
          "explain": "听到的是“我 ngo3”。"
        },
        {
          "listen": "audio/cd/lessons/yaode.mp3",
          "prompt": "听一听，听到的是哪个词？",
          "options": [
            "我 ngo3",
            "你 nyi3",
            "要得 yao4 de2",
            "莫得 mo2 de1"
          ],
          "answer": 2,
          "explain": "听到的是“要得 yao4 de2”。"
        }
      ]
    },
    {
      "id": "c2",
      "title": "成都话四个声调",
      "subtitle": "和普通话调值错位对照",
      "intro": "成都话有四个声调（古入声已归入阳平）。和普通话相比，2、3、4 声的走向几乎“错位”，这是学成都话最关键的一步。",
      "tones": [
        {
          "name": "阴平",
          "num": 1,
          "pitch": 55,
          "shape": "高平（实际偏 45）",
          "example": "妈 ma1",
          "compare": "和普通话第一声（55）最接近"
        },
        {
          "name": "阳平",
          "num": 2,
          "pitch": 21,
          "shape": "低降",
          "example": "麻 ma2",
          "compare": "和普通话第二声（35 高升）正好相反"
        },
        {
          "name": "上声",
          "num": 3,
          "pitch": 53,
          "shape": "高降",
          "example": "马 ma3",
          "compare": "听起来像普通话第四声（51）"
        },
        {
          "name": "去声",
          "num": 4,
          "pitch": 213,
          "shape": "低降升（连读常为 13）",
          "example": "骂 ma4",
          "compare": "听起来像普通话第三声或第二声"
        }
      ],
      "mandarin": [
        [
          "第一声",
          "55",
          "妈 mā"
        ],
        [
          "第二声",
          "35",
          "麻 má"
        ],
        [
          "第三声",
          "214",
          "马 mǎ"
        ],
        [
          "第四声",
          "51",
          "骂 mà"
        ]
      ],
      "examples": [
        [
          "妈",
          "ma1",
          "阴平 55"
        ],
        [
          "麻",
          "ma2",
          "阳平 21 · 低降"
        ],
        [
          "马",
          "ma3",
          "上声 53 · 高降"
        ],
        [
          "骂",
          "ma4",
          "去声 213 · 低降升"
        ]
      ],
      "tip": "记住一个顺口溜：成都话 1 声高平，2 声往下掉（21），3 声像普通话 4 声（53），4 声像普通话 3 声/2 声（213/13）。",
      "drill": [
        {
          "prompt": "成都话的阳平（2 声，如“麻 ma2”）是什么调形？",
          "show": "麻 ma2",
          "options": [
            "低降调 21",
            "高升调 35",
            "高平调 55",
            "高降调 53"
          ],
          "answer": 0,
          "explain": "成都话阳平是低降调 21，和普通话第二声 35 相反。"
        },
        {
          "prompt": "成都话的上声（3 声，如“马 ma3”）听起来最像普通话的哪个声调？",
          "show": "马 ma3 (53)",
          "options": [
            "第四声（降调）",
            "第一声",
            "第二声",
            "轻声"
          ],
          "answer": 0,
          "explain": "成都话上声是高降调 53，听起来很像普通话的第四声。"
        },
        {
          "prompt": "成都话的去声（4 声，如“骂 ma4”）调值是多少？",
          "show": "骂 ma4",
          "options": [
            "213（连读常为 13）",
            "51",
            "55",
            "21"
          ],
          "answer": 0,
          "explain": "成都话去声是 213，流利说话时常简化为低升调 13。"
        },
        {
          "prompt": "成都话一共有几个声调？",
          "show": "？",
          "options": [
            "四个（古入声归入阳平）",
            "五个",
            "三个",
            "六个"
          ],
          "answer": 0,
          "explain": "成都话有四个声调：阴平、阳平、上声、去声，古入声已并入阳平。"
        },
        {
          "prompt": "“太贵了”里的“贵 gui4”为什么听起来像普通话第三声？",
          "show": "gui4",
          "options": [
            "因为成都话去声是低降升 213",
            "因为它是上声",
            "因为它是阴平",
            "因为读错了"
          ],
          "answer": 0,
          "explain": "去声 213 和普通话第三声 214 调形很像。"
        },
        {
          "listen": "audio/cd/lessons/ma2.mp3",
          "prompt": "听一听，听到的是哪个例字？",
          "options": [
            "妈 ma1",
            "麻 ma2",
            "马 ma3",
            "骂 ma4"
          ],
          "answer": 1,
          "explain": "听到的是“麻 ma2”（阳平 21，低降）。"
        },
        {
          "listen": "audio/cd/lessons/ma4.mp3",
          "prompt": "听一听，听到的是哪个例字？",
          "options": [
            "妈 ma1",
            "麻 ma2",
            "马 ma3",
            "骂 ma4"
          ],
          "answer": 3,
          "explain": "听到的是“骂 ma4”（去声 213，低降升）。"
        }
      ]
    },
    {
      "id": "c3",
      "title": "平翘舌与 n/l 不分",
      "subtitle": "没有 zh/ch/sh，n 与 l 合并",
      "intro": "成都话声母最容易听出来的两个特点：一是没有翘舌音 zh、ch、sh；二是 n 和 l 不分，统一读作同一声母。",
      "table": {
        "head": [
          "现象",
          "普通话",
          "成都话"
        ],
        "rows": [
          [
            "平翘舌合并",
            "四 sì ≠ 是 shì",
            "四 si4 = 是 si4"
          ],
          [
            "平翘舌合并",
            "吃 chī、说 shuō",
            "吃 ci2、说 so2"
          ],
          [
            "n / l 不分",
            "南 nán ≠ 兰 lán",
            "南 nan2 = 兰 nan2"
          ],
          [
            "n / l 不分",
            "辣 là、老 lǎo、来 lái",
            "辣 na2、老 nao3、来 nai2"
          ]
        ]
      },
      "examples": [
        [
          "四",
          "si4",
          "平舌 s · 去声 213"
        ],
        [
          "是",
          "si4",
          "平舌 s · 与“四”同音"
        ],
        [
          "南",
          "nan2",
          "n/l 不分 · 阳平 21"
        ],
        [
          "辣",
          "na2",
          "n/l 不分 · 阳平 21"
        ]
      ],
      "tip": "四川话拼音统一用 n 来写合并后的 n/l，但成都人实际说话时可能在 [n]、[l] 之间自然滑动，不必刻意区分。",
      "drill": [
        {
          "prompt": "成都话里，“四”和“是”的读音关系是？",
          "show": "四 · 是",
          "options": [
            "同音，都读 si4",
            "声母不同",
            "声调不同",
            "韵母不同"
          ],
          "answer": 0,
          "explain": "成都话没有翘舌 sh，所以“四”和“是”都读 si4。"
        },
        {
          "prompt": "“一直走”在成都话里怎么读？",
          "show": "一直走",
          "options": [
            "yi2 zi2 zou3（全平舌）",
            "yi1 zhi2 zou3",
            "yi4 zhi2 zou3",
            "yi2 chi2 zou3"
          ],
          "answer": 0,
          "explain": "“直”读平舌 zi2，且“一”“直”都是古入声归阳平 21。"
        },
        {
          "prompt": "“老板”在四川话拼音里写作什么？",
          "show": "老板",
          "options": [
            "nao3 ban3",
            "lao3 ban3",
            "rao3 ban3",
            "ngao3 ban3"
          ],
          "answer": 0,
          "explain": "四川话拼音把合并的 n/l 统一记作 n，所以“老”写 nao3。"
        },
        {
          "prompt": "下面哪一组字在成都话里声母相同？",
          "show": "?",
          "options": [
            "南、辣",
            "妈、爸",
            "湖、花",
            "我、你"
          ],
          "answer": 0,
          "explain": "成都话 n/l 不分，“南 nan2”和“辣 na2”同声母。"
        },
        {
          "prompt": "“说”在成都话里读作？",
          "show": "说",
          "options": [
            "so2",
            "shuo1",
            "suo1",
            "sho2"
          ],
          "answer": 0,
          "explain": "“说”平舌且无 u 介音，古入声归阳平，读 so2。"
        },
        {
          "listen": "audio/cd/lessons/si4.mp3",
          "prompt": "听一听，听到的是哪个例字？",
          "options": [
            "四 si4",
            "南 nan2",
            "辣 na2",
            "花 hua1"
          ],
          "answer": 0,
          "explain": "听到的是“四 si4”。"
        },
        {
          "listen": "audio/cd/lessons/na2.mp3",
          "prompt": "听一听，听到的是哪个例字？",
          "options": [
            "四 si4",
            "辣 na2",
            "妈 ma1",
            "花 hua1"
          ],
          "answer": 1,
          "explain": "听到的是“辣 na2”。"
        }
      ]
    },
    {
      "id": "c4",
      "title": "前后鼻音与 f/h",
      "subtitle": "in/ing、en/eng 合并与 hu/f 变化",
      "intro": "成都话韵母里没有普通话的 -ing 和 -eng：in 与 ing 合并为 in，en 与 eng 合并为 en。另外部分 hu- 声母字读作 f-。",
      "table": {
        "head": [
          "现象",
          "普通话",
          "成都话"
        ],
        "rows": [
          [
            "in / ing 合并",
            "新 xīn ≠ 星 xīng",
            "新 xin1 = 星 xin1"
          ],
          [
            "in / ing 合并",
            "名 míng、请 qǐng、听 tīng",
            "名 min2、请 qin3、听 tin1"
          ],
          [
            "en / eng 合并",
            "分 fēn、声 shēng、生 shēng",
            "分 fen1、声 sen1、生 sen1"
          ],
          [
            "保留的后鼻音",
            "帮 bāng、懂 dǒng",
            "帮 bang1、懂 dong3（保留 -ang/-ong）"
          ],
          [
            "部分 hu- 读 f-",
            "湖 hú",
            "湖 fu2（但花 hua1、灰 hui1 仍读 h-）"
          ]
        ]
      },
      "examples": [
        [
          "新",
          "xin1",
          "前鼻音 in"
        ],
        [
          "星",
          "xin1",
          "与“新”同音"
        ],
        [
          "湖",
          "fu2",
          "hu- 读作 f- · 阳平 21"
        ],
        [
          "花",
          "hua1",
          "仍保留 h- · 阴平 55"
        ]
      ],
      "tip": "成都话不是完全没有后鼻音：-ang 和 -ong 依然保留，只是 -ing 和 -eng 分别并入了 -in 和 -en。",
      "drill": [
        {
          "prompt": "成都话里，“新”和“星”的读音是？",
          "show": "新 · 星",
          "options": [
            "同音，都读 xin1",
            "新 xin1，星 xing1",
            "都读 xing1",
            "声调不同"
          ],
          "answer": 0,
          "explain": "成都话没有 -ing，in 和 ing 合并为 in。"
        },
        {
          "prompt": "“请问”在成都话里怎么读？",
          "show": "请问",
          "options": [
            "qin3 wen4",
            "qing3 wen4",
            "qin2 wen4",
            "qing3 weng4"
          ],
          "answer": 0,
          "explain": "“请”读前鼻音 qin3，上声 53。"
        },
        {
          "prompt": "成都话还保留哪两个后鼻音韵母？",
          "show": "?",
          "options": [
            "-ang 和 -ong",
            "-ing 和 -eng",
            "全部保留",
            "全部消失"
          ],
          "answer": 0,
          "explain": "成都话保留 -ang（如帮 bang1）和 -ong（如懂 dong3），仅取消 -ing 和 -eng。"
        },
        {
          "prompt": "“湖”在成都话里常读作？",
          "show": "湖",
          "options": [
            "fu2",
            "hu2",
            "hu1",
            "fu1"
          ],
          "answer": 0,
          "explain": "“湖”读 fu2（部分 hu- 字变为 f-），而“花”仍读 hua1。"
        },
        {
          "prompt": "“到了喊我一声”的“声”读作？",
          "show": "声",
          "options": [
            "sen1",
            "sheng1",
            "seng1",
            "shen1"
          ],
          "answer": 0,
          "explain": "平舌 s 加前鼻音 en，读 sen1。"
        },
        {
          "listen": "audio/cd/lessons/xin1.mp3",
          "prompt": "听一听，听到的是哪个例字？",
          "options": [
            "新 xin1",
            "湖 fu2",
            "花 hua1",
            "辣 na2"
          ],
          "answer": 0,
          "explain": "听到的是“新 xin1”。"
        },
        {
          "listen": "audio/cd/lessons/fu2.mp3",
          "prompt": "听一听，听到的是哪个例字？",
          "options": [
            "新 xin1",
            "花 hua1",
            "湖 fu2",
            "四 si4"
          ],
          "answer": 2,
          "explain": "听到的是“湖 fu2”。"
        }
      ]
    },
    {
      "id": "c5",
      "title": "古入声与连读变调",
      "subtitle": "入声归阳平与常见叠词变调",
      "intro": "普通话里古入声字分散到了四个声调，但成都话非常整齐：古入声字几乎全部归入阳平（2 声，低降调 21）。另外叠词和常用双音节词有规律变调。",
      "table": {
        "head": [
          "规律",
          "说明",
          "例子"
        ],
        "rows": [
          [
            "古入声归阳平",
            "普通话读 1/2/3/4 声的古入声字，成都话多读 2 声（21）",
            "一 yi2、不 bu2、吃 ci2、说 so2、白 be2、黑 he2、十 si2"
          ],
          [
            "2/4 声叠词名词",
            "第二个字常变为 1 声（55）",
            "爸爸 ba2 ba2-1"
          ],
          [
            "3 声叠词名词",
            "第二个字常变为 2 声（21）",
            "姐姐 jie3 jie3-2"
          ],
          [
            "常用双音节变调",
            "部分 2+2 组合后字变 1 声",
            "莫得 mo2 de2-1"
          ]
        ]
      },
      "examples": [
        [
          "一",
          "yi2",
          "古入声归阳平 21"
        ],
        [
          "黑",
          "he2",
          "古入声归阳平 21"
        ],
        [
          "爸爸",
          "ba2 ba1",
          "叠词变调 2+1"
        ],
        [
          "莫得",
          "mo2 de1",
          "连读变调 2+1"
        ]
      ],
      "tip": "遇到普通话里读第一声或第四声、但上海话/粤语里是入声的字（如一、不、吃、说、黑、客），在成都话里十有八九读阳平 21。",
      "drill": [
        {
          "prompt": "古入声字在成都话里大多归入哪个声调？",
          "show": "一 · 不 · 吃 · 黑",
          "options": [
            "阳平（2 声，21）",
            "阴平（1 声，55）",
            "上声（3 声，53）",
            "去声（4 声，213）"
          ],
          "answer": 0,
          "explain": "成渝片四川话的古入声字整齐地归入阳平 21。"
        },
        {
          "prompt": "“黑”在成都话里读作？",
          "show": "黑",
          "options": [
            "he2（阳平 21）",
            "hei1",
            "he1",
            "he4"
          ],
          "answer": 0,
          "explain": "“黑”是古入声字，成都话读 he2。"
        },
        {
          "prompt": "“爸爸”连读时第二个字通常会变成第几声？",
          "show": "爸爸 ba2 ba2-1",
          "options": [
            "阴平（1 声，55）",
            "上声（3 声）",
            "去声（4 声）",
            "不变调"
          ],
          "answer": 0,
          "explain": "阳平或去声的叠词名词，第二字常变为阴平（55）。"
        },
        {
          "prompt": "“莫得”的本调是 mo2 de2，连读时常读作？",
          "show": "莫得",
          "options": [
            "mo2 de1",
            "mo1 de2",
            "mo3 de3",
            "mo4 de4"
          ],
          "answer": 0,
          "explain": "“莫得”连读时后字常变阴平：mo2 de2-1。"
        },
        {
          "prompt": "下面哪个字在成都话里读阳平 21？",
          "show": "?",
          "options": [
            "吃 ci2",
            "妈 ma1",
            "马 ma3",
            "骂 ma4"
          ],
          "answer": 0,
          "explain": "“吃”是古入声字，成都话读阳平 ci2。"
        },
        {
          "listen": "audio/cd/lessons/he2.mp3",
          "prompt": "听一听，听到的是哪个例字？",
          "options": [
            "黑 he2",
            "爸爸 ba2 ba1",
            "莫得 mo2 de1",
            "妈 ma1"
          ],
          "answer": 0,
          "explain": "听到的是“黑 he2”。"
        },
        {
          "listen": "audio/cd/lessons/baba.mp3",
          "prompt": "听一听，听到的是哪个词？",
          "options": [
            "一 yi2",
            "黑 he2",
            "爸爸 ba2 ba1",
            "莫得 mo2 de1"
          ],
          "answer": 2,
          "explain": "听到的是“爸爸 ba2 ba1”。"
        }
      ]
    },
    {
      "id": "c6",
      "title": "发音小测",
      "subtitle": "综合复习前五课",
      "intro": "把前五课的声调、平翘舌、n/l、前后鼻音和古入声综合练一遍，包含文字题和听力题。",
      "examples": [
        [
          "十",
          "si2",
          "平舌 + 古入声归阳平 21"
        ],
        [
          "白",
          "be2",
          "古入声归阳平 21"
        ]
      ],
      "tip": "能分清成都话的 2 声低降（21）、3 声高降（53）和 4 声低升（213/13），再记住平舌和前鼻音，就能听懂大半成都话。",
      "drill": [
        {
          "prompt": "成都话上声（3 声）的调值是？",
          "show": "上声",
          "options": [
            "53，高降",
            "214，降升",
            "21，低降",
            "55，高平"
          ],
          "answer": 0,
          "explain": "成都话上声是高降调 53。"
        },
        {
          "prompt": "“白”在成都话里读作？",
          "show": "白",
          "options": [
            "be2",
            "bai2",
            "be1",
            "bai4"
          ],
          "answer": 0,
          "explain": "“白”是古入声字，成都话读 be2（阳平 21）。"
        },
        {
          "prompt": "“巴适得板”里的“适”为什么读 si2？",
          "show": "巴适得板",
          "options": [
            "平舌 s 且古入声归阳平",
            "因为是去声",
            "因为变调",
            "因为是轻声"
          ],
          "answer": 0,
          "explain": "成都话无翘舌 sh，且“适”为古入声归阳平，读 si2。"
        },
        {
          "prompt": "“明天见”的“明”在成都话里读作？",
          "show": "明",
          "options": [
            "min2",
            "ming2",
            "min1",
            "ming3"
          ],
          "answer": 0,
          "explain": "成都话无 -ing，归入前鼻音 in，读 min2。"
        },
        {
          "prompt": "成都话阳平（2 声）和普通话第二声的关系是？",
          "show": "21 vs 35",
          "options": [
            "方向相反：成都是低降 21，普通话是高升 35",
            "完全相同",
            "都是高平",
            "都是降升"
          ],
          "answer": 0,
          "explain": "成都话阳平低降 21，与普通话第二声 35 相反。"
        },
        {
          "listen": "audio/cd/phrases/p10.mp3",
          "prompt": "听一听，听到的是哪一句？",
          "options": [
            "要得",
            "莫慌",
            "慢走",
            "安逸"
          ],
          "answer": 0,
          "explain": "听到的是“要得 yao4 de2”。"
        },
        {
          "listen": "audio/cd/phrases/p20.mp3",
          "prompt": "听一听，听到的是哪一句？",
          "options": [
            "谢谢",
            "巴适得板",
            "多少钱？",
            "对不起"
          ],
          "answer": 1,
          "explain": "听到的是“巴适得板 ba1 si2 de2 ban3”。"
        },
        {
          "listen": "audio/cd/phrases/p02.mp3",
          "prompt": "听一听，听到的是哪一句？",
          "options": [
            "明天见",
            "我不晓得",
            "吃饭了莫得？",
            "现在几点了？"
          ],
          "answer": 2,
          "explain": "听到的是“吃饭了莫得？ ci2 fan4 no3 mo2 de2”。"
        }
      ]
    }
  ],
  "lesson_audio": {
    "我": "audio/cd/lessons/ngo3.mp3",
    "你": "audio/cd/lessons/nyi3.mp3",
    "要得": "audio/cd/lessons/yaode.mp3",
    "妈": "audio/cd/lessons/ma1.mp3",
    "麻": "audio/cd/lessons/ma2.mp3",
    "马": "audio/cd/lessons/ma3.mp3",
    "骂": "audio/cd/lessons/ma4.mp3",
    "四": "audio/cd/lessons/si4.mp3",
    "是": "audio/cd/lessons/shi4.mp3",
    "南": "audio/cd/lessons/nan2.mp3",
    "辣": "audio/cd/lessons/na2.mp3",
    "新": "audio/cd/lessons/xin1.mp3",
    "星": "audio/cd/lessons/xing1.mp3",
    "湖": "audio/cd/lessons/fu2.mp3",
    "花": "audio/cd/lessons/hua1.mp3",
    "一": "audio/cd/lessons/yi2.mp3",
    "黑": "audio/cd/lessons/he2.mp3",
    "爸爸": "audio/cd/lessons/baba.mp3",
    "莫得": "audio/cd/lessons/mode.mp3",
    "十": "audio/cd/lessons/si2.mp3",
    "白": "audio/cd/lessons/be2.mp3"
  },
  "phrases": [
    {
      "id": "p01",
      "theme_id": "cd_t1",
      "theme": "问候与道别",
      "characters": "你好",
      "romanization": "nyi3 hao3",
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
          "romanization": "hao3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "你好",
      "usage_note": "成都话“你”声母为 ny（舌面鼻音 /nʲ/），两个上声都是高降调 53。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p01.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p02",
      "theme_id": "cd_t1",
      "theme": "问候与道别",
      "characters": "吃饭了莫得？",
      "romanization": "ci2 fan4 no3 mo2 de2",
      "syllables": [
        {
          "character": "吃",
          "romanization": "ci2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "饭",
          "romanization": "fan4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "了",
          "romanization": "no3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "莫",
          "romanization": "mo2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "得",
          "romanization": "de2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        }
      ],
      "sandhi_pitch": [
        "21",
        "213",
        "53",
        "21",
        "55"
      ],
      "meaning": "吃饭了没有？",
      "usage_note": "很地道的招呼语。“吃 ci2”由古入声归入阳平（21）；“莫得”表示“没有”，连读时“得”常变为阴平（mo2 de1）。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p02.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p03",
      "theme_id": "cd_t1",
      "theme": "问候与道别",
      "characters": "最近咋个样？",
      "romanization": "zui4 jin4 za2 go4 yang4",
      "syllables": [
        {
          "character": "最",
          "romanization": "zui4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "近",
          "romanization": "jin4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "咋",
          "romanization": "za2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "个",
          "romanization": "go4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "样",
          "romanization": "yang4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        }
      ],
      "sandhi_pitch": null,
      "meaning": "最近怎么样？",
      "usage_note": "“咋个 za2 go4”是成都话最常用的“怎么”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p03.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p04",
      "theme_id": "cd_t1",
      "theme": "问候与道别",
      "characters": "慢走",
      "romanization": "man4 zou3",
      "syllables": [
        {
          "character": "慢",
          "romanization": "man4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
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
      "meaning": "慢走 / 再见",
      "usage_note": "送客或道别时最常用的说法，语气自然亲切。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p04.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p05",
      "theme_id": "cd_t1",
      "theme": "问候与道别",
      "characters": "明天见",
      "romanization": "min2 tian1 jian4",
      "syllables": [
        {
          "character": "明",
          "romanization": "min2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "天",
          "romanization": "tian1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "见",
          "romanization": "jian4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        }
      ],
      "sandhi_pitch": null,
      "meaning": "明天见",
      "usage_note": "注意“明”读 min2（无后鼻音 -ng），且阳平 21 是低降调。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p05.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p06",
      "theme_id": "cd_t2",
      "theme": "礼貌用语与回应",
      "characters": "谢谢",
      "romanization": "xie4 xie4",
      "syllables": [
        {
          "character": "谢",
          "romanization": "xie4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "谢",
          "romanization": "xie4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        }
      ],
      "sandhi_pitch": null,
      "meaning": "谢谢",
      "usage_note": "去声 213 在连读时偏低升（13），听起来和普通话的降调不同。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p06.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p07",
      "theme_id": "cd_t2",
      "theme": "礼貌用语与回应",
      "characters": "莫客气",
      "romanization": "mo2 ke2 qi4",
      "syllables": [
        {
          "character": "莫",
          "romanization": "mo2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "客",
          "romanization": "ke2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "气",
          "romanization": "qi4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        }
      ],
      "sandhi_pitch": null,
      "meaning": "不客气",
      "usage_note": "“莫 mo2”相当于普通话的“别、不要”；“客 ke2”由古入声归入阳平。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p07.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p08",
      "theme_id": "cd_t2",
      "theme": "礼貌用语与回应",
      "characters": "对不起",
      "romanization": "dui4 bu2 qi3",
      "syllables": [
        {
          "character": "对",
          "romanization": "dui4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "不",
          "romanization": "bu2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "起",
          "romanization": "qi3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "对不起",
      "usage_note": "“不 bu2”在成都话里读阳平（低降 21），源于古入声。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p08.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p09",
      "theme_id": "cd_t2",
      "theme": "礼貌用语与回应",
      "characters": "莫得事",
      "romanization": "mo2 de2 si4",
      "syllables": [
        {
          "character": "莫",
          "romanization": "mo2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "得",
          "romanization": "de2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "事",
          "romanization": "si4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        }
      ],
      "sandhi_pitch": [
        "21",
        "55",
        "213"
      ],
      "meaning": "没事 / 没关系",
      "usage_note": "回应道歉或道谢都很好用。“莫得”连读常变调为 mo2 de1。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p09.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p10",
      "theme_id": "cd_t2",
      "theme": "礼貌用语与回应",
      "characters": "要得",
      "romanization": "yao4 de2",
      "syllables": [
        {
          "character": "要",
          "romanization": "yao4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "得",
          "romanization": "de2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        }
      ],
      "sandhi_pitch": null,
      "meaning": "好的 / 行 / 可以",
      "usage_note": "成都话最高频的答应词，相当于普通话的“好的、没问题”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p10.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p11",
      "theme_id": "cd_t3",
      "theme": "自我介绍与交流",
      "characters": "你叫啥子名字？",
      "romanization": "nyi3 jiao4 sa4 zi3 min2 zi4",
      "syllables": [
        {
          "character": "你",
          "romanization": "nyi3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "叫",
          "romanization": "jiao4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "啥",
          "romanization": "sa4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "子",
          "romanization": "zi3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "名",
          "romanization": "min2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "字",
          "romanization": "zi4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        }
      ],
      "sandhi_pitch": null,
      "meaning": "你叫什么名字？",
      "usage_note": "“啥子 sa4 zi3”就是“什么”；“名 min2”不带后鼻音 -ng。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p11.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p12",
      "theme_id": "cd_t3",
      "theme": "自我介绍与交流",
      "characters": "我叫……",
      "romanization": "ngo3 jiao4",
      "syllables": [
        {
          "character": "我",
          "romanization": "ngo3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "叫",
          "romanization": "jiao4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        }
      ],
      "sandhi_pitch": null,
      "meaning": "我叫……",
      "usage_note": "“我 ngo3”开头带舌根鼻音 ng-（/ŋ/），上声 53 听起来像普通话第四声。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p12.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p13",
      "theme_id": "cd_t3",
      "theme": "自我介绍与交流",
      "characters": "我不晓得",
      "romanization": "ngo3 bu2 xiao3 de2",
      "syllables": [
        {
          "character": "我",
          "romanization": "ngo3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "不",
          "romanization": "bu2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "晓",
          "romanization": "xiao3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "得",
          "romanization": "de2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        }
      ],
      "sandhi_pitch": null,
      "meaning": "我不知道",
      "usage_note": "“晓得 xiao3 de2”在西南官话和吴语、湘语里都常用，表示“知道”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p13.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p14",
      "theme_id": "cd_t3",
      "theme": "自我介绍与交流",
      "characters": "我听不懂",
      "romanization": "ngo3 tin1 bu2 dong3",
      "syllables": [
        {
          "character": "我",
          "romanization": "ngo3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "听",
          "romanization": "tin1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "不",
          "romanization": "bu2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "懂",
          "romanization": "dong3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "我听不懂",
      "usage_note": "注意“听 tin1”读前鼻音 in，不读 ing。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p14.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p15",
      "theme_id": "cd_t3",
      "theme": "自我介绍与交流",
      "characters": "这个咋个说？",
      "romanization": "ze4 go4 za2 go4 so2",
      "syllables": [
        {
          "character": "这",
          "romanization": "ze4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "个",
          "romanization": "go4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "咋",
          "romanization": "za2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "个",
          "romanization": "go4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "说",
          "romanization": "so2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        }
      ],
      "sandhi_pitch": null,
      "meaning": "这个怎么说？",
      "usage_note": "“这 ze4”和“说 so2”都是平舌音，没有普通话的翘舌 zh/sh。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p15.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p16",
      "theme_id": "cd_t4",
      "theme": "买东西与吃饭",
      "characters": "多少钱？",
      "romanization": "do1 sao3 qian2",
      "syllables": [
        {
          "character": "多",
          "romanization": "do1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "少",
          "romanization": "sao3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "钱",
          "romanization": "qian2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        }
      ],
      "sandhi_pitch": null,
      "meaning": "多少钱？",
      "usage_note": "“多 do1”不带 u 介音，“少 sao3”读平舌 s。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p16.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p17",
      "theme_id": "cd_t4",
      "theme": "买东西与吃饭",
      "characters": "这个咋个卖？",
      "romanization": "ze4 go4 za2 go4 mai4",
      "syllables": [
        {
          "character": "这",
          "romanization": "ze4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "个",
          "romanization": "go4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "咋",
          "romanization": "za2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "个",
          "romanization": "go4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "卖",
          "romanization": "mai4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        }
      ],
      "sandhi_pitch": null,
      "meaning": "这个怎么卖？",
      "usage_note": "菜市场、小吃摊问价最常用的句子。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p17.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p18",
      "theme_id": "cd_t4",
      "theme": "买东西与吃饭",
      "characters": "太贵了",
      "romanization": "tai4 gui4 no3",
      "syllables": [
        {
          "character": "太",
          "romanization": "tai4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "贵",
          "romanization": "gui4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "了",
          "romanization": "no3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "太贵了",
      "usage_note": "“了”在成都话里常读 no3（声母 n/l 不分）；“贵 gui4”去声 213 听起来接近普通话第三声。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p18.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p19",
      "theme_id": "cd_t4",
      "theme": "买东西与吃饭",
      "characters": "老板，买单",
      "romanization": "nao3 ban3 mai3 dan1",
      "syllables": [
        {
          "character": "老",
          "romanization": "nao3",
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
          "character": "买",
          "romanization": "mai3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "单",
          "romanization": "dan1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        }
      ],
      "sandhi_pitch": null,
      "meaning": "老板，结账",
      "usage_note": "“老 nao3”在四川话拼音里写作 n，实际读音在 n 和 l 之间自由变化。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p19.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p20",
      "theme_id": "cd_t4",
      "theme": "买东西与吃饭",
      "characters": "巴适得板",
      "romanization": "ba1 si2 de2 ban3",
      "syllables": [
        {
          "character": "巴",
          "romanization": "ba1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "适",
          "romanization": "si2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "得",
          "romanization": "de2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "板",
          "romanization": "ban3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "舒服极了 / 好极了",
      "usage_note": "成都话招牌夸赞语！“巴适 ba1 si2”表示舒服、合适、好，“得板”表示“极了”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p20.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p21",
      "theme_id": "cd_t5",
      "theme": "问路与出行",
      "characters": "请问",
      "romanization": "qin3 wen4",
      "syllables": [
        {
          "character": "请",
          "romanization": "qin3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "问",
          "romanization": "wen4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        }
      ],
      "sandhi_pitch": null,
      "meaning": "请问",
      "usage_note": "注意“请 qin3”读前鼻音 in，不读 qing。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p21.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p22",
      "theme_id": "cd_t5",
      "theme": "问路与出行",
      "characters": "厕所在哪儿？",
      "romanization": "ce2 so3 zai4 nar3",
      "syllables": [
        {
          "character": "厕",
          "romanization": "ce2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "所",
          "romanization": "so3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "在",
          "romanization": "zai4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "哪儿",
          "romanization": "nar3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "厕所在哪里？",
      "usage_note": "“厕 ce2”读阳平 21，“哪儿 nar3”也可说“哪点 na3 dian3”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p22.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p23",
      "theme_id": "cd_t5",
      "theme": "问路与出行",
      "characters": "一直走",
      "romanization": "yi2 zi2 zou3",
      "syllables": [
        {
          "character": "一",
          "romanization": "yi2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "直",
          "romanization": "zi2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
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
      "meaning": "一直走",
      "usage_note": "“一 yi2”和“直 zi2”都是古入声字，归入阳平 21，且“直”为平舌 z。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p23.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p24",
      "theme_id": "cd_t5",
      "theme": "问路与出行",
      "characters": "远不远？",
      "romanization": "yuan3 bu2 yuan3",
      "syllables": [
        {
          "character": "远",
          "romanization": "yuan3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "不",
          "romanization": "bu2",
          "tone": 2,
          "tone_name": "阳平",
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
      "meaning": "远不远？",
      "usage_note": "问路时确认距离，“远 yuan3”为高降调 53。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p24.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p25",
      "theme_id": "cd_t5",
      "theme": "问路与出行",
      "characters": "到了喊我一声",
      "romanization": "dao4 no3 han3 ngo3 yi2 sen1",
      "syllables": [
        {
          "character": "到",
          "romanization": "dao4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "了",
          "romanization": "no3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "喊",
          "romanization": "han3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "我",
          "romanization": "ngo3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "一",
          "romanization": "yi2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "声",
          "romanization": "sen1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        }
      ],
      "sandhi_pitch": null,
      "meaning": "到了叫我一声",
      "usage_note": "成都话里“叫人”常说“喊 han3”；“声 sen1”平舌且读前鼻音 en。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p25.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p26",
      "theme_id": "cd_t6",
      "theme": "日常生活",
      "characters": "现在几点了？",
      "romanization": "xian4 zai4 ji3 dian3 no3",
      "syllables": [
        {
          "character": "现",
          "romanization": "xian4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "在",
          "romanization": "zai4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "几",
          "romanization": "ji3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "点",
          "romanization": "dian3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "了",
          "romanization": "no3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "现在几点了？",
      "usage_note": "“几 ji3”“点 dian3”都是高降调 53。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p26.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p27",
      "theme_id": "cd_t6",
      "theme": "日常生活",
      "characters": "莫慌",
      "romanization": "mo2 huang1",
      "syllables": [
        {
          "character": "莫",
          "romanization": "mo2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "慌",
          "romanization": "huang1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        }
      ],
      "sandhi_pitch": null,
      "meaning": "别急 / 慢慢来",
      "usage_note": "非常地道、体现成都慢生活节奏的说法。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p27.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p28",
      "theme_id": "cd_t6",
      "theme": "日常生活",
      "characters": "安逸",
      "romanization": "ngan1 yi2",
      "syllables": [
        {
          "character": "安",
          "romanization": "ngan1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "逸",
          "romanization": "yi2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        }
      ],
      "sandhi_pitch": null,
      "meaning": "舒服 / 惬意",
      "usage_note": "“安 ngan1”开头带舌根鼻音 ng-，常用来夸环境、食物或状态舒服。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p28.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p29",
      "theme_id": "cd_t6",
      "theme": "日常生活",
      "characters": "搞快点",
      "romanization": "gao3 kuai4 dian3",
      "syllables": [
        {
          "character": "搞",
          "romanization": "gao3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "快",
          "romanization": "kuai4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "点",
          "romanization": "dian3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "快一点 / 抓紧",
      "usage_note": "和“莫慌”相对，催人加快速度时最常用。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p29.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p30",
      "theme_id": "cd_t6",
      "theme": "日常生活",
      "characters": "耍一下",
      "romanization": "sua3 yi2 ha4",
      "syllables": [
        {
          "character": "耍",
          "romanization": "sua3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "一",
          "romanization": "yi2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "下",
          "romanization": "ha4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        }
      ],
      "sandhi_pitch": null,
      "meaning": "玩一下 / 逛一下",
      "usage_note": "“耍 sua3”是“玩”，“一下 yi2 ha4”口语中“下”读 ha4。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p30.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "对照 Wiktionary Sichuanese Pinyin 与 Wikipedia 成都方言音系核对。"
      },
      "sources": [
        "Wiktionary:Chinese entry guidelines/Sichuanese",
        "Wikipedia:Chengdu-Chongqing dialect"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p31",
      "theme_id": "cd_t7",
      "theme": "吃饭点菜",
      "characters": "来一碗面。",
      "romanization": "nai2 yi2 wan3 mian4",
      "syllables": [
        {
          "character": "来",
          "romanization": "nai2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "一",
          "romanization": "yi2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "碗",
          "romanization": "wan3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "面",
          "romanization": "mian4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        }
      ],
      "sandhi_pitch": null,
      "meaning": "来一碗面。",
      "usage_note": "在成都面馆点菜，“来 nai2”体现 n/l 不分。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p31.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p32",
      "theme_id": "cd_t7",
      "theme": "吃饭点菜",
      "characters": "来一杯茶。",
      "romanization": "nai2 yi2 bei1 ca2",
      "syllables": [
        {
          "character": "来",
          "romanization": "nai2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "一",
          "romanization": "yi2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "杯",
          "romanization": "bei1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "茶",
          "romanization": "ca2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        }
      ],
      "sandhi_pitch": null,
      "meaning": "来一杯茶。",
      "usage_note": "茶馆点茶，“茶 ca2”为平舌 c。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p32.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p33",
      "theme_id": "cd_t7",
      "theme": "吃饭点菜",
      "characters": "不要太辣。",
      "romanization": "bu2 yao4 tai4 na2",
      "syllables": [
        {
          "character": "不",
          "romanization": "bu2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "要",
          "romanization": "yao4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "太",
          "romanization": "tai4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "辣",
          "romanization": "na2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        }
      ],
      "sandhi_pitch": null,
      "meaning": "不要太辣。",
      "usage_note": "在成都吃饭控制辣度很实用，“辣 na2”为阳平。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p33.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p34",
      "theme_id": "cd_t7",
      "theme": "吃饭点菜",
      "characters": "真好吃！",
      "romanization": "zen1 hao3 ci2",
      "syllables": [
        {
          "character": "真",
          "romanization": "zen1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "好",
          "romanization": "hao3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "吃",
          "romanization": "ci2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        }
      ],
      "sandhi_pitch": null,
      "meaning": "真好吃！",
      "usage_note": "“真 zen1”和“吃 ci2”都是平舌音。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p34.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p35",
      "theme_id": "cd_t7",
      "theme": "吃饭点菜",
      "characters": "麻烦帮我打包。",
      "romanization": "ma2 fan2 bang1 ngo3 da3 bao1",
      "syllables": [
        {
          "character": "麻",
          "romanization": "ma2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "烦",
          "romanization": "fan2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "帮",
          "romanization": "bang1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "我",
          "romanization": "ngo3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "打",
          "romanization": "da3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "包",
          "romanization": "bao1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        }
      ],
      "sandhi_pitch": null,
      "meaning": "麻烦帮我打包。",
      "usage_note": "吃不完打包带走时用。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p35.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p36",
      "theme_id": "cd_t8",
      "theme": "买东西讲价",
      "characters": "相因点嘛。",
      "romanization": "xiang1 yin1 dian3 ma1",
      "syllables": [
        {
          "character": "相",
          "romanization": "xiang1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "因",
          "romanization": "yin1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "点",
          "romanization": "dian3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "嘛",
          "romanization": "ma1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        }
      ],
      "sandhi_pitch": null,
      "meaning": "便宜一点嘛。",
      "usage_note": "“相因 xiang1 yin1”是地道四川话“便宜”的意思。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p36.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p37",
      "theme_id": "cd_t8",
      "theme": "买东西讲价",
      "characters": "可以试一下不？",
      "romanization": "ko3 yi3 si4 yi2 ha4 bu2",
      "syllables": [
        {
          "character": "可",
          "romanization": "ko3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "以",
          "romanization": "yi3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "试",
          "romanization": "si4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "一",
          "romanization": "yi2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "下",
          "romanization": "ha4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "不",
          "romanization": "bu2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        }
      ],
      "sandhi_pitch": null,
      "meaning": "可以试一下吗？",
      "usage_note": "成都话口语里“一下”常说 yi2 ha4，“不”放句尾表疑问。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p37.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p38",
      "theme_id": "cd_t8",
      "theme": "买东西讲价",
      "characters": "有小点的没得？",
      "romanization": "you3 xiao3 dian3 di4 mei1 de2",
      "syllables": [
        {
          "character": "有",
          "romanization": "you3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "小",
          "romanization": "xiao3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "点",
          "romanization": "dian3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "的",
          "romanization": "di4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "没",
          "romanization": "mei1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "得",
          "romanization": "de2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        }
      ],
      "sandhi_pitch": null,
      "meaning": "有小一点的没有？",
      "usage_note": "“没得 mei1 de2”和“莫得”都表示“没有”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p38.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p39",
      "theme_id": "cd_t8",
      "theme": "买东西讲价",
      "characters": "换一件看哈。",
      "romanization": "huan4 yi2 jian4 kan4 ha3",
      "syllables": [
        {
          "character": "换",
          "romanization": "huan4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "一",
          "romanization": "yi2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "件",
          "romanization": "jian4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "看",
          "romanization": "kan4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "哈",
          "romanization": "ha3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "换一件看看。",
      "usage_note": "“看哈 kan4 ha3”是“看一下、看看”的口语说法。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p39.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p40",
      "theme_id": "cd_t8",
      "theme": "买东西讲价",
      "characters": "收现金不？",
      "romanization": "sou1 xian4 jin1 bu2",
      "syllables": [
        {
          "character": "收",
          "romanization": "sou1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "现",
          "romanization": "xian4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "金",
          "romanization": "jin1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "不",
          "romanization": "bu2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        }
      ],
      "sandhi_pitch": null,
      "meaning": "收现金吗？",
      "usage_note": "“收 sou1”平舌，句尾用“不”提问。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p40.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p41",
      "theme_id": "cd_t9",
      "theme": "打车问路",
      "characters": "师傅，去火车站。",
      "romanization": "si1 fu4 qie4 ho3 ce1 zan4",
      "syllables": [
        {
          "character": "师",
          "romanization": "si1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "傅",
          "romanization": "fu4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "去",
          "romanization": "qie4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "火",
          "romanization": "ho3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "车",
          "romanization": "ce1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "站",
          "romanization": "zan4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        }
      ],
      "sandhi_pitch": null,
      "meaning": "师傅，去火车站。",
      "usage_note": "“火 ho3”无 u 介音，“车站 ce1 zan4”全平舌。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p41.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p42",
      "theme_id": "cd_t9",
      "theme": "打车问路",
      "characters": "去机场。",
      "romanization": "qie4 ji1 cang2",
      "syllables": [
        {
          "character": "去",
          "romanization": "qie4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "机",
          "romanization": "ji1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "场",
          "romanization": "cang2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        }
      ],
      "sandhi_pitch": null,
      "meaning": "去机场。",
      "usage_note": "“去”在成都话口语里常读 qie4。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p42.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p43",
      "theme_id": "cd_t9",
      "theme": "打车问路",
      "characters": "前面左转。",
      "romanization": "qian2 mian4 zo3 zuan3",
      "syllables": [
        {
          "character": "前",
          "romanization": "qian2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "面",
          "romanization": "mian4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "左",
          "romanization": "zo3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "转",
          "romanization": "zuan3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "前面左转。",
      "usage_note": "“转 zuan3”平舌，上声 53。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p43.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p44",
      "theme_id": "cd_t9",
      "theme": "打车问路",
      "characters": "前面停一下。",
      "romanization": "qian2 mian4 tin2 yi2 ha4",
      "syllables": [
        {
          "character": "前",
          "romanization": "qian2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "面",
          "romanization": "mian4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "停",
          "romanization": "tin2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "一",
          "romanization": "yi2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "下",
          "romanization": "ha4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        }
      ],
      "sandhi_pitch": null,
      "meaning": "前面停一下。",
      "usage_note": "“停 tin2”读前鼻音 in，不读 ting。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p44.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p45",
      "theme_id": "cd_t9",
      "theme": "打车问路",
      "characters": "地铁在哪儿？",
      "romanization": "di4 tie2 zai4 nar3",
      "syllables": [
        {
          "character": "地",
          "romanization": "di4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "铁",
          "romanization": "tie2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "在",
          "romanization": "zai4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "哪儿",
          "romanization": "nar3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "地铁在哪里？",
      "usage_note": "“铁 tie2”由古入声归入阳平 21。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p45.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p46",
      "theme_id": "cd_t10",
      "theme": "家人朋友",
      "characters": "这是我朋友。",
      "romanization": "ze4 si4 ngo3 pong2 you3",
      "syllables": [
        {
          "character": "这",
          "romanization": "ze4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "是",
          "romanization": "si4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "我",
          "romanization": "ngo3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "朋",
          "romanization": "pong2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "友",
          "romanization": "you3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "这是我朋友。",
      "usage_note": "“这是 ze4 si4”全平舌，“朋友”读 pong2 you3。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p46.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p47",
      "theme_id": "cd_t10",
      "theme": "家人朋友",
      "characters": "爸爸妈妈好不？",
      "romanization": "ba2 ba1 ma1 ma1 hao3 bu2",
      "syllables": [
        {
          "character": "爸",
          "romanization": "ba2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "爸",
          "romanization": "ba1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "妈",
          "romanization": "ma1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "妈",
          "romanization": "ma1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "好",
          "romanization": "hao3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "不",
          "romanization": "bu2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        }
      ],
      "sandhi_pitch": null,
      "meaning": "爸爸妈妈好吗？",
      "usage_note": "“爸爸 ba2 ba1”第二字叠词变调为阴平。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p47.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p48",
      "theme_id": "cd_t10",
      "theme": "家人朋友",
      "characters": "爷爷奶奶在屋头。",
      "romanization": "ye2 ye1 nai3 nai2 zai4 wu2 tou2",
      "syllables": [
        {
          "character": "爷",
          "romanization": "ye2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "爷",
          "romanization": "ye1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "奶",
          "romanization": "nai3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "奶",
          "romanization": "nai2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "在",
          "romanization": "zai4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "屋",
          "romanization": "wu2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "头",
          "romanization": "tou2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        }
      ],
      "sandhi_pitch": null,
      "meaning": "爷爷奶奶在家里。",
      "usage_note": "“屋头 wu2 tou2”就是“家里”；“奶奶”叠词变调为 3+2。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p48.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p49",
      "theme_id": "cd_t10",
      "theme": "家人朋友",
      "characters": "娃儿好乖哦。",
      "romanization": "wa2 er1 hao3 guai1 o1",
      "syllables": [
        {
          "character": "娃",
          "romanization": "wa2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "儿",
          "romanization": "er1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "好",
          "romanization": "hao3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "乖",
          "romanization": "guai1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "哦",
          "romanization": "o1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        }
      ],
      "sandhi_pitch": null,
      "meaning": "小孩真可爱/乖。",
      "usage_note": "“娃儿”指小孩，儿化前为阳平时“儿”常变阴平；“乖”也常用来夸可爱漂亮。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p49.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p50",
      "theme_id": "cd_t10",
      "theme": "家人朋友",
      "characters": "我同学来了。",
      "romanization": "ngo3 tong2 xuo2 nai2 no3",
      "syllables": [
        {
          "character": "我",
          "romanization": "ngo3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "同",
          "romanization": "tong2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "学",
          "romanization": "xuo2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "来",
          "romanization": "nai2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "了",
          "romanization": "no3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "我同学来了。",
      "usage_note": "“学 xuo2”由古入声归阳平，“来 nai2”n/l 不分。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p50.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p51",
      "theme_id": "cd_t11",
      "theme": "天气与健康",
      "characters": "今天天气好。",
      "romanization": "jin1 tian1 tian1 qi4 hao3",
      "syllables": [
        {
          "character": "今",
          "romanization": "jin1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "天",
          "romanization": "tian1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "天",
          "romanization": "tian1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "气",
          "romanization": "qi4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "好",
          "romanization": "hao3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "今天天气很好。",
      "usage_note": "聊天气的常用开场白。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p51.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p52",
      "theme_id": "cd_t11",
      "theme": "天气与健康",
      "characters": "下雨了。",
      "romanization": "xia4 yu3 no3",
      "syllables": [
        {
          "character": "下",
          "romanization": "xia4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "雨",
          "romanization": "yu3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "了",
          "romanization": "no3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "下雨了。",
      "usage_note": "简洁自然的日常表达。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p52.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p53",
      "theme_id": "cd_t11",
      "theme": "天气与健康",
      "characters": "今天好冷哦。",
      "romanization": "jin1 tian1 hao3 nen3 o1",
      "syllables": [
        {
          "character": "今",
          "romanization": "jin1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "天",
          "romanization": "tian1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "好",
          "romanization": "hao3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "冷",
          "romanization": "nen3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "哦",
          "romanization": "o1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        }
      ],
      "sandhi_pitch": null,
      "meaning": "今天好冷啊。",
      "usage_note": "“冷 nen3”体现 n/l 不分且无后鼻音 -ng。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p53.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p54",
      "theme_id": "cd_t11",
      "theme": "天气与健康",
      "characters": "我头痛，感冒了。",
      "romanization": "ngo3 tou2 tong4 gan3 mao4 no3",
      "syllables": [
        {
          "character": "我",
          "romanization": "ngo3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "头",
          "romanization": "tou2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        },
        {
          "character": "痛",
          "romanization": "tong4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "感",
          "romanization": "gan3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "冒",
          "romanization": "mao4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "了",
          "romanization": "no3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "我头痛，感冒了。",
      "usage_note": "不舒服时表达症状。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p54.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p55",
      "theme_id": "cd_t11",
      "theme": "天气与健康",
      "characters": "多喝水，早点休息。",
      "romanization": "do1 ho1 sui3 zao3 dian3 xiu1 xi2",
      "syllables": [
        {
          "character": "多",
          "romanization": "do1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "喝",
          "romanization": "ho1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "水",
          "romanization": "sui3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "早",
          "romanization": "zao3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "点",
          "romanization": "dian3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "休",
          "romanization": "xiu1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "息",
          "romanization": "xi2",
          "tone": 2,
          "tone_name": "阳平",
          "pitch": 21
        }
      ],
      "sandhi_pitch": null,
      "meaning": "多喝水，早点休息。",
      "usage_note": "“喝 ho1”“水 sui3”平舌，“息 xi2”古入声归阳平。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p55.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p56",
      "theme_id": "cd_t12",
      "theme": "夸人与感叹",
      "characters": "真好耍！",
      "romanization": "zen1 hao3 sua3",
      "syllables": [
        {
          "character": "真",
          "romanization": "zen1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "好",
          "romanization": "hao3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "耍",
          "romanization": "sua3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "真好玩！",
      "usage_note": "“好耍 hao3 sua3”是四川话“好玩”的地道说法。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p56.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p57",
      "theme_id": "cd_t12",
      "theme": "夸人与感叹",
      "characters": "你好厉害！",
      "romanization": "nyi3 hao3 ni4 hai4",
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
          "romanization": "hao3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "厉",
          "romanization": "ni4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "害",
          "romanization": "hai4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        }
      ],
      "sandhi_pitch": null,
      "meaning": "你好厉害！",
      "usage_note": "“厉 ni4”体现 n/l 不分。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p57.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p58",
      "theme_id": "cd_t12",
      "theme": "夸人与感叹",
      "characters": "真高兴！",
      "romanization": "zen1 gao1 xin4",
      "syllables": [
        {
          "character": "真",
          "romanization": "zen1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "高",
          "romanization": "gao1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "兴",
          "romanization": "xin4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        }
      ],
      "sandhi_pitch": null,
      "meaning": "真高兴！",
      "usage_note": "“兴 xin4”无后鼻音 -ng。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p58.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p59",
      "theme_id": "cd_t12",
      "theme": "夸人与感叹",
      "characters": "好漂亮！",
      "romanization": "hao3 piao4 niang4",
      "syllables": [
        {
          "character": "好",
          "romanization": "hao3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "漂",
          "romanization": "piao4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        },
        {
          "character": "亮",
          "romanization": "niang4",
          "tone": 4,
          "tone_name": "去声",
          "pitch": 213
        }
      ],
      "sandhi_pitch": null,
      "meaning": "好漂亮！",
      "usage_note": "“亮 niang4”n/l 不分，保留后鼻音 -ang。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p59.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    },
    {
      "id": "p60",
      "theme_id": "cd_t12",
      "theme": "夸人与感叹",
      "characters": "辛苦你了！",
      "romanization": "xin1 ku3 nyi3 no3",
      "syllables": [
        {
          "character": "辛",
          "romanization": "xin1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 55
        },
        {
          "character": "苦",
          "romanization": "ku3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "你",
          "romanization": "nyi3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        },
        {
          "character": "了",
          "romanization": "no3",
          "tone": 3,
          "tone_name": "上声",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "辛苦你了！",
      "usage_note": "表达感谢和体谅。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/cd/phrases/p60.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary Sichuanese Pinyin (m-s:)"
      },
      "sources": [
        "Wiktionary Sichuanese Pinyin (m-s:)"
      ],
      "tone_type": "citation"
    }
  ],
  "audio_credit": {
    "label": "AI 合成语音",
    "source": "Fun-CosyVoice3-0.5B-2512",
    "source_url": "https://huggingface.co/FunAudioLLM/Fun-CosyVoice3-0.5B-2512",
    "license": "Apache-2.0",
    "license_url": "https://www.apache.org/licenses/LICENSE-2.0"
  },
  "dialogues": [
    {
      "id": "cd_d1",
      "title": "在面馆点菜",
      "subtitle": "点餐、辣度、等候",
      "lines": [
        {
          "speaker": "顾客",
          "text": "老板，来一碗面。",
          "rom": "nao3 ban3, nai2 yi2 wan3 mian4",
          "meaning": "老板，来一碗面。",
          "audio": "audio/cd/dialogues/d1_1.mp3"
        },
        {
          "speaker": "老板",
          "text": "你吃辣不？",
          "rom": "nyi3 ci2 na2 bu2?",
          "meaning": "你吃辣吗？",
          "audio": "audio/cd/dialogues/d1_2.mp3"
        },
        {
          "speaker": "顾客",
          "text": "不要太辣，来一杯茶。",
          "rom": "bu2 yao4 tai4 na2, nai2 yi2 bei1 ca2",
          "meaning": "不要太辣，来一杯茶。",
          "audio": "audio/cd/dialogues/d1_3.mp3"
        },
        {
          "speaker": "老板",
          "text": "要得，你先坐一下。",
          "rom": "yao4 de2, nyi3 xian1 zo4 yi2 ha4",
          "meaning": "好的，你先坐一会儿。",
          "audio": "audio/cd/dialogues/d1_4.mp3"
        }
      ]
    },
    {
      "id": "cd_d2",
      "title": "买东西讲价",
      "subtitle": "问价、讲价、成交",
      "lines": [
        {
          "speaker": "顾客",
          "text": "这个咋个卖？",
          "rom": "ze4 go4 za2 go4 mai4?",
          "meaning": "这个怎么卖？",
          "audio": "audio/cd/dialogues/d2_1.mp3"
        },
        {
          "speaker": "老板",
          "text": "这个五十块。",
          "rom": "ze4 go4 wu3 si2 kuai3",
          "meaning": "这个五十块。",
          "audio": "audio/cd/dialogues/d2_2.mp3"
        },
        {
          "speaker": "顾客",
          "text": "太贵了，相因点嘛。",
          "rom": "tai4 gui4 no3, xiang1 yin1 dian3 ma1",
          "meaning": "太贵了，便宜一点嘛。",
          "audio": "audio/cd/dialogues/d2_3.mp3"
        },
        {
          "speaker": "老板",
          "text": "要得，四十块，拿去嘛。",
          "rom": "yao4 de2, si4 si2 kuai3, na2 qie4 ma1",
          "meaning": "好的，四十块，拿走吧。",
          "audio": "audio/cd/dialogues/d2_4.mp3"
        }
      ]
    },
    {
      "id": "cd_d3",
      "title": "打车去火车站",
      "subtitle": "报地址、停车、下车",
      "lines": [
        {
          "speaker": "乘客",
          "text": "师傅，去火车站。",
          "rom": "si1 fu4, qie4 ho3 ce1 zan4",
          "meaning": "师傅，去火车站。",
          "audio": "audio/cd/dialogues/d3_1.mp3"
        },
        {
          "speaker": "司机",
          "text": "要得，你在哪儿下车？",
          "rom": "yao4 de2, nyi3 zai4 nar3 xia4 ce1?",
          "meaning": "好的，你在哪里下车？",
          "audio": "audio/cd/dialogues/d3_2.mp3"
        },
        {
          "speaker": "乘客",
          "text": "前面停一下，谢谢！",
          "rom": "qian2 mian4 tin2 yi2 ha4, xie4 xie4!",
          "meaning": "前面停一下，谢谢！",
          "audio": "audio/cd/dialogues/d3_3.mp3"
        },
        {
          "speaker": "司机",
          "text": "到火车站了，你慢走。",
          "rom": "dao4 ho3 ce1 zan4 no3, nyi3 man4 zou3",
          "meaning": "到火车站了，你慢走。",
          "audio": "audio/cd/dialogues/d3_4.mp3"
        }
      ]
    },
    {
      "id": "cd_d4",
      "title": "路上遇到朋友",
      "subtitle": "打招呼、问近况、道别",
      "lines": [
        {
          "speaker": "朋友",
          "text": "你好！吃饭了莫得？",
          "rom": "nyi3 hao3! ci2 fan4 no3 mo2 de2?",
          "meaning": "你好！吃饭了没有？",
          "audio": "audio/cd/dialogues/d4_1.mp3"
        },
        {
          "speaker": "我",
          "text": "最近咋个样？爸爸妈妈好不？",
          "rom": "zui4 jin4 za2 go4 yang4? ba2 ba1 ma1 ma1 hao3 bu2?",
          "meaning": "最近怎么样？爸爸妈妈好吗？",
          "audio": "audio/cd/dialogues/d4_2.mp3"
        },
        {
          "speaker": "朋友",
          "text": "都好，慢走，明天见！",
          "rom": "dou1 hao3, man4 zou3, min2 tian1 jian4!",
          "meaning": "都好，慢走，明天见！",
          "audio": "audio/cd/dialogues/d4_3.mp3"
        }
      ]
    },
    {
      "id": "cd_d5",
      "title": "关心朋友",
      "subtitle": "聊天气、感冒、安慰",
      "lines": [
        {
          "speaker": "朋友",
          "text": "今天好冷哦，下雨了。",
          "rom": "jin1 tian1 hao3 nen3 o1, xia4 yu3 no3",
          "meaning": "今天好冷啊，下雨了。",
          "audio": "audio/cd/dialogues/d5_1.mp3"
        },
        {
          "speaker": "我",
          "text": "我头痛，感冒了。",
          "rom": "ngo3 tou2 tong4, gan3 mao4 no3",
          "meaning": "我头痛，感冒了。",
          "audio": "audio/cd/dialogues/d5_2.mp3"
        },
        {
          "speaker": "朋友",
          "text": "莫慌，多喝水，早点休息。",
          "rom": "mo2 huang1, do1 ho1 sui3, zao3 dian3 xiu1 xi2",
          "meaning": "别急，多喝水，早点休息。",
          "audio": "audio/cd/dialogues/d5_3.mp3"
        }
      ]
    }
  ]
};
if (typeof window !== "undefined") window.CD_DATA = CD_DATA;
if (typeof module !== "undefined") module.exports = CD_DATA;
