(function (root) {
  const DATA = {
  "version": 1,
  "title": "上海话入门",
  "variety": "上海话（中派、新派市区上海话）",
  "romanization_scheme": "Wugniu 吴语学堂拼音",
  "tone_notation": {
    "0": "轻声",
    "1": "阴平 53",
    "5": "阴去 334",
    "6": "阳去 113",
    "7": "阴入 55",
    "8": "阳入 12"
  },
  "themes": [
    {
      "id": "t1",
      "name": "问候与道别"
    },
    {
      "id": "t2",
      "name": "礼貌用语与回应"
    },
    {
      "id": "t3",
      "name": "认识与沟通"
    },
    {
      "id": "t4",
      "name": "购物与饮食"
    },
    {
      "id": "t5",
      "name": "出行与问路"
    },
    {
      "id": "t6",
      "name": "日常交流与求助"
    }
  ],
  "phrases": [
    {
      "id": "p01",
      "theme_id": "t1",
      "theme": "问候与道别",
      "characters": "侬好",
      "romanization": "non6 hau5",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "侬",
          "romanization": "non6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "好",
          "romanization": "hau5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        }
      ],
      "sandhi_pitch": [
        33,
        34
      ],
      "meaning": "你好",
      "usage_note": "最基本的打招呼用语。侬相当于普通话的“你”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p01.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "沿用设计稿中已核对的标注。"
      },
      "sources": [
        "https://en.wiktionary.org/wiki/%E5%84%82%E5%A5%BD",
        "https://en.wiktionary.org/wiki/%E5%84%82",
        "https://en.wiktionary.org/wiki/%E5%A5%BD",
        "https://zh.wikipedia.org/wiki/%E4%B8%8A%E6%B5%B7%E8%AF%9D"
      ]
    },
    {
      "id": "p02",
      "theme_id": "t1",
      "theme": "问候与道别",
      "characters": "侬好伐？",
      "romanization": "non6 hau5 va0",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "侬",
          "romanization": "non6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "好",
          "romanization": "hau5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        },
        {
          "character": "伐",
          "romanization": "va0",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": null
        }
      ],
      "sandhi_pitch": null,
      "meaning": "你好吗？",
      "usage_note": "句末的伐用于一般疑问句，类似普通话的“吗”。词典也写作𠲎。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p02.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "沿用设计稿中已核对的标注。"
      },
      "sources": [
        "https://en.wiktionary.org/wiki/%E5%84%82%E5%A5%BD%F0%A0%B2%8E",
        "https://en.wiktionary.org/wiki/%F0%A0%B2%8E",
        "https://en.wiktionary.org/wiki/%E4%BC%90"
      ]
    },
    {
      "id": "p03",
      "theme_id": "t1",
      "theme": "问候与道别",
      "characters": "我蛮好",
      "romanization": "ngu6 me1 hau5",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "我",
          "romanization": "ngu6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "蛮",
          "romanization": "me1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 53
        },
        {
          "character": "好",
          "romanization": "hau5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        }
      ],
      "sandhi_pitch": null,
      "meaning": "我很好",
      "usage_note": "用来回答“侬好伐？”蛮在这里表示“很、挺”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p03.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "沿用设计稿中已核对的标注。"
      },
      "sources": [
        "https://en.wiktionary.org/wiki/%E6%88%91%E8%A0%BB%E5%A5%BD",
        "https://en.wiktionary.org/wiki/%E6%88%91",
        "https://en.wiktionary.org/wiki/%E8%A0%BB",
        "https://en.wiktionary.org/wiki/%E5%A5%BD"
      ]
    },
    {
      "id": "p04",
      "theme_id": "t1",
      "theme": "问候与道别",
      "characters": "饭吃过了伐？",
      "romanization": "ve6 chiq7 ku5 leq8 va0",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "饭",
          "romanization": "ve6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "吃",
          "romanization": "chiq7",
          "tone": 7,
          "tone_name": "阴入",
          "pitch": 55
        },
        {
          "character": "过",
          "romanization": "ku5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        },
        {
          "character": "了",
          "romanization": "leq8",
          "tone": 8,
          "tone_name": "阳入",
          "pitch": 12
        },
        {
          "character": "伐",
          "romanization": "va0",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": null
        }
      ],
      "sandhi_pitch": null,
      "meaning": "吃饭了吗？（也用作日常问候）",
      "usage_note": "熟悉的人之间可作为日常问候。句末的伐也写作𠲎。助词“了”在这里标阳入本调，词典也记有轻声 leq0。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p04.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "沿用设计稿中已核对的标注。"
      },
      "sources": [
        "https://en.wiktionary.org/wiki/%E9%A3%AF%E5%90%83%E9%81%8E%E4%BA%86%F0%A0%B2%8E",
        "https://en.wiktionary.org/wiki/%E9%A3%AF",
        "https://en.wiktionary.org/wiki/%E5%90%83",
        "https://en.wiktionary.org/wiki/%E9%81%8E",
        "https://en.wiktionary.org/wiki/%E4%BA%86",
        "https://en.wiktionary.org/wiki/%E4%BC%90"
      ]
    },
    {
      "id": "p05",
      "theme_id": "t1",
      "theme": "问候与道别",
      "characters": "再会",
      "romanization": "tse1 we6",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "再",
          "romanization": "tse1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 53
        },
        {
          "character": "会",
          "romanization": "we6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        }
      ],
      "sandhi_pitch": [
        55,
        21
      ],
      "meaning": "再见",
      "usage_note": "上海话常用的告别语，相当于普通话的“再见”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p05.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "沿用设计稿中已核对的标注。"
      },
      "sources": [
        "https://en.wiktionary.org/wiki/%E5%86%8D%E6%9C%83",
        "https://en.wiktionary.org/wiki/%E5%86%8D",
        "https://en.wiktionary.org/wiki/%E6%9C%83",
        "https://zh.wikipedia.org/wiki/%E4%B8%8A%E6%B5%B7%E8%AF%9D"
      ]
    },
    {
      "id": "p06",
      "theme_id": "t2",
      "theme": "礼貌用语与回应",
      "characters": "谢谢侬",
      "romanization": "zhia6 zhia6 non6",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "谢",
          "romanization": "zhia6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "谢",
          "romanization": "zhia6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "侬",
          "romanization": "non6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        }
      ],
      "sandhi_pitch": [
        22,
        55,
        21
      ],
      "meaning": "谢谢你",
      "usage_note": "表示感谢。口语中也常把第二个“谢”读作 ya。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p06.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "沿用设计稿中已核对的标注。"
      },
      "sources": [
        "https://en.wiktionary.org/wiki/%E8%AC%9D%E8%AC%9D%E5%84%82",
        "https://en.wiktionary.org/wiki/%E8%AC%9D",
        "https://en.wiktionary.org/wiki/%E5%84%82",
        "https://zh.wikipedia.org/wiki/%E4%B8%8A%E6%B5%B7%E8%AF%9D"
      ]
    },
    {
      "id": "p07",
      "theme_id": "t2",
      "theme": "礼貌用语与回应",
      "characters": "覅客气",
      "romanization": "viau6 khaq7 chi5",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "覅",
          "romanization": "viau6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "客",
          "romanization": "khaq7",
          "tone": 7,
          "tone_name": "阴入",
          "pitch": 55
        },
        {
          "character": "气",
          "romanization": "chi5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        }
      ],
      "sandhi_pitch": null,
      "meaning": "不用客气",
      "usage_note": "对方道谢时的回答。覅表示“不要”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p07.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "沿用设计稿中已核对的标注。"
      },
      "sources": [
        "https://en.wiktionary.org/wiki/%F0%A7%9F%B0%E5%AE%A2%E6%B0%A3",
        "https://en.wiktionary.org/wiki/%F0%A7%9F%B0"
      ]
    },
    {
      "id": "p08",
      "theme_id": "t2",
      "theme": "礼貌用语与回应",
      "characters": "对勿起",
      "romanization": "te5 veq8 chi5",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "对",
          "romanization": "te5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        },
        {
          "character": "勿",
          "romanization": "veq8",
          "tone": 8,
          "tone_name": "阳入",
          "pitch": 12
        },
        {
          "character": "起",
          "romanization": "chi5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        }
      ],
      "sandhi_pitch": [
        33,
        55,
        21
      ],
      "meaning": "对不起；劳驾",
      "usage_note": "用于道歉，也可用于请别人让路或引起注意。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p08.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "沿用设计稿中已核对的标注。"
      },
      "sources": [
        "https://en.wiktionary.org/wiki/%E5%B0%8D%E5%8B%BF%E8%B5%B7",
        "https://en.wiktionary.org/wiki/%E5%B0%8D",
        "https://en.wiktionary.org/wiki/%E5%8B%BF",
        "https://en.wiktionary.org/wiki/%E8%B5%B7",
        "https://zh.wikipedia.org/wiki/%E4%B8%8A%E6%B5%B7%E8%AF%9D"
      ]
    },
    {
      "id": "p09",
      "theme_id": "t2",
      "theme": "礼貌用语与回应",
      "characters": "呒没关系",
      "romanization": "m6 meq8 kue1 shi5",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "呒",
          "romanization": "m6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "没",
          "romanization": "meq8",
          "tone": 8,
          "tone_name": "阳入",
          "pitch": 12
        },
        {
          "character": "关",
          "romanization": "kue1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 53
        },
        {
          "character": "系",
          "romanization": "shi5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        }
      ],
      "sandhi_pitch": null,
      "meaning": "没关系",
      "usage_note": "用于回应对方的道歉，表示“没关系”。呒没相当于普通话的“没有”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p09.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "沿用设计稿中已核对的标注。"
      },
      "sources": [
        "https://en.wiktionary.org/wiki/%E5%98%B8%E6%B2%92%E9%97%9C%E4%BF%82",
        "https://en.wiktionary.org/wiki/%E5%98%B8",
        "https://en.wiktionary.org/wiki/%E6%B2%92",
        "https://en.wiktionary.org/wiki/%E9%97%9C%E4%BF%82"
      ]
    },
    {
      "id": "p10",
      "theme_id": "t2",
      "theme": "礼貌用语与回应",
      "characters": "我勿晓得",
      "romanization": "ngu6 veq8 shiau5 teq7",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "我",
          "romanization": "ngu6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "勿",
          "romanization": "veq8",
          "tone": 8,
          "tone_name": "阳入",
          "pitch": 12
        },
        {
          "character": "晓",
          "romanization": "shiau5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        },
        {
          "character": "得",
          "romanization": "teq7",
          "tone": 7,
          "tone_name": "阴入",
          "pitch": 55
        }
      ],
      "sandhi_pitch": null,
      "meaning": "我不知道",
      "usage_note": "勿相当于普通话的“不”，晓得相当于“知道”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p10.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "沿用设计稿中已核对的标注。"
      },
      "sources": [
        "https://en.wikipedia.org/wiki/Shanghainese#Common_words_and_phrases",
        "https://en.wiktionary.org/wiki/%E6%88%91",
        "https://en.wiktionary.org/wiki/%E5%8B%BF",
        "https://en.wiktionary.org/wiki/%E6%9B%89%E5%BE%97",
        "https://en.wiktionary.org/wiki/%E6%9B%89"
      ]
    },
    {
      "id": "p11",
      "theme_id": "t3",
      "theme": "认识与沟通",
      "characters": "侬叫啥名字啊？",
      "romanization": "non6 ciau5 sa5 min6 zy6 a0",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "侬",
          "romanization": "non6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "叫",
          "romanization": "ciau5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        },
        {
          "character": "啥",
          "romanization": "sa5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        },
        {
          "character": "名",
          "romanization": "min6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "字",
          "romanization": "zy6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "啊",
          "romanization": "a0",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": null
        }
      ],
      "sandhi_pitch": null,
      "meaning": "你叫什么名字？",
      "usage_note": "询问对方姓名。句末的“啊”是语气词，读轻声。Wikivoyage 也收录了不带“啊”的说法“侬叫啥名字？”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p11.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "例句“儂叫啥名字啊？”在 Wiktionary 标注为 6non+5ciau+5sa+6min zy+0a。"
      },
      "sources": [
        "https://en.wiktionary.org/wiki/%E5%84%82",
        "https://en.wiktionary.org/wiki/%E5%8F%AB",
        "https://en.wiktionary.org/wiki/%E5%95%A5",
        "https://en.wiktionary.org/wiki/%E5%90%8D%E5%AD%97",
        "https://en.wiktionary.org/wiki/%E5%95%8A"
      ]
    },
    {
      "id": "p12",
      "theme_id": "t3",
      "theme": "认识与沟通",
      "characters": "我叫……",
      "romanization": "ngu6 ciau5",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "我",
          "romanization": "ngu6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "叫",
          "romanization": "ciau5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        }
      ],
      "sandhi_pitch": null,
      "meaning": "我叫……",
      "usage_note": "用来介绍自己，后面接自己的名字，例如“我叫小王”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p12.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wikivoyage 上海话：ngu6 ciau5。"
      },
      "sources": [
        "https://en.wikivoyage.org/wiki/Shanghainese_phrasebook",
        "https://en.wiktionary.org/wiki/%E6%88%91",
        "https://en.wiktionary.org/wiki/%E5%8F%AB"
      ]
    },
    {
      "id": "p13",
      "theme_id": "t3",
      "theme": "认识与沟通",
      "characters": "侬上海闲话讲得来伐？",
      "romanization": "non6 zaon6 he5 ghe6 gho6 kaon5 teq7 le6 va0",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "侬",
          "romanization": "non6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "上",
          "romanization": "zaon6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "海",
          "romanization": "he5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        },
        {
          "character": "闲",
          "romanization": "ghe6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "话",
          "romanization": "gho6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "讲",
          "romanization": "kaon5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        },
        {
          "character": "得",
          "romanization": "teq7",
          "tone": 7,
          "tone_name": "阴入",
          "pitch": 55
        },
        {
          "character": "来",
          "romanization": "le6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "伐",
          "romanization": "va0",
          "tone": 0,
          "tone_name": "轻声",
          "pitch": null
        }
      ],
      "sandhi_pitch": null,
      "meaning": "你会说上海话吗？",
      "usage_note": "询问对方会不会说上海话。“讲得来”表示“会说、说得来”。上海闲话就是上海话。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p13.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary 例句“儂上海閒話講得來𠲎？”标注为 6non+6zaon he+6ghe gho+5kaon teq+6le+0va。"
      },
      "sources": [
        "https://en.wiktionary.org/wiki/%E4%B8%8A%E6%B5%B7%E9%96%92%E8%A9%B1",
        "https://en.wiktionary.org/wiki/%E8%AC%9B",
        "https://en.wiktionary.org/wiki/%E5%BE%97%E4%BE%86",
        "https://en.wiktionary.org/wiki/%E4%BE%86",
        "https://en.wikipedia.org/wiki/Shanghainese#Common_words_and_phrases"
      ]
    },
    {
      "id": "p14",
      "theme_id": "t3",
      "theme": "认识与沟通",
      "characters": "阿拉勿懂。",
      "romanization": "aq7 laq8 veq8 ton5",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "阿",
          "romanization": "aq7",
          "tone": 7,
          "tone_name": "阴入",
          "pitch": 55
        },
        {
          "character": "拉",
          "romanization": "laq8",
          "tone": 8,
          "tone_name": "阳入",
          "pitch": 12
        },
        {
          "character": "勿",
          "romanization": "veq8",
          "tone": 8,
          "tone_name": "阳入",
          "pitch": 12
        },
        {
          "character": "懂",
          "romanization": "ton5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        }
      ],
      "sandhi_pitch": null,
      "meaning": "我不懂。",
      "usage_note": "表示听不懂。阿拉通常表示“我们”，但也可以用来指“我”，这里就是“我”的意思；说“我勿懂”也可以。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p14.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary 例句“阿拉勿懂。”标注为 7aq laq&8veq&5ton，释义为 I don't understand。"
      },
      "sources": [
        "https://en.wiktionary.org/wiki/%E6%87%82",
        "https://en.wiktionary.org/wiki/%E9%98%BF%E6%8B%89",
        "https://en.wikipedia.org/wiki/Shanghainese#Common_words_and_phrases"
      ]
    },
    {
      "id": "p15",
      "theme_id": "t3",
      "theme": "认识与沟通",
      "characters": "哪能读法？",
      "romanization": "na6 nen6 doq8 faq7",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "哪",
          "romanization": "na6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "能",
          "romanization": "nen6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "读",
          "romanization": "doq8",
          "tone": 8,
          "tone_name": "阳入",
          "pitch": 12
        },
        {
          "character": "法",
          "romanization": "faq7",
          "tone": 7,
          "tone_name": "阴入",
          "pitch": 55
        }
      ],
      "sandhi_pitch": null,
      "meaning": "怎么读？",
      "usage_note": "请对方告诉你某个字或词怎么读。哪能相当于普通话的“怎么”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p15.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary 例句“哪能讀法？”标注为 6na nen6&8doq faq7。"
      },
      "sources": [
        "https://en.wiktionary.org/wiki/%E6%B3%95",
        "https://en.wiktionary.org/wiki/%E5%93%AA%E8%83%BD",
        "https://en.wiktionary.org/wiki/%E8%AE%80"
      ]
    },
    {
      "id": "p16",
      "theme_id": "t4",
      "theme": "购物与饮食",
      "characters": "几钿？",
      "romanization": "ci5 di6",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "几",
          "romanization": "ci5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        },
        {
          "character": "钿",
          "romanization": "di6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        }
      ],
      "sandhi_pitch": null,
      "meaning": "多少钱？",
      "usage_note": "买东西时询问价格。几钿相当于普通话的“多少钱”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p16.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary 幾鈿：sh:5ci di；鈿：6di；Wikivoyage 上海话：ci5 di6。"
      },
      "sources": [
        "https://en.wiktionary.org/wiki/%E5%B9%BE%E9%88%BF",
        "https://en.wiktionary.org/wiki/%E5%B9%BE",
        "https://en.wiktionary.org/wiki/%E9%88%BF",
        "https://en.wikivoyage.org/wiki/Shanghainese_phrasebook",
        "https://en.wikipedia.org/wiki/Shanghainese#Common_words_and_phrases"
      ]
    },
    {
      "id": "p17",
      "theme_id": "t4",
      "theme": "购物与饮食",
      "characters": "我要……",
      "romanization": "ngu6 iau5",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "我",
          "romanization": "ngu6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "要",
          "romanization": "iau5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        }
      ],
      "sandhi_pitch": null,
      "meaning": "我要……",
      "usage_note": "点菜或买东西时使用，后面接想要的东西，例如“我要一杯茶”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p17.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wikivoyage 上海话：ngu6 iau5；“要”表示想要时 Wiktionary 读 5iau。"
      },
      "sources": [
        "https://en.wikivoyage.org/wiki/Shanghainese_phrasebook",
        "https://en.wiktionary.org/wiki/%E6%88%91",
        "https://en.wiktionary.org/wiki/%E8%A6%81"
      ]
    },
    {
      "id": "p18",
      "theme_id": "t4",
      "theme": "购物与饮食",
      "characters": "忒贵勒。",
      "romanization": "theq7 ciu5 leq8",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "忒",
          "romanization": "theq7",
          "tone": 7,
          "tone_name": "阴入",
          "pitch": 55
        },
        {
          "character": "贵",
          "romanization": "ciu5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        },
        {
          "character": "勒",
          "romanization": "leq8",
          "tone": 8,
          "tone_name": "阳入",
          "pitch": 12
        }
      ],
      "sandhi_pitch": null,
      "meaning": "太贵了。",
      "usage_note": "觉得价格太高时说。忒相当于普通话的“太”，勒在这里相当于句末的“了”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p18.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wikivoyage 上海话：忒贵勒 theq7 ciu5 leq8。"
      },
      "sources": [
        "https://en.wikivoyage.org/wiki/Shanghainese_phrasebook",
        "https://en.wiktionary.org/wiki/%E5%BF%92",
        "https://en.wiktionary.org/wiki/%E8%B2%B4",
        "https://en.wiktionary.org/wiki/%E5%8B%92"
      ]
    },
    {
      "id": "p19",
      "theme_id": "t4",
      "theme": "购物与饮食",
      "characters": "麻烦侬畀我看看菜单。",
      "romanization": "mo6 ve6 non6 peq7 ngu6 khoe5 khoe5 tshe5 te1",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "麻",
          "romanization": "mo6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "烦",
          "romanization": "ve6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "侬",
          "romanization": "non6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "畀",
          "romanization": "peq7",
          "tone": 7,
          "tone_name": "阴入",
          "pitch": 55
        },
        {
          "character": "我",
          "romanization": "ngu6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "看",
          "romanization": "khoe5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        },
        {
          "character": "看",
          "romanization": "khoe5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        },
        {
          "character": "菜",
          "romanization": "tshe5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        },
        {
          "character": "单",
          "romanization": "te1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "麻烦你给我看看菜单。",
      "usage_note": "在饭店请服务员拿菜单时的礼貌说法。畀表示“给”，看看表示“看一看”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p19.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wikivoyage 上海话：mo6 ve6 nong6 peq7 ngu6 khoe5 khoe5 tshe5 te1（nong 即吴语学堂拼音的 non）。畀在吴语中读 7peq。"
      },
      "sources": [
        "https://en.wikivoyage.org/wiki/Shanghainese_phrasebook",
        "https://en.wiktionary.org/wiki/%E9%BA%BB%E7%85%A9",
        "https://en.wiktionary.org/wiki/%E7%95%80",
        "https://en.wiktionary.org/wiki/%E7%9C%8B",
        "https://en.wiktionary.org/wiki/%E8%8F%9C%E5%96%AE"
      ]
    },
    {
      "id": "p20",
      "theme_id": "t4",
      "theme": "购物与饮食",
      "characters": "结账，谢谢。",
      "romanization": "ciq7 tsan5 zhia6 zhia6",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "结",
          "romanization": "ciq7",
          "tone": 7,
          "tone_name": "阴入",
          "pitch": 55
        },
        {
          "character": "账",
          "romanization": "tsan5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        },
        {
          "character": "谢",
          "romanization": "zhia6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "谢",
          "romanization": "zhia6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        }
      ],
      "sandhi_pitch": null,
      "meaning": "结账，谢谢。",
      "usage_note": "吃完饭或购物后请对方结账。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p20.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "結：7ciq；賬：5tsan；谢谢：6zhia zhia。Wikivoyage 写作“结帐，谢谢”，上海话标为 ciq7 tsan6，其中 tsan6 与 Wiktionary 的本调 5tsan 不符，按 Wiktionary 单字本调标为 tsan5。"
      },
      "sources": [
        "https://en.wikivoyage.org/wiki/Shanghainese_phrasebook",
        "https://en.wiktionary.org/wiki/%E7%B5%90",
        "https://en.wiktionary.org/wiki/%E8%B3%AC",
        "https://en.wiktionary.org/wiki/%E8%AC%9D%E8%AC%9D"
      ]
    },
    {
      "id": "p21",
      "theme_id": "t5",
      "theme": "出行与问路",
      "characters": "请问",
      "romanization": "chin5 men6",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "请",
          "romanization": "chin5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        },
        {
          "character": "问",
          "romanization": "men6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        }
      ],
      "sandhi_pitch": null,
      "meaning": "请问",
      "usage_note": "向陌生人问路或打听事情前的礼貌用语。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p21.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary 請問：sh:5chin men,5chin+6men；問：6men。"
      },
      "sources": [
        "https://en.wiktionary.org/wiki/%E8%AB%8B%E5%95%8F",
        "https://en.wiktionary.org/wiki/%E8%AB%8B",
        "https://en.wiktionary.org/wiki/%E5%95%8F"
      ]
    },
    {
      "id": "p22",
      "theme_id": "t5",
      "theme": "出行与问路",
      "characters": "汏手间辣辣何里垯？",
      "romanization": "da6 seu5 ke1 laq8 laq8 gha6 li6 taq7",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "汏",
          "romanization": "da6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "手",
          "romanization": "seu5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        },
        {
          "character": "间",
          "romanization": "ke1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 53
        },
        {
          "character": "辣",
          "romanization": "laq8",
          "tone": 8,
          "tone_name": "阳入",
          "pitch": 12
        },
        {
          "character": "辣",
          "romanization": "laq8",
          "tone": 8,
          "tone_name": "阳入",
          "pitch": 12
        },
        {
          "character": "何",
          "romanization": "gha6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "里",
          "romanization": "li6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "垯",
          "romanization": "taq7",
          "tone": 7,
          "tone_name": "阴入",
          "pitch": 55
        }
      ],
      "sandhi_pitch": null,
      "meaning": "洗手间在哪里？",
      "usage_note": "询问洗手间在哪里。汏手间是洗手间，辣辣表示“在”，何里垯表示“哪里”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p22.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wikipedia 写作 da-seu-ké laq-laq gha-li-taq；汏手 sh:6da+5seu；洗手間 sh:5shi seu ke；辣 8laq；阿裡 6gha li；墶 7taq。"
      },
      "sources": [
        "https://en.wikipedia.org/wiki/Shanghainese#Common_words_and_phrases",
        "https://en.wiktionary.org/wiki/%E6%B1%8F",
        "https://en.wiktionary.org/wiki/%E6%B1%8F%E6%89%8B",
        "https://en.wiktionary.org/wiki/%E6%89%8B",
        "https://en.wiktionary.org/wiki/%E9%96%93",
        "https://en.wiktionary.org/wiki/%E8%BE%A3",
        "https://en.wiktionary.org/wiki/%E5%9E%83%E5%9E%83",
        "https://en.wiktionary.org/wiki/%E9%98%BF%E8%A3%A1",
        "https://en.wiktionary.org/wiki/%E9%87%8C",
        "https://en.wiktionary.org/wiki/%E5%A2%B6"
      ]
    },
    {
      "id": "p23",
      "theme_id": "t5",
      "theme": "出行与问路",
      "characters": "我哪能去……？",
      "romanization": "ngu6 na6 nen6 chi5",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "我",
          "romanization": "ngu6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "哪",
          "romanization": "na6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "能",
          "romanization": "nen6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "去",
          "romanization": "chi5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        }
      ],
      "sandhi_pitch": null,
      "meaning": "我怎么去……？",
      "usage_note": "问路时使用，后面接要去的地方，例如“我哪能去外滩？”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p23.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wikivoyage 上海话：我哪能去 ngu6 na6 nen6 chi5。"
      },
      "sources": [
        "https://en.wikivoyage.org/wiki/Shanghainese_phrasebook",
        "https://en.wiktionary.org/wiki/%E6%88%91",
        "https://en.wiktionary.org/wiki/%E5%93%AA%E8%83%BD",
        "https://en.wiktionary.org/wiki/%E5%8E%BB"
      ]
    },
    {
      "id": "p24",
      "theme_id": "t5",
      "theme": "出行与问路",
      "characters": "一直走",
      "romanization": "iq7 zeq8 tseu5",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "一",
          "romanization": "iq7",
          "tone": 7,
          "tone_name": "阴入",
          "pitch": 55
        },
        {
          "character": "直",
          "romanization": "zeq8",
          "tone": 8,
          "tone_name": "阳入",
          "pitch": 12
        },
        {
          "character": "走",
          "romanization": "tseu5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        }
      ],
      "sandhi_pitch": null,
      "meaning": "一直走",
      "usage_note": "别人指路时常用，表示沿着这条路一直往前走。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p24.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wikivoyage 上海话：iq7 zeq8 tseu5；一直 sh:7iq zeq8。"
      },
      "sources": [
        "https://en.wikivoyage.org/wiki/Shanghainese_phrasebook",
        "https://en.wiktionary.org/wiki/%E4%B8%80%E7%9B%B4",
        "https://en.wiktionary.org/wiki/%E7%9B%B4",
        "https://en.wiktionary.org/wiki/%E8%B5%B0"
      ]
    },
    {
      "id": "p25",
      "theme_id": "t5",
      "theme": "出行与问路",
      "characters": "我勿认得路勒。",
      "romanization": "ngu6 veq8 gnin6 teq7 lu6 leq8",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "我",
          "romanization": "ngu6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "勿",
          "romanization": "veq8",
          "tone": 8,
          "tone_name": "阳入",
          "pitch": 12
        },
        {
          "character": "认",
          "romanization": "gnin6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "得",
          "romanization": "teq7",
          "tone": 7,
          "tone_name": "阴入",
          "pitch": 55
        },
        {
          "character": "路",
          "romanization": "lu6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "勒",
          "romanization": "leq8",
          "tone": 8,
          "tone_name": "阳入",
          "pitch": 12
        }
      ],
      "sandhi_pitch": null,
      "meaning": "我迷路了。",
      "usage_note": "迷路时说，意思是不认识路。认得相当于“认识”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p25.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wikivoyage 原文写作“我弗认得路勒” ngu6 veq8 gnin6 teq7 lu6 leq8；按统一用字改为“勿”，读音相同。"
      },
      "sources": [
        "https://en.wikivoyage.org/wiki/Shanghainese_phrasebook",
        "https://en.wiktionary.org/wiki/%E6%88%91",
        "https://en.wiktionary.org/wiki/%E5%8B%BF",
        "https://en.wiktionary.org/wiki/%E8%AA%8D%E5%BE%97",
        "https://en.wiktionary.org/wiki/%E8%B7%AF",
        "https://en.wiktionary.org/wiki/%E5%8B%92"
      ]
    },
    {
      "id": "p26",
      "theme_id": "t6",
      "theme": "日常交流与求助",
      "characters": "现在几点钟？",
      "romanization": "yi6 ze6 ci5 ti5 tson1",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "现",
          "romanization": "yi6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "在",
          "romanization": "ze6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "几",
          "romanization": "ci5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        },
        {
          "character": "点",
          "romanization": "ti5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        },
        {
          "character": "钟",
          "romanization": "tson1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "现在几点了？",
      "usage_note": "询问现在的时间。几点钟相当于“几点”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p26.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wikipedia：yi-ze ci-ti-tsón；現在 sh:6yi ze；幾點鐘 sh:5ci ti5 tson1。"
      },
      "sources": [
        "https://en.wikipedia.org/wiki/Shanghainese#Common_words_and_phrases",
        "https://en.wiktionary.org/wiki/%E7%8F%BE%E5%9C%A8",
        "https://en.wiktionary.org/wiki/%E5%9C%A8",
        "https://en.wiktionary.org/wiki/%E5%B9%BE%E9%BB%9E%E9%90%98",
        "https://en.wiktionary.org/wiki/%E5%B9%BE",
        "https://en.wiktionary.org/wiki/%E9%BB%9E",
        "https://en.wiktionary.org/wiki/%E9%90%98"
      ]
    },
    {
      "id": "p27",
      "theme_id": "t6",
      "theme": "日常交流与求助",
      "characters": "侬住辣啥地方？",
      "romanization": "non6 zy6 laq8 sa5 di6 faon1",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "侬",
          "romanization": "non6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "住",
          "romanization": "zy6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "辣",
          "romanization": "laq8",
          "tone": 8,
          "tone_name": "阳入",
          "pitch": 12
        },
        {
          "character": "啥",
          "romanization": "sa5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        },
        {
          "character": "地",
          "romanization": "di6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "方",
          "romanization": "faon1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 53
        }
      ],
      "sandhi_pitch": null,
      "meaning": "你住在哪里？",
      "usage_note": "询问对方住在哪里。辣在这里表示“在”，啥地方表示“哪里”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p27.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary 例句“儂住辣啥地方？”标注为 6non&6zy laq&5sa di faon；地方 sh:6di faon1。"
      },
      "sources": [
        "https://en.wiktionary.org/wiki/%E5%95%A5%E5%9C%B0%E6%96%B9",
        "https://en.wiktionary.org/wiki/%E4%BD%8F",
        "https://en.wiktionary.org/wiki/%E8%BE%A3",
        "https://en.wiktionary.org/wiki/%E5%9C%B0%E6%96%B9",
        "https://en.wiktionary.org/wiki/%E5%9C%B0",
        "https://en.wiktionary.org/wiki/%E6%96%B9"
      ]
    },
    {
      "id": "p28",
      "theme_id": "t6",
      "theme": "日常交流与求助",
      "characters": "我要侬帮忙。",
      "romanization": "ngu6 iau5 non6 paon1 maon6",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "我",
          "romanization": "ngu6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "要",
          "romanization": "iau5",
          "tone": 5,
          "tone_name": "阴去",
          "pitch": 334
        },
        {
          "character": "侬",
          "romanization": "non6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "帮",
          "romanization": "paon1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 53
        },
        {
          "character": "忙",
          "romanization": "maon6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        }
      ],
      "sandhi_pitch": null,
      "meaning": "我需要你帮忙。",
      "usage_note": "需要别人帮助时说。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p28.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wikivoyage 上海话：ngu6 iau5 nong2 paon1 maon6，其中 nong2 与 Wiktionary 儂 6non 不符，按 Wiktionary 标为 non6。"
      },
      "sources": [
        "https://en.wikivoyage.org/wiki/Shanghainese_phrasebook",
        "https://en.wiktionary.org/wiki/%E6%88%91",
        "https://en.wiktionary.org/wiki/%E8%A6%81",
        "https://en.wiktionary.org/wiki/%E5%84%82",
        "https://en.wiktionary.org/wiki/%E5%B9%AB%E5%BF%99"
      ]
    },
    {
      "id": "p29",
      "theme_id": "t6",
      "theme": "日常交流与求助",
      "characters": "侬坐一歇。",
      "romanization": "non6 zu6 iq7 shiq7",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "侬",
          "romanization": "non6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "坐",
          "romanization": "zu6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "一",
          "romanization": "iq7",
          "tone": 7,
          "tone_name": "阴入",
          "pitch": 55
        },
        {
          "character": "歇",
          "romanization": "shiq7",
          "tone": 7,
          "tone_name": "阴入",
          "pitch": 55
        }
      ],
      "sandhi_pitch": null,
      "meaning": "你坐一会儿。",
      "usage_note": "请客人坐下稍等时说。一歇表示“一会儿”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p29.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary 例句“儂坐一歇。”标注为 6non&6zu&7iq shiq；歇 sh:7shiq。词条“一歇”写作 7iq shi，按例句和“歇”的入声读音标为 shiq7。"
      },
      "sources": [
        "https://en.wiktionary.org/wiki/%E4%B8%80%E6%AD%87",
        "https://en.wiktionary.org/wiki/%E5%9D%90",
        "https://en.wiktionary.org/wiki/%E6%AD%87"
      ]
    },
    {
      "id": "p30",
      "theme_id": "t6",
      "theme": "日常交流与求助",
      "characters": "我先跑了。",
      "romanization": "ngu6 shi1 bau6 leq8",
      "tone_type": "citation",
      "syllables": [
        {
          "character": "我",
          "romanization": "ngu6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "先",
          "romanization": "shi1",
          "tone": 1,
          "tone_name": "阴平",
          "pitch": 53
        },
        {
          "character": "跑",
          "romanization": "bau6",
          "tone": 6,
          "tone_name": "阳去",
          "pitch": 113
        },
        {
          "character": "了",
          "romanization": "leq8",
          "tone": 8,
          "tone_name": "阳入",
          "pitch": 12
        }
      ],
      "sandhi_pitch": null,
      "meaning": "我先走了。",
      "usage_note": "告别时说，表示自己先走了。跑在上海话里可以表示“走”。",
      "audio": {
        "status": "ready",
        "normal_path": "audio/phrases/p30.mp3",
        "label": "AI 合成语音"
      },
      "verification": {
        "status": "verified",
        "note": "Wiktionary 例句“我先跑了。”标注为 6ngu&1shi+6bau leq。"
      },
      "sources": [
        "https://en.wiktionary.org/wiki/%E8%B7%91",
        "https://en.wiktionary.org/wiki/%E6%88%91",
        "https://en.wiktionary.org/wiki/%E5%85%88",
        "https://en.wiktionary.org/wiki/%E4%BA%86"
      ]
    }
  ],
  "lessons": [
    {
      "id": "l1",
      "title": "拼音入门",
      "subtitle": "吴语学堂拼音与普通话拼音的区别",
      "intro": "本课程使用吴语学堂拼音（Wugniu）。声调在每个音节后面用数字标出：1 阴平、5 阴去、6 阳去、7 阴入、8 阳入、0 轻声。这些数字表示声调类别，不是普通话的声调，也不是音高数值。音节末尾的 q 表示喉塞音。",
      "table": {
        "head": [
          "吴语学堂拼音",
          "读音接近普通话拼音",
          "例字"
        ],
        "rows": [
          [
            "p / t / k",
            "b / d / g",
            "低 ti1"
          ],
          [
            "ph / th / kh",
            "p / t / k",
            "客气 khaq7 chi5"
          ],
          [
            "b / d / g",
            "浊音，普通话没有",
            "地 di6"
          ],
          [
            "ts / tsh",
            "z / c",
            "再会 tse1 we6"
          ],
          [
            "c / ch / sh",
            "j / q / x",
            "几 ci5"
          ],
          [
            "z / zh / v / j",
            "浊音",
            "谢谢 zhia6 zhia6"
          ],
          [
            "ng",
            "舌根鼻音 /ŋ/",
            "我 ngu6"
          ]
        ]
      },
      "examples": [
        [
          "低",
          "ti1",
          "阴平"
        ],
        [
          "我",
          "ngu6",
          "阳去"
        ],
        [
          "谢谢",
          "zhia6 zhia6",
          "阳去"
        ]
      ],
      "tip": "最容易出错的是 p、t、k：吴语学堂拼音的 p 读起来像普通话的 b，而 ph 才像普通话的 p。看到 b、d、g 时，要读成浊音。",
      "drill": [
        {
          "prompt": "吴语学堂拼音的 p 读音接近普通话拼音的哪个声母？",
          "show": "p",
          "options": [
            "b",
            "p",
            "m",
            "f"
          ],
          "answer": 0,
          "explain": "吴语学堂拼音 p 不送气，接近普通话拼音 b。"
        },
        {
          "prompt": "吴语学堂拼音的 th 读音接近普通话拼音的哪个声母？",
          "show": "th",
          "options": [
            "d",
            "t",
            "n",
            "l"
          ],
          "answer": 1,
          "explain": "th 送气，接近普通话拼音 t。"
        },
        {
          "prompt": "“我 ngu6”开头的 ng 是什么音？",
          "show": "ngu6",
          "options": [
            "舌根鼻音 /ŋ/",
            "普通话的 n",
            "不发音",
            "普通话的 w"
          ],
          "answer": 0,
          "explain": "ng 是舌根鼻音 /ŋ/，和英语 sing 结尾的音相同。"
        },
        {
          "prompt": "音节末尾的 q 表示什么？",
          "show": "chiq7",
          "options": [
            "喉塞音，短促收住",
            "读出 k 的尾音",
            "表示轻声",
            "表示要拖长"
          ],
          "answer": 0,
          "explain": "q 表示喉塞音，是入声字的标志，不要把 q 读出来。"
        },
        {
          "prompt": "吴语学堂拼音的 b、d、g 是什么音？",
          "show": "di6",
          "options": [
            "浊音",
            "送气清音",
            "和普通话 b、d、g 完全一样",
            "鼻音"
          ],
          "answer": 0,
          "explain": "b、d、g 是浊音，普通话里没有对应的声母。"
        },
        {
          "listen": "audio/lessons/ngu6.mp3",
          "prompt": "听一听，听到的是哪个例字？",
          "options": [
            "我 ngu6",
            "低 ti1",
            "谢谢 zhia6 zhia6",
            "再会 tse1 we6"
          ],
          "answer": 0,
          "explain": "听到的是“我 ngu6”，开头是舌根鼻音 ng。"
        },
        {
          "listen": "audio/lessons/zhia.mp3",
          "prompt": "听一听，听到的是哪个例字？",
          "options": [
            "低 ti1",
            "谢谢 zhia6 zhia6",
            "我 ngu6",
            "侬好 non6 hau5"
          ],
          "answer": 1,
          "explain": "听到的是“谢谢 zhia6 zhia6”。"
        }
      ]
    },
    {
      "id": "l2",
      "title": "五个声调",
      "subtitle": "上海话的五个声调与普通话对比",
      "intro": "中派、新派上海话有五个声调。下面的音高用 1–5 表示，1 最低，5 最高。",
      "tones": [
        {
          "name": "阴平",
          "num": 1,
          "pitch": 53,
          "shape": "高降",
          "example": "低 ti1",
          "compare": "像普通话第四声（51），但下降得没有那么低"
        },
        {
          "name": "阴去",
          "num": 5,
          "pitch": 334,
          "shape": "中升",
          "example": "底 ti5",
          "compare": "像普通话第二声（35），但从中间起，只略微上升"
        },
        {
          "name": "阳去",
          "num": 6,
          "pitch": 113,
          "shape": "低升",
          "example": "地 di6",
          "compare": "起点低，像普通话第三声，但没有先降后升的曲折"
        },
        {
          "name": "阴入",
          "num": 7,
          "pitch": 55,
          "shape": "短高",
          "example": "跌 tiq7",
          "compare": "普通话没有对应的声调"
        },
        {
          "name": "阳入",
          "num": 8,
          "pitch": 12,
          "shape": "短低",
          "example": "碟 diq8",
          "compare": "普通话没有对应的声调"
        }
      ],
      "mandarin": [
        [
          "第一声",
          55,
          "妈 mā"
        ],
        [
          "第二声",
          35,
          "麻 má"
        ],
        [
          "第三声",
          214,
          "马 mǎ"
        ],
        [
          "第四声",
          51,
          "骂 mà"
        ]
      ],
      "examples": [
        [
          "低",
          "ti1",
          "阴平 53"
        ],
        [
          "底",
          "ti5",
          "阴去 334"
        ],
        [
          "地",
          "di6",
          "阳去 113"
        ],
        [
          "跌",
          "tiq7",
          "阴入 55"
        ],
        [
          "碟",
          "diq8",
          "阳入 12"
        ]
      ],
      "tip": "名称相同不代表调值相同：上海话的阴平是降调，而普通话的阴平（第一声）是高平调。声调数字 1、5、6、7、8 是类别编号，不要按普通话的声调去读。",
      "drill": [
        {
          "prompt": "上海话的阴平（ti1）是怎样的调？",
          "show": "低 ti1",
          "options": [
            "高降调 53",
            "高平调 55",
            "低升调 113",
            "短促的入声"
          ],
          "answer": 0,
          "explain": "上海话阴平是高降调 53，和普通话高平的第一声不同。"
        },
        {
          "prompt": "“底 ti5”是哪个声调？",
          "show": "底 ti5",
          "options": [
            "阴平",
            "阴去",
            "阳去",
            "阴入"
          ],
          "answer": 1,
          "explain": "数字 5 表示阴去，中升 334。"
        },
        {
          "prompt": "“地 di6”是哪个声调？",
          "show": "地 di6",
          "options": [
            "阴去",
            "阳去",
            "阳入",
            "阴平"
          ],
          "answer": 1,
          "explain": "数字 6 表示阳去，低升 113。"
        },
        {
          "prompt": "哪个声调的音高是 334？",
          "show": "334",
          "options": [
            "阴平",
            "阴去",
            "阳去",
            "阳入"
          ],
          "answer": 1,
          "explain": "阴去 334，从中间略微上升。"
        },
        {
          "prompt": "上海话一共有几个声调（中派、新派）？",
          "show": "？",
          "options": [
            "四个",
            "五个",
            "六个",
            "八个"
          ],
          "answer": 1,
          "explain": "中派、新派上海话有五个声调：阴平、阴去、阳去、阴入、阳入。"
        },
        {
          "listen": "audio/lessons/tiq7.mp3",
          "prompt": "听一听，听到的是哪个例字？",
          "options": [
            "低 ti1",
            "底 ti5",
            "跌 tiq7",
            "地 di6"
          ],
          "answer": 2,
          "explain": "听到的是“跌 tiq7”，阴入，短促收住。"
        },
        {
          "listen": "audio/lessons/diq8.mp3",
          "prompt": "听一听，听到的是哪个例字？",
          "options": [
            "碟 diq8",
            "底 ti5",
            "低 ti1",
            "地 di6"
          ],
          "answer": 0,
          "explain": "听到的是“碟 diq8”，阳入。"
        }
      ]
    },
    {
      "id": "l3",
      "title": "清浊声母",
      "subtitle": "声母的清浊与阴调、阳调",
      "intro": "上海话的声母分清音和浊音。普通话已经没有浊音声母，这是上海话的一个重要特点。一般来说，清音声母配阴调（阴平、阴去、阴入），浊音声母配阳调（阳去、阳入）。",
      "table": {
        "head": [
          "清音声母",
          "对应的浊音声母",
          "例子"
        ],
        "rows": [
          [
            "p / ph",
            "b",
            "百 paq7 · 拔 baq8"
          ],
          [
            "t / th",
            "d",
            "低 ti1 · 地 di6"
          ],
          [
            "k / kh",
            "g",
            "—"
          ],
          [
            "s / sh",
            "z / zh",
            "谢谢 zhia6"
          ],
          [
            "ts / tsh",
            "j",
            "—"
          ],
          [
            "f",
            "v",
            "饭 ve6"
          ]
        ]
      },
      "examples": [
        [
          "低",
          "ti1",
          "清声母 · 阴平"
        ],
        [
          "地",
          "di6",
          "浊声母 · 阳去"
        ],
        [
          "百",
          "paq7",
          "清声母 · 阴入"
        ],
        [
          "拔",
          "baq8",
          "浊声母 · 阳入"
        ]
      ],
      "tip": "看到拼音开头是 b、d、g、z、zh、v、j，或者是鼻音 m、n、ng、边音 l，通常就是阳调字，声调数字是 6 或 8。",
      "drill": [
        {
          "prompt": "“地 di6”的声母 d 是清音还是浊音？",
          "show": "地 di6",
          "options": [
            "浊音",
            "清音",
            "送气音",
            "鼻音"
          ],
          "answer": 0,
          "explain": "d 是浊音，所以“地”读阳去。"
        },
        {
          "prompt": "浊音声母的字一般读哪一类声调？",
          "show": "b d g z v",
          "options": [
            "阳调（6、8）",
            "阴调（1、5、7）",
            "只有轻声",
            "和声母无关"
          ],
          "answer": 0,
          "explain": "浊音声母配阳调：阳去 6 和阳入 8。"
        },
        {
          "prompt": "“饭 ve6”的声母 v 是清音还是浊音？",
          "show": "饭 ve6",
          "options": [
            "浊音",
            "清音",
            "和 f 相同",
            "喉塞音"
          ],
          "answer": 0,
          "explain": "v 是浊音，f 是清音；“饭”读阳去 ve6。"
        },
        {
          "prompt": "下面哪个是清音声母？",
          "show": "?",
          "options": [
            "kh",
            "g",
            "zh",
            "v"
          ],
          "answer": 0,
          "explain": "kh 是送气清音；g、zh、v 都是浊音。"
        },
        {
          "prompt": "“拔 baq8”为什么是阳入？",
          "show": "拔 baq8",
          "options": [
            "声母 b 是浊音，而且是入声",
            "因为它是降调",
            "因为它读轻声",
            "因为它不是入声"
          ],
          "answer": 0,
          "explain": "浊音声母加喉塞音尾，就是阳入 8。"
        },
        {
          "listen": "audio/lessons/paq7.mp3",
          "prompt": "听一听，听到的是哪个例字？",
          "options": [
            "地 di6",
            "百 paq7",
            "低 ti1",
            "拔 baq8"
          ],
          "answer": 1,
          "explain": "听到的是“百 paq7”，清声母，阴入。"
        },
        {
          "listen": "audio/lessons/baq8.mp3",
          "prompt": "听一听，听到的是哪个例字？",
          "options": [
            "百 paq7",
            "低 ti1",
            "拔 baq8",
            "地 di6"
          ],
          "answer": 2,
          "explain": "听到的是“拔 baq8”，浊声母，阳入。"
        }
      ]
    },
    {
      "id": "l4",
      "title": "上海话的入声",
      "subtitle": "短促收住，喉头一停",
      "intro": "入声字很短，结尾时声门关闭，形成一个喉塞音 /ʔ/，拼音用末尾的 q 表示。普通话已经没有入声，原来的入声字分散到了普通话的四个声调里。",
      "examples": [
        [
          "跌",
          "tiq7",
          "阴入 55 · 短而高"
        ],
        [
          "碟",
          "diq8",
          "阳入 12 · 短而低"
        ],
        [
          "低",
          "ti1",
          "阴平 53 · 不是入声"
        ],
        [
          "百",
          "paq7",
          "阴入 55"
        ],
        [
          "拔",
          "baq8",
          "阳入 12"
        ]
      ],
      "tip": "读入声时要短促收住，喉头一停。不要把 q 读成 k，也不要在后面加一个元音。比较“低 ti1”和“跌 tiq7”：前者可以拖长，后者一下子停住。",
      "drill": [
        {
          "prompt": "哪个字是入声？",
          "show": "低 ti1 · 跌 tiq7 · 底 ti5",
          "options": [
            "跌 tiq7",
            "低 ti1",
            "底 ti5",
            "都不是"
          ],
          "answer": 0,
          "explain": "跌 tiq7 末尾有 q，是阴入。"
        },
        {
          "prompt": "入声字的结尾是什么？",
          "show": "q",
          "options": [
            "喉塞音，短促收住",
            "鼻音 n",
            "拖长的元音",
            "卷舌音"
          ],
          "answer": 0,
          "explain": "入声以喉塞音收尾，短促收住，喉头一停。"
        },
        {
          "prompt": "“碟 diq8”是哪个声调？",
          "show": "碟 diq8",
          "options": [
            "阳入",
            "阴入",
            "阳去",
            "阴去"
          ],
          "answer": 0,
          "explain": "浊声母 d 加 q，是阳入 8，短而低。"
        },
        {
          "prompt": "下面哪个不是入声字？",
          "show": "?",
          "options": [
            "地 di6",
            "吃 chiq7",
            "勿 veq8",
            "一 iq7"
          ],
          "answer": 0,
          "explain": "地 di6 没有 q，是阳去；其余都有 q，是入声。"
        },
        {
          "prompt": "普通话有没有入声？",
          "show": "普通话",
          "options": [
            "没有，入声字分散到四个声调里",
            "有，和上海话一样",
            "只有北方有",
            "只有轻声算入声"
          ],
          "answer": 0,
          "explain": "普通话没有入声，这是上海话需要特别练习的地方。"
        },
        {
          "listen": "audio/lessons/tiq7.mp3",
          "prompt": "听一听，听到的是入声字吗？选出听到的字。",
          "options": [
            "跌 tiq7",
            "低 ti1",
            "底 ti5",
            "地 di6"
          ],
          "answer": 0,
          "explain": "听到的是“跌 tiq7”，入声，短促收住。"
        },
        {
          "listen": "audio/lessons/di1.mp3",
          "prompt": "听一听，听到的是哪个例字？",
          "options": [
            "跌 tiq7",
            "碟 diq8",
            "低 ti1",
            "拔 baq8"
          ],
          "answer": 2,
          "explain": "听到的是“低 ti1”，阴平，不是入声。"
        }
      ]
    },
    {
      "id": "l5",
      "title": "连读变调",
      "subtitle": "字连起来读，声调会变",
      "intro": "上海话连起来说的时候，声调变化很多。很多词语由第一个字决定整个词的声调走向，这叫前字主导的连读变调。例如“再会”单字调是 tse1 we6，连起来读的音高是 55–21。",
      "table": {
        "head": [
          "词语",
          "单字调",
          "连读音高"
        ],
        "rows": [
          [
            "侬好",
            "non6 hau5",
            "33–34"
          ],
          [
            "再会",
            "tse1 we6",
            "55–21"
          ],
          [
            "谢谢侬",
            "zhia6 zhia6 non6",
            "22–55–21"
          ],
          [
            "对勿起",
            "te5 veq8 chi5",
            "33–55–21"
          ]
        ]
      },
      "examples": [
        [
          "再会",
          "tse1 we6",
          "连读 55–21"
        ],
        [
          "侬好",
          "non6 hau5",
          "连读 33–34"
        ]
      ],
      "tip": "本课程短句下面标注的是单字调（本调），方便查每个字的声调类别。实际说话时的音高会连读变化，请以录音为准。有些短语则由后面的字主导。",
      "drill": [
        {
          "prompt": "“再会”的单字调是 tse1 we6，连读音高是多少？",
          "show": "再会",
          "options": [
            "55–21",
            "53–113",
            "33–34",
            "11–24"
          ],
          "answer": 0,
          "explain": "再会连读为 55–21，由第一个字的阴平决定。"
        },
        {
          "prompt": "上海话词语的连读变调，多数由哪个字决定整个词的走向？",
          "show": "连读",
          "options": [
            "第一个字",
            "最后一个字",
            "中间的字",
            "不变调"
          ],
          "answer": 0,
          "explain": "多数词语是前字主导的连读变调。"
        },
        {
          "prompt": "短句下面的“non6 hau5”标注的是什么？",
          "show": "non6 hau5",
          "options": [
            "单字调（本调）",
            "连读后的实际音高",
            "普通话声调",
            "轻声"
          ],
          "answer": 0,
          "explain": "课程标注的是单字调，连读音高另外列出。"
        },
        {
          "prompt": "“侬好”的连读音高是多少？",
          "show": "侬好",
          "options": [
            "33–34",
            "55–21",
            "113–334",
            "12–55"
          ],
          "answer": 0,
          "explain": "侬好连读为 33–34。"
        },
        {
          "prompt": "为什么实际说话和单字调听起来不一样？",
          "show": "?",
          "options": [
            "因为连读时声调会变化",
            "因为录音错误",
            "因为上海话没有声调",
            "因为拼音写错了"
          ],
          "answer": 0,
          "explain": "上海话连读变调很普遍，单字调和连读音高不同是正常的。"
        },
        {
          "listen": "audio/lessons/tsewe.mp3",
          "prompt": "听一听，听到的是哪个词？",
          "options": [
            "侬好 non6 hau5",
            "再会 tse1 we6",
            "谢谢 zhia6 zhia6",
            "我 ngu6"
          ],
          "answer": 1,
          "explain": "听到的是“再会 tse1 we6”。"
        },
        {
          "listen": "audio/lessons/nonhau.mp3",
          "prompt": "听一听，听到的是哪个词？",
          "options": [
            "再会 tse1 we6",
            "谢谢 zhia6 zhia6",
            "侬好 non6 hau5",
            "低 ti1"
          ],
          "answer": 2,
          "explain": "听到的是“侬好 non6 hau5”。"
        }
      ]
    },
    {
      "id": "l6",
      "title": "发音小测",
      "subtitle": "文字练习：声调与入声",
      "intro": "综合检查前五课的内容。录音完成后，这里会加入听音辨调的练习；现在先用文字练习。",
      "examples": [
        [
          "跌",
          "tiq7",
          "阴入"
        ],
        [
          "碟",
          "diq8",
          "阳入"
        ]
      ],
      "tip": "如果有不确定的题目，可以回到前面的课程再看一遍。",
      "drill": [
        {
          "prompt": "哪个字是入声？",
          "show": "底 ti5 · 碟 diq8 · 地 di6",
          "options": [
            "碟 diq8",
            "底 ti5",
            "地 di6",
            "都是"
          ],
          "answer": 0,
          "explain": "碟 diq8 末尾有 q，是阳入。"
        },
        {
          "prompt": "“勿 veq8”是哪个声调？",
          "show": "勿 veq8",
          "options": [
            "阳入",
            "阴入",
            "阳去",
            "阴平"
          ],
          "answer": 0,
          "explain": "浊音 v 加 q，是阳入 8。"
        },
        {
          "prompt": "吴语学堂拼音的 k 读音接近普通话拼音的哪个声母？",
          "show": "k",
          "options": [
            "g",
            "k",
            "h",
            "ng"
          ],
          "answer": 0,
          "explain": "k 不送气，接近普通话拼音 g；kh 才接近普通话 k。"
        },
        {
          "prompt": "上海话阴平的调值是？",
          "show": "阴平",
          "options": [
            "53，高降",
            "55，高平",
            "334，中升",
            "12，短低"
          ],
          "answer": 0,
          "explain": "上海话阴平是高降 53。"
        },
        {
          "prompt": "“谢谢侬”的连读音高是？",
          "show": "谢谢侬",
          "options": [
            "22–55–21",
            "113–113–113",
            "55–21",
            "33–34"
          ],
          "answer": 0,
          "explain": "谢谢侬连读为 22–55–21。"
        },
        {
          "prompt": "拼音末尾的数字 0 表示什么？",
          "show": "va0",
          "options": [
            "轻声",
            "阴平",
            "入声",
            "没有读音"
          ],
          "answer": 0,
          "explain": "0 表示轻声，例如疑问语气词“伐 va0”。"
        },
        {
          "listen": "audio/phrases/p01.mp3",
          "prompt": "听一听，听到的是哪一句？",
          "options": [
            "再会",
            "侬好",
            "谢谢侬",
            "对勿起"
          ],
          "answer": 1,
          "explain": "听到的是“侬好 non6 hau5”。"
        },
        {
          "listen": "audio/phrases/p06.mp3",
          "prompt": "听一听，听到的是哪一句？",
          "options": [
            "侬好",
            "再会",
            "覅客气",
            "谢谢侬"
          ],
          "answer": 3,
          "explain": "听到的是“谢谢侬 zhia6 zhia6 non6”。"
        },
        {
          "listen": "audio/phrases/p05.mp3",
          "prompt": "听一听，听到的是哪一句？",
          "options": [
            "再会",
            "侬好",
            "请问",
            "几钿？"
          ],
          "answer": 0,
          "explain": "听到的是“再会 tse1 we6”。"
        }
      ]
    }
  ],
  "audio_credit": {
    "label": "AI 合成语音",
    "source": "CjangCjengh Shanghainese TTS",
    "license": "non-commercial"
  }
};
  if (typeof module !== "undefined" && module.exports) module.exports = DATA;
  else root.SH_DATA = DATA;
})(typeof globalThis !== "undefined" ? globalThis : this);
