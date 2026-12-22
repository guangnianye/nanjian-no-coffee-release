/*
 * 《南涧没有咖啡》官网集中配置
 * 版本、下载、地点、人物、画册、原声、反馈与分享信息均集中在这里维护。
 * 所有资源路径均为相对站点根目录的路径，兼容 GitHub Pages 项目子路径。
 */
window.NANJIAN_SITE = {
  "site": {
    "name": "南涧没有咖啡",
    "url": "https://guangnianye.github.io/nanjian-no-coffee-release/",
    "description": "《南涧没有咖啡》是一款以云南南涧为舞台的叙事游戏。用四年、十六个季度，陪一座小城等一杯自己种的咖啡。",
    "locale": "zh-CN",
    "themeColor": "#17362c",
    "repository": "https://github.com/guangnianye/nanjian-no-coffee-release"
  },
  "brand": {
    "logo": "assets/images/brand/title-logo.webp",
    "logoAlt": "南涧没有咖啡 · Nanjian Has No Coffee",
    "gameIcon": {
      "src": "assets/images/brand/game-icon.png",
      "alt": "《南涧没有咖啡》咖啡枝应用图标",
      "status": "已启用"
    }
  },
  "hero": {
    "kicker": "故事从孟远到南涧工作开始",
    "tagline": "咖啡还没有结果，关于咖啡的故事已经开始了。",
    "intro": "你叫孟远，大学刚毕业。四年时间，陪这座云南小城等一杯自己种的咖啡。"
  },
  "countyMap": {
    "eyebrow": "县城导览",
    "title": "今天没什么事，出来吗",
    "intro": "四条纵路、四条横路，围出十六个街区。点选地图上的地点，看看此刻的南涧。",
    "sourceNote": "四纵四横 · 十六个街区",
    "zones": [
      {
        "name": "普通街区",
        "box": [
          0,
          0,
          17,
          17
        ]
      },
      {
        "name": "背街住宅",
        "box": [
          21,
          0,
          34,
          17
        ]
      },
      {
        "name": "行政配套",
        "box": [
          60,
          0,
          24,
          17
        ]
      },
      {
        "name": "住宅和公交",
        "box": [
          87,
          0,
          23,
          17
        ]
      },
      {
        "name": "一中与小CBD",
        "box": [
          0,
          21,
          17,
          22
        ]
      },
      {
        "name": "工作室与咖啡",
        "box": [
          21,
          21,
          34,
          22
        ]
      },
      {
        "name": "县政府街区",
        "box": [
          60,
          21,
          24,
          22
        ]
      },
      {
        "name": "体育与白茶市集",
        "box": [
          87,
          21,
          23,
          22
        ]
      },
      {
        "name": "村口过渡街",
        "box": [
          0,
          48,
          17,
          20
        ]
      },
      {
        "name": "市井市场",
        "box": [
          21,
          48,
          34,
          20
        ]
      },
      {
        "name": "餐饮广场",
        "box": [
          60,
          48,
          24,
          20
        ]
      },
      {
        "name": "跳菜步行街",
        "box": [
          87,
          48,
          23,
          20
        ]
      },
      {
        "name": "村口生活区",
        "box": [
          0,
          73,
          17,
          16
        ]
      },
      {
        "name": "向阳坡老街",
        "box": [
          21,
          73,
          34,
          16
        ]
      },
      {
        "name": "偃月公园",
        "box": [
          60,
          73,
          24,
          16
        ]
      },
      {
        "name": "城南街区",
        "box": [
          87,
          73,
          23,
          16
        ]
      }
    ],
    "roads": [
      {
        "name": "迎宾路",
        "rect": [
          17,
          0,
          4,
          93
        ]
      },
      {
        "name": "安定路",
        "rect": [
          55,
          0,
          5,
          93
        ]
      },
      {
        "name": "富民街",
        "rect": [
          83,
          0,
          4,
          93
        ]
      },
      {
        "name": "涧河北路",
        "rect": [
          110,
          0,
          4,
          93
        ]
      },
      {
        "name": "松南路",
        "rect": [
          0,
          17,
          114,
          4
        ]
      },
      {
        "name": "金龙路",
        "rect": [
          0,
          43,
          114,
          5
        ]
      },
      {
        "name": "樱花路",
        "rect": [
          0,
          68,
          114,
          5
        ]
      },
      {
        "name": "城南路",
        "rect": [
          0,
          89,
          114,
          4
        ]
      }
    ],
    "places": [
      {
        "name": "西山村",
        "point": [
          19,
          95
        ],
        "kind": "exit"
      },
      {
        "name": "樱花谷",
        "point": [
          57.5,
          1.5
        ],
        "kind": "exit"
      }
    ],
    "locations": [
      {
        "id": "government",
        "number": "01",
        "name": "县政府街区",
        "shortName": "县政府",
        "district": "行政配套 · 县政府街区",
        "x": 71.9,
        "y": 31,
        "image": "assets/images/locations/government-plaza.webp",
        "imageAlt": "县政府办公楼与门前广场的实机画面，楼顶飘着国旗，广场上有长椅、路灯与经过的行人",
        "body": "孟远初到南涧，在这里参加第一届咖啡文化节筹备会。展区图上，国际产区、云南其他产区和白茶都找到了，南涧本地的咖啡只有桌角一盆幼苗。",
        "details": [
          "县政府",
          "职工食堂",
          "财政办事楼",
          "打印与复印"
        ],
        "footnote": "会议室的长桌上摆过展区图，也摆过老周那盆咖啡苗。"
      },
      {
        "id": "coffee-street",
        "number": "02",
        "name": "咖啡小街",
        "shortName": "林岚工作室",
        "district": "工作室与咖啡",
        "x": 28.5,
        "y": 27,
        "image": "assets/images/scenes/linlan-studio.webp",
        "imageAlt": "林岚工作室：木地板、临窗柜台与一室绿植",
        "body": "林岚的工作室里有一张图。图上，游览步道从咖啡园里穿过去，走到尽头，是一座能望见群山的观景台。",
        "details": [
          "林岚工作室",
          "隔壁咖啡馆",
          "老街咖啡",
          "修车与打印"
        ],
        "footnote": "效果图上画着庄园和观景步道。从工作室去西山村，还得坐车走山路。"
      },
      {
        "id": "sakura-valley",
        "number": "03",
        "name": "樱花谷方向",
        "shortName": "樱花谷",
        "district": "县城北侧出口 · 节庆场地",
        "x": 57.5,
        "y": 3.2,
        "image": "assets/images/scenes/sakura-valley.webp",
        "imageAlt": "樱花谷观景台：粉色的冬樱环绕着圆形观景台，远处是层叠的青山与茶田",
        "body": "南涧有跳菜，有无量山，有成片成片的茶田。还有樱花，偏挑冬天开。等到文化节开幕，你可以亲自去逛一逛那张经你手改过好几回的展位图。",
        "details": [
          "冬樱花林",
          "文化节展区",
          "本地与外地展棚",
          "观景步道"
        ],
        "footnote": "展位怎么排、预算花在哪、把最显眼的位置留给谁，都会改变开幕那天的人群。"
      },
      {
        "id": "xishan",
        "number": "04",
        "name": "西山村方向",
        "shortName": "西山村",
        "district": "县城西南出口 · 过河上山",
        "x": 19,
        "y": 94.4,
        "image": "assets/images/screenshots/xishan-village.webp",
        "imageAlt": "西山村实机画面：村委会前的院坝里聚着村民，电动车排成一列，旁边是稻田和村道",
        "body": "从县城骑车去西山村，沿山路往上，右手边是白茶厂，左手边是核桃林。老周拨开树底下的草，让你看看这块地。往后，咖啡就想种在这儿。",
        "details": [
          "西山村",
          "核桃林与试种地",
          "苗圃",
          "白茶厂方向"
        ],
        "footnote": "从一棵苗到第一批果子，要等三年。山上浇一趟水耽误的工夫，也是一户人家实实在在的一天。"
      }
    ]
  },
  "characters": [
    {
      "id": "mengyuan",
      "name": "孟远",
      "role": "县政府 · 咖啡项目新人",
      "portrait": "assets/images/portraits/mengyuan.webp",
      "alt": "孟远的人物立绘：短发青年，穿浅色衬衫、斜挎布包，神情温和",
      "body": "大学刚毕业，拖着行李箱出了南涧车站。来接他的人叫吴言，往后他们在县政府做同事。接下来四年，他要在这里等一杯自己种的咖啡。",
      "margin": "那年夏天，他在地图上找了好一会儿，才找到南涧。"
    },
    {
      "id": "wuyan",
      "name": "吴言",
      "role": "县政府同事 · 来车站接人",
      "portrait": "assets/images/portraits/wuyan.webp",
      "alt": "吴言的人物立绘：短发青年，穿棕褐色夹克与白衬衫",
      "body": "来车站接孟远的人，往后在县政府做同事。他会在体育馆凑球局；群里明明说了要来，半小时后还是只有两个人。",
      "margin": "“现在俩。还有几个说要来。”“半个小时前就有俩了。”"
    },
    {
      "id": "linlan",
      "name": "林岚",
      "role": "精品咖啡品牌与庄园规划",
      "portrait": "assets/images/portraits/linlan.webp",
      "alt": "林岚的人物立绘：盘发女性，穿暖棕针织开衫，手托一杯咖啡，微笑看向前方",
      "body": "工作室里有一张庄园规划图，游览步道从咖啡园里穿过去，尽头是能望见群山的观景台。山里还在等头一茬果子，游客已经举着手机按图找来了。",
      "margin": "“他们在《南涧咖啡农场》里来过好多回了。游戏里种下去的咖啡，半小时就能收一茬。”"
    },
    {
      "id": "he-youcheng",
      "name": "何有成",
      "role": "西山村农户 · 核桃与试种",
      "portrait": "assets/images/portraits/he-youcheng.webp",
      "alt": "何有成的人物立绘：皮肤黝黑的短发中年男性，穿棕色外套，端着白瓷杯喝咖啡",
      "body": "西山村农户。何有成掰着指头跟你算：上山浇一趟水，要耽误多少工夫；少出去打一天工，家里就少一天进项。",
      "margin": "孩子还在读书，开学交钱的日子，倒是年年都准。"
    },
    {
      "id": "lao-zhou",
      "name": "老周",
      "role": "守着苗圃和核桃林的人",
      "portrait": "assets/images/portraits/lao-zhou.webp",
      "alt": "老周的人物立绘：头发略乱的年长男性，穿蓝灰色夹克与格子衬衫，神情沉静",
      "body": "县里第一次办咖啡文化节，展区图最不起眼的桌角，摆着他的一盆咖啡苗。孟远问本地咖啡豆呢，他说：“在长。”",
      "margin": "老周拨开树底下的草，让你看看那块地。往后，咖啡就想种在这儿。"
    },
    {
      "id": "liu-director",
      "name": "刘主任",
      "role": "县政府 · 一位父亲",
      "portrait": "assets/images/portraits/liu-director.webp",
      "alt": "刘主任的人物立绘：戴眼镜的中年男性，穿深色夹克，双手交叠在身前",
      "body": "机关食堂里，刘主任正问儿子：八点半就放学了，回家那么短一截路，怎么走到九点多还没走完。",
      "margin": "男生一见孟远，赶紧留人：“孟哥别走啊，你坐这儿，我爸好歹能换个问题问我。”"
    }
  ],
  "gallery": {
    "defaultTab": "screenshots",
    "tabs": [
      {
        "id": "screenshots",
        "label": "实机截图",
        "layout": "mosaic",
        "items": [
          {
            "id": "arrival",
            "src": "assets/images/screenshots/arrival-station.webp",
            "title": "抵达南涧",
            "caption": "班车停在客运站前，山城的屋顶一层层铺向远处。",
            "alt": "实机截图：孟远抵达南涧客运站，站前停着班车与接站的吴言",
            "size": "feature",
            "index": "01"
          },
          {
            "id": "oldstreet",
            "src": "assets/images/screenshots/county-oldstreet.webp",
            "title": "向阳坡老街",
            "caption": "木楼、红棚和沿街的小摊，老城的坡道从早到晚都有人经过。",
            "alt": "实机截图：向阳坡老街的两层木楼、红棚早点摊与过街行人",
            "size": "narrow",
            "index": "02"
          },
          {
            "id": "government",
            "src": "assets/images/screenshots/county-government.webp",
            "title": "县政府广场",
            "caption": "国旗、台阶和门前的小广场，是孟远上班报到的地方。",
            "alt": "实机截图：南涧县政府办公楼与门前广场",
            "size": "third",
            "index": "03"
          },
          {
            "id": "school",
            "src": "assets/images/screenshots/county-school.webp",
            "title": "南涧一中",
            "caption": "校门外的花坛和斑马线，放学时分外热闹。",
            "alt": "实机截图：南涧一中校门、围墙花坛与街口斑马线",
            "size": "third",
            "index": "04"
          },
          {
            "id": "market",
            "src": "assets/images/screenshots/county-market.webp",
            "title": "小红桥菜市",
            "caption": "菜筐、干货和早点摊挨在一起，空气里都是小县城早晨的味道。",
            "alt": "实机截图：小红桥菜市的棚下摊位、菜筐与买菜的居民",
            "size": "third",
            "index": "05"
          },
          {
            "id": "xishan",
            "src": "assets/images/screenshots/xishan-village.webp",
            "title": "西山村",
            "caption": "村委会前的院坝里，电动车排成一小片，村民正陆续聚过来。",
            "alt": "实机截图：西山村的村委会院坝、新楼、村民与成排电动车",
            "size": "half",
            "index": "06"
          },
          {
            "id": "nursery",
            "src": "assets/images/screenshots/nursery-dispatch.webp",
            "title": "苗圃出圃",
            "caption": "一车车咖啡苗装好待发，棚架下还留着新一季的绿意。",
            "alt": "实机截图：苗圃里货车正在装运咖啡苗，棚架下摆着成片苗木",
            "size": "half",
            "index": "07"
          },
          {
            "id": "festival-first",
            "src": "assets/images/screenshots/festival-first.webp",
            "title": "樱花谷的冬天",
            "caption": "冬樱开满山坡，游客沿着步道逛到展棚和观景台。",
            "alt": "实机截图：第一届咖啡文化节，冬樱盛开的樱花谷与沿路展棚",
            "size": "third",
            "index": "08"
          },
          {
            "id": "festival-third",
            "src": "assets/images/screenshots/festival-third.webp",
            "title": "热闹的文化节",
            "caption": "本地咖啡、奶茶和小吃摊沿广场排开，熟悉的香味把人一路带进会场。",
            "alt": "实机截图：第三届咖啡文化节，广场上成排的展棚与往来游客",
            "size": "third",
            "index": "09"
          },
          {
            "id": "band",
            "src": "assets/images/screenshots/coffee-band.webp",
            "title": "咖啡馆里的小乐队",
            "caption": "灯光亮起，小乐队在街角咖啡馆演出，朋友们围到台前。",
            "alt": "实机截图：精品咖啡店里的乐队演出与围观的朋友",
            "size": "third",
            "index": "10"
          },
          {
            "id": "park",
            "src": "assets/images/screenshots/county-park.webp",
            "title": "偃月公园",
            "caption": "古树遮住半个鱼池，石桌旁总有人下棋、聊天、消磨午后。",
            "alt": "实机截图：偃月公园的古树、鱼池、石桌与散步的人",
            "size": "feature",
            "index": "11"
          },
          {
            "id": "ride",
            "src": "assets/images/screenshots/ride-sakura.webp",
            "title": "骑车穿过樱花路",
            "caption": "拧一下车把，从老街民居一路骑到公园门口。",
            "alt": "实机截图：孟远骑电动车经过樱花路的老街民居",
            "size": "narrow",
            "index": "12"
          },
          {
            "id": "coffee-house",
            "src": "assets/images/screenshots/old-street-coffee.webp",
            "title": "老街咖啡馆",
            "caption": "推门进来，吧台、熟客和窗口的阳光都在。",
            "alt": "实机截图：老街咖啡馆的吧台、木桌与进门交谈的客人",
            "size": "third",
            "index": "13"
          },
          {
            "id": "boutique",
            "src": "assets/images/screenshots/boutique-coffee.webp",
            "title": "街角精品咖啡店",
            "caption": "绿椅、木桌和通透明亮的窗，年轻人喜欢约在这里。",
            "alt": "实机截图：精品咖啡店的暖色室内、木桌与吧台",
            "size": "third",
            "index": "14"
          },
          {
            "id": "handcraft",
            "src": "assets/images/screenshots/handcraft-shop.webp",
            "title": "手作文创小店",
            "caption": "书刊、杯垫、明信片和小摆件摆在长桌上，适合慢慢逛。",
            "alt": "实机截图：手作文创小店里摆着文创商品的长桌与书架",
            "size": "third",
            "index": "15"
          },
          {
            "id": "dance-street",
            "src": "assets/images/screenshots/county-dance-street.webp",
            "title": "跳菜步行街",
            "caption": "茶馆、点心铺和手作小店沿街排开，转角处飘着烤饼香。",
            "alt": "实机截图：跳菜步行街口的三层小楼、茶铺与骑车的行人",
            "size": "third",
            "index": "16"
          },
          {
            "id": "walnut",
            "src": "assets/images/screenshots/walnut-grove.webp",
            "title": "核桃林里的咖啡树",
            "caption": "核桃树抽出新芽，树下的咖啡树已经成行，梁启明和老周正和农户查看长势。",
            "alt": "实机截图：核桃林中，梁启明、老周与农户站在咖啡树旁交谈",
            "size": "third",
            "index": "17"
          },
          {
            "id": "harvest",
            "src": "assets/images/screenshots/harvest-weighing.webp",
            "title": "咖啡红果上秤",
            "caption": "红透的咖啡果装满竹篮，一篮篮抬上秤台，采收的春天忙起来了。",
            "alt": "实机截图：核桃林采收现场，装满咖啡红果的竹篮摆上秤台",
            "size": "third",
            "index": "18"
          }
        ]
      },
      {
        "id": "illustrations",
        "label": "剧情插画",
        "layout": "mosaic",
        "items": [
          {
            "id": "q12-ride",
            "src": "assets/images/illustrations/q12-ride.webp",
            "size": "feature",
            "title": "骑车回县城",
            "caption": "几个人骑着电动车沿盘山路回县城，路边是茶山和远处的村舍。",
            "alt": "几个人骑着电动车沿山间公路前行，远处是茶山、村舍和晚霞"
          },
          {
            "id": "q12-valley",
            "src": "assets/images/illustrations/q12-valley.webp",
            "size": "narrow",
            "title": "山坡上的下午",
            "caption": "夏天的山坡上，朋友们坐在树荫下，远处是茶垄和层叠的山。",
            "alt": "四位年轻人坐在草坡树荫下，背对画面望向远处的茶山和群峰"
          },
          {
            "id": "q15-picking",
            "src": "assets/images/illustrations/q15-picking.webp",
            "size": "third",
            "title": "摘下红透的咖啡果",
            "caption": "孟远提着小篮站在咖啡树旁，枝头已经结满红果。",
            "alt": "孟远提着竹篮，在咖啡树旁摘看红透的咖啡果"
          },
          {
            "id": "first-set",
            "src": "assets/images/illustrations/first-set.webp",
            "size": "third",
            "title": "第一场演出",
            "caption": "夜里的咖啡馆，小乐队弹唱起来，暖黄的灯把木墙和吧台都照亮了。",
            "alt": "夜晚的咖啡馆里，小乐队坐在暖黄灯光下弹唱演出"
          },
          {
            "id": "breakfast-table",
            "src": "assets/images/illustrations/breakfast-table.webp",
            "size": "third",
            "title": "米线铺的早晨",
            "caption": "清早的小店里，一碗热汤刚端上桌，县城的一天从这里开始。",
            "alt": "清晨的米线铺里，一位姑娘坐在木桌旁，一位青年提着茶壶走来"
          },
          {
            "id": "q15-gathering",
            "src": "assets/images/illustrations/q15-gathering.webp",
            "size": "half",
            "title": "西山村院坝开席",
            "caption": "西山村院坝开席。乡亲们围桌坐下，天色渐暗，灯串亮起来，土灶冒着热气。",
            "alt": "傍晚的西山村院坝里摆开多桌宴席，乡亲们端菜、入座、交谈"
          },
          {
            "id": "q15-fireside",
            "src": "assets/images/illustrations/q15-fireside.webp",
            "size": "half",
            "title": "火堆边",
            "caption": "入夜后，几个人围着火堆坐下来，慢慢说话。",
            "alt": "夜晚的院坝里，几个人围坐在柴火旁说话，火星从火堆里升起"
          },
          {
            "id": "q12-dusk",
            "src": "assets/images/illustrations/q12-dusk.webp",
            "size": "third",
            "title": "傍晚的村路",
            "caption": "夕阳把山坡照成金色，几个人说说笑笑，沿着村路往回走。",
            "alt": "夕阳下的山间草坡上，几位年轻人背着包说笑同行"
          },
          {
            "id": "q12-photos",
            "src": "assets/images/illustrations/q12-photos.webp",
            "size": "third",
            "title": "一起看旧照片",
            "caption": "四个年轻人挤在木栏边看照片，笑成一团。",
            "alt": "四个年轻人聚在木栏边，一起低头看手里的照片"
          },
          {
            "id": "noodle-shop",
            "src": "assets/images/illustrations/noodle-shop-table.webp",
            "size": "third",
            "title": "小店里的一桌热面",
            "caption": "小店里拼起一张桌，几碗热面、几碟小菜，边吃边聊。",
            "alt": "小城的米线铺里，四个人围坐木桌吃面聊天"
          },
          {
            "id": "q15-feast",
            "src": "assets/images/illustrations/q15-feast.webp",
            "size": "half",
            "title": "丰收长桌宴",
            "caption": "院坝的长桌旁，大家举筷、添汤、说着这一年的事。",
            "alt": "西山村院坝的圆桌旁，乡亲们笑着夹菜、添汤、闲话家常"
          },
          {
            "id": "q15-clapping",
            "src": "assets/images/illustrations/q15-clapping.webp",
            "size": "half",
            "title": "场边拍手",
            "caption": "火堆边跳起打歌，孟远留在场边，跟着节拍拍手。",
            "alt": "夜晚的院坝里，乡亲们围着火堆打歌，孟远坐在场边拍手"
          }
        ]
      },
      {
        "id": "scenes",
        "label": "场景美术",
        "layout": "sheet",
        "items": [
          {
            "id": "scene-station",
            "src": "assets/images/scenes/nanjian-station.webp",
            "title": "南涧客运站",
            "caption": "群山脚下的客运站，班车停在站前广场。",
            "alt": "场景美术：群山脚下的南涧客运站、站前广场与停靠的班车"
          },
          {
            "id": "scene-sakura",
            "src": "assets/images/scenes/sakura-valley.webp",
            "title": "樱花谷观景台",
            "caption": "冬樱沿山坡开成一片，观景台上正赶上咖啡文化节。",
            "alt": "场景美术：粉色冬樱环绕的樱花谷观景台与远处群山"
          },
          {
            "id": "scene-studio",
            "src": "assets/images/scenes/linlan-studio.webp",
            "title": "林岚工作室",
            "caption": "木地板、临窗柜台和一室绿植，庄园的图纸常在这里摊开。",
            "alt": "场景美术：林岚工作室的木地板、临窗柜台与绿植"
          },
          {
            "id": "scene-nursery",
            "src": "assets/images/scenes/nursery-shelter.webp",
            "title": "苗圃保温棚",
            "caption": "倒春寒来时，刚抽新梢的咖啡苗搬进保温棚。",
            "alt": "场景美术：山坡苗圃里的透明保温棚、木架与咖啡苗"
          },
          {
            "id": "scene-estate",
            "src": "assets/images/scenes/coffee-estate.webp",
            "title": "山间的咖啡庄园",
            "caption": "木廊、庭院和层叠的观景台，沿着山坡一点点铺开。",
            "alt": "场景美术：青翠群山间的木构咖啡庄园、庭院与观景平台"
          },
          {
            "id": "scene-cafe",
            "src": "assets/images/scenes/boutique-coffee.webp",
            "title": "精品咖啡店",
            "caption": "太阳斜照进吧台，木桌旁摆着刚出炉的点心和咖啡器具。",
            "alt": "场景美术：暖色阳光里的精品咖啡店吧台、木桌与落地窗"
          },
          {
            "id": "scene-bookshop",
            "src": "assets/images/scenes/handcraft-bookshop.webp",
            "title": "手作书店",
            "caption": "书刊、手作器物和明信片摆满长桌，窗外的光落在木地板上。",
            "alt": "场景美术：手作书店的蓝灰色书架、长桌、明信片与木地板"
          },
          {
            "id": "scene-bbq",
            "src": "assets/images/scenes/night-bbq.webp",
            "title": "通宵烧烤店",
            "caption": "烤架上的烟火气一直升到屋顶，红凳子和不锈钢桌还等着夜客。",
            "alt": "场景美术：通宵烧烤店里的烤架、不锈钢桌、红凳与敞开的木门"
          },
          {
            "id": "building-government",
            "src": "assets/images/buildings/government.webp",
            "plate": true,
            "title": "县政府办公楼",
            "caption": "红旗、国徽和台阶，县政府广场边最熟悉的一栋楼。",
            "alt": "建筑美术：县政府办公楼，楼顶飘着红旗，门前有台阶与花盆"
          },
          {
            "id": "building-studio",
            "src": "assets/images/buildings/linlan-studio.webp",
            "plate": true,
            "title": "林岚工作室小楼",
            "caption": "街角的两层小楼，楼下玻璃窗里摆着绿植和咖啡器具。",
            "alt": "建筑美术：林岚工作室的浅色两层临街小楼"
          },
          {
            "id": "building-coffee",
            "src": "assets/images/buildings/old-street-coffee.webp",
            "plate": true,
            "title": "老街咖啡馆",
            "caption": "旧楼底层亮着暖灯，几张木桌和一条长吧台等着客人。",
            "alt": "建筑美术：老街咖啡馆所在的三层旧楼与一楼暖灯门面"
          },
          {
            "id": "building-market",
            "src": "assets/images/buildings/xiaohongqiao-market.webp",
            "plate": true,
            "title": "小红桥菜市长棚",
            "caption": "长棚下分着一排摊位，清早的菜筐、早点锅和热气都聚在这里。",
            "alt": "建筑美术：小红桥菜市的长棚、木柱与一排蔬果摊"
          },
          {
            "id": "building-school",
            "src": "assets/images/buildings/nanjian-middle-school.webp",
            "plate": true,
            "title": "南涧一中校园",
            "caption": "教学楼、操场和爬满墙头的绿树，校门口总比别处热闹。",
            "alt": "建筑美术：南涧一中的教学楼、操场、校门与围墙绿树"
          },
          {
            "id": "building-oldhouse",
            "src": "assets/images/buildings/xiangyangpo-house.webp",
            "plate": true,
            "title": "向阳坡老屋",
            "caption": "木格窗、二层回廊和青灰屋瓦，老街的坡道从门前绕过。",
            "alt": "建筑美术：向阳坡的三层老屋，带木格窗、木栏回廊与青灰瓦顶"
          },
          {
            "id": "prop-scooters",
            "src": "assets/images/props/scooter-row.webp",
            "plate": true,
            "title": "路边的电动车",
            "caption": "粉的、黄的、薄荷绿的电动车挤成一排，是县城最常见的代步工具。",
            "alt": "道具美术：五辆不同颜色的电动车并排停放"
          },
          {
            "id": "prop-cafe",
            "src": "assets/images/props/cafe-table.webp",
            "plate": true,
            "title": "咖啡馆的小圆桌",
            "caption": "一张小圆桌、两把木椅，杯子里的热气还没散。",
            "alt": "道具美术：咖啡馆的小圆桌、两把木椅、花盆与咖啡杯"
          },
          {
            "id": "prop-table",
            "src": "assets/images/props/folding-table.webp",
            "plate": true,
            "title": "街边折叠桌",
            "caption": "一桌四凳，辣椒罐、醋瓶和纸巾盒一摆，夜宵就能开张。",
            "alt": "道具美术：一张折叠方桌、四把红塑料凳与桌上的调味罐"
          },
          {
            "id": "prop-pond",
            "src": "assets/images/props/park-fish-pond.webp",
            "plate": true,
            "title": "公园鱼池",
            "caption": "石沿围着一汪碧水，几尾锦鲤在树影下游来游去。",
            "alt": "道具美术：偃月公园的椭圆石砌鱼池与池中游动的锦鲤"
          },
          {
            "id": "prop-stall",
            "src": "assets/images/props/breakfast-stall.webp",
            "plate": true,
            "title": "早点摊棚",
            "caption": "蒸笼冒着白气，竹篮里码着玉米、红薯和一天最早的一批吃食。",
            "alt": "道具美术：一整排早点摊棚、蒸笼、竹篮与五谷杂粮"
          },
          {
            "id": "prop-cabinet",
            "src": "assets/images/props/painted-cabinet.webp",
            "plate": true,
            "title": "彩绘配电箱",
            "caption": "灰扑扑的街角，配电箱被画上了山、水和花，路过时忍不住多看一眼。",
            "alt": "道具美术：画着彩色山水花鸟图案的街边配电箱"
          }
        ]
      }
    ],
    "films": [
      {
        "id": "trailer",
        "label": "宣传片",
        "title": "宣传片暂缺",
        "meta": "暂缺",
        "description": "官方宣传片尚未发布。",
        "type": "file",
        "src": null,
        "poster": null
      },
      {
        "id": "arrival",
        "label": "实机演示",
        "title": "抵达南涧",
        "meta": "南涧客运站 · 初见吴言",
        "description": "班车停在山脚下，孟远拖着行李箱走进南涧客运站。",
        "type": "file",
        "src": "assets/video/arrival-station.mp4",
        "poster": "assets/images/screenshots/arrival-station.webp"
      },
      {
        "id": "xishan",
        "label": "实机演示",
        "title": "西山村漫步",
        "meta": "村道 · 院坝与乡邻",
        "description": "沿着山坡村道走进西山村，院坝里聚着乡邻，电动车停成一排。",
        "type": "file",
        "src": "assets/video/xishan-village.mp4",
        "poster": "assets/images/screenshots/xishan-village.webp"
      },
      {
        "id": "coffee-house",
        "label": "实机演示",
        "title": "老街咖啡馆",
        "meta": "推门入座 · 午后暖光",
        "description": "推开老街咖啡馆的门，吧台、木桌和窗边的阳光一起迎面而来。",
        "type": "file",
        "src": "assets/video/old-street-coffee.mp4",
        "poster": "assets/images/screenshots/old-street-coffee.webp"
      },
      {
        "id": "festival",
        "label": "实机演示",
        "title": "樱花谷咖啡文化节",
        "meta": "冬日 · 展棚与游人",
        "description": "冬樱开满山谷，本地咖啡、奶茶和小吃摊沿广场排开，游人络绎不绝。",
        "type": "file",
        "src": "assets/video/sakura-festival.mp4",
        "poster": "assets/images/screenshots/festival-third.webp"
      }
    ]
  },
  "music": {
    "note": "小院晨光与进山的路。点击播放，页面才会出声。",
    "defaultTrack": 0,
    "defaultVolume": 0.55,
    "defaultMuted": true,
    "tracks": [
      {
        "id": "courtyard",
        "title": "小院晨光",
        "subtitle": "主菜单与存档选择",
        "description": "主菜单与存档选择共用。D 大调、四四拍、十六小节，琴音与拨弦叠在持续和声上。",
        "duration": 50.5,
        "sources": [
          {
            "src": "assets/audio/courtyard.ogg",
            "type": "audio/ogg"
          },
          {
            "src": "assets/audio/courtyard.mp3",
            "type": "audio/mpeg"
          }
        ]
      },
      {
        "id": "journey",
        "title": "进山的路",
        "subtitle": "序章、车站与转场",
        "description": "地域序章、车站途中、地点预览与季度转场共用。D 大调、四四拍、十六小节。",
        "duration": 61,
        "sources": [
          {
            "src": "assets/audio/journey.ogg",
            "type": "audio/ogg"
          },
          {
            "src": "assets/audio/journey.mp3",
            "type": "audio/mpeg"
          }
        ]
      }
    ]
  },
  "downloads": {
    "version": "0.1.0",
    "releaseName": "首个公开试玩版",
    "status": "published",
    "statusLabel": "可下载",
    "summary": "v0.1.0 已发布。Windows 与 macOS 都提供完整安装包，点按即可从 GitHub Release 直接下载，无需登录 GitHub。",
    "releasesPage": "https://github.com/guangnianye/nanjian-no-coffee-release/releases/tag/v0.1.0",
    "backup": {
      "label": "备用网盘",
      "url": null,
      "status": "待公布",
      "note": "GitHub Release 已可直接下载；备用网盘如启用会补在这里。"
    },
    "platforms": {
      "windows": {
        "key": "windows",
        "name": "Windows",
        "badge": "x64",
        "status": "published",
        "statusLabel": "完整安装包",
        "version": "0.1.0",
        "releaseDate": "2026-12-23",
        "sizeBytes": 1948796155,
        "sha256": "0956fdf03e5a99818aa8f8f704db1613f4a0f5f6d5888c624ab168dfd06c76e7",
        "url": "https://github.com/guangnianye/nanjian-no-coffee-release/releases/download/v0.1.0/NanjianNoCoffee-0.1.0-Windows-x64-Setup.exe",
        "fileName": "NanjianNoCoffee-0.1.0-Windows-x64-Setup.exe",
        "fileNameNote": "GitHub Release 附件",
        "requirements": [
          "Windows 10 / 11，64 位"
        ],
        "installSteps": [
          "点按“下载 Windows 完整安装包”即可直接获取，无需登录 GitHub。",
          "运行下载的安装程序，按提示完成安装。安装包自带运行环境，无需另装 Godot 或 .NET。",
          "Windows 安装包未做发行者签名。若系统提示未知发布者，请先核对文件来源与下方 SHA-256。"
        ],
        "parts": []
      },
      "macos": {
        "key": "macos",
        "name": "macOS",
        "badge": "Universal",
        "status": "published",
        "statusLabel": "完整安装包",
        "version": "0.1.0",
        "releaseDate": "2026-12-23",
        "sizeBytes": 2011788640,
        "sha256": "44150236331a017e444730d01795cd0b16bbedbd65820a25a63f4d1af3e53c15",
        "url": "https://github.com/guangnianye/nanjian-no-coffee-release/releases/download/v0.1.0/NanjianNoCoffee-0.1.0-macOS-universal.zip",
        "fileName": "NanjianNoCoffee-0.1.0-macOS-universal.zip",
        "fileNameNote": "GitHub Release 附件",
        "requirements": [
          "Intel Mac：macOS 11 或更高",
          "Apple 芯片 Mac：macOS 13 或更高"
        ],
        "installSteps": [
          "点按“下载 macOS 完整安装包”即可直接获取，无需登录 GitHub。",
          "解压 ZIP，将 Nanjian No Coffee.app 拖入“应用程序”；包内同时包含 Intel 与 Apple 芯片运行环境。",
          "当前流程使用临时签名，尚未完成 Apple 公证，也未在真实 Mac 上完成启动验证。首次打开若被拦截，可在 Finder 中按住 Control 点击应用并选择“打开”，或到“系统设置 → 隐私与安全性”允许打开。"
        ],
        "parts": []
      }
    },
    "changelog": [
      {
        "version": "0.1.0",
        "date": "2026-12-23",
        "title": "首个公开试玩版",
        "status": "已发布",
        "changes": [
          "首个公开试玩版，包含四年十六季完整流程。",
          "提供 Windows 10 / 11 x64 安装程序与 macOS Universal 压缩包。",
          "安装包已自带运行环境，玩家无需安装 Godot 或 .NET。"
        ]
      }
    ]
  },
  "guide": {
    "faqs": [
      {
        "q": "Windows 版怎么安装？",
        "open": true,
        "body": "<p>游戏面向 <strong>Windows 10 / 11 64 位</strong>。下载完整安装包后运行安装程序，按提示安装即可。安装包会自带运行环境，不需要另装 Godot 或 .NET。</p><p>Windows 安装包没有发行者签名。下载后请先核对页面给出的 SHA-256 和文件来源，再运行安装程序。</p>"
      },
      {
        "q": "macOS 版怎么安装？遇到“无法验证开发者”怎么办？",
        "body": "<p>游戏使用 <strong>Universal</strong> 架构：Intel Mac 需 macOS 11 或更高，Apple 芯片 Mac 需 macOS 13 或更高。解压 ZIP 后，把 <code>Nanjian No Coffee.app</code> 拖进“应用程序”。</p><p>当前流程使用临时签名，没有做 Apple 公证，也还没在真实 Mac 上完成启动验证。首次打开若被拦截，可在 Finder 中按住 <kbd>Control</kbd> 点击应用并选择“打开”，或到“系统设置 → 隐私与安全性”允许打开。</p>"
      },
      {
        "q": "怎么开始第一局？",
        "body": "<p>主菜单选“开始游戏”，点一个空存档，再选“进入游戏”。开场先看地域序章和孟远的独白；抵达南涧客运站后，去找来接站的吴言。第一年秋天有教学指引，之后记得看手机里的工作安排和邀约，也可以自己出门认路、见人。</p><p>后续季度没有常驻任务卡，也没有“结束当天”按钮。按 <kbd>Tab</kbd> 可以打开县城导览图。</p>"
      },
      {
        "q": "时间是怎么走的？为什么聊着聊着季度就变了？",
        "body": "<p>前十五个季度，每季约有 <strong>600 秒（10 分钟）</strong>自然探索时间；第四年夏季不计时。自由走动时，季度进度会推进；读对白、想选项、看手机消息和欣赏插画时，时间暂停。</p><p>跨地图、完成部分行程与活动会另算耗时。没读完的消息、没赴的约不会把季度卡住；换季后，人物和公共事件会按已经发生的情况继续。</p>"
      },
      {
        "q": "主线、支线和日常互动分别做什么？",
        "body": "<p><strong>产业主线</strong>从育苗、试种、管护，一路写到采收、加工、品牌、市场和文旅；<strong>人物支线</strong>写吴言、林岚、刘主任一家等人在工作之外的生活；<strong>日常互动</strong>包括看手机、赴约、吃饭喝茶、逛街、打球、骑车和和街坊闲聊。</p><p>游戏分别记录“知道、答应、到场、结果”。在手机上回一句“我会去”不算到场；会上答应的事，也要真的去做才算完成。</p>"
      },
      {
        "q": "怎么存档？走错一步还能回头吗？",
        "body": "<p>游戏有三个本地存档栏位，支持手动保存、复制到空栏位和带确认的删除；切换地图时会自动保存。在可游玩的室外地图里按 <kbd>F5</kbd> 手动存档。</p><p>想看看另一种选择，不用重新开档：在存档页把当前进度复制到空栏位，就能从同一个路口往两个方向走。存档保存在本机用户目录。</p>"
      },
      {
        "q": "为什么骑车时不能和人或门互动？",
        "body": "<p>靠近停放的电动车按 <kbd>R</kbd> 上车，速度是步行的 4 倍；再按 <kbd>R</kbd> 下车，车会停在原地。骑行只开放于县城、西山村和山路。</p><p>骑车经过人物、门前或道具时不会触发交互，也不会自动下车。先停稳，按 <kbd>R</kbd> 下车，再按 <kbd>E</kbd> 交互。</p>"
      },
      {
        "q": "游戏有多少内容？会很快到结局吗？",
        "body": "<p>正文是四年、十六个季度，结局判定共 <strong>23 种</strong>，其中包含较早结束旅程的“工作另有安排”。结尾的五幕回望会读取四年来实际的种植、采收、销售、店面和人物状态。</p><p>第四年夏天不计时。可以先拜访朋友、吃顿饭、去各处道别，也可以直接回住处合箱；告别不会改写之前已经产生的产业结果。</p>"
      }
    ]
  },
  "team": {
    "status": "署名位已预留",
    "note": "制作团队正式名单与署名顺序尚待确认；本页不预填任何姓名。",
    "groups": [
      {
        "role": "策划与剧本",
        "names": []
      },
      {
        "role": "程序与系统",
        "names": []
      },
      {
        "role": "美术与角色",
        "names": []
      },
      {
        "role": "音乐与声音",
        "names": []
      },
      {
        "role": "测试与田野调研",
        "names": []
      },
      {
        "role": "特别鸣谢",
        "names": []
      }
    ]
  },
  "feedback": {
    "issuesNew": "https://github.com/guangnianye/nanjian-no-coffee-release/issues/new",
    "bugTemplate": "bug-report.yml",
    "suggestionTemplate": "suggestion.yml",
    "email": null
  },
  "share": {
    "title": "南涧没有咖啡｜官方网站",
    "text": "分享《南涧没有咖啡》官方网站。"
  }
};
