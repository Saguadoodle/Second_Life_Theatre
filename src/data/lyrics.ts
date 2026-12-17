import type { TrackNumber } from '../types/playbill';

/**
 * All 17 verified musical tracks for 《第二人生剧场》 (2026.12.24).
 * Foreign tracks include line-by-line Chinese translations so audiences
 * can follow both the original performance and dramatic meaning in real time.
 */
export const MUSICAL_TRACKS: Record<string, TrackNumber> = {
  edelweiss: {
    id: 'edelweiss',
    title: 'Edelweiss',
    subtitleZh: '雪绒花',
    language: 'en-zh',
    creators: '词：Oscar Hammerstein II · 曲：Richard Rodgers',
    goldenLine: 'Blossom of snow, may you bloom and grow forever.',
    stanzas: [
      [
        { text: 'Edelweiss, Edelweiss', zh: '雪绒花，雪绒花' },
        { text: "Ev'ry morning you greet me", zh: '每天清晨迎接我' },
        { text: 'Small and white, clean and bright', zh: '小而白，洁而亮' },
        { text: 'You look happy to meet me', zh: '向我微笑致意' },
        { text: 'Blossom of snow, may you bloom and grow', zh: '雪白花朵，愿你常开不败' },
        { text: 'Bloom and grow forever', zh: '永远芬芳成长' },
      ],
      [
        { text: 'Edelweiss, Edelweiss', zh: '雪绒花，雪绒花' },
        { text: 'Bless my homeland forever', zh: '请永远保佑我的故乡' },
      ],
    ],
  },

  'so-long-farewell': {
    id: 'so-long-farewell',
    title: 'So Long, Farewell',
    subtitleZh: '再见，道别',
    language: 'en-zh',
    creators: '词：Oscar Hammerstein II · 曲：Richard Rodgers',
    goldenLine: 'So long, farewell, auf Wiedersehen, goodbye.',
    stanzas: [
      [
        { text: "There's a sad sort of clanking from the clock in the hall", zh: '大厅座钟敲出带点伤感的声响' },
        { text: 'And the bells in the steeple too', zh: '尖塔上的钟声也随之回荡' },
        { text: 'And up in the nursery an absurd little bird', zh: '育儿室里那只滑稽的小布谷鸟' },
        { text: 'Is popping out to say cuckoo!', zh: '探出头来叫着“布谷！”' },
        { text: 'Regretfully they tell us', zh: '它们带着遗憾告诉我们' },
        { text: 'But firmly they compel us', zh: '却又坚定地催促我们' },
        { text: 'To say goodbye... to you', zh: '该向诸位……道别了' },
      ],
      [
        { text: 'So long, farewell, auf Wiedersehen, goodbye', zh: '再会，别了，后会无期，道一声晚安' },
        { text: 'I hate to go and leave this pretty sight', zh: '真舍不得离开这动人的夜晚' },
        { text: 'So long, farewell, auf Wiedersehen, adieu', zh: '再会，别了，挥手道别' },
        { text: 'Adieu, adieu, to you and you and you', zh: '向你、向你、向每一位致意' },
      ],
      [
        { text: 'So long, farewell, au revoir, auf Wiedersehen', zh: '再会，别了，期待重逢' },
        { text: "I'd like to stay and taste my first champagne", zh: '多想留下来品尝第一口香槟' },
        { text: 'So long, farewell, auf Wiedersehen, goodbye', zh: '再会，别了，道一声再见' },
      ],
      [
        { text: 'I leave and heave a sigh and say goodbye—', zh: '我轻轻叹口气，转身分手道别——' },
        { text: "I'm glad to go, I cannot tell a lie", zh: '说句实话，我其实挺开心要睡啦' },
        { text: 'I flit, I float, I fleetly flee, I fly', zh: '我轻盈飘去，飞快溜走，如鸟儿轻飞' },
        { text: 'The sun has gone to bed and so must I', zh: '太阳早已入睡，我也该上床了' },
      ],
      [
        { text: 'So long, farewell, auf Wiedersehen, goodbye', zh: '再会，别了，后会无期，再见' },
        { text: 'Goodbye, goodbye, goodbye...', zh: '再见，再见，再见……' },
      ],
    ],
  },

  'tough-love': {
    id: 'tough-love',
    title: 'Tough Love',
    subtitleZh: '严厉的爱（后妈茶话会）',
    language: 'en-zh',
    creators: '出处：PattyCake Productions《The Villains Lair》',
    goldenLine: "Maybe you'd call it cruel, but others would call it love — Tough Love!",
    stanzas: [
      [
        { speaker: 'Lady Tremaine 灰姑娘后妈', text: 'Ever since I was a girl, my own mother vowed', zh: '打我年少时起，母亲便立下铁律' },
        { text: 'I must find a way to power through a noble brow', zh: '唯有借由显赫门第，方能攀上权力之巅' },
        { text: 'I married once for love, then my senses came', zh: '第一回我为爱出嫁，旋即幡然醒悟' },
        { text: "I must marry for the stature of my husband's name", zh: '婚姻必须换来声望与地位' },
        { text: 'Onto marriage number two, I knew what I had to do', zh: '踏入第二段婚姻，我早已胸有成竹' },
        { text: 'And my poor husband fell ill in a year or two', zh: '我可怜的丈夫，不过一两年便一病不起' },
        { text: 'Solved problem number one, now to problem number two', zh: '搞定了第一个麻烦，该轮到第二个了' },
        { text: 'His doe-eyed little girl with a gentle point of view', zh: '他那双小鹿般温顺天真的女儿' },
        { text: "I told her if she stayed that she'd have to earn her keep, and so she became the maid!", zh: '我告诉她留下就得自己谋生，于是她便成了女仆！' },
      ],
      [
        { speaker: 'Drizella & Anastasia', text: 'She was lazy! She was crazy! She was talking to the mice!', zh: '她又懒！她又疯！还整天和老鼠说话！' },
        { speaker: 'Lady Tremaine', text: 'She was hopelessly naive, so she had to pay the price', zh: '她天真得无药可救，自然要付出代价' },
        { text: 'I moved her to the attic, out of sight and out of mind', zh: '我把她挪到阁楼，眼不见心不烦' },
        { text: "I could have thrown her out, but I'm benevolent and kind", zh: '本可以把她赶出家门，全怪我心太善' },
      ],
      [
        { speaker: 'Chorus 副歌', text: 'So you lock them up, throw away the key!', zh: '所以把她们锁起来，钥匙丢进深渊！' },
        { text: "There's one on every family tree", zh: '每棵家谱树上总有这么个刺头' },
        { text: 'Break their spirit so they obey', zh: '折断她们的傲骨，让她们乖乖顺从' },
        { text: "Now they'll do anything you say", zh: '从此对你言听计从' },
        { text: "Maybe you'd call it cruel, but others would call it love... Tough Love!", zh: '或许你称它残忍，旁人却唤它作爱……严厉的爱！' },
      ],
      [
        { speaker: 'Mother Gothel 葛朵妈妈', text: 'Oh, no, they are so cute when they are little', zh: '哎呀，小时候她们多可爱' },
        { text: 'But then they grow up and just ruin everything', zh: '一长大就把一切全毁了' },
        { text: 'But then one day I came across a flower growing free', zh: '直到某天我遇见那朵自由盛放的魔花' },
        { text: 'Its magic kept me young, so I kept it all for me', zh: '它的魔力令我青春永驻，我自然占为己有' },
        { text: 'So I borrowed her and locked her up and hid her in a tower', zh: '于是我“借”走了女婴，把她藏进高塔' },
        { text: 'Her own tower with a water view, and she runs away the first chance she gets!', zh: '独享湖景高塔，她倒好，一有机会就逃跑！' },
      ],
      [
        { speaker: 'Evil Queen 邪恶皇后', text: 'Far and wide, I rule the kingdom with a heavy hand', zh: '我以铁腕统御四方王国' },
        { text: 'But his child blocked the way to me and fairest of them all', zh: '偏偏他的女儿挡住了我成为“世间最美”的路' },
        { text: 'She had to go, and so she did, and you know what they say', zh: '她非走不可，也果然走了——俗话说得好' },
        { text: 'An apple once a day keeps your enemies away', zh: '一天一苹果，敌人远离我' },
      ],
      [
        { speaker: 'All 合唱', text: 'Our idea for a happy home is one where we live all alone', zh: '我们心中的幸福家园，就是只剩自己独居' },
        { text: 'Dark — Depressing — Desolate — Now let us all drink to that!', zh: '阴暗——压抑——荒凉——为此干杯！' },
        { text: 'Call us wicked and call us mean, cruel and everything in between', zh: '骂我们邪恶刻薄、冷酷无情也无妨' },
        { text: 'This is what we call love... Tough Love!', zh: '这便是我们所说的爱……严厉的爱！' },
      ],
    ],
  },

  'i-see-the-light': {
    id: 'i-see-the-light',
    title: 'I See the Light',
    subtitleZh: '我看见光芒',
    language: 'en-zh',
    creators: '词：Glenn Slater · 曲：Alan Menken',
    goldenLine: "And at last I see the light, and it's like the fog has lifted.",
    stanzas: [
      [
        { speaker: 'Rapunzel 乐佩', text: 'All those days watching from the windows', zh: '那些倚窗远望的漫长白昼' },
        { text: 'All those years outside looking in', zh: '那些置身事外窥探世界的岁月' },
        { text: 'All that time never even knowing', zh: '那么多时光里竟浑然不觉' },
        { text: "Just how blind I've been", zh: '自己曾是多么盲目' },
        { text: "Now I'm here blinking in the starlight", zh: '此刻我在星光与天灯下眨眼' },
        { text: "Now I'm here suddenly I see", zh: '此刻我豁然开朗' },
        { text: "Standing here it's oh so clear", zh: '站在这里一切无比澄澈' },
        { text: "I'm where I'm meant to be", zh: '这便是我命中注定的归处' },
      ],
      [
        { text: 'And at last I see the light', zh: '我终于看见了那束光芒' },
        { text: "And it's like the fog has lifted", zh: '仿佛漫天迷雾轰然散尽' },
        { text: 'And at last I see the light', zh: '我终于看见了那束光芒' },
        { text: "And it's like the sky is new", zh: '仿佛整片夜空焕然一新' },
        { text: "And it's warm and real and bright", zh: '它是如此温暖、真实而明亮' },
        { text: 'And the world has somehow shifted', zh: '世界在不知不觉间悄然改变' },
        { text: 'All at once everything looks different', zh: '一瞬间万物皆已不同' },
        { text: 'Now that I see you', zh: '只因我望见了你' },
      ],
      [
        { speaker: 'Flynn Rider 尤金', text: 'All those days chasing down a daydream', zh: '那些追逐虚幻白日梦的日子' },
        { text: 'All those years living in a blur', zh: '那些活在混沌迷蒙里的经年' },
        { text: 'All that time never truly seeing', zh: '从未真正看清过' },
        { text: 'Things the way they were', zh: '世间原本的模样' },
        { text: "Now she's here shining in the starlight", zh: '如今她在星光里熠熠生辉' },
        { text: "Now she's here suddenly I know", zh: '如今我忽然明了' },
        { text: "If she's here it's crystal clear", zh: '只要她在身旁，前路便无比清晰' },
        { text: "I'm where I'm meant to go", zh: '这便是我心之所向' },
      ],
      [
        { speaker: 'Rapunzel & Flynn 合唱', text: 'And at last I see the light', zh: '我们终于看见了那束光芒' },
        { text: "And it's like the fog has lifted", zh: '仿佛漫天迷雾轰然散尽' },
        { text: 'And at last I see the light', zh: '我们终于看见了那束光芒' },
        { text: "And it's like the sky is new", zh: '仿佛整片夜空焕然一新' },
        { text: "And it's warm and real and bright", zh: '它是如此温暖、真实而明亮' },
        { text: 'And the world has somehow shifted', zh: '世界在不知不觉间悄然改变' },
        { text: 'All at once everything looks different', zh: '一瞬间万物皆已不同' },
        { text: 'Now that I see you, now that I see you', zh: '只因我望见了你，望见了你' },
      ],
    ],
  },

  dingdong: {
    id: 'dingdong',
    title: 'DingDong',
    subtitleZh: '叮咚',
    language: 'fr-zh',
    creators: '法语音乐剧《Le Rouge et le Noir》· 词：Zazie / Vincent Baguian',
    goldenLine: 'Vois-tu la passion ou la raison ? Le cœur bat-il à la bonne heure ?',
    stanzas: [
      [
        { text: "Il est temps, on l'attend, on le dessine", zh: '时机已至，我们期盼着、勾勒着它' },
        { text: "On se pare, se prépare, on s'y destine", zh: '我们盛装以待，奔赴既定的宿命' },
        { text: "On s'unit, se choisit, nos vies sont liées", zh: '彼此结合、抉择，人生从此相连' },
        { text: 'Il nous prend, nous surprend mais on implore', zh: '它突袭而来，令我们惊愕却又暗自祈求' },
        { text: 'Le démon, ce poison qui nous dévore', zh: '那吞噬心神的魔鬼与毒药' },
        { text: "On se damne et s'enflamme pour l'éternité", zh: '宁愿沉沦燃烧，直至永恒' },
      ],
      [
        { text: "Moi j'ai dit oui au nom des enfants qu'on espère", zh: '我曾以期盼中的孩子之名应下婚约' },
        { text: 'Il faut voir en son mari déjà le père', zh: '把丈夫只当作未来的父亲看待' },
        { text: 'Moi je donnerai la vie pour être près de lui', zh: '而我愿献出生命，只为靠近他身旁' },
        { text: 'Voilà mon paradis', zh: '那便是我心之天堂' },
      ],
      [
        { speaker: 'Refrain 副歌', text: 'Dis-moi ce qui cloche au fond de nous, Ding Dong', zh: '告诉我，我们心底究竟错在何处，叮咚' },
        { text: 'Vois-tu la passion ou la raison ? Ding Dong, Ding Dong', zh: '你看见的是激情，还是理智？叮咚，叮咚' },
        { text: 'Le cœur bat-il à la bonne heure ?', zh: '心跳可曾合上世俗的节拍？' },
        { text: "Mais qu'est-ce qui nous pousse au ventre rond, Ding Dong ?", zh: '究竟是什么推着我们步入既定轨迹，叮咚？' },
        { text: "C'est plus fort que nous, on voudrait faire le monde, Ding Dong", zh: '这冲动比理智更汹涌，我们渴望拥抱整个世界，叮咚' },
        { text: "L'heure qui sonne fait-elle le bonheur ?", zh: '敲响的钟声，当真能带来幸福吗？' },
      ],
      [
        { text: 'Mon amant, ce roman je le devine', zh: '我的爱人，这场小说般的爱恋我已隐约预见' },
        { text: "Je m'y vois, je m'y noie, nous imagine", zh: '我在其中沉溺、浮想联翩' },
        { text: "Quand chavire le désir d'un rêve à jamais", zh: '当渴望在梦境里彻底倾覆' },
        { text: 'Moi j’ai déjà dit oui au diable qui m’emporte', zh: '我早已向掳走灵魂的魔鬼点头应允' },
        { text: "Oh mon dieu, moi c'est la vertu qui l'emporte", zh: '天哪，而我仍死守着道德与清白' },
        { text: "Mais qu'importe, nous fuyons la même tragédie", zh: '可无论如何，我们都在逃避同一场宿命悲剧' },
      ],
      [
        { text: 'Seigneur, pardonnez nos erreurs', zh: '主啊，请宽恕我们的过错' },
        { text: 'Libérez-nous de nos peines que nos vies de femmes entraînent', zh: '将我们从身为女子所背负的枷锁与苦痛中释放' },
        { text: "J'ai peur de vouloir laisser quand même", zh: '我害怕自己终究还是渴望放手一搏' },
        { text: 'Livrer mon corps, tomber encore dans ce faux paradis…', zh: '交出自我，再度坠入这虚幻的天堂……' },
      ],
    ],
  },

  'dors-mon-ange': {
    id: 'dors-mon-ange',
    title: 'Dors mon ange',
    subtitleZh: '睡吧，我的天使',
    language: 'fr-zh',
    creators: '法语音乐剧《Mozart, l’opéra rock》· 词：Vincent Baguian · 曲：Dove Attia 等',
    goldenLine: "C'est mon enfance qui s'envole, ce sont mes rêves que l'on viole.",
    stanzas: [
      [
        { text: "Le sourire qui s'allume", zh: '悄然点亮的微笑' },
        { text: "Le regard qui s'embrume", zh: '渐渐朦胧的目光' },
        { text: "Et tu t'en vas danser au ciel", zh: '而你离去，奔赴天国起舞' },
        { text: "Tu m'apaises, tu me mens", zh: '你安抚我，却也温柔地欺骗了我' },
        { text: 'Puis tu glisses doucement', zh: '随后你轻柔地滑落' },
        { text: 'Vers le plus beau des sommeils', zh: '坠入最静谧甜美的长眠' },
      ],
      [
        { speaker: 'Refrain 副歌', text: 'Dors, mon ange', zh: '睡吧，我的天使' },
        { text: "Dans l'éternelle candeur", zh: '沉睡在永恒的纯白之中' },
        { text: 'Dors, mon ange', zh: '睡吧，我的天使' },
        { text: 'Le ciel est ta demeure', zh: '苍穹便是你的归宿' },
        { text: 'Vole, mon ange', zh: '飞翔吧，我的天使' },
        { text: 'La vie est plus douce ailleurs', zh: '彼岸的人生定会更加温柔' },
      ],
      [
        { text: 'Dors, dors, dors, mon ange dors...', zh: '睡吧，睡吧，我的天使安睡吧……' },
        { text: "Les cloches sonnent l'Angélus", zh: '远方教堂已敲响晚祷的钟声' },
        { text: 'Vole, vole, vole...', zh: '飞吧，飞吧，飞向远方……' },
        { text: "C'est mon enfance qui s'envole", zh: '飞逝的是我的整个童年' },
        { text: "Ce sont mes rêves que l'on viole", zh: '是被世俗无情亵渎的梦想' },
      ],
      [
        { text: 'Je suis un funambule, suspendue dans la brume', zh: '我是悬在浓雾里的走钢索之人' },
        { text: 'Je marche sur le fil de tes pas', zh: '踏着你留下的足迹艰难前行' },
        { text: 'Je titube, je bascule, et je plonge dans l’écume', zh: '我踉跄、失衡，坠入记忆的浪沫' },
        { text: 'Des jours qui me parlent de toi', zh: '坠入那些仍在低语着你的旧日时光' },
      ],
      [
        { speaker: 'Final 尾声', text: "Dors, mon ange, dans l'éternelle candeur", zh: '睡吧，我的天使，安眠于永恒纯真之中' },
        { text: 'Dors, mon ange, le ciel est ta demeure', zh: '睡吧，我的天使，天堂便是你的归宿' },
        { text: 'Vole, mon ange, le temps pansera ma douleur', zh: '飞吧，我的天使，时间终会抚平我的伤痛' },
      ],
    ],
  },

  'man-of-la-mancha': {
    id: 'man-of-la-mancha',
    title: 'Man of La Mancha (I, Don Quixote)',
    subtitleZh: '我，堂吉诃德',
    language: 'en-zh',
    creators: '词：Joe Darion · 曲：Mitch Leigh',
    goldenLine: 'I am I, Don Quixote, the Lord of La Mancha — onward to glory I go!',
    stanzas: [
      [
        { speaker: 'Don Quixote 堂吉诃德', text: 'Hear me now, oh, thou bleak and unbearable world,', zh: '听我宣告吧，这荒凉而令人难以忍受的尘世！' },
        { text: 'Thou art base and debauched as can be;', zh: '你是如此卑劣、堕落而不堪；' },
        { text: 'And a knight with his banners all bravely unfurled', zh: '如今一位骑士已无畏展开战旗' },
        { text: 'Now hurls down his gauntlet to thee!', zh: '向这混浊世道掷下决斗的手套！' },
      ],
      [
        { speaker: 'Don Quixote & Sancho 合唱', text: 'I am I, Don Quixote, the Lord of La Mancha,', zh: '我就是我，堂吉诃德，拉曼查的骑士！' },
        { text: 'My destiny calls and I go,', zh: '命运正在召唤，我即刻启程，' },
        { text: 'And the wild winds of fortune will carry me onward,', zh: '命运的狂风将推着我一往无前，' },
        { text: 'Oh, whithersoever they blow.', zh: '无论它将吹向天涯何处。' },
        { text: 'Whithersoever they blow, onward to glory I go!', zh: '无论风吹何方，我皆奔赴荣耀之巅！' },
      ],
      [
        { speaker: 'Sancho 桑丘', text: "I'm Sancho! Yes, I'm Sancho!", zh: '我是桑丘！没错，我就是桑丘！' },
        { text: "I'll follow my master till the end!", zh: '我将追随我的主人直到天荒地老！' },
        { text: "I'll tell all the world proudly", zh: '我要骄傲地向全世界宣告：' },
        { text: "I'm his squire, I'm his friend!", zh: '我是他的侍从，更是他的挚友！' },
      ],
      [
        { speaker: 'Don Quixote', text: 'Hear me, heathens and wizards and serpents of sin,', zh: '听好了，异端、恶巫与罪恶的毒蛇，' },
        { text: 'All your dastardly doings are past!', zh: '你们一切卑鄙行径皆已终结！' },
        { text: 'For a holy endeavor is now to begin,', zh: '一场神圣的远征正由此开启，' },
        { text: 'And virtue shall triumph at last!', zh: '美德终将赢得最后的凯旋！' },
      ],
      [
        { speaker: 'Don Quixote & Sancho', text: 'I am I, Don Quixote, the Lord of La Mancha,', zh: '我就是我，堂吉诃德，拉曼查的骑士！' },
        { text: 'A name all the world soon will know!', zh: '这名字很快将响彻整个世界！' },
        { text: 'Whithersoever they blow, onward to glory I go!', zh: '任凭狂风呼啸，我只管奔向荣耀！' },
      ],
    ],
  },

  aldonza: {
    id: 'aldonza',
    title: 'Aldonza',
    subtitleZh: '阿尔东莎',
    language: 'en-zh',
    creators: '词：Joe Darion · 曲：Mitch Leigh',
    goldenLine: 'Blows and abuse I can take and give back again — tenderness I cannot bear!',
    stanzas: [
      [
        { speaker: 'Don Quixote', text: 'My lady...', zh: '我的淑女……' },
        { speaker: 'Aldonza 阿尔东莎', text: 'I am not your lady! I am not any kind of a lady!', zh: '我不是你的淑女！我从来不是什么淑女！' },
        { text: 'I was spawned in a ditch by a mother who left me there,', zh: '我生于泥沟，被生母遗弃在寒风里，' },
        { text: 'Naked and cold and too hungry to cry;', zh: '赤身裸体、冻僵挨饿，连哭都哭不出声；' },
        { text: "I never blamed her, I'm sure she left hoping", zh: '我从未怪过她，她走时一定盼着' },
        { text: "That I'd have the good sense to die!", zh: '我懂事一点，干脆死在那里！' },
      ],
      [
        { speaker: 'Don Quixote', text: 'And still thou art my lady.', zh: '可你依然是我的淑女。' },
        { speaker: 'Aldonza', text: 'And still he torments me! How should I be a lady?', zh: '他还在折磨我！我拿什么做淑女？' },
        { text: "Won't you look at me, look at me, God, won't you look at me!", zh: '你睁眼看看我，天啊，你好好看看我！' },
        { text: 'Born on a dung heap to die on a dung heap,', zh: '生在污秽之中，也将死于污秽之中，' },
        { text: 'A strumpet men use and forget!', zh: '不过是个任人践踏遗忘的下贱女人！' },
      ],
      [
        { speaker: 'Don Quixote', text: 'Never deny thou art Dulcinea.', zh: '切莫否认，你就是杜尔西内娅。' },
        { speaker: 'Aldonza', text: 'Take the clouds from your eyes and see me as I really am!', zh: '拂去你眼中的迷雾，看看我真正的样子！' },
        { text: 'You have shown me the sky, but what good is the sky', zh: '你让我仰望过苍穹，可苍穹于我何用？' },
        { text: "To a creature who'll never do better than crawl?", zh: '对于一个注定只能在泥泞里爬行的生灵！' },
        { text: "Can't you see what your gentle insanities do to me?", zh: '你难道看不见，你那温柔的疯癫对我做了什么？' },
        { text: 'Rob me of anger and give me despair!', zh: '夺走我赖以生存的愤怒，只留给我满心绝望！' },
        { text: 'Blows and abuse I can take and give back again,', zh: '拳打与凌辱我都受得住，也能加倍奉还，' },
        { text: 'Tenderness I cannot bear!', zh: '唯有温柔——我承受不起！' },
        { text: 'I am no one! I am nothing! I am only Aldonza...', zh: '我什么都不是！我只是阿尔东莎……' },
      ],
      [
        { speaker: 'Don Quixote', text: 'Now and forever thou art my lady Dulcinea... Aldonza.', zh: '此时此刻，直至永恒，你皆是我的杜尔西内娅……阿尔东莎。' },
      ],
    ],
  },

  'waiting-on-a-wish': {
    id: 'waiting-on-a-wish',
    title: 'Waiting on a Wish',
    subtitleZh: '静候心愿',
    language: 'en-zh',
    creators: '词/曲：Benj Pasek & Justin Paul（电影《Snow White》2025）',
    goldenLine: 'I close my eyes and see the girl I am meant to be.',
    stanzas: [
      [
        { text: 'Little girl at a lonely well', zh: '孤寂古井边的小女孩' },
        { text: 'With the same little tale to tell', zh: '一遍遍低诉着同样的故事' },
        { text: 'Feeling trapped by the walls that hold her', zh: '被四周高墙困锁于原地' },
        { text: "Feeling stuck in the story they've told her", zh: '被困在旁人为她写好的剧本里' },
        { text: 'Another day where she fades away', zh: '又一日悄无声息地黯淡下去' },
        { text: 'Never daring to disobey', zh: '从未敢越雷池一步' },
        { text: "So she's dreaming all alone, sharing secrets with the stone", zh: '于是她独自做梦，只向井石倾吐心事' },
      ],
      [
        { text: 'Waiting on a wish?', zh: '只是在静候一个心愿吗？' },
        { text: 'Little girl by a wild wood', zh: '荒野密林边的小女孩' },
        { text: 'How she tries to be someone good', zh: '她是多么努力想成为善良之人' },
        { text: "But in the shadow the kingdom's caught in", zh: '可王国早已被阴霾笼罩' },
        { text: 'Somehow, fairness is long forgotten', zh: '公正不知何时早已被遗忘' },
        { text: 'So will she rise or bow her head?', zh: '她究竟会昂首挺立，还是低眉顺从？' },
        { text: 'Will she lead or just be led?', zh: '她会执起火炬引领，还是随波逐流？' },
        { text: "Is she the girl she always said she'd be?", zh: '她还是自己曾立誓成为的那个女孩吗？' },
        { text: "I'm waiting on a wish", zh: '我仍在等待一个心愿' },
      ],
      [
        { text: 'Beneath a thousand treetops', zh: '在千重树冠的星穹之下' },
        { text: 'And as the silver sky stops', zh: '当银色天幕静止凝望' },
        { text: 'I long to leave the walls behind', zh: '我渴望挣脱高墙，奔向远方' },
      ],
      [
        { text: 'Waiting on a wish, holding out for someday', zh: '等待一个心愿，守望遥远的某一天' },
        { text: 'Hoping somehow, some way', zh: '祈盼终有那么一种可能' },
        { text: "I'll become my father's daughter", zh: '我能活成不负父亲期许的模样' },
        { text: 'I close my eyes and see the girl I am meant to be', zh: '闭上双眼，我看见注定成为的那个自己' },
        { text: "Is she a part of me I've yet to find?", zh: '她是否本就沉睡在我尚未寻见的内心深处？' },
        { text: 'Wondering, "Will she appear? Or will I be forever here, waiting on a wish?"', zh: '轻声自问：“她会出现吗？还是我将永远停在这里，守望一个心愿？”' },
      ],
    ],
  },

  'fengsheng-miwu': {
    id: 'fengsheng-miwu',
    title: '迷雾',
    language: 'zh',
    creators: '原创音乐剧《风声》· 总制作/作曲：阿云嘎 · 作词：歌特',
    goldenLine: '1941 裘庄密室暗流涌动，在重重迷雾里寻找传递微光的出口。',
    isCuratedExcerpt: true,
    sceneGuide:
      '本唱段拉开裘庄审讯的悬疑序幕。在四面封锁、彼此试探的密闭空间中，众人各怀鬼胎、真假难辨；低沉推进的旋律勾勒出 1941 年风雨欲来的紧张气息，也埋下李宁玉与顾小梦在危机中试探交锋的伏笔。',
    stanzas: [
      [
        { speaker: '【戏剧导赏】', text: '本唱段完整舞台唱词受原剧版权保护，演出时请随舞台光影与演员的呼吸节奏沉浸感受。' },
      ],
      [
        { speaker: '【聆听焦点】', text: '留意弦乐与人声交织出的压迫感——每一句试探都暗藏锋芒，每一次停顿都是生死博弈的留白。' },
      ],
    ],
  },

  'fengsheng-zhiji': {
    id: 'fengsheng-zhiji',
    title: '知己',
    language: 'zh',
    creators: '原创音乐剧《风声》· 作曲：阿云嘎 · 作词：歌特',
    goldenLine: '愿明天的你我惬意地生活如歌，盼花不会褪色，人也不会山海永隔。',
    stanzas: [
      [
        { text: '蜂追着虫儿飞' },
        { text: '倦鸟相依偎云归' },
        { text: '听梦里琴声似流水' },
        { text: '晚风熏人醉' },
      ],
      [
        { text: '愿明天的你我惬意地生活如歌' },
        { text: '盼花不会褪色 人也不会山海永隔' },
      ],
      [
        { text: '你像一叶浮萍在风霜中飘零' },
        { text: '只恨人心冷酷无情 前路难行' },
      ],
      [
        { text: '当我困在漆黑的长夜心寒如雪' },
        { text: '我听见窗外咏叹的云雀' },
        { text: '云雀在为你呼唤蓝天' },
        { text: '蓝天下的你有我陪伴' },
        { text: '每一滴眼泪 都会让你更勇敢' },
      ],
      [
        { text: '画美好的家园 温暖的星光璀璨' },
        { text: '画夏日的绚烂 烟雨入墨浸透笔端' },
        { text: '你像一潭湖水 闪烁一片清辉' },
        { text: '走在湖畔 我的身影被你描绘' },
      ],
      [
        { text: '记得那天你在我面前满脸鲜血' },
        { text: '你的伤深深刺痛我的心' },
        { text: '还好有你留在我身边' },
        { text: '陪我熬过黑夜和白天' },
        { text: '手心的温暖 融化寂寞的冰山' },
      ],
      [
        { text: '当我困在漆黑的长夜心寒如雪' },
        { text: '我听见窗外咏叹的云雀' },
        { text: '云雀在为你呼唤蓝天' },
        { text: '蓝天下的你有我陪伴' },
        { text: '在你的面前 我是透明的冰川' },
        { text: '风吹散了迷雾 让黎明照亮前路' },
      ],
    ],
  },

  'fengsheng-yushijusui': {
    id: 'fengsheng-yushijusui',
    title: '玉石俱碎',
    language: 'zh',
    creators: '原创音乐剧《风声》· 总制作/作曲：阿云嘎 · 作词：歌特',
    goldenLine: '宁作瓦全还是玉石俱碎？在绝境尽头以生命托付最后一道电波。',
    isCuratedExcerpt: true,
    sceneGuide:
      '全剧戏剧冲突的最高点之一。当情报濒临断绝、身份逼近暴露，李宁玉与顾小梦必须在生死之间做出破釜沉舟的抉择——字字铿锵的对峙之下，是隐秘而炽烈的信仰托付。',
    stanzas: [
      [
        { speaker: '【戏剧导赏】', text: '本唱段完整舞台唱词受原剧版权保护，请随现场双人高张力对手戏感受“宁为玉碎”的决绝与悲壮。' },
      ],
      [
        { speaker: '【聆听焦点】', text: '接续《知己》的温柔相守，本曲情绪急转直下、爆发力极强，呈现两位女性从彼此交付到生死诀别的震撼瞬间。' },
      ],
    ],
  },

  'die-weishenme': {
    id: 'die-weishenme',
    title: '为什么让我爱上你',
    language: 'zh',
    creators: '中国原创音乐剧《蝶》· 作曲：三宝 · 作词：关山',
    goldenLine: '宿命拉扯之下，爱意汹涌却身不由己——为什么偏偏让我爱上你。',
    isCuratedExcerpt: true,
    sceneGuide:
      '《蝶》解构中国经典《梁祝》：背负蝶族千年诅咒的祝英台本已认命成为联姻祭品，流浪诗人梁山伯的闯入却唤醒了她作为“人”的炽烈灵魂。面对族群重压与禁忌之爱，这首经典唱段以极富穿透力的声线，向冷酷宿命发出最痛彻的灵魂质问。',
    stanzas: [
      [
        { speaker: '【戏剧导赏】', text: '本唱段完整文学本唱词受原剧版权保护；此番由张旖旎携手特邀客串罗黛倾情演绎，还原第二幕中最具撕裂感的宿命对唱。' },
      ],
      [
        { speaker: '【聆听焦点】', text: '感受三宝宏大交响化的抒情旋律——从压抑的低语盘旋至泣血的高音呐喊，将“爱而不得却绝不回头”的悲剧美学推至极致。' },
      ],
    ],
  },

  'xianyiren-daan': {
    id: 'xianyiren-daan',
    title: '答案',
    language: 'zh',
    creators: '音乐剧《嫌疑人X的献身》· 作词：吕学平 · 作曲：张博',
    goldenLine: '世间最完美的答案，是无声的哭喊。',
    stanzas: [
      [
        { text: '曾想和过往一刀两端' },
        { text: '向前走去寻找生活的答案' },
        { text: '罪孽他已替我承担' },
        { text: '却是信念崩塌的开端' },
      ],
      [
        { text: '此刻一切已尘埃落定' },
        { text: '向前走 彼此不必再恐惧' },
        { text: '我们守护共同的秘密' },
        { text: '这是我生命中的片刻欢喜' },
      ],
      [
        { text: '我们在命运的两端' },
        { text: '是否有相似的痛感' },
        { text: '在每个忏悔的夜晚' },
        { text: '又将幸福一一归还' },
      ],
      [
        { text: '我就像烟火般短暂' },
        { text: '我也如灰烬般不堪' },
        { text: '谁写下最后的答案' },
        { text: '隐藏起真实的悲欢' },
      ],
      [
        { text: '可我无法再隐藏' },
        { text: '想要倾诉的愿望' },
        { text: '只有冷漠以对' },
        { text: '她才不会再受伤' },
      ],
      [
        { text: '我们像爱恨般短暂' },
        { text: '我们如命运般不堪' },
        { text: '就算孤独也想拥有' },
        { text: '人类最真实的悲欢' },
      ],
      [
        { text: '命运像烟火般短暂' },
        { text: '爱恨像灰烬般不堪' },
        { text: '世间最完美的答案' },
        { text: '是无声的哭喊' },
      ],
    ],
  },

  'taduici-theme': {
    id: 'taduici-theme',
    title: '她对此感到厌烦',
    language: 'zh',
    creators: '原创音乐剧《她对此感到厌烦》· 词：楚笛 / 陈天然 · 曲：楚笛 / 潘炳屹 / 邓伟麟',
    goldenLine: '不被规矩主宰，枷锁已崩坏，她重生归来！',
    stanzas: [
      [
        { text: '游戏揭开一个个的谜题' },
        { text: '掉进他的魅力诱惑陷阱' },
        { text: '谁说通关才意味着胜利' },
      ],
      [
        { text: '你听那个世界发出报警' },
        { text: '原来我被困在这设定里' },
        { text: '谁说女主要循规蹈矩' },
      ],
      [
        { text: '我想要离开 离开这游戏' },
        { text: '我感到厌烦' },
        { text: '我想要离开 打破这设定' },
        { text: '我感到厌烦' },
      ],
      [
        { text: '规矩的铁链将梦想锁埋' },
        { text: '该如何冲破黑暗的阴霾' },
        { text: '我想要离开 我感到厌烦' },
        { text: '我不再等待' },
      ],
      [
        { text: '不被规矩主宰 我感到厌烦' },
        { text: '枷锁已崩坏 她重生归来' },
        { text: '我感到厌烦 我感到厌烦' },
      ],
    ],
  },

  'taduici-shenmeshiai': {
    id: 'taduici-shenmeshiai',
    title: '什么是爱',
    language: 'zh',
    creators: '原创音乐剧《她对此感到厌烦》',
    goldenLine: '爱是广大的，却被狭隘地定义着。',
    isCuratedExcerpt: true,
    sceneGuide:
      '打破乙女游戏与单一浪漫叙事中“被拯救”的剧本设定，在层层追问里拆解伪装的操控与规训，重新锚定广阔而自由的生命价值。',
    stanzas: [
      [
        { speaker: '【经典选句】', text: '爱是谎言伪装' },
        { text: '爱是让你盲目的伎俩' },
        { text: '爱是最体面的操控我们的方法' },
        { text: '爱是广大的 却被狭隘地定义着' },
      ],
      [
        { speaker: '【戏剧导赏】', text: '完整舞台唱词受原剧版权保护，聆听四位演员在迷茫与清醒的交锋间，告别迎合与妥协、找回本心。' },
      ],
    ],
  },

  'taduici-womendegushi': {
    id: 'taduici-womendegushi',
    title: '这是我们的故事',
    language: 'zh',
    creators: '原创音乐剧《她对此感到厌烦》终曲',
    goldenLine: '你可以不用微笑，也不用装可爱——是你的权力，就应该争取！',
    isCuratedExcerpt: true,
    sceneGuide:
      '全剧压轴大合唱与觉醒终章。当个体的呐喊汇聚成群体的炽热微光，女性亲手夺回叙事之笔，书写不被定义、自由而响亮的新生篇章。',
    stanzas: [
      [
        { speaker: '【经典选句】', text: '你可以不用微笑 可以不用装可爱' },
        { text: '你可以大声说话不用畏惧' },
        { text: '你可以不用温柔 也可以不用谦虚' },
        { text: '是你的权力就应该争取' },
      ],
      [
        { speaker: '【戏剧导赏】', text: '作为本场《第二人生剧场》的压轴终曲，四位演员以炽热群像合唱将整晚戏剧能量推向最高潮，祝每一位观众都能执笔写下自己的第二人生。' },
      ],
    ],
  },
};
