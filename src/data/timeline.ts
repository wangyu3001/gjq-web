export interface Film {
  title: string;
  year: number;
  role: string;
  description: string;
  image?: string;
}

export interface Era {
  id: string;
  title: string;
  subtitle: string;
  yearRange: string;
  portrait: string;
  eraLabel: string;
  films: Film[];
}

export const eras: Era[] = [
  {
    id: 'foundation',
    title: '奠基年代',
    subtitle: 'Foundation Era',
    yearRange: '1963 - 1983',
    portrait: '/miyazaki-youth.jpg',
    eraLabel: '青年画手',
    films: [
      {
        title: '鲁邦三世 (TV)',
        year: 1971,
        role: '导演',
        description: '宫崎骏首次担任导演的电视动画作品，为传奇怪盗鲁邦三世注入了独特的动作美学与幽默感。',
      },
      {
        title: '熊猫家族',
        year: 1972,
        role: '编剧',
        description: '温馨的家庭动画，讲述小女孩米米与熊猫父子之间的奇妙缘分，奠定了宫崎骏日后对家庭主题的执着。',
      },
      {
        title: '未来少年柯南 (TV)',
        year: 1978,
        role: '导演 / 角色设计',
        description: '宫崎骏执导的第一部电视动画系列，展现了他对飞行、废墟与少年冒险的永恒热爱。',
      },
      {
        title: '鲁邦三世：卡里奥斯特罗之城',
        year: 1979,
        role: '导演 / 编剧',
        description: '宫崎骏的电影导演处女作，被誉为史上最伟大的动画冒险电影之一。',
      },
      {
        title: '风之谷',
        year: 1984,
        role: '导演 / 编剧',
        description: '改编自宫崎骏同名漫画，讲述娜乌西卡在腐海与人类文明之间的抉择，开启了吉卜力时代。',
        image: '/film-nausicaa.jpg',
      },
    ],
  },
  {
    id: 'golden',
    title: '黄金年代',
    subtitle: 'Golden Era',
    yearRange: '1984 - 1996',
    portrait: '/miyazaki-prime.jpg',
    eraLabel: '画坊主人',
    films: [
      {
        title: '天空之城',
        year: 1986,
        role: '导演 / 编剧',
        description: '少年巴鲁与少女希达追寻漂浮在空中的神秘国度拉普达，充满蒸汽朋克与反战思考。',
      },
      {
        title: '龙猫',
        year: 1988,
        role: '导演 / 编剧',
        description: '草壁姐妹随父亲搬到乡下，在森林中邂逅了神秘的精灵生物龙猫。吉卜力最温暖治愈的象征。',
        image: '/film-totoro.jpg',
      },
      {
        title: '魔女宅急便',
        year: 1989,
        role: '导演 / 编剧 / 制作人',
        description: '13岁的魔女琪琪独自到陌生城市修行，在失去魔法后找到了真正的自己——独立与成长的赞歌。',
      },
      {
        title: '红猪',
        year: 1992,
        role: '导演 / 编剧',
        description: '被诅咒变成猪的前王牌飞行员波鲁克，在亚得里亚海上空与飞行海盗对决。成人世界的浪漫寓言。',
      },
      {
        title: 'On Your Mark',
        year: 1995,
        role: '导演 / 编剧',
        description: '宫崎骏为恰克与飞鸟创作的6分钟音乐短片，充满未来感与救赎主题。',
      },
    ],
  },
  {
    id: 'legendary',
    title: '封神年代',
    subtitle: 'Legendary Era',
    yearRange: '1997 - 2011',
    portrait: '/miyazaki-middle.jpg',
    eraLabel: '动画之神',
    films: [
      {
        title: '幽灵公主',
        year: 1997,
        role: '导演 / 编剧',
        description: '虾夷族少年阿席达卡被诅咒后踏上西行之途，卷入人类与森林神灵之间的战争。宫崎骏最大气的史诗。',
      },
      {
        title: '千与千寻',
        year: 2001,
        role: '导演 / 编剧',
        description: '10岁的千寻误入神灵世界，为救出变成猪的父母在汤屋工作。奥斯卡最佳动画长片，日本影史票房冠军。',
      },
      {
        title: '哈尔的移动城堡',
        year: 2004,
        role: '导演 / 编剧',
        description: '少女苏菲被诅咒变成老妇人后，进入了魔法师哈尔的行走城堡。反战主题与魔法浪漫完美融合。',
      },
      {
        title: '悬崖上的金鱼公主',
        year: 2008,
        role: '导演 / 编剧',
        description: '人鱼公主波妞与男孩宗介的纯真友谊，回归手绘质感的温暖之作。',
      },
    ],
  },
  {
    id: 'return',
    title: '回归年代',
    subtitle: 'Return Era',
    yearRange: '2012 - 至今',
    portrait: '/miyazaki-late.jpg',
    eraLabel: '永恒画笔',
    films: [
      {
        title: '起风了',
        year: 2013,
        role: '导演 / 编剧',
        description: '以零式战斗机设计师堀越二郎的生平为蓝本，在梦想与战争之间寻找人性之光。宫崎骏 longest retirement 前的最后一部作品。',
      },
      {
        title: '毛毛虫波罗',
        year: 2018,
        role: '导演 / 编剧',
        description: '宫崎骏首次尝试全CG制作的短片，讲述一只毛毛虫从出生到化茧成蝶的七天生命旅程。',
      },
      {
        title: '你想活出怎样的人生',
        year: 2023,
        role: '导演 / 编剧',
        description: '少年牧真人在苍鹭的引导下进入异世界，宫崎骏以这部作品总结自己的一生与创作哲学，再次斩获奥斯卡最佳动画长片。',
      },
    ],
  },
];
