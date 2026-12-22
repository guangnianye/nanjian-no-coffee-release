/*
 * 《南涧没有咖啡》官网集中配置
 * 更新安装包、版本信息、截图、视频、原声、人物、地点、团队与反馈入口时，优先只改本文件。
 * 所有资源路径均为相对站点根目录的路径，兼容 GitHub Pages 项目子路径。
 */
window.NANJIAN_SITE = {
  site: {
    name: "南涧没有咖啡",
    url: "https://guangnianye.github.io/nanjian-no-coffee-release/",
    description: "《南涧没有咖啡》是一款以云南南涧为舞台的叙事游戏。用四年、十六个季度，陪一座小城等一杯自己种的咖啡。",
    locale: "zh-CN",
    themeColor: "#17362c",
    repository: "https://github.com/guangnianye/nanjian-no-coffee-release"
  },

  brand: {
    logo: "assets/images/brand/title-logo.webp",
    logoAlt: "南涧没有咖啡 · Nanjian Has No Coffee",
    /* 官方应用图标尚在制作。制作完成后把图片路径填入 src，并替换 favicon 即可。 */
    gameIcon: {
      src: null,
      alt: "《南涧没有咖啡》应用图标",
      status: "应用图标制作中"
    }
  },

  hero: {
    kicker: "故事从孟远到南涧工作开始",
    tagline: "咖啡还没有结果，关于咖啡的故事已经开始了。",
    intro: "你叫孟远，大学刚毕业。四年时间，陪这座云南小城等一杯自己种的咖啡。"
  },

  countyMap: {
    eyebrow: "县城导览",
    title: "今天没什么事，出来吗",
    intro: "地图依据游戏县城规划数据整理。点选地点，查看已核对的原版画面与说明。",
    sourceNote: "示意图依据游戏县城规划数据重绘，不是实机截图。",
    zones: [
      { name: "普通街区", box: [0, 0, 17, 17] },
      { name: "背街住宅", box: [21, 0, 34, 17] },
      { name: "行政配套", box: [60, 0, 24, 17] },
      { name: "住宅和公交", box: [87, 0, 23, 17] },
      { name: "一中与小CBD", box: [0, 21, 17, 22] },
      { name: "工作室与咖啡", box: [21, 21, 34, 22] },
      { name: "县政府街区", box: [60, 21, 24, 22] },
      { name: "体育与白茶市集", box: [87, 21, 23, 22] },
      { name: "村口过渡街", box: [0, 48, 17, 20] },
      { name: "市井市场", box: [21, 48, 34, 20] },
      { name: "餐饮广场", box: [60, 48, 24, 20] },
      { name: "跳菜步行街", box: [87, 48, 23, 20] },
      { name: "村口生活区", box: [0, 73, 17, 16] },
      { name: "向阳坡老街", box: [21, 73, 34, 16] },
      { name: "偃月公园", box: [60, 73, 24, 16] },
      { name: "城南街区", box: [87, 73, 23, 16] }
    ],
    roads: [
      { name: "迎宾路", rect: [17, 0, 4, 93] },
      { name: "安定路", rect: [55, 0, 5, 93] },
      { name: "富民街", rect: [83, 0, 4, 93] },
      { name: "涧河北路", rect: [110, 0, 4, 93] },
      { name: "松南路", rect: [0, 17, 114, 4] },
      { name: "金龙路", rect: [0, 43, 114, 5] },
      { name: "樱花路", rect: [0, 68, 114, 5] },
      { name: "城南路", rect: [0, 89, 114, 4] }
    ],
    places: [
      { name: "西山村", point: [19, 95], kind: "exit" },
      { name: "樱花谷", point: [57.5, 1.5], kind: "exit" }
    ],
    locations: [
      {
        id: "government",
        number: "01",
        name: "县政府街区",
        shortName: "县政府",
        district: "行政配套 · 县政府街区",
        x: 71.9,
        y: 31.0,
        image: "assets/images/editorial/meeting-room.webp",
        imageAlt: "县政府会议室的等距视角场景美术设计稿：长桌、绿椅、白板与一排纸杯",
        imageCaption: "场景美术 · 县政府会议室设计稿",
        body: "开会、汇报、找人签字，很多事从这里开始。孟远在县政府参与咖啡项目，也在这里慢慢认出谁负责哪一段路。",
        details: ["县政府", "职工食堂", "财政办事楼", "打印与复印"],
        footnote: "会议室的长桌上摆过展区图，也摆过老周那盆咖啡苗。"
      },
      {
        id: "coffee-street",
        number: "02",
        name: "咖啡小街",
        shortName: "林岚工作室",
        district: "工作室与咖啡",
        x: 28.5,
        y: 27.0,
        image: "assets/images/editorial/q2-studio-concept.webp",
        imageAlt: "暖色纸张上的南涧咖啡庄园概念图：山、梯田、观景步道与木色建筑",
        imageCaption: "场景美术 · 林岚工作室里的庄园概念图",
        body: "林岚工作室的桌上摊着产地、包装、庄园与品牌的图纸。门外不远处，精品咖啡馆、老街咖啡和修车打印店挨在同一条生活线上。",
        details: ["林岚工作室", "隔壁咖啡馆", "老街咖啡", "修车与打印"],
        footnote: "效果图上画着庄园和观景步道。从工作室去西山村，还得坐车走山路。"
      },
      {
        id: "sakura-valley",
        number: "03",
        name: "樱花谷方向",
        shortName: "樱花谷",
        district: "县城北侧出口 · 节庆场地",
        x: 57.5,
        y: 3.2,
        image: "assets/images/editorial/q2-festival-arrival.webp",
        imageAlt: "俯瞰樱花谷文化节现场：粉色冬樱、环形步道、展棚、舞台与穿行的人群",
        imageCaption: "场景美术 · 首届咖啡文化节入场全景",
        body: "从县城北侧出门，路的另一头是樱花谷。冬樱花、展位图、舞台和来来往往的游客，会把一季的筹备变成眼前的热闹。",
        details: ["冬樱花林", "文化节展区", "本地与外地展棚", "观景步道"],
        footnote: "展位怎么排、预算花在哪、把最显眼的位置留给谁，都会改变开幕那天的人群。"
      },
      {
        id: "xishan",
        number: "04",
        name: "西山村方向",
        shortName: "西山村",
        district: "县城西南出口 · 过河上山",
        x: 19.0,
        y: 94.4,
        image: "assets/images/editorial/xishan-overview.webp",
        imageAlt: "西山村全貌场景图：山坡上的灰瓦白墙院落、石阶、村路、秋色核桃树与成片菜地",
        imageCaption: "场景美术 · 西山村全貌设计图",
        body: "过了河、沿山路往上，白茶厂在一边，核桃林在另一边。这里有一块还没长成产业的试种地，也有把工时、学费和收成算得很清楚的人家。",
        details: ["西山村", "核桃林与试种地", "苗圃", "白茶厂方向"],
        footnote: "从一棵苗到第一批果子，要等三年。山上浇一趟水耽误的工夫，也是一户人家实实在在的一天。"
      }
    ]
  },

  characters: [
    {
      id: "mengyuan",
      name: "孟远",
      role: "县政府 · 咖啡项目新人",
      portrait: "assets/images/portraits/mengyuan.webp",
      alt: "孟远的人物立绘：短发青年，穿浅色衬衫、斜挎布包，神情温和",
      body: "孟远大学刚毕业，拖着行李箱来到南涧，在县政府参与咖啡项目。这四年里，他要去哪里、见谁、答应什么，都由玩家决定。",
      margin: "第一年秋天，他在车站见到了来接站的吴言。"
    },
    {
      id: "wuyan",
      name: "吴言",
      role: "县政府同事 · 来车站接人",
      portrait: "assets/images/portraits/wuyan.webp",
      alt: "吴言的人物立绘：短发青年，穿棕褐色夹克与白衬衫",
      body: "孟远到南涧时，第一个来接站的人。往后他们在县政府做同事；他会在体育馆凑球局，也会把群里一句“看情况”当成半个约定。",
      margin: "县城就这么大。头一回出门，你仰着脸挨家看招牌；后来经过这条街，总要往那几扇玻璃窗里看一眼。"
    },
    {
      id: "linlan",
      name: "林岚",
      role: "精品咖啡品牌与庄园规划",
      portrait: "assets/images/portraits/linlan.webp",
      alt: "林岚的人物立绘：盘发女性，穿暖棕针织开衫，手托一杯咖啡，微笑看向前方",
      body: "她的工作室里有一张画着庄园、游览步道和观景台的图。她做精品咖啡的品牌与庄园规划，也要面对山里的苗情、产量和账本。",
      margin: "有人比咖啡先到了：游客已经举着手机，按图上的样子来找观景台。"
    },
    {
      id: "he-youcheng",
      name: "何有成",
      role: "西山村农户 · 核桃与试种",
      portrait: "assets/images/portraits/he-youcheng.webp",
      alt: "何有成的人物立绘：皮肤黝黑的短发中年男性，穿棕色外套，端着白瓷杯喝咖啡",
      body: "西山村农户，守着核桃林，也算着种咖啡的工时与进项。从一棵苗到第一批果子要等三年；上山浇一趟水，要耽误多少工夫，他掰着指头算过。",
      margin: "少出去打一天工，家里就少一天进项。孩子还在读书，开学交钱的日子，倒是年年都准。"
    },
    {
      id: "lao-zhou",
      name: "老周",
      role: "守着苗圃和核桃林的人",
      portrait: "assets/images/portraits/lao-zhou.webp",
      alt: "老周的人物立绘：头发略乱的年长男性，穿蓝灰色夹克与格子衬衫，神情沉静",
      body: "县里展区图最不起眼的角落，摆着他的一盆咖啡苗。别人问南涧自己的咖啡豆在哪里，他拨开树底下的草，让你看那块地。",
      margin: "问他南涧自己的咖啡豆在哪里，他说：“在长。”"
    },
    {
      id: "liu-director",
      name: "刘主任",
      role: "县政府 · 一位父亲",
      portrait: "assets/images/portraits/liu-director.webp",
      alt: "刘主任的人物立绘：戴眼镜的中年男性，穿深色夹克，双手交叠在身前",
      body: "县政府里的刘主任。会上谈咖啡项目，到了机关食堂，还要问儿子为什么八点半放学、九点多才回家。",
      margin: "“孟哥别走啊，你坐这儿，我爸好歹能换个问题问我。”"
    }
  ],

  gallery: {
    defaultTab: "illustrations",
    tabs: [
      {
        id: "screenshots",
        label: "实机截图",
        status: "pending",
        items: [],
        emptyTitle: "实机截图整理中",
        emptyText: "正式实机截图还在整理，之后补在这里。"
      },
      {
        id: "illustrations",
        label: "剧情插画",
        items: [
          {
            id: "picnic",
            src: "assets/images/editorial/q12-picnic.webp",
            title: "树荫下的野餐",
            caption: "夏天的山坡上，孟远和朋友们在树荫下喝茶聊天。",
            alt: "夏日山坡的树荫下，孟远和几位朋友围坐在格子布旁，摆着茶壶、点心和水果，远处是层层梯田与群山"
          },
          {
            id: "cherries",
            src: "assets/images/editorial/first-cherries.webp",
            title: "先摘下来打样的鲜果",
            caption: "老周把先摘下来打样的几颗咖啡果按品种分盘，科研盘和村里的盘分开摆。",
            alt: "树荫下的木桌上摆着四只竹匾，分别标着咖啡品种名，每只竹匾里放着几颗红色咖啡鲜果"
          },
          {
            id: "courtyard-feast",
            src: "assets/images/editorial/q15-yard.webp",
            title: "院坝里的打歌",
            caption: "第四年春天，西山村院坝开席。入夜点起柴火，孟远受邀入圈打歌。",
            alt: "傍晚的西山村院坝里燃着篝火，村民围桌吃饭、端菜、跳舞，白墙灰瓦的房屋亮着暖灯"
          },
          {
            id: "tea-table",
            src: "assets/images/editorial/q12-tea.webp",
            title: "家常菜上桌之后",
            caption: "几盘家常小炒端上桌，大家边吃边聊从前在县城迷路、赶材料和去樱花谷看文化节的事。",
            alt: "几位年轻人围坐在摆满家常菜的桌边，其中一人提着茶壶给大家倒茶，窗外是小镇的绿意"
          }
        ]
      },
      {
        id: "scenes",
        label: "场景美术",
        items: [
          {
            id: "studio-concept",
            src: "assets/images/editorial/q2-studio-concept.webp",
            title: "林岚工作室的案头",
            caption: "林岚工作室里的庄园概念图。图上有远山、咖啡梯田、木屋和观景步道。",
            alt: "暖色纸张上绘制的庄园概念图，包含远山、樱花树、咖啡梯田、观景步道与木屋"
          },
          {
            id: "nursery-field",
            src: "assets/images/editorial/q4-nursery-expanded.webp",
            title: "苗圃品种对照图",
            caption: "左篮是达到定植条件的原有品种，右篮是新引进的苗，仍在观察。",
            alt: "两只竹编苗篮放在木桌上：左篮的咖啡苗较高大，右篮新引进的苗较小，背景是山坡"
          },
          {
            id: "festival-arrival",
            src: "assets/images/editorial/q2-festival-arrival.webp",
            title: "首届咖啡文化节",
            caption: "第一届咖啡文化节入场时的樱花谷。",
            alt: "手绘俯瞰的樱花谷文化节现场：粉色花树围绕草坪，步道串起圆形展台、展棚与舞台"
          },
          {
            id: "festival-busy",
            src: "assets/images/editorial/q6-panorama.webp",
            title: "大预算的第二届文化节",
            caption: "预算、冠名和节目选择，会改变第二届文化节的展棚、动线与规模。",
            alt: "手绘俯瞰的第二届文化节主会场，整齐的展棚、舞台、餐饮桌和人群分布在浅色广场上"
          },
          {
            id: "mountain-road",
            src: "assets/images/editorial/travel-road.webp",
            title: "进山的盘山路",
            caption: "孟远和吴言谈起云南咖啡时，画面从车内切到实际行驶的盘山公路。",
            alt: "一辆深色越野车行驶在云南山间的盘山公路上，公路一侧是红色山崖，远处是层叠青山与山谷"
          },
          {
            id: "xishan-overview",
            src: "assets/images/editorial/xishan-overview.webp",
            title: "西山村全貌",
            caption: "西山村场景设计图：院落、石阶、村路、菜地与周边山坡。",
            alt: "西山村全貌设计图：秋色核桃树环绕着灰瓦白墙的村舍，中央石阶通向山坡，右下是整齐菜地"
          }
        ]
      }
    ],
    films: [
      {
        id: "trailer",
        label: "宣传片",
        title: "宣传片还在剪辑",
        meta: "片源待补充",
        description: "正式宣传片还没发布。成片出来后，会直接放在这里播放。",
        type: "file",
        src: null,
        poster: null
      },
      {
        id: "demo",
        label: "实机演示",
        title: "实机演示待录制",
        meta: "画面待补充",
        description: "目前没有正式的实机演示视频。录好之后会放到这里。",
        type: "file",
        src: null,
        poster: null
      }
    ]
  },

  music: {
    note: "两首曲目均为项目原创，以加法合成的琴音、拨弦与持续和声制作，无外部录音采样。页面载入时保持静音，只有主动点按才会播放。",
    defaultTrack: 0,
    defaultVolume: 0.55,
    defaultMuted: true,
    tracks: [
      {
        id: "courtyard",
        title: "小院晨光",
        subtitle: "主菜单与存档选择　·　76 BPM",
        description: "主菜单与存档选择共用。D 大调、四四拍、十六小节，琴音与拨弦叠在持续和声上。",
        duration: 50.5,
        sources: [
          { src: "assets/audio/courtyard.ogg", type: "audio/ogg" },
          { src: "assets/audio/courtyard.mp3", type: "audio/mpeg" }
        ]
      },
      {
        id: "journey",
        title: "进山的路",
        subtitle: "地域序章与转场　·　63 BPM",
        description: "地域序章、车站途中、地点预览与季度转场共用。D 大调、四四拍、十六小节。",
        duration: 61.0,
        sources: [
          { src: "assets/audio/journey.ogg", type: "audio/ogg" },
          { src: "assets/audio/journey.mp3", type: "audio/mpeg" }
        ]
      }
    ]
  },

  downloads: {
    version: "0.1.0",
    releaseName: "首个公开试玩版",
    status: "published",
    statusLabel: "可下载",
    summary: "v0.1.0 已发布。Windows 与 macOS 都提供完整安装包，点按即可从 GitHub Release 直接下载，无需登录 GitHub。",
    releasesPage: "https://github.com/guangnianye/nanjian-no-coffee-release/releases/tag/v0.1.0",
    backup: {
      label: "备用网盘",
      url: null,
      status: "待公布",
      note: "GitHub Release 已可直接下载；备用网盘如启用会补在这里。"
    },
    platforms: {
      windows: {
        key: "windows",
        name: "Windows",
        badge: "x64",
        status: "published",
        statusLabel: "完整安装包",
        version: "0.1.0",
        releaseDate: "2026-12-23",
        sizeBytes: 1948796155,
        sha256: "0956fdf03e5a99818aa8f8f704db1613f4a0f5f6d5888c624ab168dfd06c76e7",
        url: "https://github.com/guangnianye/nanjian-no-coffee-release/releases/download/v0.1.0/NanjianNoCoffee-0.1.0-Windows-x64-Setup.exe",
        fileName: "NanjianNoCoffee-0.1.0-Windows-x64-Setup.exe",
        fileNameNote: "GitHub Release 附件",
        requirements: ["Windows 10 / 11，64 位"],
        installSteps: [
          "点按“下载 Windows 完整安装包”即可直接获取，无需登录 GitHub。",
          "运行下载的安装程序，按提示完成安装。安装包自带运行环境，无需另装 Godot 或 .NET。",
          "Windows 安装包未做发行者签名。若系统提示未知发布者，请先核对文件来源与下方 SHA-256。"
        ],
        parts: []
      },
      macos: {
        key: "macos",
        name: "macOS",
        badge: "Universal",
        status: "published",
        statusLabel: "完整安装包",
        version: "0.1.0",
        releaseDate: "2026-12-23",
        sizeBytes: 2011788640,
        sha256: "44150236331a017e444730d01795cd0b16bbedbd65820a25a63f4d1af3e53c15",
        url: "https://github.com/guangnianye/nanjian-no-coffee-release/releases/download/v0.1.0/NanjianNoCoffee-0.1.0-macOS-universal.zip",
        fileName: "NanjianNoCoffee-0.1.0-macOS-universal.zip",
        fileNameNote: "GitHub Release 附件",
        requirements: ["Intel Mac：macOS 11 或更高", "Apple 芯片 Mac：macOS 13 或更高"],
        installSteps: [
          "点按“下载 macOS 完整安装包”即可直接获取，无需登录 GitHub。",
          "解压 ZIP，将 Nanjian No Coffee.app 拖入“应用程序”；包内同时包含 Intel 与 Apple 芯片运行环境。",
          "当前流程使用临时签名，尚未完成 Apple 公证，也未在真实 Mac 上完成启动验证。首次打开若被拦截，可在 Finder 中按住 Control 点击应用并选择“打开”，或到“系统设置 → 隐私与安全性”允许打开。"
        ],
        parts: []
      }
    },
    changelog: [
      {
        version: "0.1.0",
        date: "2026-12-23",
        title: "首个公开试玩版",
        status: "已发布",
        changes: [
          "首个公开试玩版，包含四年十六季完整流程。",
          "提供 Windows 10 / 11 x64 安装程序与 macOS Universal 压缩包。",
          "安装包已自带运行环境，玩家无需安装 Godot 或 .NET。"
        ]
      }
    ]
  },

  guide: {
    faqs: [
      {
        q: "Windows 版怎么安装？",
        open: true,
        body: "<p>正式包面向 <strong>Windows 10 / 11 64 位</strong>。下载完整安装包后运行安装程序，按提示安装即可。安装包会自带运行环境，不需要另装 Godot 或 .NET。</p><p>Windows 安装包没有发行者签名。下载后请先核对页面给出的 SHA-256 和文件来源，再运行安装程序。</p>"
      },
      {
        q: "macOS 版怎么安装？遇到“无法验证开发者”怎么办？",
        body: "<p>正式包使用 <strong>Universal</strong> 架构：Intel Mac 需 macOS 11 或更高，Apple 芯片 Mac 需 macOS 13 或更高。解压 ZIP 后，把 <code>Nanjian No Coffee.app</code> 拖进“应用程序”。</p><p>当前流程使用临时签名，没有做 Apple 公证，也还没在真实 Mac 上完成启动验证。首次打开若被拦截，可在 Finder 中按住 <kbd>Control</kbd> 点击应用并选择“打开”，或到“系统设置 → 隐私与安全性”允许打开。</p>"
      },
      {
        q: "怎么开始第一局？",
        body: "<p>主菜单选“开始游戏”，点一个空存档，再选“进入游戏”。开场先看地域序章和孟远的独白；抵达南涧客运站后，去找来接站的吴言。第一年秋天有教学指引，之后记得看手机里的工作安排和邀约，也可以自己出门认路、见人。</p><p>后续季度没有常驻任务卡，也没有“结束当天”按钮。按 <kbd>Tab</kbd> 可以打开县城导览图。</p>"
      },
      {
        q: "时间是怎么走的？为什么聊着聊着季度就变了？",
        body: "<p>前十五个季度，每季约有 <strong>600 秒（10 分钟）</strong>自然探索时间；第四年夏季不计时。自由走动时，季度进度会推进；读对白、想选项、看手机消息和欣赏插画时，时间暂停。</p><p>跨地图、完成部分行程与活动会另算耗时。没读完的消息、没赴的约不会把季度卡住；换季后，人物和公共事件会按已经发生的情况继续。</p>"
      },
      {
        q: "主线、支线和日常互动分别做什么？",
        body: "<p><strong>产业主线</strong>从育苗、试种、管护，一路写到采收、加工、品牌、市场和文旅；<strong>人物支线</strong>写吴言、林岚、刘主任一家等人在工作之外的生活；<strong>日常互动</strong>包括看手机、赴约、吃饭喝茶、逛街、打球、骑车和和街坊闲聊。</p><p>游戏分别记录“知道、答应、到场、结果”。在手机上回一句“我会去”不算到场；会上答应的事，也要真的去做才算完成。</p>"
      },
      {
        q: "怎么存档？走错一步还能回头吗？",
        body: "<p>游戏有三个本地存档栏位，支持手动保存、复制到空栏位和带确认的删除；切换地图时会自动保存。在可游玩的室外地图里按 <kbd>F5</kbd> 手动存档。</p><p>想看看另一种选择，不用重新开档：在存档页把当前进度复制到空栏位，就能从同一个路口往两个方向走。存档保存在本机用户目录。</p>"
      },
      {
        q: "为什么骑车时不能和人或门互动？",
        body: "<p>靠近停放的电动车按 <kbd>R</kbd> 上车，速度是步行的 4 倍；再按 <kbd>R</kbd> 下车，车会停在原地。骑行只开放于县城、西山村和山路。</p><p>骑车经过人物、门前或道具时不会触发交互，也不会自动下车。先停稳，按 <kbd>R</kbd> 下车，再按 <kbd>E</kbd> 交互。</p>"
      },
      {
        q: "游戏有多少内容？会很快到结局吗？",
        body: "<p>正文是四年、十六个季度，结局判定共 <strong>23 种</strong>，其中包含较早结束旅程的“工作另有安排”。结尾的五幕回望会读取四年来实际的种植、采收、销售、店面和人物状态。</p><p>第四年夏天不计时。可以先拜访朋友、吃顿饭、去各处道别，也可以直接回住处合箱；告别不会改写之前已经产生的产业结果。</p>"
      },
      {
        q: "实机截图和宣传片什么时候上线？",
        body: "<p>v0.1.0 安装包已经可以下载；正式实机截图和宣传片还在整理，没有准确日期。之后会直接补到对应位置，不拿别的画面代替实机截图。</p>"
      }
    ]
  },

  team: {
    status: "署名位已预留",
    note: "制作团队正式名单与署名顺序尚待确认；本页不预填任何姓名。",
    groups: [
      { role: "策划与剧本", names: [] },
      { role: "程序与系统", names: [] },
      { role: "美术与角色", names: [] },
      { role: "音乐与声音", names: [] },
      { role: "测试与田野调研", names: [] },
      { role: "特别鸣谢", names: [] }
    ]
  },

  feedback: {
    issuesNew: "https://github.com/guangnianye/nanjian-no-coffee-release/issues/new",
    bugTemplate: "bug-report.yml",
    suggestionTemplate: "suggestion.yml",
    email: null
  },

  share: {
    title: "南涧没有咖啡｜官方网站",
    text: "分享《南涧没有咖啡》官方网站。"
  }
};
