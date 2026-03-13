// MBTI 性格测试数据
// 基于经典的迈尔斯-布里格斯类型指标 (Myers-Briggs Type Indicator)

// 测试题目 - 48道题，每个维度12道
const questions = [
    // E/I 维度 - 外向 vs 内向 (Energy: Extraversion vs Introversion)
    {
        id: 1,
        dimension: 'EI',
        text: '在社交聚会中，你通常：',
        options: [
            { text: '精力充沛，喜欢与许多人交流互动', value: 'E' },
            { text: '感到疲惫，更喜欢与少数亲密朋友在一起', value: 'I' }
        ]
    },
    {
        id: 2,
        dimension: 'EI',
        text: '当你需要恢复精力时，你倾向于：',
        options: [
            { text: '外出活动，与朋友共度时光', value: 'E' },
            { text: '独处静思，享受个人空间', value: 'I' }
        ]
    },
    {
        id: 3,
        dimension: 'EI',
        text: '在认识新朋友时，你通常：',
        options: [
            { text: '主动介绍自己，容易开启对话', value: 'E' },
            { text: '等待别人先来认识你，比较矜持', value: 'I' }
        ]
    },
    {
        id: 4,
        dimension: 'EI',
        text: '你更喜欢的工作方式是：',
        options: [
            { text: '团队协作，在讨论中产生想法', value: 'E' },
            { text: '独立工作，在安静中专注思考', value: 'I' }
        ]
    },
    {
        id: 5,
        dimension: 'EI',
        text: '在表达想法时，你倾向于：',
        options: [
            { text: '边想边说，通过交谈理清思路', value: 'E' },
            { text: '先在脑中整理好，再说出来', value: 'I' }
        ]
    },
    {
        id: 6,
        dimension: 'EI',
        text: '对于周末活动，你更喜欢：',
        options: [
            { text: '参加各种社交活动，结识新朋友', value: 'E' },
            { text: '在家看书看电影，或与小圈子朋友聚会', value: 'I' }
        ]
    },
    {
        id: 7,
        dimension: 'EI',
        text: '在会议或讨论中，你通常：',
        options: [
            { text: '积极发言，分享即时想法', value: 'E' },
            { text: '先倾听他人，深思熟虑后再发言', value: 'I' }
        ]
    },
    {
        id: 8,
        dimension: 'EI',
        text: '你的朋友圈通常是：',
        options: [
            { text: '广泛多元，认识各行各业的人', value: 'E' },
            { text: '小而精，几个知心好友', value: 'I' }
        ]
    },
    {
        id: 9,
        dimension: 'EI',
        text: '面对新的挑战时，你倾向于：',
        options: [
            { text: '立即行动，在实践中学习', value: 'E' },
            { text: '先研究规划，准备好再行动', value: 'I' }
        ]
    },
    {
        id: 10,
        dimension: 'EI',
        text: '在社交场合中，你通常被描述为：',
        options: [
            { text: '开朗健谈，容易成为焦点', value: 'E' },
            { text: '安静内敛，善于观察倾听', value: 'I' }
        ]
    },
    {
        id: 11,
        dimension: 'EI',
        text: '你更享受的活动是：',
        options: [
            { text: '热闹的派对、团队运动、公开演讲', value: 'E' },
            { text: '安静的阅读、写作、绘画或思考', value: 'I' }
        ]
    },
    {
        id: 12,
        dimension: 'EI',
        text: '当你感到压力时，你会：',
        options: [
            { text: '找人倾诉，寻求外部支持', value: 'E' },
            { text: '独自思考，自己寻找解决方案', value: 'I' }
        ]
    },

    // S/N 维度 - 感觉 vs 直觉 (Information: Sensing vs Intuition)
    {
        id: 13,
        dimension: 'SN',
        text: '你更关注：',
        options: [
            { text: '具体的事实、细节和实际经验', value: 'S' },
            { text: '抽象的概念、可能性和未来愿景', value: 'N' }
        ]
    },
    {
        id: 14,
        dimension: 'SN',
        text: '当你学习新事物时，你更喜欢：',
        options: [
            { text: '循序渐进的实际操作和具体例子', value: 'S' },
            { text: '理解整体概念和理论框架', value: 'N' }
        ]
    },
    {
        id: 15,
        dimension: 'SN',
        text: '你更信任：',
        options: [
            { text: '经过验证的经验和确凿的证据', value: 'S' },
            { text: '自己的直觉和灵感', value: 'N' }
        ]
    },
    {
        id: 16,
        dimension: 'SN',
        text: '在描述一件事情时，你倾向于：',
        options: [
            { text: '详细描述具体发生了什么', value: 'S' },
            { text: '概括主要意义和可能的含义', value: 'N' }
        ]
    },
    {
        id: 17,
        dimension: 'SN',
        text: '你更欣赏的人是：',
        options: [
            { text: '务实、注重细节、脚踏实地', value: 'S' },
            { text: '有创意、富有想象力、思路开阔', value: 'N' }
        ]
    },
    {
        id: 18,
        dimension: 'SN',
        text: '在做计划时，你更倾向于：',
        options: [
            { text: '制定详细、具体、可执行的步骤', value: 'S' },
            { text: '确立大致方向和灵活的目标', value: 'N' }
        ]
    },
    {
        id: 19,
        dimension: 'SN',
        text: '你更感兴趣的是：',
        options: [
            { text: '现实世界中实际存在的问题', value: 'S' },
            { text: '探索未知的可能性和创新想法', value: 'N' }
        ]
    },
    {
        id: 20,
        dimension: 'SN',
        text: '当别人讲述经历时，你更关注：',
        options: [
            { text: '故事的具体细节和事实准确性', value: 'S' },
            { text: '故事背后的意义和隐喻', value: 'N' }
        ]
    },
    {
        id: 21,
        dimension: 'SN',
        text: '在工作中，你更擅长：',
        options: [
            { text: '处理具体数据、执行任务、关注细节', value: 'S' },
            { text: '提出新想法、制定战略、展望未来', value: 'N' }
        ]
    },
    {
        id: 22,
        dimension: 'SN',
        text: '你更喜欢阅读的书籍类型是：',
        options: [
            { text: '纪实文学、操作指南、历史传记', value: 'S' },
            { text: '科幻小说、哲学思考、未来学', value: 'N' }
        ]
    },
    {
        id: 23,
        dimension: 'SN',
        text: '面对复杂问题时，你倾向于：',
        options: [
            { text: '一步步分析，从已知信息出发', value: 'S' },
            { text: '寻找模式，联想各种可能性', value: 'N' }
        ]
    },
    {
        id: 24,
        dimension: 'SN',
        text: '你更重视：',
        options: [
            { text: '实际经验和可观察的结果', value: 'S' },
            { text: '创新思维和独特的见解', value: 'N' }
        ]
    },

    // T/F 维度 - 思考 vs 情感 (Decision: Thinking vs Feeling)
    {
        id: 25,
        dimension: 'TF',
        text: '在做重要决定时，你更依赖：',
        options: [
            { text: '逻辑分析、客观标准和公平原则', value: 'T' },
            { text: '个人价值观、对他人的影响和和谐', value: 'F' }
        ]
    },
    {
        id: 26,
        dimension: 'TF',
        text: '当朋友向你倾诉问题时，你倾向于：',
        options: [
            { text: '提供解决方案和实用建议', value: 'T' },
            { text: '给予情感支持和理解', value: 'F' }
        ]
    },
    {
        id: 27,
        dimension: 'TF',
        text: '在争论中，你更看重：',
        options: [
            { text: '观点的正确性和逻辑的严密性', value: 'T' },
            { text: '维护良好的关系和相互理解', value: 'F' }
        ]
    },
    {
        id: 28,
        dimension: 'TF',
        text: '你更容易因为什么而受到赞扬：',
        options: [
            { text: '分析能力、客观判断和效率', value: 'T' },
            { text: '同理心、合作精神和体贴', value: 'F' }
        ]
    },
    {
        id: 29,
        dimension: 'TF',
        text: '面对批评时，你通常：',
        options: [
            { text: '关注批评内容是否合理，如何改进', value: 'T' },
            { text: '关注他人的感受，可能感到受伤', value: 'F' }
        ]
    },
    {
        id: 30,
        dimension: 'TF',
        text: '在团队合作中，你更重视：',
        options: [
            { text: '任务完成的质量和效率', value: 'T' },
            { text: '团队氛围的和谐与成员的感受', value: 'F' }
        ]
    },
    {
        id: 31,
        dimension: 'TF',
        text: '你认为什么是公正：',
        options: [
            { text: '一视同仁，按规则和标准执行', value: 'T' },
            { text: '考虑特殊情况，以人为本', value: 'F' }
        ]
    },
    {
        id: 32,
        dimension: 'TF',
        text: '当需要指出他人错误时，你倾向于：',
        options: [
            { text: '直接指出问题，以便快速解决', value: 'T' },
            { text: '委婉表达，照顾对方感受', value: 'F' }
        ]
    },
    {
        id: 33,
        dimension: 'TF',
        text: '你更擅长：',
        options: [
            { text: '分析复杂问题、制定策略', value: 'T' },
            { text: '理解他人情绪、建立联系', value: 'F' }
        ]
    },
    {
        id: 34,
        dimension: 'TF',
        text: '看电影时，你更容易被什么打动：',
        options: [
            { text: '巧妙的情节设计和逻辑推理', value: 'T' },
            { text: '深刻的情感共鸣和人物关系', value: 'F' }
        ]
    },
    {
        id: 35,
        dimension: 'TF',
        text: '在做决定时，你更可能：',
        options: [
            { text: '权衡利弊，选择最合理的方案', value: 'T' },
            { text: '听从内心，选择最符合价值观的方案', value: 'F' }
        ]
    },
    {
        id: 36,
        dimension: 'TF',
        text: '在评价他人工作时，你更看重：',
        options: [
            { text: '工作的质量和成果', value: 'T' },
            { text: '付出的努力和工作态度', value: 'F' }
        ]
    },

    // J/P 维度 - 判断 vs 知觉 (Lifestyle: Judging vs Perceiving)
    {
        id: 37,
        dimension: 'JP',
        text: '你更喜欢的生活方式是：',
        options: [
            { text: '有计划、有条理、目标明确', value: 'J' },
            { text: '灵活、随性、保持开放选择', value: 'P' }
        ]
    },
    {
        id: 38,
        dimension: 'JP',
        text: '面对截止日期时，你通常：',
        options: [
            { text: '提前完成，避免临时压力', value: 'J' },
            { text: '在截止日期前冲刺，享受紧迫感', value: 'P' }
        ]
    },
    {
        id: 39,
        dimension: 'JP',
        text: '你的桌面或工作空间通常是：',
        options: [
            { text: '整洁有序，物品各归其位', value: 'J' },
            { text: '看似杂乱，但你知道东西在哪', value: 'P' }
        ]
    },
    {
        id: 40,
        dimension: 'JP',
        text: '对于旅行，你更喜欢：',
        options: [
            { text: '详细规划行程，预订好一切', value: 'J' },
            { text: '随性出发，根据当下心情决定', value: 'P' }
        ]
    },
    {
        id: 41,
        dimension: 'JP',
        text: '当计划突然改变时，你通常：',
        options: [
            { text: '感到不适应，希望回到原计划', value: 'J' },
            { text: '灵活调整，甚至觉得更刺激', value: 'P' }
        ]
    },
    {
        id: 42,
        dimension: 'JP',
        text: '你更倾向于：',
        options: [
            { text: '做完一件事再做下一件', value: 'J' },
            { text: '同时处理多件事，灵活切换', value: 'P' }
        ]
    },
    {
        id: 43,
        dimension: 'JP',
        text: '在做决定时，你更希望：',
        options: [
            { text: '尽快决定，不再纠结', value: 'J' },
            { text: '保持开放，看看是否有更好的选择', value: 'P' }
        ]
    },
    {
        id: 44,
        dimension: 'JP',
        text: '你更喜欢的工作环境是：',
        options: [
            { text: '结构清晰，目标明确的', value: 'J' },
            { text: '灵活自由，充满变化的', value: 'P' }
        ]
    },
    {
        id: 45,
        dimension: 'JP',
        text: '对于规则和流程，你通常：',
        options: [
            { text: '遵守规则，认为秩序很重要', value: 'J' },
            { text: '灵活变通，认为规则可以调整', value: 'P' }
        ]
    },
    {
        id: 46,
        dimension: 'JP',
        text: '你的时间管理通常是：',
        options: [
            { text: '严格按照计划执行', value: 'J' },
            { text: '根据当下情况灵活安排', value: 'P' }
        ]
    },
    {
        id: 47,
        dimension: 'JP',
        text: '在周末，你更喜欢：',
        options: [
            { text: '按计划进行预定活动', value: 'J' },
            { text: '随心所欲，即兴决定', value: 'P' }
        ]
    },
    {
        id: 48,
        dimension: 'JP',
        text: '完成任务后，你会感到：',
        options: [
            { text: '满足感，可以安心做下一件事', value: 'J' },
            { text: '解脱感，终于可以自由探索新可能', value: 'P' }
        ]
    }
];

// 16种人格类型的详细分析
const personalityTypes = {
    // 分析家 (Analysts)
    INTJ: {
        name: '建筑师',
        category: '分析家',
        categoryColor: '#7b68ee',
        description: '建筑师是富有想象力的战略思想家，一切皆在计划之中。他们是独立的、有决心的、有洞察力的，对知识有着永无止境的渴望。他们追求能力和完美，是天生的策划者，能够看到大局并制定长期战略。',
        traits: ['独立自主', '战略思维', '追求完美', '理性冷静', '目标导向', '创新求变'],
        strengths: [
            '具有卓越的逻辑和分析能力',
            '能够制定长期战略计划',
            '对自己和他人要求高标准',
            '独立且自律',
            '富有创造力和创新精神',
            '对复杂问题有独到见解'
        ],
        weaknesses: [
            '可能显得过于冷漠和不近人情',
            '对不符合逻辑的情感需求缺乏耐心',
            '过于追求完美导致拖延',
            '可能忽视他人的感受',
            '对自己过于苛刻',
            '在社交场合可能显得笨拙'
        ],
        careers: ['战略规划师', '系统架构师', '投资银行家', '管理顾问', '科学家', '数据分析师', '律师', '产品经理'],
        relationship: '建筑师在感情关系中寻求智力上的平等对话。他们重视诚实和独立，欣赏能够理解并尊重他们需要独处时间的伴侣。虽然表达情感可能不是他们的强项，但一旦承诺，他们会是非常忠诚和可靠的伴侣。',
        famous: ['埃隆·马斯克', '弗里德里希·尼采', '尼古拉·特斯拉', '艾萨克·牛顿', '马克·扎克伯格', '希拉里·克林顿']
    },
    INTP: {
        name: '逻辑学家',
        category: '分析家',
        categoryColor: '#7b68ee',
        description: '逻辑学家是具有创造力的发明家，对知识有着止不住的渴望。他们喜欢探索理论和抽象概念，是天生的思想家。他们客观、分析性强，总是寻求理解事物运作的原理。',
        traits: ['逻辑分析', '独立思考', '好奇探索', '客观理性', '理论导向', '创新发明'],
        strengths: [
            '卓越的分析和问题解决能力',
            '能够客观看待问题',
            '富有创造力和创新精神',
            '对知识有持续的热情',
            '开放接受新想法',
            '能够发现逻辑中的不一致'
        ],
        weaknesses: [
            '可能过于理论化，脱离实际',
            '不擅长处理情感问题',
            '可能显得冷漠和疏离',
            '容易陷入分析瘫痪',
            '对日常琐事缺乏耐心',
            '可能忽视社交礼仪'
        ],
        careers: ['软件工程师', '数据科学家', '研究员', '教授', '系统分析师', '经济学家', '数学家', '心理学家'],
        relationship: '逻辑学家在感情中寻求智力上的刺激和理解。他们需要能够跟上他们思维跳跃的伴侣。虽然他们可能不擅长表达浪漫情感，但他们会通过分享想法和知识来表达爱意。',
        famous: ['阿尔伯特·爱因斯坦', '查尔斯·达尔文', '比尔·盖茨', '苏格拉底', '亚伯拉罕·林肯', '拉里·佩奇']
    },
    ENTJ: {
        name: '指挥官',
        category: '分析家',
        categoryColor: '#7b68ee',
        description: '指挥官是大胆、富有想象力的领导者，具有强大的意志力。他们天生具有领导魅力，善于组织和规划。他们果断、高效，总是追求目标并激励他人跟随。',
        traits: ['领导魅力', '果断决策', '目标导向', '战略思维', '自信坚定', '高效执行'],
        strengths: [
            '天生的领导者和组织者',
            '卓越的战略规划能力',
            '高效且目标导向',
            '能够激励和影响他人',
            '果断且善于决策',
            '对工作充满热情'
        ],
        weaknesses: [
            '可能显得过于强势和专横',
            '不耐烦处理情感问题',
            '对他人期望过高',
            '可能忽视他人的感受',
            '在压力下可能变得易怒',
            '难以接受他人的错误'
        ],
        careers: ['CEO/高管', '创业家', '管理顾问', '投资银行家', '律师', '政治家', '销售总监', '项目经理'],
        relationship: '指挥官在感情中寻求能够匹配他们能量和智力的伴侣。他们欣赏独立、有能力的伴侣。虽然他们可能不擅长表达温柔情感，但他们会通过行动和支持来表达爱意。',
        famous: ['史蒂夫·乔布斯', '戈登·拉姆齐', '富兰克林·罗斯福', '拿破仑·波拿巴', '玛格丽特·撒切尔', '吉姆·卡里']
    },
    ENTP: {
        name: '辩论家',
        category: '分析家',
        categoryColor: '#7b68ee',
        description: '辩论家是聪明好奇的思想者，无法抵挡智力挑战的诱惑。他们机智、富有创造力，喜欢探索新想法和可能性。他们是天生的创新者，总是寻找新的视角和方法。',
        traits: ['机智幽默', '创新思维', '辩论天赋', '适应力强', '好奇心强', '多才多艺'],
        strengths: [
            '卓越的辩论和说服能力',
            '富有创造力和创新思维',
            '能够快速适应变化',
            '对各种话题都有涉猎',
            '善于发现新的可能性',
            '能够激励和启发他人'
        ],
        weaknesses: [
            '可能过于好辩和挑衅',
            '容易厌倦，缺乏耐心',
            '可能忽视细节和后续执行',
            '对情感问题不够敏感',
            '容易分心，难以专注',
            '可能忽视他人的感受'
        ],
        careers: ['创业家', '律师', '顾问', '营销专家', '记者', '政治家', '产品经理', '发明家'],
        relationship: '辩论家在感情中寻求智力上的刺激和乐趣。他们欣赏能够跟上他们思维节奏、享受辩论的伴侣。他们需要自由和空间，但也会用创意和幽默来让关系保持新鲜。',
        famous: ['托马斯·爱迪生', '马克·吐温', '莱昂纳多·达·芬奇', '小罗伯特·唐尼', '伏尔泰', '巴拉克·奥巴马']
    },

    // 外交家 (Diplomats)
    INFJ: {
        name: '提倡者',
        category: '外交家',
        categoryColor: '#2ecc71',
        description: '提倡者是安静而有神秘感，同时鼓舞人心的理想主义者。他们是深思熟虑的、有洞察力的，对他人的感受非常敏感。他们追求意义和目的，致力于让世界变得更美好。',
        traits: ['富有同情心', '理想主义', '洞察力强', '创造力高', '坚持原则', '深思熟虑'],
        strengths: [
            '深刻的洞察力和直觉',
            '强烈的同理心和理解力',
            '坚定的价值观和原则',
            '富有创造力和想象力',
            '致力于帮助他人成长',
            '能够看到他人的潜力'
        ],
        weaknesses: [
            '可能过于理想主义',
            '容易因冲突而感到压力',
            '对自己要求过高',
            '可能忽视自己的需求',
            '在批评面前过于敏感',
            '容易 burnout（倦怠）'
        ],
        careers: ['心理咨询师', '作家', '人力资源专家', '社会工作者', '教师', '艺术家', '非营利组织管理者', '教练'],
        relationship: '提倡者在感情中寻求深度的、有意义的连接。他们重视真诚和理解，会全心投入关系。他们需要一个能够欣赏他们深度和复杂性的伴侣，以及理解他们需要独处时间充电。',
        famous: ['马丁·路德·金', '纳尔逊·曼德拉', '特蕾莎修女', 'J.K.罗琳', '凯特·布兰切特', '达赖喇嘛']
    },
    INFP: {
        name: '调停者',
        category: '外交家',
        categoryColor: '#2ecc71',
        description: '调停者是诗意、善良的利他主义者，总是热情地改善世界。他们是理想主义的、富有创造力的，对真实性有着强烈的追求。他们内心丰富，重视个人价值和意义。',
        traits: ['理想主义', '富有创意', '善解人意', '追求真实', '适应力强', '开放包容'],
        strengths: [
            '深刻的同理心和理解力',
            '丰富的创造力和想象力',
            '坚定的个人价值观',
            '对他人需求的敏感性',
            '能够适应不同情境',
            '追求真实和意义'
        ],
        weaknesses: [
            '可能过于理想化，不切实际',
            '容易自我批评',
            '可能忽视日常琐事',
            '在冲突面前感到不适',
            '可能过于敏感',
            '容易陷入消极情绪'
        ],
        careers: ['作家', '艺术家', '心理咨询师', '音乐家', '社工', '教师', '设计师', '翻译'],
        relationship: '调停者在感情中寻求灵魂伴侣式的深度连接。他们忠诚、支持性强，会全心投入。他们需要一个能够欣赏他们内心世界、理解他们敏感性的伴侣。',
        famous: ['威廉·莎士比亚', '约翰·列侬', '奥黛丽·赫本', 'J.R.R.托尔金', '汤姆·希德勒斯顿', '弗吉尼亚·伍尔夫']
    },
    ENFJ: {
        name: '主人公',
        category: '外交家',
        categoryColor: '#2ecc71',
        description: '主人公是富有魅力、鼓舞人心的领导者，能够让听众着迷。他们是天生的沟通者，善于理解和激励他人。他们热情、有同情心，致力于帮助他人实现潜能。',
        traits: ['领导魅力', '同理心强', '善于沟通', '理想主义', '组织力强', '热心助人'],
        strengths: [
            '卓越的沟通和人际交往能力',
            '能够激励和启发他人',
            '强烈的同理心和理解力',
            '天生的领导才能',
            '致力于帮助他人成长',
            '能够创造和谐的团队氛围'
        ],
        weaknesses: [
            '可能过于在意他人的看法',
            '容易忽视自己的需求',
            '可能过于理想化',
            '对批评过于敏感',
            '可能显得过于强势',
            '容易 burnout（倦怠）'
        ],
        careers: ['教师', '人力资源经理', '销售经理', '公关专家', '教练', '咨询师', '政治家', '非营利组织领导者'],
        relationship: '主人公在感情中寻求深度的、有意义的连接。他们是温暖、支持性的伴侣，致力于关系的成长。他们需要一个能够欣赏他们的热情、理解他们需要被认可的伴侣。',
        famous: ['奥普拉·温弗瑞', '马丁·路德·金', '贝拉克·奥巴马', '约翰·库萨克', '詹妮弗·劳伦斯', '玛娅·安杰洛']
    },
    ENFP: {
        name: '竞选者',
        category: '外交家',
        categoryColor: '#2ecc71',
        description: '竞选者是热情、有创造力的自由精神者，总是能找到微笑的理由。他们充满活力、富有想象力，对生活充满热情。他们喜欢探索可能性，总是寻求新的体验。',
        traits: ['热情洋溢', '创意无限', '社交达人', '自由精神', '乐观向上', '适应力强'],
        strengths: [
            '卓越的沟通和社交能力',
            '丰富的创造力和想象力',
            '对生活充满热情和能量',
            '能够看到各种可能性',
            '善于激励和鼓舞他人',
            '适应力强，灵活变通'
        ],
        weaknesses: [
            '容易分心和失去专注',
            '可能忽视细节和后续工作',
            '容易感到无聊',
            '情绪波动较大',
            '可能过于理想化',
            '难以做决定'
        ],
        careers: ['记者', '演员', '咨询师', '营销专家', '创业家', '教师', '活动策划', '作家'],
        relationship: '竞选者在感情中寻求激情、创造力和成长。他们需要一个能够跟上他们能量、欣赏他们热情的伴侣。他们重视自由和空间，但也会用创意和惊喜来让关系充满活力。',
        famous: ['罗宾·威廉姆斯', '罗伯特·唐尼', '威尔·史密斯', '沃尔特·迪士尼', '艾伦·德杰尼勒斯', '斯嘉丽·约翰逊']
    },

    // 守护者 (Sentinels)
    ISTJ: {
        name: '物流师',
        category: '守护者',
        categoryColor: '#3498db',
        description: '物流师是实际、注重事实的个人，可靠性不容置疑。他们是传统、负责任的，重视秩序和稳定。他们是天生的组织者，注重细节和准确性。',
        traits: ['责任心强', '注重细节', '诚实守信', '务实可靠', '组织有序', '传统保守'],
        strengths: [
            '卓越的组织和计划能力',
            '高度的责任感和可靠性',
            '注重细节和准确性',
            '诚实且言行一致',
            '能够坚持到底',
            '对事实和逻辑的重视'
        ],
        weaknesses: [
            '可能过于固执和保守',
            '对变化适应较慢',
            '可能显得冷漠和不善表达',
            '对自己和他人过于严格',
            '可能忽视他人的情感需求',
            '不擅长处理抽象概念'
        ],
        careers: ['会计师', '审计师', '项目经理', '军官', '法官', '银行家', '系统管理员', '工程师'],
        relationship: '物流师在感情中寻求稳定、可靠和忠诚。他们可能不是最浪漫的伴侣，但会是非常值得信赖和依靠的伴侣。他们通过行动而非言语来表达爱意。',
        famous: ['乔治·华盛顿', '沃伦·巴菲特', '娜塔莉·波特曼', '安吉丽娜·朱莉', '杰夫·贝佐斯', '康多莉扎·赖斯']
    },
    ISFJ: {
        name: '守卫者',
        category: '守护者',
        categoryColor: '#3498db',
        description: '守卫者是非常专注、热情的守护者，时刻准备保护他们所爱的人。他们是温暖、体贴的，总是关心他人的需求。他们是传统价值观的守护者，忠诚且可靠。',
        traits: ['忠诚可靠', '体贴入微', '耐心细致', '务实稳重', '责任心强', '传统善良'],
        strengths: [
            '强烈的责任感和奉献精神',
            '对他人需求的敏感和体贴',
            '注重细节和实际帮助',
            '忠诚且值得信赖',
            '能够创造和谐的环境',
            '优秀的记忆力和观察力'
        ],
        weaknesses: [
            '可能过于自我牺牲',
            '难以表达自己的需求',
            '对变化感到不适',
            '可能过于在意他人的看法',
            '容易过度劳累',
            '在冲突面前感到压力'
        ],
        careers: ['护士', '社工', '行政助理', '会计师', '教师', '图书管理员', '客户服务', '人力资源'],
        relationship: '守卫者在感情中寻求稳定、忠诚和深度的连接。他们是温暖、支持性的伴侣，总是将伴侣的需求放在首位。他们需要一个能够欣赏他们的付出、理解他们需要安全感的伴侣。',
        famous: ['伊丽莎白二世', '凯特·米德尔顿', '碧昂丝', '德雷克', '泰勒·斯威夫特', '文森特·梵高']
    },
    ESTJ: {
        name: '总经理',
        category: '守护者',
        categoryColor: '#3498db',
        description: '总经理是高效的管理者，重视传统和秩序。他们是实际、果断的，善于组织和执行。他们重视规则和结构，是可靠的领导者和组织者。',
        traits: ['组织能力强', '务实果断', '责任心强', '传统守序', '领导才能', '效率导向'],
        strengths: [
            '卓越的组织和管理能力',
            '果断且善于决策',
            '高度的责任感和可靠性',
            '能够高效完成任务',
            '重视传统和秩序',
            '能够维护规则和结构'
        ],
        weaknesses: [
            '可能过于固执和死板',
            '不善于处理情感问题',
            '对他人期望过高',
            '可能显得过于严厉',
            '对变化适应较慢',
            '可能忽视他人的感受'
        ],
        careers: ['经理/主管', '军官', '法官', '项目经理', '财务经理', '政府官员', '企业高管', '销售经理'],
        relationship: '总经理在感情中寻求稳定、忠诚和相互尊重。他们可能是传统的伴侣，重视承诺和责任。他们可能不擅长浪漫表达，但会通过提供稳定和安全感来表达爱意。',
        famous: ['约翰·D·洛克菲勒', '乔治·华盛顿', '萨米尔·杰克逊', '艾拉·费兹杰拉', '詹姆斯·门罗', '劳拉·布什']
    },
    ESFJ: {
        name: '执政官',
        category: '守护者',
        categoryColor: '#3498db',
        description: '执政官是体贴的社交者，总是热心帮助他人。他们是温暖、友好的，重视和谐和社交礼仪。他们是天生的照顾者，善于创造愉快的氛围。',
        traits: ['热心助人', '社交达人', '组织协调', '忠诚可靠', '注重和谐', '务实负责'],
        strengths: [
            '卓越的社交和人际交往能力',
            '强烈的责任感和奉献精神',
            '善于创造和谐的氛围',
            '对他人的需求敏感',
            '优秀的组织和协调能力',
            '忠诚且值得信赖'
        ],
        weaknesses: [
            '可能过于在意他人的看法',
            '难以处理批评',
            '可能忽视自己的需求',
            '对变化感到不适',
            '可能过于依赖他人的认可',
            '容易过度劳累'
        ],
        careers: ['教师', '护士', '社工', '人力资源', '销售代表', '活动策划', '客户服务', '行政主管'],
        relationship: '执政官在感情中寻求稳定、和谐和相互支持。他们是温暖、关怀的伴侣，致力于创造幸福的家庭生活。他们需要一个能够欣赏他们的付出、给予情感回应的伴侣。',
        famous: ['泰勒·斯威夫特', '比尔·克林顿', '詹妮弗·加纳', '史蒂夫·哈维', '莎拉·杰西卡·帕克', '惠特尼·休斯顿']
    },

    // 探险家 (Explorers)
    ISTP: {
        name: '鉴赏家',
        category: '探险家',
        categoryColor: '#f39c12',
        description: '鉴赏家是大胆、实际的实验家，擅长使用各种工具。他们是独立、冷静的，喜欢探索和解决问题。他们是天生的手艺人，善于分析和操作。',
        traits: ['冷静理性', '动手能力强', '独立自主', '灵活变通', '实事求是', '勇于探索'],
        strengths: [
            '卓越的问题解决能力',
            '出色的动手操作技能',
            '冷静应对危机',
            '独立且自给自足',
            '灵活适应变化',
            '对机械和技术的理解'
        ],
        weaknesses: [
            '可能显得冷漠和疏离',
            '不擅长表达情感',
            '容易感到无聊',
            '可能忽视长期规划',
            '在承诺面前犹豫',
            '可能显得过于独立'
        ],
        careers: ['工程师', '飞行员', '程序员', '外科医生', '消防员', '技术专家', '法医', '运动员'],
        relationship: '鉴赏家在感情中寻求独立、理解和共同的兴趣。他们可能不是最浪漫的伴侣，但会是非常有趣和刺激的伴侣。他们需要一个能够尊重他们空间、分享他们冒险精神的伴侣。',
        famous: ['克林特·伊斯特伍德', '汤姆·克鲁斯', '迈克尔·乔丹', '阿米莉亚·埃尔哈特', '丹尼尔·克雷格', '梅丽尔·斯特里普']
    },
    ISFP: {
        name: '探险家',
        category: '探险家',
        categoryColor: '#f39c12',
        description: '探险家是灵活、有魅力的艺术家，时刻准备探索和体验新事物。他们是温柔、敏感的，对美有独特的感知。他们追求自由和真实，享受当下的生活。',
        traits: ['艺术天赋', '敏感细腻', '灵活随和', '追求自由', '活在当下', '温和友善'],
        strengths: [
            '强烈的审美和艺术感知',
            '对他人感受的敏感',
            '灵活适应不同情境',
            '创造力和想象力',
            '追求真实和意义',
            '温和且易于相处'
        ],
        weaknesses: [
            '可能过于敏感',
            '难以处理批评',
            '容易拖延',
            '可能忽视长期规划',
            '在冲突面前感到不适',
            '可能过于随性'
        ],
        careers: ['艺术家', '设计师', '音乐家', '厨师', '摄影师', '护士', '兽医', '园艺师'],
        relationship: '探险家在感情中寻求自由、理解和美感。他们是温柔、支持的伴侣，致力于创造美好的体验。他们需要一个能够欣赏他们的艺术气质、尊重他们需要自由的伴侣。',
        famous: ['鲍勃·迪伦', '弗里达·卡罗', '迈克尔·杰克逊', '布拉德·皮特', '奥黛丽·赫本', '蕾哈娜']
    },
    ESTP: {
        name: '企业家',
        category: '探险家',
        categoryColor: '#f39c12',
        description: '企业家是聪明、精力充沛、善于感知的人，真心享受冒险。他们是实际、果断的，喜欢行动和刺激。他们是天生的风险承担者，善于抓住机会。',
        traits: ['活力四射', '行动导向', '机智灵活', '敢于冒险', '务实直接', '善于应变'],
        strengths: [
            '卓越的危机处理能力',
            '善于把握机会',
            '精力充沛且充满活力',
            '实际且注重结果',
            '优秀的谈判技巧',
            '能够迅速适应变化'
        ],
        weaknesses: [
            '可能过于冲动',
            '不善于处理长期规划',
            '容易感到无聊',
            '可能显得不够敏感',
            '可能过于冒险',
            '不喜欢被束缚'
        ],
        careers: ['销售经理', '创业家', '体育教练', '营销专家', '消防员', '警察', '飞行员', '演员'],
        relationship: '企业家在感情中寻求刺激、乐趣和自由。他们是有趣、充满活力的伴侣，总是带来新鲜感。他们需要一个能够跟上他们节奏、享受冒险的伴侣。',
        famous: ['欧内斯特·海明威', '麦当娜', '杰克·尼科尔森', '小罗伯特·唐尼', '塞缪尔·杰克逊', '唐纳德·特朗普']
    },
    ESFP: {
        name: '表演者',
        category: '探险家',
        categoryColor: '#f39c12',
        description: '表演者是自发的、精力充沛的艺人，生活在他们周围永远不会无聊。他们是热情、友好的，喜欢成为注意力的焦点。他们享受当下，总是让生活充满乐趣。',
        traits: ['热情奔放', '社交达人', '活力四射', '乐观开朗', '灵活随性', '富有表现力'],
        strengths: [
            '卓越的社交和娱乐能力',
            '对生活充满热情和能量',
            '善于观察和模仿',
            '能够活跃气氛',
            '灵活适应不同情境',
            '对他人情绪敏感'
        ],
        weaknesses: [
            '容易分心和失去专注',
            '可能忽视长期规划',
            '不喜欢处理复杂问题',
            '可能过于追求刺激',
            '容易感到无聊',
            '可能显得不够严肃'
        ],
        careers: ['演员', '销售代表', '活动策划', '公关专家', '主持人', '旅游顾问', '调酒师', '护士'],
        relationship: '表演者在感情中寻求乐趣、激情和社交活动。他们是热情、有趣的伴侣，总是让生活充满惊喜。他们需要一个能够欣赏他们的活力、享受社交生活的伴侣。',
        famous: ['玛丽莲·梦露', '阿黛尔', '杰米·福克斯', '保罗·麦卡特尼', '埃尔顿·约翰', '麦莉·赛勒斯']
    }
};

// 测试状态
let currentQuestion = 0;
let scores = {
    E: 0, I: 0,
    S: 0, N: 0,
    T: 0, F: 0,
    J: 0, P: 0
};

// 开始测试
function startTest() {
    currentQuestion = 0;
    scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

    // Hide all pages first
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show quiz page
    const quizPage = document.getElementById('quiz');
    quizPage.classList.add('active');

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });

    showQuestion();
}

// 显示问题
function showQuestion() {
    const question = questions[currentQuestion];

    // 更新进度条
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('progressText').textContent = `${currentQuestion + 1} / ${questions.length}`;

    // 更新问题
    document.getElementById('questionNumber').textContent = `问题 ${currentQuestion + 1}`;
    document.getElementById('questionText').textContent = question.text;

    // 更新选项
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option';
        button.innerHTML = `
            <span class="option-letter">${String.fromCharCode(65 + index)}</span>
            <span>${option.text}</span>
        `;
        button.onclick = () => selectOption(option.value);
        optionsContainer.appendChild(button);
    });
}

// 选择答案
function selectOption(value) {
    scores[value]++;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

// 计算结果
function calculateResult() {
    const type = [
        scores.E >= scores.I ? 'E' : 'I',
        scores.S >= scores.N ? 'S' : 'N',
        scores.T >= scores.F ? 'T' : 'F',
        scores.J >= scores.P ? 'J' : 'P'
    ].join('');

    return type;
}

// 显示结果
function showResult() {
    const typeCode = calculateResult();
    const typeData = personalityTypes[typeCode];

    // Hide all pages first
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show result page
    const resultPage = document.getElementById('result');
    resultPage.classList.add('active');

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // 更新类型代码和名称
    document.getElementById('typeCode').textContent = typeCode;
    document.getElementById('typeName').textContent = typeData.name;

    // 更新标签
    const tagsContainer = document.getElementById('typeTags');
    tagsContainer.innerHTML = `
        <span class="type-tag" style="background: ${typeData.categoryColor}">${typeData.category}</span>
    `;

    // 更新维度图表
    updateDimensionChart();

    // 更新描述
    document.getElementById('typeDescription').textContent = typeData.description;

    // 更新特质
    const traitsGrid = document.getElementById('traitsGrid');
    traitsGrid.innerHTML = typeData.traits.map(trait =>
        `<div class="trait-item">${trait}</div>`
    ).join('');

    // 更新优势
    const strengthsList = document.getElementById('strengthsList');
    strengthsList.innerHTML = typeData.strengths.map(strength =>
        `<li>${strength}</li>`
    ).join('');

    // 更新劣势
    const weaknessesList = document.getElementById('weaknessesList');
    weaknessesList.innerHTML = typeData.weaknesses.map(weakness =>
        `<li>${weakness}</li>`
    ).join('');

    // 更新职业建议
    const careerTags = document.getElementById('careerTags');
    careerTags.innerHTML = typeData.careers.map(career =>
        `<span class="career-tag">${career}</span>`
    ).join('');

    // 更新人际关系
    document.getElementById('relationshipText').textContent = typeData.relationship;

    // 更新名人
    const famousList = document.getElementById('famousList');
    famousList.innerHTML = typeData.famous.map(person =>
        `<span class="famous-item">${person}</span>`
    ).join('');

    // 根据性格类别更新主题色
    updateThemeByCategory(typeData.category);

    // 滚动到顶部
    window.scrollTo(0, 0);
}

// 根据性格类别更新主题色
function updateThemeByCategory(category) {
    const root = document.documentElement;

    const themes = {
        '分析家': {
            primary: '#7b68ee',
            light: '#9f8ff7',
            dark: '#5e4bc4'
        },
        '外交家': {
            primary: '#2ecc71',
            light: '#58d68d',
            dark: '#27ae60'
        },
        '守护者': {
            primary: '#3498db',
            light: '#5dade2',
            dark: '#2980b9'
        },
        '探险家': {
            primary: '#f39c12',
            light: '#f5b041',
            dark: '#d68910'
        }
    };

    const theme = themes[category];
    if (theme) {
        root.style.setProperty('--primary-color', theme.primary);
        root.style.setProperty('--primary-light', theme.light);
        root.style.setProperty('--primary-dark', theme.dark);
    }
}

// 更新维度图表
function updateDimensionChart() {
    const totalEI = scores.E + scores.I;
    const totalSN = scores.S + scores.N;
    const totalTF = scores.T + scores.F;
    const totalJP = scores.J + scores.P;

    const ePercent = totalEI > 0 ? (scores.E / totalEI) * 100 : 50;
    const sPercent = totalSN > 0 ? (scores.S / totalSN) * 100 : 50;
    const tPercent = totalTF > 0 ? (scores.T / totalTF) * 100 : 50;
    const jPercent = totalJP > 0 ? (scores.J / totalJP) * 100 : 50;

    // Reset first to trigger animation
    const bars = ['eBar', 'sBar', 'tBar', 'jBar'];
    bars.forEach(barId => {
        const bar = document.getElementById(barId);
        bar.style.width = '0%';
        bar.classList.remove('animate');
    });

    // Trigger animation after a short delay
    setTimeout(() => {
        document.getElementById('eBar').style.width = ePercent + '%';
        document.getElementById('sBar').style.width = sPercent + '%';
        document.getElementById('tBar').style.width = tPercent + '%';
        document.getElementById('jBar').style.width = jPercent + '%';

        bars.forEach((barId, index) => {
            setTimeout(() => {
                document.getElementById(barId).classList.add('animate');
            }, index * 100);
        });
    }, 100);
}

// 重新测试
function restartTest() {
    startTest();
}

// 页面加载时检查是否需要恢复状态
window.addEventListener('load', () => {
    // 可以在这里添加从localStorage恢复状态的逻辑
});
