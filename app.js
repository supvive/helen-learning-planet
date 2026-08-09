const HANZI_DATA = [
  { char: "日", pinyin: "rì", meaning: "太阳，也表示一天。", words: ["日子", "生日", "日光"], sentence: "今天的日光很温暖。" },
  { char: "月", pinyin: "yuè", meaning: "月亮，也表示月份。", words: ["月亮", "月牙", "一月"], sentence: "弯弯的月亮挂在天上。" },
  { char: "水", pinyin: "shuǐ", meaning: "透明的液体，人和植物都需要水。", words: ["喝水", "水果", "水杯"], sentence: "我每天都要喝水。" },
  { char: "火", pinyin: "huǒ", meaning: "燃烧时发光发热的东西。", words: ["火苗", "火车", "大火"], sentence: "火车慢慢开进车站。" },
  { char: "山", pinyin: "shān", meaning: "高高隆起的地面。", words: ["大山", "山路", "山水"], sentence: "远处有一座青山。" },
  { char: "田", pinyin: "tián", meaning: "种庄稼的土地。", words: ["田地", "水田", "田野"], sentence: "田野里开满了小花。" },
  { char: "人", pinyin: "rén", meaning: "我们每一个都是人。", words: ["大人", "人口", "人们"], sentence: "人们在公园里散步。" },
  { char: "口", pinyin: "kǒu", meaning: "嘴，也可以表示入口。", words: ["开口", "门口", "口水"], sentence: "我站在门口等妈妈。" },
  { char: "木", pinyin: "mù", meaning: "树木，也指木头。", words: ["木头", "树木", "木马"], sentence: "树木让空气更清新。" },
  { char: "禾", pinyin: "hé", meaning: "谷类植物的样子。", words: ["禾苗", "禾田", "禾木"], sentence: "禾苗在风里轻轻摇。" },
  { char: "上", pinyin: "shàng", meaning: "位置在高处或前面。", words: ["上学", "上面", "早上"], sentence: "早上我背着书包去上学。" },
  { char: "下", pinyin: "xià", meaning: "位置在低处或后面。", words: ["下面", "下雨", "下午"], sentence: "下午天空开始下雨。" }
];

const EXTRA_HANZI_DATA = [
  { char: "一", pinyin: "yī", meaning: "数目字，表示最小的正整数", words: ["一个", "一天", "一只"], sentence: "我有一本书" },
  { char: "二", pinyin: "èr", meaning: "数目字，一加一所得", words: ["二月", "二人", "第二"], sentence: "第二天，小兔又去练习" },
  { char: "三", pinyin: "sān", meaning: "数目字，二加一所得", words: ["三天", "三只", "三月"], sentence: "三只小鸟在树上唱歌" },
  { char: "四", pinyin: "sì", meaning: "数目字，三加一所得", words: ["四方", "四个", "四月"], sentence: "桌上有四个苹果" },
  { char: "五", pinyin: "wǔ", meaning: "数目字，四加一所得", words: ["五天", "五个", "五月"], sentence: "我写了五个字" },
  { char: "天", pinyin: "tiān", meaning: "天空，也表示一天的时间", words: ["天空", "今天", "明天"], sentence: "今天的天空很蓝" },
  { char: "地", pinyin: "dì", meaning: "地面，土地", words: ["土地", "地上", "天地"], sentence: "小草从地里长出来" },
  { char: "你", pinyin: "nǐ", meaning: "称呼对方", words: ["你好", "你们", "你的"], sentence: "你好，我们一起读书" },
  { char: "我", pinyin: "wǒ", meaning: "说话的人称自己", words: ["我们", "我的", "自我"], sentence: "我喜欢读故事" },
  { char: "他", pinyin: "tā", meaning: "称呼另一个男性或泛指第三人", words: ["他们", "他的", "他人"], sentence: "他认真回答问题" },
  { char: "该", pinyin: "gāi", meaning: "应当，也指这、那个", words: ["应该", "该做", "该走"], sentence: "上课铃响了，该回教室了" },
  { char: "刻", pinyin: "kè", meaning: "时间单位，也表示雕刻", words: ["立刻", "时刻", "刻苦"], sentence: "小兔立刻向终点跑去" },
  { char: "放", pinyin: "fàng", meaning: "使东西离开手或安置在某处", words: ["放下", "放心", "开放"], sentence: "他把书放在桌上" },
  { char: "收", pinyin: "shōu", meaning: "把东西拿回来或整理起来", words: ["收拾", "收到", "丰收"], sentence: "下课后我们收好文具" },
  { char: "骄", pinyin: "jiāo", meaning: "自满，看不起别人", words: ["骄傲", "骄气", "骄阳"], sentence: "骄傲会让人落后" },
  { char: "傲", pinyin: "ào", meaning: "自高自大，也表示不屈服", words: ["骄傲", "傲慢", "自傲"], sentence: "乌龟不骄傲，坚持向前走" },
  { char: "坚", pinyin: "jiān", meaning: "结实，不动摇", words: ["坚持", "坚强", "坚决"], sentence: "坚持练习就会进步" },
  { char: "持", pinyin: "chí", meaning: "拿着，保持", words: ["坚持", "保持", "支持"], sentence: "乌龟一直坚持走到终点" },
  { char: "终", pinyin: "zhōng", meaning: "结束，最后", words: ["终点", "终于", "始终"], sentence: "乌龟终于到了终点" },
  { char: "点", pinyin: "diǎn", meaning: "小的痕迹，也表示位置或时间", words: ["终点", "点头", "一点"], sentence: "终点就在前面" },
  { char: "兔", pinyin: "tù", meaning: "一种耳朵长、会跳的小动物", words: ["兔子", "白兔", "小兔"], sentence: "小兔跑得很快" },
  { char: "龟", pinyin: "guī", meaning: "一种背上有硬壳、行动较慢的动物", words: ["乌龟", "海龟", "龟兔"], sentence: "乌龟慢慢向前走" },
  { char: "赛", pinyin: "sài", meaning: "比赛，比高低", words: ["比赛", "赛跑", "竞赛"], sentence: "龟兔赛跑的故事很有意思" },
  { char: "跑", pinyin: "pǎo", meaning: "两脚快速向前移动", words: ["跑步", "赛跑", "快跑"], sentence: "小兔跑得很快" },
  { char: "铃", pinyin: "líng", meaning: "能发出清脆声音的小器物", words: ["铃声", "上课铃", "门铃"], sentence: "上课铃响了" },
  { char: "响", pinyin: "xiǎng", meaning: "发出声音", words: ["响声", "响亮", "铃响"], sentence: "上课铃响了" },
  { char: "回", pinyin: "huí", meaning: "返回，也表示回答", words: ["回来", "回答", "回家"], sentence: "孩子认真回答问题" },
  { char: "答", pinyin: "dá", meaning: "回答，应对", words: ["回答", "答题", "问答"], sentence: "他回答得很清楚" }
  ,{ char: "后", pinyin: "hòu", meaning: "时间或位置在后面", words: ["后来", "以后", "后面"], sentence: "后来，小兔明白了不能骄傲" }
  ,{ char: "来", pinyin: "lái", meaning: "从别处到这里", words: ["后来", "来到", "回来"], sentence: "第二天，小兔又来练习" }
  ,{ char: "第", pinyin: "dì", meaning: "表示次序", words: ["第二", "第一", "第几"], sentence: "第二天，小兔继续努力" }
  ,{ char: "乌", pinyin: "wū", meaning: "黑色，也常用于乌龟一词", words: ["乌龟", "乌黑", "乌云"], sentence: "乌龟一步一步向前走" }
  ,{ char: "课", pinyin: "kè", meaning: "学习的科目或一节学习时间", words: ["上课", "课文", "下课"], sentence: "上课铃响了" }
  ,{ char: "签", pinyin: "qiān", meaning: "写下姓名或作为标记的小条，在标签、签名、书签中读 qiān", words: ["标签", "签名", "书签"], sentence: "每张作品下面都有姓名标签" }
  ,{ char: "对", pinyin: "duì", meaning: "比较两边，看是否一致，也表示正确或面对", words: ["核对", "对照", "对错"], sentence: "交作业前要核对姓名和题号" }
];

const BASE_HANZI_DATA = [...HANZI_DATA, ...EXTRA_HANZI_DATA];

const PEP_GRADE_ONE_CHARS = "天地人你我他一二三四五上下口耳目手足站坐日月水火山石田禾对云雨风花鸟虫六七八九十爸妈马土不画打棋鸡字词语句子桌纸文数学音乐妹奶白皮小桥台雪儿草家是车羊走也早书刀尺本木林力心中五立正小大多少牛果鸟";
const GRADE_ONE_MATH_CHARS = "加减等于共还剩多左右前后里外大小长短高矮轻重比第几图形圆方角元分合组成算式题答案写读数个只本支朵条";

const ENGLISH_WORD_LIBRARY_VERSION = 4;
const ENGLISH_PROGRESS_KEY = "english-word-recognition-progress-v2";
const ENGLISH_PROGRESS_V1_KEY = "english-word-recognition-progress-v1";
const ENGLISH_BLOCK_EXAMPLE_CACHE_KEY = "english-block-example-cache-v1";
const ENGLISH_BLOCKS_PROGRESS_KEY = "english-blocks-progress-v1";
const ENGLISH_BLOCK_EXERCISE_CACHE_KEY = "english-block-exercise-batches-v1";
const ENGLISH_BLOCK_SELECTED_PATTERN_KEY = "english-blocks-selected-pattern-id-v1";
const ENGLISH_BLOCK_SOURCE_FILTER_KEY = "english-blocks-source-filter-v1";
const APP_METADATA = {
  version: "v3.9.16",
  buildId: "2026-08-04T00:00:00+08:00",
  product: "学习星球"
};
const ENGLISH_BLOCK_EXAMPLE_LEVEL = APP_METADATA.version;
const ENGLISH_BLOCK_EXAMPLE_PROMPT_VERSION = 1;
const ENGLISH_BLOCK_EXERCISE_PROMPT_VERSION = 6;
const LEARNING_PACK_SCHEMA_VERSION = "helen-learning-pack/1";
const SUPPORTED_LEARNING_PACK_SCHEMAS = ["helen-learning-pack/1", "helen-learning-pack/2"];
const ADAPTIVE_ENGLISH_ARCHITECTURE = "letter-planet-adaptive/1";
const ADAPTIVE_ENGLISH_SHELL_SOURCE = "adaptive_shell";
const LETTER_PLANET_TASK_SYSTEM_SCHEMA = "letter-planet-task-system/1";
const LETTER_PLANET_TASK_SYSTEM_STATUS = "draft_pending_dr_george_review";
// The reminder layer is deliberately separate from task content.  It records
// how help is offered, not what the answer is, so a prompt can be audited
// without exposing parent-only material to the student.
const LETTER_PLANET_REMINDER_SYSTEM_SCHEMA = "letter-planet-reminder-system/1";
// v2 is a clean-room contract.  It is intentionally not accepted by the v1
// task parser yet: the new validator below is used for design-time pilots
// until content, device and accessibility gates are approved.
const LETTER_PLANET_REMINDER_V2_SCHEMA = "letter-planet-reminder-system/2";
const LETTER_PLANET_REMINDER_V2_EVENT_SCHEMA = "letter-planet-reminder-event/1";
const LETTER_PLANET_REMINDER_V2_STANDARD_ID = "helen-letter-planet-reminder-v2-a1";
// clean-v1 is a historical read-only protocol. Keep its compatibility guard
// fail-closed; the current from-zero protocol is clean-room-v1 below.
const LETTER_PLANET_REMINDER_CLEAN_V1_SCHEMA = "letter-planet-reminder-system/clean-v1";
// oxford-a1-v1 is a historical read-only protocol. Keep its compatibility
// guard fail-closed; the current from-zero protocol is clean-room-v1 below.
const LETTER_PLANET_REMINDER_OXFORD_A1_V1_SCHEMA = "letter-planet-reminder/oxford-a1-v1";
// Oxford clean-room v1 is a separate protocol, not a revision of any
// historical reminder contract. Keep it fail-closed at the public boundary.
const LETTER_PLANET_REMINDER_OXFORD_A1_CLEAN_ROOM_V1_SCHEMA = "letter-planet-reminder/oxford-a1-clean-room-v1";
const LETTER_PLANET_REMINDER_OXFORD_A1_V5_SCHEMA = "letter-planet-reminder/oxford-a1/v5";
const LETTER_PLANET_REMINDER_OXFORD_A1_V5_STANDARD = "helen-oxford-a1-reminder-v5/1";
const LETTER_PLANET_REMINDER_OXFORD_A1_V6_SCHEMA = "letter-planet-reminder/oxford-a1/v6";
const LETTER_PLANET_REMINDER_OXFORD_A1_V6_STANDARD = "helen-oxford-a1-reminder-v6/1";
// D01–D14 are retained as read-only historical evidence, not as a current
// diagnostic/course-generation source.  Keep this boundary centralized so a
// stale route, pack selector, or profile builder cannot promote them again.
const OXFORD_LEGACY_DIAGNOSTIC_STATUS = "design_only";
const OXFORD_LEGACY_DIAGNOSTIC_REASON = "pre_a1_a1_rebuild_pending_review";
const OXFORD_LEGACY_DIAGNOSTIC_ROUTE_RE = /^D(?:0[1-9]|1[0-4])$/;
const LETTER_PLANET_REMINDER_LEVEL_TYPES = new Set(["cue", "strategy", "model"]);
const LETTER_PLANET_REMINDER_TRIGGERS = new Set(["on_request"]);
const LETTER_PLANET_TASK_ACTIVITY_TYPES = new Set([
  "scene_listen_gist", "detail_listen", "sequence_map", "sound_chunk_focus",
  "guided_response", "transfer_dialogue", "read_match", "read_select",
  "picture_description", "guided_write", "exit_reflection"
]);
const LETTER_PLANET_TASK_OBJECTIVE_TYPES = new Set([
  "scene_listen_gist", "detail_listen", "sequence_map", "sound_chunk_focus",
  "read_match", "read_select"
]);
const LETTER_PLANET_TASK_AUDIO_MODES = new Set(["pack_asset", "mobile_handoff", "none"]);
const LETTER_PLANET_TASK_LISTENING_TYPES = new Set([
  "scene_listen_gist", "detail_listen", "sequence_map", "sound_chunk_focus", "transfer_dialogue"
]);
const LETTER_PLANET_TASK_DIFFICULTY_DIMENSIONS = [
  "lexicalLoad", "taskNovelty", "transferDistance", "informationSpan", "supportReduction"
];
const ADAPTIVE_ENGLISH_ACTIVITY_TYPES = new Set([
  "select", "multi_select", "match", "classify", "order", "blocks",
  "listen", "read", "speak", "dialogue", "guided_write", "reflect"
]);
const LETTER_DIAGNOSTIC_TITLES = Object.freeze([
  "听句选原文", "听懂大意", "听辨已学词", "听后找语言成分", "情境表达", "对话回应"
]);
const LETTER_DIAGNOSTIC_ROLES = Object.freeze([
  "sentence_listen", "meaning_function", "blind_word", "key_component", "surface_transfer", "response_transfer"
]);
const LETTER_DIAGNOSTIC_SPECS = Object.freeze({
  D01: {
    sourceSentenceId: "story_primary_school:03", lessonIndex: 1,
    sentence: "Good morning! Today is my first day at primary school.",
    q1: ["Good morning! Today is my first day at primary school.", "Our teacher says, \"Open your books. Let’s read together.\"", "At the end of the day, we say, \"Goodbye, Miss Wang! See you tomorrow!\""],
    q2: ["早上问候并说明今天第一次上小学", "早上请大家打开书一起读", "放学告别并说明明天再见"],
    q3: ["morning", "afternoon", "tomorrow"],
    q4: { category: "时间", options: ["morning", "afternoon", "tomorrow"] },
    q5: { scene: "第一次走进教室，早上向老师打招呼，并说明今天是上小学第一天。", answer: "Good morning! Today is my first day at primary school." },
    q6: { first: "老师问：今天有什么特别？", answer: "Good morning! Today is my first day at primary school." }
  },
  D02: {
    sourceSentenceId: "story_primary_school:14", lessonIndex: 14,
    sentence: "Miss Wang says, \"Show me your school things, please.\"",
    q1: ["Miss Wang says, \"Show me your school things, please.\"", "Our teacher says, \"Open your books. Let’s read together.\"", "Good afternoon, children!"] ,
    q2: ["礼貌地请学生展示学校用品", "礼貌地请学生打开书一起读", "邀请大家课间一起玩"],
    q3: ["show", "open", "play"],
    q4: { category: "动作", options: ["show", "open", "read"] },
    q5: { scene: "老师指着你的书包，礼貌地请你展示学习用品。", answer: "Show me your school things, please." },
    q6: { first: "老师说：Show me your school things, please.", answer: "Here is my schoolbag." }
  },
  D03: {
    sourceSentenceId: "story_primary_school:11", lessonIndex: 9,
    sentence: "Hello! I’m Amy. What’s your name?",
    q1: ["Hello! I’m Amy. What’s your name?", "Good morning! I’m Miss Wang.", "Here is my book, and here is my pencil box."],
    q2: ["打招呼并询问对方名字", "介绍自己的老师", "请对方展示学校用品"],
    q3: ["name", "friend", "teacher"],
    q4: { category: "对方身份", options: ["your", "my", "our"] },
    q5: { scene: "第一次见到一位新同学，用已学问句问名字；名字可在 Amy/Helen 之间替换。", answer: "Hello! I’m Amy. What’s your name?", accepted: ["Hello! I’m Helen. What’s your name?"] },
    q6: { first: "对方说：Hello! I’m Amy. What’s your name?", answer: "My name is Helen. Nice to meet you!" }
  },
  D04: {
    sourceSentenceId: "story_primary_school:07", lessonIndex: 7,
    sentence: "Miss Wang points to a desk and says, \"This is your seat.\"",
    q1: ["Miss Wang points to a desk and says, \"This is your seat.\"", "Miss Wang says, \"Show me your school things, please.\"", "I put my schoolbag on the desk and say, \"Here is my schoolbag.\""],
    q2: ["指着座位告诉对方这是他的座位", "指着铅笔询问它是什么", "请对方拿出尺子"],
    q3: ["seat", "pencil", "ruler"],
    q4: { category: "所属", options: ["your", "my", "our"] },
    q5: { scene: "指着同学的座位，告诉他这是他的座位。", answer: "This is your seat." },
    q6: { first: "老师说：This is your seat.", answer: "Here is my schoolbag." }
  },
  D05: {
    sourceSentenceId: "story_primary_school:15", lessonIndex: 15,
    sentence: "I put my schoolbag on the desk and say, \"Here is my schoolbag.\"",
    q1: ["I put my schoolbag on the desk and say, \"Here is my schoolbag.\"", "I open it and put my school things on the desk.", "Our teacher says, \"Open your books. Let’s read together.\""],
    q2: ["把书包放到桌上并介绍它", "把书拿出来一起读", "在操场上跑跳"],
    q3: ["put", "open", "read"],
    q4: { category: "物品", options: ["schoolbag", "pencil", "eraser"] },
    q5: { scene: "把书包放到另一张桌子上时，说出刚才的已学句。", answer: "Here is my schoolbag." },
    q6: { first: "老师说：Show me your school things, please.", answer: "Here is my schoolbag." }
  },
  D06: {
    sourceSentenceId: "story_primary_school:32", lessonIndex: 30,
    sentence: "In the afternoon, Miss Wang says, \"Good afternoon, children!\"",
    q1: ["In the afternoon, Miss Wang says, \"Good afternoon, children!\"", "Good morning! Today is my first day at primary school.", "At the end of the day, we say, \"Goodbye, Miss Wang! See you tomorrow!\""],
    q2: ["下午问候学生", "早上介绍自己", "放学告别并说明明天再见"],
    q3: ["afternoon", "morning", "tomorrow"],
    q4: { category: "时间", options: ["afternoon", "morning", "tomorrow"] },
    q5: { scene: "午饭后再次见到老师或同学，使用已学的下午问候。", answer: "Good afternoon!", accepted: ["Good afternoon, Miss Wang!"] },
    q6: { first: "老师说：Good afternoon, children!", answer: "Good afternoon!", accepted: ["Good afternoon, Miss Wang!"] }
  },
  D07: {
    sourceSentenceId: "story_primary_school:04", lessonIndex: 2,
    sentence: "My teacher stands at the classroom door with a big smile.",
    q1: ["My teacher stands at the classroom door with a big smile.", "Miss Wang points to a desk and says, \"This is your seat.\"", "Our teacher says, \"Open your books. Let’s read together.\""],
    q2: ["描述老师站在教室门口并带着笑容", "描述老师指着自己的座位", "邀请同学到操场玩"],
    q3: ["teacher", "classroom", "playground"],
    q4: { category: "位置", options: ["door", "desk", "playground"] },
    q5: { scene: "在教室门口看到老师，用已学完整句描述。", answer: "My teacher stands at the classroom door with a big smile." },
    q6: { first: "老师问：谁站在门口？", answer: "My teacher stands at the classroom door with a big smile." }
  },
  D08: {
    sourceSentenceId: "story_primary_school:16", lessonIndex: 16,
    sentence: "I open it and put my school things on the desk.",
    q1: ["I open it and put my school things on the desk.", "I put my schoolbag on the desk and say, \"Here is my schoolbag.\"", "Our teacher says, \"Open your books. Let’s read together.\""],
    q2: ["打开书包并把学习用品放到桌上", "指着物品请别人看", "请大家打开书一起读"],
    q3: ["open", "put", "play"],
    q4: { category: "第一步动作", options: ["open", "show", "read"] },
    q5: { scene: "老师说 Show me your school things；你打开书包并把用品放到桌上。", answer: "I open it and put my school things on the desk." },
    q6: { first: "老师说：请按先后说两步。", answer: "I open it and put my school things on the desk.", accepted: ["I open it. I put my school things on the desk."] }
  },
  D09: {
    sourceSentenceId: "story_primary_school:20", lessonIndex: 20,
    sentence: "It’s my pencil.",
    q1: ["It’s my pencil.", "It’s my eraser.", "Here is my schoolbag."],
    q2: ["回答这是什么，并说明是自己的铅笔", "回答自己叫什么名字", "邀请朋友一起玩"],
    q3: ["pencil", "eraser", "ruler"],
    q4: { category: "物品", options: ["pencil", "eraser", "book"] },
    q5: { scene: "老师指着铅笔问 What’s this？你回答。", answer: "It’s my pencil." },
    q6: { first: "老师把物品换成已学橡皮并问：What’s that?", answer: "It’s my eraser." }
  },
  D10: {
    sourceSentenceId: "story_primary_school:15", lessonIndex: 15,
    sentence: "Here is my schoolbag.",
    q1: ["Here is my schoolbag.", "Here is my book, and here is my pencil box.", "Good afternoon, children!"],
    q2: ["把书包递给或指给别人看", "询问对方名字", "说下午好"],
    q3: ["Here", "Goodbye", "Hello"],
    q4: { category: "物品槽位", options: ["schoolbag", "book", "ruler"] },
    q5: { scene: "给老师看书包，说出 Here is 句型。", answer: "Here is my schoolbag." },
    q6: { first: "请把物品换成已学尺子，仍用同一句型。", answer: "Here is my ruler." }
  },
  D11: {
    sourceSentenceId: "story_primary_school:19", lessonIndex: 17,
    sentence: "Here is my book, and here is my pencil box.",
    q1: ["Here is my book, and here is my pencil box.", "Here is my schoolbag.", "I open it and put my school things on the desk."],
    q2: ["按顺序展示书和铅笔盒", "只指出一个物品属于自己", "邀请大家一起玩"],
    q3: ["book", "pencil box", "ruler"],
    q4: { category: "第一个物品", options: ["book", "pencil box", "pencil"] },
    q5: { scene: "先拿书，再拿铅笔盒，按顺序说完整句。", answer: "Here is my book, and here is my pencil box." },
    q6: { first: "请把第二件换成已学尺子，仍先展示书。", answer: "Here is my book, and here is my ruler." }
  },
  D12: {
    sourceSentenceId: "story_primary_school:13", lessonIndex: 11,
    sentence: "Do you want to be my friend?",
    q1: ["Do you want to be my friend?", "What’s your name?", "Show me your school things, please."],
    q2: ["询问对方想不想成为朋友", "介绍自己的老师", "询问一个物品是什么"],
    q3: ["friend", "teacher", "seat"],
    q4: { category: "关系", options: ["friend", "teacher", "children"] },
    q5: { scene: "第一次认识同学，询问他是否愿意做朋友。", answer: "Do you want to be my friend?" },
    q6: { first: "对方说：Do you want to be my friend?", answer: "Yes, I do!" }
  },
  D13: {
    sourceSentenceId: "story_primary_school:28", lessonIndex: 26,
    sentence: "Our teacher says, \"Open your books. Let’s read together.\"",
    q1: ["Our teacher says, \"Open your books. Let’s read together.\"", "Miss Wang says, \"Show me your school things, please.\"", "At the end of the day, we say, \"Goodbye, Miss Wang! See you tomorrow!\""],
    q2: ["老师请大家打开书一起读", "老师向学生说下午好", "同学邀请去操场跑跳"],
    q3: ["books", "playground", "morning"],
    q4: { category: "动作", options: ["open", "read", "play"] },
    q5: { scene: "老师开始上课并发出指令，复述这句已学课堂话。", answer: "Open your books. Let’s read together." },
    q6: { first: "老师只说：Open your books.", answer: "Let’s read together.", accepted: ["Open your books. Let’s read together."] }
  },
  D14: {
    sourceSentenceId: "story_primary_school:33", lessonIndex: 31,
    sentence: "At the end of the day, we say, \"Goodbye, Miss Wang! See you tomorrow!\"",
    q1: ["At the end of the day, we say, \"Goodbye, Miss Wang! See you tomorrow!\"", "Good morning! Today is my first day at primary school.", "Miss Wang says, \"Show me your school things, please.\""],
    q2: ["一天学习结束告别并说明明天再见", "早上介绍自己", "请同学展示学校用品"],
    q3: ["Goodbye", "tomorrow", "morning"],
    q4: { category: "时间关系", options: ["tomorrow", "today", "morning"] },
    q5: { scene: "一天学习结束，向老师告别。", answer: "Goodbye, Miss Wang! See you tomorrow!" },
    q6: { first: "老师说：Goodbye, Miss Wang!", answer: "See you tomorrow!", accepted: ["Goodbye, Miss Wang! See you tomorrow!"] }
  }
});
const LEARNING_PACK_STORAGE_KEY = "helen-learning-packs-v1";
const LEARNING_PACK_MAX_BYTES = 160 * 1024;
const BUILTIN_LEARNING_PACK_MANIFEST = "./data/learning-packs/manifest.json";
const ENGLISH_LESSON_LIBRARY_URL = "./data/english-libraries/hello-school-32-lesson-library.json";
const COLOR_PLANET_CATALOG_URL = "./data/color-planet/color-planet-daily-five-courses.json";
const COLOR_PLANET_REGISTER_URL = "./data/color-planet/color-card-register-120.json";
const COLOR_COURSE_BOARD_URLS = Object.freeze({
  "color-choice-001-squatting-puppy": "./assets/art/color-planet-boards/squatting-puppy-14-step-board-v1.png",
  "color-choice-002-picnic-rabbit": "./assets/art/color-planet-boards/picnic-rabbit-14-step-board-v1.png",
  "color-choice-003-reading-cat": "./assets/art/color-planet-boards/reading-cat-14-step-board-v1.png",
  "color-choice-004-watering-bear": "./assets/art/color-planet-boards/watering-bear-14-step-board-v1.png",
  "color-choice-005-kite-duck": "./assets/art/color-planet-boards/kite-duck-14-step-board-v1.png"
});
const COLOR_BOARD_POSITIONS = Object.freeze([0, 33.333, 66.667, 100]);
const COLOR_PLANET_CATALOG_SCHEMA = "helen-color-planet-daily-choice/2-revision-b";
const COLOR_PLANET_REGISTER_SCHEMA = "helen-color-card-registry/1";
const COLOR_REFERENCE_REQUEST_SCHEMA = "helen-color-reference-request/1";
const COLOR_REFERENCE_ANALYSIS_SCHEMA = "helen-color-reference-analysis/1";
const COLOR_REFERENCE_DB_NAME = "helen-color-reference-images-v1";
const COLOR_REFERENCE_DB_VERSION = 1;
const COLOR_REFERENCE_MAX_FILE_BYTES = 10 * 1024 * 1024;
const COLOR_REFERENCE_MAX_EDGE = 1600;
const COLOR_REFERENCE_STEP_TITLES = Object.freeze([
  "选画笔", "定画面", "定位置", "形状骨架", "前后遮挡", "完整草稿", "主动修改",
  "闭合线稿", "主体平涂", "配件与背景", "局部暗部", "干后修补", "讲评"
]);
const COLOR_STRUCTURE_STEP_REQUIREMENTS = Object.freeze({
  4: Object.freeze({ layer: "skeleton", required: ["axes", "connections", "negativeSpaces"] }),
  5: Object.freeze({ layer: "occlusion", required: ["occlusionBreaks", "negativeSpaces"] }),
  6: Object.freeze({ layer: "draft", required: ["connections", "negativeSpaces"] }),
  7: Object.freeze({ layer: "draft", required: ["modificationMarks", "repairMarks"] }),
  8: Object.freeze({ layer: "lineart", required: ["closedContours", "occlusionBreaks"] })
});
const COLOR_STRUCTURE_REQUIRED_FIELDS = Object.freeze([
  "target", "observableChange", "whyItMatters", "failureSignal", "returnTo", "evidence"
]);
const HELLO_SCHOOL_LIBRARY_ID = "hello-school-story3-complete-32";
const HELLO_SCHOOL_CURRENT_LESSON_ID = "hello-school-lesson-26";
const WITHDRAWN_BUILTIN_PACK_IDS = new Set([
  "2026-07-29-allen-chinese-repair-book-box-01",
  "2026-07-26-helen-day14-open-books-art01",
  "2026-07-26-helen-day14-revision-d-open-books-art01"
]);
// This is a quarantined external candidate, not a historical record.  It is
// deliberately kept out of the withdrawn archive so old records remain
// readable, but it can never cross the runtime import boundary as a renamed
// copy of the withdrawn Chinese repair pack.
const QUARANTINED_CHINESE_CANDIDATE_PACK_IDS = new Set([
  "2026-07-29-allen-chinese-repair-book-box-02"
]);
const WITHDRAWN_BUILTIN_PACK_DATES = new Set(["2026-07-26", "2026-07-29"]);
const COURSE_PROGRESS_STORAGE_KEY = "helen-course-progress-v1";
const COURSE_TIMER_MODEL_VERSION = 2;
const COURSE_TIMER_HEARTBEAT_MS = 5000;
const COURSE_TIMER_RECOVERY_GRACE_MS = 10000;
const RECORDING_DB_NAME = "helen-learning-recordings-v1";
const RECORDING_DB_VERSION = 1;
const RECORDING_TIMESLICE_MS = 10000;
const RECORDING_MAX_SECONDS = 300;
const COURSE_RECORDING_MAX_SECONDS = 3 * 60 * 60;
const COURSE_RESULT_LABELS = {
  independent: "独立完成",
  prompted: "少量提醒",
  modeled: "播放示范后完成",
  not_yet: "暂时不会"
};
const CHINESE_SECTION_DEFAULT_RESULT_OPTIONS = Object.freeze([
  "independent", "prompted", "modeled", "not_yet"
]);
const FULL_COURSE_CONTENT_POLICY = {
  authority: "codex-course-designer",
  websiteMode: "render-only",
  allowModelGeneration: false
};
const PLANET_REGISTRY = [
  { id: "chinese", nameZh: "中文星球", nameEn: "Chinese Planet", icon: "中", route: "chinese-planet", theme: "chinese", enabled: true, symbols: ["故事", "汉字", "书页"] },
  { id: "english", nameZh: "字母星球", nameEn: "Letter Planet", icon: "Aa", route: "english-planet", theme: "english", enabled: true, symbols: ["声音", "对话", "积木"] },
  { id: "art", nameZh: "颜色星球", nameEn: "Color Planet", icon: "色", route: "art-planet", theme: "art", enabled: true, symbols: ["颜色", "笔触", "作品"] }
];
const COLOR_FOUNDATION_SKILLS = ["线条控制", "基础形状", "构图比例", "均匀平涂", "叠色渐变", "边缘收整"];
const LEGACY_HOME_PANEL_IDS = [
  "legacyHomePanels",
  "todayDashboardPanel",
  "packPreviewPanel",
  "packSuccessPanel",
  "focusPanel",
  "reviewPanel",
  "practiceRunner"
];
const ALLOWED_ASSET_TYPES = {
  image: ["image/png", "image/jpeg", "image/webp"],
  audio: ["audio/mpeg", "audio/mp4", "audio/ogg", "audio/wav"],
  video: ["video/mp4", "video/webm"]
};

const ENGLISH_PRONUNCIATIONS = {
  skip: { ipaUS: "/skɪp/", ipaUK: "/skɪp/" },
  jump: { ipaUS: "/dʒʌmp/", ipaUK: "/dʒʌmp/" },
  run: { ipaUS: "/rʌn/", ipaUK: "/rʌn/" },
  school: { ipaUS: "/skuːl/", ipaUK: "/skuːl/" },
  schoolbag: { ipaUS: "/ˈskuːlbæɡ/", ipaUK: "/ˈskuːlbæɡ/" },
  playground: { ipaUS: "/ˈpleɪɡraʊnd/", ipaUK: "/ˈpleɪɡraʊnd/" },
  miss: { ipaUS: "/mɪs/", ipaUK: "/mɪs/" },
  wang: { ipaUS: "/wɑːŋ/", ipaUK: "/wæŋ/" },
  book: { ipaUS: "/bʊk/", ipaUK: "/bʊk/" },
  pencil: { ipaUS: "/ˈpensəl/", ipaUK: "/ˈpensəl/" },
  ruler: { ipaUS: "/ˈruːlər/", ipaUK: "/ˈruːlə/" },
  teacher: { ipaUS: "/ˈtiːtʃər/", ipaUK: "/ˈtiːtʃə/" },
  hello: { ipaUS: "/həˈloʊ/", ipaUK: "/həˈləʊ/" },
  morning: { ipaUS: "/ˈmɔːrnɪŋ/", ipaUK: "/ˈmɔːnɪŋ/" },
  ready: { ipaUS: "/ˈredi/", ipaUK: "/ˈredi/" },
  together: { ipaUS: "/təˈɡeðər/", ipaUK: "/təˈɡeðə/" },
  "i'm": { ipaUS: "/aɪm/", ipaUK: "/aɪm/" },
  "it's": { ipaUS: "/ɪts/", ipaUK: "/ɪts/" },
  "what's": { ipaUS: "/wʌts/", ipaUK: "/wɒts/" },
  "let's": { ipaUS: "/lets/", ipaUK: "/lets/" },
  amy: { ipaUS: "/ˈeɪmi/", ipaUK: "/ˈeɪmi/" },
  helen: { ipaUS: "/ˈhelən/", ipaUK: "/ˈhelən/" },
  ok: { ipaUS: "/ˌoʊˈkeɪ/", ipaUK: "/ˌəʊˈkeɪ/" },
  "can't": { ipaUS: "/kænt/", ipaUK: "/kɑːnt/" },
  "don't": { ipaUS: "/doʊnt/", ipaUK: "/dəʊnt/" }
};

const DISPLAY_OVERRIDES = {
  i: "I",
  "i'm": "I'm",
  "it's": "It's",
  "what's": "What's",
  "let's": "Let's",
  amy: "Amy",
  helen: "Helen",
  miss: "Miss",
  wang: "Wang",
  ok: "OK",
  "can't": "can't",
  "don't": "don't"
};

const STORY_ZOO_WORDS = [
  "a", "all", "am", "and", "animal", "animals", "anything", "are",
  "at", "baby", "bamboo", "big", "black", "cage", "can", "can't",
  "come", "cute", "dad", "day", "do", "don't", "eat", "elephants",
  "every", "except", "family", "fast", "find", "for", "go", "grandma",
  "happy", "her", "here", "i", "in", "is", "it", "kind", "know",
  "like", "look", "love", "meat", "mom", "my", "need", "no", "oh",
  "ok", "panda", "pandas", "run", "see", "she", "so", "some",
  "something", "sure", "thank", "that", "the", "them", "there", "they",
  "this", "tigers", "to", "very", "walking", "want", "we", "what",
  "where", "which", "white", "with", "yes", "you", "zoo"
];

const STORY_KINDERGARTEN_WORDS = [
  "a", "afraid", "after", "am", "an", "and", "apple", "are", "ask",
  "asks", "at", "bag", "ball", "big", "black", "book", "boots", "boy",
  "boys", "bread", "but", "can", "can't", "chair", "children", "clean",
  "climb", "cookies", "dad", "day", "do", "dog", "drink", "eat",
  "exercise", "fast", "find", "first", "food", "friends", "fun", "girl",
  "girls", "go", "happy", "has", "hat", "he", "her", "here", "hop",
  "i", "is", "it", "juice", "jump", "kind", "kindergarten", "like",
  "little", "love", "many", "mom", "much", "my", "near", "new", "not",
  "now", "oh", "one", "or", "outside", "pink", "play", "purple", "run",
  "runs", "sad", "say", "says", "school", "see", "she", "sing", "skip",
  "small", "smile", "snack", "so", "some", "song", "swim", "teacher",
  "teaches", "team", "thank", "that", "the", "there", "this", "throw",
  "time", "to", "today", "together", "too", "under", "us", "very",
  "want", "we", "wears", "welcome", "where", "with", "wow", "yes",
  "you"
];

const STORY_PRIMARY_SCHOOL_WORDS = [
  "a", "afternoon", "amy", "and", "answer", "are", "asks", "at",
  "be", "bell", "big", "book", "books", "box", "break", "children",
  "class", "classroom", "come", "day", "desk", "do", "door", "end",
  "eraser", "first", "for", "friend", "girl", "good", "goodbye", "happy",
  "has", "have", "helen", "hello", "here", "hooray", "i", "i'm",
  "in", "is", "it", "it's", "jump", "learn", "let's", "listen",
  "me", "meet", "miss", "morning", "my", "name", "new", "next",
  "nice", "of", "on", "open", "our", "pencil", "pink", "play",
  "playground", "please", "points", "primary", "put", "read", "ready",
  "rings", "ruler", "run", "say", "says", "school", "schoolbag",
  "seat", "see", "she", "show", "sits", "skip", "smile", "stands",
  "starts", "teacher", "that", "the", "things", "this", "time", "to",
  "today", "together", "tomorrow", "too", "wang", "want", "we",
  "what's", "with", "yes", "you", "your"
];

const ENGLISH_SOURCES = {
  "story_zoo": {
    "id": "story_zoo",
    "type": "story",
    "title": "Story 1 · ZOO",
    "version": "v1.0",
    "order": 1
  },
  "story_kindergarten": {
    "id": "story_kindergarten",
    "type": "story",
    "title": "Story 2 · Kindergarten",
    "version": "v2.1",
    "order": 2
  },
  "story_primary_school": {
    "id": "story_primary_school",
    "type": "story",
    "title": "Story 3 · Hello, School!",
    "version": "v2.2",
    "order": 3
  }
};

const SOURCE_EXAMPLES = [
  {
    "id": "story_zoo:01",
    "sourceId": "story_zoo",
    "sourceTitle": "Story 1 · ZOO",
    "sourceType": "story",
    "order": 1,
    "kind": "body",
    "english": "I am at the zoo with my mom, dad and grandma.",
    "chinese": "我和我的妈妈、爸爸还有奶奶一起在动物园。"
  },
  {
    "id": "story_zoo:02",
    "sourceId": "story_zoo",
    "sourceTitle": "Story 1 · ZOO",
    "sourceType": "story",
    "order": 2,
    "kind": "body",
    "english": "We are so happy! Do you like this zoo, baby?",
    "chinese": "我们真开心！宝宝，你喜欢这个动物园吗？"
  },
  {
    "id": "story_zoo:03",
    "sourceId": "story_zoo",
    "sourceTitle": "Story 1 · ZOO",
    "sourceType": "story",
    "order": 3,
    "kind": "body",
    "english": "Yes! I love this zoo. Look! What is that?",
    "chinese": "喜欢！我爱这个动物园。看！那是什么？"
  },
  {
    "id": "story_zoo:04",
    "sourceId": "story_zoo",
    "sourceTitle": "Story 1 · ZOO",
    "sourceType": "story",
    "order": 4,
    "kind": "body",
    "english": "That is a panda. It is black and white.",
    "chinese": "那是一只熊猫。它是黑白相间的。"
  },
  {
    "id": "story_zoo:05",
    "sourceId": "story_zoo",
    "sourceTitle": "Story 1 · ZOO",
    "sourceType": "story",
    "order": 5,
    "kind": "body",
    "english": "She is very cute. Do you like her?",
    "chinese": "它（熊猫）很可爱。你喜欢它吗？"
  },
  {
    "id": "story_zoo:06",
    "sourceId": "story_zoo",
    "sourceTitle": "Story 1 · ZOO",
    "sourceType": "story",
    "order": 6,
    "kind": "body",
    "english": "Yes! I like her.",
    "chinese": "是的！我喜欢它。"
  },
  {
    "id": "story_zoo:07",
    "sourceId": "story_zoo",
    "sourceTitle": "Story 1 · ZOO",
    "sourceType": "story",
    "order": 7,
    "kind": "body",
    "english": "Can we go there to look at her?",
    "chinese": "我们能去那里看它吗？"
  },
  {
    "id": "story_zoo:08",
    "sourceId": "story_zoo",
    "sourceTitle": "Story 1 · ZOO",
    "sourceType": "story",
    "order": 8,
    "kind": "body",
    "english": "Sure! Come here, baby.",
    "chinese": "当然可以！过来这里宝宝。"
  },
  {
    "id": "story_zoo:09",
    "sourceId": "story_zoo",
    "sourceTitle": "Story 1 · ZOO",
    "sourceType": "story",
    "order": 9,
    "kind": "body",
    "english": "Don’t run fast.",
    "chinese": "别跑太快。"
  },
  {
    "id": "story_zoo:10",
    "sourceId": "story_zoo",
    "sourceTitle": "Story 1 · ZOO",
    "sourceType": "story",
    "order": 10,
    "kind": "body",
    "english": "OK, dad.",
    "chinese": "好的，爸爸。"
  },
  {
    "id": "story_zoo:11",
    "sourceId": "story_zoo",
    "sourceTitle": "Story 1 · ZOO",
    "sourceType": "story",
    "order": 11,
    "kind": "body",
    "english": "Where are the tigers? I can’t find them.",
    "chinese": "老虎在哪里？我找不到它们。"
  },
  {
    "id": "story_zoo:12",
    "sourceId": "story_zoo",
    "sourceTitle": "Story 1 · ZOO",
    "sourceType": "story",
    "order": 12,
    "kind": "body",
    "english": "They are in the big cage. Look, they are walking.",
    "chinese": "它们在那个大笼子里。看，它们正在走路。"
  },
  {
    "id": "story_zoo:13",
    "sourceId": "story_zoo",
    "sourceTitle": "Story 1 · ZOO",
    "sourceType": "story",
    "order": 13,
    "kind": "body",
    "english": "Do they eat meat? I need to know.",
    "chinese": "它们吃肉吗？我想知道。"
  },
  {
    "id": "story_zoo:14",
    "sourceId": "story_zoo",
    "sourceTitle": "Story 1 · ZOO",
    "sourceType": "story",
    "order": 14,
    "kind": "body",
    "english": "Yes, they do. They eat some meat every day.",
    "chinese": "是的，它们吃。它们每天吃一些肉。"
  },
  {
    "id": "story_zoo:15",
    "sourceId": "story_zoo",
    "sourceTitle": "Story 1 · ZOO",
    "sourceType": "story",
    "order": 15,
    "kind": "body",
    "english": "Which animal do you like, mom?",
    "chinese": "妈妈，你喜欢哪一种动物？"
  },
  {
    "id": "story_zoo:16",
    "sourceId": "story_zoo",
    "sourceTitle": "Story 1 · ZOO",
    "sourceType": "story",
    "order": 16,
    "kind": "body",
    "english": "I like elephants. They are big and kind.",
    "chinese": "我喜欢大象。它们很大并且温顺。"
  },
  {
    "id": "story_zoo:17",
    "sourceId": "story_zoo",
    "sourceTitle": "Story 1 · ZOO",
    "sourceType": "story",
    "order": 17,
    "kind": "body",
    "english": "Do you like all animals, grandma?",
    "chinese": "奶奶，你喜欢所有的动物吗？"
  },
  {
    "id": "story_zoo:18",
    "sourceId": "story_zoo",
    "sourceTitle": "Story 1 · ZOO",
    "sourceType": "story",
    "order": 18,
    "kind": "body",
    "english": "Yes, I do. I love all animals.",
    "chinese": "是的，我喜欢。我爱所有的动物。"
  },
  {
    "id": "story_zoo:19",
    "sourceId": "story_zoo",
    "sourceTitle": "Story 1 · ZOO",
    "sourceType": "story",
    "order": 19,
    "kind": "body",
    "english": "Is there anything you want to eat, baby?",
    "chinese": "宝宝，你想吃点什么吗？"
  },
  {
    "id": "story_zoo:20",
    "sourceId": "story_zoo",
    "sourceTitle": "Story 1 · ZOO",
    "sourceType": "story",
    "order": 20,
    "kind": "body",
    "english": "No, dad. I need to find something for the pandas.",
    "chinese": "不，爸爸。我想找些东西给熊猫吃。"
  },
  {
    "id": "story_zoo:21",
    "sourceId": "story_zoo",
    "sourceTitle": "Story 1 · ZOO",
    "sourceType": "story",
    "order": 21,
    "kind": "body",
    "english": "They don’t eat anything except bamboo.",
    "chinese": "它们除了竹子，什么都不吃。"
  },
  {
    "id": "story_zoo:22",
    "sourceId": "story_zoo",
    "sourceTitle": "Story 1 · ZOO",
    "sourceType": "story",
    "order": 22,
    "kind": "body",
    "english": "Oh! I see. Thank you, mom and dad.",
    "chinese": "哦！我知道了。谢谢爸爸妈妈。"
  },
  {
    "id": "story_zoo:23",
    "sourceId": "story_zoo",
    "sourceTitle": "Story 1 · ZOO",
    "sourceType": "story",
    "order": 23,
    "kind": "body",
    "english": "We are a happy family!",
    "chinese": "我们是幸福的一家人！"
  },
  {
    "id": "story_kindergarten:01",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 1,
    "kind": "body",
    "english": "I am at my kindergarten with my mom and dad.",
    "chinese": "我和爸爸妈妈来到我的幼儿园。"
  },
  {
    "id": "story_kindergarten:02",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 2,
    "kind": "body",
    "english": "Today is my first day here.",
    "chinese": "今天是我在这里的第一天。"
  },
  {
    "id": "story_kindergarten:03",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 3,
    "kind": "body",
    "english": "Wow! The school is big and clean.",
    "chinese": "哇！这个学校又大又干净。"
  },
  {
    "id": "story_kindergarten:04",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 4,
    "kind": "body",
    "english": "There are many children here.",
    "chinese": "这里有很多小朋友。"
  },
  {
    "id": "story_kindergarten:05",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 5,
    "kind": "body",
    "english": "Some boys can run very fast.",
    "chinese": "一些男孩跑得非常快。"
  },
  {
    "id": "story_kindergarten:06",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 6,
    "kind": "body",
    "english": "Some girls can jump and skip.",
    "chinese": "一些女孩会跳和蹦跳。"
  },
  {
    "id": "story_kindergarten:07",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 7,
    "kind": "body",
    "english": "I see a little girl with a pink hat.",
    "chinese": "我看到一个戴粉色帽子的小女孩。"
  },
  {
    "id": "story_kindergarten:08",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 8,
    "kind": "body",
    "english": "She has a purple bag.",
    "chinese": "她有一个紫色的书包。"
  },
  {
    "id": "story_kindergarten:09",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 9,
    "kind": "body",
    "english": "I like her bag very much.",
    "chinese": "我非常喜欢她的书包。"
  },
  {
    "id": "story_kindergarten:10",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 10,
    "kind": "body",
    "english": "“Do you want to play with us?” she asks.",
    "chinese": "“你想和我们一起玩吗？”她问。"
  },
  {
    "id": "story_kindergarten:11",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 11,
    "kind": "body",
    "english": "“Yes! I do!” I say.",
    "chinese": "“是的！想！”我说。"
  },
  {
    "id": "story_kindergarten:12",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 12,
    "kind": "body",
    "english": "We run, hop and throw a small ball together.",
    "chinese": "我们一起跑步、跳跃和扔小球。"
  },
  {
    "id": "story_kindergarten:13",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 13,
    "kind": "body",
    "english": "It is so fun.",
    "chinese": "太好玩了。"
  },
  {
    "id": "story_kindergarten:14",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 14,
    "kind": "body",
    "english": "But now I can’t find my book. “Where is my book?”",
    "chinese": "但是现在我找不到我的书了。“我的书在哪里？”"
  },
  {
    "id": "story_kindergarten:15",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 15,
    "kind": "body",
    "english": "“Is it under the chair?” my teacher asks.",
    "chinese": "“它在椅子下面吗？”老师问。"
  },
  {
    "id": "story_kindergarten:16",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 16,
    "kind": "body",
    "english": "Oh! Yes! It is there.“Thank you, teacher!”",
    "chinese": "哦！是的！它在那里。“谢谢老师！”"
  },
  {
    "id": "story_kindergarten:17",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 17,
    "kind": "body",
    "english": "“You are welcome,” she says with a smile.",
    "chinese": "“别客气，”她微笑着说。"
  },
  {
    "id": "story_kindergarten:18",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 18,
    "kind": "body",
    "english": "My teacher is very kind.",
    "chinese": "我的老师非常温柔。"
  },
  {
    "id": "story_kindergarten:19",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 19,
    "kind": "body",
    "english": "She teaches us a new song.",
    "chinese": "她教我们一首新歌。"
  },
  {
    "id": "story_kindergarten:20",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 20,
    "kind": "body",
    "english": "We sing together like one big team.",
    "chinese": "我们像一个大团队一样一起唱歌。"
  },
  {
    "id": "story_kindergarten:21",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 21,
    "kind": "body",
    "english": "At snack time, I eat some bread, cookies and an apple.",
    "chinese": "点心时间，我吃了一些面包、饼干和一个苹果。"
  },
  {
    "id": "story_kindergarten:22",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 22,
    "kind": "body",
    "english": "I drink some juice, too.",
    "chinese": "我还喝了一些果汁。"
  },
  {
    "id": "story_kindergarten:23",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 23,
    "kind": "body",
    "english": "“Do you like the food here?” dad asks.",
    "chinese": "“你喜欢这里的食物吗？”爸爸问。"
  },
  {
    "id": "story_kindergarten:24",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 24,
    "kind": "body",
    "english": "“Yes! I love it!”",
    "chinese": "“喜欢！我爱这里！”"
  },
  {
    "id": "story_kindergarten:25",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 25,
    "kind": "body",
    "english": "After that, we go outside.",
    "chinese": "之后，我们去外面。"
  },
  {
    "id": "story_kindergarten:26",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 26,
    "kind": "body",
    "english": "Some children climb and exercise.",
    "chinese": "一些小朋友在攀爬和运动。"
  },
  {
    "id": "story_kindergarten:27",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 27,
    "kind": "body",
    "english": "One boy wears big black boots.",
    "chinese": "一个男孩穿着大大的黑色靴子。"
  },
  {
    "id": "story_kindergarten:28",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 28,
    "kind": "body",
    "english": "A little dog runs near us.",
    "chinese": "一只小狗在我们旁边跑来跑去。"
  },
  {
    "id": "story_kindergarten:29",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 29,
    "kind": "body",
    "english": "“Can he swim?” I ask.",
    "chinese": "“它会游泳吗？”我问。"
  },
  {
    "id": "story_kindergarten:30",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 30,
    "kind": "body",
    "english": "“Yes, he can!” says my teacher.",
    "chinese": "“会的！”老师说。"
  },
  {
    "id": "story_kindergarten:31",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 31,
    "kind": "body",
    "english": "Now I am not sad or afraid.",
    "chinese": "现在我不伤心，也不害怕了。"
  },
  {
    "id": "story_kindergarten:32",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 32,
    "kind": "body",
    "english": "I am happy here.",
    "chinese": "我在这里很开心。"
  },
  {
    "id": "story_kindergarten:33",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 33,
    "kind": "body",
    "english": "This kindergarten is new and fun.",
    "chinese": "这个幼儿园既新又有趣。"
  },
  {
    "id": "story_kindergarten:34",
    "sourceId": "story_kindergarten",
    "sourceTitle": "Story 2 · Kindergarten",
    "sourceType": "story",
    "order": 34,
    "kind": "body",
    "english": "I love my school, my teacher and my new friends.",
    "chinese": "我爱我的学校、老师和新朋友们。"
  },
  {
    "id": "story_primary_school:01",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 1,
    "kind": "title",
    "english": "Hello, School!",
    "chinese": "你好，学校！"
  },
  {
    "id": "story_primary_school:02",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 2,
    "kind": "title",
    "english": "My First Day at Primary School",
    "chinese": "我在小学的第一天"
  },
  {
    "id": "story_primary_school:03",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 3,
    "kind": "body",
    "english": "Good morning! Today is my first day at primary school.",
    "chinese": "早上好！今天是我上小学的第一天。"
  },
  {
    "id": "story_primary_school:04",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 4,
    "kind": "body",
    "english": "My teacher stands at the classroom door with a big smile.",
    "chinese": "老师面带微笑站在教室门口。"
  },
  {
    "id": "story_primary_school:05",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 5,
    "kind": "body",
    "english": "“Good morning! I’m Miss Wang,” she says.",
    "chinese": "“早上好！我是王老师。”她说道。"
  },
  {
    "id": "story_primary_school:06",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 6,
    "kind": "body",
    "english": "“Good morning, Miss Wang! I’m Helen,” I say.",
    "chinese": "“王老师，早上好！我是Helen。”我说道。"
  },
  {
    "id": "story_primary_school:07",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 7,
    "kind": "body",
    "english": "“Nice to meet you, Helen.”",
    "chinese": "“很高兴认识你，Helen。”"
  },
  {
    "id": "story_primary_school:08",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 8,
    "kind": "body",
    "english": "“Nice to meet you, too.”",
    "chinese": "“我也很高兴认识您。”"
  },
  {
    "id": "story_primary_school:09",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 9,
    "kind": "body",
    "english": "Miss Wang points to a desk and says, “This is your seat.”",
    "chinese": "王老师指着一张课桌说：“这是你的座位。”"
  },
  {
    "id": "story_primary_school:10",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 10,
    "kind": "body",
    "english": "A girl sits next to me, and she has a pink pencil box.",
    "chinese": "一个女孩坐在我的旁边，她有一个粉色的文具盒。"
  },
  {
    "id": "story_primary_school:11",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 11,
    "kind": "body",
    "english": "“Hello! I’m Amy. What’s your name?” she asks.",
    "chinese": "“你好！我是Amy。你叫什么名字？”她问。"
  },
  {
    "id": "story_primary_school:12",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 12,
    "kind": "body",
    "english": "“My name is Helen. Nice to meet you!”",
    "chinese": "“我叫Helen。很高兴认识你！”"
  },
  {
    "id": "story_primary_school:13",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 13,
    "kind": "body",
    "english": "“Nice to meet you, too. Do you want to be my friend?”",
    "chinese": "“我也很高兴认识你。你愿意做我的朋友吗？”"
  },
  {
    "id": "story_primary_school:14",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 14,
    "kind": "body",
    "english": "“Yes, I do!”",
    "chinese": "“是的，我愿意！”"
  },
  {
    "id": "story_primary_school:15",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 15,
    "kind": "body",
    "english": "The school bell rings, and our first class starts.",
    "chinese": "上课铃响了，我们的第一节课开始了。"
  },
  {
    "id": "story_primary_school:16",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 16,
    "kind": "body",
    "english": "Miss Wang says, “Show me your school things, please.”",
    "chinese": "王老师说：“请给我看看你们的学习用品。”"
  },
  {
    "id": "story_primary_school:17",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 17,
    "kind": "body",
    "english": "I put my schoolbag on the desk and say, “Here is my schoolbag.”",
    "chinese": "我把书包放在课桌上，说：“这是我的书包。”"
  },
  {
    "id": "story_primary_school:18",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 18,
    "kind": "body",
    "english": "I open it and put my school things on the desk.",
    "chinese": "我打开书包，把学习用品放在课桌上。"
  },
  {
    "id": "story_primary_school:19",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 19,
    "kind": "body",
    "english": "“Here is my book, and here is my pencil box.”",
    "chinese": "“这是我的书，这是我的文具盒。”"
  },
  {
    "id": "story_primary_school:20",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 20,
    "kind": "body",
    "english": "“Here are my pencil, ruler and eraser.”",
    "chinese": "“这些是我的铅笔、尺子和橡皮。”"
  },
  {
    "id": "story_primary_school:21",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 21,
    "kind": "body",
    "english": "Miss Wang points to my pencil and asks, “What’s this?”",
    "chinese": "王老师指着我的铅笔问：“这是什么？”"
  },
  {
    "id": "story_primary_school:22",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 22,
    "kind": "body",
    "english": "“It’s my pencil,” I answer.",
    "chinese": "“这是我的铅笔。”我回答。"
  },
  {
    "id": "story_primary_school:23",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 23,
    "kind": "body",
    "english": "Amy points to my eraser and asks, “What’s that?”",
    "chinese": "Amy指着我的橡皮问：“那是什么？”"
  },
  {
    "id": "story_primary_school:24",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 24,
    "kind": "body",
    "english": "“It’s my eraser,” I say.",
    "chinese": "“那是我的橡皮。”我说道。"
  },
  {
    "id": "story_primary_school:25",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 25,
    "kind": "body",
    "english": "Miss Wang says, “Your ruler, please.”",
    "chinese": "王老师说：“请把你的尺子拿给我看一下。”"
  },
  {
    "id": "story_primary_school:26",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 26,
    "kind": "body",
    "english": "“Here is my ruler,” I say.",
    "chinese": "“这是我的尺子。”我说道。"
  },
  {
    "id": "story_primary_school:27",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 27,
    "kind": "body",
    "english": "“Hooray! I’m ready for class!”",
    "chinese": "“太好了！我准备好上课了！”"
  },
  {
    "id": "story_primary_school:28",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 28,
    "kind": "body",
    "english": "Our teacher says, “Open your books. Let’s read together.”",
    "chinese": "老师说：“打开你们的书，让我们一起读吧。”"
  },
  {
    "id": "story_primary_school:29",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 29,
    "kind": "body",
    "english": "We read, listen and learn together.",
    "chinese": "我们一起读、一起听、一起学习。"
  },
  {
    "id": "story_primary_school:30",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 30,
    "kind": "body",
    "english": "At break time, Amy says, “Come on! Let’s play together!”",
    "chinese": "课间休息时，Amy说：“来吧！让我们一起玩吧！”"
  },
  {
    "id": "story_primary_school:31",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 31,
    "kind": "body",
    "english": "We run, jump and skip in the playground.",
    "chinese": "我们在操场上跑步、跳跃和蹦跳。"
  },
  {
    "id": "story_primary_school:32",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 32,
    "kind": "body",
    "english": "In the afternoon, Miss Wang says, “Good afternoon, children!”",
    "chinese": "下午，王老师说：“孩子们，下午好！”"
  },
  {
    "id": "story_primary_school:33",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 33,
    "kind": "body",
    "english": "At the end of the day, we say, “Goodbye, Miss Wang! See you tomorrow!”",
    "chinese": "一天结束时，我们说：“王老师，再见！明天见！”"
  },
  {
    "id": "story_primary_school:34",
    "sourceId": "story_primary_school",
    "sourceTitle": "Story 3 · Hello, School!",
    "sourceType": "story",
    "order": 34,
    "kind": "body",
    "english": "I have a new teacher, a new friend and a happy first day at school.",
    "chinese": "我有了一位新老师、一个新朋友，也度过了快乐的入学第一天。"
  }
].map((item) => ({
  ...item,
  storyId: item.sourceId,
  storyTitle: item.sourceTitle,
  normalizedTokens: tokenizeEnglishSentence(item.english)
}));

const STORY_SENTENCES = SOURCE_EXAMPLES.filter((item) => item.sourceType === "story");
const WORD_EXAMPLE_INDEX = buildWordExampleIndex(SOURCE_EXAMPLES);

// This is a deterministic index of project-owned source text. It is a source
// graph, not a mastery graph: edges never imply that a learner knows either
// endpoint. Semantic scene/function labels stay with the curriculum review.
function buildLetterPlanetSourceGraph() {
  const nodes = SOURCE_EXAMPLES
    .filter((item) => item.sourceType === "story" && item.kind === "body")
    .map((item) => ({
      sourceSentenceId: item.id,
      storyId: item.sourceId,
      storyTitle: item.sourceTitle,
      order: item.order,
      text: item.english,
      translationZh: item.chinese,
      kind: "body",
      sourceType: "story",
      tokens: [...new Set(item.normalizedTokens || tokenizeEnglishSentence(item.english))]
    }));
  const edges = [];
  const byStory = {};
  nodes.forEach((node) => (byStory[node.storyId] ||= []).push(node.sourceSentenceId));
  Object.values(byStory).forEach((ids) => {
    for (let index = 1; index < ids.length; index += 1) {
      edges.push({
        from: ids[index - 1],
        to: ids[index],
        type: "same_story_sequence",
        reason: "相邻正文句的确定性顺序边"
      });
    }
  });
  for (let left = 0; left < nodes.length; left += 1) {
    for (let right = left + 1; right < nodes.length; right += 1) {
      if (nodes[left].storyId === nodes[right].storyId && Math.abs(nodes[left].order - nodes[right].order) <= 1) continue;
      const sharedTokens = nodes[left].tokens.filter((token) => token.length > 2 && nodes[right].tokens.includes(token));
      if (sharedTokens.length < 2) continue;
      edges.push({
        from: nodes[left].sourceSentenceId,
        to: nodes[right].sourceSentenceId,
        type: "lexical_overlap",
        sharedTokens: sharedTokens.slice(0, 8),
        reason: "按历史原文词形交集建立的待审连接，不代表掌握"
      });
    }
  }
  return {
    graphVersion: "letter-planet-source-graph/1",
    status: LETTER_PLANET_TASK_SYSTEM_STATUS,
    authority: "codex-course-designer",
    sourceOfTruth: "app.js SOURCE_EXAMPLES",
    titleSentenceIds: ["story_primary_school:01", "story_primary_school:02"],
    coverage: {
      totalBodySentences: nodes.length,
      byStory: Object.fromEntries(Object.entries(byStory).map(([storyId, ids]) => [storyId, ids.length])),
      storyIds: Object.keys(byStory)
    },
    nodes,
    edges,
    indexes: {
      byStory,
      bySourceSentenceId: Object.fromEntries(nodes.map((node) => [node.sourceSentenceId, node.sourceSentenceId]))
    },
    notes: [
      "正文节点由当前三篇Story原文确定性索引生成；标题不计入89句。",
      "边只表示文本/顺序关系，不表示学习掌握或课程答案。",
      "scene/function/pattern等语义标注留待Allen内容审阅，不由网站推断。"
    ]
  };
}

const LETTER_PLANET_SOURCE_GRAPH = buildLetterPlanetSourceGraph();

const ENGLISH_LEGACY_PATTERN_SNIPPETS = [
  { source: "story_primary_school", pattern: "This is {thing}.", blocks: ["This is", "{thing}"] },
  { source: "story_primary_school", pattern: "Here is my {thing}.", blocks: ["Here is", "my {thing}"] },
  { source: "story_primary_school", pattern: "{person} is my {description}.", blocks: ["{person}", "is", "my {description}"] },
  { source: "story_kindergarten", pattern: "I like {thing}.", blocks: ["I like", "{thing}"] },
  { source: "story_zoo", pattern: "I can {action}.", blocks: ["I can", "{action}"] },
  { source: "story_zoo", pattern: "We see {thing}.", blocks: ["We see", "{thing}"] }
];

const ENGLISH_PATTERN_LIBRARY = [
  patternItem("greeting_good_morning_afternoon", "greeting", "Good morning / Good afternoon", "Good morning / Good afternoon", "用于早上或下午打招呼。", ["story_primary_school", "grade_one_core"], [["Good morning!", "早上好！", "Story 3 · Hello, School"], ["Good afternoon, children!", "孩子们，下午好！", "Story 3 · Hello, School"]]),
  patternItem("self_intro_im_name", "self_introduction", "I'm + 名字", "I'm + name", "用于介绍自己是谁。", ["story_primary_school", "grade_one_core"], [["I'm Miss Wang.", "我是王老师。", "Story 3 · Hello, School"], ["I'm Helen.", "我是Helen。", "Story 3 · Hello, School"]]),
  patternItem("self_intro_my_name_is", "self_introduction", "My name is + 名字", "My name is + name", "用于介绍自己的名字。", ["story_primary_school", "grade_one_core"], [["My name is Helen.", "我叫Helen。", "Story 3 · Hello, School"]]),
  patternItem("nice_to_meet_you", "greeting", "Nice to meet you", "Nice to meet you", "用于第一次见面时表示很高兴认识对方。", ["story_primary_school", "grade_one_core"], [["Nice to meet you, Helen.", "很高兴认识你，Helen。", "Story 3 · Hello, School"], ["Nice to meet you, too.", "我也很高兴认识你。", "Story 3 · Hello, School"]]),
  patternItem("what_is_your_name", "question", "What's your name?", "What's your name?", "用于询问对方叫什么名字。", ["story_primary_school", "grade_one_core"], [["What's your name?", "你叫什么名字？", "Story 3 · Hello, School"]]),
  patternItem("this_is_your_thing", "object_identification", "This is your + 物品", "This is your + thing", "用于指出某个东西是对方的。", ["story_primary_school", "grade_one_core"], [["This is your seat.", "这是你的座位。", "Story 3 · Hello, School"]]),
  patternItem("this_that_is_noun", "object_identification", "This / That is + 名词", "This / That is + noun", "用于说明这个或那个是什么。", ["story_zoo", "story_primary_school", "grade_one_core"], [["That is a panda.", "那是一只熊猫。", "Story 1 · ZOO"], ["This is your seat.", "这是你的座位。", "Story 3 · Hello, School"]]),
  patternItem("it_is_noun_or_adj", "object_identification", "It is + 名词 / 形容词", "It is + noun / adjective", "用于说明它是什么，或者它怎么样。", ["story_zoo", "story_kindergarten", "grade_one_core"], [["It is black and white.", "它是黑白相间的。", "Story 1 · ZOO"], ["It is so fun.", "太好玩了。", "Story 2 · Kindergarten"]]),
  patternItem("whats_this_that", "question", "What's this / that?", "What's this / that?", "用于询问这个或那个是什么。", ["story_zoo", "story_primary_school", "grade_one_core"], [["What is that?", "那是什么？", "Story 1 · ZOO"], ["What's this?", "这是什么？", "Story 3 · Hello, School"], ["What's that?", "那是什么？", "Story 3 · Hello, School"]]),
  patternItem("its_my_thing", "object_identification", "It's my + 物品", "It's my + thing", "用于说明这是我的某个物品。", ["story_primary_school", "grade_one_core"], [["It's my pencil.", "这是我的铅笔。", "Story 3 · Hello, School"], ["It's my eraser.", "那是我的橡皮。", "Story 3 · Hello, School"]]),
  patternItem("here_is_my_thing", "object_identification", "Here is my + 物品", "Here is my + thing", "用于介绍“这是我的某个物品”。", ["story_primary_school", "textbook_core", "grade_one_core"], [["Here is my schoolbag.", "这是我的书包。", "Story 3 · Hello, School"], ["Here is my book.", "这是我的书。", "Story 3 · Hello, School"], ["Here is my ruler.", "这是我的尺子。", "Story 3 · Hello, School"]]),
  patternItem("here_are_my_things", "object_identification", "Here are my + 复数物品", "Here are my + plural things", "用于介绍多个属于自己的物品。", ["story_primary_school", "grade_one_core"], [["Here are my pencil, ruler and eraser.", "这些是我的铅笔、尺子和橡皮。", "Story 3 · Hello, School"]]),
  patternItem("thing_is_place", "location", "物品 + is + 位置", "Thing + is + place", "用于说明一个东西在哪里。", ["story_kindergarten", "story_primary_school", "textbook_core", "grade_one_core"], [["My schoolbag is on the desk.", "我的书包在课桌上。", "AI/Textbook Pattern"], ["It is under the chair.", "它在椅子下面。", "Story 2 · Kindergarten"]]),
  patternItem("subject_be_in_on_under_near_place", "location", "主语 + be + 方位介词 + 地点", "Subject + be + preposition + place", "用于说明人、动物或物品在某个位置。", ["story_zoo", "story_kindergarten", "story_primary_school", "grade_one_core"], [["They are in the big cage.", "它们在那个大笼子里。", "Story 1 · ZOO"], ["It is there.", "它在那里。", "Story 2 · Kindergarten"]]),
  patternItem("i_am_at_place_with_people", "location", "I am at + 地点 + with + 人", "I am at + place + with + people", "用于说明我和谁在什么地方。", ["story_zoo", "story_kindergarten"], [["I am at the zoo with my mom, dad and grandma.", "我和妈妈、爸爸、奶奶一起在动物园。", "Story 1 · ZOO"], ["I am at my kindergarten with my mom and dad.", "我和爸爸妈妈来到我的幼儿园。", "Story 2 · Kindergarten"]]),
  patternItem("there_are_plural_place", "there_be", "There are + 复数名词 + 地点", "There are + plural nouns + place", "用于表达某处有很多人或物。", ["story_kindergarten", "prior_lessons", "grade_one_core"], [["There are many children here.", "这里有很多小朋友。", "Story 2 · Kindergarten"]]),
  patternItem("is_there_anything_subject_want_to_verb", "there_be", "Is there anything + 主语 + want to + 动词", "Is there anything + subject + want to + verb", "用于询问某人有没有想要做或想要吃的东西。", ["story_zoo", "prior_lessons"], [["Is there anything you want to eat, baby?", "宝宝，你想吃点什么吗？", "Story 1 · ZOO"]]),
  patternItem("subject_want_to_verb", "want_need_like", "主语 + want to + 动词（短语）", "Subject + want to + verb phrase", "表示某人想要做某事，want to后面接动词原形。", ["story_zoo", "story_kindergarten", "story_primary_school", "prior_lessons", "grade_one_core"], [["I want to eat some bread.", "我想吃一些面包。", "AI Example"], ["Do you want to play with us?", "你想和我们一起玩吗？", "Story 2 · Kindergarten"], ["Do you want to be my friend?", "你愿意做我的朋友吗？", "Story 3 · Hello, School"]]),
  patternItem("do_you_want_to_verb", "question", "Do you want to + 动词（短语）?", "Do you want to + verb phrase?", "用于询问对方是否想做某事。", ["story_kindergarten", "story_primary_school", "prior_lessons"], [["Do you want to play with us?", "你想和我们一起玩吗？", "Story 2 · Kindergarten"], ["Do you want to be my friend?", "你愿意做我的朋友吗？", "Story 3 · Hello, School"]]),
  patternItem("subject_need_to_verb", "want_need_like", "主语 + need to + 动词", "Subject + need to + verb", "表示某人需要做某事。", ["story_zoo", "prior_lessons", "grade_one_core"], [["I need to know.", "我想知道。", "Story 1 · ZOO"], ["I need to find something for the pandas.", "我想找些东西给熊猫吃。", "Story 1 · ZOO"]]),
  patternItem("subject_like_object", "preference", "主语 + like / love + 名词", "Subject + like / love + noun", "用于表达喜欢某人、某物或某地方。", ["story_zoo", "story_kindergarten", "prior_lessons", "grade_one_core"], [["I like elephants.", "我喜欢大象。", "Story 1 · ZOO"], ["I love this zoo.", "我爱这个动物园。", "Story 1 · ZOO"], ["I like her bag very much.", "我非常喜欢她的书包。", "Story 2 · Kindergarten"]]),
  patternItem("do_you_like_object", "question", "Do you like + 名词?", "Do you like + noun?", "用于询问对方是否喜欢某人、某物或某地方。", ["story_zoo", "story_kindergarten", "prior_lessons", "grade_one_core"], [["Do you like this zoo, baby?", "宝宝，你喜欢这个动物园吗？", "Story 1 · ZOO"], ["Do you like her?", "你喜欢它吗？", "Story 1 · ZOO"], ["Do you like the food here?", "你喜欢这里的食物吗？", "Story 2 · Kindergarten"]]),
  patternItem("which_noun_do_you_like", "question", "Which + 名词 + do you like?", "Which + noun + do you like?", "用于询问对方喜欢哪一个或哪一种。", ["story_zoo", "prior_lessons"], [["Which animal do you like, mom?", "妈妈，你喜欢哪一种动物？", "Story 1 · ZOO"]]),
  patternItem("yes_i_do", "question", "Yes, I do", "Yes, I do", "用于回答Do开头的一般疑问句。", ["story_zoo", "story_kindergarten", "story_primary_school", "prior_lessons"], [["Yes, I do!", "是的，我愿意！", "Story 3 · Hello, School"], ["Yes, they do.", "是的，它们吃。", "Story 1 · ZOO"]]),
  patternItem("can_subject_verb", "ability", "Can + 主语 + 动词?", "Can + subject + verb?", "用于询问某人或动物是否会做某事。", ["story_zoo", "story_kindergarten", "prior_lessons", "grade_one_core"], [["Can we go there to look at her?", "我们能去那里看它吗？", "Story 1 · ZOO"], ["Can he swim?", "它会游泳吗？", "Story 2 · Kindergarten"]]),
  patternItem("subject_can_verb", "ability", "主语 + can + 动词", "Subject + can + verb", "用于表达某人或动物会做某事。", ["story_kindergarten", "prior_lessons", "grade_one_core"], [["Some boys can run very fast.", "一些男孩跑得非常快。", "Story 2 · Kindergarten"], ["Some girls can jump and skip.", "一些女孩会跳和蹦跳。", "Story 2 · Kindergarten"]]),
  patternItem("subject_cant_verb", "ability", "主语 + can't + 动词", "Subject + can't + verb", "用于表达某人不能或不会做某事。", ["story_zoo", "story_kindergarten", "prior_lessons"], [["I can't find them.", "我找不到它们。", "Story 1 · ZOO"], ["I can't find my book.", "我找不到我的书了。", "Story 2 · Kindergarten"]]),
  patternItem("subject_be_v_ing", "present_continuous", "主语 + be + 动词ing", "Subject + be + verb-ing", "用于表达正在做某事。", ["story_zoo", "prior_lessons", "grade_one_core"], [["They are walking.", "它们正在走路。", "Story 1 · ZOO"]]),
  patternItem("subject_simple_present_verb_object", "action", "主语 + 动词 + 宾语", "Subject + verb + object", "用于表达某人做某个动作。", ["story_zoo", "story_kindergarten", "story_primary_school", "grade_one_core"], [["They eat some meat every day.", "它们每天吃一些肉。", "Story 1 · ZOO"], ["I drink some juice, too.", "我还喝了一些果汁。", "Story 2 · Kindergarten"], ["We read, listen and learn together.", "我们一起读、一起听、一起学习。", "Story 3 · Hello, School"]]),
  patternItem("do_subject_verb", "question", "Do + 主语 + 动词?", "Do + subject + verb?", "用于构成一般疑问句，询问是否做某事。", ["story_zoo", "story_kindergarten", "story_primary_school", "prior_lessons"], [["Do they eat meat?", "它们吃肉吗？", "Story 1 · ZOO"], ["Do you like the food here?", "你喜欢这里的食物吗？", "Story 2 · Kindergarten"]]),
  patternItem("where_be_subject", "question", "Where + be + 主语?", "Where + be + subject?", "用于询问某人或某物在哪里。", ["story_zoo", "story_kindergarten", "prior_lessons", "grade_one_core"], [["Where are the tigers?", "老虎在哪里？", "Story 1 · ZOO"], ["Where is my book?", "我的书在哪里？", "Story 2 · Kindergarten"]]),
  patternItem("subject_has_object", "possession", "主语 + has / have + 物品", "Subject + has / have + object", "用于表达某人有某个东西。", ["story_kindergarten", "story_primary_school", "grade_one_core"], [["She has a purple bag.", "她有一个紫色的书包。", "Story 2 · Kindergarten"], ["She has a pink pencil box.", "她有一个粉色的文具盒。", "Story 3 · Hello, School"], ["I have a new teacher, a new friend and a happy first day at school.", "我有了一位新老师、一个新朋友，也度过了快乐的入学第一天。", "Story 3 · Hello, School"]]),
  patternItem("subject_stands_sits_points", "action", "主语 + 第三人称单数动词", "Subject + verb-s", "当主语是he、she或单个人名时，动词通常加s或es。", ["story_primary_school", "prior_lessons", "grade_one_core"], [["My teacher stands at the classroom door.", "老师站在教室门口。", "Story 3 · Hello, School"], ["A girl sits next to me.", "一个女孩坐在我的旁边。", "Story 3 · Hello, School"], ["Miss Wang points to my pencil.", "王老师指着我的铅笔。", "Story 3 · Hello, School"]]),
  patternItem("subject_says_quote", "action", "主语 + says", "Subject + says", "用于表达某人说道。", ["story_kindergarten", "story_primary_school", "grade_one_core"], [["She says with a smile.", "她微笑着说。", "Story 2 · Kindergarten"], ["Miss Wang says, \"Show me your school things, please.\"", "王老师说：“请给我看看你们的学习用品。”", "Story 3 · Hello, School"]]),
  patternItem("imperative_verb_object", "imperative", "动词原形 + 宾语", "Verb + object", "用于发出简单指令或请求。", ["story_zoo", "story_primary_school", "grade_one_core"], [["Look!", "看！", "Story 1 · ZOO"], ["Open your books.", "打开你们的书。", "Story 3 · Hello, School"], ["Show me your school things, please.", "请给我看看你们的学习用品。", "Story 3 · Hello, School"]]),
  patternItem("dont_verb", "imperative", "Don't + 动词原形", "Don't + verb", "用于提醒别人不要做某事。", ["story_zoo", "prior_lessons", "grade_one_core"], [["Don't run fast.", "别跑太快。", "Story 1 · ZOO"]]),
  patternItem("lets_verb_together", "imperative", "Let's + 动词 + together", "Let's + verb + together", "用于邀请别人一起做某事。", ["story_primary_school", "grade_one_core"], [["Let's read together.", "让我们一起读吧。", "Story 3 · Hello, School"], ["Let's play together!", "让我们一起玩吧！", "Story 3 · Hello, School"]]),
  patternItem("come_here_on", "imperative", "Come here / Come on", "Come here / Come on", "用于让别人过来，或邀请别人一起行动。", ["story_zoo", "story_primary_school", "grade_one_core"], [["Come here, baby.", "过来这里，宝宝。", "Story 1 · ZOO"], ["Come on!", "来吧！", "Story 3 · Hello, School"]]),
  patternItem("at_time_subject_verb", "time_scene", "At + 时间 + 主语 + 动词", "At + time + subject + verb", "用于说明在某个时间发生了什么。", ["story_kindergarten", "story_primary_school", "grade_one_core"], [["At snack time, I eat some bread, cookies and an apple.", "点心时间，我吃了一些面包、饼干和一个苹果。", "Story 2 · Kindergarten"], ["At break time, Amy says, \"Come on!\"", "课间休息时，Amy说：“来吧！”", "Story 3 · Hello, School"]]),
  patternItem("after_that_subject_verb", "time_scene", "After that, 主语 + 动词", "After that, subject + verb", "用于说明接下来发生的事情。", ["story_kindergarten"], [["After that, we go outside.", "之后，我们去外面。", "Story 2 · Kindergarten"]]),
  patternItem("at_end_of_day_subject_say", "time_scene", "At the end of the day, 主语 + say", "At the end of the day, subject + say", "用于说明一天结束时说了什么或发生了什么。", ["story_primary_school"], [["At the end of the day, we say, \"Goodbye, Miss Wang!\"", "一天结束时，我们说：“王老师，再见！”", "Story 3 · Hello, School"]]),
  patternItem("subject_be_not_adj_or_adj", "object_identification", "主语 + be + not + 形容词 + or + 形容词", "Subject + be + not + adjective + or + adjective", "用于表达某人现在不是某种状态，也不是另一种状态。", ["story_kindergarten", "grade_one_core"], [["Now I am not sad or afraid.", "现在我不伤心，也不害怕了。", "Story 2 · Kindergarten"]]),
  patternItem("subject_doing_did_do_contrast", "action", "do / doing / did 动作变化", "do / doing / did", "用于区分做、正在做、做过这些动作状态。", ["prior_lessons"], [["I do my homework.", "我做作业。", "Prior Lesson"], ["I am doing my homework.", "我正在做作业。", "Prior Lesson"], ["I did my homework.", "我做完了作业。", "Prior Lesson"]]),
  patternItem("subject_like_need_want_to_verb", "want_need_like", "主语 + like / need / want to + 动词", "Subject + like / need / want to + verb", "用于表达喜欢做、需要做、想要做某事。", ["prior_lessons", "grade_one_core"], [["I want to eat.", "我想吃。", "Prior Lesson"], ["I need to go.", "我需要走。", "Prior Lesson"], ["I like to run.", "我喜欢跑步。", "Prior Lesson"]]),
  patternItem("subject_dont_verb_anything_except_noun", "action", "主语 + don't + 动词 + anything except + 名词", "Subject + don't + verb + anything except + noun", "用于表达除了某物以外，什么都不做或不吃。", ["story_zoo"], [["They don't eat anything except bamboo.", "它们除了竹子，什么都不吃。", "Story 1 · ZOO"]]),
  patternItem("thank_you_you_are_welcome", "greeting", "Thank you / You're welcome", "Thank you / You're welcome", "用于表达感谢和回应感谢。", ["story_zoo", "story_kindergarten", "grade_one_core"], [["Thank you, mom and dad.", "谢谢爸爸妈妈。", "Story 1 · ZOO"], ["You are welcome.", "别客气。", "Story 2 · Kindergarten"]]),
  patternItem("goodbye_see_you_tomorrow", "greeting", "Goodbye / See you tomorrow", "Goodbye / See you tomorrow", "用于告别和约定明天见。", ["story_primary_school", "grade_one_core"], [["Goodbye, Miss Wang! See you tomorrow!", "王老师，再见！明天见！", "Story 3 · Hello, School"]])
];

function patternItem(id, category, displayZh, displayEn, explanationZh, sourceTags, seeds) {
  return {
    id,
    category,
    displayZh,
    displayEn,
    explanationZh,
    sourceTags,
    exampleSeeds: seeds.map(([english, chinese, source]) => ({ english, chinese, source }))
  };
}

const ENGLISH_BLOCK_PATTERNS = ENGLISH_PATTERN_LIBRARY.map((pattern) => {
  const first = pattern.exampleSeeds[0] || { english: pattern.displayEn, chinese: "" };
  return {
    ...pattern,
    internalTemplate: pattern.displayEn,
    pattern: pattern.displayEn,
    displayFormulaZh: pattern.displayZh,
    displayFormulaEn: pattern.displayEn,
    example: first.english,
    translationZh: first.chinese,
    sources: pattern.sourceTags,
    level: "v3.0.0",
    status: "learning",
    grammarTags: [pattern.category],
    blocks: splitSentenceToBlocks(first.english)
  };
});

const PRIOR_LESSON_WORDS = [
  "where", "here", "there",
  "no", "know", "now",
  "tea", "teach", "teacher", "teaches",
  "through", "throw",
  "do", "doing", "did", "does",
  "want", "need", "like",
  "skip", "jump", "hop",
  "eat", "eating", "ate"
];

const GRADE_ONE_CORE_WORDS = [
  "a", "afraid", "afternoon", "again", "all", "am", "an", "and",
  "angry", "animal", "animals", "answer", "apple", "are", "arm", "arms",
  "ask", "at", "baby", "bad", "bag", "ball", "banana", "bathroom",
  "be", "bear", "beautiful", "bedroom", "big", "bike", "bird", "black",
  "blue", "board", "book", "boots", "bottle", "box", "boy", "bread",
  "brother", "brown", "but", "bye", "cake", "can", "can't", "cannot",
  "cap", "car", "cat", "catch", "chair", "chicken", "child", "children",
  "circle", "class", "classroom", "clean", "climb", "close", "cloud",
  "coat", "cold", "color", "come", "cookie", "cookies", "cow", "crayon",
  "cup", "cute", "dad", "dance", "day", "desk", "dirty", "do", "does",
  "dog", "doll", "door", "draw", "dress", "drink", "duck", "ear",
  "ears", "eat", "egg", "eight", "eighteen", "elephant", "eleven",
  "eraser", "evening", "eye", "eyes", "face", "family", "fast",
  "father", "feet", "fifteen", "find", "first", "fish", "five", "food",
  "foot", "for", "four", "fourteen", "friend", "friends", "frog",
  "from", "fun", "funny", "girl", "give", "go", "good", "goodbye",
  "grandma", "grandpa", "grape", "gray", "green", "grey", "hair",
  "hand", "hands", "happy", "has", "hat", "have", "he", "head", "hear",
  "hello", "help", "her", "here", "hi", "him", "his", "home",
  "homework", "hop", "horse", "hospital", "hot", "how", "hungry", "i",
  "in", "is", "it", "juice", "jump", "kind", "kitchen", "kite",
  "know", "last", "leg", "legs", "lesson", "letter", "library", "like",
  "lion", "listen", "little", "long", "look", "love", "make", "man",
  "many", "me", "meat", "meet", "milk", "mom", "monkey", "morning",
  "mother", "mouth", "much", "mum", "my", "name", "near", "need",
  "new", "next", "nice", "night", "nine", "nineteen", "no", "noodles",
  "nose", "not", "notebook", "number", "of", "old", "on", "one",
  "open", "or", "orange", "our", "panda", "paper", "park", "pear",
  "pen", "pencil", "picture", "pig", "pink", "play", "playground",
  "please", "primary", "pupil", "purple", "put", "rabbit", "rain",
  "read", "ready", "red", "rice", "room", "ruler", "run", "sad", "say",
  "school", "schoolbag", "seat", "see", "seven", "seventeen", "she",
  "sheep", "shirt", "shoe", "shoes", "shop", "short", "sing", "sister",
  "sit", "six", "sixteen", "skip", "skirt", "sleep", "slow", "small",
  "snow", "sock", "socks", "some", "sorry", "square", "stand", "star",
  "student", "sun", "swim", "take", "tall", "tea", "teacher", "ten",
  "thank", "thanks", "that", "the", "their", "them", "there", "these",
  "they", "think", "thirsty", "thirteen", "this", "those", "three",
  "throw", "tiger", "tired", "to", "today", "together", "tomorrow",
  "too", "toy", "toys", "train", "triangle", "twelve", "twenty", "two",
  "under", "us", "very", "wake", "walk", "want", "wash", "water",
  "watermelon", "we", "welcome", "what", "when", "where", "which",
  "white", "who", "why", "will", "wind", "window", "with", "woman",
  "word", "write", "yellow", "yes", "you", "your", "zero", "zoo"
];

const BEIJING_GRADE1_SEMESTER_1_WORDS = [];

const BEIJING_GRADE1_SEMESTER_1_LIBRARY = {
  textbookId: "beijing_grade1_semester_1",
  title: "北京版小学一年级英语上册",
  coverageStatus: "partial",
  expectedUnits: null,
  importedUnits: [],
  missingUnits: [],
  units: []
};

const BEIJING_GRADE1_SEMESTER_1_SENTENCE_LIBRARY = {
  textbookId: "beijing_grade1_semester_1",
  title: "北京版小学一年级英语上册句型库",
  coverageStatus: "partial",
  units: []
};

const ENGLISH_MEANINGS = {
  a: "一个；一只", all: "全部", am: "是", and: "和；并且", animal: "动物", animals: "动物们", anything: "任何东西", are: "是",
  at: "在", baby: "宝宝；幼小的", bamboo: "竹子", big: "大的", black: "黑色的", cage: "笼子", can: "能；会", "can't": "不能；不会",
  come: "来", cute: "可爱的", dad: "爸爸", day: "一天；白天", do: "做", "don't": "不要；不", eat: "吃", elephants: "大象们",
  every: "每一个", except: "除了", family: "家庭；家人", fast: "快的", find: "找到", for: "为了；给", go: "去", grandma: "奶奶；外婆",
  happy: "开心的", her: "她的；她", here: "这里", i: "我", in: "在里面", is: "是", it: "它；这", kind: "友好的；种类", know: "知道",
  like: "喜欢；像", look: "看", love: "爱；喜欢", meat: "肉", mom: "妈妈", my: "我的", need: "需要", no: "不；没有", oh: "哦",
  ok: "好的", panda: "熊猫", pandas: "熊猫们", run: "跑", see: "看见", she: "她", so: "所以；很", some: "一些",
  something: "某样东西", sure: "当然；确定", thank: "谢谢", that: "那个", the: "这个；那个", them: "他们；它们", there: "那里", they: "他们；它们",
  this: "这个", tigers: "老虎们", to: "到；去", very: "非常", walking: "正在走", want: "想要", we: "我们", what: "什么",
  where: "哪里", which: "哪一个", white: "白色的", with: "和；带着", yes: "是的", you: "你；你们", zoo: "动物园",
  afraid: "害怕的", after: "在……之后", an: "一个", apple: "苹果", ask: "问", asks: "问；询问", bag: "书包；袋子", ball: "球",
  book: "书", boots: "靴子", boy: "男孩", boys: "男孩们", bread: "面包", but: "但是", chair: "椅子", children: "孩子们",
  clean: "干净的；打扫", climb: "爬", cookies: "饼干", dog: "狗", drink: "喝", exercise: "锻炼；练习", first: "第一；首先", food: "食物",
  friends: "朋友们", fun: "有趣", girl: "女孩", girls: "女孩们", has: "有", hat: "帽子", he: "他", hop: "单脚跳",
  juice: "果汁", jump: "跳", kindergarten: "幼儿园", little: "小的", many: "许多", much: "许多；很", near: "在附近", new: "新的",
  not: "不", now: "现在", one: "一", or: "或者", outside: "外面", pink: "粉色的", play: "玩；游戏", purple: "紫色的",
  runs: "跑", sad: "伤心的", say: "说", says: "说", school: "学校", sing: "唱歌", skip: "跳；跳过", small: "小的",
  smile: "微笑", snack: "点心", song: "歌曲", swim: "游泳", teacher: "老师", teaches: "教", team: "队伍", throw: "扔",
  time: "时间", today: "今天", together: "一起", too: "也；太", under: "在下面", us: "我们", wears: "穿着", welcome: "欢迎", wow: "哇",
  afternoon: "下午", amy: "艾米", answer: "回答；答案", be: "是；成为", bell: "铃；铃声", books: "书；多本书", box: "盒子", break: "课间休息",
  class: "班级；课堂", classroom: "教室", desk: "课桌", door: "门", end: "结束", eraser: "橡皮", friend: "朋友", good: "好的",
  goodbye: "再见", have: "有", helen: "海伦", hello: "你好", hooray: "太好了；万岁", "i'm": "我是；我……", "it's": "它是；这是",
  learn: "学习", "let's": "让我们……", listen: "听", me: "我", meet: "遇见；认识", miss: "小姐；老师称呼", morning: "早上",
  name: "名字", next: "下一个", nice: "好的；友好的", of: "……的", on: "在上面", open: "打开", our: "我们的", pencil: "铅笔",
  playground: "操场", please: "请", points: "指向", primary: "小学的；初级的", put: "放", read: "读", ready: "准备好的", rings: "响起",
  ruler: "尺子", schoolbag: "书包", seat: "座位", show: "展示", sits: "坐着", stands: "站着", starts: "开始", things: "物品；东西",
  tomorrow: "明天", wang: "王", "what's": "是什么；叫什么", your: "你的；你们的", tea: "茶", teach: "教", through: "穿过；通过",
  doing: "正在做", did: "做过", does: "做；用于提问", eating: "正在吃", ate: "吃过",
  again: "再一次", angry: "生气的", arm: "胳膊", arms: "胳膊", bad: "不好的", banana: "香蕉", bathroom: "卫生间", bear: "熊",
  beautiful: "美丽的", bedroom: "卧室", bike: "自行车", bird: "鸟", blue: "蓝色的", board: "板；黑板", bottle: "瓶子",
  brother: "兄弟", brown: "棕色的", bye: "再见", cake: "蛋糕", cannot: "不能", cap: "帽子", car: "汽车", cat: "猫",
  catch: "接住；抓住", chicken: "鸡肉；小鸡", child: "孩子", circle: "圆形", close: "关闭", cloud: "云", coat: "外套", cold: "冷的",
  color: "颜色", cookie: "饼干", cow: "奶牛", crayon: "蜡笔", cup: "杯子", dance: "跳舞", dirty: "脏的", doll: "玩具娃娃",
  draw: "画画", dress: "连衣裙", duck: "鸭子", ear: "耳朵", ears: "耳朵", egg: "鸡蛋", eight: "八", eighteen: "十八",
  elephant: "大象", eleven: "十一", evening: "晚上", eye: "眼睛", eyes: "眼睛", face: "脸", father: "父亲", feet: "脚",
  fifteen: "十五", fish: "鱼", five: "五", foot: "脚", four: "四", fourteen: "十四", frog: "青蛙", from: "从；来自",
  funny: "有趣的", give: "给", grandpa: "爷爷；外公", grape: "葡萄", gray: "灰色的", green: "绿色的", grey: "灰色的", hair: "头发",
  hand: "手", hands: "手", head: "头", hear: "听见", hi: "你好", him: "他", his: "他的", home: "家",
  homework: "作业", horse: "马", hospital: "医院", hot: "热的", how: "怎样", hungry: "饿的", kitchen: "厨房", kite: "风筝",
  last: "最后的；上一个", leg: "腿", legs: "腿", lesson: "课", letter: "字母；信", library: "图书馆", lion: "狮子", long: "长的",
  make: "制作；使", man: "男人", milk: "牛奶", monkey: "猴子", mother: "母亲", mouth: "嘴", mum: "妈妈", night: "夜晚",
  nine: "九", nineteen: "十九", noodles: "面条", nose: "鼻子", notebook: "笔记本", number: "数字", old: "旧的；老的", orange: "橙子；橙色",
  paper: "纸", park: "公园", pear: "梨", pen: "钢笔", picture: "图片", pig: "猪", pupil: "小学生", rabbit: "兔子",
  rain: "雨；下雨", red: "红色的", rice: "米饭", room: "房间", seven: "七", seventeen: "十七", sheep: "羊", shirt: "衬衫",
  shoe: "鞋", shoes: "鞋子", shop: "商店", short: "短的；矮的", sister: "姐妹", sit: "坐", six: "六", sixteen: "十六",
  skirt: "裙子", sleep: "睡觉", slow: "慢的", snow: "雪", sock: "袜子", socks: "袜子", sorry: "对不起", square: "正方形",
  stand: "站", star: "星星", student: "学生", sun: "太阳", take: "拿；带走", tall: "高的", ten: "十", thanks: "谢谢",
  their: "他们的", these: "这些", think: "想；认为", thirsty: "渴的", thirteen: "十三", those: "那些", three: "三", tiger: "老虎",
  tired: "累的", toy: "玩具", toys: "玩具", train: "火车", triangle: "三角形", twelve: "十二", twenty: "二十", two: "二",
  wake: "醒来", walk: "走路", wash: "洗", water: "水", watermelon: "西瓜", what: "什么", when: "什么时候", who: "谁", why: "为什么",
  will: "将要", wind: "风", window: "窗户", woman: "女人", word: "单词", write: "写", yellow: "黄色的", zero: "零"
};

const PINYIN_MAP = {
  一: "yī", 二: "èr", 三: "sān", 四: "sì", 五: "wǔ", 六: "liù", 七: "qī", 八: "bā", 九: "jiǔ", 十: "shí",
  天: "tiān", 地: "dì", 人: "rén", 你: "nǐ", 我: "wǒ", 他: "tā", 上: "shàng", 下: "xià",
  口: "kǒu", 耳: "ěr", 目: "mù", 手: "shǒu", 足: "zú", 站: "zhàn", 坐: "zuò",
  日: "rì", 月: "yuè", 水: "shuǐ", 火: "huǒ", 山: "shān", 石: "shí", 田: "tián", 禾: "hé",
  对: "duì", 云: "yún", 雨: "yǔ", 风: "fēng", 花: "huā", 鸟: "niǎo", 虫: "chóng",
  爸: "bà", 妈: "mā", 马: "mǎ", 土: "tǔ", 不: "bù", 画: "huà", 打: "dǎ", 棋: "qí", 鸡: "jī",
  字: "zì", 词: "cí", 语: "yǔ", 句: "jù", 子: "zi", 桌: "zhuō", 纸: "zhǐ", 文: "wén",
  数: "shù", 学: "xué", 音: "yīn", 乐: "yuè", 妹: "mèi", 奶: "nǎi", 白: "bái", 皮: "pí",
  小: "xiǎo", 桥: "qiáo", 台: "tái", 雪: "xuě", 儿: "ér", 草: "cǎo", 家: "jiā", 是: "shì",
  车: "chē", 羊: "yáng", 走: "zǒu", 也: "yě", 早: "zǎo", 书: "shū", 刀: "dāo", 尺: "chǐ",
  本: "běn", 木: "mù", 林: "lín", 力: "lì", 心: "xīn", 中: "zhōng", 立: "lì", 正: "zhèng",
  大: "dà", 多: "duō", 少: "shǎo", 牛: "niú", 果: "guǒ", 加: "jiā", 减: "jiǎn", 等: "děng", 于: "yú", 共: "gòng", 还: "hái", 剩: "shèng", 左: "zuǒ", 右: "yòu", 前: "qián", 里: "lǐ", 外: "wài", 长: "cháng", 短: "duǎn", 高: "gāo", 矮: "ǎi", 轻: "qīng", 重: "zhòng", 比: "bǐ", 几: "jǐ", 图: "tú", 形: "xíng", 圆: "yuán", 方: "fāng", 角: "jiǎo", 元: "yuán", 分: "fēn", 合: "hé", 组: "zǔ", 成: "chéng", 算: "suàn", 式: "shì", 题: "tí", 案: "àn", 写: "xiě", 读: "dú", 个: "gè", 只: "zhī", 支: "zhī", 朵: "duǒ", 条: "tiáo", 该: "gāi", 刻: "kè", 放: "fàng",
  收: "shōu", 追: "zhuī", 骄: "jiāo", 傲: "ào", 坚: "jiān", 持: "chí", 终: "zhōng", 点: "diǎn", 兔: "tù", 龟: "guī", 赛: "sài", 跑: "pǎo", 铃: "líng", 响: "xiǎng", 回: "huí", 答: "dá", 后: "hòu", 来: "lái", 第: "dì", 乌: "wū", 课: "kè", 赢: "yíng", 坡: "pō", 弃: "qì", 签: "qiān",
  互: "hù", 相: "xiāng", 及: "jí", 时: "shí", 蚂: "mǎ", 蚁: "yǐ", 鸽: "gē"
};

const RADICAL_MAP = {
  一: "一", 二: "二", 三: "一", 四: "囗", 五: "二", 六: "八", 七: "一", 八: "八", 九: "丿", 十: "十",
  天: "大", 地: "土", 人: "人", 你: "亻", 我: "戈", 他: "亻", 上: "一", 下: "一",
  口: "口", 耳: "耳", 目: "目", 手: "手", 足: "足", 日: "日", 月: "月", 水: "水", 火: "火",
  山: "山", 石: "石", 田: "田", 禾: "禾", 对: "寸", 云: "二", 雨: "雨", 风: "风",
  花: "艹", 鸟: "鸟", 虫: "虫", 字: "宀", 词: "讠", 语: "讠", 句: "口", 子: "子",
  该: "讠", 刻: "刂", 放: "攵", 收: "攵", 骄: "马", 傲: "亻", 坚: "土", 持: "扌",
  终: "纟", 点: "灬"
};

const STROKE_MAP = {
  一: 1, 二: 2, 三: 3, 四: 5, 五: 4, 六: 4, 七: 2, 八: 2, 九: 2, 十: 2,
  天: 4, 地: 6, 人: 2, 你: 7, 我: 7, 他: 5, 上: 3, 下: 3, 口: 3, 耳: 6,
  目: 5, 手: 4, 足: 7, 日: 4, 月: 4, 水: 4, 火: 4, 山: 3, 石: 5, 田: 5,
  禾: 5, 对: 5, 云: 4, 雨: 8, 风: 4, 花: 7, 鸟: 5, 虫: 6, 字: 6, 词: 7,
  语: 9, 句: 5, 子: 3, 该: 8, 刻: 8, 放: 8, 收: 6, 骄: 9, 傲: 12,
  坚: 7, 持: 9, 终: 8, 点: 9
};

const STRUCTURE_MAP = {
  你: "左右", 他: "左右", 地: "左右", 对: "左右", 词: "左右", 语: "左右", 该: "左右",
  刻: "左右", 放: "左右", 收: "左右", 骄: "左右", 傲: "左右", 持: "左右", 终: "左右",
  字: "上下", 花: "上下", 坚: "上下", 点: "上下", 国: "全包围", 四: "全包围"
};

const COMMON_CHAR_INFO = {
  爸: ["父亲，爸爸", ["爸爸", "爸妈", "老爸"], "爸爸陪我读书"],
  妈: ["母亲，妈妈", ["妈妈", "爸妈", "姑妈"], "妈妈给我讲故事"],
  马: ["一种善于奔跑的动物", ["小马", "马车", "木马"], "木马在转来转去"],
  土: ["土地，泥土", ["土地", "泥土", "土山"], "小草长在土里"],
  不: ["表示否定", ["不是", "不好", "不用"], "我不怕困难"],
  画: ["用笔画出图形，也指图画", ["画画", "图画", "画家"], "我喜欢画画"],
  打: ["用手或工具击，也表示做某些动作", ["打开", "打球", "打字"], "请打开书本"],
  棋: ["棋类游戏用的子或棋盘", ["下棋", "棋子", "围棋"], "爷爷教我下棋"],
  鸡: ["一种家禽", ["小鸡", "公鸡", "母鸡"], "公鸡早上叫了"],
  字: ["记录语言的符号", ["汉字", "写字", "生字"], "我会写这个字"],
  词: ["由字组成、有意义的语言单位", ["词语", "组词", "生词"], "请读这个词语"],
  语: ["话，语言", ["语文", "语言", "词语"], "语文课上读故事"],
  句: ["一句话", ["句子", "短句", "造句"], "请读这个句子"],
  子: ["常作名词后缀，也指孩子", ["儿子", "句子", "日子"], "这个句子很短"],
  桌: ["放东西或写字用的家具", ["桌子", "书桌", "课桌"], "书放在课桌上"],
  纸: ["写字、画画用的薄片", ["白纸", "纸张", "彩纸"], "我在纸上写字"],
  文: ["文字，也指语文、文章", ["语文", "课文", "文字"], "今天读一篇课文"],
  数: ["数目，也表示计算", ["数学", "数字", "数数"], "数学课上学数字"],
  学: ["学习，求知识", ["学习", "学校", "数学"], "我喜欢学习"],
  音: ["声音", ["音乐", "声音", "拼音"], "拼音能帮助认字"],
  乐: ["快乐，也指音乐", ["音乐", "快乐", "乐曲"], "音乐课很有趣"],
  妹: ["妹妹，年纪较小的女孩", ["妹妹", "姐妹", "表妹"], "妹妹在唱歌"],
  奶: ["奶奶，也指乳汁", ["奶奶", "牛奶", "奶声"], "奶奶讲故事"],
  白: ["像雪一样的颜色", ["白云", "白纸", "白天"], "天上有白云"],
  皮: ["物体外面的一层", ["皮球", "果皮", "皮肤"], "苹果皮是红色的"],
  桥: ["架在水上或空中供人通行的建筑", ["小桥", "桥上", "大桥"], "小桥下面有流水"],
  台: ["高而平的地方或量词", ["讲台", "台上", "一台"], "老师站在讲台前"],
  雪: ["天空中落下的白色冰晶", ["下雪", "雪花", "白雪"], "雪花落下来"],
  儿: ["孩子，也常作词尾", ["儿子", "女儿", "花儿"], "花儿开了"],
  草: ["矮小的绿色植物", ["小草", "草地", "青草"], "小草绿绿的"],
  家: ["居住的地方，也指家庭", ["回家", "家人", "大家"], "放学后回家"],
  是: ["表示判断或肯定", ["是的", "不是", "可是"], "这是我的书"],
  车: ["有轮子的交通工具", ["汽车", "火车", "车子"], "火车开来了"],
  羊: ["一种吃草的动物", ["小羊", "山羊", "羊毛"], "小羊在草地上"],
  走: ["用脚移动", ["走路", "走开", "行走"], "我自己走路上学"],
  也: ["表示同样", ["也是", "也许", "也好"], "我也会读这个字"],
  早: ["时间在前，早晨", ["早上", "早安", "早饭"], "早上我去上学"],
  书: ["装订成册的读物", ["书本", "读书", "书包"], "我喜欢读书"],
  刀: ["切东西的工具", ["小刀", "刀子", "剪刀"], "小刀要小心使用"],
  尺: ["量长度的工具", ["尺子", "直尺", "米尺"], "用尺子画线"],
  本: ["书本，也表示根本", ["书本", "本子", "一本"], "我有一个本子"],
  林: ["许多树木聚在一起", ["树林", "森林", "林子"], "树林里有小鸟"],
  力: ["力量", ["力气", "用力", "努力"], "我会努力练习"],
  心: ["心脏，也指思想感情", ["开心", "小心", "心里"], "我心里很高兴"],
  中: ["中间，里面", ["中间", "中国", "心中"], "苹果在桌子中间"],
  立: ["站着，也表示建立", ["立正", "站立", "立刻"], "上课前要立正"],
  正: ["不偏，也表示正确", ["正确", "立正", "正好"], "这个答案正确"],
  牛: ["一种家畜", ["小牛", "牛奶", "黄牛"], "小牛在吃草"],
  果: ["果实", ["水果", "苹果", "果子"], "我爱吃水果"],
  加: ["增加，合在一起", ["加法", "加上", "增加"], "三加二等于五"],
  减: ["去掉一部分，数量变少", ["减法", "减少", "减去"], "五减二等于三"],
  等: ["相同，也表示等待", ["等于", "相等", "等待"], "两边数量相等"],
  于: ["在，也用于等于一词", ["等于", "于是", "关于"], "三加二等于五"],
  共: ["合在一起的总数", ["一共", "共同", "共有"], "一共有五朵花"],
  还: ["仍然，也表示另外", ["还有", "还剩", "还是"], "盒子里还有两个苹果"],
  剩: ["留下没有用完的部分", ["还剩", "剩下", "剩余"], "吃掉两个，还剩三个"],
  左: ["面向前方时靠左的一边", ["左边", "左右", "左手"], "左边有一本书"],
  右: ["面向前方时靠右的一边", ["右边", "左右", "右手"], "右边有一支笔"],
  前: ["位置在前面或时间较早", ["前面", "以前", "前后"], "小明站在前面"],
  里: ["里面，内部", ["里面", "这里", "手里"], "盒子里有三颗糖"],
  外: ["外面，表面之外", ["外面", "门外", "里外"], "门外有脚步声"],
  长: ["长度大，也表示时间久", ["长短", "长方形", "很长"], "这根绳子很长"],
  短: ["长度小，和长相对", ["长短", "短句", "短一点"], "这句话比较短"],
  高: ["从下到上的距离大", ["高矮", "高山", "很高"], "这棵树很高"],
  矮: ["高度小，和高相对", ["高矮", "矮小", "不矮"], "这张桌子比较矮"],
  轻: ["重量小，和重相对", ["轻重", "轻轻", "很轻"], "这个书包很轻"],
  重: ["重量大，也表示重要", ["轻重", "重量", "很重"], "这块石头很重"],
  比: ["比较两个事物", ["比较", "比一比", "对比"], "比一比谁多"],
  几: ["询问数量", ["几个", "第几", "几只"], "篮子里有几个苹果"],
  图: ["画出的形象", ["图形", "图片", "看图"], "请看图回答问题"],
  形: ["样子，形状", ["图形", "形状", "圆形"], "这个图形是圆形"],
  圆: ["像圆圈一样的形状", ["圆形", "圆圈", "圆月"], "盘子是圆形的"],
  方: ["四边齐整的形状，也表示方向", ["方形", "方向", "正方形"], "正方形有四条边"],
  角: ["两条边相交的地方，也指钱的单位", ["角落", "三角形", "元角分"], "三角形有三个角"],
  元: ["人民币单位", ["元角分", "一元", "几元"], "一支铅笔两元"],
  分: ["分开，也表示钱或时间单位", ["分开", "几分", "元角分"], "把苹果分给大家"],
  合: ["合在一起", ["合成", "合计", "合上"], "二和三合成五"],
  组: ["组合在一起", ["组成", "小组", "组词"], "这些数字组成算式"],
  成: ["完成，也表示变成", ["组成", "完成", "成功"], "二和三组成五"],
  算: ["计算", ["算式", "计算", "口算"], "请写出算式"],
  式: ["一定的形式", ["算式", "样式", "式子"], "这个算式很简单"],
  题: ["需要回答或解决的问题", ["题目", "答题", "数学题"], "这道题会做吗"],
  案: ["答案或方案", ["答案", "图案", "案子"], "请说出答案"],
  写: ["用笔记录字或数", ["写字", "书写", "写出"], "请写出答案"],
  读: ["看着文字念出来", ["读书", "认读", "朗读"], "请读出这个字"],
  个: ["常用量词", ["一个", "几个", "每个"], "桌上有一个苹果"],
  只: ["常用量词，也表示单独", ["一只", "几只", "只有"], "树上有三只鸟"],
  支: ["常用于笔等细长物的量词", ["一支", "几支", "支点"], "我有一支铅笔"],
  朵: ["花等物的量词", ["一朵", "花朵", "几朵"], "花园里有五朵花"],
  条: ["长条形事物的量词", ["一条", "几条", "面条"], "河里有一条鱼"]
};

const CHINESE_LEXICAL_INFO = {
  日: { text: "日", type: "character", pinyin: "rì", meaning: "天上的太阳，也指一天的时间。", words: [
    { word: "日出", pinyin: "rì chū", meaning: "早晨太阳从东方升起。" },
    { word: "日子", pinyin: "rì zi", meaning: "一天一天的生活。" },
    { word: "生日", pinyin: "shēng rì", meaning: "一个人出生的那一天。" }
  ], sentence: "太阳每天从东方升起。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  月: { text: "月", type: "character", pinyin: "yuè", meaning: "夜晚天上弯弯或圆圆的月亮，也指一个月的时间。", words: [
    { word: "月亮", pinyin: "yuè liang", meaning: "夜晚天上发光的圆球。" },
    { word: "月饼", pinyin: "yuè bǐng", meaning: "中秋节吃的圆饼。" },
    { word: "一月", pinyin: "yī yuè", meaning: "一年的第一个月。" }
  ], sentence: "中秋的月亮又圆又亮。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  水: { text: "水", type: "character", pinyin: "shuǐ", meaning: "没有颜色、没有味道的液体，可以喝，可以洗东西。", words: [
    { word: "水果", pinyin: "shuǐ guǒ", meaning: "可以吃的果子，里面有很多水分。" },
    { word: "喝水", pinyin: "hē shuǐ", meaning: "把水喝进肚子里。" },
    { word: "开水", pinyin: "kāi shuǐ", meaning: "烧开过的水，可以喝。" }
  ], sentence: "我每天要喝很多水。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  火: { text: "火", type: "character", pinyin: "huǒ", meaning: "东西燃烧时发出的光和热，很烫。", words: [
    { word: "火车", pinyin: "huǒ chē", meaning: "在铁轨上跑的长长的车。" },
    { word: "大火", pinyin: "dà huǒ", meaning: "很大的火，很危险。" },
    { word: "点火", pinyin: "diǎn huǒ", meaning: "让火开始烧起来。" }
  ], sentence: "不要玩火，很危险。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  山: { text: "山", type: "character", pinyin: "shān", meaning: "地面上高高凸起的地方，比周围高很多。", words: [
    { word: "上山", pinyin: "shàng shān", meaning: "往山的高处走。" },
    { word: "大山", pinyin: "dà shān", meaning: "很高很大的山。" },
    { word: "山水", pinyin: "shān shuǐ", meaning: "山和水，也指风景。" }
  ], sentence: "远处有一座高高的山。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  田: { text: "田", type: "character", pinyin: "tián", meaning: "种庄稼的土地，一块一块的。", words: [
    { word: "水田", pinyin: "shuǐ tián", meaning: "里面有水的田，可以种稻子。" },
    { word: "田地", pinyin: "tián dì", meaning: "用来种东西的土地。" },
    { word: "田野", pinyin: "tián yě", meaning: "大片的田地和野地。" }
  ], sentence: "农民在田里种稻子。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  人: { text: "人", type: "character", pinyin: "rén", meaning: "我们这样的，会说话、会走路、会思考的生命。", words: [
    { word: "大人", pinyin: "dà rén", meaning: "已经长大的人，像爸爸妈妈。" },
    { word: "人们", pinyin: "rén men", meaning: "很多很多人。" },
    { word: "好人", pinyin: "hǎo rén", meaning: "心地善良的人。" }
  ], sentence: "公园里有很多人。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  口: { text: "口", type: "character", pinyin: "kǒu", meaning: "嘴巴，吃东西和说话的地方；也指一个洞或出入的地方。", words: [
    { word: "口水", pinyin: "kǒu shuǐ", meaning: "嘴巴里流出来的水。" },
    { word: "开口", pinyin: "kāi kǒu", meaning: "张开嘴巴说话。" },
    { word: "门口", pinyin: "mén kǒu", meaning: "门的前面。" }
  ], sentence: "请张开你的口。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  木: { text: "木", type: "character", pinyin: "mù", meaning: "树木，可以做成家具、纸等东西的材料。", words: [
    { word: "木头", pinyin: "mù tou", meaning: "树砍下来后变成的材料。" },
    { word: "树木", pinyin: "shù mù", meaning: "很多树，统称树木。" },
    { word: "木马", pinyin: "mù mǎ", meaning: "用木头做的玩具马。" }
  ], sentence: "这张桌子是木头做的。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  禾: { text: "禾", type: "character", pinyin: "hé", meaning: "谷类植物的苗，比如稻子、麦子小时候的样子。", words: [
    { word: "禾苗", pinyin: "hé miáo", meaning: "刚刚长出来的谷类小苗。" },
    { word: "锄禾", pinyin: "chú hé", meaning: "给禾苗松土除草。" },
    { word: "禾场", pinyin: "hé cháng", meaning: "打谷子、晒谷子的平地。" }
  ], sentence: "田里的禾苗绿绿的。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  上: { text: "上", type: "character", pinyin: "shàng", meaning: "位置在高处，或者从低处到高处去。", words: [
    { word: "上学", pinyin: "shàng xué", meaning: "去学校学习。" },
    { word: "上面", pinyin: "shàng miàn", meaning: "在高的地方。" },
    { word: "上车", pinyin: "shàng chē", meaning: "走进车里。" }
  ], sentence: "我每天早上去上学。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  下: { text: "下", type: "character", pinyin: "xià", meaning: "位置在低处，或者从高处到低处去。", words: [
    { word: "下雨", pinyin: "xià yǔ", meaning: "雨从天上落下来。" },
    { word: "下面", pinyin: "xià miàn", meaning: "在低的地方。" },
    { word: "下车", pinyin: "xià chē", meaning: "从车里走出来。" }
  ], sentence: "天黑了，要下雨了。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  一: { text: "一", type: "character", pinyin: "yī", meaning: "数字1，表示最小的整数。", words: [
    { word: "一个", pinyin: "yī gè", meaning: "数量是1的人或东西。" },
    { word: "一天", pinyin: "yī tiān", meaning: "从早到晚的一整天。" },
    { word: "一起", pinyin: "yī qǐ", meaning: "大家一块儿做同一件事。" }
  ], sentence: "我有一个苹果。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  二: { text: "二", type: "character", pinyin: "èr", meaning: "数字2，表示比1多1。", words: [
    { word: "二月", pinyin: "èr yuè", meaning: "一年里的第二个月。" },
    { word: "二手", pinyin: "èr shǒu", meaning: "别人用过的，不是全新的。" },
    { word: "二胡", pinyin: "èr hú", meaning: "一种有两根弦的中国乐器。" }
  ], sentence: "我有两只铅笔。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  三: { text: "三", type: "character", pinyin: "sān", meaning: "数字3，表示比2多1。", words: [
    { word: "三个", pinyin: "sān gè", meaning: "数量是3的人或东西。" },
    { word: "三月", pinyin: "sān yuè", meaning: "一年里的第三个月。" },
    { word: "三角", pinyin: "sān jiǎo", meaning: "有三个角的形状。" }
  ], sentence: "桌上有三本书。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  四: { text: "四", type: "character", pinyin: "sì", meaning: "数字4，表示比3多1。", words: [
    { word: "四个", pinyin: "sì gè", meaning: "数量是4的人或东西。" },
    { word: "四月", pinyin: "sì yuè", meaning: "一年里的第四个月。" },
    { word: "四方", pinyin: "sì fāng", meaning: "东、南、西、北四个方向。" }
  ], sentence: "我有四支彩笔。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  五: { text: "五", type: "character", pinyin: "wǔ", meaning: "数字5，表示比4多1。", words: [
    { word: "五个", pinyin: "wǔ gè", meaning: "数量是5的人或东西。" },
    { word: "五月", pinyin: "wǔ yuè", meaning: "一年里的第五个月。" },
    { word: "五星", pinyin: "wǔ xīng", meaning: "五颗星星，常指国旗上的星。" }
  ], sentence: "手有五根手指。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  天: { text: "天", type: "character", pinyin: "tiān", meaning: "天空；也指一昼夜的时间。", words: [
    { word: "天空", pinyin: "tiān kōng", meaning: "头顶上方高高的地方，有云和太阳。" },
    { word: "今天", pinyin: "jīn tiān", meaning: "说话时的这一天。" },
    { word: "天气", pinyin: "tiān qì", meaning: "冷、热、晴、雨等自然现象。" }
  ], sentence: "今天天气真好。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  地: { text: "地", type: "character", pinyin: "dì", meaning: "大地，我们脚下踩的地方。", words: [
    { word: "大地", pinyin: "dà dì", meaning: "广阔的地面。" },
    { word: "地方", pinyin: "dì fāng", meaning: "某个位置或区域。" },
    { word: "草地", pinyin: "cǎo dì", meaning: "长满草的地面。" }
  ], sentence: "小花开在草地上。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  你: { text: "你", type: "character", pinyin: "nǐ", meaning: "称对方，指说话时对面的人。", words: [
    { word: "你们", pinyin: "nǐ men", meaning: "指两个或两个以上的人。" },
    { word: "你好", pinyin: "nǐ hǎo", meaning: "见面时打招呼的话。" },
    { word: "你的", pinyin: "nǐ de", meaning: "属于你的东西。" }
  ], sentence: "你好，我叫小明。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  我: { text: "我", type: "character", pinyin: "wǒ", meaning: "称自己，指说话的人。", words: [
    { word: "我们", pinyin: "wǒ men", meaning: "指包括自己在内的几个人。" },
    { word: "我的", pinyin: "wǒ de", meaning: "属于我的东西。" },
    { word: "自我", pinyin: "zì wǒ", meaning: "自己本人。" }
  ], sentence: "我爱我的家。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  他: { text: "他", type: "character", pinyin: "tā", meaning: "称男性或未知性别的人，指说话双方以外的人。", words: [
    { word: "他们", pinyin: "tā men", meaning: "指两个或两个以上的人。" },
    { word: "他的", pinyin: "tā de", meaning: "属于他的东西。" },
    { word: "他人", pinyin: "tā rén", meaning: "别的人。" }
  ], sentence: "他是我的同学。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  该: { text: "该", type: "character", pinyin: "gāi", meaning: "应当，表示应该这样做。", words: [
    { word: "应该", pinyin: "yīng gāi", meaning: "表示情理上必须这样。" },
    { word: "该当", pinyin: "gāi dāng", meaning: "应当，应该。" },
    { word: "活该", pinyin: "huó gāi", meaning: "表示不值得同情，自作自受。" }
  ], sentence: "我们该回家了。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  刻: { text: "刻", type: "character", pinyin: "kè", meaning: "用刀等工具在硬东西上划出痕迹；也指时间单位，15分钟为一刻。", words: [
    { word: "立刻", pinyin: "lì kè", meaning: "马上，很快地。" },
    { word: "时刻", pinyin: "shí kè", meaning: "时间里的某一点。" },
    { word: "刻字", pinyin: "kè zì", meaning: "用刀在石头或木头上划出字。" }
  ], sentence: "请立刻过来。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  放: { text: "放", type: "character", pinyin: "fàng", meaning: "把东西安放在某处，或让它离开手。", words: [
    { word: "放下", pinyin: "fàng xià", meaning: "把拿着的东西放到下面或别处。" },
    { word: "放心", pinyin: "fàng xīn", meaning: "心里不担心。" },
    { word: "放学", pinyin: "fàng xué", meaning: "一天的课结束后离开学校。" }
  ], sentence: "请把书放桌上。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  收: { text: "收", type: "character", pinyin: "shōu", meaning: "把东西聚拢或拿回来。", words: [
    { word: "收好", pinyin: "shōu hǎo", meaning: "把东西整理好放起来。" },
    { word: "收下", pinyin: "shōu xià", meaning: "接受别人给的东西。" },
    { word: "收工", pinyin: "shōu gōng", meaning: "结束工作。" }
  ], sentence: "妈妈把衣服收进柜子。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  骄: { text: "骄", type: "character", pinyin: "jiāo", meaning: "觉得自己很了不起，看不起别人。", words: [
    { word: "骄傲", pinyin: "jiāo ào", meaning: "觉得自己很厉害，看不起别人。" },
    { word: "骄阳", pinyin: "jiāo yáng", meaning: "夏天很热很晒的太阳。" },
    { word: "骄兵", pinyin: "jiāo bīng", meaning: "因为骄傲而打败仗的士兵。" }
  ], sentence: "他考了满分，有点骄傲。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  傲: { text: "傲", type: "character", pinyin: "ào", meaning: "觉得自己很了不起，不把别人放在眼里。", words: [
    { word: "骄傲", pinyin: "jiāo ào", meaning: "觉得自己很厉害，看不起别人。" },
    { word: "傲慢", pinyin: "ào màn", meaning: "对别人态度很冷淡，看不起人。" },
    { word: "傲气", pinyin: "ào qì", meaning: "觉得自己很了不起的样子。" }
  ], sentence: "他太傲慢了，没人喜欢他。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  坚: { text: "坚", type: "character", pinyin: "jiān", meaning: "很硬，不容易坏；也指不动摇。", words: [
    { word: "坚持", pinyin: "jiān chí", meaning: "一直做下去，不放弃。" },
    { word: "坚硬", pinyin: "jiān yìng", meaning: "很硬，不容易碎。" },
    { word: "坚固", pinyin: "jiān gù", meaning: "结实，不容易坏。" }
  ], sentence: "这块石头很坚硬。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  持: { text: "持", type: "character", pinyin: "chí", meaning: "拿着；保持下去。", words: [
    { word: "坚持", pinyin: "jiān chí", meaning: "一直做下去，不放弃。" },
    { word: "保持", pinyin: "bǎo chí", meaning: "让原来的样子不改变。" },
    { word: "手持", pinyin: "shǒu chí", meaning: "用手拿着。" }
  ], sentence: "他坚持每天读书。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  终: { text: "终", type: "character", pinyin: "zhōng", meaning: "最后，结束。", words: [
    { word: "终于", pinyin: "zhōng yú", meaning: "等了很久之后，最后实现了。" },
    { word: "终点", pinyin: "zhōng diǎn", meaning: "结束的地方。" },
    { word: "始终", pinyin: "shǐ zhōng", meaning: "从开始到最后。" }
  ], sentence: "我们终于到终点了。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  点: { text: "点", type: "character", pinyin: "diǎn", meaning: "小的痕迹或位置；时间单位；用笔加上小点。", words: [
    { word: "雨点", pinyin: "yǔ diǎn", meaning: "一滴一滴的雨。" },
    { word: "点心", pinyin: "diǎn xīn", meaning: "糕饼之类的小吃。" },
    { word: "点头", pinyin: "diǎn tóu", meaning: "头向下动一下，表示同意。" }
  ], sentence: "小雨点落在地上。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  兔: { text: "兔", type: "character", pinyin: "tù", meaning: "一种小动物，耳朵长，尾巴短，跑得快。", words: [
    { word: "兔子", pinyin: "tù zi", meaning: "一种长耳朵、短尾巴的小动物。" },
    { word: "白兔", pinyin: "bái tù", meaning: "白色的兔子。" },
    { word: "小兔", pinyin: "xiǎo tù", meaning: "幼小的兔子。" }
  ], sentence: "小白兔爱吃萝卜。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  龟: { text: "龟", type: "character", pinyin: "guī", meaning: "一种爬行动物，背上有硬壳，走得慢。", words: [
    { word: "乌龟", pinyin: "wū guī", meaning: "一种背上有硬壳、爬得慢的动物。" },
    { word: "海龟", pinyin: "hǎi guī", meaning: "生活在海里的龟。" },
    { word: "龟壳", pinyin: "guī ké", meaning: "乌龟背上的硬壳。" }
  ], sentence: "乌龟慢慢地爬着。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  赛: { text: "赛", type: "character", pinyin: "sài", meaning: "比一比谁更好、更快。", words: [
    { word: "比赛", pinyin: "bǐ sài", meaning: "比一比谁做得好。" },
    { word: "赛跑", pinyin: "sài pǎo", meaning: "比谁跑得快。" },
    { word: "赛车", pinyin: "sài chē", meaning: "比谁开车或骑车快。" }
  ], sentence: "我们参加跑步比赛。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  跑: { text: "跑", type: "character", pinyin: "pǎo", meaning: "用脚快速向前移动。", words: [
    { word: "跑步", pinyin: "pǎo bù", meaning: "用脚快速向前移动的运动。" },
    { word: "跑车", pinyin: "pǎo chē", meaning: "跑得很快的汽车。" },
    { word: "跑开", pinyin: "pǎo kāi", meaning: "快速离开。" }
  ], sentence: "小明在操场上跑步。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  铃: { text: "铃", type: "character", pinyin: "líng", meaning: "用金属做成的小钟，摇动会发出声音。", words: [
    { word: "铃声", pinyin: "líng shēng", meaning: "铃发出的声音。" },
    { word: "门铃", pinyin: "mén líng", meaning: "装在门上的铃，按一下会响。" },
    { word: "铃铛", pinyin: "líng dang", meaning: "一种摇晃会响的小玩具。" }
  ], sentence: "下课铃声一响，我们就出去玩。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  响: { text: "响", type: "character", pinyin: "xiǎng", meaning: "发出声音。", words: [
    { word: "响声", pinyin: "xiǎng shēng", meaning: "听到的声音。" },
    { word: "响亮", pinyin: "xiǎng liàng", meaning: "声音很大，很清楚。" },
    { word: "响动", pinyin: "xiǎng dòng", meaning: "东西动时发出的声音。" }
  ], sentence: "外面有鞭炮的响声。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  回: { text: "回", type: "character", pinyin: "huí", meaning: "从别处到原来的地方。", words: [
    { word: "回家", pinyin: "huí jiā", meaning: "回到自己的家。" },
    { word: "回来", pinyin: "huí lái", meaning: "从别处到说话人所在的地方。" },
    { word: "回去", pinyin: "huí qù", meaning: "从所在的地方到别处。" }
  ], sentence: "放学后，我马上回家。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  答: { text: "答", type: "character", pinyin: "dá", meaning: "回答别人问的话。", words: [
    { word: "回答", pinyin: "huí dá", meaning: "对问题说出自己的话。" },
    { word: "答案", pinyin: "dá àn", meaning: "问题的正确结果。" },
    { word: "答应", pinyin: "dā yìng", meaning: "同意别人的要求。" }
  ], sentence: "老师提问，我举手回答。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  后: { text: "后", type: "character", pinyin: "hòu", meaning: "在背面或未来的时间。", words: [
    { word: "后面", pinyin: "hòu miàn", meaning: "位置在背面的地方。" },
    { word: "后来", pinyin: "hòu lái", meaning: "指过去某一时间之后的时间。" },
    { word: "以后", pinyin: "yǐ hòu", meaning: "现在或所说时间之后的时间。" }
  ], sentence: "小狗跟在我后面跑。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  来: { text: "来", type: "character", pinyin: "lái", meaning: "从别处到说话人这里。", words: [
    { word: "来到", pinyin: "lái dào", meaning: "到达某个地方。" },
    { word: "出来", pinyin: "chū lái", meaning: "从里面到外面。" },
    { word: "起来", pinyin: "qǐ lái", meaning: "从躺着或坐着到站立。" }
  ], sentence: "妈妈下班回来了。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  第: { text: "第", type: "character", pinyin: "dì", meaning: "表示次序，用在数字前。", words: [
    { word: "第一", pinyin: "dì yī", meaning: "排在最前面的。" },
    { word: "第二", pinyin: "dì èr", meaning: "排在第一后面的。" },
    { word: "第三", pinyin: "dì sān", meaning: "排在第二后面的。" }
  ], sentence: "我考了全班第一名。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  乌: { text: "乌", type: "character", pinyin: "wū", meaning: "黑色，或者一种黑色的鸟。", words: [
    { word: "乌鸦", pinyin: "wū yā", meaning: "一种全身黑色的鸟，叫声不好听。" },
    { word: "乌云", pinyin: "wū yún", meaning: "黑色的云，快要下雨了。" },
    { word: "乌黑", pinyin: "wū hēi", meaning: "很黑很黑的颜色。" }
  ], sentence: "天上飘来一朵乌云。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  课: { text: "课", type: "character", pinyin: "kè", meaning: "学校里分科目教学的时间。", words: [
    { word: "上课", pinyin: "shàng kè", meaning: "老师教学生知识。" },
    { word: "下课", pinyin: "xià kè", meaning: "一节课结束。" },
    { word: "课本", pinyin: "kè běn", meaning: "上课用的书。" }
  ], sentence: "上课要认真听讲。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  耳: { text: "耳", type: "character", pinyin: "ěr", meaning: "人和动物用来听声音的器官。", words: [
    { word: "耳朵", pinyin: "ěr duo", meaning: "头两边听声音的器官。" },
    { word: "木耳", pinyin: "mù ěr", meaning: "一种可以吃的黑色菌类。" },
    { word: "耳环", pinyin: "ěr huán", meaning: "戴在耳朵上的装饰品。" }
  ], sentence: "小兔子有长长的耳朵。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  目: { text: "目", type: "character", pinyin: "mù", meaning: "眼睛，或者看的意思。", words: [
    { word: "目光", pinyin: "mù guāng", meaning: "眼睛看东西时的样子。" },
    { word: "目前", pinyin: "mù qián", meaning: "现在，眼前的时候。" },
    { word: "节目", pinyin: "jié mù", meaning: "电视或表演里的一段内容。" }
  ], sentence: "他的目光很温柔。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  手: { text: "手", type: "character", pinyin: "shǒu", meaning: "人身体最前端能拿东西的部分。", words: [
    { word: "小手", pinyin: "xiǎo shǒu", meaning: "小朋友的手。" },
    { word: "洗手", pinyin: "xǐ shǒu", meaning: "用水把手洗干净。" },
    { word: "手心", pinyin: "shǒu xīn", meaning: "手掌的中心部分。" }
  ], sentence: "饭前便后要洗手。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  足: { text: "足", type: "character", pinyin: "zú", meaning: "脚，人或动物用来走路的身体部分。", words: [
    { word: "足球", pinyin: "zú qiú", meaning: "一种用脚踢的球类运动。" },
    { word: "足够", pinyin: "zú gòu", meaning: "数量或程度完全满足需要。" },
    { word: "不足", pinyin: "bù zú", meaning: "不够，缺少。" }
  ], sentence: "我喜欢踢足球。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  站: { text: "站", type: "character", pinyin: "zhàn", meaning: "身体直立，双脚着地。", words: [
    { word: "站立", pinyin: "zhàn lì", meaning: "直着身体，脚踩在地上。" },
    { word: "车站", pinyin: "chē zhàn", meaning: "车辆停靠让乘客上下车的地方。" },
    { word: "站台", pinyin: "zhàn tái", meaning: "车站里供乘客等车的高出地面的平台。" }
  ], sentence: "请站在门口等我。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  坐: { text: "坐", type: "character", pinyin: "zuò", meaning: "把屁股放在椅子、地上等，身体休息。", words: [
    { word: "坐下", pinyin: "zuò xià", meaning: "把身体放到座位上。" },
    { word: "乘坐", pinyin: "chéng zuò", meaning: "搭车、船、飞机等交通工具。" },
    { word: "坐车", pinyin: "zuò chē", meaning: "搭乘汽车或火车。" }
  ], sentence: "请坐在椅子上。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  石: { text: "石", type: "character", pinyin: "shí", meaning: "坚硬的小块或大块矿物，如岩石。", words: [
    { word: "石头", pinyin: "shí tou", meaning: "小块或大块的坚硬矿物。" },
    { word: "石子", pinyin: "shí zǐ", meaning: "小块的石头。" },
    { word: "宝石", pinyin: "bǎo shí", meaning: "珍贵美丽的石头，可做首饰。" }
  ], sentence: "路边有一块大石头。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  对: { text: "对", type: "character", pinyin: "duì", meaning: "正确，跟“错”相反；也指朝着、向着。", words: [
    { word: "不对", pinyin: "bù duì", meaning: "错误，不正确。" },
    { word: "对面", pinyin: "duì miàn", meaning: "正前方或另一边。" },
    { word: "对话", pinyin: "duì huà", meaning: "两个人或更多人互相说话。" }
  ], sentence: "你的回答很对。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  云: { text: "云", type: "character", pinyin: "yún", meaning: "天空中的白色或灰色水汽团。", words: [
    { word: "白云", pinyin: "bái yún", meaning: "白色的云朵。" },
    { word: "乌云", pinyin: "wū yún", meaning: "黑色的云，常带来雨。" },
    { word: "云朵", pinyin: "yún duǒ", meaning: "一朵一朵的云。" }
  ], sentence: "天上飘着白云。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  雨: { text: "雨", type: "character", pinyin: "yǔ", meaning: "从云里落下的水滴。", words: [
    { word: "下雨", pinyin: "xià yǔ", meaning: "雨从天上落下来。" },
    { word: "雨伞", pinyin: "yǔ sǎn", meaning: "挡雨用的伞。" },
    { word: "雨衣", pinyin: "yǔ yī", meaning: "防雨的外衣。" }
  ], sentence: "今天下雨了。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  风: { text: "风", type: "character", pinyin: "fēng", meaning: "空气流动的现象。", words: [
    { word: "大风", pinyin: "dà fēng", meaning: "很强的风。" },
    { word: "风筝", pinyin: "fēng zheng", meaning: "用线牵拉能飞上天的玩具。" },
    { word: "吹风", pinyin: "chuī fēng", meaning: "让风吹到身上。" }
  ], sentence: "外面刮大风了。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  花: { text: "花", type: "character", pinyin: "huā", meaning: "植物开出的美丽部分，有各种颜色。", words: [
    { word: "花朵", pinyin: "huā duǒ", meaning: "花的总称，一朵一朵的花。" },
    { word: "花园", pinyin: "huā yuán", meaning: "种了很多花的地方。" },
    { word: "开花", pinyin: "kāi huā", meaning: "植物长出花朵。" }
  ], sentence: "公园里开了很多花。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  鸟: { text: "鸟", type: "character", pinyin: "niǎo", meaning: "有羽毛、会飞的动物。", words: [
    { word: "小鸟", pinyin: "xiǎo niǎo", meaning: "体型小的鸟。" },
    { word: "鸟儿", pinyin: "niǎo ér", meaning: "鸟的亲切叫法。" },
    { word: "鸟窝", pinyin: "niǎo wō", meaning: "鸟住的巢。" }
  ], sentence: "树上有一只小鸟。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  虫: { text: "虫", type: "character", pinyin: "chóng", meaning: "小型的爬行或飞行的动物，如昆虫。", words: [
    { word: "虫子", pinyin: "chóng zi", meaning: "小虫的总称。" },
    { word: "毛毛虫", pinyin: "máo mao chóng", meaning: "身上有毛的虫，会变蝴蝶。" },
    { word: "害虫", pinyin: "hài chóng", meaning: "对人有害的虫子。" }
  ], sentence: "叶子上有一条虫。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  六: { text: "六", type: "character", pinyin: "liù", meaning: "数字，比五多一。", words: [
    { word: "六个", pinyin: "liù gè", meaning: "数量是六。" },
    { word: "六月", pinyin: "liù yuè", meaning: "一年中的第六个月。" },
    { word: "六天", pinyin: "liù tiān", meaning: "六天的时间。" }
  ], sentence: "我有六支铅笔。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  七: { text: "七", type: "character", pinyin: "qī", meaning: "数字，比六多一。", words: [
    { word: "七个", pinyin: "qī gè", meaning: "数量是七的人或东西。" },
    { word: "七天", pinyin: "qī tiān", meaning: "一个星期的时间。" },
    { word: "七岁", pinyin: "qī suì", meaning: "年龄是七岁。" }
  ], sentence: "我有七个苹果。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  八: { text: "八", type: "character", pinyin: "bā", meaning: "数字，比七多一。", words: [
    { word: "八个", pinyin: "bā gè", meaning: "数量是八的人或东西。" },
    { word: "八月", pinyin: "bā yuè", meaning: "一年中的第八个月。" },
    { word: "八点", pinyin: "bā diǎn", meaning: "时间，早上或晚上的第八个小时。" }
  ], sentence: "桌子上有八本书。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  九: { text: "九", type: "character", pinyin: "jiǔ", meaning: "数字，比八多一。", words: [
    { word: "九个", pinyin: "jiǔ gè", meaning: "数量是九的人或东西。" },
    { word: "九天", pinyin: "jiǔ tiān", meaning: "九个白天和黑夜。" },
    { word: "九月", pinyin: "jiǔ yuè", meaning: "一年中的第九个月。" }
  ], sentence: "我有九支铅笔。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  十: { text: "十", type: "character", pinyin: "shí", meaning: "数字，比九多一。", words: [
    { word: "十个", pinyin: "shí gè", meaning: "数量是十的人或东西。" },
    { word: "十月", pinyin: "shí yuè", meaning: "一年中的第十个月。" },
    { word: "十分", pinyin: "shí fēn", meaning: "非常，很。" }
  ], sentence: "我有十个手指。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  爸: { text: "爸", type: "character", pinyin: "bà", meaning: "称呼父亲。", words: [
    { word: "爸爸", pinyin: "bà ba", meaning: "父亲。" },
    { word: "老爸", pinyin: "lǎo bà", meaning: "对爸爸的亲切称呼。" },
    { word: "爸妈", pinyin: "bà mā", meaning: "爸爸和妈妈。" }
  ], sentence: "我爸爸很高。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  妈: { text: "妈", type: "character", pinyin: "mā", meaning: "称呼母亲。", words: [
    { word: "妈妈", pinyin: "mā ma", meaning: "母亲。" },
    { word: "老妈", pinyin: "lǎo mā", meaning: "对妈妈的亲切称呼。" },
    { word: "爸妈", pinyin: "bà mā", meaning: "爸爸和妈妈。" }
  ], sentence: "妈妈给我讲故事。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  马: { text: "马", type: "character", pinyin: "mǎ", meaning: "一种动物，可以骑或拉车。", words: [
    { word: "小马", pinyin: "xiǎo mǎ", meaning: "年纪小的马。" },
    { word: "马上", pinyin: "mǎ shàng", meaning: "立刻，很快。" },
    { word: "木马", pinyin: "mù mǎ", meaning: "木头做的马玩具。" }
  ], sentence: "小马在草地上跑。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  土: { text: "土", type: "character", pinyin: "tǔ", meaning: "地面上的泥或沙。", words: [
    { word: "土地", pinyin: "tǔ dì", meaning: "可以种东西的地。" },
    { word: "泥土", pinyin: "ní tǔ", meaning: "湿的土。" },
    { word: "土豆", pinyin: "tǔ dòu", meaning: "一种长在土里的食物，也叫马铃薯。" }
  ], sentence: "地上有很多土。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  不: { text: "不", type: "character", pinyin: "bù", meaning: "表示否定或不要。", words: [
    { word: "不是", pinyin: "bú shì", meaning: "表示否定，不对。" },
    { word: "不要", pinyin: "bú yào", meaning: "不想得到或不想做。" },
    { word: "不好", pinyin: "bù hǎo", meaning: "不让人满意。" }
  ], sentence: "我不是小学生。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  画: { text: "画", type: "character", pinyin: "huà", meaning: "用笔或颜料做出图形。", words: [
    { word: "画画", pinyin: "huà huà", meaning: "用笔画出东西。" },
    { word: "图画", pinyin: "tú huà", meaning: "画出来的画。" },
    { word: "画家", pinyin: "huà jiā", meaning: "很会画画的人。" }
  ], sentence: "我喜欢画画。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  打: { text: "打", type: "character", pinyin: "dǎ", meaning: "用手或东西敲击。", words: [
    { word: "打球", pinyin: "dǎ qiú", meaning: "玩球类游戏。" },
    { word: "打开", pinyin: "dǎ kāi", meaning: "把合着的东西弄开。" },
    { word: "打扫", pinyin: "dǎ sǎo", meaning: "清理干净。" }
  ], sentence: "我们一起去打球。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  棋: { text: "棋", type: "character", pinyin: "qí", meaning: "一种游戏，有棋盘和棋子。", words: [
    { word: "下棋", pinyin: "xià qí", meaning: "玩棋类游戏。" },
    { word: "棋子", pinyin: "qí zǐ", meaning: "下棋用的小块。" },
    { word: "象棋", pinyin: "xiàng qí", meaning: "一种棋，有将、士、象等棋子。" }
  ], sentence: "爷爷喜欢下棋。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  鸡: { text: "鸡", type: "character", pinyin: "jī", meaning: "一种家禽，会下蛋，肉可以吃。", words: [
    { word: "小鸡", pinyin: "xiǎo jī", meaning: "刚孵出来的鸡宝宝。" },
    { word: "鸡蛋", pinyin: "jī dàn", meaning: "鸡生的蛋，可以吃。" },
    { word: "公鸡", pinyin: "gōng jī", meaning: "会打鸣的雄鸡。" }
  ], sentence: "小鸡在院子里吃米。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  字: { text: "字", type: "character", pinyin: "zì", meaning: "用来记录语言的符号，比如汉字。", words: [
    { word: "汉字", pinyin: "hàn zì", meaning: "中国文字，每个字都有意思。" },
    { word: "写字", pinyin: "xiě zì", meaning: "用笔在纸上写出字来。" },
    { word: "名字", pinyin: "míng zi", meaning: "一个人或东西的称呼。" }
  ], sentence: "我会写自己的名字了。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  词: { text: "词", type: "character", pinyin: "cí", meaning: "由字组成的、能表达意思的语言单位。", words: [
    { word: "词语", pinyin: "cí yǔ", meaning: "由字组成的词，比如“花朵”。" },
    { word: "歌词", pinyin: "gē cí", meaning: "歌曲里唱出来的话。" },
    { word: "词典", pinyin: "cí diǎn", meaning: "查词语意思和用法的书。" }
  ], sentence: "这个词语的意思我不懂。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  语: { text: "语", type: "character", pinyin: "yǔ", meaning: "人们说的话，或者语言。", words: [
    { word: "语文", pinyin: "yǔ wén", meaning: "学习语言和文字的课。" },
    { word: "汉语", pinyin: "hàn yǔ", meaning: "中国人说的语言。" },
    { word: "口语", pinyin: "kǒu yǔ", meaning: "用嘴说的话。" }
  ], sentence: "我喜欢上语文课。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  句: { text: "句", type: "character", pinyin: "jù", meaning: "由词组成的、能表达完整意思的话。", words: [
    { word: "句子", pinyin: "jù zi", meaning: "由词组成的、能表达完整意思的话。" },
    { word: "句号", pinyin: "jù hào", meaning: "表示一句话说完的标点，像小圆圈。" },
    { word: "造句", pinyin: "zào jù", meaning: "用词语写出句子。" }
  ], sentence: "请用这个词造句。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  子: { text: "子", type: "character", pinyin: "zǐ", meaning: "指孩子或小的东西，也常用在词语末尾。", words: [
    { word: "孩子", pinyin: "hái zi", meaning: "儿童，小朋友。" },
    { word: "桌子", pinyin: "zhuō zi", meaning: "用来放东西的家具。" },
    { word: "叶子", pinyin: "yè zi", meaning: "植物上的一片片绿色部分。" }
  ], sentence: "这个孩子很可爱。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  桌: { text: "桌", type: "character", pinyin: "zhuō", meaning: "一种家具，上面可以放东西，用来吃饭或学习。", words: [
    { word: "桌子", pinyin: "zhuō zi", meaning: "用来放东西的家具。" },
    { word: "书桌", pinyin: "shū zhuō", meaning: "专门用来看书、写字的桌子。" },
    { word: "饭桌", pinyin: "fàn zhuō", meaning: "吃饭用的桌子。" }
  ], sentence: "书桌上有一本故事书。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  纸: { text: "纸", type: "character", pinyin: "zhǐ", meaning: "用植物纤维做的薄片，可以写字、画画。", words: [
    { word: "白纸", pinyin: "bái zhǐ", meaning: "白色的纸，没有写过字。" },
    { word: "折纸", pinyin: "zhé zhǐ", meaning: "把纸折成各种形状。" },
    { word: "纸巾", pinyin: "zhǐ jīn", meaning: "用来擦手、擦嘴的软纸。" }
  ], sentence: "请用白纸画一朵花。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  文: { text: "文", type: "character", pinyin: "wén", meaning: "文字或文章，也指文化。", words: [
    { word: "语文", pinyin: "yǔ wén", meaning: "学习语言和文字的课。" },
    { word: "文字", pinyin: "wén zì", meaning: "记录语言的符号，比如汉字。" },
    { word: "作文", pinyin: "zuò wén", meaning: "自己写的文章。" }
  ], sentence: "我喜欢写作文。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  数: { text: "数", type: "character", pinyin: "shù", meaning: "数字，用来表示多少或第几。", words: [
    { word: "数学", pinyin: "shù xué", meaning: "学习数字和计算的课。" },
    { word: "数字", pinyin: "shù zì", meaning: "表示数量的符号，比如1、2、3。" },
    { word: "数数", pinyin: "shǔ shù", meaning: "一个一个地数出数目。" }
  ], sentence: "我会从一数到一百。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  学: { text: "学", type: "character", pinyin: "xué", meaning: "学习知识或技能。", words: [
    { word: "学习", pinyin: "xué xí", meaning: "通过听讲、读书、练习来获得知识。" },
    { word: "学校", pinyin: "xué xiào", meaning: "专门学习的地方。" },
    { word: "同学", pinyin: "tóng xué", meaning: "一起学习的人。" }
  ], sentence: "我在学校学拼音。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  音: { text: "音", type: "character", pinyin: "yīn", meaning: "声音，也指音乐。", words: [
    { word: "音乐", pinyin: "yīn yuè", meaning: "有节奏、旋律的声音，可以唱歌或演奏。" },
    { word: "声音", pinyin: "shēng yīn", meaning: "耳朵能听到的响声。" },
    { word: "拼音", pinyin: "pīn yīn", meaning: "用字母表示汉字读音的方法。" }
  ], sentence: "我喜欢上音乐课。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  乐: { text: "乐", type: "character", pinyin: "lè", meaning: "快乐，高兴。", words: [
    { word: "快乐", pinyin: "kuài lè", meaning: "感到高兴、开心。" },
    { word: "音乐", pinyin: "yīn yuè", meaning: "有节奏和旋律的声音，可以唱歌或演奏。" },
    { word: "乐园", pinyin: "lè yuán", meaning: "让人快乐玩耍的地方。" }
  ], sentence: "我们快乐地唱歌。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  妹: { text: "妹", type: "character", pinyin: "mèi", meaning: "比自己小的女孩，同一个父母生的。", words: [
    { word: "妹妹", pinyin: "mèi mei", meaning: "比自己小的同父母女孩。" },
    { word: "姐妹", pinyin: "jiě mèi", meaning: "姐姐和妹妹。" },
    { word: "表妹", pinyin: "biǎo mèi", meaning: "爸爸或妈妈的兄弟姐妹的女儿，比自己小。" }
  ], sentence: "我的妹妹很可爱。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  奶: { text: "奶", type: "character", pinyin: "nǎi", meaning: "乳房里流出的白色汁液，可以喝；也指祖母。", words: [
    { word: "牛奶", pinyin: "niú nǎi", meaning: "从牛身上挤出来的奶，可以喝。" },
    { word: "奶奶", pinyin: "nǎi nai", meaning: "爸爸的妈妈。" },
    { word: "奶油", pinyin: "nǎi yóu", meaning: "牛奶上面一层黄黄的油，可以做蛋糕。" }
  ], sentence: "我每天早上喝牛奶。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  白: { text: "白", type: "character", pinyin: "bái", meaning: "像雪或牛奶一样的颜色。", words: [
    { word: "白色", pinyin: "bái sè", meaning: "像雪一样的颜色。" },
    { word: "白天", pinyin: "bái tiān", meaning: "从天亮到天黑的时间。" },
    { word: "白云", pinyin: "bái yún", meaning: "白色的云朵。" }
  ], sentence: "天上飘着白云。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  皮: { text: "皮", type: "character", pinyin: "pí", meaning: "人或动物身体外面的一层东西；也指东西的外壳。", words: [
    { word: "皮肤", pinyin: "pí fū", meaning: "身体外面的一层皮。" },
    { word: "树皮", pinyin: "shù pí", meaning: "树干外面的一层硬皮。" },
    { word: "橡皮", pinyin: "xiàng pí", meaning: "用来擦掉铅笔字的东西。" }
  ], sentence: "大象的皮肤很厚。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  小: { text: "小", type: "character", pinyin: "xiǎo", meaning: "不大，比平常的尺寸、年纪、数量等要少或短。", words: [
    { word: "大小", pinyin: "dà xiǎo", meaning: "大的和小的；指尺寸。" },
    { word: "小鸟", pinyin: "xiǎo niǎo", meaning: "体型不大的鸟。" },
    { word: "小孩", pinyin: "xiǎo hái", meaning: "年纪小的孩子。" }
  ], sentence: "树上有一只小鸟。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  桥: { text: "桥", type: "character", pinyin: "qiáo", meaning: "架在水上或空中让人和车通过的东西。", words: [
    { word: "小桥", pinyin: "xiǎo qiáo", meaning: "不大的桥。" },
    { word: "木桥", pinyin: "mù qiáo", meaning: "用木头做的桥。" },
    { word: "天桥", pinyin: "tiān qiáo", meaning: "架在空中的桥，让人从上面过马路。" }
  ], sentence: "我们走过小桥。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  台: { text: "台", type: "character", pinyin: "tái", meaning: "高起来的平面，可以放东西或站人。", words: [
    { word: "讲台", pinyin: "jiǎng tái", meaning: "老师讲课站的高台子。" },
    { word: "阳台", pinyin: "yáng tái", meaning: "房子外面伸出去的平台。" },
    { word: "台灯", pinyin: "tái dēng", meaning: "放在桌子上的灯。" }
  ], sentence: "老师站在讲台上。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  雪: { text: "雪", type: "character", pinyin: "xuě", meaning: "天冷时从云里落下来的白色小冰花。", words: [
    { word: "雪花", pinyin: "xuě huā", meaning: "一片一片的雪，像花一样。" },
    { word: "下雪", pinyin: "xià xuě", meaning: "雪从天上落下来。" },
    { word: "雪人", pinyin: "xuě rén", meaning: "用雪堆成的人形。" }
  ], sentence: "冬天会下雪。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  儿: { text: "儿", type: "character", pinyin: "ér", meaning: "小孩子；也用在词尾，表示小的意思。", words: [
    { word: "儿子", pinyin: "ér zi", meaning: "爸爸妈妈生的男孩子。" },
    { word: "儿童", pinyin: "ér tóng", meaning: "年纪小的孩子。" },
    { word: "花儿", pinyin: "huār", meaning: "花朵，表示小的花。" }
  ], sentence: "儿童节我们很开心。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  草: { text: "草", type: "character", pinyin: "cǎo", meaning: "绿色的小植物，叶子细长，长在地上。", words: [
    { word: "小草", pinyin: "xiǎo cǎo", meaning: "小小的草。" },
    { word: "草地", pinyin: "cǎo dì", meaning: "长满草的地方。" },
    { word: "青草", pinyin: "qīng cǎo", meaning: "绿色的草。" }
  ], sentence: "草地上有小花。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  家: { text: "家", type: "character", pinyin: "jiā", meaning: "一家人住的地方；也指家庭。", words: [
    { word: "大家", pinyin: "dà jiā", meaning: "很多人，每一个人。" },
    { word: "回家", pinyin: "huí jiā", meaning: "回到自己住的地方。" },
    { word: "家人", pinyin: "jiā rén", meaning: "家里的人，爸爸妈妈等。" }
  ], sentence: "我爱我的家。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  是: { text: "是", type: "character", pinyin: "shì", meaning: "表示肯定、同意或正确。", words: [
    { word: "是的", pinyin: "shì de", meaning: "表示同意或肯定。" },
    { word: "不是", pinyin: "bú shì", meaning: "表示否定或错误。" },
    { word: "可是", pinyin: "kě shì", meaning: "表示转折，但是。" }
  ], sentence: "我是小学生。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  车: { text: "车", type: "character", pinyin: "chē", meaning: "有轮子的交通工具。", words: [
    { word: "汽车", pinyin: "qì chē", meaning: "用发动机驱动的车。" },
    { word: "火车", pinyin: "huǒ chē", meaning: "在铁轨上行驶的长车。" },
    { word: "自行车", pinyin: "zì xíng chē", meaning: "用脚蹬着走的两个轮子的车。" }
  ], sentence: "爸爸开汽车上班。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  羊: { text: "羊", type: "character", pinyin: "yáng", meaning: "一种吃草的动物，毛可以纺线。", words: [
    { word: "山羊", pinyin: "shān yáng", meaning: "一种羊，角向后弯。" },
    { word: "羊毛", pinyin: "yáng máo", meaning: "羊身上的毛，可以做衣服。" },
    { word: "小羊", pinyin: "xiǎo yáng", meaning: "幼小的羊。" }
  ], sentence: "小羊在吃青草。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  走: { text: "走", type: "character", pinyin: "zǒu", meaning: "用脚向前移动。", words: [
    { word: "走路", pinyin: "zǒu lù", meaning: "用脚在地上移动。" },
    { word: "走开", pinyin: "zǒu kāi", meaning: "离开某个地方。" },
    { word: "行走", pinyin: "xíng zǒu", meaning: "步行，走路。" }
  ], sentence: "我们走路去学校。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  也: { text: "也", type: "character", pinyin: "yě", meaning: "表示同样或并列。", words: [
    { word: "也是", pinyin: "yě shì", meaning: "同样也是。" },
    { word: "也好", pinyin: "yě hǎo", meaning: "表示可以或同意。" },
    { word: "也许", pinyin: "yě xǔ", meaning: "可能，不一定。" }
  ], sentence: "我也喜欢画画。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  早: { text: "早", type: "character", pinyin: "zǎo", meaning: "太阳出来的时候；时间靠前。", words: [
    { word: "早上", pinyin: "zǎo shang", meaning: "早晨，天刚亮的时候。" },
    { word: "早饭", pinyin: "zǎo fàn", meaning: "早晨吃的饭。" },
    { word: "早起", pinyin: "zǎo qǐ", meaning: "很早就起床。" }
  ], sentence: "早上太阳升起来了。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  书: { text: "书", type: "character", pinyin: "shū", meaning: "有文字或图画的册子。", words: [
    { word: "书本", pinyin: "shū běn", meaning: "书的总称。" },
    { word: "看书", pinyin: "kàn shū", meaning: "阅读书籍。" },
    { word: "书包", pinyin: "shū bāo", meaning: "装书的包。" }
  ], sentence: "我喜欢看故事书。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  刀: { text: "刀", type: "character", pinyin: "dāo", meaning: "用来切东西的锋利工具。", words: [
    { word: "小刀", pinyin: "xiǎo dāo", meaning: "小的刀。" },
    { word: "刀子", pinyin: "dāo zi", meaning: "刀的口语说法。" },
    { word: "剪刀", pinyin: "jiǎn dāo", meaning: "两片刀刃交叉，用来剪东西。" }
  ], sentence: "我用小刀削铅笔。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  尺: { text: "尺", type: "character", pinyin: "chǐ", meaning: "量长度的工具。", words: [
    { word: "尺子", pinyin: "chǐ zi", meaning: "量长度的工具。" },
    { word: "直尺", pinyin: "zhí chǐ", meaning: "画直线用的尺。" },
    { word: "卷尺", pinyin: "juǎn chǐ", meaning: "可以卷起来的软尺。" }
  ], sentence: "我用尺子画直线。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  本: { text: "本", type: "character", pinyin: "běn", meaning: "册子；原来的；自己方面的。", words: [
    { word: "书本", pinyin: "shū běn", meaning: "书的总称。" },
    { word: "本子", pinyin: "běn zi", meaning: "写字用的簿册。" },
    { word: "本来", pinyin: "běn lái", meaning: "原先，原来。" }
  ], sentence: "我买了一个新本子。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  林: { text: "林", type: "character", pinyin: "lín", meaning: "很多树木长在一起。", words: [
    { word: "树林", pinyin: "shù lín", meaning: "成片生长的树木。" },
    { word: "森林", pinyin: "sēn lín", meaning: "大片生长的树木。" },
    { word: "竹林", pinyin: "zhú lín", meaning: "成片的竹子。" }
  ], sentence: "树林里有很多小鸟。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  力: { text: "力", type: "character", pinyin: "lì", meaning: "力气，力量。", words: [
    { word: "力气", pinyin: "lì qi", meaning: "身体的力量。" },
    { word: "用力", pinyin: "yòng lì", meaning: "使出力气。" },
    { word: "大力", pinyin: "dà lì", meaning: "很大的力气。" }
  ], sentence: "我用力搬起椅子。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  心: { text: "心", type: "character", pinyin: "xīn", meaning: "人和动物身体里推动血液流动的器官，也指思想、感情。", words: [
    { word: "心里", pinyin: "xīn lǐ", meaning: "胸口内部，也指思想里。" },
    { word: "开心", pinyin: "kāi xīn", meaning: "心情快乐。" },
    { word: "小心", pinyin: "xiǎo xīn", meaning: "注意、留神，避免危险或出错。" }
  ], sentence: "我心里很开心。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  中: { text: "中", type: "character", pinyin: "zhōng", meaning: "中间，位置在四周距离相等的地方。", words: [
    { word: "中间", pinyin: "zhōng jiān", meaning: "在事物两端或周围等距离的位置。" },
    { word: "中午", pinyin: "zhōng wǔ", meaning: "白天十二点左右的时间。" },
    { word: "中心", pinyin: "zhōng xīn", meaning: "正中间的位置，也指主要部分。" }
  ], sentence: "书桌在房间中间。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  立: { text: "立", type: "character", pinyin: "lì", meaning: "站着，直着身体，脚踩在地上。", words: [
    { word: "立正", pinyin: "lì zhèng", meaning: "站直身体，两脚并拢，表示严肃。" },
    { word: "立刻", pinyin: "lì kè", meaning: "马上，很快地。" },
    { word: "起立", pinyin: "qǐ lì", meaning: "从坐着或躺着变成站着的姿势。" }
  ], sentence: "请同学们立正站好。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  正: { text: "正", type: "character", pinyin: "zhèng", meaning: "不歪斜，位置在中间；也指对的、好的。", words: [
    { word: "立正", pinyin: "lì zhèng", meaning: "站直身体，两脚并拢，表示严肃。" },
    { word: "正好", pinyin: "zhèng hǎo", meaning: "刚好合适，不早不晚。" },
    { word: "正方形", pinyin: "zhèng fāng xíng", meaning: "四条边一样长、四个角都是直角的图形。" }
  ], sentence: "这张纸是正方形。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  大: { text: "大", type: "character", pinyin: "dà", meaning: "在体积、面积、数量、力量等方面超过一般或超过比较对象。", words: [
    { word: "大人", pinyin: "dà rén", meaning: "成年人。" },
    { word: "大小", pinyin: "dà xiǎo", meaning: "大的和小的，也指尺寸。" },
    { word: "大象", pinyin: "dà xiàng", meaning: "一种很大的动物，有长鼻子和大耳朵。" }
  ], sentence: "大象的耳朵很大。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  多: { text: "多", type: "character", pinyin: "duō", meaning: "数量大，跟“少”相对。", words: [
    { word: "多少", pinyin: "duō shǎo", meaning: "问数量，也指数量的大小。" },
    { word: "许多", pinyin: "xǔ duō", meaning: "很多。" },
    { word: "多么", pinyin: "duō me", meaning: "表示程度高，带有感叹语气。" }
  ], sentence: "花园里有许多花。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  少: { text: "少", type: "character", pinyin: "shǎo", meaning: "数量小，跟“多”相对。", words: [
    { word: "多少", pinyin: "duō shǎo", meaning: "问数量，也指数量的大小。" },
    { word: "少数", pinyin: "shǎo shù", meaning: "较小的数量。" },
    { word: "减少", pinyin: "jiǎn shǎo", meaning: "让数量变少。" }
  ], sentence: "今天作业很少。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  牛: { text: "牛", type: "character", pinyin: "niú", meaning: "一种家畜，身体大，头上长角，能耕地或产奶。", words: [
    { word: "水牛", pinyin: "shuǐ niú", meaning: "一种喜欢在水里的牛，角弯弯的。" },
    { word: "牛奶", pinyin: "niú nǎi", meaning: "母牛产的奶，可以喝。" },
    { word: "吹牛", pinyin: "chuī niú", meaning: "说大话，夸耀自己。" }
  ], sentence: "水牛在田里干活。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  果: { text: "果", type: "character", pinyin: "guǒ", meaning: "植物结的果实，里面一般有种子。", words: [
    { word: "水果", pinyin: "shuǐ guǒ", meaning: "可以吃的植物果实，多汁，如苹果、香蕉。" },
    { word: "苹果", pinyin: "píng guǒ", meaning: "一种圆圆的、红色或绿色的水果。" },
    { word: "如果", pinyin: "rú guǒ", meaning: "表示假设，要是。" }
  ], sentence: "我喜欢吃水果。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  加: { text: "加", type: "character", pinyin: "jiā", meaning: "把两个或几个东西合在一起，使数量变多。", words: [
    { word: "加法", pinyin: "jiā fǎ", meaning: "把两个数合起来算的方法。" },
    { word: "加油", pinyin: "jiā yóu", meaning: "比喻努力，也指给车加燃料。" },
    { word: "参加", pinyin: "cān jiā", meaning: "加入某个活动或组织。" }
  ], sentence: "一加一等于二。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  减: { text: "减", type: "character", pinyin: "jiǎn", meaning: "从整体中去掉一部分，使数量变少。", words: [
    { word: "减法", pinyin: "jiǎn fǎ", meaning: "从一个数里去掉一部分的算法。" },
    { word: "减少", pinyin: "jiǎn shǎo", meaning: "让数量变少。" },
    { word: "加减", pinyin: "jiā jiǎn", meaning: "加法和减法，也指调整。" }
  ], sentence: "五减三等于二。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  等: { text: "等", type: "character", pinyin: "děng", meaning: "等待；或表示级别、程度相同。", words: [
    { word: "等待", pinyin: "děng dài", meaning: "等着，不离开直到人或事物出现。" },
    { word: "等于", pinyin: "děng yú", meaning: "两个数量或事物一样。" },
    { word: "平等", pinyin: "píng děng", meaning: "地位或待遇一样，没有差别。" }
  ], sentence: "我在门口等你。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  于: { text: "于", type: "character", pinyin: "yú", meaning: "在；对；表示比较。", words: [
    { word: "于是", pinyin: "yú shì", meaning: "表示接着前面的事情发生。" },
    { word: "对于", pinyin: "duì yú", meaning: "表示人、事物之间的关系。" },
    { word: "由于", pinyin: "yóu yú", meaning: "表示原因。" }
  ], sentence: "我于早上七点起床。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  共: { text: "共", type: "character", pinyin: "gòng", meaning: "一起；总合。", words: [
    { word: "一共", pinyin: "yī gòng", meaning: "合在一起计算。" },
    { word: "共同", pinyin: "gòng tóng", meaning: "大家一起做。" },
    { word: "公共", pinyin: "gōng gòng", meaning: "属于大家的。" }
  ], sentence: "我们一共有五个人。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  还: { text: "还", type: "character", pinyin: "hái", meaning: "仍然；更加；再。", words: [
    { word: "还有", pinyin: "hái yǒu", meaning: "另外存在。" },
    { word: "还是", pinyin: "hái shì", meaning: "表示选择或仍然。" },
    { word: "还好", pinyin: "hái hǎo", meaning: "不算坏，勉强可以。" }
  ], sentence: "我还没写完作业。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  剩: { text: "剩", type: "character", pinyin: "shèng", meaning: "多余下来；留下。", words: [
    { word: "剩下", pinyin: "shèng xià", meaning: "多出来的部分。" },
    { word: "剩余", pinyin: "shèng yú", meaning: "用不完留下的。" },
    { word: "剩饭", pinyin: "shèng fàn", meaning: "没吃完的饭。" }
  ], sentence: "盘子里剩了一点菜。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  左: { text: "左", type: "character", pinyin: "zuǒ", meaning: "面向南时靠东的一边。", words: [
    { word: "左手", pinyin: "zuǒ shǒu", meaning: "左边的手。" },
    { word: "左右", pinyin: "zuǒ yòu", meaning: "左边和右边；大约。" },
    { word: "向左", pinyin: "xiàng zuǒ", meaning: "朝着左边。" }
  ], sentence: "请举起你的左手。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  右: { text: "右", type: "character", pinyin: "yòu", meaning: "面向南时靠西的一边。", words: [
    { word: "右手", pinyin: "yòu shǒu", meaning: "右边的手。" },
    { word: "右边", pinyin: "yòu biān", meaning: "靠右的一侧。" },
    { word: "向右", pinyin: "xiàng yòu", meaning: "朝着右边。" }
  ], sentence: "他用右手写字。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  前: { text: "前", type: "character", pinyin: "qián", meaning: "面对的方向；过去的。", words: [
    { word: "前面", pinyin: "qián miàn", meaning: "正对的方向。" },
    { word: "前天", pinyin: "qián tiān", meaning: "昨天的前一天。" },
    { word: "向前", pinyin: "xiàng qián", meaning: "朝着前面。" }
  ], sentence: "学校在我家前面。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  里: { text: "里", type: "character", pinyin: "lǐ", meaning: "内部；一定范围以内。", words: [
    { word: "里面", pinyin: "lǐ miàn", meaning: "在内部。" },
    { word: "家里", pinyin: "jiā lǐ", meaning: "在家庭内部。" },
    { word: "心里", pinyin: "xīn lǐ", meaning: "在思想或感情中。" }
  ], sentence: "书包里有很多书。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  外: { text: "外", type: "character", pinyin: "wài", meaning: "超出某个范围；不是内部的。", words: [
    { word: "外面", pinyin: "wài miàn", meaning: "超出界限的地方。" },
    { word: "门外", pinyin: "mén wài", meaning: "门的外边。" },
    { word: "外出", pinyin: "wài chū", meaning: "到外面去。" }
  ], sentence: "请到门外等我。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  长: { text: "长", type: "character", pinyin: "cháng", meaning: "两点之间距离大；长度。", words: [
    { word: "很长", pinyin: "hěn cháng", meaning: "长度大。" },
    { word: "长江", pinyin: "cháng jiāng", meaning: "中国最长的河流。" },
    { word: "长大", pinyin: "zhǎng dà", meaning: "生长变大。" }
  ], sentence: "这条绳子很长。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  短: { text: "短", type: "character", pinyin: "duǎn", meaning: "两点之间距离小；不长。", words: [
    { word: "很短", pinyin: "hěn duǎn", meaning: "长度小。" },
    { word: "短处", pinyin: "duǎn chù", meaning: "不足的地方。" },
    { word: "短跑", pinyin: "duǎn pǎo", meaning: "距离短的跑步。" }
  ], sentence: "铅笔太短了。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  高: { text: "高", type: "character", pinyin: "gāo", meaning: "从下到上距离大；等级在上。", words: [
    { word: "很高", pinyin: "hěn gāo", meaning: "高度大。" },
    { word: "高兴", pinyin: "gāo xìng", meaning: "愉快而兴奋。" },
    { word: "高山", pinyin: "gāo shān", meaning: "很高的山。" }
  ], sentence: "他长得比我高。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  矮: { text: "矮", type: "character", pinyin: "ǎi", meaning: "身材短小，高度低。", words: [
    { word: "矮小", pinyin: "ǎi xiǎo", meaning: "又矮又小。" },
    { word: "矮凳", pinyin: "ǎi dèng", meaning: "矮的凳子。" },
    { word: "矮树", pinyin: "ǎi shù", meaning: "长得不高的树。" }
  ], sentence: "弟弟比我矮一点。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  轻: { text: "轻", type: "character", pinyin: "qīng", meaning: "重量小，不重。", words: [
    { word: "轻轻", pinyin: "qīng qīng", meaning: "动作很轻，不用力。" },
    { word: "轻声", pinyin: "qīng shēng", meaning: "说话声音很小。" },
    { word: "轻重", pinyin: "qīng zhòng", meaning: "轻和重，指重量大小。" }
  ], sentence: "这个书包很轻。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  重: { text: "重", type: "character", pinyin: "zhòng", meaning: "重量大，不轻。", words: [
    { word: "重要", pinyin: "zhòng yào", meaning: "非常关键，不能缺少。" },
    { word: "重量", pinyin: "zhòng liàng", meaning: "东西有多重。" },
    { word: "重心", pinyin: "zhòng xīn", meaning: "物体最重的中心点。" }
  ], sentence: "这袋米很重。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  比: { text: "比", type: "character", pinyin: "bǐ", meaning: "比较，看看谁高谁低、谁多谁少。", words: [
    { word: "比较", pinyin: "bǐ jiào", meaning: "比一比，看看有什么不同。" },
    { word: "比赛", pinyin: "bǐ sài", meaning: "比谁跑得快、跳得高等。" },
    { word: "比如", pinyin: "bǐ rú", meaning: "举个例子来说。" }
  ], sentence: "我比你高一点。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  几: { text: "几", type: "character", pinyin: "jǐ", meaning: "问数量多少，或表示不多的数目。", words: [
    { word: "几个", pinyin: "jǐ gè", meaning: "问有多少个，或表示不多的几个。" },
    { word: "几天", pinyin: "jǐ tiān", meaning: "问有多少天，或表示不多的天数。" },
    { word: "十几", pinyin: "shí jǐ", meaning: "比十多一点的数量。" }
  ], sentence: "桌上有几个苹果？", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  图: { text: "图", type: "character", pinyin: "tú", meaning: "画出来的形象或形状。", words: [
    { word: "图画", pinyin: "tú huà", meaning: "用笔画出来的画。" },
    { word: "图片", pinyin: "tú piàn", meaning: "印在纸上的图画或照片。" },
    { word: "地图", pinyin: "dì tú", meaning: "画着山河、道路的图。" }
  ], sentence: "这本书有很多图。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  形: { text: "形", type: "character", pinyin: "xíng", meaning: "样子，物体的外表。", words: [
    { word: "形状", pinyin: "xíng zhuàng", meaning: "东西的样子，如圆的、方的。" },
    { word: "圆形", pinyin: "yuán xíng", meaning: "圆圆的形状。" },
    { word: "方形", pinyin: "fāng xíng", meaning: "方方的形状。" }
  ], sentence: "这个积木是什么形？", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  圆: { text: "圆", type: "character", pinyin: "yuán", meaning: "像球或太阳的形状，没有角。", words: [
    { word: "圆形", pinyin: "yuán xíng", meaning: "圆圆的形状。" },
    { word: "圆圈", pinyin: "yuán quān", meaning: "圆圆的圈。" },
    { word: "圆球", pinyin: "yuán qiú", meaning: "圆圆的球。" }
  ], sentence: "月亮有时是圆的。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  方: { text: "方", type: "character", pinyin: "fāng", meaning: "四个角都是直角的形状，或方向。", words: [
    { word: "方形", pinyin: "fāng xíng", meaning: "方方的形状。" },
    { word: "方向", pinyin: "fāng xiàng", meaning: "东、南、西、北等朝向。" },
    { word: "地方", pinyin: "dì fāng", meaning: "一个位置或区域。" }
  ], sentence: "这个盒子是方的。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  角: { text: "角", type: "character", pinyin: "jiǎo", meaning: "物体边沿相接的地方，或牛、羊头上长的尖硬东西。", words: [
    { word: "角落", pinyin: "jiǎo luò", meaning: "墙角或屋子里的边角地方。" },
    { word: "牛角", pinyin: "niú jiǎo", meaning: "牛头上长的角。" },
    { word: "三角形", pinyin: "sān jiǎo xíng", meaning: "有三个角的形状。" }
  ], sentence: "桌子的角很尖。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  元: { text: "元", type: "character", pinyin: "yuán", meaning: "货币单位，也指开始的、第一的。", words: [
    { word: "一元", pinyin: "yī yuán", meaning: "一块钱。" },
    { word: "元旦", pinyin: "yuán dàn", meaning: "新年的第一天。" },
    { word: "元月", pinyin: "yuán yuè", meaning: "一年的第一个月，一月。" }
  ], sentence: "这支笔一元钱。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  分: { text: "分", type: "character", pinyin: "fēn", meaning: "把整体变成几部分，或货币单位，一角钱的十分之一。", words: [
    { word: "分开", pinyin: "fēn kāi", meaning: "把合在一起的东西弄开。" },
    { word: "一分", pinyin: "yī fēn", meaning: "一角钱的十分之一。" },
    { word: "十分", pinyin: "shí fēn", meaning: "非常，很。" }
  ], sentence: "请把糖果分给大家。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  合: { text: "合", type: "character", pinyin: "hé", meaning: "闭上，或者把东西对在一起。", words: [
    { word: "合上", pinyin: "hé shàng", meaning: "把打开的东西闭上。" },
    { word: "合作", pinyin: "hé zuò", meaning: "一起做事。" },
    { word: "合唱", pinyin: "hé chàng", meaning: "大家一起唱歌。" }
  ], sentence: "请把书合上。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  组: { text: "组", type: "character", pinyin: "zǔ", meaning: "把几个东西放在一起成为一群。", words: [
    { word: "小组", pinyin: "xiǎo zǔ", meaning: "几个人组成的小队。" },
    { word: "组成", pinyin: "zǔ chéng", meaning: "由几个部分合成一个整体。" },
    { word: "分组", pinyin: "fēn zǔ", meaning: "把人分成几个小队。" }
  ], sentence: "我们分成小组做游戏。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  成: { text: "成", type: "character", pinyin: "chéng", meaning: "做好了，完成了。", words: [
    { word: "完成", pinyin: "wán chéng", meaning: "把事情做完。" },
    { word: "成长", pinyin: "chéng zhǎng", meaning: "长大，变得更好。" },
    { word: "成为", pinyin: "chéng wéi", meaning: "变成。" }
  ], sentence: "我完成了作业。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  算: { text: "算", type: "character", pinyin: "suàn", meaning: "用数字来数一数、加一加。", words: [
    { word: "计算", pinyin: "jì suàn", meaning: "用数字来算一算。" },
    { word: "算数", pinyin: "suàn shù", meaning: "做数学题。" },
    { word: "算了", pinyin: "suàn le", meaning: "表示不再计较或停止。" }
  ], sentence: "我会算十以内的加法。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  式: { text: "式", type: "character", pinyin: "shì", meaning: "样子或方法。", words: [
    { word: "算式", pinyin: "suàn shì", meaning: "用数字和符号写的计算式子。" },
    { word: "方式", pinyin: "fāng shì", meaning: "做事情的方法。" },
    { word: "样式", pinyin: "yàng shì", meaning: "东西的样子。" }
  ], sentence: "请写出这个算式。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  题: { text: "题", type: "character", pinyin: "tí", meaning: "需要回答或解决的问题。", words: [
    { word: "题目", pinyin: "tí mù", meaning: "问题的名称或内容。" },
    { word: "问题", pinyin: "wèn tí", meaning: "需要回答的事情。" },
    { word: "做题", pinyin: "zuò tí", meaning: "解答题目。" }
  ], sentence: "这道题我会做。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  案: { text: "案", type: "character", pinyin: "àn", meaning: "对问题的解答或计划。", words: [
    { word: "答案", pinyin: "dá àn", meaning: "问题的正确结果。" },
    { word: "方案", pinyin: "fāng àn", meaning: "做事的计划。" },
    { word: "图案", pinyin: "tú àn", meaning: "画出来的花纹或图形。" }
  ], sentence: "我知道这道题的答案。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  写: { text: "写", type: "character", pinyin: "xiě", meaning: "用笔在纸上画出字或画。", words: [
    { word: "写字", pinyin: "xiě zì", meaning: "用笔写出汉字。" },
    { word: "写作业", pinyin: "xiě zuò yè", meaning: "完成老师布置的功课。" },
    { word: "书写", pinyin: "shū xiě", meaning: "写字。" }
  ], sentence: "我在田字格里写字。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  读: { text: "读", type: "character", pinyin: "dú", meaning: "看着文字念出声音。", words: [
    { word: "读书", pinyin: "dú shū", meaning: "看着书念出来。" },
    { word: "阅读", pinyin: "yuè dú", meaning: "看书并理解内容。" },
    { word: "朗读", pinyin: "lǎng dú", meaning: "大声清楚地读出来。" }
  ], sentence: "我喜欢读故事书。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  个: { text: "个", type: "character", pinyin: "gè", meaning: "表示单个的人或东西。", words: [
    { word: "一个", pinyin: "yī gè", meaning: "数量是一。" },
    { word: "个人", pinyin: "gè rén", meaning: "一个人。" },
    { word: "个子", pinyin: "gè zi", meaning: "人的身高。" }
  ], sentence: "我有一个新书包。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  只: { text: "只", type: "character", pinyin: "zhī", meaning: "用于动物、器具或成对东西中的一个。", words: [
    { word: "一只", pinyin: "yī zhī", meaning: "数量是一，用于动物等。" },
    { word: "只有", pinyin: "zhǐ yǒu", meaning: "仅仅有。" },
    { word: "只是", pinyin: "zhǐ shì", meaning: "仅仅是。" }
  ], sentence: "树上有一只小鸟。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  支: { text: "支", type: "character", pinyin: "zhī", meaning: "用于细长的东西，如笔。", words: [
    { word: "一支", pinyin: "yī zhī", meaning: "数量是一，用于笔等。" },
    { word: "支持", pinyin: "zhī chí", meaning: "帮助别人，赞同。" },
    { word: "支出", pinyin: "zhī chū", meaning: "把钱花出去。" }
  ], sentence: "我有一支新铅笔。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  朵: { text: "朵", type: "character", pinyin: "duǒ", meaning: "花朵，也用作量词，用于花或云彩。", words: [
    { word: "花朵", pinyin: "huā duǒ", meaning: "花的总称，一朵一朵的花。" },
    { word: "耳朵", pinyin: "ěr duo", meaning: "人和动物用来听声音的器官。" },
    { word: "云朵", pinyin: "yún duǒ", meaning: "天上飘着的一团一团的云。" }
  ], sentence: "花园里开了一朵红花。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  条: { text: "条", type: "character", pinyin: "tiáo", meaning: "细长的东西，也用作量词，用于长形物。", words: [
    { word: "面条", pinyin: "miàn tiáo", meaning: "用面粉做的细长条食物。" },
    { word: "一条", pinyin: "yī tiáo", meaning: "数量词，用于长形的东西。" },
    { word: "条件", pinyin: "tiáo jiàn", meaning: "影响事情发生或发展的因素。" }
  ], sentence: "妈妈煮了一碗面条。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  输: { text: "输", type: "character", pinyin: "shū", meaning: "在比赛或游戏中没有赢。", words: [
    { word: "输赢", pinyin: "shū yíng", meaning: "比赛或游戏中的失败和胜利。" },
    { word: "认输", pinyin: "rèn shū", meaning: "承认自己输了。" },
    { word: "运输", pinyin: "yùn shū", meaning: "把东西从一个地方送到另一个地方。" }
  ], sentence: "这次比赛我们输了。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  练: { text: "练", type: "character", pinyin: "liàn", meaning: "反复做一件事，让自己更熟练。", words: [
    { word: "练习", pinyin: "liàn xí", meaning: "反复做题目或动作，让自己学得更好。" },
    { word: "练字", pinyin: "liàn zì", meaning: "反复写字，让字更好看。" },
    { word: "训练", pinyin: "xùn liàn", meaning: "通过练习学会某种本领。" }
  ], sentence: "我每天练习写字。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  认: { text: "认", type: "character", pinyin: "rèn", meaning: "认识、分辨人或东西。", words: [
    { word: "认识", pinyin: "rèn shi", meaning: "知道某人或某物是谁或什么。" },
    { word: "认真", pinyin: "rèn zhēn", meaning: "做事不马虎，很用心。" },
    { word: "认字", pinyin: "rèn zì", meaning: "学习并记住汉字。" }
  ], sentence: "我认识这个字。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  河: { text: "河", type: "character", pinyin: "hé", meaning: "天然的大水流，比小溪大。", words: [
    { word: "小河", pinyin: "xiǎo hé", meaning: "比较小的河流。" },
    { word: "河水", pinyin: "hé shuǐ", meaning: "河里的水。" },
    { word: "河边", pinyin: "hé biān", meaning: "河的旁边。" }
  ], sentence: "我家门前有一条小河。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  路: { text: "路", type: "character", pinyin: "lù", meaning: "供人或车走的地方。", words: [
    { word: "马路", pinyin: "mǎ lù", meaning: "城市里供车行驶的宽路。" },
    { word: "走路", pinyin: "zǒu lù", meaning: "用脚在路上行进。" },
    { word: "路口", pinyin: "lù kǒu", meaning: "两条路交叉的地方。" }
  ], sentence: "我走路去学校。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  包: { text: "包", type: "character", pinyin: "bāo", meaning: "用纸、布等把东西裹起来；也指装东西的袋子。", words: [
    { word: "书包", pinyin: "shū bāo", meaning: "学生用来装书本的包。" },
    { word: "包子", pinyin: "bāo zi", meaning: "一种有馅的面食。" },
    { word: "面包", pinyin: "miàn bāo", meaning: "用面粉烤制的食物。" }
  ], sentence: "我的书包很漂亮。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  校: { text: "校", type: "character", pinyin: "xiào", meaning: "学生学习的地方。", words: [
    { word: "学校", pinyin: "xué xiào", meaning: "学生上学的地方。" },
    { word: "校园", pinyin: "xiào yuán", meaning: "学校里面的场地。" },
    { word: "校长", pinyin: "xiào zhǎng", meaning: "学校最大的负责人。" }
  ], sentence: "我们的学校很大。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  师: { text: "师", type: "character", pinyin: "shī", meaning: "教别人知识或技能的人。", words: [
    { word: "老师", pinyin: "lǎo shī", meaning: "在学校教学生的人。" },
    { word: "师父", pinyin: "shī fu", meaning: "传授技艺的人。" },
    { word: "师生", pinyin: "shī shēng", meaning: "老师和学生。" }
  ], sentence: "老师教我们认字。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  友: { text: "友", type: "character", pinyin: "yǒu", meaning: "关系好、常在一起玩的人。", words: [
    { word: "朋友", pinyin: "péng you", meaning: "和自己关系好的人。" },
    { word: "友好", pinyin: "yǒu hǎo", meaning: "像朋友一样亲近、和睦。" },
    { word: "友情", pinyin: "yǒu qíng", meaning: "朋友之间的感情。" }
  ], sentence: "他是我的好朋友。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  测: { text: "测", type: "character", pinyin: "cè", meaning: "用工具或方法来了解、检验。", words: [
    { word: "测量", pinyin: "cè liáng", meaning: "用工具量出大小、长短等。" },
    { word: "测试", pinyin: "cè shì", meaning: "通过题目或操作检验能力。" },
    { word: "猜测", pinyin: "cāi cè", meaning: "根据线索试着想答案。" }
  ], sentence: "我们用尺子测量长度。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  签: { text: "签", type: "character", pinyin: "qiān", meaning: "写下姓名或用来标记的小条、小牌。", words: [
    { word: "标签", pinyin: "biāo qiān", meaning: "写着姓名、名称等信息的小卡片。" },
    { word: "签名", pinyin: "qiān míng", meaning: "写下自己的名字。" },
    { word: "书签", pinyin: "shū qiān", meaning: "夹在书里标记读到哪里的东西。" }
  ], sentence: "每张作品下面都有姓名标签。", source: "day14-revision-d", updatedAt: "2026-07-26" },
  对: { text: "对", type: "character", pinyin: "duì", meaning: "比较两边看是否一致，也表示正确。", words: [
    { word: "核对", pinyin: "hé duì", meaning: "把两边的信息逐项比较，看看是否一致。" },
    { word: "对照", pinyin: "duì zhào", meaning: "拿两个东西比较着看。" },
    { word: "对错", pinyin: "duì cuò", meaning: "正确和错误。" }
  ], sentence: "交作业前要核对姓名。", source: "day14-revision-d", updatedAt: "2026-07-26" },
  秒: { text: "秒", type: "character", pinyin: "miǎo", meaning: "时间单位，60秒是1分钟。", words: [
    { word: "秒针", pinyin: "miǎo zhēn", meaning: "钟表上指示秒的指针。" },
    { word: "分秒", pinyin: "fēn miǎo", meaning: "分钟和秒，表示很短的时间。" },
    { word: "秒表", pinyin: "miǎo biǎo", meaning: "可以精确到秒的计时器。" }
  ], sentence: "一分钟有六十秒。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  确: { text: "确", type: "character", pinyin: "què", meaning: "真实、对的，没有错误。", words: [
    { word: "正确", pinyin: "zhèng què", meaning: "答案或做法是对的。" },
    { word: "确实", pinyin: "què shí", meaning: "真的，不假。" },
    { word: "准确", pinyin: "zhǔn què", meaning: "完全符合要求，没有偏差。" }
  ], sentence: "你的回答很正确。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  容: { text: "容", type: "character", pinyin: "róng", meaning: "装得下，包含；也指脸上的样子。", words: [
    { word: "容易", pinyin: "róng yì", meaning: "做起来不困难。" },
    { word: "笑容", pinyin: "xiào róng", meaning: "脸上高兴的样子。" },
    { word: "容器", pinyin: "róng qì", meaning: "装东西的器具。" }
  ], sentence: "这个箱子能容下很多玩具。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  熟: { text: "熟", type: "character", pinyin: "shú", meaning: "食物加热到可以吃；也指对人或事很了解。", words: [
    { word: "成熟", pinyin: "chéng shú", meaning: "果实长到可以吃；人长大懂事。" },
    { word: "熟悉", pinyin: "shú xī", meaning: "对人或地方很了解。" },
    { word: "熟人", pinyin: "shú rén", meaning: "认识很久的人。" }
  ], sentence: "苹果熟了，红红的真好看。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  危: { text: "危", type: "character", pinyin: "wēi", meaning: "不安全，可能受到伤害或损失。", words: [
    { word: "危险", pinyin: "wēi xiǎn", meaning: "可能让人受伤或出事的。" },
    { word: "危害", pinyin: "wēi hài", meaning: "让东西或人受到伤害。" },
    { word: "危机", pinyin: "wēi jī", meaning: "很困难、很危险的时刻。" }
  ], sentence: "过马路时要注意危险。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  恶: { text: "恶", type: "character", pinyin: "è", meaning: "很坏，让人讨厌或害怕的。", words: [
    { word: "凶恶", pinyin: "xiōng è", meaning: "样子很可怕，不善良。" },
    { word: "恶人", pinyin: "è rén", meaning: "做坏事的人。" },
    { word: "恶劣", pinyin: "è liè", meaning: "很坏，让人不舒服。" }
  ], sentence: "大灰狼很凶恶，想吃小羊。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  易: { text: "易", type: "character", pinyin: "yì", meaning: "做起来不难；也指改变。", words: [
    { word: "容易", pinyin: "róng yì", meaning: "做起来不困难。" },
    { word: "交易", pinyin: "jiāo yì", meaning: "互相交换东西。" },
    { word: "易手", pinyin: "yì shǒu", meaning: "东西从一个人转到另一个人手里。" }
  ], sentence: "这道题很容易，我很快就做完了。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  预: { text: "预", type: "character", pinyin: "yù", meaning: "事先，提前做准备。", words: [
    { word: "预习", pinyin: "yù xí", meaning: "上课前自己先学习。" },
    { word: "预报", pinyin: "yù bào", meaning: "提前告诉将要发生的事情。" },
    { word: "预备", pinyin: "yù bèi", meaning: "提前准备好。" }
  ], sentence: "明天要下雨，天气预报说了。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" },
  境: { text: "境", type: "character", pinyin: "jìng", meaning: "地方，周围的情况。", words: [
    { word: "环境", pinyin: "huán jìng", meaning: "周围的地方和情况。" },
    { word: "边境", pinyin: "biān jìng", meaning: "国家或地区边上的地方。" },
    { word: "处境", pinyin: "chǔ jìng", meaning: "现在的情况，多指困难或好的。" }
  ], sentence: "我们要保护环境，不乱扔垃圾。", source: "deepseek-v4-pro-bulk-v2.5.4", updatedAt: "2026-07-04" }
};

const SAMPLE_TEXT = "今日学习：日、月、水、火。词语：日光、月亮、喝水、火车。短句：今天的日光很温暖。易错：月、水。阅读主题：今日练习。";
const STORAGE_KEY = "hanzi-memory-app-v1";

let state = loadState();
initializeHistoricalRecognitionProfile();
let pendingLearningPackPreview = null;
let currentReadAloud = { key: "", utterance: null, audio: null, button: null };
let currentAdaptiveAudio = { key: "", utterance: null, audio: null, watchdog: null, token: null };
let activeRecording = null;
const artImagePreloadCache = new Map();
const recordingStartPending = new Set();
let breakCountdownTimer = null;
let courseTimerInterval = null;
let courseTimerObserver = null;
let courseTimerObservedKind = "";
let lastCourseTimerHeartbeatWriteAt = 0;
let courseSessionCounter = 0;
let generatedQuestions = [];
let approvedQuestions = [];
let currentQuestionIndex = 0;
let characterPage = 0;
let dictionaryLookupToken = 0;
let dictionarySearchTimer = 0;
let generationInFlight = false;
let englishProgress = loadEnglishProgress();
let englishRouteNotice = "";
let englishLessonLibrary = null;
let englishLessonLibraryLoad = null;
let colorPlanetCatalog = null;
let colorCardRegister = null;
let colorPlanetDataLoad = { status: "idle", ok: false };
let colorReferenceDraft = { status: "idle", previewUrl: "", blob: null, mimeType: "", width: 0, height: 0, imageHash: "", error: "" };
let colorReferenceDbPromise = null;
const colorReferenceObjectUrls = new Map();
const colorReferenceLoadPending = new Set();
let englishLibrary = buildEnglishWordLibrary();
let currentEnglishWord = null;
let englishActionLocked = false;
let englishStoryExampleMatches = [];
let englishStoryExampleIndex = 0;
let englishBlockExampleInFlight = false;
let englishCurrentExampleSentence = "";
let englishRenderedWordId = "";
let englishPage = 0;
let englishVisibleWords = [];
let englishPhoneticVisible = {};
let selectedEnglishCardId = "";
let englishExamplePhoneticsVisible = false;
let englishExampleTranslationVisible = false;
let englishExamplePanelMode = "story";
let englishCurrentBlockExample = null;
let blocksProgress = loadBlocksProgress();
let currentBlockPatternIndex = 0;
let selectedBlockPatternId = localStorage.getItem(ENGLISH_BLOCK_SELECTED_PATTERN_KEY) || "subject_want_to_verb";
let selectedSourceFilter = localStorage.getItem(ENGLISH_BLOCK_SOURCE_FILTER_KEY) || "all_sources";
let currentBlockExerciseType = "ordering";
let blockSourceExamples = [];
let blockSourceExampleIndex = 0;
let blockSourceExamplesVisible = false;
let activeBlockExerciseType = "ordering";
let blockQuestionsPerType = 3;
let blockExerciseBatch = loadLatestBlockExerciseBatch();
let blockExerciseIndex = 0;
let blockExerciseIndexes = {};
let blockGenerating = false;
let blockAnswerState = {};
let blockExerciseError = "";
let patternExampleCount = 3;
let generatedPatternExamples = [];
let generatedPatternExampleIndex = 0;
let generatedPatternExamplesVisible = false;
let currentPatternExampleIndex = 0;
let patternExamplePhoneticsVisible = false;
let patternExampleTranslationVisible = false;
let blockExampleDisplayMode = "default_pattern_example";
let blockExamplesCollapsed = false;
let blockExampleGenerating = false;
let blockExampleTranslationVisible = false;
let blockExampleError = "";
const CONFIGURED_AI_ORIGIN = typeof document !== "undefined"
  ? String(document.querySelector('meta[name="helen-api-origin"]')?.content || "").trim().replace(/\/$/, "")
  : "";
const LOCAL_API_ORIGINS = [
  "http://127.0.0.1:4173",
  "http://localhost:4173"
].filter(Boolean);
const APP_ACCESS_CODE_STORAGE_KEY = "hanzi_app_access_code";
const AI_TIMEOUTS = {
  dailyPractice: 90000,
  englishBlocks: 90000,
  examples: 60000,
  // Luna/Terra Max may spend most of the request budget in visual reasoning.
  // Stay below Vercel's 300s function limit while leaving room for JSON and
  // browser work; a timeout still fails safely and keeps the uploaded image.
  colorReference: 285000
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

document.addEventListener("DOMContentLoaded", () => {
  bindNavigation();
  bindDailyPractice();
  bindDailyCoursePages();
  bindCharacterPractice();
  bindEnglishRecognition();
  bindEnglishBlocks();
  bindDictionarySearch();
  bindSettings();
  bindColorBoardImages();
  loadColorPlanetData();
  keepLegacyHomePanelsHidden();
  showView(getInitialView(), false);
  renderCharacters();
  renderEnglishRecognition();
  renderEnglishBlocks();
  renderTodayDashboard();
  renderPlanetOverview();
  renderPlanetPages();
  renderChineseLesson();
  renderEnglishLesson();
  renderArtLesson();
  renderWordbook();
  renderDictionary();
  renderReport();
  renderLexicalCheck();
  renderLearningPackApiStatus();
  loadBuiltinLearningPack();
  loadEnglishLessonLibrary();
  startCourseTimerTicker();
  window.addEventListener("popstate", () => showView(getInitialView(), false));
  window.addEventListener("hashchange", () => showView(getInitialView(), false));
  bindGlobalKeyboardShortcuts();
});

function bindGlobalKeyboardShortcuts() {
  document.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    const tag = event.target?.tagName?.toLowerCase();
    if (["input", "textarea", "select"].includes(tag) || event.target?.isContentEditable) return;
    const delta = event.key === "ArrowRight" ? 1 : -1;
    if ($("#english")?.classList.contains("active") && englishStoryExampleMatches.length) {
      event.preventDefault();
      moveStoryExample(delta);
      return;
    }
    if ($("#english-blocks")?.classList.contains("active")) {
      if (getCurrentExerciseSetQuestions(activeBlockExerciseType).length > 1) {
        event.preventDefault();
        moveBlockExercise(delta);
      } else if (!blockExamplesCollapsed && getActiveBlockExamples().length > 1) {
        event.preventDefault();
        moveUnifiedBlockExample(delta);
      }
    }
  });
}

function getInitialView() {
  const { view } = parseRouteHash();
  if (view) return view;
  if (isFrozenEnglishPathname(location.pathname)) return "english-planet";
  if (location.pathname.endsWith("/english-recognition") || location.pathname.endsWith("/english-words")) return "word-recognition";
  return "daily";
}

const FROZEN_ENGLISH_ROUTES = new Set(["today-english", "letter-course", "english-blocks"]);
const FROZEN_ENGLISH_PATHNAMES = new Set(["/today-english", "/letter-course", "/english-blocks"]);

function isFrozenEnglishRoute(view) {
  return FROZEN_ENGLISH_ROUTES.has(String(view || "").replace(/^#/, "").split("?")[0]);
}

function isFrozenEnglishPathname(pathname) {
  const value = String(pathname || "");
  return [...FROZEN_ENGLISH_PATHNAMES].some((path) => value === path || value.endsWith(path));
}

function parseRouteHash() {
  const raw = location.hash.replace(/^#/, "");
  if (!raw) return { view: "", date: "", rawView: "", legacy: false };
  const [viewPart, queryPart = ""] = raw.split("?");
  const params = new URLSearchParams(queryPart);
  const view = normalizeStudentRoute(viewPart);
  const date = params.get("date") || "";
  const course = params.get("course") || "";
  return { view, date, course, rawView: viewPart, legacy: view !== viewPart || Boolean(date) || Boolean(course) };
}

function normalizeStudentRoute(view) {
  return {
    "today-chinese": "chinese-course",
    "today-english": "english-planet",
    "today-art": "color-course",
    "letter-course": "english-planet",
    "english-blocks": "english-planet",
    english: "word-recognition",
    "english-recognition": "word-recognition",
    "english-words": "word-recognition"
  }[view] || view;
}

function getDomViewId(view) {
  const normalized = normalizeStudentRoute(view);
  return {
    "chinese-course": "today-chinese",
    "letter-course": "today-english",
    "color-course": "today-art",
    "word-recognition": "english"
  }[normalized] || normalized;
}

function getVisibleRouteForView(view) {
  return normalizeStudentRoute(view);
}

function loadState() {
  const fallback = {
    wordbook: {},
    attempts: {},
    dailyRecords: [],
    settings: {},
    mastery: {},
    chineseRecognition: { version: 2, items: {}, recentlyShownIds: [] },
    dictionaryCache: {},
    learnerChars: {},
    lastLink: "",
    latestLearning: null,
    learningPacks: {},
    learningPackArchive: { version: 1, entries: [], byDate: {} },
    courseProgress: {},
    latestLearningPackId: "",
    selectedLearningPackId: "",
    learningPackSelectionSource: "",
    lastAutoSelectedBuiltinPackId: "",
    selectedEnglishLibraryId: "",
    selectedEnglishLessonId: "",
    selectedEnglishDiagnosticPackId: "",
    englishCourseSource: "",
    lastAutoSelectedEnglishLessonId: "",
    builtinLearningPackLoad: null,
    englishLessonLibraryLoad: null,
    lastLearningPackRaw: "",
    focusTitleOverride: "",
    answerPanelsHidden: false,
    recognitionHistoryVersion: 0
  };
  try {
    const loaded = { ...fallback, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") };
    loaded.chineseRecognition = migrateChineseRecognitionProgress(loaded);
    loaded.learningPacks = { ...(loadStandaloneLearningPacks().packs || {}), ...(loaded.learningPacks || {}) };
    const standalonePacks = loadStandaloneLearningPacks();
    loaded.latestLearningPackId ||= standalonePacks.latestPackId || "";
    loaded.selectedLearningPackId ||= standalonePacks.selectedPackId || loaded.latestLearningPackId || "";
    loaded.selectedEnglishDiagnosticPackId ||= "";
    if (!loaded.selectedEnglishDiagnosticPackId && loaded.learningPacks?.[loaded.selectedLearningPackId]?.data?.english?.diagnostic?.routeDay) {
      loaded.selectedEnglishDiagnosticPackId = loaded.selectedLearningPackId;
    }
    loaded.learningPackSelectionSource ||= standalonePacks.selectionSource || inferLearningPackSelectionSource(loaded);
    loaded.lastAutoSelectedBuiltinPackId ||= standalonePacks.lastAutoSelectedBuiltinPackId || (loaded.learningPackSelectionSource === "auto" ? loaded.selectedLearningPackId || "" : "");
    loaded.learningPackArchive = migrateLearningPackArchive(loaded);
    if (WITHDRAWN_BUILTIN_PACK_IDS.has(loaded.selectedLearningPackId)) loaded.selectedLearningPackId = "";
    if (WITHDRAWN_BUILTIN_PACK_IDS.has(loaded.latestLearningPackId)) loaded.latestLearningPackId = "";
    if (isOxfordLegacyDiagnosticPack(loaded.learningPacks?.[loaded.selectedEnglishDiagnosticPackId]?.data || loaded.learningPacks?.[loaded.selectedEnglishDiagnosticPackId])) {
      // Keep the old record and its courseProgress untouched; only remove the
      // stale current-course pointer so it cannot seed a new profile/lesson.
      loaded.selectedEnglishDiagnosticPackId = "";
      loaded.englishCourseSource = "adaptive_shell";
    }
    loaded.courseProgress = { ...(loadStandaloneCourseProgress().progress || {}), ...(loaded.courseProgress || {}) };
    normalizeStaleCourseRecordingStates(loaded);
    reconcilePersistedCourseTimers(loaded);
    return loaded;
  } catch {
    return fallback;
  }
}

function inferLearningPackSelectionSource(loaded) {
  if (!loaded?.selectedLearningPackId) return "auto";
  if (!loaded.latestLearningPackId || loaded.selectedLearningPackId === loaded.latestLearningPackId) return "auto";
  return "manual";
}

function reconcilePersistedCourseTimers(targetState, now = Date.now()) {
  Object.values(targetState.courseProgress || {}).forEach((progress) => {
    ["chinese", "english", "art"].forEach((course) => reconcileCourseTimerSide(progress?.[course], now, "app_restore"));
  });
}

function reconcileCourseTimerSide(side, now = Date.now(), reason = "app_restore") {
  if (!side) return side;
  const accumulated = clampDuration(Math.max(Number(side.accumulatedMs || 0), Number(side.elapsedMs || 0)));
  const wasRunning = Boolean(side.isRunning || side.runningSince);
  const runningSince = Number(side.runningSince || 0);
  const heartbeat = Number(side.lastHeartbeatAt || 0);
  if (!side.timerStartedAt && (wasRunning || accumulated > 0)) {
    side.timerStartedAt = side.startedAt || new Date(now).toISOString();
  }
  side.timerStartedAt ||= "";
  side.timerModelVersion = Number(side.timerModelVersion || 1);
  side.accumulatedMs = accumulated;
  side.elapsedMs = accumulated;
  if (!wasRunning) {
    side.isRunning = false;
    side.runningSince = null;
    return side;
  }
  if (side.timerModelVersion >= COURSE_TIMER_MODEL_VERSION && isTrustedTimestamp(runningSince, now) && isTrustedTimestamp(heartbeat, now) && heartbeat >= runningSince) {
    const trustedEnd = Math.min(now, heartbeat + COURSE_TIMER_RECOVERY_GRACE_MS);
    side.accumulatedMs = clampDuration(accumulated + Math.max(0, trustedEnd - runningSince));
    side.elapsedMs = side.accumulatedMs;
  }
  side.isRunning = false;
  side.runningSince = null;
  side.lastHeartbeatAt = "";
  side.pausedAt = new Date(now).toISOString();
  side.pauseReason = reason;
  if (!side.finishedAt && side.startedAt) side.sessionStatus = "paused";
  side.timerModelVersion = COURSE_TIMER_MODEL_VERSION;
  Object.values(side.sections || side.steps || {}).forEach((item) => {
    if (!item?.runningSince) return;
    item.elapsedMs = clampDuration(Number(item.elapsedMs || 0));
    item.runningSince = null;
    item.pauseReason = reason;
  });
  return side;
}

function isTrustedTimestamp(value, now = Date.now()) {
  return Number.isFinite(value) && value > 0 && value <= now + 1000;
}

function clampDuration(value) {
  if (!Number.isFinite(value) || value < 0) return 0;
  return Math.min(value, 24 * 60 * 60 * 1000);
}

function normalizeStaleCourseRecordingStates(targetState) {
  const progressMap = targetState.courseProgress || {};
  Object.values(progressMap).forEach((progress) => {
    ["chinese", "english", "art"].forEach((course) => {
      const side = progress?.[course];
      if (!side || !["requesting", "recording", "saving"].includes(side.courseRecordingStatus)) return;
      const activityId = `${course}:course_recording`;
      const clips = Object.values(targetState.recordingClips || {}).filter((clip) => (
        clip.packId === progress.packId &&
        (!side.sessionId || clip.sessionId === side.sessionId) &&
        clip.planetId === course &&
        clip.activityId === activityId &&
        clip.includeInFeedback !== false
      ));
      const hasPersistedChunks = clips.some((clip) => Number(clip.chunkCount || 0) > 0);
      if (hasPersistedChunks) {
        side.courseRecordingStatus = "interrupted";
        side.recordingInterruptionReason ||= "page_reloaded";
        clips.forEach((clip) => {
          if (["countdown", "recording", "paused"].includes(clip.status)) {
            clip.status = "interrupted";
            clip.interruptionReason ||= "page_reloaded";
            clip.endedAt ||= new Date().toISOString();
          }
        });
      } else {
        side.courseRecordingStatus = "idle";
        side.recordingUnavailable = false;
        side.recordingUnavailableReason = "";
      }
    });
  });
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  saveStandaloneLearningPacks(state.learningPacks || {}, state.latestLearningPackId || "");
  saveStandaloneCourseProgress(state.courseProgress || {});
}

function loadStandaloneLearningPacks() {
  try {
    return { version: 1, packs: {}, latestPackId: "", selectedPackId: "", selectionSource: "", lastAutoSelectedBuiltinPackId: "", archive: { version: 1, entries: [], byDate: {} }, ...JSON.parse(localStorage.getItem(LEARNING_PACK_STORAGE_KEY) || "{}") };
  } catch {
    return { version: 1, packs: {}, latestPackId: "", selectedPackId: "", selectionSource: "", lastAutoSelectedBuiltinPackId: "", archive: { version: 1, entries: [], byDate: {} } };
  }
}

function saveStandaloneLearningPacks(packs, latestPackId) {
  localStorage.setItem(LEARNING_PACK_STORAGE_KEY, JSON.stringify({
    version: 1,
    latestPackId,
    selectedPackId: state?.selectedLearningPackId || latestPackId || "",
    selectionSource: state?.learningPackSelectionSource || "",
    lastAutoSelectedBuiltinPackId: state?.lastAutoSelectedBuiltinPackId || "",
    archive: state?.learningPackArchive || { version: 1, entries: [], byDate: {} },
    packs
  }));
}

function migrateLearningPackArchive(loaded) {
  const existing = loaded.learningPackArchive?.version ? loaded.learningPackArchive : loadStandaloneLearningPacks().archive;
  const archive = {
    version: 1,
    entries: Array.isArray(existing?.entries) ? existing.entries : [],
    byDate: existing?.byDate && typeof existing.byDate === "object" ? existing.byDate : {}
  };
  Object.values(loaded.learningPacks || {}).forEach((record) => {
    const pack = record?.data || record;
    if (!pack?.packId || !pack?.date) return;
    upsertLearningPackArchiveEntry(archive, {
      date: pack.date,
      packId: pack.packId,
      title: pack.title || record.title || "",
      schemaVersion: pack.schemaVersion || record.schemaVersion || "",
      availableSubjects: getPackAvailableSubjects(pack),
      publishedAt: record.importedAt || record.updatedAt || ""
    });
  });
  return archive;
}

function upsertLearningPackArchiveEntry(archive, entry) {
  archive.entries ||= [];
  archive.byDate ||= {};
  const normalized = {
    date: entry.date,
    packId: entry.packId,
    title: entry.title || "",
    availableSubjects: entry.availableSubjects || [],
    schemaVersion: entry.schemaVersion || "",
    publishedAt: entry.publishedAt || "",
    lifecycle: entry.lifecycle || "",
    visibility: entry.visibility || ""
  };
  const index = archive.entries.findIndex((item) => item.packId === normalized.packId);
  if (index >= 0) archive.entries[index] = { ...archive.entries[index], ...normalized };
  else archive.entries.push(normalized);
  archive.entries.sort((a, b) =>
    String(a.date).localeCompare(String(b.date)) ||
    String(b.publishedAt || "").localeCompare(String(a.publishedAt || "")) ||
    String(b.packId || "").localeCompare(String(a.packId || ""))
  );
  archive.byDate = archive.entries.reduce((map, item) => {
    if (!item.date || !item.packId) return map;
    map[item.date] ||= [];
    if (!map[item.date].includes(item.packId)) map[item.date].push(item.packId);
    return map;
  }, {});
}

function loadStandaloneCourseProgress() {
  try {
    return { version: 1, progress: {}, ...JSON.parse(localStorage.getItem(COURSE_PROGRESS_STORAGE_KEY) || "{}") };
  } catch {
    return { version: 1, progress: {} };
  }
}

function saveStandaloneCourseProgress(progress) {
  localStorage.setItem(COURSE_PROGRESS_STORAGE_KEY, JSON.stringify({
    version: 1,
    progress
  }));
}

function migrateChineseRecognitionProgress(loaded) {
  const existing = loaded.chineseRecognition;
  if (existing?.version === 2 && existing.items) {
    return {
      version: 2,
      items: existing.items,
      recentlyShownIds: Array.isArray(existing.recentlyShownIds) ? existing.recentlyShownIds.slice(0, 5) : []
    };
  }

  const items = {};
  Object.entries(loaded.mastery || {}).forEach(([char, value]) => {
    const level = Math.max(0, Number(value?.level || 0));
    items[`char:${char}`] = {
      ...getProgressDefaults(`char:${char}`),
      seenCount: level,
      masteryCount: level,
      lastSeenAt: value?.updatedAt ? new Date(value.updatedAt).getTime() : null,
      lastResult: level > 0 ? "mastered" : null,
      recentResults: Array(Math.min(level, 3)).fill("mastered")
    };
  });

  return { version: 2, items, recentlyShownIds: [] };
}

function getProgressDefaults(itemId) {
  return {
    itemId,
    seenCount: 0,
    masteryCount: 0,
    unsureCount: 0,
    unknownCount: 0,
    skipCount: 0,
    hintCount: 0,
    lastSeenAt: null,
    lastResult: null,
    recentResults: []
  };
}

function normalizeProgress(progress, itemId) {
  return {
    ...getProgressDefaults(itemId),
    ...(progress || {}),
    itemId,
    recentResults: Array.isArray(progress?.recentResults) ? progress.recentResults.slice(-8) : []
  };
}

function updateRecognitionProgress(progressMap, itemId, result) {
  const progress = normalizeProgress(progressMap[itemId], itemId);
  progress.seenCount += result === "skipped" ? 0 : 1;
  progress.lastSeenAt = Date.now();
  progress.lastResult = result;
  progress.recentResults = [...progress.recentResults.slice(-7), result];

  if (result === "unknown") {
    progress.unknownCount += 1;
    progress.masteryCount = Math.max(0, progress.masteryCount - 1);
  } else if (result === "unsure") {
    progress.unsureCount += 1;
  } else if (result === "mastered") {
    progress.masteryCount += 1;
  } else if (result === "skipped") {
    progress.skipCount += 1;
  }

  progressMap[itemId] = progress;
  return progress;
}

function weightedRandomSelect(items, progressMap, recentlyShownIds, weightFn) {
  if (!items.length) return null;
  let candidates = items.filter((item) => !recentlyShownIds.includes(item.id));
  if (candidates.length < Math.min(4, items.length)) candidates = items;
  const weighted = candidates.map((item) => {
    const progress = normalizeProgress(progressMap[item.id], item.id);
    const weight = Number(weightFn(item, progress, recentlyShownIds));
    return { item, weight: Number.isFinite(weight) && weight > 0 ? weight : 0.001 };
  });
  const total = weighted.reduce((sum, entry) => sum + entry.weight, 0);
  if (!Number.isFinite(total) || total <= 0) return candidates[0];
  let pick = Math.random() * total;
  for (const entry of weighted) {
    pick -= entry.weight;
    if (pick <= 0) return entry.item;
  }
  return weighted.at(-1)?.item || candidates[0];
}

function pushRecent(queue, itemId, limit = 5) {
  return [itemId, ...(queue || []).filter((id) => id !== itemId)].slice(0, limit);
}

function bindNavigation() {
  $$(".nav a").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      navigateToView(link.dataset.view);
    });
  });
  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-go-view]");
    if (!target) return;
    event.preventDefault();
    if (target.dataset.englishEntry === "wordbook") {
      openEnglishWordbook(target.dataset.englishScope);
      return;
    }
    if (target.dataset.englishEntry === "recognition") {
      openEnglishRecognition();
      return;
    }
    if (target.dataset.homeCourseKind) {
      openPlanetHomeCourse(target.dataset.homeCourseKind, target.dataset.homeCourseId, target.dataset.goView);
      return;
    }
    navigateToView(target.dataset.goView);
  });
  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-route-back]");
    if (!target) return;
    event.preventDefault();
    showView(getRouteBackTarget(target, getActiveView()));
  });
  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-pack-date], [data-date-nav]");
    if (!target) return;
    event.preventDefault();
    if (target.dataset.packDate) selectLearningPackDate(target.dataset.packDate);
    if (target.dataset.dateNav) selectRelativeLearningDate(target.dataset.dateNav);
  });
  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-course-pack], [data-course-sequence-nav]");
    if (!target) return;
    event.preventDefault();
    const kind = target.dataset.courseKind || getActiveCourseKind() || "chinese";
    if (target.dataset.coursePack) selectLearningCoursePack(target.dataset.coursePack, true, kind);
    if (target.dataset.courseSequenceNav) selectRelativeLearningCourse(target.dataset.courseSequenceNav, kind);
  });
  document.addEventListener("change", (event) => {
    const target = event.target;
    if (!target.matches?.("[data-course-pack-select]")) return;
    selectLearningCoursePack(target.value, true, target.dataset.courseKind || "chinese");
  });
}

function navigateToView(view) {
  const normalized = normalizeStudentRoute(view);
  if (normalized === "chinese-course" && selectLatestLearningPackForPrimaryCourse()) return;
  if (normalized === "letter-course" && selectPrimaryAdaptiveEnglishCourseForPrimaryCourse()) return;
  if (normalized === "color-course") {
    normalizeColorPrimaryEntryState();
    // A stale static catalog selection must never be the primary route. A
    // generated reference course may still be opened directly when one exists.
    const colorState = getColorPlanetState();
    const generated = getGeneratedColorCourses();
    const activeGenerated = generated.find((course) => course.courseId === colorState.activeCourseId) ||
      generated.find((course) => course.courseId === colorState.selectedCourseId);
    if (activeGenerated) {
      colorState.activeCourseId = activeGenerated.courseId;
      colorState.selectedCourseId = activeGenerated.courseId;
      saveState();
      showView("color-course");
    } else {
      showView("color-work-choice");
    }
    return;
  }
  showView(view);
}

function selectLatestAdaptiveEnglishCourseForPrimaryCourse() {
  const latest = getLearningCourseSequence("english").at(-1);
  state.englishPrimaryEntryPending = false;
  if (latest) {
    state.selectedEnglishDiagnosticPackId = latest.packId;
    // Mark the explicit history action as a temporary manual pin so the
    // primary-entry guard does not immediately replace it with D01.
    state.learningPackSelectionSource = "manual";
    state.englishCourseSource = "adaptive";
  }
  ensureAdaptiveEnglishPrimaryCourse();
  showView("letter-course", true, { skipRouteDateSelection: true });
  if (latest) {
    state.learningPackSelectionSource = "auto";
    saveState();
  }
  return true;
}

// The primary Letter Planet entry starts at the first unfinished diagnostic
// day (or an in-progress day), not at the last item in a preloaded D01–D14
// sequence.  "Latest" remains an explicit action from the history switcher.
function selectPrimaryAdaptiveEnglishCourseForPrimaryCourse() {
  state.englishPrimaryEntryPending = true;
  if (!getLearningCourseSequence("english").length) {
    // The initial route can render before the bundled D01–D14 sequence has
    // finished importing. Keep the primary entry on the adaptive shell so an
    // old Story 3 selection cannot flash as today's course.
    state.englishCourseSource = ADAPTIVE_ENGLISH_SHELL_SOURCE;
    state.selectedEnglishLessonId = "";
    state.learningPackSelectionSource = "auto";
    saveState();
    showView("letter-course", true, { skipRouteDateSelection: true });
    return true;
  }
  ensureAdaptiveEnglishPrimaryCourse();
  state.englishPrimaryEntryPending = false;
  saveState();
  showView("letter-course", true, { skipRouteDateSelection: true });
  return true;
}

function ensureAdaptiveEnglishPrimaryCourse() {
  const sequence = getLearningCourseSequence("english");
  if (!sequence.length) {
    // A legacy D01–D14 pointer can survive in an older browser even though
    // those packs are now read-only and excluded from the active sequence.
    // Clear the pointer whenever the sequence is empty so the primary entry
    // cannot render or flash the withdrawn last day before the shell guard.
    if (state.selectedEnglishDiagnosticPackId) {
      state.selectedEnglishDiagnosticPackId = "";
      state.lastAutoSelectedEnglishLessonId = "";
      state.englishPrimaryEntryPending = false;
      saveState();
    }
    if (state.englishCourseSource === "library" || state.englishCourseSource !== ADAPTIVE_ENGLISH_SHELL_SOURCE) {
      state.englishCourseSource = ADAPTIVE_ENGLISH_SHELL_SOURCE;
      saveState();
    }
    return false;
  }
  if (state.englishCourseSource === "library" && state.selectedEnglishLessonId) return false;
  const manualSelection = state.englishCourseSource === "adaptive" && Boolean(state.selectedEnglishDiagnosticPackId) && state.learningPackSelectionSource === "manual";
  const selected = manualSelection
    ? sequence.find((entry) => entry.packId === state.selectedEnglishDiagnosticPackId)
    : sequence.find((entry) => {
      const side = state.courseProgress?.[entry.packId]?.english || {};
      return side.startedAt && !side.finishedAt;
    }) || sequence.find((entry) => {
      const side = state.courseProgress?.[entry.packId]?.english || {};
      return !side.finishedAt;
    }) || sequence[0];
  const resolved = selected || sequence.find((entry) => {
    const side = state.courseProgress?.[entry.packId]?.english || {};
    return side.startedAt && !side.finishedAt;
  }) || sequence.find((entry) => !state.courseProgress?.[entry.packId]?.english?.finishedAt) || sequence[0];
  const keepManualSelection = Boolean(manualSelection && selected);
  let changed = false;
  if (!resolved || !isAdaptiveEnglishPack(resolved.pack)) {
    // A clean browser may not yet have today's adaptive pack. Keep the
    // approved adaptive shell visible instead of silently reopening Story 3;
    // the historical library remains available through its explicit switch.
    if (state.englishCourseSource !== ADAPTIVE_ENGLISH_SHELL_SOURCE) {
      state.englishCourseSource = ADAPTIVE_ENGLISH_SHELL_SOURCE;
      changed = true;
    }
  } else {
    if (state.selectedEnglishDiagnosticPackId !== resolved.packId) {
      state.selectedEnglishDiagnosticPackId = resolved.packId;
      changed = true;
    }
    const selectionSource = keepManualSelection ? "manual" : "auto";
    if (state.learningPackSelectionSource !== selectionSource) {
      state.learningPackSelectionSource = selectionSource;
      changed = true;
    }
    if (state.englishCourseSource !== "adaptive") {
      state.englishCourseSource = "adaptive";
      changed = true;
    }
    if (!keepManualSelection && state.lastAutoSelectedEnglishLessonId !== resolved.packId) {
      state.lastAutoSelectedEnglishLessonId = resolved.packId;
      changed = true;
    }
  }
  if (changed) saveState();
  return Boolean(resolved && isAdaptiveEnglishPack(resolved.pack));
}

function openPlanetHomeCourse(kind, courseId, view) {
  if (kind === "english") {
    // The daily card is retained as a planet summary, but frozen courses must
    // never become an implicit selection or revive a historical lesson.
    showView("english-planet", true, { skipRouteDateSelection: true });
    return true;
  } else if (kind === "art") {
    // Legacy home cards may still carry a daily/static course id. Route them
    // to the reference workspace instead of reviving a withdrawn static card.
    normalizeColorPrimaryEntryState();
    showView("color-work-choice", true, { skipRouteDateSelection: true });
    return;
  } else if (courseId && WITHDRAWN_BUILTIN_PACK_IDS.has(courseId)) {
    const fallback = getLearningCourseSequence("chinese").at(-1);
    state.selectedLearningPackId = fallback?.packId || "";
    state.learningPackSelectionSource = "auto";
  } else if (courseId && state.learningPacks?.[courseId]) {
    state.selectedLearningPackId = courseId;
    state.learningPackSelectionSource = "manual";
  }
  saveState();
  showView(view, true, { skipRouteDateSelection: true });
}

function showView(view, updateHash = true, options = {}) {
  let visibleRoute = normalizeStudentRoute(view);
  const routeBeforeRender = parseRouteHash();
  const requestedRoute = String(view || "").replace(/^#/, "").split("?")[0];
  const frozenEnglishRoute = isFrozenEnglishRoute(requestedRoute) ||
    isFrozenEnglishRoute(routeBeforeRender.rawView) ||
    isFrozenEnglishPathname(location.pathname);
  if (frozenEnglishRoute) {
    englishRouteNotice = "英语课程与积木英语已暂时下架，已返回字母星球。";
  } else if (["word-recognition", "learning-records"].includes(visibleRoute)) {
    englishRouteNotice = "";
  }
  // A direct #color-course link can point at a withdrawn static lesson saved
  // by an older build. Only a locally generated reference course may open the
  // lesson view; otherwise normalize the link to the reference workspace.
  if (visibleRoute === "color-course") {
    normalizeColorPrimaryEntryState();
    const colorState = getColorPlanetState();
    const generated = getGeneratedColorCourses();
    const activeGenerated = generated.find((course) => course.courseId === colorState.activeCourseId) ||
      generated.find((course) => course.courseId === colorState.selectedCourseId);
    if (!activeGenerated) {
      visibleRoute = "color-work-choice";
    } else if (colorState.activeCourseId !== activeGenerated.courseId || colorState.selectedCourseId !== activeGenerated.courseId) {
      colorState.activeCourseId = activeGenerated.courseId;
      colorState.selectedCourseId = activeGenerated.courseId;
      saveState();
    }
  }
  const domView = getDomViewId(visibleRoute);
  const target = $(`#${domView}`) ? domView : "daily";
  const historyMode = typeof updateHash === "string" ? updateHash : updateHash ? "push" : "none";
  if (!options.skipRouteDateSelection && !frozenEnglishRoute) applyRouteDateSelection();
  if (!options.skipRouteDateSelection && !frozenEnglishRoute) applyRouteCourseSelection();
  stopReadAloud();
  if (target !== "english" && "speechSynthesis" in window) speechSynthesis.cancel();
  if (!["english", "english-blocks"].includes(target)) resetExampleDisplayState();
  const activeNavView = getTopNavigationView(target);
  $$(".nav a").forEach((item) => item.classList.toggle("active", item.dataset.view === activeNavView));
  $$(".view").forEach((section) => section.classList.toggle("active", section.id === target));
  if (target === "daily") renderTodayDashboard();
  if (target === "daily") renderPlanetOverview();
  if (["chinese-planet", "english-planet", "art-planet"].includes(target)) renderPlanetPages();
  if (target === "today-chinese") renderChineseLesson();
  if (target === "today-english") renderEnglishLesson();
  if (target === "english") renderEnglishRecognition();
  if (target === "today-art") renderArtLesson();
  if (target === "learning-records") renderEnglishLearningRecords();
  if (target === "color-work-choice") renderColorWorkChoice();
  if (target === "color-foundation") renderColorFoundation();
  if (target === "color-gallery") renderColorGallery();
  if (target === "color-materials") renderColorMaterials();
  if (target === "parent") {
    renderReport();
    renderRecordingLibrary();
    renderLearningPackApiStatus();
  }
  updateRouteBackButtons(target);
  scheduleBreakCountdown();
  updateCourseTimerUi();
  if (historyMode !== "none") updateBrowserRoute(target, historyMode);
  else {
    const route = parseRouteHash();
    if (frozenEnglishRoute || isFrozenEnglishPathname(location.pathname)) {
      updateBrowserRoute("english-planet", "replace");
    } else if (route.legacy) {
      if (getDomViewId(route.view) === target) updateBrowserRoute(target, "replace");
    }
  }
}

function getActiveView() {
  return $(".view.active")?.id || getInitialView();
}

function getTopNavigationView(view) {
  const parent = getParentView(view);
  return parent === "daily" ? view : parent;
}

function getParentView(view) {
  const parents = {
    "today-chinese": "chinese-planet",
    "today-english": "english-planet",
    "today-art": "art-planet",
    "letter-course": "english-planet",
    characters: "chinese-planet",
    wordbook: "chinese-planet",
    dictionary: "chinese-planet",
    english: "english-planet",
    "word-recognition": "english-planet",
    "english-blocks": "english-planet",
    "learning-records": "english-planet",
    "color-work-choice": "art-planet",
    "color-foundation": "art-planet",
    "color-gallery": "art-planet",
    "color-materials": "art-planet",
    "chinese-planet": "daily",
    "english-planet": "daily",
    "art-planet": "daily"
  };
  return parents[view] || "daily";
}

function getRouteBackTarget(button, activeView) {
  const explicitTarget = normalizeStudentRoute(button?.dataset?.routeBack || "");
  return explicitTarget && explicitTarget !== "daily"
    ? getDomViewId(explicitTarget)
    : getParentView(activeView);
}

function updateRouteBackButtons(activeView) {
  $$("[data-route-back]").forEach((button) => {
    if (button.dataset.routeBack === "color-work-choice") {
      button.setAttribute("aria-label", "返回参考图课程");
      return;
    }
    const section = button.closest(".view");
    const parent = getParentView(section?.id || activeView);
    const labels = {
      daily: "返回学习星系",
      "chinese-planet": "返回中文星球",
      "english-planet": "返回字母星球",
      "art-planet": "返回颜色星球"
    };
    button.setAttribute("aria-label", labels[parent] || "返回上一层");
  });
}

function updateBrowserRoute(target, historyMode = "push") {
  const visibleRoute = getVisibleRouteForView(target);
  const query = visibleRoute === "letter-course" && state.selectedEnglishDiagnosticPackId
    ? `?course=${encodeURIComponent(state.selectedEnglishDiagnosticPackId)}`
    : "";
  const hash = `#${visibleRoute}${query}`;
  if (location.hash === hash) return;
  const method = historyMode === "replace" ? "replaceState" : "pushState";
  history[method]({ view: target }, "", hash);
}

function applyRouteDateSelection() {
  const { date } = parseRouteHash();
  if (!date) return;
  const packId = getPackIdForDate(date);
  if (packId && packId !== state.selectedLearningPackId) {
    state.selectedLearningPackId = packId;
    state.learningPackSelectionSource = "manual";
    saveState();
    return;
  }
  const withdrawnDate = !packId && (WITHDRAWN_BUILTIN_PACK_DATES.has(date) ||
    (state.learningPackArchive?.entries || []).some((entry) => entry.date === date && WITHDRAWN_BUILTIN_PACK_IDS.has(entry.packId)) ||
    Object.values(state.learningPacks || {}).some((record) => WITHDRAWN_BUILTIN_PACK_IDS.has(record?.packId) && (record?.date || record?.data?.date) === date));
  if (withdrawnDate) {
    const fallback = getLatestAvailableChinesePackId();
    state.selectedLearningPackId = fallback;
    state.learningPackSelectionSource = "auto";
    saveState();
    updateBrowserRoute("chinese-course", "replace");
  }
}

function applyRouteCourseSelection() {
  const { view, course } = parseRouteHash();
  if (view !== "letter-course") return;
  if (!course) return;
  const entry = getLearningCourseSequence("english").find((item) => item.packId === course);
  if (!entry) return;
  if (state.selectedEnglishDiagnosticPackId !== entry.packId || state.englishCourseSource !== "adaptive") {
    state.selectedEnglishDiagnosticPackId = entry.packId;
    state.englishCourseSource = "adaptive";
    state.learningPackSelectionSource = "manual";
    saveState();
  }
}

function selectRelativeLearningDate(direction) {
  const dates = getLearningPackDates();
  if (!dates.length) return false;
  const currentDate = getSelectedLearningPack()?.date || dates.at(-1);
  let index = Math.max(0, dates.indexOf(currentDate));
  if (direction === "prev") index = Math.max(0, index - 1);
  if (direction === "next") index = Math.min(dates.length - 1, index + 1);
  if (direction === "today") {
    const today = getShanghaiDateString();
    index = dates.includes(today) ? dates.indexOf(today) : dates.length - 1;
  }
  return selectLearningPackDate(dates[index]);
}

function getShanghaiDateString(date = new Date()) {
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

function bindDailyPractice() {
  $("#pastePackBtn")?.addEventListener("click", pasteLearningPack);
  $("#learningPackFile")?.addEventListener("change", loadLearningPackFile);
  $("#parsePackBtn")?.addEventListener("click", checkAndImportLearningPack);
  $("#confirmPackBtn")?.addEventListener("click", confirmLearningPackImport);
  $("#lastPracticeBtn")?.addEventListener("click", showLastPractice);
  $("#approveBtn")?.addEventListener("click", approvePractice);
  $("#regenerateBtn")?.addEventListener("click", () => generatePracticeFromLatestPack());
  $("#confirmFocusBtn")?.addEventListener("click", confirmFocusItems);
  $("#correctBtn")?.addEventListener("click", () => answerCurrent("correct"));
  $("#hesitatedBtn")?.addEventListener("click", () => answerCurrent("hesitated"));
  $("#wrongBtn")?.addEventListener("click", () => answerCurrent("wrong"));
  $("#toggleFocusBtn")?.addEventListener("click", () => toggleAnswerPanel("focus"));
  $("#toggleReviewBtn")?.addEventListener("click", () => toggleAnswerPanel("review"));
  $$(".pack-next-actions [data-go-view]").forEach((button) => {
    button.addEventListener("click", () => showView(button.dataset.goView));
  });
  $("[data-start-daily-practice]")?.addEventListener("click", () => {
    if (!generatedQuestions.length) generatePracticeFromLatestPack();
    approvePractice();
  });
  applyAnswerPanelVisibility();
}

function bindDailyCoursePages() {
  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-course-session-start], [data-course-session-reset], [data-course-start], [data-course-pause-item], [data-course-complete], [data-course-pause], [data-course-end], [data-course-result], [data-course-toggle-answer], [data-course-choice], [data-chinese-oral-concept], [data-reading-char], [data-break-start], [data-break-end], [data-english-app-complete], [data-english-lesson-nav], [data-english-adaptive-nav], [data-english-adaptive-option], [data-english-adaptive-next], [data-english-adaptive-hint], [data-adaptive-audio-play], [data-letter-task-nav], [data-letter-task-option], [data-letter-task-hint], [data-letter-task-audio], [data-letter-task-local-speech], [data-english-history-library], [data-english-adaptive-home], [data-art-audio], [data-art-hint], [data-art-image-open], [data-art-image-retry], [data-art-lightbox-close], [data-read-aloud], [data-course-recording-action], [data-recording-action], [data-recording-consent], [data-recording-play], [data-recording-delete], [data-english-mode], [data-course-reset-blocks], [data-course-block], [data-course-submit-blocks], [data-copy-feedback], [data-feedback-copy], [data-color-data-retry], [data-color-reference-clear], [data-color-reference-generate], [data-color-course-select], [data-color-course-reselect], [data-color-course-start], [data-color-step-jump], [data-color-step-complete], [data-color-step-nav], [data-color-course-complete], [data-color-foundation-toggle], [data-color-foundation-step], [data-color-size-preset], [data-color-palette-choice], [data-color-overlay-toggle], [data-color-dimensions-toggle]");
    if (!target) return;
    if (target.dataset.courseSessionStart) startCourseSession(target.dataset.courseSessionStart);
    if (target.dataset.courseSessionReset) resetCourseSession(target.dataset.courseSessionReset);
    if (target.dataset.courseStart) startCourseItem(target.dataset.courseStart);
    if (target.dataset.coursePauseItem) pauseCourseItem(target.dataset.coursePauseItem);
    if (target.dataset.courseComplete) completeCourseItem(target.dataset.courseComplete);
    if (target.dataset.coursePause) pauseCourse(target.dataset.coursePause);
    if (target.dataset.courseEnd) endCourse(target.dataset.courseEnd);
    if (target.dataset.courseResult) setCourseItemResult(target.dataset.courseResult, target.dataset.resultValue, target.dataset.hintLevel);
    if (target.dataset.courseToggleAnswer) toggleCourseAnswer(target);
    if (target.dataset.courseChoice) selectCourseChoice(target);
    if (target.dataset.chineseOralConcept) toggleChineseOralConcept(target);
    if (target.dataset.readingChar) toggleReadingCharacter(target);
    if (target.dataset.breakStart) startBreak(target.dataset.breakStart, Number(target.dataset.breakMinutes || 5));
    if (target.dataset.breakEnd) endBreak(target.dataset.breakEnd, "manual");
  if (target.dataset.englishAppComplete) completeEnglishAppStage(target.dataset.englishAppComplete);
  if (target.dataset.englishLessonNav) selectRelativeEnglishLesson(target.dataset.englishLessonNav);
  if (target.dataset.englishAdaptiveNav) setAdaptiveEnglishActivity(Number(target.dataset.englishAdaptiveNav));
  if (target.dataset.englishAdaptiveNext) setAdaptiveEnglishActivity(Number(target.dataset.englishAdaptiveNext));
  if (target.dataset.englishAdaptiveOption) selectAdaptiveEnglishOption(target);
  if (target.dataset.englishAdaptiveHint) revealAdaptiveEnglishHint(target.dataset.englishAdaptiveHint);
  if (target.dataset.adaptiveAudioPlay) playAdaptiveAudio(target.dataset.adaptiveAudioPlay);
  if (target.dataset.letterTaskNav !== undefined) setLetterPlanetTaskActivity(Number(target.dataset.letterTaskNav));
  if (target.dataset.letterTaskOption) selectLetterPlanetTaskOption(target);
  if (target.dataset.letterTaskHint) revealLetterPlanetTaskHint(target.dataset.letterTaskHint);
  if (target.dataset.letterTaskAudio) playLetterPlanetTaskAudio(target.dataset.letterTaskAudio);
  if (target.dataset.letterTaskLocalSpeech) playLetterPlanetTaskLocalSpeech(target.dataset.letterTaskLocalSpeech);
  if (target.dataset.englishHistoryLibrary) openEnglishHistoryLibrary();
  if (target.dataset.englishAdaptiveHome) openEnglishAdaptiveHome();
  if (target.dataset.artAudio) playArtNarration(target);
  if (target.dataset.artHint) revealArtHint(target);
  if (target.dataset.artImageRetry) retryArtImage(target);
  if (target.dataset.artImageOpen) openArtImageLightbox(target.dataset.artImageOpen, target.dataset.artImageAlt || "步骤图");
    if (target.dataset.artLightboxClose) closeArtImageLightbox();
    if (target.dataset.readAloud) toggleReadAloud(target);
    if (target.dataset.courseRecordingAction) handleCourseRecordingAction(target);
    if (target.dataset.recordingAction) handleRecordingAction(target);
    if (target.dataset.recordingConsent) setRecordingConsent(target.dataset.recordingConsent, target.dataset.consentValue);
    if (target.dataset.recordingPlay) playRecordingClip(target.dataset.recordingPlay);
    if (target.dataset.recordingDelete) deleteRecordingClip(target.dataset.recordingDelete);
    if (target.dataset.englishMode) setEnglishCourseMode(target.dataset.englishMode);
    if (target.dataset.courseResetBlocks) resetCourseBlocks(target.dataset.courseResetBlocks);
    if (target.dataset.courseBlock) selectCourseBlock(target);
    if (target.dataset.courseSubmitBlocks) submitCourseBlocks(target.dataset.courseSubmitBlocks);
    if (target.dataset.copyFeedback || target.dataset.feedbackCopy) copyFeedbackPackage();
    if (target.dataset.colorDataRetry) loadColorPlanetData();
    if (target.hasAttribute("data-color-reference-clear")) resetColorReferenceDraft();
    if (target.hasAttribute("data-color-reference-generate")) generateColorReferenceCourse();
    if (target.dataset.colorCourseSelect) selectColorCourse(target.dataset.colorCourseSelect);
    if (target.dataset.colorCourseReselect) reselectColorCourse();
    if (target.dataset.colorCourseStart) startColorCourse(target.dataset.colorCourseStart);
    if (target.dataset.colorStepJump !== undefined) setColorCourseStep(target.dataset.colorCourseId, Number(target.dataset.colorStepJump));
    if (target.dataset.colorStepComplete) completeColorCourseStep(target.dataset.colorCourseId, target.dataset.colorStepComplete);
    if (target.dataset.colorStepNav) {
      const ui = getColorCourseUi(target.dataset.colorCourseId);
      setColorCourseStep(target.dataset.colorCourseId, Number(ui.currentStepIndex || 0) + Number(target.dataset.colorStepNav || 0));
    }
    if (target.dataset.colorCourseComplete) completeColorCourse(target.dataset.colorCourseComplete);
    if (target.dataset.colorFoundationToggle) toggleColorFoundation(target.dataset.colorFoundationToggle);
    if (target.dataset.colorFoundationStep) completeColorFoundationStep(target.dataset.colorFoundationStep, target.dataset.colorFoundationStepId);
    if (target.dataset.colorSizePreset) selectGeneratedColorSize(target.dataset.colorCourseId, target.dataset.colorSizePreset);
    if (target.dataset.colorPaletteChoice) selectGeneratedColorPalette(target.dataset.colorCourseId, target.dataset.colorPaletteTarget, target.dataset.colorPaletteChoice);
    if (target.hasAttribute("data-color-overlay-toggle")) toggleGeneratedColorOverlay(target.dataset.colorCourseId);
    if (target.hasAttribute("data-color-dimensions-toggle")) toggleGeneratedColorDimensions(target.dataset.colorCourseId);
  });
  document.addEventListener("load", handleArtImageLoad, true);
  document.addEventListener("error", handleArtImageError, true);
  document.addEventListener("keydown", (event) => {
    const target = event.target.closest?.("[data-reading-char]");
    if (!target || !["Enter", " "].includes(event.key)) return;
    event.preventDefault();
    toggleReadingCharacter(target);
  });
  $("#copyFeedbackBtn")?.addEventListener("click", () => copyFeedbackPackage());
  $("#downloadFeedbackBtn")?.addEventListener("click", downloadFeedbackPackage);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      pauseAllRunningCourseTimers("page_hidden", { skipRecording: true });
      interruptActiveRecording("page_hidden");
    }
  });
  window.addEventListener("pagehide", () => {
    pauseAllRunningCourseTimers("pagehide", { skipRecording: true });
    interruptActiveRecording("pagehide");
  });
  document.addEventListener("change", (event) => {
    const target = event.target;
    if (target.matches?.("[data-color-reference-input]")) {
      const file = target.files?.[0];
      if (file) selectColorReferenceFile(file);
      target.value = "";
    }
    if (target.matches?.("[data-color-reference-setting]")) {
      setColorReferenceSetting(target.dataset.colorReferenceSetting, target.value);
    }
    if (target.matches?.("[data-course-ease], [data-course-hardest], [data-course-audio], [data-course-note]")) {
      updateCourseFeedbackField(target);
    }
    if (target.matches?.("[data-english-library-select]")) {
      selectEnglishLibraryLesson(target.value);
    }
  });
  document.addEventListener("dragover", (event) => {
    const dropzone = event.target.closest?.("[data-color-reference-dropzone]");
    if (!dropzone || colorReferenceDraft.status === "preparing" || colorReferenceDraft.status === "analyzing") return;
    event.preventDefault();
    dropzone.classList.add("is-dragging");
  });
  document.addEventListener("dragleave", (event) => {
    const dropzone = event.target.closest?.("[data-color-reference-dropzone]");
    if (dropzone && !dropzone.contains(event.relatedTarget)) dropzone.classList.remove("is-dragging");
  });
  document.addEventListener("drop", (event) => {
    const dropzone = event.target.closest?.("[data-color-reference-dropzone]");
    if (!dropzone || colorReferenceDraft.status === "preparing" || colorReferenceDraft.status === "analyzing") return;
    event.preventDefault();
    dropzone.classList.remove("is-dragging");
    const file = event.dataTransfer?.files?.[0];
    if (file) selectColorReferenceFile(file);
  });
  document.addEventListener("input", (event) => {
    const target = event.target;
    if (target.matches?.("[data-adaptive-writing]")) {
      updateAdaptiveWritingAnswer(target);
      return;
    }
    if (target.matches?.("[data-letter-task-writing]")) {
      updateLetterPlanetTaskWritingAnswer(target);
      return;
    }
    if (target.matches?.("[data-color-material-search]")) setColorMaterialSearch(target.value);
  });
}

function bindCharacterPractice() {
  $("#firstCharactersBtn").addEventListener("click", () => {
    characterPage = 0;
    renderCharacters();
  });
  $("#prevCharactersBtn").addEventListener("click", () => {
    const total = getCharacterLibrary().length;
    const pageSize = getCharacterPageSize();
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    characterPage = (characterPage - 1 + totalPages) % totalPages;
    renderCharacters();
  });
  $("#refreshCharactersBtn").addEventListener("click", () => {
    const total = getCharacterLibrary().length;
    const pageSize = getCharacterPageSize();
    characterPage = (characterPage + 1) % Math.max(1, Math.ceil(total / pageSize));
    renderCharacters();
  });

  document.addEventListener("click", async (event) => {
    const target = event.target.closest("[data-reveal], [data-detail], [data-words], [data-star], [data-pinyin-speak], [data-question-prev], [data-question-next], [data-reference], [data-choice], [data-master-char], [data-chinese-result]");
    if (!target) return;

    if (target.dataset.pinyinSpeak) speak(target.dataset.pinyinSpeak);
    if (target.dataset.questionPrev) moveQuestion(-1);
    if (target.dataset.questionNext) moveQuestion(1);
    if (target.dataset.reference) toggleReference(target);
    if (target.dataset.choice) selectChoice(target);

    if (target.dataset.reveal) {
      const card = target.closest(".character-card, .dictionary-card, .dictionary-detail, .wordbook-card, .question-card");
      const pinyin = findInCard(card, "pinyin", target.dataset.reveal);
      if (pinyin) pinyin.hidden = !pinyin.hidden;
    }

    if (target.dataset.detail) {
      const card = target.closest(".character-card, .dictionary-card, .dictionary-detail, .wordbook-card, .question-card");
      const meaning = findInCard(card, "meaning", target.dataset.detail);
      if (meaning) {
        const words = findInCard(card, "words", target.dataset.detail);
        if (words) words.hidden = true;
        meaning.hidden = !meaning.hidden;
        if (!meaning.hidden) await hydrateMeaningElement(target.dataset.detail, meaning);
      }
    }

    if (target.dataset.words) {
      const card = target.closest(".character-card, .dictionary-card, .dictionary-detail, .wordbook-card, .question-card");
      const words = findInCard(card, "words", target.dataset.words);
      if (words) {
        const meaning = findInCard(card, "meaning", target.dataset.words);
        if (meaning) meaning.hidden = true;
        words.hidden = !words.hidden;
        if (!words.hidden) words.innerHTML = renderWordsContent(getCharacterByChar(target.dataset.words));
      }
    }

    if (target.dataset.star) {
      toggleWordbook(target.dataset.star);
      rerenderCharacterSurfaces();
    }

    if (target.dataset.masterChar) {
      markCharacterMastered(target.dataset.masterChar);
    }

    if (target.dataset.chineseResult) {
      updateChineseRecognitionResult(target.dataset.chineseChar, target.dataset.chineseResult);
    }
  });
}

function bindEnglishRecognition() {
  refreshEnglishScopeOptions();
  $("#englishSettingsBtn").addEventListener("click", () => {
    $("#englishSettingsPanel").hidden = !$("#englishSettingsPanel").hidden;
    renderEnglishSettings();
  });
  $("#firstEnglishBtn").addEventListener("click", () => {
    englishPage = 0;
    resetEnglishExamplePanel();
    renderEnglishRecognition();
  });
  $("#prevEnglishBtn").addEventListener("click", () => {
    const totalPages = getEnglishTotalPages();
    englishPage = (englishPage - 1 + totalPages) % totalPages;
    resetEnglishExamplePanel();
    renderEnglishRecognition();
  });
  $("#nextEnglishBtn").addEventListener("click", () => {
    const totalPages = getEnglishTotalPages();
    englishPage = (englishPage + 1) % totalPages;
    resetEnglishExamplePanel();
    renderEnglishRecognition();
  });
  $("#englishWordGrid").addEventListener("click", (event) => {
    const target = event.target.closest("[data-english-word], [data-english-phonetic], [data-english-result], [data-english-meaning], [data-english-story], [data-english-block]");
    if (!target) return;
    event.stopPropagation();
    const wordId = target.dataset.englishWord || target.dataset.englishPhonetic || target.dataset.englishChar || target.dataset.englishMeaning || target.dataset.englishStory || target.dataset.englishBlock;
    const word = englishLibrary.find((item) => item.id === wordId);
    if (!word) return;
    const cardIndex = Number(target.closest("[data-english-card-index]")?.dataset.englishCardIndex ?? -1);
    selectedEnglishCardId = word.id;
    currentEnglishWord = word;
    if (target.dataset.englishWord) toggleEnglishPhonetic(word, cardIndex);
    if (target.dataset.englishPhonetic) speakEnglishText(word.text);
    if (target.dataset.englishResult) recordEnglishResult(word, target.dataset.englishResult, cardIndex);
    if (target.dataset.englishMeaning) toggleCardMeaning(word.id, cardIndex);
    if (target.dataset.englishStory) showStoryExample(word);
    if (target.dataset.englishBlock) showBlockExample(word, false);
  });
  $("#englishExamplePanel").addEventListener("click", (event) => {
    const target = event.target.closest("[data-story-example-prev], [data-story-example-next], [data-example-text], [data-example-phonetics], [data-example-translation], [data-block-example-refresh]");
    if (!target) return;
    if (target.dataset.storyExamplePrev) moveStoryExample(-1);
    if (target.dataset.storyExampleNext) moveStoryExample(1);
    if (target.dataset.exampleText) toggleExamplePhonetics("english");
    if (target.dataset.examplePhonetics) speakEnglishText(englishCurrentExampleSentence, true);
    if (target.dataset.exampleTranslation) toggleExampleTranslation("english");
    if (target.dataset.blockExampleRefresh) showBlockExample(currentEnglishWord, true);
  });
  $("#englishScopeSelect").addEventListener("change", (event) => {
    englishProgress.settings.scope = event.target.value;
    saveEnglishProgress();
    currentEnglishWord = null;
    renderEnglishRecognition();
  });
  $("#englishVoiceSelect").addEventListener("change", (event) => {
    englishProgress.settings.voiceLang = event.target.value;
    saveEnglishProgress();
  });
  $("#englishShowChineseToggle").addEventListener("change", (event) => {
    englishProgress.settings.showChineseButton = event.target.checked;
    saveEnglishProgress();
    renderEnglishRecognition();
  });
  $("#englishResetBtn").addEventListener("click", resetEnglishProgress);
}

function bindEnglishBlocks() {
  $("#blocksSourceSelect").addEventListener("change", () => {
    selectedSourceFilter = $("#blocksSourceSelect").value || "all_sources";
    localStorage.setItem(ENGLISH_BLOCK_SOURCE_FILTER_KEY, selectedSourceFilter);
    ensureSelectedPatternInCurrentFilter();
    clearBlockPatternWorkState();
    renderEnglishBlocks();
  });
  $("#blocksPatternSelect")?.addEventListener("change", () => {
    setSelectedBlockPatternId($("#blocksPatternSelect").value);
  });
  $("#samePatternBtn")?.addEventListener("click", () => generatePatternExamples());
  $("#blocksLocalExampleCard")?.addEventListener("click", (event) => {
    const target = event.target.closest("[data-pattern-example-text], [data-block-example-prev], [data-block-example-next], [data-toggle-examples], [data-block-example-translation], [data-end-block-exercise], [data-change-block-pattern]");
    if (!target) return;
    if (target.dataset.endBlockExercise) {
      endBlockExerciseMode();
      return;
    }
    if (target.dataset.changeBlockPattern) {
      changeBlockPatternFromExerciseMode();
      return;
    }
    if (target.dataset.patternExampleText) toggleActiveBlockExamplePhonetics();
    if (target.dataset.blockExamplePrev) moveUnifiedBlockExample(-1);
    if (target.dataset.blockExampleNext) moveUnifiedBlockExample(1);
    if (target.dataset.blockExampleTranslation) {
      blockExampleTranslationVisible = !blockExampleTranslationVisible;
      renderEnglishBlocks();
    }
    if (target.dataset.toggleExamples) {
      blockExamplesCollapsed = !blockExamplesCollapsed;
      renderEnglishBlocks();
    }
  });
  $("#blocksShowSourceBtn")?.addEventListener("click", () => {
    blockExampleDisplayMode = "source_example";
    blockExamplesCollapsed = false;
  blockSourceExampleIndex = 0;
  blockExampleTranslationVisible = false;
    resetExampleDisplayState();
    renderEnglishBlocks();
  });
  $("#blocksExampleCountChips")?.addEventListener("click", (event) => {
    const target = event.target.closest("[data-example-count]");
    if (!target) return;
    patternExampleCount = Number(target.dataset.exampleCount) || 3;
    renderEnglishBlocks();
  });
  $("#blocksExerciseTypeChips")?.addEventListener("click", (event) => {
    const target = event.target.closest("[data-block-exercise-type]");
    if (!target) return;
    activeBlockExerciseType = target.dataset.blockExerciseType;
    blockExerciseIndex = 0;
    renderEnglishBlocks();
  });
  $("#blocksCountChips")?.addEventListener("click", (event) => {
    const target = event.target.closest("[data-block-count]");
    if (!target) return;
    blockQuestionsPerType = Number(target.dataset.blockCount) || 3;
    renderEnglishBlocks();
  });
  $("#generateBlockExercisesBtn")?.addEventListener("click", () => generateBlockExercises({ force: hasGeneratedExerciseSet() }));
  $("#blocksAiExercisePanel")?.addEventListener("click", (event) => {
    const target = event.target.closest("[data-block-question-prev], [data-block-question-next], [data-block-global-prev], [data-block-global-next], [data-block-option], [data-block-submit], [data-block-retry], [data-block-show-answer], [data-block-reset], [data-block-pool], [data-block-answer]");
    if (!target) return;
    if (target.dataset.blockQuestionPrev) moveBlockExercise(-1);
    if (target.dataset.blockQuestionNext) moveBlockExercise(1);
    if (target.dataset.blockGlobalPrev) moveGlobalBlockExercise(-1);
    if (target.dataset.blockGlobalNext) moveGlobalBlockExercise(1);
    if (target.dataset.blockOption) selectBlockOption(target.dataset.blockOption);
    if (target.dataset.blockPool) moveExerciseBlockToAnswer(target.dataset.blockPool);
    if (target.dataset.blockAnswer) moveExerciseBlockToPool(target.dataset.blockAnswer);
    if (target.dataset.blockReset) resetCurrentExerciseAnswer();
    if (target.dataset.blockSubmit) submitBlockExercise();
    if (target.dataset.blockRetry) retryBlockExercise();
    if (target.dataset.blockShowAnswer) showBlockAnswer();
  });
}

function endBlockExerciseMode() {
  blockExerciseBatch = null;
  blockExerciseIndex = 0;
  blockExerciseIndexes = {};
  blockAnswerState = {};
  blockExerciseError = "";
  blockExamplesCollapsed = false;
  renderEnglishBlocks();
}

function changeBlockPatternFromExerciseMode() {
  endBlockExerciseMode();
  window.setTimeout(() => $("#blocksPatternSelect")?.focus(), 0);
}

function loadBlocksProgress() {
  try {
    return { version: 1, records: [], variants: {}, ...JSON.parse(localStorage.getItem(ENGLISH_BLOCKS_PROGRESS_KEY) || "{}") };
  } catch {
    return { version: 1, records: [], variants: {} };
  }
}

function saveBlocksProgress() {
  localStorage.setItem(ENGLISH_BLOCKS_PROGRESS_KEY, JSON.stringify(blocksProgress));
}

function getBlockExerciseTypes() {
  return ["ordering", "replacement", "qa", "choice", "zhToEn", "dialog", "error"];
}

function nextBlockExerciseType(type) {
  const types = getBlockExerciseTypes();
  return types[(types.indexOf(type) + 1) % types.length] || "ordering";
}

function renderEnglishBlocks() {
  if (!$("#blocksExerciseCard")) return;
  renderBlockSourceOptions();
  renderBlockPatternOptions();
  const pattern = getCurrentBlockPattern();
  if (!pattern) {
    $("#blocksAiExercisePanel").innerHTML = `<div class="blocks-exercise-card empty-ai-card"><p class="blocks-prompt">当前来源下暂无句型。</p></div>`;
    return;
  }
  blockSourceExamples = getExamplesByPattern(pattern.id);
  if (blockSourceExampleIndex >= blockSourceExamples.length) blockSourceExampleIndex = 0;
  const isExerciseMode = hasGeneratedExerciseSet();
  const patternPicker = $("#blocksPatternSelect")?.closest(".blocks-pattern-picker");
  const sourceFilter = $("#blocksSourceSelect")?.closest(".blocks-source-filter");
  const exampleActions = $("#samePatternBtn")?.closest(".example-action-row");
  if (patternPicker) patternPicker.hidden = isExerciseMode;
  if (sourceFilter) sourceFilter.hidden = isExerciseMode;
  if (exampleActions) exampleActions.hidden = isExerciseMode;
  $("#blocksPatternSubtitle").textContent = isExerciseMode ? "" : pattern.displayFormulaEn || "";
  $("#blocksPatternExplanation").textContent = isExerciseMode ? "" : pattern.explanationZh || "";
  $("#blocksPatternExplanation").hidden = isExerciseMode;
  renderBlockExampleDisplay(pattern);
  renderPatternExampleControls();
  renderBlockExerciseControls();
  renderBlockExercisePanel();
}

function renderBlockExampleDisplay(pattern) {
  const panel = $("#blocksLocalExampleCard");
  if (!panel) return;
  if (hasGeneratedExerciseSet()) {
    panel.classList.add("collapsed-example-card", "exercise-mode-status-card");
    panel.innerHTML = `
      <div class="exercise-mode-status">
        <div>
          <div class="example-kicker">练习模式 / Practice Mode</div>
          <p class="collapsed-pattern-title">句型提示已隐藏</p>
          <p class="example-hint">当前不会显示句型、例句、音标或翻译。</p>
        </div>
        <div class="actions blocks-actions">
          <button class="button ghost compact-button" data-end-block-exercise="true" type="button">结束练习</button>
          <button class="button secondary compact-button" data-change-block-pattern="true" type="button">更换句型</button>
        </div>
      </div>
    `;
    return;
  }
  panel.classList.remove("exercise-mode-status-card");
  if (blockExampleDisplayMode === "ai_example" && blockExampleError) {
    panel.classList.add("collapsed-example-card");
    panel.innerHTML = `
      <div class="example-kicker">AI例句 / AI Example</div>
      <p class="example-empty">${escapeHtml(blockExampleError)}</p>
      <p class="example-hint">系统不会用本地例句冒充 AI 结果。</p>
    `;
    return;
  }
  if (blockExamplesCollapsed) {
    panel.classList.add("collapsed-example-card");
    panel.innerHTML = `
      <div class="example-kicker">当前句型 / Current Pattern</div>
      <p class="collapsed-pattern-title">${escapeHtml(pattern.displayFormulaZh || pattern.example)}</p>
      <p class="example-hint">练习模式已收起例句，避免提示答案。</p>
      <button class="button ghost compact-button" data-toggle-examples="true" type="button">展开例句</button>
    `;
    return;
  }
  panel.classList.remove("collapsed-example-card");
  const examples = getActiveBlockExamples(pattern);
  const index = getActiveBlockExampleIndex();
  const example = examples[index] || getPatternLocalExamples(pattern)[0] || { sentence: pattern.example, translationZh: pattern.translationZh, blocks: pattern.blocks || [] };
  const sentence = example.sentence || example.english || "";
  const translation = example.translationZh || example.chinese || "";
  const sourceLabel = getActiveExampleLabel(example);
  panel.innerHTML = `
    <div class="example-card-top">
      <div class="example-kicker">${escapeHtml(sourceLabel)}</div>
      <strong class="example-counter">${examples.length ? `${index + 1}/${examples.length}` : "0/0"}</strong>
    </div>
    <div class="unified-example-row">
      ${examples.length > 1 ? `<button class="carousel-arrow" data-block-example-prev="true" type="button" aria-label="上一个">‹</button>` : `<span></span>`}
      <div class="unified-example-copy">
        ${sentence
          ? `<button class="example-english example-text-button" data-pattern-example-text="true" type="button">${escapeHtml(sentence)}</button>`
          : `<p class="example-empty">当前句型还没有可显示例句。</p>`}
        ${englishExamplePhoneticsVisible ? renderExamplePhoneticLine(sentence) : ""}
        ${translation && blockExampleTranslationVisible ? `<p class="example-chinese">${escapeHtml(translation)}</p>` : ""}
        ${translation ? `<button class="button ghost compact-button" data-block-example-translation="true" type="button">${blockExampleTranslationVisible ? "隐藏中文" : "查看中文"}</button>` : ""}
        ${blockExampleDisplayMode === "source_example" && example.sourceTitle ? `<p class="example-hint">${escapeHtml(example.sourceTitle)}</p>` : ""}
      </div>
      ${examples.length > 1 ? `<button class="carousel-arrow" data-block-example-next="true" type="button" aria-label="下一个">›</button>` : `<span></span>`}
    </div>
  `;
  const button = $("#samePatternBtn");
  if (button) {
    button.disabled = blockExampleGenerating;
    button.textContent = blockExampleGenerating ? "AI生成中" : "AI例句";
  }
}

function toggleActiveBlockExamplePhonetics() {
  const example = getActiveBlockExample();
  const sentence = example?.sentence || example?.english || "";
  if (!sentence) return;
  const willShow = !englishExamplePhoneticsVisible;
  englishExamplePhoneticsVisible = willShow;
  if (willShow) speakEnglishText(sentence, true);
  renderEnglishBlocks();
}

function renderExamplePhoneticLine(sentence) {
  const text = getSentencePhoneticTokens(sentence)
    .map((token) => token.phonetic || token.text)
    .join(" ");
  return text ? `<p class="example-phonetic">${escapeHtml(text)}</p>` : "";
}

function renderCurrentPatternExample(pattern) {
  renderBlockExampleDisplay(pattern);
}

function getActiveBlockExamples(pattern = getCurrentBlockPattern()) {
  if (blockExampleDisplayMode === "ai_example") return generatedPatternExamples;
  if (blockExampleDisplayMode === "source_example") return blockSourceExamples;
  return getPatternLocalExamples(pattern);
}

function getActiveBlockExample() {
  const examples = getActiveBlockExamples();
  return examples[getActiveBlockExampleIndex()] || examples[0] || null;
}

function getActiveBlockExampleIndex() {
  const examples = getActiveBlockExamples();
  if (!examples.length) return 0;
  if (blockExampleDisplayMode === "ai_example") {
    if (generatedPatternExampleIndex >= examples.length) generatedPatternExampleIndex = 0;
    return generatedPatternExampleIndex;
  }
  if (blockExampleDisplayMode === "source_example") {
    if (blockSourceExampleIndex >= examples.length) blockSourceExampleIndex = 0;
    return blockSourceExampleIndex;
  }
  if (currentPatternExampleIndex >= examples.length) currentPatternExampleIndex = 0;
  return currentPatternExampleIndex;
}

function setActiveBlockExampleIndex(index) {
  if (blockExampleDisplayMode === "ai_example") generatedPatternExampleIndex = index;
  else if (blockExampleDisplayMode === "source_example") blockSourceExampleIndex = index;
  else currentPatternExampleIndex = index;
}

function getActiveExampleLabel(example) {
  if (blockExampleDisplayMode === "ai_example") return "AI例句 / AI Example";
  if (blockExampleDisplayMode === "source_example") return example?.sourceTitle || "原文例句 / Source Example";
  return "例句 / Example";
}

function getCurrentPatternExample(pattern = getCurrentBlockPattern()) {
  const examples = getPatternLocalExamples(pattern);
  return examples[currentPatternExampleIndex] || examples[0] || null;
}

function showNextPatternExample() {
  const examples = getPatternLocalExamples(getCurrentBlockPattern());
  if (examples.length <= 1) return;
  currentPatternExampleIndex = (currentPatternExampleIndex + 1) % examples.length;
  resetPatternExampleDisplayState();
}

function togglePatternExamplePhonetics() {
  patternExamplePhoneticsVisible = !patternExamplePhoneticsVisible;
  if (patternExamplePhoneticsVisible) speakEnglishText(getCurrentPatternExample()?.sentence || "", true);
  renderCurrentPatternExample(getCurrentBlockPattern());
}

function togglePatternExampleTranslation() {
  patternExampleTranslationVisible = !patternExampleTranslationVisible;
  renderCurrentPatternExample(getCurrentBlockPattern());
}

function resetPatternExampleDisplayState() {
  patternExamplePhoneticsVisible = false;
  patternExampleTranslationVisible = false;
}

function getPatternLocalExamples(pattern) {
  if (pattern?.exampleSeeds?.length) {
    return pattern.exampleSeeds.map((seed, index) => ({
      id: `${pattern.id}-seed-${index + 1}`,
      sentence: seed.english,
      english: seed.english,
      chinese: seed.chinese,
      translationZh: seed.chinese,
      sourceTitle: seed.source || "Pattern Seed",
      blocks: splitSentenceToBlocks(seed.english),
      patternId: pattern.id,
      newWords: []
    }));
  }
  const examples = {
    want_to_do: [
      ["I want to eat some bread.", "我想吃一些面包。", ["I", "want to", "eat", "some bread."]],
      ["I want to read the book.", "我想读这本书。", ["I", "want to", "read", "the book."]],
      ["I want to play with Amy.", "我想和 Amy 一起玩。", ["I", "want to", "play", "with Amy."]],
      ["I want to climb the mountain.", "我想爬这座山。", ["I", "want to", "climb", "the mountain."]]
    ],
    here_is_my: [
      ["Here is my schoolbag.", "这是我的书包。", ["Here is", "my schoolbag."]],
      ["Here is my book.", "这是我的书。", ["Here is", "my book."]],
      ["Here is my ruler.", "这是我的尺子。", ["Here is", "my ruler."]]
    ],
    have_has: [
      ["She has a purple bag.", "她有一个紫色的包。", ["She", "has", "a purple bag."]],
      ["Amy has a pink pencil box.", "Amy 有一个粉色文具盒。", ["Amy", "has", "a pink pencil box."]]
    ],
    schoolbag_place: [
      ["My schoolbag is on the desk.", "我的书包在课桌上。", ["My schoolbag", "is", "on", "the desk."]],
      ["My schoolbag is in the classroom.", "我的书包在教室里。", ["My schoolbag", "is", "in", "the classroom."]],
      ["My book is on the desk.", "我的书在课桌上。", ["My book", "is", "on", "the desk."]]
    ],
    dialog_name: [
      ["Hello! I'm Amy. What's your name?", "你好！我是 Amy。你叫什么名字？", ["Hello!", "I'm Amy.", "What's your name?"]]
    ],
    parallel_actions: [
      ["We run, jump and skip in the playground.", "我们在操场上跑、跳、蹦。", ["We", "run, jump and skip", "in the playground."]]
    ],
    error_be: [
      ["She is happy.", "她很开心。", ["She", "is", "happy."]]
    ]
  }[pattern?.id] || [[pattern?.example || "", pattern?.translationZh || "", pattern?.blocks || []]];
  return examples.map(([sentence, translationZh, blocks]) => ({ sentence, english: sentence, chinese: translationZh, translationZh, blocks, patternId: pattern.id, newWords: [] }));
}

function splitSentenceToBlocks(sentence) {
  return String(sentence || "").replace(/[.!?]$/, "").split(/\s+/).filter(Boolean);
}

function renderBlockSourceExamples() {
  const panel = $("#blocksSourceExamplePanel");
  if (!panel) return;
  const item = blockSourceExamples[blockSourceExampleIndex];
  if (item) panel.dataset.exampleSentence = item.english || "";
  panel.innerHTML = renderSourceExampleCarousel({
    label: "原文例句 / Source Example",
    examples: blockSourceExamples,
    index: blockSourceExampleIndex,
    prevAttr: "data-block-source-prev",
    nextAttr: "data-block-source-next",
    emptyTitle: "当前句型还没有录入可核对的原文例句",
    emptyHint: "AI 练习题会单独标记，不会冒充原文",
    currentWord: "",
    phoneticsVisible: englishExamplePhoneticsVisible,
    translationVisible: englishExampleTranslationVisible
  });
}

function renderPatternExampleControls() {
  const countPanel = $("#blocksExampleCountChips");
  if (countPanel) {
    countPanel.innerHTML = [1, 3, 5].map((count) => `
      <button class="chip-button ${patternExampleCount === count ? "selected" : ""}" data-example-count="${count}" type="button">${count}句</button>
    `).join("");
  }
}

async function generatePatternExamples() {
  if (blockExampleGenerating) return;
  const pattern = getCurrentBlockPattern();
  if (!pattern) return;
  blockExampleGenerating = true;
  blockExampleError = "";
  blockExampleDisplayMode = "ai_example";
  blockExamplesCollapsed = false;
  renderEnglishBlocks();
  const aiExamples = await requestPatternExamplesFromAI(pattern, patternExampleCount);
  blockExampleGenerating = false;
  if (!aiExamples?.length || !aiExamples.every((item) => isAuthenticAiMeta(item.meta))) {
    generatedPatternExamples = [];
    generatedPatternExamplesVisible = false;
    blockExampleError ||= "AI例句生成失败，请稍后重试 / AI example failed";
    renderEnglishBlocks();
    return;
  }
  generatedPatternExamples = aiExamples.map((item, index) => ({
    ...item,
    id: item.id || `ai-example-${pattern.id}-${Date.now()}-${index + 1}`,
    patternId: pattern.id,
    sourceTitle: "AI例句 / AI Example",
    sourceType: "ai",
    english: item.sentence || item.english,
    sentence: item.sentence || item.english,
    chinese: item.translationZh || item.chinese,
    translationZh: item.translationZh || item.chinese
  }));
  generatedPatternExampleIndex = 0;
  generatedPatternExamplesVisible = true;
  resetExampleDisplayState();
  blockExampleTranslationVisible = false;
  console.info("[AI_META]", generatedPatternExamples[0]?.meta || {});
  renderEnglishBlocks();
}

async function requestPatternExamplesFromAI(pattern, count) {
  const body = JSON.stringify({
    patternId: pattern.id,
    selectedPatternId: pattern.id,
    count,
    pattern: makeSelectedPatternPayload(pattern),
    selectedPattern: makeSelectedPatternPayload(pattern)
  });
  let lastError = "";
  for (const endpoint of getAIEndpoints("/api/english-blocks/examples")) {
    try {
      const response = await fetchWithTimeout(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body }, AI_TIMEOUTS.examples);
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.ok) {
        lastError = data?.error || `AI 服务返回 ${response.status}`;
        continue;
      }
      const examples = normalizePatternExamples(data.examples || data.result?.examples, pattern, count, data.meta);
      if (examples.length) return examples;
      lastError = "AI例句结构不完整";
    } catch (error) {
      lastError = error?.stage ? { error: error.message, stage: error.stage } : error?.message || "AI例句服务连接失败";
    }
  }
  console.info("English Blocks AI example failed:", lastError || "unavailable");
  blockExampleError = formatAIError(lastError || "AI例句服务连接失败");
  return null;
}

function normalizePatternExamples(examples, pattern, count, meta = null) {
  if (!Array.isArray(examples)) return [];
  return examples.slice(0, count).map((example, index) => {
    const sentence = String(example?.sentence || example?.english || "").trim();
    const translationZh = String(example?.translationZh || example?.chinese || "").trim();
    if (!sentence || !translationZh) return null;
    return {
      id: String(example.id || `ai-example-${pattern.id}-${index + 1}`),
      sentence,
      english: sentence,
      translationZh,
      chinese: translationZh,
      blocks: normalizeSentenceBlocks(example.blocks?.length ? example.blocks : splitSentenceToBlocks(sentence)).slice(0, 7),
      patternId: pattern.id,
      meta: example.meta || meta
    };
  }).filter(Boolean);
}

function renderGeneratedPatternExamples() {
  renderBlockExampleDisplay(getCurrentBlockPattern());
}

function moveGeneratedPatternExample(delta) {
  if (!generatedPatternExamples.length) return;
  generatedPatternExampleIndex = (generatedPatternExampleIndex + delta + generatedPatternExamples.length) % generatedPatternExamples.length;
  resetExampleDisplayState();
  renderEnglishBlocks();
}

function moveUnifiedBlockExample(delta) {
  const examples = getActiveBlockExamples();
  if (!examples.length) return;
  const next = (getActiveBlockExampleIndex() + delta + examples.length) % examples.length;
  setActiveBlockExampleIndex(next);
  resetExampleDisplayState();
  renderEnglishBlocks();
}

function renderBlockExerciseControls() {
  const typePanel = $("#blocksExerciseTypeChips");
  if (typePanel) {
    typePanel.innerHTML = getBlockAIExerciseTypes().map((type) => `
      <button class="chip-button exercise-type-tab bilingual-pill ${activeBlockExerciseType === type.id ? "selected" : ""}" data-block-exercise-type="${escapeHtml(type.id)}" type="button">
        ${escapeHtml(type.labelZh)}${getExerciseTypeProgressLabel(type.id) ? `<span class="exercise-type-tab__en">${escapeHtml(getExerciseTypeProgressLabel(type.id))}</span>` : ""}
      </button>
    `).join("");
  }
  const countPanel = $("#blocksCountChips");
  if (countPanel) {
    countPanel.innerHTML = [1, 3, 5].map((count) => `
      <button class="chip-button question-count-option bilingual-pill ${blockQuestionsPerType === count ? "selected" : ""}" data-block-count="${count}" type="button">每种${count}题</button>
    `).join("");
  }
  const button = $("#generateBlockExercisesBtn");
  if (button) {
    button.disabled = blockGenerating;
    button.innerHTML = blockGenerating
      ? "AI正在出题……"
      : `${hasGeneratedExerciseSet() ? "重新AI出题" : "AI出题"}`;
  }
}

function getExerciseTypeProgressLabel(type) {
  const questions = getCurrentExerciseSetQuestions(type);
  if (!questions.length) return "";
  const index = getExerciseTypeIndex(type) + 1;
  return `${index}/${questions.length}`;
}

function renderBlockExercisePanel() {
  const panel = $("#blocksAiExercisePanel");
  if (!panel) return;
  if (blockGenerating) {
    panel.innerHTML = `<div class="blocks-exercise-card"><p class="blocks-prompt">AI正在出题…… / AI Generating</p><p class="example-hint">正在调用 DeepSeek 并进行质量校验。</p></div>`;
    return;
  }
  if (blockExerciseError) {
    panel.innerHTML = `<div class="blocks-exercise-card empty-ai-card"><p class="blocks-prompt">${escapeHtml(blockExerciseError)}</p><p class="example-hint">请重新生成，系统不会展示未通过校验的题目。</p></div>`;
    return;
  }
  if (!hasGeneratedExerciseSet()) {
    panel.innerHTML = `<div class="blocks-exercise-card empty-ai-card"><p class="blocks-prompt">AI练习题 / AI Exercises</p><p class="example-hint">请先点击 AI出题。</p></div>`;
    return;
  }
  const questions = getCurrentExerciseSetQuestions(activeBlockExerciseType);
  if (!questions.length) {
    panel.innerHTML = `<div class="blocks-exercise-card empty-ai-card"><p class="blocks-prompt">${escapeHtml(getGeneratedExerciseLabel(activeBlockExerciseType))}</p><p class="example-hint">当前题型还没有题目。</p></div>`;
    return;
  }
  blockExerciseIndex = getExerciseTypeIndex(activeBlockExerciseType);
  if (blockExerciseIndex >= questions.length) blockExerciseIndex = 0;
  const question = questions[blockExerciseIndex];
  const state = getBlockQuestionState(question);
  panel.innerHTML = `
    <div class="blocks-exercise-card ai-question-card">
      <div class="source-carousel-top">
        <span>${escapeHtml(getGeneratedExerciseLabel(activeBlockExerciseType))} / AI Exercise</span>
        <strong>${blockExerciseIndex + 1} / ${questions.length}</strong>
      </div>
      <div class="source-carousel-row">
        ${questions.length > 1 ? `<button class="carousel-arrow" data-block-question-prev="true" type="button" aria-label="上一题">‹</button>` : `<span></span>`}
        <div class="ai-question-body">
          ${renderExerciseByType(question, state)}
        </div>
        ${questions.length > 1 ? `<button class="carousel-arrow" data-block-question-next="true" type="button" aria-label="下一题">›</button>` : `<span></span>`}
      </div>
    </div>
  `;
}

function getBlockAIExerciseTypes() {
  return [
    { id: "ordering", labelZh: "句子排序", labelEn: "Ordering" },
    { id: "fill_blank", labelZh: "选词填空", labelEn: "Fill Blank" },
    { id: "translation_build", labelZh: "中译英拼句", labelEn: "Build" },
    { id: "choose_correct", labelZh: "选择正确句子", labelEn: "Choose" },
    { id: "pattern_replace", labelZh: "句型替换", labelEn: "Replace" }
  ];
}

function renderExerciseByType(question, state) {
  if (question.type === "ordering") return OrderingExerciseCard(question, state);
  if (question.type === "fill_blank") return FillBlankExerciseCard(question, state);
  if (question.type === "translation_build") return TranslationBuildExerciseCard(question, state);
  if (question.type === "choose_correct") return ChooseCorrectExerciseCard(question, state);
  if (question.type === "pattern_replace") return PatternReplaceExerciseCard(question, state);
  return renderGeneratedExercise(question, state);
}

function OrderingExerciseCard(question, state) {
  return renderBlockBuildCard(question, state, "待选积木区", "你的答案区");
}

function TranslationBuildExerciseCard(question, state) {
  return renderBlockBuildCard(question, state, "待选积木区", "你的答案区");
}

function FillBlankExerciseCard(question, state) {
  return `
    <p class="blocks-prompt">${escapeHtml(question.instructionZh)}</p>
    <div class="blocks-answer prompt-only">${escapeHtml(question.promptEn || "")}</div>
    <div class="block-bank selectable-bank">
      ${(question.options || []).map((option, index) => `<button class="block-chip selectable-chip ${state.selected === option ? "selected" : ""}" data-block-option="${escapeHtml(option)}" type="button">${String.fromCharCode(65 + index)}. ${escapeHtml(option)}</button>`).join("")}
    </div>
    ${renderExerciseActions(question, state)}
  `;
}

function ChooseCorrectExerciseCard(question, state) {
  return `
    <p class="blocks-prompt">${escapeHtml(question.instructionZh)}</p>
    <p class="blocks-translation">${escapeHtml(question.promptZh || "")}</p>
    <div class="choice-list">
      ${(question.options || []).map((option, index) => `<button class="choice-option ${state.selected === String(index) ? "selected" : ""}" data-block-option="${index}" type="button">${String.fromCharCode(65 + index)}. ${escapeHtml(option)}</button>`).join("")}
    </div>
    ${renderExerciseActions(question, state)}
  `;
}

function PatternReplaceExerciseCard(question, state) {
  return `
    <p class="blocks-prompt">${escapeHtml(question.instructionZh)}</p>
    <div class="blocks-answer prompt-only">${escapeHtml(question.promptEn || "")}</div>
    <p class="blocks-translation">${escapeHtml(question.promptZh || "")}</p>
    <div class="choice-list">
      ${(question.options || []).map((option, index) => `<button class="choice-option ${state.selected === String(index) ? "selected" : ""}" data-block-option="${index}" type="button">${String.fromCharCode(65 + index)}. ${escapeHtml(option)}</button>`).join("")}
    </div>
    ${renderExerciseActions(question, state)}
  `;
}

function renderBlockBuildCard(question, state, poolLabel, answerLabel) {
  const arranged = getValidArrangedBlocks(question, Array.isArray(state.arrangedBlocks) ? state.arrangedBlocks : []);
  const pool = getAvailableExerciseBlocks(question.blocks || [], arranged);
  return `
    <p class="blocks-prompt">${escapeHtml(question.instructionZh)}</p>
    ${question.promptZh ? `<p class="blocks-translation">${escapeHtml(question.promptZh)}</p>` : ""}
    ${question.promptEn ? `<div class="blocks-answer prompt-only">${escapeHtml(question.promptEn)}</div>` : ""}
    <div class="build-zones">
      <div>
        <strong>${escapeHtml(poolLabel)}</strong>
        <div class="block-bank build-bank">
          ${pool.map((block) => `<button class="block-chip selectable-chip" draggable="true" data-block-pool="${escapeHtml(block)}" type="button">${escapeHtml(block)}</button>`).join("") || `<span class="empty-zone">已全部加入答案</span>`}
        </div>
      </div>
      <div>
        <strong>${escapeHtml(answerLabel)}</strong>
        <div class="block-bank answer-bank">
          ${arranged.map((block) => `<button class="block-chip selectable-chip selected" draggable="true" data-block-answer="${escapeHtml(block)}" type="button">${escapeHtml(block)}</button>`).join("") || `<span class="empty-zone">点击上方积木加入答案</span>`}
        </div>
      </div>
    </div>
    <button class="button ghost compact-button" data-block-reset="true" type="button">重置本题</button>
    ${renderExerciseActions(question, state)}
  `;
}

function renderExerciseActions(question, state) {
  return `
    <div class="actions blocks-actions">
      <button class="button ghost" data-block-global-prev="true" type="button">上一题</button>
      <button class="button success" data-block-submit="true" type="button">提交</button>
      <button class="button ghost" data-block-show-answer="true" ${Number(state.attempts || 0) < 1 ? "disabled" : ""} type="button">查看答案</button>
      <button class="button secondary" data-block-global-next="true" type="button">下一题</button>
    </div>
    ${renderExerciseFeedback(question, state)}
  `;
}

function renderExerciseFeedback(question, state) {
  if (!state.status || state.status === "unanswered") return "";
  if (state.status === "correct") {
    return `<div class="answer-feedback correct"><strong>正确！</strong><p>${escapeHtml(question.explanationZh || "答得很好。")}</p></div>`;
  }
  if (state.status === "answer_viewed") {
    return `<div class="answer-feedback answer-reveal"><strong>答案 / Answer</strong><p>${escapeHtml(formatGeneratedAnswer(question.correctAnswer, question))}</p><p>${escapeHtml(question.explanationZh || "")}</p></div>`;
  }
  return `<div class="answer-feedback needs-help"><strong>不正确，再想一想。</strong><p>${escapeHtml(Number(state.attempts || 0) >= 2 ? (question.hintZh || question.explanationZh || "再看一看句型结构。") : "可以调整答案后继续提交。")}</p></div>`;
}

function renderGeneratedExercise(question, state) {
  const selected = state.selected || [];
  const submitted = Boolean(state.submitted);
  const isCorrect = Boolean(state.correct);
  const optionItems = question.options?.length ? question.options : question.blocks || [];
  const selectedText = Array.isArray(selected) ? selected.join(" ") : String(selected || "");
  return `
    <p class="blocks-prompt">${escapeHtml(question.instructionZh || getGeneratedExerciseLabel(question.type))}</p>
    ${question.promptZh ? `<p class="blocks-translation">${escapeHtml(question.promptZh)}</p>` : ""}
    ${question.promptEn ? `<div class="blocks-answer prompt-only">${escapeHtml(question.promptEn)}</div>` : ""}
    ${optionItems.length ? `
      <div class="block-bank selectable-bank">
        ${optionItems.map((option, index) => {
          const value = question.type === "choose_sentence" ? String(index) : option;
          const chosen = Array.isArray(selected) ? selected.includes(value) : selected === value;
          return `<button class="block-chip selectable-chip ${chosen ? "selected" : ""}" data-block-option="${escapeHtml(value)}" type="button">${escapeHtml(option)}</button>`;
        }).join("")}
      </div>
    ` : ""}
    ${selectedText ? `<p class="blocks-answer draft-answer">${escapeHtml(selectedText)}</p>` : ""}
    <div class="actions blocks-actions">
      ${submitted ? `<button class="button secondary" data-block-retry="true" type="button">再试一次</button>` : `<button class="button success" data-block-submit="true" type="button">提交</button>`}
      <button class="button ghost" data-block-show-answer="true" type="button">查看答案</button>
    </div>
    ${submitted ? `
      <div class="answer-feedback ${isCorrect ? "correct" : "needs-help"}">
        <strong>${isCorrect ? "正确 / Correct" : "再想想 / Try Again"}</strong>
        <p>${escapeHtml(isCorrect ? (question.explanationZh || "句子搭得很清楚。") : "可以再拼一次，或者让家长点查看答案。")}</p>
      </div>
    ` : ""}
    ${state.showAnswer ? `
      <div class="answer-feedback answer-reveal">
        <strong>答案 / Answer</strong>
        <p>${escapeHtml(formatGeneratedAnswer(question.correctAnswer, question))}</p>
        <p>${escapeHtml(question.explanationZh || "")}</p>
      </div>
    ` : ""}
  `;
}

function getGeneratedExerciseLabel(type) {
  return getBlockAIExerciseTypes().find((item) => item.id === type)?.labelZh || "练习题";
}

function getCurrentBlockExerciseQuestion() {
  const questions = getCurrentExerciseSetQuestions(activeBlockExerciseType);
  const index = getExerciseTypeIndex(activeBlockExerciseType);
  return questions[index] || null;
}

function getBlockQuestionState(question) {
  if (!question) return {};
  const signature = makeBlockQuestionStateSignature(question);
  if (!blockAnswerState[question.id] || blockAnswerState[question.id]._signature !== signature) {
    blockAnswerState[question.id] = {
      _signature: signature,
      selected: "",
      arrangedBlocks: [],
      attempts: 0,
      status: "unanswered"
    };
  }
  blockAnswerState[question.id] = sanitizeBlockQuestionState(question, blockAnswerState[question.id]);
  return blockAnswerState[question.id];
}

function makeBlockQuestionStateSignature(question) {
  return JSON.stringify({
    batchId: blockExerciseBatch?.id || "",
    patternId: blockExerciseBatch?.patternId || "",
    type: question?.type || "",
    id: question?.id || "",
    blocks: question?.blocks || [],
    correctAnswer: question?.correctAnswer || []
  });
}

function sanitizeBlockQuestionState(question, state) {
  const arranged = getValidArrangedBlocks(question, state.arrangedBlocks || []);
  const selectedOptions = question.options || [];
  const selected = selectedOptions.some((option, index) => String(index) === String(state.selected) || String(option) === String(state.selected))
    ? state.selected
    : "";
  const changed = arranged.length !== (state.arrangedBlocks || []).length || selected !== state.selected;
  return {
    ...state,
    selected,
    arrangedBlocks: arranged,
    status: changed ? "unanswered" : (state.status || "unanswered")
  };
}

function getValidArrangedBlocks(question, arrangedBlocks = []) {
  const available = makeBlockCountMap(question?.blocks || []);
  const valid = [];
  for (const block of arrangedBlocks || []) {
    const key = normalizeAnswerText(block);
    if (!key || !available.get(key)) continue;
    valid.push(block);
    available.set(key, available.get(key) - 1);
  }
  return valid;
}

function getAvailableExerciseBlocks(blocks = [], arrangedBlocks = []) {
  const used = makeBlockCountMap(arrangedBlocks);
  return (blocks || []).filter((block) => {
    const key = normalizeAnswerText(block);
    const count = used.get(key) || 0;
    if (count <= 0) return true;
    used.set(key, count - 1);
    return false;
  });
}

function makeBlockCountMap(blocks = []) {
  const map = new Map();
  for (const block of blocks || []) {
    const key = normalizeAnswerText(block);
    if (!key) continue;
    map.set(key, (map.get(key) || 0) + 1);
  }
  return map;
}

function selectBlockOption(value) {
  const question = getCurrentBlockExerciseQuestion();
  if (!question) return;
  const state = getBlockQuestionState(question);
  state.selected = state.selected === value ? "" : value;
  state.status = "unanswered";
  renderBlockExercisePanel();
}

function moveExerciseBlockToAnswer(value) {
  const question = getCurrentBlockExerciseQuestion();
  if (!question) return;
  const state = getBlockQuestionState(question);
  const arranged = Array.isArray(state.arrangedBlocks) ? state.arrangedBlocks : [];
  const pool = getAvailableExerciseBlocks(question.blocks || [], arranged);
  if (!pool.some((block) => normalizeAnswerText(block) === normalizeAnswerText(value))) return;
  state.arrangedBlocks = [...arranged, value];
  state.status = "unanswered";
  renderBlockExercisePanel();
}

function moveExerciseBlockToPool(value) {
  const question = getCurrentBlockExerciseQuestion();
  if (!question) return;
  const state = getBlockQuestionState(question);
  const arranged = Array.isArray(state.arrangedBlocks) ? [...state.arrangedBlocks] : [];
  const index = arranged.indexOf(value);
  if (index >= 0) arranged.splice(index, 1);
  state.arrangedBlocks = arranged;
  state.status = "unanswered";
  renderBlockExercisePanel();
}

function resetCurrentExerciseAnswer() {
  const question = getCurrentBlockExerciseQuestion();
  if (!question) return;
  reshuffleCurrentExerciseQuestion(question);
  const state = getBlockQuestionState(question);
  state.selected = "";
  state.arrangedBlocks = [];
  state.status = "unanswered";
  renderBlockExercisePanel();
}

function reshuffleCurrentExerciseQuestion(question) {
  if (question.type === "ordering") {
    const correctOrder = Array.isArray(question.correctAnswer) ? question.correctAnswer : splitSentenceToBlocks(question.correctAnswer);
    question.blocks = shuffleUntilDifferent(correctOrder);
    return;
  }
  if (question.type === "translation_build") {
    const correctOrder = Array.isArray(question.correctAnswer) ? question.correctAnswer : splitSentenceToBlocks(question.correctAnswer);
    question.blocks = makeTranslationBuildBlocks(correctOrder, question.distractorBlocks || [], question.blocks || []);
    return;
  }
  if (question.type === "fill_blank") {
    question.options = makeValidatedShuffledOptions(question.correctAnswer, question.options);
    return;
  }
  if (["choose_correct", "pattern_replace"].includes(question.type)) {
    const correctOption = question.options?.[Number(question.correctAnswer)];
    if (!correctOption) return;
    question.options = makeValidatedShuffledOptions(correctOption, question.options);
    question.correctAnswer = String(question.options.findIndex((option) => normalizeAnswerText(option) === normalizeAnswerText(correctOption)));
  }
}

function submitBlockExercise() {
  const question = getCurrentBlockExerciseQuestion();
  if (!question) return;
  const state = getBlockQuestionState(question);
  state.attempts = Number(state.attempts || 0) + 1;
  state.status = isGeneratedAnswerCorrect(question, state) ? "correct" : "incorrect";
  renderBlockExercisePanel();
}

function retryBlockExercise() {
  resetCurrentExerciseAnswer();
}

function showBlockAnswer() {
  const question = getCurrentBlockExerciseQuestion();
  if (!question) return;
  const state = getBlockQuestionState(question);
  if (Number(state.attempts || 0) < 1) return;
  state.status = state.status === "answer_viewed" ? "unanswered" : "answer_viewed";
  renderBlockExercisePanel();
}

function moveBlockExercise(delta) {
  const questions = getCurrentExerciseSetQuestions(activeBlockExerciseType);
  const total = questions.length;
  if (!total) return;
  const nextIndex = (getExerciseTypeIndex(activeBlockExerciseType) + delta + total) % total;
  setExerciseTypeIndex(activeBlockExerciseType, nextIndex);
  blockExerciseIndex = nextIndex;
  renderBlockExercisePanel();
}

function moveGlobalBlockExercise(delta) {
  const flat = getFlatBlockExerciseQuestions();
  if (!flat.length) return;
  const currentIndex = flat.findIndex((item) => item.type === activeBlockExerciseType && item.index === getExerciseTypeIndex(activeBlockExerciseType));
  const baseIndex = currentIndex >= 0 ? currentIndex : 0;
  const next = flat[(baseIndex + delta + flat.length) % flat.length];
  activeBlockExerciseType = next.type;
  setExerciseTypeIndex(next.type, next.index);
  blockExerciseIndex = next.index;
  renderEnglishBlocks();
}

function getFlatBlockExerciseQuestions() {
  if (!hasGeneratedExerciseSet()) return [];
  return getBlockAIExerciseTypes().flatMap((type) =>
    getCurrentExerciseSetQuestions(type.id).map((question, index) => ({ type: type.id, question, index }))
  );
}

function moveBlockSourceExample(delta) {
  if (!blockSourceExamples.length) return;
  blockSourceExampleIndex = (blockSourceExampleIndex + delta + blockSourceExamples.length) % blockSourceExamples.length;
  resetExampleDisplayState();
  renderBlockSourceExamples();
}

function isGeneratedAnswerCorrect(question, state) {
  if (["ordering", "translation_build"].includes(question.type)) {
    const expected = Array.isArray(question.correctAnswer) ? question.correctAnswer : splitSentenceToBlocks(question.correctAnswer);
    const actual = Array.isArray(state.arrangedBlocks) ? state.arrangedBlocks : [];
    return expected.length === actual.length && expected.every((block, index) => normalizeAnswerText(block) === normalizeAnswerText(actual[index]));
  }
  if (["choose_correct", "pattern_replace"].includes(question.type)) {
    return String(question.correctAnswer) === String(state.selected || "");
  }
  return normalizeAnswerText(state.selected) === normalizeAnswerText(question.correctAnswer);
}

function formatGeneratedAnswer(answer, question) {
  if (Array.isArray(answer)) return answer.join(" ");
  if (question?.options?.[Number(answer)]) return question.options[Number(answer)];
  return String(answer || "");
}

function normalizeAnswerText(value) {
  return String(value || "").toLowerCase().replace(/\s+/g, " ").replace(/\s+([.!?])/g, "$1").trim();
}

function hasGeneratedExerciseSet() {
  const pattern = getCurrentBlockPattern();
  return Boolean(pattern && isCompleteExerciseSet(blockExerciseBatch, pattern.id));
}

function getCurrentExerciseSetQuestions(type = activeBlockExerciseType) {
  if (!hasGeneratedExerciseSet()) return [];
  return Array.isArray(blockExerciseBatch.exercises?.[type]) ? blockExerciseBatch.exercises[type] : [];
}

function getExerciseTypeIndex(type) {
  const questions = getCurrentExerciseSetQuestions(type);
  if (!questions.length) return 0;
  const key = getExerciseIndexKey(type);
  const index = Number(blockExerciseIndexes[key] || 0);
  return Math.min(Math.max(0, index), questions.length - 1);
}

function setExerciseTypeIndex(type, index) {
  blockExerciseIndexes[getExerciseIndexKey(type)] = index;
}

function getExerciseIndexKey(type) {
  return `${blockExerciseBatch?.id || "draft"}:${type}`;
}

async function generateBlockExercises(options = {}) {
  if (blockGenerating) return;
  const pattern = getCurrentBlockPattern();
  if (!pattern) return;
  const payload = {
    patternId: pattern.id,
    selectedPatternId: pattern.id,
    selectedPattern: makeSelectedPatternPayload(pattern),
    selectedTypes: getBlockAIExerciseTypes().map((type) => type.id),
    countPerType: blockQuestionsPerType,
    sourceExampleIds: getExamplesByPattern(pattern.id).map((example) => example.id),
    blockedSentences: getBlockedBlockSentences(pattern),
    childProfile: { age: 7, level: "current_story_level" }
  };
  const cacheKey = getBlockExerciseCacheKey(payload);
  blockGenerating = true;
  blockExerciseIndex = 0;
  blockExerciseIndexes = {};
  blockAnswerState = {};
  blockExerciseError = "";
  renderEnglishBlocks();
  const aiBatch = await requestBlockExerciseSetFromAI(payload, pattern);
  blockGenerating = false;
  if (blockExerciseError) {
    blockExerciseBatch = null;
    renderEnglishBlocks();
    return;
  }
  const normalizedAiBatch = normalizeExerciseSet(aiBatch, pattern, blockQuestionsPerType);
  if (!normalizedAiBatch || !isAuthenticAiBatch(normalizedAiBatch)) {
    blockExerciseBatch = null;
    blockExerciseError = "AI出题失败，请稍后重试 / AI generation failed";
    renderEnglishBlocks();
    return;
  }
  blockExerciseBatch = normalizedAiBatch;
  saveLatestBlockExerciseBatch(blockExerciseBatch, cacheKey);
  blocksProgress.records.push({ id: pattern.id, type: "ai_exercise_set", count: getTotalExerciseCount(blockExerciseBatch), at: new Date().toISOString() });
  saveBlocksProgress();
  blockExamplesCollapsed = true;
  console.info("[AI_META]", blockExerciseBatch.meta);
  renderEnglishBlocks();
}

function getBlockedBlockSentences(pattern) {
  return unique([
    ...getPatternLocalExamples(pattern).map((example) => example.sentence),
    ...getExamplesByPattern(pattern.id).map((example) => example.english),
    ...generatedPatternExamples.map((example) => example.sentence || example.english)
  ].filter(Boolean)).slice(0, 30);
}

async function requestBlockExerciseSetFromAI(payload, pattern) {
  const makeBody = (attempt = 1, previousError = "") => JSON.stringify({
    ...payload,
    count: payload.countPerType,
    countPerType: payload.countPerType,
    attempt,
    previousError,
    pattern: {
      id: pattern.id,
      displayFormulaZh: pattern.displayFormulaZh,
      displayFormulaEn: pattern.displayFormulaEn,
      explanationZh: pattern.explanationZh,
      localExamples: getPatternLocalExamples(pattern).map(({ sentence, translationZh, blocks }) => ({ sentence, translationZh, blocks })),
      sourceExamples: getExamplesByPattern(pattern.id).slice(0, 8).map(({ english, chinese, sourceTitle }) => ({ english, chinese, sourceTitle }))
    },
    selectedPatternId: pattern.id,
    selectedPattern: makeSelectedPatternPayload(pattern),
    blockedSentences: payload.blockedSentences || []
  });
  let lastError = "";
  const maxAttempts = 2;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    for (const endpoint of getAIEndpoints("/api/english-blocks/generate")) {
      try {
        const response = await fetchWithTimeout(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: makeBody(attempt, formatAIError(lastError)) }, AI_TIMEOUTS.englishBlocks);
        const data = await response.json().catch(() => null);
        if (!response.ok || !data?.ok) {
          lastError = data || { error: `AI 服务返回 ${response.status}`, status: response.status };
          continue;
        }
        const batch = normalizeExerciseSet(validateGeneratedExerciseBatch(data.batch, pattern.id), pattern, payload.countPerType);
        if (batch && getTotalExerciseCount(batch) > 0) return batch;
        lastError = { error: "AI 返回结构不完整", stage: "schema_validate" };
      } catch (error) {
        lastError = error?.stage ? { error: error.message, stage: error.stage } : error?.message || "AI 服务连接失败";
      }
    }
  }
  console.info("English Blocks AI generation failed:", lastError || "unavailable");
  blockExerciseError = formatAIError(lastError || "AI出题失败，请稍后重试");
  return null;
}

function isCompleteExerciseSet(batch, patternId = "") {
  if (!batch?.exercises || typeof batch.exercises !== "object") return false;
  if (patternId && batch.patternId !== patternId) return false;
  return getBlockAIExerciseTypes().every((type) => Array.isArray(batch.exercises[type.id]) && batch.exercises[type.id].length > 0);
}

function normalizeExerciseSet(batch, pattern, countPerType = 3) {
  if (!batch || !pattern) return null;
  const normalizedCount = [1, 3, 5].includes(Number(batch.questionsPerType || countPerType)) ? Number(batch.questionsPerType || countPerType) : 3;
  const grouped = batch.exercises && typeof batch.exercises === "object"
    ? batch.exercises
    : groupQuestionsByType(batch.questions || []);
  const exercises = {};
  for (const type of getBlockAIExerciseTypes()) {
    const existing = Array.isArray(grouped[type.id]) ? grouped[type.id].slice(0, normalizedCount) : [];
    const normalizedQuestions = existing.map((question, index) => normalizeExerciseQuestion(question, pattern, type.id, index)).filter(Boolean);
    if (normalizedQuestions.length !== normalizedCount) return null;
    exercises[type.id] = normalizedQuestions;
  }
  return {
    id: String(batch.id || `blocks-${pattern.id}-${Date.now()}`),
    patternId: pattern.id,
    selectedTypes: getBlockAIExerciseTypes().map((type) => type.id),
    questionsPerType: normalizedCount,
    createdAt: Number(batch.createdAt || Date.now()),
    source: batch.source || "ai_exercise_set",
    meta: batch.meta || null,
    exercises
  };
}

function isAuthenticAiBatch(batch) {
  return isAuthenticAiMeta(batch?.meta);
}

function isAuthenticAiMeta(meta) {
  const provider = meta?.provider;
  const latency = Number(meta?.latencyMs);
  return provider === "deepseek"
    && Boolean(meta?.requestId)
    && Number.isFinite(latency)
    && latency > 0
    && latency < 90000;
}

function markBatchFromCache(batch) {
  return {
    ...batch,
    meta: {
      ...(batch.meta || {}),
      fromCache: true
    }
  };
}

function groupQuestionsByType(questions) {
  return (questions || []).reduce((groups, question) => {
    if (!question?.type) return groups;
    groups[question.type] ||= [];
    groups[question.type].push(question);
    return groups;
  }, {});
}

function normalizeExerciseQuestion(question, pattern, type, index = 0) {
  if (!question) return null;
  if (!question.targetSentence || !question.correctAnswer && question.correctAnswer !== 0) return null;
  const base = {
    ...question,
    id: String(question.id || `${pattern.id}-${type}-${Date.now()}-${index + 1}`),
    type,
    targetPatternId: pattern.id,
    instructionZh: String(question.instructionZh || getDefaultExerciseInstruction(type)),
    promptZh: String(question.promptZh || ""),
    promptEn: String(question.promptEn || ""),
    explanationZh: String(question.explanationZh || ""),
    hintZh: String(question.hintZh || ""),
    targetSentence: String(question.targetSentence || ""),
    targetChinese: String(question.targetChinese || question.promptZh || ""),
    sceneTag: String(question.sceneTag || `scene-${index + 1}`),
    testedPoint: String(question.testedPoint || pattern.displayFormulaZh || pattern.id),
    answerSignature: String(question.answerSignature || question.targetSentence || ""),
    optionRationales: Array.isArray(question.optionRationales) ? question.optionRationales : []
  };
  if (type === "ordering") {
    const correctOrder = normalizeSentenceBlocks(Array.isArray(question.correctAnswer) ? question.correctAnswer : []);
    if (!correctOrder.length) return null;
    return { ...base, blocks: shuffleUntilDifferent(correctOrder), correctAnswer: correctOrder };
  }
  if (type === "translation_build") {
    const correctOrder = normalizeSentenceBlocks(Array.isArray(question.correctAnswer) ? question.correctAnswer : []);
    if (!correctOrder.length) return null;
    const requiredBlocks = normalizeSentenceBlocks(question.requiredBlocks?.length ? question.requiredBlocks : correctOrder);
    const distractorBlocks = normalizeSentenceBlocks(question.distractorBlocks || []);
    const mixedBlocks = normalizeSentenceBlocks(question.blocks || []);
    const candidate = { ...base, requiredBlocks, distractorBlocks, blocks: mixedBlocks, correctAnswer: correctOrder };
    if (!isValidTranslationBuildQuestion(candidate)) return null;
    return candidate;
  }
  if (type === "fill_blank") {
    const correct = String(question.correctAnswer || "");
    if (!correct || !Array.isArray(question.options)) return null;
    const options = makeValidatedShuffledOptions(correct, question.options, index);
    return { ...base, options, correctAnswer: correct };
  }
  if (!Array.isArray(question.options)) return null;
  const correctOption = question.options?.[Number(question.correctAnswer)];
  if (!correctOption) return null;
  const options = makeValidatedShuffledOptions(String(correctOption), question.options, index);
  return { ...base, options, correctAnswer: String(options.findIndex((option) => normalizeAnswerText(option) === normalizeAnswerText(correctOption))) };
}

function getDefaultExerciseInstruction(type) {
  return {
    ordering: "把英文积木排成一句完整的话",
    fill_blank: "选择合适的积木补全句子",
    translation_build: "看中文，用英文积木拼出句子",
    choose_correct: "选择正确的英文句子",
    pattern_replace: "选择一个积木，保持句型不变"
  }[type] || "完成这道AI练习题";
}

function normalizeSentenceBlocks(blocks) {
  return (blocks || []).map((block) => String(block || "").trim()).filter(Boolean);
}

function makeTranslationBuildBlocks(correctOrder, distractorBlocks = [], mixedBlocks = []) {
  const correct = normalizeSentenceBlocks(correctOrder);
  const distractors = uniqueByNormalized(normalizeSentenceBlocks(distractorBlocks)).filter((item) => !correct.some((block) => normalizeAnswerText(block) === normalizeAnswerText(item)));
  const incoming = uniqueByNormalized(normalizeSentenceBlocks(mixedBlocks));
  const hasAllCorrect = correct.every((block) => incoming.some((item) => normalizeAnswerText(item) === normalizeAnswerText(block)));
  const extras = incoming.filter((item) => !correct.some((block) => normalizeAnswerText(block) === normalizeAnswerText(item)));
  const source = hasAllCorrect && extras.length >= 2 ? incoming : [...correct, ...distractors.slice(0, Math.max(2, distractors.length))];
  const completed = uniqueByNormalized(source);
  if (completed.length <= correct.length) return [];
  const shuffled = shuffleUntilDifferent(completed);
  return arraysEqual(shuffled.slice(0, correct.length), correct) ? shuffleUntilDifferent(shuffled) : shuffled;
}

function isValidTranslationBuildQuestion(question) {
  if (!question || question.type !== "translation_build") return true;
  const correct = normalizeSentenceBlocks(question.correctAnswer || []);
  const required = normalizeSentenceBlocks(question.requiredBlocks || []);
  const distractors = normalizeSentenceBlocks(question.distractorBlocks || []);
  const blocks = normalizeSentenceBlocks(question.blocks || []);
  if (!question.targetSentence || !question.targetChinese) return false;
  if (!correct.length || !sameBlockBag(required, correct)) return false;
  if (distractors.length < 2) return false;
  if (blocks.length <= correct.length) return false;
  if (!blockBagContainsAll(blocks, correct)) return false;
  if (!blockBagContainsAll(blocks, required)) return false;
  if (!blockBagContainsAll(blocks, distractors)) return false;
  const answerSentence = joinExerciseBlocks(correct);
  if (normalizeAnswerText(answerSentence) !== normalizeAnswerText(question.targetSentence)) return false;
  if (!targetTokensCoveredByBlocks(question.targetSentence, correct)) return false;
  if (arraysEqual(blocks.slice(0, correct.length).map(normalizeAnswerText), correct.map(normalizeAnswerText))) return false;
  return true;
}

function sameBlockBag(first, second) {
  const firstMap = makeBlockCountMap(first);
  const secondMap = makeBlockCountMap(second);
  if (firstMap.size !== secondMap.size) return false;
  for (const [key, count] of firstMap.entries()) {
    if (secondMap.get(key) !== count) return false;
  }
  return true;
}

function blockBagContainsAll(blocks, required) {
  const available = makeBlockCountMap(blocks);
  for (const [key, count] of makeBlockCountMap(required).entries()) {
    if ((available.get(key) || 0) < count) return false;
  }
  return true;
}

function joinExerciseBlocks(blocks = []) {
  return (blocks || []).join(" ").replace(/\s+([.,!?;:])/g, "$1").trim();
}

function tokenizeEnglishCore(value) {
  return String(value || "").replace(/’/g, "'").toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) || [];
}

function targetTokensCoveredByBlocks(targetSentence, correctBlocks) {
  const target = tokenizeEnglishCore(targetSentence);
  const answer = tokenizeEnglishCore(joinExerciseBlocks(correctBlocks));
  const counts = new Map();
  answer.forEach((token) => counts.set(token, (counts.get(token) || 0) + 1));
  return target.length > 0 && target.every((token) => {
    const count = counts.get(token) || 0;
    if (count <= 0) return false;
    counts.set(token, count - 1);
    return true;
  });
}

function makeValidatedShuffledOptions(correctOption, rawOptions, salt = 0) {
  const correct = String(correctOption || "");
  const options = uniqueByNormalized([correct, ...(rawOptions || [])]).slice(0, 4);
  while (options.length < 4) {
    const filler = `option ${options.length + 1}`;
    if (!options.some((item) => normalizeAnswerText(item) === normalizeAnswerText(filler))) options.push(filler);
  }
  const shuffled = shuffleOptionsWithVariableAnswer(options.slice(0, 4), correct, salt);
  const correctCount = shuffled.filter((option) => normalizeAnswerText(option) === normalizeAnswerText(correct)).length;
  if (correctCount !== 1) return [correct, ...uniqueByNormalized(options.filter((option) => normalizeAnswerText(option) !== normalizeAnswerText(correct)))].slice(0, 4);
  return shuffled;
}

function shuffleOptionsWithVariableAnswer(options, correctOption, salt = 0) {
  const shuffled = shuffleArray(options);
  const correctIndex = shuffled.findIndex((option) => normalizeAnswerText(option) === normalizeAnswerText(correctOption));
  if (correctIndex > 0 || shuffled.length < 2) return shuffled;
  const fallback = [...shuffled];
  const swapIndex = 1 + (Math.abs(Number(salt) || 0) % (fallback.length - 1));
  [fallback[0], fallback[swapIndex]] = [fallback[swapIndex], fallback[0]];
  return fallback;
}

function uniqueByNormalized(values) {
  const seen = new Set();
  return (values || []).map((value) => String(value || "").trim()).filter((value) => {
    const key = normalizeAnswerText(value);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function getTotalExerciseCount(batch) {
  return Object.values(batch?.exercises || {}).reduce((sum, questions) => sum + (Array.isArray(questions) ? questions.length : 0), 0);
}

function validateGeneratedExerciseBatch(batch, patternId) {
  if (batch?.exercises && typeof batch.exercises === "object") return batch;
  if (!batch || !Array.isArray(batch.questions) || !batch.questions.length) return null;
  const allowedTypes = new Set(getBlockAIExerciseTypes().map((item) => item.id));
  const grouped = {};
  batch.questions.map((question, index) => {
    if (!allowedTypes.has(question.type)) return null;
    if (!question.correctAnswer && question.correctAnswer !== 0) return null;
    const item = {
      id: String(question.id || `${patternId}-${Date.now()}-${index}`),
      type: question.type,
      instructionZh: String(question.instructionZh || getGeneratedExerciseLabel(question.type)),
      promptZh: String(question.promptZh || ""),
      promptEn: String(question.promptEn || ""),
      blocks: Array.isArray(question.blocks) ? question.blocks.map(String).slice(0, 12) : [],
      options: Array.isArray(question.options) ? question.options.map(String).slice(0, 6) : [],
      correctAnswer: question.correctAnswer,
      explanationZh: String(question.explanationZh || ""),
      targetSentence: String(question.targetSentence || ""),
      targetChinese: String(question.targetChinese || ""),
      sceneTag: String(question.sceneTag || ""),
      testedPoint: String(question.testedPoint || ""),
      answerSignature: String(question.answerSignature || question.targetSentence || ""),
      slotValues: question.slotValues && typeof question.slotValues === "object" ? question.slotValues : {},
      requiredBlocks: Array.isArray(question.requiredBlocks) ? question.requiredBlocks.map(String).slice(0, 8) : [],
      distractorBlocks: Array.isArray(question.distractorBlocks) ? question.distractorBlocks.map(String).slice(0, 8) : [],
      optionRationales: Array.isArray(question.optionRationales) ? question.optionRationales : [],
      targetPatternId: String(question.targetPatternId || patternId)
    };
    grouped[item.type] ||= [];
    grouped[item.type].push(item);
    return item;
  }).filter(Boolean);
  if (!Object.keys(grouped).length) return null;
  return {
    id: String(batch.id || `batch-${Date.now()}`),
    patternId,
    selectedTypes: Array.isArray(batch.selectedTypes) ? batch.selectedTypes : getBlockAIExerciseTypes().map((type) => type.id),
    createdAt: Number(batch.createdAt || Date.now()),
    meta: batch.meta || null,
    exercises: grouped
  };
}

function getBlockExerciseCacheKey(payload) {
  return JSON.stringify({
    feature: "english_blocks_exercises",
    patternId: payload.patternId,
    selectedTypes: [...(payload.selectedTypes || [])].sort(),
    countPerType: payload.countPerType || payload.count,
    sourceHash: simpleHash(JSON.stringify({
      patternId: payload.patternId,
      sourceExampleIds: payload.sourceExampleIds || [],
      blockedSentences: payload.blockedSentences || []
    })),
    corpusVersion: ENGLISH_WORD_LIBRARY_VERSION,
    promptVersion: ENGLISH_BLOCK_EXERCISE_PROMPT_VERSION,
    schemaVersion: "english-blocks-batch-v1"
  });
}

function loadBlockExerciseCache() {
  try {
    const raw = JSON.parse(localStorage.getItem(ENGLISH_BLOCK_EXERCISE_CACHE_KEY) || "null");
    if (!raw) return { latestKey: "", batches: {} };
    if (raw.questions) return { latestKey: "legacy", batches: { legacy: raw } };
    return { latestKey: raw.latestKey || "", batches: raw.batches || {} };
  } catch {
    return { latestKey: "", batches: {} };
  }
}

function loadLatestBlockExerciseBatch() {
  const cache = loadBlockExerciseCache();
  return cache.latestKey ? cache.batches[cache.latestKey] || null : null;
}

function getCachedBlockExerciseBatch(cacheKey) {
  return loadBlockExerciseCache().batches[cacheKey] || null;
}

function saveLatestBlockExerciseBatch(batch, cacheKey = "latest") {
  if (!isAuthenticAiBatch(batch)) return;
  const cache = loadBlockExerciseCache();
  cache.latestKey = cacheKey;
  cache.batches[cacheKey] = batch;
  const entries = Object.entries(cache.batches).slice(-8);
  localStorage.setItem(ENGLISH_BLOCK_EXERCISE_CACHE_KEY, JSON.stringify({
    latestKey: cache.latestKey,
    batches: Object.fromEntries(entries)
  }));
}

function renderBlockSourceOptions() {
  const select = $("#blocksSourceSelect");
  if (!select) return;
  const options = getBlockSourceFilterOptions();
  if (!options.some((option) => option.id === selectedSourceFilter)) {
    selectedSourceFilter = "all_sources";
    localStorage.setItem(ENGLISH_BLOCK_SOURCE_FILTER_KEY, selectedSourceFilter);
  }
  select.innerHTML = options.map((option) => `<option value="${escapeHtml(option.id)}">${escapeHtml(option.label)}</option>`).join("");
  select.value = selectedSourceFilter;
}

function renderBlockPatternOptions() {
  const select = $("#blocksPatternSelect");
  if (!select) return;
  const patterns = getFilteredBlockPatterns();
  if (!patterns.length) {
    select.innerHTML = `<option value="">当前来源下暂无句型</option>`;
    select.value = "";
    return;
  }
  ensureSelectedPatternInCurrentFilter();
  const grouped = groupPatternsByCategory(patterns);
  select.innerHTML = Object.entries(grouped).map(([category, items]) => `
    <optgroup label="${escapeHtml(getPatternCategoryLabel(category))}">
      ${items.map((pattern) => `<option value="${escapeHtml(pattern.id)}">${escapeHtml(pattern.displayZh)} ｜ ${escapeHtml(pattern.displayEn)}</option>`).join("")}
    </optgroup>
  `).join("");
  select.value = selectedBlockPatternId;
}

function getBlockSourceFilterOptions() {
  return [
    { id: "all_sources", label: "全部来源" },
    { id: "daily_pack", label: "本课内容" },
    { id: "story_zoo", label: "Story 1 · ZOO" },
    { id: "story_kindergarten", label: "Story 2 · Kindergarten" },
    { id: "story_primary_school", label: "Story 3 · Hello, School" },
    { id: "prior_lessons", label: "已学语法" },
    { id: "grade_one_core", label: "一年级核心" },
    { id: "textbook_core", label: "教材结构" }
  ];
}

function groupPatternsByCategory(patterns) {
  return patterns.reduce((groups, pattern) => {
    groups[pattern.category] ||= [];
    groups[pattern.category].push(pattern);
    return groups;
  }, {});
}

function getPatternCategoryLabel(category) {
  return {
    greeting: "问候与介绍",
    self_introduction: "问候与介绍",
    object_identification: "物品与位置",
    location: "物品与位置",
    preference: "喜好与想做",
    want_need_like: "喜好与想做",
    ability: "能力与动作",
    action: "能力与动作",
    there_be: "疑问句",
    question: "疑问句",
    classroom_instruction: "课堂指令",
    imperative: "课堂指令",
    possession: "物品与位置",
    present_continuous: "已学语法",
    time_scene: "时间场景"
  }[category] || "已学语法";
}

function getFilteredBlockPatterns() {
  const patterns = getAllBlockPatterns();
  if (selectedSourceFilter === "all_sources") return patterns;
  return patterns.filter((pattern) => pattern.sourceTags?.includes(selectedSourceFilter) || pattern.sources?.includes(selectedSourceFilter));
}

function getAllBlockPatterns() {
  const dailyPattern = getTodayPackBlockPattern();
  return dailyPattern ? [dailyPattern, ...ENGLISH_BLOCK_PATTERNS] : ENGLISH_BLOCK_PATTERNS;
}

function getCurrentBlockPattern() {
  const patterns = getFilteredBlockPatterns();
  if (!patterns.length) return null;
  let pattern = patterns.find((item) => item.id === selectedBlockPatternId);
  if (!pattern) {
    pattern = patterns[0];
    selectedBlockPatternId = pattern.id;
    localStorage.setItem(ENGLISH_BLOCK_SELECTED_PATTERN_KEY, selectedBlockPatternId);
  }
  return pattern;
}

function ensureSelectedPatternInCurrentFilter() {
  const patterns = getFilteredBlockPatterns();
  if (!patterns.length) return;
  if (!patterns.some((pattern) => pattern.id === selectedBlockPatternId)) {
    selectedBlockPatternId = patterns[0].id;
    localStorage.setItem(ENGLISH_BLOCK_SELECTED_PATTERN_KEY, selectedBlockPatternId);
  }
}

function setSelectedBlockPatternId(patternId) {
  const patterns = getFilteredBlockPatterns();
  const next = patterns.find((pattern) => pattern.id === patternId) || patterns[0];
  if (!next) return;
  selectedBlockPatternId = next.id;
  localStorage.setItem(ENGLISH_BLOCK_SELECTED_PATTERN_KEY, selectedBlockPatternId);
  clearBlockPatternWorkState();
  renderEnglishBlocks();
}

function clearBlockPatternWorkState() {
  currentPatternExampleIndex = 0;
  blockExampleDisplayMode = "default_pattern_example";
  blockExamplesCollapsed = false;
  blockSourceExampleIndex = 0;
  blockExampleTranslationVisible = false;
  generatedPatternExamples = [];
  generatedPatternExampleIndex = 0;
  generatedPatternExamplesVisible = false;
  blockExampleError = "";
  blockExerciseBatch = null;
  blockExerciseIndex = 0;
  blockExerciseIndexes = {};
  blockAnswerState = {};
  blockExerciseError = "";
  activeBlockExerciseType = "ordering";
  resetPatternExampleDisplayState();
  resetExampleDisplayState();
}

function makeSelectedPatternPayload(pattern) {
  return {
    id: pattern.id,
    displayZh: pattern.displayZh || pattern.displayFormulaZh,
    displayEn: pattern.displayEn || pattern.displayFormulaEn,
    displayFormulaZh: pattern.displayFormulaZh || pattern.displayZh,
    displayFormulaEn: pattern.displayFormulaEn || pattern.displayEn,
    explanationZh: pattern.explanationZh || "",
    sourceTags: pattern.sourceTags || pattern.sources || [],
    exampleSeeds: (pattern.exampleSeeds || getPatternLocalExamples(pattern).map((example) => ({
      english: example.sentence || example.english,
      chinese: example.translationZh || example.chinese,
      source: example.sourceTitle || ""
    }))).slice(0, 8)
  };
}

function rotateCurrentPatternVariant() {
  const pattern = getCurrentBlockPattern();
  if (!pattern?.slots?.length) return;
  blocksProgress.variants[pattern.id] = ((blocksProgress.variants[pattern.id] || 0) + 1) % Math.max(1, pattern.slots[0].options.length);
  saveBlocksProgress();
}

function getPatternVariant(pattern) {
  const slot = pattern.slots?.[0];
  if (!slot?.options?.length) return pattern;
  const index = blocksProgress.variants[pattern.id] || 0;
  const value = slot.options[index % slot.options.length];
  const example = pattern.example.replace(slot.id === "verbPhrase" ? "climb the mountain" : slot.id === "schoolThing" ? "schoolbag" : slot.id === "place" ? "on the desk" : "", value);
  return { ...pattern, example, blocks: makeBlocksForVariant(pattern, value) };
}

function makeBlocksForVariant(pattern, value) {
  if (pattern.id === "want_to_do") return ["I", "want to", ...value.split(" ")];
  if (pattern.id === "here_is_my") return ["Here is", `my ${value}`];
  if (pattern.id === "schoolbag_place") return ["My schoolbag", "is", ...value.split(" ")];
  return pattern.blocks;
}

function renderBlockExercise(rawPattern, type) {
  const pattern = getPatternVariant(rawPattern);
  if (type === "replacement") return renderReplacementExercise(pattern);
  if (type === "qa") return renderQAExercise(pattern);
  if (type === "choice") return renderChoiceExercise(pattern);
  if (type === "zhToEn") return renderZhToEnExercise(pattern);
  if (type === "dialog") return renderDialogExercise(pattern);
  if (type === "error") return renderErrorExercise(pattern);
  return renderOrderingExercise(pattern);
}

function renderOrderingExercise(pattern) {
  return `
    <p class="blocks-prompt">把积木排成一句完整的话</p>
    <div class="block-bank">${shuffleArray(pattern.blocks).map((block) => `<button class="block-chip" type="button">${escapeHtml(block)}</button>`).join("")}</div>
    <div class="blocks-answer">${escapeHtml(pattern.example)}</div>
    <p class="blocks-translation">${escapeHtml(pattern.translationZh)}</p>
  `;
}

function renderReplacementExercise(pattern) {
  const slot = pattern.slots?.[0];
  return `
    <p class="blocks-prompt">替换一个积木，句型不变</p>
    <div class="blocks-answer">${escapeHtml(pattern.example)}</div>
    <div class="block-bank">${(slot?.options || ["book", "pencil"]).map((option) => `<button class="block-chip" type="button">${escapeHtml(option)}</button>`).join("")}</div>
  `;
}

function renderQAExercise(pattern) {
  const q = pattern.id === "whats_your_name" ? "What's your name?" : pattern.example.includes("?") ? pattern.example : "Can he swim?";
  const a = pattern.answer || (q.includes("Can") ? "Yes, he can." : "My name is Helen.");
  return `
    <p class="blocks-prompt">问答配对</p>
    <div class="dialog-line"><strong>Q</strong>${escapeHtml(q)}</div>
    <div class="dialog-line"><strong>A</strong>${escapeHtml(a)}</div>
  `;
}

function renderChoiceExercise(pattern) {
  return `
    <p class="blocks-prompt">选择正确积木</p>
    <div class="blocks-answer">She ___ a purple bag.</div>
    <div class="block-bank">${["have", "has", "is", "are"].map((option) => `<button class="block-chip" type="button">${escapeHtml(option)}</button>`).join("")}</div>
  `;
}

function renderZhToEnExercise(pattern) {
  return `
    <p class="blocks-prompt">看中文搭英文</p>
    <div class="blocks-translation">${escapeHtml(pattern.translationZh)}</div>
    <div class="block-bank">${pattern.blocks.map((block) => `<button class="block-chip" type="button">${escapeHtml(block)}</button>`).join("")}</div>
    <div class="blocks-answer">${escapeHtml(pattern.example)}</div>
  `;
}

function renderDialogExercise(pattern) {
  return `
    <p class="blocks-prompt">对话接龙</p>
    <div class="dialog-line"><strong>Amy</strong>Hello! I'm Amy. What's your name?</div>
    <div class="dialog-line"><strong>Helen</strong>${escapeHtml(pattern.answer || "My name is Helen.")}</div>
  `;
}

function renderErrorExercise(pattern) {
  return `
    <p class="blocks-prompt">找出错误积木</p>
    <div class="block-bank">${(pattern.blocks || ["She", "are", "happy"]).map((block) => `<button class="block-chip ${block === (pattern.errorBlock || "are") ? "error-chip" : ""}" type="button">${escapeHtml(block)}</button>`).join("")}</div>
    <div class="blocks-answer">正确：${escapeHtml(pattern.correctedExample || "She is happy.")}</div>
  `;
}

function getBlockExerciseLabel(type) {
  return {
    ordering: "句子排序 / Ordering",
    replacement: "替换积木 / Replacement",
    qa: "问答配对 / Q&A",
    choice: "选择正确积木 / Choice",
    zhToEn: "看中文搭英文 / Chinese to English",
    dialog: "对话接龙 / Dialogue",
    error: "找出错误积木 / Error Fix"
  }[type] || "句子排序 / Ordering";
}

function getBlockSourceLabel(source) {
  return {
    story_zoo: "Story 1",
    story_kindergarten: "Story 2",
    story_primary_school: "Story 3",
    beijing_grade1_semester_1: "北京版一年级上册",
    prior_lessons: "已学句型"
  }[source] || source;
}

function shuffleArray(values) {
  const output = [...values];
  for (let index = output.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [output[index], output[swapIndex]] = [output[swapIndex], output[index]];
  }
  return output;
}

function arraysEqual(first, second) {
  return first.length === second.length && first.every((item, index) => item === second[index]);
}

function shuffleUntilDifferent(correctOrder) {
  if (correctOrder.length < 2) return [...correctOrder];
  for (let attempt = 0; attempt < 10; attempt += 1) {
    const shuffled = shuffleArray(correctOrder);
    if (!arraysEqual(shuffled, correctOrder)) return shuffled;
  }
  const fallback = [...correctOrder];
  [fallback[0], fallback[1]] = [fallback[1], fallback[0]];
  return fallback;
}

function findInCard(card, kind, value) {
  if (!card) return null;
  const attr = kind === "pinyin" ? "pinyinFor" : kind === "words" ? "wordsFor" : "meaningFor";
  const selector = kind === "pinyin" ? "[data-pinyin-for]" : kind === "words" ? "[data-words-for]" : "[data-meaning-for]";
  return [...card.querySelectorAll(selector)]
    .find((item) => item.dataset[attr] === value) || card.querySelector(selector);
}

function normalizeEnglishText(input) {
  return String(input || "")
    .normalize("NFKC")
    .replaceAll("’", "'")
    .replaceAll("‘", "'")
    .replaceAll("“", '"')
    .replaceAll("”", '"')
    .toLowerCase()
    .trim();
}

function normalizeEnglishWord(input) {
  const token = tokenizeEnglishSentence(input)[0];
  return token || normalizeEnglishText(input);
}

function normalizeEnglishFocusWord(input) {
  const text = typeof input === "string" ? input : input?.text;
  if (typeof text !== "string" || text === "[object Object]") return null;
  const id = normalizeEnglishWord(text);
  if (!id || id === "object") return null;
  return {
    id,
    text: text.trim(),
    meaningZh: typeof input === "object" ? input.meaningZh || input.chinese || "" : ""
  };
}

function tokenizeEnglishSentence(sentence) {
  return normalizeEnglishText(sentence).match(/[a-z]+(?:'[a-z]+)?/g) || [];
}

function buildWordExampleIndex(examples) {
  return examples.reduce((index, example) => {
    unique(example.normalizedTokens || []).forEach((token) => {
      index[token] ||= [];
      index[token].push(example.id);
    });
    return index;
  }, {});
}

function getExamplesByWord(word) {
  const normalized = normalizeEnglishWord(word?.normalized || word?.text || word);
  const ids = WORD_EXAMPLE_INDEX[normalized] || [];
  const byId = new Map(SOURCE_EXAMPLES.map((example) => [example.id, example]));
  const priority = { story_primary_school: 1, story_kindergarten: 2, story_zoo: 3 };
  return ids
    .map((id) => byId.get(id))
    .filter(Boolean)
    .sort((a, b) => {
      const bodyPriority = (a.kind === "body" ? 0 : 1) - (b.kind === "body" ? 0 : 1);
      return bodyPriority || (priority[a.sourceId] || 9) - (priority[b.sourceId] || 9) || a.order - b.order;
    });
}

function getStoryExamplesForWord(word) {
  return getExamplesByWord(word).filter((example) => example.sourceType === "story");
}

function getExampleIdsByWord(word) {
  return getExamplesByWord(word).map((example) => example.id);
}

function getExamplesByPattern(patternId) {
  const matches = SOURCE_EXAMPLES.filter((example) => doesExampleMatchPattern(example, patternId));
  if (matches.length) return matches.sort((a, b) => (a.sourceId > b.sourceId ? 1 : -1) || a.order - b.order);
  const pattern = ENGLISH_BLOCK_PATTERNS.find((item) => item.id === patternId);
  return (pattern?.exampleSeeds || [])
    .filter((seed) => seed.source && seed.source !== "AI Example")
    .map((seed, index) => ({
      id: `${patternId}-source-seed-${index + 1}`,
      english: seed.english,
      chinese: seed.chinese,
      sourceTitle: seed.source,
      sourceId: seed.source,
      order: index + 1,
      normalizedTokens: tokenizeEnglishSentence(seed.english)
    }));
}

function doesExampleMatchPattern(example, patternId) {
  const tokens = example.normalizedTokens || [];
  const english = normalizeEnglishText(example.english);
  if (patternId === "want_to_do" || patternId === "subject_want_to_verb") return hasAdjacentTokens(tokens, "want", "to") || hasAdjacentTokens(tokens, "wants", "to");
  if (patternId === "here_is_my" || patternId === "here_is_my_thing") return english.includes("here is my") || english.includes("here are my");
  if (patternId === "whats_your_name" || patternId === "what_is_your_name") return tokens.includes("what's") && tokens.includes("name");
  if (patternId === "have_has" || patternId === "subject_has_object") return tokens.includes("has") || tokens.includes("have");
  if (patternId === "schoolbag_place" || patternId === "thing_is_place") return ["on", "under", "near", "in"].some((token) => tokens.includes(token)) && (tokens.includes("is") || tokens.includes("are"));
  if (patternId === "dialog_name" || patternId === "self_intro_im_name") return tokens.includes("i'm") || tokens.includes("hello") || tokens.includes("name") || tokens.includes("meet");
  if (patternId === "error_be") return tokens.includes("she") && tokens.includes("is");
  if (patternId === "parallel_actions" || patternId === "subject_simple_present_verb_object") return tokens.includes("run") || tokens.includes("read") || tokens.includes("eat") || tokens.includes("drink");
  if (patternId === "do_you_want_to_verb") return tokens.includes("do") && tokens.includes("you") && hasAdjacentTokens(tokens, "want", "to");
  if (patternId === "subject_like_object") return tokens.includes("like") || tokens.includes("love");
  if (patternId === "do_you_like_object") return tokens.includes("do") && tokens.includes("you") && tokens.includes("like");
  if (patternId === "can_subject_verb") return tokens.includes("can") && example.english.includes("?");
  if (patternId === "subject_can_verb") return tokens.includes("can") && !example.english.includes("?");
  if (patternId === "where_be_subject") return tokens.includes("where");
  if (patternId === "imperative_verb_object") return ["look", "open", "show"].some((token) => tokens.includes(token));
  return false;
}

function hasAdjacentTokens(tokens, first, second) {
  return tokens.some((token, index) => token === first && tokens[index + 1] === second);
}

function resetEnglishExamplePanel() {
  englishStoryExampleMatches = [];
  englishStoryExampleIndex = 0;
  englishCurrentExampleSentence = "";
  resetExampleDisplayState();
  const panel = $("#englishExamplePanel");
  if (panel) {
    panel.hidden = true;
    panel.innerHTML = "";
  }
  if ("speechSynthesis" in window) speechSynthesis.cancel();
}

function showStoryExample(word = currentEnglishWord) {
  currentEnglishWord = word;
  selectedEnglishCardId = word?.id || "";
  if (!currentEnglishWord) return;
  englishExamplePanelMode = "story";
  incrementEnglishExampleUsage("originalExampleViews");
  englishStoryExampleMatches = getStoryExamplesForWord(currentEnglishWord);
  englishStoryExampleIndex = 0;
  resetExampleDisplayState();
  renderStoryExamplePanel();
  updateEnglishSelectedCard();
}

function renderStoryExamplePanel() {
  const panel = $("#englishExamplePanel");
  if (!panel || !currentEnglishWord) return;
  panel.hidden = false;
  const item = englishStoryExampleMatches[englishStoryExampleIndex];
  englishCurrentExampleSentence = item?.english || "";
  panel.innerHTML = renderSourceExampleCarousel({
    label: "原文例句 / Source Example",
    examples: englishStoryExampleMatches,
    index: englishStoryExampleIndex,
    prevAttr: "data-story-example-prev",
    nextAttr: "data-story-example-next",
    emptyTitle: "该词目前没有录入可核对的原文例句",
    emptyHint: "可以试试“积木例句”，它会明确标记为 AI 生成",
    currentWord: currentEnglishWord.normalized,
    phoneticsVisible: englishExamplePhoneticsVisible,
    translationVisible: englishExampleTranslationVisible
  });
}

function renderSourceExampleCarousel({ label, examples, index, prevAttr, nextAttr, emptyTitle, emptyHint, currentWord, phoneticsVisible = false, translationVisible = false }) {
  if (!examples?.length) {
    return `
      <div class="example-kicker">${escapeHtml(label)}</div>
      <p class="example-empty">${escapeHtml(emptyTitle)}</p>
      <p class="example-hint">${escapeHtml(emptyHint)}</p>
    `;
  }
  const item = examples[index] || examples[0];
  const canMove = examples.length > 1;
  return `
    <div class="source-carousel-top">
      <span>${escapeHtml(item.sourceTitle || item.storyTitle || label)}</span>
      <strong>${index + 1} / ${examples.length}</strong>
    </div>
    <div class="source-carousel-row">
      ${canMove ? `<button class="carousel-arrow" ${prevAttr}="true" type="button" aria-label="上一条例句">‹</button>` : `<span></span>`}
      <div class="source-carousel-copy">
        <div class="example-kicker">${escapeHtml(label)}</div>
        <button class="example-english example-text-button" data-example-text="true" type="button">${highlightExampleWord(item.english, currentWord)}</button>
        ${phoneticsVisible ? renderSentencePhonetics(item.english) : ""}
        ${translationVisible ? `<p class="example-chinese">${escapeHtml(item.chinese || "")}</p>` : ""}
        <button class="button ghost compact-button" data-example-translation="true" type="button">${translationVisible ? "隐藏中文" : "查看中文"}</button>
      </div>
      ${canMove ? `<button class="carousel-arrow" ${nextAttr}="true" type="button" aria-label="下一条例句">›</button>` : `<span></span>`}
    </div>
  `;
}

function highlightExampleWord(sentence, currentWord) {
  if (!currentWord) return escapeHtml(sentence || "");
  const normalized = normalizeEnglishWord(currentWord);
  const parts = String(sentence || "").split(/([A-Za-z]+(?:[’'][A-Za-z]+)?)/g);
  return parts.map((part) => normalizeEnglishWord(part) === normalized
    ? `<mark class="example-highlight">${escapeHtml(part)}</mark>`
    : escapeHtml(part)
  ).join("");
}

function renderSentencePhonetics(sentence, actionAttr = "data-example-phonetics") {
  const tokens = getSentencePhoneticTokens(sentence);
  if (!tokens.length) return "";
  return `
    <button class="sentence-phonetics" ${actionAttr}="true" type="button" aria-label="朗读完整英文例句">
      ${tokens.map((token) => `
        <span class="sentence-phonetic-token">
          <strong>${escapeHtml(token.text)}</strong>
          <small>${escapeHtml(token.phonetic)}</small>
        </span>
      `).join("")}
    </button>
  `;
}

function getSentencePhoneticTokens(sentence) {
  const words = String(sentence || "").match(/[A-Za-z]+(?:[’'][A-Za-z]+)?/g) || [];
  return words.map((text) => ({
    text,
    phonetic: getReliableEnglishPhonetic(normalizeEnglishWord(text))
  }));
}

function getReliableEnglishPhonetic(word) {
  const normalized = normalizeEnglishWord(word);
  const entry = ENGLISH_PRONUNCIATIONS[normalized];
  const phonetic = (englishProgress.settings?.voiceLang || "en-US") === "en-GB" ? entry?.ipaUK || entry?.ipaUS || "" : entry?.ipaUS || entry?.ipaUK || "";
  return phonetic || makeReadablePhoneticFallback(normalized);
}

function resetExampleDisplayState() {
  englishExamplePhoneticsVisible = false;
  englishExampleTranslationVisible = false;
}

function toggleExamplePhonetics(source) {
  const sentence = source === "blockSource"
    ? blockSourceExamples[blockSourceExampleIndex]?.english || ""
    : source === "generatedPattern"
      ? generatedPatternExamples[generatedPatternExampleIndex]?.english || ""
      : englishCurrentExampleSentence;
  const willShow = !englishExamplePhoneticsVisible;
  englishExamplePhoneticsVisible = willShow;
  if (willShow) speakEnglishText(sentence, true);
  if (source === "blockSource") renderBlockSourceExamples();
  else if (source === "generatedPattern") renderGeneratedPatternExamples();
  else if (englishExamplePanelMode === "block") renderBlockExamplePanel(englishCurrentBlockExample);
  else renderStoryExamplePanel();
}

function toggleExampleTranslation(source) {
  englishExampleTranslationVisible = !englishExampleTranslationVisible;
  if (source === "blockSource") renderBlockSourceExamples();
  else if (source === "generatedPattern") renderGeneratedPatternExamples();
  else if (englishExamplePanelMode === "block") renderBlockExamplePanel(englishCurrentBlockExample);
  else renderStoryExamplePanel();
}

function moveStoryExample(delta) {
  if (!englishStoryExampleMatches.length) return;
  englishStoryExampleIndex = (englishStoryExampleIndex + delta + englishStoryExampleMatches.length) % englishStoryExampleMatches.length;
  resetExampleDisplayState();
  renderStoryExamplePanel();
}

async function showBlockExample(word = currentEnglishWord, forceNew = false) {
  currentEnglishWord = word;
  selectedEnglishCardId = word?.id || "";
  if (!currentEnglishWord || englishBlockExampleInFlight) return;
  englishExamplePanelMode = "block";
  resetExampleDisplayState();
  updateEnglishSelectedCard();
  incrementEnglishExampleUsage(forceNew ? "generatedExampleRefreshes" : "generatedExampleViews");
  const cached = getCachedBlockExample(currentEnglishWord.id, forceNew);
  if (cached) {
    renderBlockExamplePanel(cached);
    return;
  }
  englishBlockExampleInFlight = true;
  renderBlockLoadingPanel();
  const generated = await requestBlockExample(forceNew);
  englishBlockExampleInFlight = false;
  if (generated) {
    renderBlockExamplePanel(generated);
  } else {
    renderBlockExampleErrorPanel();
  }
  updateEnglishSelectedCard();
}

function renderBlockLoadingPanel() {
  const panel = $("#englishExamplePanel");
  panel.hidden = false;
  panel.innerHTML = `
    <div class="example-kicker">积木例句 / Block Sentence</div>
    <p class="example-empty">正在搭积木……</p>
  `;
}

function renderBlockExampleErrorPanel() {
  const panel = $("#englishExamplePanel");
  if (!panel) return;
  panel.hidden = false;
  panel.innerHTML = `
    <div class="example-kicker">AI积木例句 / Block Sentence</div>
    <p class="example-empty">AI例句生成失败，请稍后重试。</p>
    <p class="example-hint">系统不会用本地例句冒充 AI 结果。</p>
  `;
}

function renderBlockExamplePanel(example) {
  const panel = $("#englishExamplePanel");
  if (!panel) return;
  if (!example) return;
  englishCurrentBlockExample = example;
  englishCurrentExampleSentence = example.sentence || "";
  panel.hidden = false;
  panel.innerHTML = `
    <div class="example-kicker">AI积木例句 / Block Sentence</div>
    <button class="example-english example-text-button" data-example-text="true" type="button">${escapeHtml(example.sentence || "这次没有搭好，再试一次吧。")}</button>
    ${englishExamplePhoneticsVisible ? renderSentencePhonetics(example.sentence || "") : ""}
    ${englishExampleTranslationVisible ? `<p class="example-chinese">${escapeHtml(example.translationZh || "")}</p>` : ""}
    <div class="example-blocks">
      ${(example.blocks || []).map((block) => `<span>${escapeHtml(block)}</span>`).join("")}
    </div>
    <div class="example-actions">
      <button class="button ghost compact-button" data-example-translation="true" type="button">${englishExampleTranslationVisible ? "隐藏中文" : "查看中文"}</button>
      <button class="button ghost compact-button" data-block-example-refresh="true" type="button">再来一个</button>
    </div>
  `;
}

async function requestBlockExample(forceNew) {
  const payload = {
    task: "generate_block_sentence",
    targetWord: currentEnglishWord.normalized,
    displayWord: currentEnglishWord.text,
    meaningZh: currentEnglishWord.chinese || getEnglishMeaning(currentEnglishWord.normalized),
    sources: currentEnglishWord.sources,
    level: ENGLISH_BLOCK_EXAMPLE_LEVEL,
    childAge: 7,
    forceNew: Boolean(forceNew),
    recentExamples: getCachedBlockExamples(currentEnglishWord.id).slice(-3).map((item) => item.sentence),
    storySentences: STORY_SENTENCES.map(({ storyId, storyTitle, order, english, chinese }) => ({ storyId, storyTitle, order, english, chinese })),
    allowedVocabulary: englishLibrary
      .filter((word) => ["learned", "learning"].includes(word.learningStatus))
      .map((word) => word.normalized)
      .slice(0, 260),
    allowedPatterns: ENGLISH_PATTERN_LIBRARY,
    requirements: {
      mustContainTargetWord: true,
      preserveDisplayedFormWhenNatural: true,
      maxNewWords: 1,
      maxSentenceLength: 12,
      useSimpleGrammar: true,
      returnChineseTranslation: true,
      returnBlocks: true
    }
  };
  const body = JSON.stringify(payload);
  let lastError = "";
  for (const endpoint of getAIEndpoints("/api/generate-block-example")) {
    try {
      const response = await fetchWithTimeout(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body }, AI_TIMEOUTS.examples);
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.ok) {
        lastError = data?.error || `AI 服务返回 ${response.status}`;
        continue;
      }
      const example = validateBlockExample(data.example, currentEnglishWord);
      if (example?.meta && isAuthenticAiMeta(example.meta)) {
        cacheBlockExample(currentEnglishWord.id, example);
        console.info("[AI_META]", example.meta);
        return example;
      }
    } catch (error) {
      lastError = error?.stage ? { error: error.message, stage: error.stage } : error?.message || "AI 服务连接失败";
    }
  }
  console.info("English word block example failed:", lastError || "unavailable");
  return null;
}

function validateBlockExample(example, word) {
  if (!example?.sentence || !example?.translationZh) return null;
  const sentenceTokens = tokenizeEnglishSentence(example.sentence);
  const target = normalizeEnglishWord(word.normalized);
  if (!sentenceTokens.includes(target)) return null;
  if (sentenceTokens.length > 14) return null;
  const blocks = Array.isArray(example.blocks) && example.blocks.length ? example.blocks : [example.sentence];
  const combined = blocks.join(" ").replace(/\s+/g, " ").replace(/\s+([.!?])/g, "$1").trim();
  const normalizedCombined = combined.replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/\s+/g, " ").trim();
  const normalizedSentence = String(example.sentence).replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/\s+/g, " ").trim();
  if (normalizedCombined !== normalizedSentence && blocks.length > 1) return null;
  return {
    sentence: example.sentence,
    translationZh: example.translationZh,
    blocks,
    targetWord: example.targetWord || word.text,
    pattern: example.pattern || "",
    grammarPointZh: example.grammarPointZh || "",
    newWords: Array.isArray(example.newWords) ? example.newWords.slice(0, 3) : [],
    createdAt: example.createdAt || Date.now(),
    meta: example.meta || null
  };
}

function getBlockExampleCache() {
  try {
    return JSON.parse(localStorage.getItem(ENGLISH_BLOCK_EXAMPLE_CACHE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveBlockExampleCache(cache) {
  localStorage.setItem(ENGLISH_BLOCK_EXAMPLE_CACHE_KEY, JSON.stringify(cache));
}

function getBlockCacheKey(wordId) {
  return `block-example:${wordId}:${ENGLISH_BLOCK_EXAMPLE_LEVEL}:${ENGLISH_WORD_LIBRARY_VERSION}:${ENGLISH_BLOCK_EXAMPLE_PROMPT_VERSION}`;
}

function getCachedBlockExamples(wordId) {
  return getBlockExampleCache()[getBlockCacheKey(wordId)]?.examples || [];
}

function getCachedBlockExample(wordId, forceNew) {
  const examples = getCachedBlockExamples(wordId);
  if (!examples.length || forceNew) return null;
  const latest = examples[examples.length - 1];
  if (!isAuthenticAiMeta(latest?.meta)) return null;
  return { ...latest, meta: { ...latest.meta, fromCache: true } };
}

function cacheBlockExample(wordId, example) {
  const cache = getBlockExampleCache();
  const key = getBlockCacheKey(wordId);
  const existing = cache[key]?.examples || [];
  const next = [...existing.filter((item) => item.sentence !== example.sentence), example].slice(-5);
  cache[key] = { word: wordId, level: ENGLISH_BLOCK_EXAMPLE_LEVEL, examples: next };
  saveBlockExampleCache(cache);
}

function incrementEnglishExampleUsage(key) {
  englishProgress.exampleUsage ||= {};
  englishProgress.exampleUsage[key] = (englishProgress.exampleUsage[key] || 0) + 1;
  saveEnglishProgress();
}

function buildEnglishWordLibrary() {
  const sourceGroups = [
    { source: "story_zoo", words: STORY_ZOO_WORDS, baseWeight: 4 },
    { source: "story_kindergarten", words: STORY_KINDERGARTEN_WORDS, baseWeight: 4 },
    { source: "story_primary_school", words: STORY_PRIMARY_SCHOOL_WORDS, baseWeight: 5 },
    { source: "prior_lessons", words: PRIOR_LESSON_WORDS, baseWeight: 3 },
    ...getDynamicEnglishSourceGroups(),
    ...getBeijingTextbookSourceGroups(),
    { source: "grade_one_core", words: GRADE_ONE_CORE_WORDS, baseWeight: 1 }
  ];
  const byWord = new Map();
  sourceGroups.forEach((group) => {
    group.words.forEach((raw) => {
      const rawText = typeof raw === "string" ? raw : raw.text || raw.id;
      const normalized = normalizeEnglishWord(rawText);
      if (!normalized) return;
      const dynamicMeaning = typeof raw === "string" ? "" : raw.meaningZh || raw.chinese || "";
      const existing = byWord.get(normalized);
      const next = existing || {
        id: normalized,
        normalized,
        text: typeof raw === "string" ? DISPLAY_OVERRIDES[normalized] || normalized : raw.text || DISPLAY_OVERRIDES[normalized] || normalized,
        sources: [],
        exampleIds: getExampleIdsByWord(normalized),
        chinese: dynamicMeaning || getEnglishMeaning(normalized),
        baseWeight: group.baseWeight
      };
      if (!next.sources.includes(group.source)) next.sources.push(group.source);
      next.baseWeight = Math.max(next.baseWeight, group.baseWeight);
      next.chinese = dynamicMeaning || next.chinese || getEnglishMeaning(normalized);
      if (typeof raw !== "string") {
        next.packId = raw.packId || next.packId || "";
        next.packDate = raw.packDate || next.packDate || "";
        next.sourceSentence = raw.sourceSentence || raw.anchorSentence || next.sourceSentence || "";
        next.translationZh = raw.translationZh || next.translationZh || "";
      }
      byWord.set(normalized, next);
    });
  });
  return [...byWord.values()].map((word) => ({
    ...word,
    exampleIds: getExampleIdsByWord(word.normalized),
    learningStatus: getEnglishLearningStatus(word.sources)
  })).sort((a, b) => {
    const score = getEnglishSourcePriority(b) - getEnglishSourcePriority(a);
    return score || a.normalized.localeCompare(b.normalized);
  });
}

function getDynamicEnglishSourceGroups() {
  const groups = {};
  getDynamicEnglishWordsFromPacks().forEach((item) => {
    const source = item.source || "daily_pack";
    groups[source] ||= { source, words: [], baseWeight: 6 };
    groups[source].words.push(item);
  });
  return Object.values(groups);
}

function getBeijingTextbookSourceGroups() {
  const units = BEIJING_GRADE1_SEMESTER_1_LIBRARY.units || [];
  const allWords = unique([
    ...BEIJING_GRADE1_SEMESTER_1_WORDS,
    ...units.flatMap((unit) => unit.words || [])
  ]).filter(Boolean);
  const groups = [];
  if (allWords.length) {
    groups.push({ source: "beijing_grade1_semester_1", words: allWords, baseWeight: 2 });
  }
  units.forEach((unit) => {
    const words = unique(unit.words || []).filter(Boolean);
    if (!words.length) return;
    groups.push({
      source: unit.id || `beijing_grade1_semester_1_unit_${unit.unitNumber}`,
      words,
      baseWeight: unit.learningStatus === "locked" ? 0.4 : 2
    });
  });
  return groups;
}

function getEnglishLearningStatus(sources) {
  if (sources.some((source) => source.startsWith("daily_pack:"))) return "learning";
  if (sources.includes("story_primary_school") || sources.includes("prior_lessons")) return "learning";
  if (sources.includes("story_zoo") || sources.includes("story_kindergarten")) return "learned";
  if (sources.some((source) => source.startsWith("beijing_grade1_semester_1"))) return "preview";
  return "preview";
}

function getEnglishMeaning(word) {
  return ENGLISH_MEANINGS[normalizeEnglishWord(word)] || "一年级英语认读词";
}

function getEnglishSourcePriority(word) {
  let score = 0;
  if (word.sources.some((source) => source.startsWith("daily_pack:"))) score += 12;
  if (word.sources.includes("story_primary_school")) score += 10;
  if (word.sources.includes("story_kindergarten")) score += 8;
  if (word.sources.includes("story_zoo")) score += 8;
  if (word.sources.includes("prior_lessons")) score += 7;
  if (word.sources.includes("beijing_grade1_semester_1")) score += 5;
  if (word.sources.some((source) => source.startsWith("beijing_grade1_semester_1_unit_"))) score += 4;
  if (word.sources.includes("grade_one_core")) score += 2;
  return score;
}

function loadEnglishProgress() {
  const fallback = makeEnglishProgress();
  try {
    const raw = localStorage.getItem(ENGLISH_PROGRESS_KEY) || localStorage.getItem(ENGLISH_PROGRESS_V1_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const migrated = {
      ...fallback,
      ...parsed,
      version: 2,
      currentLibraryVersion: ENGLISH_WORD_LIBRARY_VERSION,
      words: parsed.words || parsed.items || {},
      recentlyShownIds: Array.isArray(parsed.recentlyShownIds) ? parsed.recentlyShownIds.slice(0, 5) : [],
      dailyStats: parsed.dailyStats || {},
      settings: { ...fallback.settings, ...(parsed.settings || {}) }
    };
    if ((parsed.currentLibraryVersion || 0) < 4 && migrated.settings.scope === "learned_learning") migrated.settings.scope = "all";
    return migrated;
  } catch {
    return fallback;
  }
}

function makeEnglishProgress() {
  return {
    version: 2,
    updatedAt: Date.now(),
    currentLibraryVersion: ENGLISH_WORD_LIBRARY_VERSION,
    words: {},
    recentlyShownIds: [],
    dailyStats: {},
    settings: {
      showChineseButton: true,
      voiceLang: "en-US",
      scope: "all"
    }
  };
}

function saveEnglishProgress() {
  englishProgress.updatedAt = Date.now();
  localStorage.setItem(ENGLISH_PROGRESS_KEY, JSON.stringify(englishProgress));
}

function refreshEnglishScopeOptions() {
  const select = $("#englishScopeSelect");
  if (!select) return;
  const current = englishProgress.settings?.scope || "all";
  const options = getEnglishScopeOptions();
  select.innerHTML = options.map((option) => `
    <option value="${escapeHtml(option.id)}">${escapeHtml(option.label)}</option>
  `).join("");
  select.value = options.some((option) => option.id === current) ? current : "all";
  englishProgress.settings.scope = select.value;
}

function getEnglishScopeOptions() {
  return [
    { id: "today_pack", label: "本课内容" },
    { id: "learned_learning", label: "已学 + 正在学" },
    { id: "all", label: "全部词汇" },
    { id: "stories_all", label: "三篇文章" },
    { id: "story_zoo", label: "Story 1 · ZOO" },
    { id: "story_kindergarten", label: "Story 2 · Kindergarten" },
    { id: "story_primary_school", label: "Story 3 · Hello, School!" },
    { id: "beijing_grade1_semester_1", label: "北京版一年级上册" },
    ...getTextbookUnitFilters(),
    { id: "grade_one_core", label: "一年级通用扩展" },
    { id: "learned", label: "已经学过" },
    { id: "learning", label: "正在学习" },
    { id: "preview", label: "教材预习" },
    { id: "mastered", label: "已经掌握" },
    { id: "review", label: "重点复习" }
  ];
}

function getTextbookUnitFilters() {
  return (BEIJING_GRADE1_SEMESTER_1_LIBRARY.units || []).map((unit) => ({
    id: unit.id || `beijing_grade1_semester_1_unit_${unit.unitNumber}`,
    label: unit.title ? `Unit ${unit.unitNumber} · ${unit.title}` : `Unit ${unit.unitNumber}`
  }));
}

function getEnglishScopeItems() {
  const scope = englishProgress.settings?.scope || "all";
  if (scope === "all" || scope === "stories_core") return englishLibrary;
  if (scope === "today_pack") {
    const ids = getTodayPackWordIds();
    return englishLibrary.filter((word) => ids.has(word.id));
  }
  if (scope === "learned_learning") return englishLibrary.filter((word) => ["learned", "learning"].includes(word.learningStatus));
  if (scope === "stories_only" || scope === "stories_all") return englishLibrary.filter((word) => word.sources.some((source) => source.startsWith("story_")));
  if (scope === "learned" || scope === "learning" || scope === "preview") return englishLibrary.filter((word) => word.learningStatus === scope);
  if (scope === "mastered") return englishLibrary.filter((word) => isStablyMastered(normalizeProgress(englishProgress.words[word.id], word.id)));
  if (scope === "review") return englishLibrary.filter((word) => needsEnglishReview(normalizeProgress(englishProgress.words[word.id], word.id)));
  if (scope === "grade_one_core") return englishLibrary.filter((word) => word.sources.includes("grade_one_core"));
  if (scope === "beijing_grade1_semester_1") return englishLibrary.filter((word) => word.sources.some((source) => source.startsWith("beijing_grade1_semester_1")));
  if (scope.startsWith("beijing_grade1_semester_1_unit_")) return englishLibrary.filter((word) => word.sources.includes(scope));
  if (scope.startsWith("story_")) return englishLibrary.filter((word) => word.sources.includes(scope));
  return englishLibrary;
}

function getEnglishWordWeight(word, progress, recentlyShownIds) {
  const storySourceCount = word.sources.filter((source) => ["story_zoo", "story_kindergarten", "story_primary_school"].includes(source)).length;
  const sourceWeight = 1
    + storySourceCount * 2
    + (word.sources.includes("story_primary_school") ? 1 : 0)
    + (word.sources.includes("prior_lessons") ? 1.5 : 0)
    + (word.sources.includes("beijing_grade1_semester_1") ? 1.2 : 0)
    + (word.sources.includes("grade_one_core") ? 0.5 : 0);
  const unseenBoost = progress.seenCount === 0 ? 3 : 1;
  const masteryFactor = Math.max(0.08, Math.pow(0.55, progress.masteryCount));
  const difficultyFactor = 1 + progress.unknownCount * 0.9 + progress.unsureCount * 0.35;
  const recentMistakeBoost = progress.lastResult === "unknown" ? 1.7 : progress.lastResult === "unsure" ? 1.25 : 1;
  const recentPenalty = recentlyShownIds.includes(word.id) ? 0.03 : 1;
  return Math.max(0.001, word.baseWeight * sourceWeight * unseenBoost * masteryFactor * difficultyFactor * recentMistakeBoost * recentPenalty);
}

function renderEnglishRecognition() {
  const grid = $("#englishWordGrid");
  if (!grid) return;
  if (englishProgress.settings?.scope === "review") {
    const settingsPanel = $("#englishSettingsPanel");
    if (settingsPanel) settingsPanel.hidden = false;
  }
  const sorted = getWeightedEnglishScopeItems();
  const pageSize = getEnglishPageSize();
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  if (englishPage >= totalPages) englishPage = 0;
  englishVisibleWords = sorted.slice(englishPage * pageSize, englishPage * pageSize + pageSize);
  $("#englishSetTitle").textContent = `第 ${englishPage + 1} 组`;
  $("#englishSetMeta").textContent = `当前 ${sorted.length} 词 · 总词库 ${englishLibrary.length} 词 · 每组 ${pageSize} 个`;
  if (!englishVisibleWords.length) {
    grid.innerHTML = `<article class="english-word-card empty-card">当前筛选范围没有已导入单词</article>`;
  } else {
    grid.innerHTML = englishVisibleWords.map((word, index) => renderEnglishWordCard(word, index)).join("");
  }
  renderEnglishStats();
  renderEnglishSettings();
}

function getWeightedEnglishScopeItems() {
  return getEnglishScopeItems().map((word) => ({
    word,
    weight: getEnglishWordWeight(word, normalizeProgress(englishProgress.words[word.id], word.id), englishProgress.recentlyShownIds || [])
  })).sort((a, b) => b.weight - a.weight || a.word.normalized.localeCompare(b.word.normalized)).map((entry) => entry.word);
}

function getEnglishPageSize() {
  return window.matchMedia("(max-width: 620px)").matches ? 6 : 9;
}

function getEnglishTotalPages() {
  return Math.max(1, Math.ceil(getWeightedEnglishScopeItems().length / getEnglishPageSize()));
}

function openEnglishWordbook(scope = "review") {
  const requestedScope = String(scope || "review");
  const validScope = getEnglishScopeOptions().some((option) => option.id === requestedScope) ? requestedScope : "review";
  englishProgress.settings.scope = validScope;
  saveEnglishProgress();
  englishPage = 0;
  currentEnglishWord = null;
  resetEnglishExamplePanel();
  const settingsPanel = $("#englishSettingsPanel");
  if (settingsPanel) settingsPanel.hidden = true;
  showView("word-recognition");
  if (settingsPanel) settingsPanel.hidden = false;
  renderEnglishSettings();
  return true;
}

function openEnglishRecognition() {
  englishProgress.settings.scope = "all";
  saveEnglishProgress();
  refreshEnglishScopeOptions();
  englishPage = 0;
  currentEnglishWord = null;
  resetEnglishExamplePanel();
  const settingsPanel = $("#englishSettingsPanel");
  if (settingsPanel) settingsPanel.hidden = true;
  showView("word-recognition");
  return true;
}

function renderEnglishWordCard(word, index = 0) {
  const progress = normalizeProgress(englishProgress.words[word.id], word.id);
  const phoneticVisible = Boolean(englishPhoneticVisible[word.id]);
  const meaningVisible = Boolean(englishProgress.meaningVisible?.[word.id]);
  return `
    <article class="english-word-card ${selectedEnglishCardId === word.id ? "selected" : ""}" data-english-card-index="${index}" data-english-card-id="${escapeHtml(word.id)}">
      <div class="english-card-source">${escapeHtml(getEnglishSourceLabel(word))}</div>
      <div class="english-word-area">
        <button class="english-card-word" data-english-word="${escapeHtml(word.id)}" type="button">${escapeHtml(word.text)}</button>
        <button class="english-phonetic" data-english-phonetic="${escapeHtml(word.id)}" ${phoneticVisible ? "" : "hidden"} type="button">${escapeHtml(getEnglishPhonetic(word))}</button>
        <p class="english-card-meaning" data-english-meaning-for="${escapeHtml(word.id)}" ${meaningVisible ? "" : "hidden"}>${escapeHtml(word.chinese || getEnglishMeaning(word.normalized))}</p>
      </div>
      <div class="mini-actions english-result-actions">
        <button class="button warning" data-english-char="${escapeHtml(word.id)}" data-english-result="unknown" type="button">不认识</button>
        <button class="button secondary" data-english-char="${escapeHtml(word.id)}" data-english-result="unsure" type="button">有点熟</button>
        <button class="button success" data-english-char="${escapeHtml(word.id)}" data-english-result="mastered" type="button">已掌握</button>
        <button class="button ghost" data-english-char="${escapeHtml(word.id)}" data-english-result="skipped" type="button">跳过</button>
      </div>
      <div class="mini-actions english-helper-actions">
        <button class="button ghost" data-english-story="${escapeHtml(word.id)}" type="button">原文例句</button>
        <button class="button ghost" data-english-meaning="${escapeHtml(word.id)}" type="button">查看中文</button>
      </div>
    </article>
  `;
}

function toggleEnglishPhonetic(word, cardIndex = -1) {
  const willShow = !englishPhoneticVisible[word.id];
  englishPhoneticVisible[word.id] = willShow;
  if (willShow) speakEnglishText(word.text);
  renderEnglishCardAtIndex(cardIndex);
}

function getEnglishPhonetic(word) {
  const entry = ENGLISH_PRONUNCIATIONS[word.normalized];
  if (entry) {
    return (englishProgress.settings?.voiceLang || "en-US") === "en-GB" ? entry.ipaUK || entry.ipaUS : entry.ipaUS || entry.ipaUK;
  }
  return makeReadablePhoneticFallback(word.normalized);
}

function makeReadablePhoneticFallback(word) {
  const normalized = normalizeEnglishWord(word);
  return `/${normalized}/`;
}

function toggleCardMeaning(wordId, cardIndex = -1) {
  englishProgress.meaningVisible ||= {};
  englishProgress.meaningVisible[wordId] = !englishProgress.meaningVisible[wordId];
  saveEnglishProgress();
  renderEnglishCardAtIndex(cardIndex);
}

function recordEnglishResult(word, result, cardIndex = -1) {
  if (!word || englishActionLocked) return;
  englishActionLocked = true;
  updateRecognitionProgress(englishProgress.words, word.id, result);
  englishProgress.recentlyShownIds = pushRecent(englishProgress.recentlyShownIds, word.id);
  updateEnglishDailyStats(result);
  saveEnglishProgress();
  replaceSingleEnglishCard(cardIndex, word);
  window.setTimeout(() => {
    englishActionLocked = false;
  }, 80);
}

function replaceSingleEnglishCard(cardIndex, oldWord) {
  const index = Number(cardIndex);
  if (!Number.isInteger(index) || index < 0 || index >= englishVisibleWords.length) {
    renderEnglishRecognition();
    return;
  }
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  const excludeIds = new Set(englishVisibleWords.map((item) => item.id));
  excludeIds.add(oldWord.id);
  (englishProgress.recentlyShownIds || []).forEach((id) => excludeIds.add(id));
  const replacement = selectReplacementEnglishWord(excludeIds) || oldWord;
  clearEnglishCardTransientState(oldWord.id);
  clearEnglishCardTransientState(replacement.id);
  englishVisibleWords[index] = replacement;
  if (selectedEnglishCardId === oldWord.id || currentEnglishWord?.id === oldWord.id) {
    resetEnglishExamplePanel();
    selectedEnglishCardId = "";
    currentEnglishWord = null;
  }
  renderEnglishCardAtIndex(index);
  renderEnglishStats();
  renderEnglishSettings();
}

function selectReplacementEnglishWord(excludeIds) {
  const candidates = getEnglishScopeItems().filter((word) => !excludeIds.has(word.id));
  if (!candidates.length) return null;
  return weightedRandomSelect(
    candidates,
    englishProgress.words,
    englishProgress.recentlyShownIds || [],
    (word, progress, recentlyShownIds) => getEnglishWordWeight(word, progress, recentlyShownIds)
  );
}

function clearEnglishCardTransientState(wordId) {
  delete englishPhoneticVisible[wordId];
  if (englishProgress.meaningVisible?.[wordId]) {
    delete englishProgress.meaningVisible[wordId];
    saveEnglishProgress();
  }
}

function renderEnglishCardAtIndex(index) {
  const cardIndex = Number(index);
  if (!Number.isInteger(cardIndex) || cardIndex < 0 || cardIndex >= englishVisibleWords.length) return;
  const grid = $("#englishWordGrid");
  const existing = grid?.querySelector(`[data-english-card-index="${cardIndex}"]`);
  if (!existing) return;
  existing.outerHTML = renderEnglishWordCard(englishVisibleWords[cardIndex], cardIndex);
}

function updateEnglishSelectedCard() {
  $$("#englishWordGrid .english-word-card").forEach((card) => {
    card.classList.toggle("selected", card.dataset.englishCardId === selectedEnglishCardId);
  });
}

function updateEnglishDailyStats(result) {
  const key = todayKey();
  englishProgress.dailyStats[key] ||= { practicedCount: 0, masteredCount: 0, unsureCount: 0, unknownCount: 0, skippedCount: 0 };
  if (result !== "skipped") englishProgress.dailyStats[key].practicedCount += 1;
  if (result === "mastered") englishProgress.dailyStats[key].masteredCount += 1;
  if (result === "unsure") englishProgress.dailyStats[key].unsureCount += 1;
  if (result === "unknown") englishProgress.dailyStats[key].unknownCount += 1;
  if (result === "skipped") englishProgress.dailyStats[key].skippedCount += 1;
}

function toggleEnglishMeaning() {
  $("#englishMeaning").hidden = !$("#englishMeaning").hidden;
}

function speakCurrentEnglishWord() {
  if (!currentEnglishWord || !("speechSynthesis" in window)) return;
  speakEnglishText(currentEnglishWord.text);
}

function speakEnglishText(text, countAsExample = false) {
  if (!text || !("speechSynthesis" in window)) return;
  if (countAsExample) incrementEnglishExampleUsage("exampleSpeechCount");
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = englishProgress.settings?.voiceLang || "en-US";
  utterance.rate = 0.86;
  const voices = speechSynthesis.getVoices();
  const preferred = voices.find((voice) => voice.lang === utterance.lang) || voices.find((voice) => voice.lang?.startsWith("en"));
  if (preferred) utterance.voice = preferred;
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}

function renderEnglishStats() {
  const scoped = getEnglishScopeItems();
  const progressValues = Object.values(englishProgress.words || {});
  const scopedIds = new Set(scoped.map((word) => word.id));
  const scopedProgress = progressValues.filter((progress) => scopedIds.has(progress.itemId));
  const today = englishProgress.dailyStats?.[todayKey()] || {};
  const seen = scopedProgress.filter((progress) => progress.seenCount > 0).length;
  const stable = scopedProgress.filter(isStablyMastered).length;
  const review = scopedProgress.filter(needsEnglishReview).length;
  $("#englishStats").innerHTML = [
    ["今日已练", today.practicedCount || 0, "Today"],
    ["词库总数", scoped.length, "Total"],
    ["已见过", seen, "Seen"],
    ["稳定掌握", stable, "Stable"],
    ["重点复习", review, "Review"]
  ].map(([label, value, en]) => `<span><strong>${value}</strong>${label}<small>${en}</small></span>`).join("");
}

function isStablyMastered(progress) {
  const recent = (progress.recentResults || []).slice(-3);
  return progress.masteryCount >= 3 && recent.length >= 2 && recent.every((result) => result === "mastered") && progress.lastResult !== "unknown";
}

function needsEnglishReview(progress) {
  if (isStablyMastered(progress)) return false;
  return progress.unknownCount > 0 || progress.unsureCount >= 2 || progress.lastResult === "unknown";
}

function renderEnglishSettings() {
  if (!$("#englishSettingsPanel") || $("#englishSettingsPanel").hidden) return;
  refreshEnglishScopeOptions();
  $("#englishScopeSelect").value = englishProgress.settings?.scope || "learned_learning";
  $("#englishVoiceSelect").value = englishProgress.settings?.voiceLang || "en-US";
  $("#englishShowChineseToggle").checked = englishProgress.settings?.showChineseButton !== false;
  renderEnglishTextbookStatus();
  const recentUnknown = getEnglishWordsByProgress((progress) => progress.lastResult === "unknown").slice(0, 10);
  const recentUnsure = getEnglishWordsByProgress((progress) => progress.lastResult === "unsure").slice(0, 10);
  const review = getEnglishWordsByProgress(needsEnglishReview).slice(0, 16);
  $("#englishReviewLists").innerHTML = `
    ${renderEnglishWordList("重点复习 / Review", review)}
    ${renderEnglishWordList("最近错误 / Unknown", recentUnknown)}
    ${renderEnglishWordList("最近模糊 / Unsure", recentUnsure)}
  `;
}

function renderEnglishTextbookStatus() {
  const target = $("#englishTextbookStatus");
  if (!target) return;
  const stats = getBeijingTextbookStats();
  target.innerHTML = `
    <strong>北京版教材数据：${stats.coverageStatus === "complete" ? "全册已完成" : "已导入部分单元"}</strong>
    <span>已导入 ${stats.importedUnits.length} 个单元 · 原始词形 ${stats.rawWordCount} · 去重词形 ${stats.uniqueWordCount} · 与当前词库重合 ${stats.overlapWithBaseCount}</span>
  `;
}

function getBeijingTextbookStats() {
  const rawWords = [
    ...BEIJING_GRADE1_SEMESTER_1_WORDS,
    ...(BEIJING_GRADE1_SEMESTER_1_LIBRARY.units || []).flatMap((unit) => unit.words || [])
  ].map(normalizeEnglishWord).filter(Boolean);
  const uniqueWords = [...new Set(rawWords)];
  const nonTextbookWords = new Set(
    [
      ...STORY_ZOO_WORDS,
      ...STORY_KINDERGARTEN_WORDS,
      ...STORY_PRIMARY_SCHOOL_WORDS,
      ...PRIOR_LESSON_WORDS,
      ...GRADE_ONE_CORE_WORDS
    ].map(normalizeEnglishWord)
  );
  return {
    coverageStatus: BEIJING_GRADE1_SEMESTER_1_LIBRARY.coverageStatus,
    importedUnits: BEIJING_GRADE1_SEMESTER_1_LIBRARY.importedUnits || [],
    missingUnits: BEIJING_GRADE1_SEMESTER_1_LIBRARY.missingUnits || [],
    rawWordCount: rawWords.length,
    uniqueWordCount: uniqueWords.length,
    overlapWithBaseCount: uniqueWords.filter((word) => nonTextbookWords.has(word)).length,
    sentencePatternCount: (BEIJING_GRADE1_SEMESTER_1_SENTENCE_LIBRARY.units || []).reduce((sum, unit) => sum + (unit.patterns?.length || 0), 0)
  };
}

function getEnglishWordsByProgress(predicate) {
  const wordsById = new Map(englishLibrary.map((word) => [word.id, word]));
  return Object.values(englishProgress.words || {})
    .map((progress) => ({ progress, word: wordsById.get(progress.itemId) }))
    .filter((entry) => entry.word && predicate(entry.progress))
    .sort((a, b) => (b.progress.lastSeenAt || 0) - (a.progress.lastSeenAt || 0))
    .map((entry) => entry.word);
}

function renderEnglishWordList(title, words) {
  return `
    <div class="english-list">
      <strong>${title}</strong>
      <div class="review-targets">
        ${words.length ? words.map((word) => `<span title="${escapeHtml(word.chinese)}">${escapeHtml(word.text)}</span>`).join("") : "<span>暂无</span>"}
      </div>
    </div>
  `;
}

function resetEnglishProgress() {
  if (!confirm("确认重置英语认读记录？这个操作不会影响中文记录。")) return;
  englishProgress = makeEnglishProgress();
  currentEnglishWord = null;
  saveEnglishProgress();
  renderEnglishRecognition();
}

function getEnglishSourceLabel(word) {
  const labels = {
    daily_pack: "本课内容",
    story_primary_school: "Hello, School!",
    story_kindergarten: "Kindergarten",
    story_zoo: "ZOO",
    prior_lessons: "已学辨析",
    beijing_grade1_semester_1: "北京版一年级上册",
    grade_one_core: "一年级扩展"
  };
  return unique(word.sources.map((source) => {
    if (source.startsWith("daily_pack:")) return "本课内容";
    if (source.startsWith("english_library:")) return "Hello, School!";
    return labels[source] || getTextbookSourceLabel(source) || source;
  })).join(" · ");
}

function getTextbookSourceLabel(source) {
  const unit = (BEIJING_GRADE1_SEMESTER_1_LIBRARY.units || [])
    .find((item) => (item.id || `beijing_grade1_semester_1_unit_${item.unitNumber}`) === source);
  if (!unit) return "";
  return unit.title ? `Unit ${unit.unitNumber} · ${unit.title}` : `Unit ${unit.unitNumber}`;
}

function bindDictionarySearch() {
  $("#dictionarySearch").addEventListener("input", () => {
    clearTimeout(dictionarySearchTimer);
    dictionarySearchTimer = setTimeout(renderDictionary, 220);
  });
}

function bindSettings() {
  $("#generateReportBtn").addEventListener("click", () => renderCurrentFeedbackSnapshot());
}

async function loadBuiltinLearningPack() {
  const beforeSelectedPackId = state.selectedLearningPackId || "";
  const beforeLatestPackId = state.latestLearningPackId || "";
  const beforeSelectionSource = state.learningPackSelectionSource || inferLearningPackSelectionSource(state);
  const selectionSnapshot = { beforeSelectedPackId, beforeLatestPackId, beforeSelectionSource };
  const isFileUrl = /^file:/i.test(location.protocol || location.href || "");
  let fetchError = null;
  if (!isFileUrl && typeof fetch === "function") {
    try {
      const source = await fetchBuiltinLearningPackSet();
      importBuiltinLearningPackSet(source.manifest, source.packs, { ...selectionSnapshot, source: "fetch" });
      return;
    } catch (error) {
      fetchError = error;
    }
  }
  const bundle = getBuiltinLearningPackBundle();
  if (bundle) {
    try {
      importBuiltinLearningPackSet(bundle.manifest, bundle.packs, {
        ...selectionSnapshot,
        source: isFileUrl ? "file_bundle" : "bundle_fallback",
        fallbackReason: fetchError?.message || ""
      });
      return;
    } catch (error) {
      const message = fetchError
        ? `网络读取失败：${fetchError.message}；内置bundle读取失败：${error.message}`
        : error.message;
      recordBuiltinLearningPackLoadFailure("bundle_error", message);
      renderCoursePackLoadStatus();
      return;
    }
  }
  const message = fetchError
    ? `网络读取失败：${fetchError.message}；页面内置bundle不可用。`
    : "页面内置bundle不可用。";
  recordBuiltinLearningPackLoadFailure(isFileUrl ? "file_bundle_unavailable" : "load_error", message);
  renderCoursePackLoadStatus();
}

async function fetchBuiltinLearningPackSet() {
  const manifestResponse = await fetch(withBuiltinCacheBust(BUILTIN_LEARNING_PACK_MANIFEST), { cache: "no-store" });
  if (!manifestResponse.ok) throw new Error(`manifest ${manifestResponse.status}`);
  const manifest = await manifestResponse.json();
  const entries = normalizeBuiltinManifestEntries(manifest);
  if (!entries.length) throw new Error("manifest 没有可用课包");
  const packs = {};
  for (const entry of entries) {
    const packUrl = new URL(entry.path, new URL(BUILTIN_LEARNING_PACK_MANIFEST, location.href)).toString();
    const packResponse = await fetch(withBuiltinCacheBust(packUrl), { cache: "no-store" });
    if (!packResponse.ok) throw new Error(`pack ${entry.packId || entry.path} ${packResponse.status}`);
    packs[entry.packId || entry.path] = await packResponse.text();
  }
  return { manifest, packs };
}

function getBuiltinLearningPackBundle() {
  const root = typeof globalThis !== "undefined" ? globalThis : window;
  const bundle = root?.HELEN_BUILTIN_LEARNING_PACKS || root?.window?.HELEN_BUILTIN_LEARNING_PACKS;
  if (!bundle || typeof bundle !== "object") return null;
  if (!bundle.manifest || !bundle.packs) return null;
  return bundle;
}

function importBuiltinLearningPackSet(manifest, packSources, options = {}) {
  const beforeSelectedPackId = options.beforeSelectedPackId || "";
  const beforeLatestPackId = options.beforeLatestPackId || "";
  const beforeSelectionSource = options.beforeSelectionSource || inferLearningPackSelectionSource(state);
  const entries = normalizeBuiltinManifestEntries(manifest);
  if (!entries.length) throw new Error("manifest 没有可用课包");
  const loadedPacks = [];
  const blockedPackIds = [];
  for (const entry of entries) {
    const rawPack = getBuiltinPackSource(packSources, entry);
    if (!rawPack) throw new Error(`bundle 缺少课包：${entry.packId || entry.path}`);
    const parsed = parseLearningPackInput(typeof rawPack === "string" ? rawPack : JSON.stringify(rawPack));
    const preview = buildLearningPackPreview(parsed);
    if (!preview.valid) throw new Error(preview.errors?.join("；") || `内置课包校验失败：${entry.packId || entry.path}`);
    try {
      importLearningPack(parsed, preview, {
        select: false,
        markLatest: false,
        publishedAt: entry.publishedAt || "",
        builtinLatest: true,
        allowLegacyOxfordHistory: true
      });
      loadedPacks.push(parsed);
    } catch (error) {
      // A release-time asset gate must not make historical Chinese/Art packs
      // disappear. Keep the blocked Oxford/diagnostic entry readable from its
      // source, but omit it from the formal student course sequence.
      if (/未验收音频或图片资产/.test(String(error?.message || ""))) {
        blockedPackIds.push(entry.packId || entry.path);
        continue;
      }
      throw error;
    }
  }
  hideWithdrawnBuiltinArchiveEntries();
  applyRouteCourseSelection();
  if (state.englishPrimaryEntryPending || !state.selectedEnglishDiagnosticPackId) {
    ensureAdaptiveEnglishPrimaryCourse();
    state.englishPrimaryEntryPending = false;
  }
  if (getActiveView() === "today-english" && !parseRouteHash().course) updateBrowserRoute("letter-course", "replace");
  const latestPackId = manifest.latestPackId || entries.find((entry) => entry.path === manifest.latest)?.packId || loadedPacks[0]?.packId || "";
  if (!latestPackId || !state.learningPacks?.[latestPackId]) throw new Error(`latest 不存在：${latestPackId || "空"}`);
  state.latestLearningPackId = latestPackId;
  applyBuiltinPackSelectionPolicy({
    latestPackId,
    beforeSelectedPackId,
    beforeLatestPackId,
    beforeSelectionSource
  });
  const selectedPack = getSelectedLearningPack();
  if (selectedPack) {
    initializeCourseProgress(selectedPack);
    state.lastLearningPackRaw = JSON.stringify(selectedPack, null, 2);
    state.latestLearning = focusFromLearningPack(selectedPack);
    state.focusTitleOverride = familyFacingPackTitle(selectedPack.title) || "今日学习包";
  }
  state.builtinLearningPackLoad = {
    ok: true,
    stage: options.source || "complete",
    latestPackId,
    selectedPackId: state.selectedLearningPackId || "",
    loadedPackIds: loadedPacks.map((pack) => pack.packId),
    blockedPackIds,
    loadedAt: new Date().toISOString()
  };
  if (options.fallbackReason) state.builtinLearningPackLoad.fallbackReason = safePlainText(options.fallbackReason, 220);
  saveState();
  renderTodayDashboard();
  renderPlanetOverview();
  renderPlanetPages();
  renderChineseLesson();
  renderEnglishLesson();
  renderArtLesson();
  renderCoursePackLoadStatus();
  if ($("#packStatus")) $("#packStatus").textContent = `今日课程已准备好：${getSelectedLearningPack()?.date || ""}`;
  keepLegacyHomePanelsHidden();
}

function hideWithdrawnBuiltinArchiveEntries() {
  if (!state.learningPackArchive?.entries?.length || !WITHDRAWN_BUILTIN_PACK_IDS.size) return;
  state.learningPackArchive.entries = state.learningPackArchive.entries.filter((entry) => !WITHDRAWN_BUILTIN_PACK_IDS.has(entry.packId));
  state.learningPackArchive.byDate = state.learningPackArchive.entries.reduce((map, item) => {
    if (!item.date || !item.packId) return map;
    map[item.date] ||= [];
    if (!map[item.date].includes(item.packId)) map[item.date].push(item.packId);
    return map;
  }, {});
}

function getBuiltinPackSource(packSources, entry) {
  if (!packSources) return null;
  if (Array.isArray(packSources)) {
    return packSources.find((pack) => pack?.packId === entry.packId) || null;
  }
  const path = entry.path || "";
  const fileName = path.split("/").pop();
  return packSources[entry.packId] ||
    packSources[path] ||
    packSources[`./${path.replace(/^\.\//, "")}`] ||
    packSources[fileName] ||
    null;
}

function withBuiltinCacheBust(url) {
  const parsed = new URL(url, location.href || "http://localhost/");
  parsed.searchParams.set("v", APP_METADATA.version);
  parsed.searchParams.set("build", APP_METADATA.buildId);
  return parsed.toString();
}

function familyFacingPackTitle(title) {
  return String(title || "")
    .replace(/\s+Revision\s+[A-Z0-9._-]+(?=\s*(?:[｜|·:：]|$))/gi, "")
    .replace(/\s*([｜|])\s*/g, "｜")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function normalizeBuiltinManifestEntries(manifest) {
  const entries = Array.isArray(manifest?.packs) ? manifest.packs : [];
  const latestEntry = entries.find((item) => item.packId === manifest.latestPackId) || (manifest.latest ? { packId: manifest.latestPackId || "", path: manifest.latest } : null);
  const uniqueEntries = [];
  [latestEntry, ...entries].filter(isPublicBuiltinManifestEntry).forEach((entry) => {
    if (!entry.path || uniqueEntries.some((item) => (item.packId && item.packId === entry.packId) || item.path === entry.path)) return;
    uniqueEntries.push(entry);
  });
  return uniqueEntries;
}

// The manifest is the public catalogue boundary. Historical records may stay
// in it for auditability, but must never be fetched, imported, or routed as a
// student course merely because their JSON is still shipped with the app.
function isPublicBuiltinManifestEntry(entry) {
  return Boolean(entry?.path) && entry.visibility !== "historical_read_only" && entry.lifecycle !== "returned_design_only";
}

function applyBuiltinPackSelectionPolicy({ latestPackId, beforeSelectedPackId, beforeLatestPackId, beforeSelectionSource }) {
  if (WITHDRAWN_BUILTIN_PACK_IDS.has(beforeSelectedPackId)) {
    beforeSelectedPackId = "";
    beforeSelectionSource = "auto";
  }
  const routeDate = parseRouteHash().date;
  if (routeDate) {
    const routePackId = getPackIdForDate(routeDate);
    if (routePackId) {
      state.selectedLearningPackId = routePackId;
      state.learningPackSelectionSource = "manual";
      return;
    }
  }
  const selectedExists = beforeSelectedPackId && state.learningPacks?.[beforeSelectedPackId];
  const selectedPack = selectedExists ? state.learningPacks[beforeSelectedPackId].data : null;
  const latestPack = state.learningPacks?.[latestPackId]?.data;
  const wasAutomatic = !beforeSelectedPackId ||
    beforeSelectionSource !== "manual" ||
    beforeSelectedPackId === beforeLatestPackId ||
    beforeSelectedPackId === state.lastAutoSelectedBuiltinPackId;
  if (!selectedExists || wasAutomatic) {
    state.selectedLearningPackId = latestPackId;
    state.learningPackSelectionSource = "auto";
    state.lastAutoSelectedBuiltinPackId = latestPackId;
    return;
  }
  if (shouldAutoSelectBuiltinRevision(selectedPack, latestPack)) {
    state.selectedLearningPackId = latestPackId;
    state.learningPackSelectionSource = "auto";
    state.lastAutoSelectedBuiltinPackId = latestPackId;
    return;
  }
  const refreshedSameDatePackId = selectedPack?.date ? getPackIdForDate(selectedPack.date) : beforeSelectedPackId;
  state.selectedLearningPackId = refreshedSameDatePackId || beforeSelectedPackId;
  state.learningPackSelectionSource = "manual";
}

function recordBuiltinLearningPackLoadFailure(stage, message) {
  const selectedWithdrawn = WITHDRAWN_BUILTIN_PACK_IDS.has(state.selectedLearningPackId);
  const latestWithdrawn = WITHDRAWN_BUILTIN_PACK_IDS.has(state.latestLearningPackId);
  if (selectedWithdrawn || latestWithdrawn) {
    const fallback = getLatestAvailableChinesePackId();
    state.selectedLearningPackId = fallback;
    state.learningPackSelectionSource = fallback ? "auto" : "";
    if (latestWithdrawn) state.latestLearningPackId = fallback;
  }
  const pack = getSelectedLearningPack();
  state.builtinLearningPackLoad = {
    ok: false,
    stage,
    message: safePlainText(message || "未知错误", 220),
    selectedPackId: state.selectedLearningPackId || "",
    selectedDate: pack?.date || "",
    failedAt: new Date().toISOString()
  };
  if ($("#packStatus")) $("#packStatus").textContent = "课程更新失败，请刷新页面重试；学习记录没有丢失。";
  saveState();
}

function renderCoursePackLoadStatus() {
  const status = renderBuiltinPackLoadNotice(getSelectedLearningPack());
  $$(".course-pack-load-status").forEach((target) => {
    target.innerHTML = status;
  });
}

function renderBuiltinPackLoadNotice(pack = getSelectedLearningPack()) {
  const load = state.builtinLearningPackLoad;
  if (!load || load.ok) return "";
  return `
    <div class="pack-load-notice error" role="alert">
      <strong>课程更新失败</strong>
      <span>暂时无法获取最新课程，请刷新页面重试。当前课程和学习记录没有丢失。</span>
      <small>当前课程仍可继续</small>
    </div>
  `;
}

async function loadEnglishLessonLibrary() {
  const isFileUrl = /^file:/i.test(location.protocol || location.href || "");
  let fetchError = null;
  if (!isFileUrl && typeof fetch === "function") {
    try {
      const response = await fetch(withBuiltinCacheBust(ENGLISH_LESSON_LIBRARY_URL), { cache: "no-store" });
      if (!response.ok) throw new Error(`library ${response.status}`);
      importEnglishLessonLibrary(await response.json(), { source: "fetch" });
      return;
    } catch (error) {
      fetchError = error;
    }
  }
  const bundle = getEnglishLessonLibraryBundle();
  const bundledLibrary = bundle?.libraries?.[bundle.latestLibraryId || HELLO_SCHOOL_LIBRARY_ID] || bundle?.library;
  if (bundledLibrary) {
    try {
      importEnglishLessonLibrary(bundledLibrary, {
        source: isFileUrl ? "file_bundle" : "bundle_fallback",
        fallbackReason: fetchError?.message || ""
      });
      return;
    } catch (error) {
      englishLessonLibraryLoad = { ok: false, stage: "bundle_error", message: error.message || "英语课程库读取失败" };
    }
  } else {
    englishLessonLibraryLoad = {
      ok: false,
      stage: isFileUrl ? "file_bundle_unavailable" : "load_error",
      message: fetchError ? `网络读取失败：${fetchError.message}；页面内置英语课程库不可用。` : "页面内置英语课程库不可用。"
    };
  }
  state.englishLessonLibraryLoad = englishLessonLibraryLoad;
  saveState();
  rerenderCourseViews();
}

function getEnglishLessonLibraryBundle() {
  const root = typeof globalThis !== "undefined" ? globalThis : window;
  const bundle = root?.HELEN_ENGLISH_LESSON_LIBRARIES || root?.window?.HELEN_ENGLISH_LESSON_LIBRARIES;
  if (!bundle || typeof bundle !== "object") return null;
  return bundle;
}

function importEnglishLessonLibrary(library, options = {}) {
  const normalized = normalizeEnglishLessonLibrary(library);
  englishLessonLibrary = normalized;
  englishLessonLibraryLoad = {
    ok: true,
    stage: options.source || "complete",
    libraryId: normalized.libraryId,
    currentLessonId: normalized.currentLessonId,
    loadedAt: new Date().toISOString()
  };
  if (options.fallbackReason) englishLessonLibraryLoad.fallbackReason = safePlainText(options.fallbackReason, 220);
  state.englishLessonLibraryLoad = englishLessonLibraryLoad;
  state.selectedEnglishLibraryId = normalized.libraryId;
  const selectedExists = normalized.lessons.some((lesson) => lesson.lessonId === state.selectedEnglishLessonId);
  if (!selectedExists || state.lastAutoSelectedEnglishLessonId === state.selectedEnglishLessonId || !state.selectedEnglishLessonId) {
    state.selectedEnglishLessonId = normalized.currentLessonId || HELLO_SCHOOL_CURRENT_LESSON_ID;
    state.lastAutoSelectedEnglishLessonId = state.selectedEnglishLessonId;
  }
  englishLibrary = buildEnglishWordLibrary();
  initializeCourseProgress(getActiveEnglishPack());
  saveState();
  renderEnglishRecognition();
  renderEnglishBlocks();
  rerenderCourseViews();
}

async function loadColorPlanetData() {
  colorPlanetCatalog = null;
  colorCardRegister = null;
  colorPlanetDataLoad = {
    status: "loading",
    ok: false,
    startedAt: new Date().toISOString()
  };
  renderColorPlanetPages();
  renderArtLesson();
  if (typeof fetch !== "function") {
    colorPlanetDataLoad = { status: "error", ok: false, message: "课程暂时无法打开" };
    renderColorPlanetPages();
    renderArtLesson();
    return false;
  }
  try {
    const [catalogResponse, registerResponse] = await Promise.all([
      fetch(withBuiltinCacheBust(COLOR_PLANET_CATALOG_URL), { cache: "no-store" }),
      fetch(withBuiltinCacheBust(COLOR_PLANET_REGISTER_URL), { cache: "no-store" })
    ]);
    if (!catalogResponse.ok || !registerResponse.ok) throw new Error("color planet data unavailable");
    importColorPlanetData(await catalogResponse.json(), await registerResponse.json(), { source: "local_static" });
    return true;
  } catch {
    colorPlanetCatalog = null;
    colorCardRegister = null;
    colorPlanetDataLoad = { status: "error", ok: false, message: "课程暂时无法打开" };
    renderColorPlanetPages();
    renderArtLesson();
    return false;
  }
}

function importColorPlanetData(catalog, register, options = {}) {
  const normalizedCatalog = normalizeColorPlanetCatalog(catalog);
  const normalizedRegister = normalizeColorCardRegister(register);
  colorPlanetCatalog = normalizedCatalog;
  colorCardRegister = normalizedRegister;
  colorPlanetDataLoad = {
    status: "ready",
    ok: true,
    source: options.source || "local_static",
    loadedAt: new Date().toISOString()
  };
  getColorPlanetState();
  saveState();
  renderColorPlanetPages();
  renderPlanetPages();
  renderArtLesson();
  return { catalog: colorPlanetCatalog, register: colorCardRegister };
}

function normalizeColorPlanetCatalog(source) {
  const catalog = structuredCloneSafe(source);
  if (catalog.schemaVersion !== COLOR_PLANET_CATALOG_SCHEMA || catalog.contentAuthority !== "Allen course design") {
    throw new Error("颜色课程数据版本不正确");
  }
  const courses = catalog.candidateSet?.courses || [];
  const skills = catalog.sections?.foundationSkills?.modules || [];
  if (courses.length !== 5 || skills.length !== 6) throw new Error("颜色课程数量不正确");
  courses.forEach((course) => {
    if (!course.courseId || !course.titleZh || !course.choiceCardZh || course.steps?.length !== 14 || course.palette?.length !== 6) {
      throw new Error(`颜色课程内容不完整：${course.courseId || "unknown"}`);
    }
    course.steps.forEach((step, index) => {
      if (Number(step.order) !== index + 1 || !step.titleZh || !step.studentVoiceZh || !step.actionsZh?.length) {
        throw new Error(`颜色课程步骤不完整：${course.courseId}:${index + 1}`);
      }
    });
  });
  skills.forEach((skill) => {
    if (!skill.id || !skill.titleZh || skill.microPractice?.steps?.length !== 4) {
      throw new Error(`基础技能内容不完整：${skill.id || "unknown"}`);
    }
  });
  return catalog;
}

function normalizeColorCardRegister(source) {
  const register = structuredCloneSafe(source);
  if (
    register.schemaVersion !== COLOR_PLANET_REGISTER_SCHEMA ||
    register.registryId !== "zhangwo-120-soft-tip-acrylic" ||
    register.colorCount !== 120 ||
    register.colors?.length !== 120
  ) {
    throw new Error("120 色号数据不完整");
  }
  return register;
}

function getColorPlanetState() {
  state.colorPlanet ||= {
    schemaVersion: "helen-color-planet-state/1",
    selectedCourseId: "",
    activeCourseId: "",
    stageCompletedCourseId: "",
    courseUi: {},
    foundationProgress: {},
    generatedCourses: [],
    expandedSkillId: "",
    materialSearch: ""
  };
  state.colorPlanet.courseUi ||= {};
  state.colorPlanet.foundationProgress ||= {};
  state.colorPlanet.generatedCourses = Array.isArray(state.colorPlanet.generatedCourses) ? state.colorPlanet.generatedCourses : [];
  state.colorPlanet.referenceSettings ||= { modelTier: "luna", reasoningEffort: "medium" };
  return state.colorPlanet;
}

// The old five-card catalog is still kept as historical data, but it must
// never decide the primary route.  Older browsers can retain its course id in
// local storage; keep that history intact and let the route guard ignore it.
function normalizeColorPrimaryEntryState() {
  return getColorPlanetState();
}

function getColorCourses() {
  const generated = getColorPlanetState().generatedCourses || [];
  const catalog = colorPlanetCatalog?.candidateSet?.courses || [];
  return [...generated, ...catalog];
}

function getGeneratedColorCourses() {
  // Older local state may contain a course built before the professional
  // geometry gate existed.  Keep that data recoverable in storage, but never
  // expose it as a selectable or renderable course: its bbox fallback is not
  // a teaching-quality process board.
  return (getColorPlanetState().generatedCourses || []).filter((course) => canRenderGeneratedProcessBoard(course));
}

function getGeneratedColorStepPaletteTargetIds(course, step) {
  if (!course?.generatedFromReference || !step) return [];
  const validIds = new Set((course.paletteTargets || [])
    .filter((target) => target?.id && Array.isArray(target.candidates) && target.candidates.some((candidate) => candidate?.code))
    .map((target) => target.id));
  // Step 1 is the only colour-choice gate.  Older locally stored courses
  // may have an empty requiredColorTargetIds array even though colorTargetIds
  // contains the intended palette; recover that shape without reopening
  // choices on later colour steps.
  const declared = Array.isArray(step.requiredColorTargetIds) ? step.requiredColorTargetIds : [];
  const fallback = Number(step.order) === 1 && !declared.length && Array.isArray(step.colorTargetIds)
    ? step.colorTargetIds
    : declared;
  return [...new Set(fallback.filter((targetId) => validIds.has(targetId)))];
}

function getColorCourseById(courseId) {
  return getColorCourses().find((course) => course.courseId === courseId) || null;
}

function getColorCourseProgress(courseId) {
  const pack = buildColorCoursePack(getColorCourseById(courseId));
  return pack ? getCourseProgress(pack.packId) : null;
}

function getInProgressColorCourse() {
  return getColorCourses().find((course) => {
    const side = getColorCourseProgress(course.courseId)?.art;
    return Boolean(side?.startedAt && !side?.finishedAt);
  }) || null;
}

function getActiveColorCourse() {
  const colorState = getColorPlanetState();
  return getColorCourseById(colorState.activeCourseId) ||
    getInProgressColorCourse() ||
    getColorCourseById(colorState.selectedCourseId) ||
    null;
}

function buildColorCoursePack(course) {
  if (!course) return null;
  const materialsById = new Map((colorPlanetCatalog?.commonMaterials || []).map((item) => [item.id, item]));
  return {
    schemaVersion: "helen-learning-pack/2",
    packId: `color-planet:${course.courseId}`,
    title: course.titleZh,
    art: {
      courseId: course.courseId,
      lessonId: course.courseId,
      titleZh: course.titleZh,
      choiceCardZh: course.choiceCardZh,
      toolProfile: {
        brandZh: colorCardRegister?.brandZh || "掌握",
        displayNameZh: colorCardRegister?.productZh || "120 色直液式软头丙烯马克笔",
        colorCount: colorCardRegister?.colorCount || 120
      },
      palette: structuredCloneSafe(course.palette),
      paletteTargets: structuredCloneSafe(course.paletteTargets || []),
      referenceImageId: safeOptionalId(course.referenceImageId || ""),
      referenceAnalysis: structuredCloneSafe(course.referenceAnalysis || null),
      paperPlan: structuredCloneSafe(course.paperPlan || null),
      sourceImage: structuredCloneSafe(course.sourceImage || null),
      generatedFromReference: course.generatedFromReference === true,
      materials: (course.materials || []).map((id) => ({
        id,
        nameZh: materialsById.get(id)?.nameZh || id,
        usageZh: materialsById.get(id)?.usageZh || ""
      })),
      steps: structuredCloneSafe(course.steps),
      imageAssetHooks: course.steps.map((step) => ({
        stepId: step.id,
        assetId: step.diagramRequirement?.assetId || "",
        provided: false
      }))
    }
  };
}

function getActiveColorCoursePack() {
  return buildColorCoursePack(getActiveColorCourse());
}

function renderColorPlanetPages() {
  renderColorWorkChoice();
  renderColorFoundation();
  renderColorGallery();
  renderColorMaterials();
}

function normalizeEnglishLessonLibrary(library) {
  const source = structuredCloneSafe(library || {});
  if (source.schemaVersion !== "hello-school-lesson-library/1") throw new Error("英语课程库 schema 不正确");
  if (source.contentPolicy?.authority !== "codex-course-designer") throw new Error("英语课程库 authority 不正确");
  if (source.contentPolicy?.allowModelGeneration !== false) throw new Error("英语课程库不得允许模型生成");
  const lessons = Array.isArray(source.lessons) ? source.lessons : [];
  if (source.libraryId !== HELLO_SCHOOL_LIBRARY_ID || lessons.length !== 32) throw new Error("英语课程库不是 Story 3 的32课");
  lessons.forEach((entry, index) => {
    const lesson = entry.lesson || {};
    const steps = lesson.steps || [];
    if (!entry.lessonId || !lesson.lessonId) throw new Error(`英语第${index + 1}课缺少 lessonId`);
    if (steps.length !== 7) throw new Error(`英语第${index + 1}课不是7步`);
    if (!lesson.anchorSentence || !lesson.translationZh) throw new Error(`英语第${index + 1}课缺少目标句`);
    if (!lesson.allowedModes?.includes("light") || !lesson.allowedModes?.includes("standard")) throw new Error(`英语第${index + 1}课缺少轻量/标准模式`);
    steps.forEach((step) => {
      if (!step.childVisible?.instructionZh && !step.childVisible?.actionsZh?.length && !step.childVisible?.blocks?.length && !step.childVisible?.items?.length) {
        throw new Error(`英语第${index + 1}课 ${step.id} 缺少 childVisible`);
      }
    });
  });
  return source;
}

function getEnglishLessonLibrary() {
  return englishLessonLibrary;
}

function getSelectedEnglishLibraryLesson() {
  const library = getEnglishLessonLibrary();
  if (!library?.lessons?.length) return null;
  const lessonId = state.selectedEnglishLessonId || library.currentLessonId || HELLO_SCHOOL_CURRENT_LESSON_ID;
  return library.lessons.find((lesson) => lesson.lessonId === lessonId) || library.lessons.find((lesson) => lesson.lessonId === library.currentLessonId) || library.lessons[0];
}

function getEnglishLessonPackId(library, lessonRecord) {
  return `english-library:${safeId(library?.libraryId || HELLO_SCHOOL_LIBRARY_ID)}:${safeId(lessonRecord?.lessonId || HELLO_SCHOOL_CURRENT_LESSON_ID)}`;
}

function getSelectedEnglishDiagnosticPack() {
  const sequence = getLearningCourseSequence("english");
  if (!sequence.length) return null;
  const selectedId = state.selectedEnglishDiagnosticPackId || "";
  const selected = sequence.find((entry) => entry.packId === selectedId);
  // A clean browser (or an older saved state) may not have a selected day
  // yet.  Falling back to sequence.at(-1) silently opened D14 while the
  // diagnostic set was still loading.  Keep the primary route at the first
  // unfinished day, then the first published day; "latest" is an explicit
  // user action handled by the course selector.
  if (selected?.pack) return selected.pack;
  const firstUnfinished = sequence.find((entry) => !state.courseProgress?.[entry.packId]?.english?.finishedAt);
  return (firstUnfinished || sequence[0])?.pack || null;
}

function getOxfordLegacyDiagnosticInfo(pack) {
  const routeDay = String(pack?.english?.lesson?.diagnostic?.routeDay || pack?.english?.diagnostic?.routeDay || "").trim().toUpperCase();
  const packId = String(pack?.packId || "");
  const revision = String(pack?.revision || pack?.english?.revision || "");
  const isLegacy = OXFORD_LEGACY_DIAGNOSTIC_ROUTE_RE.test(routeDay) && (
    /english-diagnostic-d(?:0[1-9]|1[0-4])$/i.test(packId) ||
    /english-diagnostic-oxford/i.test(revision) ||
    pack?.english?.sourceLearningReference?.relationship === "two_week_historical_diagnostic"
  );
  return {
    isLegacy,
    routeDay,
    status: isLegacy ? OXFORD_LEGACY_DIAGNOSTIC_STATUS : "",
    reason: isLegacy ? OXFORD_LEGACY_DIAGNOSTIC_REASON : "",
    profileEligible: !isLegacy,
    nextLessonEligible: !isLegacy
  };
}

function isOxfordLegacyDiagnosticPack(pack) {
  return getOxfordLegacyDiagnosticInfo(pack).isLegacy;
}

function isOxfordDiagnosticEvidenceEligible(pack) {
  return !isOxfordLegacyDiagnosticPack(pack);
}

function getActiveEnglishPack() {
  const selectedPack = getSelectedEnglishDiagnosticPack();
  if ((isAdaptiveEnglishPack(selectedPack) || isLetterPlanetTaskSystemPack(selectedPack)) && state.englishCourseSource !== "library") return selectedPack;
  const library = getEnglishLessonLibrary();
  const lessonRecord = getSelectedEnglishLibraryLesson();
  if (!library || !lessonRecord) return getLatestLearningPack();
  return buildEnglishLessonPackFromLibraryLesson(library, lessonRecord);
}

function isAdaptiveEnglishPack(pack) {
  return pack?.english?.courseArchitectureVersion === ADAPTIVE_ENGLISH_ARCHITECTURE && Boolean(pack.english?.lesson?.activities?.length);
}

// Oxford/diagnostic packs may carry real media references.  A reference is
// not an asset acceptance record: until it has a verified artifact we keep
// the pack readable for audit but never let it enter the student course
// sequence.  Scope this scan to the English pack families so old Hello School
// library records (which use unrelated metadata) remain compatible.
function getOxfordDiagnosticAssetBlockers(pack) {
  const isOxfordOrDiagnostic = isAdaptiveEnglishPack(pack)
    || isLetterPlanetTaskSystemPack(pack)
    || /oxford|diagnostic/i.test(String(pack?.revision || pack?.english?.lesson?.revision || ""));
  if (!isOxfordOrDiagnostic) return [];
  const blockers = [];
  const assetKey = /(audio|image|picture|media|asset)/i;
  const visit = (value, path, assetContext = false) => {
    if (!value || typeof value !== "object") return;
    if (Array.isArray(value)) {
      value.forEach((item, index) => visit(item, `${path}[${index}]`, assetContext));
      return;
    }
    const context = assetContext || assetKey.test(path);
    if (context) {
      if (value.verified === false) blockers.push(`${path}.verified=false`);
      if (String(value.mode || "").trim().toLowerCase() === "mobile_handoff") blockers.push(`${path}.mode=mobile_handoff_without_device_evidence`);
      if (String(value.integrity || "").trim().toLowerCase() === "unverified") blockers.push(`${path}.integrity=unverified`);
      if (String(value.evidenceStatus || "").trim().toLowerCase() === "pending") blockers.push(`${path}.evidenceStatus=pending`);
    }
    Object.entries(value).forEach(([key, item]) => visit(item, `${path}.${key}`, context || assetKey.test(key)));
  };
  visit(pack.english || {}, "english");
  return [...new Set(blockers)];
}

function getActivePackForCourse(course) {
  if (course === "english") return getActiveEnglishPack();
  if (course === "art") return getActiveColorCoursePack() || getLatestLearningPack();
  return getLatestLearningPack();
}

function getActiveProgressForCourse(course) {
  const pack = getActivePackForCourse(course);
  return pack ? getCourseProgress(pack.packId) : getCourseProgress();
}

function getCourseProgressForKey(key) {
  return getActiveProgressForCourse(getCourseKindFromKey(key));
}

function buildEnglishLessonPackFromLibraryLesson(library, lessonRecord) {
  const lesson = structuredCloneSafe(lessonRecord.lesson || {});
  lesson.lessonId = lesson.lessonId || lessonRecord.lessonId;
  lesson.anchorSentence = lesson.anchorSentence || lessonRecord.anchorSentence || "";
  lesson.translationZh = lesson.translationZh || lessonRecord.translationZh || "";
  lesson.allowedModes = lesson.allowedModes?.length ? lesson.allowedModes : ["light", "standard"];
  lesson.defaultMode = lesson.defaultMode || "light";
  lesson.minutesByMode ||= lessonRecord.lesson?.minutesByMode || { light: 18, standard: 21 };
  lesson.steps = (lesson.steps || []).map((step) => ({
    ...step,
    items: step.items?.length ? step.items : step.childVisible?.items || [],
    blocks: step.blocks?.length ? step.blocks : step.childVisible?.blocks || []
  }));
  const words = (lessonRecord.wordFocus || []).map(normalizeEnglishFocusWord).filter(Boolean).map((word) => ({
    ...word,
    source: library.libraryId,
    status: "story3_lesson_focus"
  }));
  return {
    schemaVersion: "helen-learning-pack/2",
    packId: getEnglishLessonPackId(library, lessonRecord),
    date: "english-story3",
    title: `${library.storyTitle || "Hello, School!"} · Lesson ${lessonRecord.lessonIndex || ""}`,
    revision: library.contentRevision || "",
    loadMode: lesson.defaultMode,
    contentPolicy: FULL_COURSE_CONTENT_POLICY,
    sharedPlan: {
      defaultEnglishMode: lesson.defaultMode,
      plannedEnglishMinutes: getLessonModeTotalMinutes(lesson, lesson.defaultMode),
      sequenceNoteZh: "字母星球 Story 3 独立选课，不随中文日期完成。"
    },
    chinese: { courseId: "", characters: [], words: [], confusedPairs: [], lesson: null },
    english: {
      courseId: library.storyId || "story_primary_school",
      storyId: library.storyId || "",
      libraryId: library.libraryId,
      lessonIndex: lessonRecord.lessonIndex,
      sourceSentenceId: lessonRecord.sourceSentenceId || "",
      progressSeedStatus: lessonRecord.progressSeedStatus || "",
      previousLessonId: lessonRecord.previousLessonId || "",
      nextLessonId: lessonRecord.nextLessonId || "",
      storyTitle: library.storyTitle || "",
      anchorSentence: lesson.anchorSentence,
      translationZh: lesson.translationZh,
      words,
      pattern: { blocks: lessonRecord.solutionBlocks || lessonRecord.blocks || splitSentenceToBlocks(lesson.anchorSentence) },
      lesson
    },
    art: null
  };
}

function getLessonModeTotalMinutes(lesson, mode) {
  if (lesson?.minutesByMode?.[mode]) return Number(lesson.minutesByMode[mode]);
  return (lesson?.steps || []).reduce((sum, step) => sum + getStepMinutes(step, mode), 0);
}

function selectEnglishLibraryLesson(lessonId) {
  const library = getEnglishLessonLibrary();
  if (!library?.lessons?.some((lesson) => lesson.lessonId === lessonId)) return false;
  state.selectedEnglishLibraryId = library.libraryId;
  state.englishCourseSource = "library";
  state.englishPrimaryEntryPending = false;
  state.selectedEnglishLessonId = lessonId;
  if (lessonId !== library.currentLessonId) state.lastAutoSelectedEnglishLessonId = "";
  initializeCourseProgress(getActiveEnglishPack());
  saveState();
  renderTodayDashboard();
  renderPlanetOverview();
  renderPlanetPages();
  renderEnglishLesson();
  updateCourseTimerUi();
  return true;
}

function selectRelativeEnglishLesson(direction) {
  const library = getEnglishLessonLibrary();
  const current = getSelectedEnglishLibraryLesson();
  if (!library || !current) return false;
  if (direction === "current") return selectEnglishLibraryLesson(library.currentLessonId || HELLO_SCHOOL_CURRENT_LESSON_ID);
  const nextId = direction === "prev" ? current.previousLessonId : current.nextLessonId;
  return nextId ? selectEnglishLibraryLesson(nextId) : false;
}

function openEnglishHistoryLibrary() {
  const library = getEnglishLessonLibrary();
  const lessonId = library?.currentLessonId || HELLO_SCHOOL_CURRENT_LESSON_ID;
  if (!library?.lessons?.some((lesson) => lesson.lessonId === lessonId)) return false;
  return selectEnglishLibraryLesson(lessonId);
}

function openEnglishAdaptiveHome() {
  const latest = getLearningCourseSequence("english").at(-1);
  if (!latest || !isAdaptiveEnglishPack(latest.pack)) return false;
  return selectLearningCoursePack(latest.packId, true, "english");
}

// Kept as a narrow compatibility alias for callers from older builds.  New
// markup uses the explicit home action name so the two course sources remain
// easy to distinguish in tests and accessibility tooling.
function openEnglishAdaptiveLatest() {
  return openEnglishAdaptiveHome();
}

function shouldAutoSelectBuiltinRevision(selectedPack, latestPack) {
  if (!selectedPack || !latestPack) return false;
  if (selectedPack.packId === latestPack.packId) return false;
  return selectedPack.date === latestPack.date;
}

async function pasteLearningPack() {
  try {
    const text = await navigator.clipboard.readText();
    $("#learningPackInput").value = text;
    $("#packStatus").textContent = "已粘贴学习包 / Pack pasted";
  } catch {
    $("#packStatus").textContent = "请手动粘贴 / Paste manually";
  }
}

async function loadLearningPackFile(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  if (/\.(zip|hspack)$/i.test(file.name)) {
    $("#learningPackApiStatus").textContent = "多媒体资源包导入接口已预留，本期仍在建设中；不会把资源伪装成已可用。";
    return;
  }
  if (!/\.(txt|json)$/i.test(file.name)) {
    $("#packStatus").textContent = "请选择 .txt 或 .json 文件 / Use .txt or .json";
    return;
  }
  if (file.size > LEARNING_PACK_MAX_BYTES) {
    $("#packStatus").textContent = "学习包超过160KB，请检查内容 / Pack too large";
    return;
  }
  const text = await file.text();
  $("#learningPackInput").value = text;
  $("#packStatus").textContent = "文件已读取，请解析预览 / File loaded";
}

function parseAndPreviewLearningPack() {
  const raw = $("#learningPackInput").value || "";
  pendingLearningPackPreview = null;
  $("#confirmPackBtn").disabled = true;
  $("#packSuccessPanel").hidden = true;
  try {
    const pack = parseLearningPackInput(raw);
    const preview = buildLearningPackPreview(pack);
    pendingLearningPackPreview = preview;
    renderLearningPackPreview(preview);
    $("#confirmPackBtn").disabled = !preview.valid;
    $("#packStatus").textContent = preview.valid ? "解析成功，请确认导入 / Preview ready" : "学习包有问题，请先修改";
  } catch (error) {
    renderLearningPackError(error);
    const message = String(error?.message || "课程格式不正确").replace(/[。.!！?？]+$/, "");
    $("#packStatus").textContent = `导入失败：${message}。未修改任何学习数据。`;
  }
}

function checkAndImportLearningPack() {
  parseAndPreviewLearningPack();
  if (!pendingLearningPackPreview?.valid) return;
  confirmLearningPackImport({ autoNavigate: true });
}

function confirmLearningPackImport(options = {}) {
  if (!pendingLearningPackPreview?.valid) {
    $("#packStatus").textContent = "请先检查学习包 / Check first";
    return;
  }
  const result = importLearningPack(pendingLearningPackPreview.pack, pendingLearningPackPreview);
  saveState();
  englishLibrary = buildEnglishWordLibrary();
  englishProgress.settings.scope = "today_pack";
  saveEnglishProgress();
  refreshEnglishScopeOptions();
  generatePracticeFromLearningPack(pendingLearningPackPreview.pack, result);
  renderLearningPackSuccess(pendingLearningPackPreview.pack, result);
  renderTodayDashboard();
  renderPlanetOverview();
  renderPlanetPages();
  renderChineseLesson();
  renderEnglishLesson();
  renderArtLesson();
  renderCharacters();
  renderWordbook();
  renderDictionary();
  renderEnglishRecognition();
  selectedSourceFilter = "daily_pack";
  localStorage.setItem(ENGLISH_BLOCK_SOURCE_FILTER_KEY, selectedSourceFilter);
  selectedBlockPatternId = getTodayPackBlockPattern()?.id || selectedBlockPatternId;
  localStorage.setItem(ENGLISH_BLOCK_SELECTED_PATTERN_KEY, selectedBlockPatternId);
  clearBlockPatternWorkState();
  renderEnglishBlocks();
  $("#learningPackInput").value = "";
  $("#packStatus").textContent = `已导入：新增 ${result.added}，更新 ${result.updated}，保持 ${result.unchanged} / Imported`;
  if (options.autoNavigate) {
    $("#packPreviewPanel").hidden = true;
    showView("daily", true, { skipRouteDateSelection: true });
    document.querySelector("#daily")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function parseLearningPackInput(raw) {
  const text = String(raw || "");
  const bytes = new TextEncoder().encode(text).length;
  if (!text.trim()) throw new Error("请先粘贴学习包。");
  if (bytes > LEARNING_PACK_MAX_BYTES) throw new Error("学习包超过160KB。");
  if (/<\s*(script|iframe|object|embed|style|link|meta)\b/i.test(text) || /javascript\s*:/i.test(text)) {
    throw new Error("学习包不能包含网页脚本或HTML。");
  }
  const jsonText = extractSingleJsonObject(text);
  const parsed = JSON.parse(jsonText);
  if (containsReminderProtocolMarker(parsed, {
    schema: LETTER_PLANET_REMINDER_OXFORD_A1_CLEAN_ROOM_V1_SCHEMA,
    standards: ["helen-oxford-a1-clean-room-reminder-v1"]
  })) {
    throw new Error("Oxford A1 clean-room v1 仍在全维度质量审核中，候选包保持零写入，不能导入公开课程。");
  }
  if (containsReminderProtocolMarker(parsed, {
    schema: LETTER_PLANET_REMINDER_OXFORD_A1_V5_SCHEMA,
    standards: [LETTER_PLANET_REMINDER_OXFORD_A1_V5_STANDARD]
  })) {
    throw new Error("Oxford A1 reminder v5 仍在全维度质量审核中，候选包保持零写入，不能导入公开课程。");
  }
  if (containsReminderProtocolMarker(parsed, {
    schema: LETTER_PLANET_REMINDER_OXFORD_A1_V6_SCHEMA,
    standards: [LETTER_PLANET_REMINDER_OXFORD_A1_V6_STANDARD]
  })) {
    throw new Error("Oxford A1 reminder v6 仍在全维度质量审核中，候选包保持零写入，不能导入公开课程。");
  }
  if (containsReminderProtocolMarker(parsed, {
    schema: LETTER_PLANET_REMINDER_CLEAN_V1_SCHEMA,
    standards: ["helen-oxford-a1-reminder-clean-v1"]
  })) {
    throw new Error("clean-v1 提醒系统仍在多维质量审核中，当前候选包保持零写入，不能导入公开课程。");
  }
  if (containsReminderProtocolMarker(parsed, {
    schema: LETTER_PLANET_REMINDER_OXFORD_A1_V1_SCHEMA,
    standards: ["helen-oxford-cefr-a1-reminder-v1"],
    architecture: "letter-planet-adaptive/oxford-a1-v1"
  })) {
    throw new Error("Oxford A1 提醒系统从零重建版仍在 E-01 至 E-17 全维度质量审核中，当前候选包保持零写入，不能导入公开课程。");
  }
  if (isLetterPlanetTaskSystemPack(parsed)) return validateLetterPlanetTaskSystemPack(parsed);
  return validateLearningPack(parsed);
}

// Candidate packs can be wrapped under english/taskSystem or other envelope
// fields.  A top-level-only guard would let a rejected Oxford candidate slip
// through by moving its marker one level deeper.  This scanner is deliberately
// conservative: any matching protocol/standard/architecture marker blocks the
// import before validation, preview writes, or course selection can run.
function containsReminderProtocolMarker(value, markers, seen = new Set()) {
  if (value == null || (typeof value !== "object" && typeof value !== "string")) return false;
  if (typeof value === "string") return value === markers.schema || (markers.standards || []).includes(value) || (markers.architecture && value === markers.architecture);
  if (seen.has(value)) return false;
  seen.add(value);
  if (Array.isArray(value)) return value.some((item) => containsReminderProtocolMarker(item, markers, seen));
  if (value.schemaVersion === markers.schema || (markers.standards || []).includes(value.standard) || (markers.architecture && value.courseArchitectureVersion === markers.architecture)) return true;
  return Object.values(value).some((child) => containsReminderProtocolMarker(child, markers, seen));
}

function extractSingleJsonObject(text) {
  const trimmed = String(text || "").trim();
  const fenced = [...trimmed.matchAll(/```(?:json)?\s*([\s\S]*?)```/gi)].map((match) => match[1].trim());
  const candidates = fenced.length ? fenced : findJsonObjectCandidates(trimmed);
  const valid = [];
  candidates.forEach((candidate) => {
    try {
      JSON.parse(candidate);
      valid.push(candidate);
    } catch {
      // Keep scanning candidates.
    }
  });
  if (valid.length !== 1) throw new Error(valid.length ? "学习包里出现了多个JSON对象，请只保留一个。" : "没有找到可解析的JSON学习包。");
  return valid[0];
}

function findJsonObjectCandidates(text) {
  const candidates = [];
  let start = -1;
  let depth = 0;
  let inString = false;
  let escape = false;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (inString) {
      if (escape) escape = false;
      else if (char === "\\") escape = true;
      else if (char === "\"") inString = false;
      continue;
    }
    if (char === "\"") {
      inString = true;
      continue;
    }
    if (char === "{") {
      if (depth === 0) start = index;
      depth += 1;
    } else if (char === "}") {
      depth -= 1;
      if (depth === 0 && start >= 0) candidates.push(text.slice(start, index + 1));
      if (depth < 0) {
        depth = 0;
        start = -1;
      }
    }
  }
  return candidates;
}

function validateLearningPack(input) {
  const errors = [];
  const warnings = [];
  const pack = structuredCloneSafe(input);
  if (!SUPPORTED_LEARNING_PACK_SCHEMAS.includes(pack.schemaVersion)) errors.push("schemaVersion 不支持。");
  if (!/^[a-zA-Z0-9._:-]{6,80}$/.test(pack.packId || "")) errors.push("packId 缺失或格式不合理。");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(pack.date || "") || Number.isNaN(Date.parse(`${pack.date}T00:00:00`))) errors.push("date 必须是 YYYY-MM-DD。");
  if (!["standard", "light", "recovery"].includes(pack.loadMode)) errors.push("loadMode 只能是 standard、light 或 recovery。");
  pack.title = safePlainText(pack.title || "Helen 每日中英学习包", 80);
  pack.contentPolicy = validateContentPolicy(pack.contentPolicy || {});
  pack.sharedPlan = validateSharedPlan(pack.sharedPlan || {}, pack.loadMode);
  pack.chinese ||= {};
  pack.english ||= {};
  pack.art ||= null;
  pack.practice ||= {};

  pack.chinese.characters = uniqueBy((pack.chinese.characters || []).map((item, index) => validateChineseCharacterTarget(item, index, errors, warnings)).filter(Boolean), "text");
  pack.chinese.words = uniqueBy((pack.chinese.words || []).map((item, index) => validateChineseWordTarget(item, index, errors)).filter(Boolean), "text");
  pack.chinese.lesson = validateChineseLesson(pack.chinese.lesson || null, errors, warnings);
  pack.chinese.confusedPairs = (pack.chinese.confusedPairs || []).map((pair, index) => {
    if (!Array.isArray(pair) || pair.length !== 2 || !pair.every(isSingleChineseChar)) {
      errors.push(`中文易混组第 ${index + 1} 项必须是两个汉字。`);
      return null;
    }
    return pair;
  }).filter(Boolean);

  pack.english.storyId = safeId(pack.english.storyId || "daily_pack");
  pack.english.storyTitle = safePlainText(pack.english.storyTitle || "Today's Pack", 80);
  pack.english.courseArchitectureVersion = safePlainText(pack.english.courseArchitectureVersion || "", 80);
  pack.english.lessonId = safeId(pack.english.lessonId || "");
  pack.english.contentVersion = Number.isFinite(Number(pack.english.contentVersion)) ? Number(pack.english.contentVersion) : 1;
  pack.english.sentenceIndex = Number.isFinite(Number(pack.english.sentenceIndex)) ? Number(pack.english.sentenceIndex) : null;
  if (String(pack.english.anchorSentence || "").length > 240) errors.push("今日英语句过长。");
  pack.english.anchorSentence = safePlainText(pack.english.anchorSentence || "", 240);
  pack.english.translationZh = safePlainText(pack.english.translationZh || "", 160);
  pack.english.words = uniqueBy((pack.english.words || []).map((item, index) => validateEnglishWordTarget(item, index, errors)).filter(Boolean), "id");
  pack.english.chunks = (pack.english.chunks || []).map((item) => safePlainText(item, 80)).filter(Boolean).slice(0, 12);
  pack.english.pattern = validateEnglishPattern(pack.english.pattern || {}, pack.english.anchorSentence, errors);
  const adaptiveEnglish = pack.english.courseArchitectureVersion === ADAPTIVE_ENGLISH_ARCHITECTURE;
  pack.english.lesson = validateEnglishLesson(
    adaptiveEnglish ? pack.english : (pack.english.lesson || null),
    pack.english,
    pack.sharedPlan,
    pack.loadMode,
    errors,
    warnings
  );
  if (adaptiveEnglish && pack.english.lesson) {
    pack.english.lessonId = pack.english.lesson.lessonId;
    pack.english.dailyMission = pack.english.lesson.dailyMission;
    pack.english.activities = pack.english.lesson.activities;
    pack.english.sourceLearningReference = pack.english.lesson.sourceLearningReference;
    pack.english.sourceMaterialIds = pack.english.lesson.sourceMaterialIds;
    pack.english.evidenceTargetIds = pack.english.lesson.evidenceTargetIds;
  }
  pack.english.phonics = (pack.english.phonics || []).map((item) => ({
    focus: safePlainText(item?.focus || "", 30),
    words: (item?.words || []).map((word) => normalizeEnglishWord(word)).filter(Boolean).slice(0, 8),
    noteZh: safePlainText(item?.noteZh || "", 120)
  })).filter((item) => item.focus || item.words.length || item.noteZh).slice(0, 5);
  pack.art = validateArtLesson(pack.art, errors, warnings);

  if (pack.loadMode === "recovery") {
    const newTargets = [
      ...pack.chinese.characters.filter((item) => item.status !== "review"),
      ...pack.chinese.words.filter((item) => item.status !== "review"),
      ...pack.english.words.filter((item) => item.status !== "review")
    ];
    if (newTargets.length) errors.push("recovery 模式只能导入 status=review 的复习项目。");
    if (pack.english.lesson?.anchorSentence && pack.english.lesson.previousSentence && pack.english.lesson.anchorSentence !== pack.english.lesson.previousSentence) {
      warnings.push("recovery 模式将优先复习熟悉句子，不新增新句。");
    }
  }

  const hasAdaptiveEnglish = adaptiveEnglish && Boolean(pack.english.lesson?.activities?.length);
  if (!pack.chinese.characters.length && !pack.chinese.words.length && !pack.english.words.length && !pack.english.anchorSentence && !hasAdaptiveEnglish && !pack.art) {
    errors.push("学习包没有可导入的学习目标。");
  }

  if (errors.length) {
    const error = new Error(errors.join(" "));
    error.details = { errors, warnings };
    throw error;
  }
  pack._warnings = warnings;
  return pack;
}

function validateChineseCharacterTarget(item, index, errors, warnings) {
  const text = safePlainText(item?.text || item?.char || "", 8);
  if (!isSingleChineseChar(text)) {
    errors.push(`中文目标字第 ${index + 1} 项必须是一个汉字。`);
    return null;
  }
  const words = unique((item?.words || []).map((word) => safePlainText(word, 12)).filter(isGoodWord)).slice(0, 6);
  if (words.length < 3) warnings.push(`${text} 的组词少于3个。`);
  return {
    text,
    char: text,
    pinyin: safePlainText(item?.pinyin || "", 30),
    meaning: safePlainText(item?.meaning || "", 120),
    words,
    example: safePlainText(item?.example || item?.sentence || "", 80),
    status: normalizePackStatus(item?.status),
    priority: clampNumber(item?.priority, 1, 5, 3),
    source: safePlainText(item?.source || "每日学习包", 80)
  };
}

function validateChineseWordTarget(item, index, errors) {
  const text = safePlainText(item?.text || item?.word || "", 12);
  if (!isGoodWord(text)) {
    errors.push(`中文词语第 ${index + 1} 项格式不合理。`);
    return null;
  }
  return {
    text,
    meaning: safePlainText(item?.meaning || "", 120),
    status: normalizePackStatus(item?.status),
    source: safePlainText(item?.source || "每日学习包", 80)
  };
}

function validateEnglishWordTarget(item, index, errors) {
  const rawDisplay = item?.text ?? item?.word;
  if (typeof rawDisplay !== "string") {
    errors.push(`英文单词第 ${index + 1} 项必须使用普通文字。`);
    return null;
  }
  const display = safePlainText(rawDisplay, 40);
  const id = normalizeEnglishWord(display);
  if (!id || !/^[a-z]+(?:['-][a-z]+)?$/i.test(id)) {
    errors.push(`英文单词第 ${index + 1} 项格式不合理。`);
    return null;
  }
  return {
    id,
    normalized: id,
    text: display || DISPLAY_OVERRIDES[id] || id,
    meaningZh: safePlainText(item?.meaningZh || item?.chinese || "", 80),
    status: normalizePackStatus(item?.status),
    sourceSentence: safePlainText(item?.sourceSentence || "", 160),
    priority: clampNumber(item?.priority, 1, 5, 3)
  };
}

function validateEnglishPattern(pattern, anchorSentence, errors) {
  const id = safeId(pattern?.id || "daily_pack_pattern");
  const displayZh = safePlainText(pattern?.displayZh || "今日句型", 120);
  const blocks = (pattern?.blocks || []).map((item) => safePlainText(item, 80)).filter(Boolean).slice(0, 12);
  if (!blocks.length && anchorSentence) blocks.push(...splitSentenceToBlocks(anchorSentence).slice(0, 8));
  return { id, displayZh, blocks };
}

function validateSharedPlan(plan, loadMode) {
  const defaultMode = ["recovery", "light", "standard"].includes(plan?.defaultEnglishMode) ? plan.defaultEnglishMode : (loadMode === "standard" ? "light" : loadMode || "light");
  return {
    plannedChineseMinutes: clampNumber(plan?.plannedChineseMinutes, 0, 90, 35),
    plannedBreakMinutes: clampNumber(plan?.plannedBreakMinutes, 0, 30, 5),
    defaultEnglishMode: defaultMode,
    plannedEnglishMinutes: clampNumber(plan?.plannedEnglishMinutes, 0, 60, defaultMode === "standard" ? 28 : defaultMode === "recovery" ? 12 : 20),
    sequenceNoteZh: safePlainText(plan?.sequenceNoteZh || "中文和英语可以分时完成", 120),
    fallbackRules: {
      chineseOverMinutes: clampNumber(plan?.fallbackRules?.chineseOverMinutes, 20, 90, 45),
      easeBelow: clampNumber(plan?.fallbackRules?.easeBelow, 0, 10, 7),
      recoveryEaseBelow: clampNumber(plan?.fallbackRules?.recoveryEaseBelow, 0, 10, 6)
    }
  };
}

function validateChineseLesson(lesson, errors, warnings) {
  if (!lesson) return null;
  const sections = Array.isArray(lesson.sections) ? lesson.sections : [];
  if (!sections.length) warnings.push("中文课程没有 sections，将只显示今日字词。");
  const normalized = {
    title: safePlainText(lesson.title || "今日中文课", 100),
    lessonId: safeId(lesson.lessonId || ""),
    sections: sections.map((section, index) => validateChineseLessonSection(section, index, errors)).filter(Boolean).slice(0, 12),
    answerKey: sanitizeAnswerMap(lesson.answerKey || {})
  };
  return normalized;
}

function validateChineseLessonSection(section, index, errors) {
  if (!section || typeof section !== "object") return null;
  const id = safeId(section.id || `section_${index + 1}`);
  const type = safeId(section.type || "spoken_task");
  const normalized = {
    id,
    type,
    title: safePlainText(section.title || `第 ${index + 1} 部分`, 80),
    plannedMinutes: clampNumber(section.plannedMinutes, 0, 30, 5),
    childInstructionZh: safePlainText(section.childInstructionZh || section.childVisible?.instructionZh || "", 260),
    childVisible: section.childVisible && typeof section.childVisible === "object" ? structuredCloneSafe(section.childVisible) : undefined,
    learningGoalZh: safePlainText(section.learningGoalZh || "", 220),
    parentInstructionZh: safePlainText(section.parentInstructionZh || section.instructionZh || "", 180),
    answerMode: safePlainText(section.answerMode || "spoken", 30),
    readAloud: validateReadAloudConfig(section.readAloud),
    recording: validateRecordingConfig(section.recording)
  };
  // Feedback-driven Chinese candidates carry a small, evaluator-only contract
  // beside the student-facing fields.  Preserve it through parsing so the
  // exact same release gate runs on the normalized pack that would be stored;
  // these fields are never rendered by the student UI.
  ["target", "uniqueEvidence", "level", "support", "spacingReasonZh", "answerGranularityZh", "difficultyRationaleZh"].forEach((field) => {
    if (section[field] != null) normalized[field] = safePlainText(section[field], 300);
  });
  if (Array.isArray(section.sectionResultOptions)) {
    normalized.sectionResultOptions = section.sectionResultOptions
      .map((item) => typeof item === "string" ? safePlainText(item, 40) : {
        value: safeId(item?.value || item?.id || ""),
        labelZh: safePlainText(item?.labelZh || item?.label || "", 60)
      })
      .filter((item) => typeof item === "string" ? item : item.value);
  }
  if (Array.isArray(section.evidenceTargetIds)) normalized.evidenceTargetIds = section.evidenceTargetIds.map((value) => safePlainText(value, 120)).filter(Boolean).slice(0, 16);
  if (section.textTitle) normalized.textTitle = safePlainText(section.textTitle, 80);
  if (section.prompt) normalized.prompt = safePlainText(section.prompt, 220);
  if (Array.isArray(section.paragraphs)) normalized.paragraphs = section.paragraphs.map((item) => safePlainText(item, 600)).filter(Boolean).slice(0, 12);
  if (Array.isArray(section.items)) normalized.items = section.items.map((item) => sanitizeLessonItem(item)).filter(Boolean).slice(0, 30);
  if (Array.isArray(section.questions)) normalized.questions = section.questions.map((item, qIndex) => sanitizeQuestionItem(item, `${id}_${qIndex}`)).filter(Boolean).slice(0, 12);
  if (Array.isArray(section.prompts)) normalized.prompts = section.prompts.map((item, promptIndex) => sanitizeChinesePromptItem(item, `${id}_prompt_${promptIndex}`)).filter(Boolean).slice(0, 8);
  if (Array.isArray(section.characters)) normalized.characters = section.characters.map((item) => safePlainText(item?.text || item, 8)).filter(isSingleChineseChar).slice(0, 20);
  if (Array.isArray(section.words)) normalized.words = section.words.map((item) => safePlainText(item?.text || item, 16)).filter(isGoodWord).slice(0, 20);
  if (Array.isArray(section.supportRulesZh)) normalized.supportRulesZh = section.supportRulesZh.map((item) => safePlainText(item, 180)).filter(Boolean).slice(0, 8);
  if (section.stopRuleZh) normalized.stopRuleZh = safePlainText(section.stopRuleZh, 220);
  if (section.objectiveAnswers) normalized.objectiveAnswers = sanitizeAnswerMap(section.objectiveAnswers);
  if (section.historyOverlap) normalized.historyOverlap = structuredCloneSafe(section.historyOverlap);
  if (section.parentOnly && typeof section.parentOnly === "object") normalized.parentOnly = structuredCloneSafe(section.parentOnly);
  if (section.day13Evidence) normalized.day13Evidence = Array.isArray(section.day13Evidence) ? section.day13Evidence.map((item) => safePlainText(item, 120)).filter(Boolean).slice(0, 8) : [];
  if (!normalized.title) errors.push(`中文课程第 ${index + 1} 部分标题为空。`);
  return normalized;
}

function validateEnglishLesson(lesson, english, sharedPlan, loadMode, errors, warnings) {
  if (!lesson) return null;
  const source = lesson && typeof lesson === "object" ? lesson : {};
  if (source.courseArchitectureVersion === ADAPTIVE_ENGLISH_ARCHITECTURE || english?.courseArchitectureVersion === ADAPTIVE_ENGLISH_ARCHITECTURE) {
    return validateAdaptiveEnglishLesson(source, english, sharedPlan, loadMode, errors, warnings);
  }
  const allowedModes = unique((Array.isArray(source.allowedModes) ? source.allowedModes : ["recovery", "light", "standard"]).filter((item) => ["recovery", "light", "standard"].includes(item)));
  const defaultMode = allowedModes.includes(source.defaultMode) ? source.defaultMode : allowedModes.includes(sharedPlan.defaultEnglishMode) ? sharedPlan.defaultEnglishMode : allowedModes[0] || "light";
  const steps = Array.isArray(source.steps) ? source.steps : [];
  if (lesson && steps.length && steps.length < 7) warnings.push("英语课程少于7步，将按现有步骤显示。");
  const normalized = {
    defaultMode,
    allowedModes: allowedModes.length ? allowedModes : ["light"],
    previousSentence: safePlainText(source.previousSentence || "", 240),
    anchorSentence: safePlainText(source.anchorSentence || english.anchorSentence || "", 240),
    translationZh: safePlainText(source.translationZh || english.translationZh || "", 180),
    appLocator: validateAppLocator(source.appLocator || {}),
    steps: steps.map((step, index) => validateEnglishLessonStep(step, index, errors)).filter(Boolean).slice(0, 12)
  };
  if (loadMode === "recovery" && normalized.allowedModes.includes("recovery")) normalized.defaultMode = "recovery";
  return normalized;
}

function sanitizeAdaptiveText(value, limit = 220) {
  return safePlainText(typeof value === "string" ? value : "", limit);
}

function sanitizeAdaptiveObject(value, depth = 0) {
  if (depth > 3 || value == null) return {};
  if (typeof value === "string") return sanitizeAdaptiveText(value, 600);
  if (typeof value === "number" || typeof value === "boolean") return value;
  if (Array.isArray(value)) return value.slice(0, 24).map((item) => sanitizeAdaptiveObject(item, depth + 1));
  if (typeof value !== "object") return {};
  return Object.fromEntries(Object.entries(value).slice(0, 40).map(([key, item]) => [
    safePlainText(key, 80), sanitizeAdaptiveObject(item, depth + 1)
  ]).filter(([key]) => key));
}

function isLetterPlanetTaskSystemPack(pack) {
  return Boolean(
    pack?.schemaVersion === LETTER_PLANET_TASK_SYSTEM_SCHEMA ||
    pack?.english?.taskSystem?.schemaVersion === LETTER_PLANET_TASK_SYSTEM_SCHEMA
  );
}

function getLetterPlanetTaskSystem(pack) {
  if (!isLetterPlanetTaskSystemPack(pack)) return null;
  return pack?.schemaVersion === LETTER_PLANET_TASK_SYSTEM_SCHEMA
    ? (pack.taskSystem || pack)
    : pack.english.taskSystem;
}

function getLetterPlanetSourceGraph() {
  return structuredCloneSafe(LETTER_PLANET_SOURCE_GRAPH);
}

function normalizeLetterPlanetTaskText(value, limit = 240) {
  return safePlainText(typeof value === "string" ? value : "", limit);
}

function normalizeLetterPlanetTaskRef(value) {
  return String(value || "").trim().toLowerCase().replace(/[^a-z0-9:._-]+/g, "_").replace(/^[_:.]+|[_:.]+$/g, "").slice(0, 100);
}

function collectLetterPlanetTaskText(value, output = []) {
  if (typeof value === "string") {
    output.push(value);
  } else if (Array.isArray(value)) {
    value.forEach((item) => collectLetterPlanetTaskText(item, output));
  } else if (value && typeof value === "object") {
    Object.values(value).forEach((item) => collectLetterPlanetTaskText(item, output));
  }
  return output;
}

function normalizeLetterPlanetTaskOptions(options) {
  if (!Array.isArray(options)) return [];
  return options.slice(0, 8).map((option, index) => {
    if (typeof option === "string") return { optionId: `option_${index + 1}`, text: normalizeLetterPlanetTaskText(option, 180), value: option };
    const text = normalizeLetterPlanetTaskText(option?.text || option?.label || option?.value, 180);
    return {
      optionId: safeId(option?.optionId || option?.id || `option_${index + 1}`),
      text,
      value: normalizeLetterPlanetTaskText(option?.value || text, 180)
    };
  }).filter((option) => option.optionId && option.text);
}

function normalizeLetterPlanetTaskAudioRef(audioRef) {
  if (!audioRef || typeof audioRef !== "object") return null;
  const mode = LETTER_PLANET_TASK_AUDIO_MODES.has(audioRef.mode) ? audioRef.mode : "none";
  return {
    mode,
    provider: normalizeLetterPlanetTaskText(audioRef.provider || "", 80),
    assetId: safeId(audioRef.assetId || ""),
    url: normalizeLetterPlanetTaskText(audioRef.url || "", 400),
    text: normalizeLetterPlanetTaskText(audioRef.text || audioRef.transcript || "", 600),
    language: normalizeLetterPlanetTaskText(audioRef.language || "en-US", 20),
    maxPlays: clampNumber(audioRef.maxPlays, 1, 4, 2),
    hideTextFirst: audioRef.hideTextFirst === true,
    verified: audioRef.verified === true,
    mobileInstructionZh: normalizeLetterPlanetTaskText(audioRef.mobileInstructionZh || "请在手机《每日英语听力》完成这一步。", 180)
  };
}

function normalizeLetterPlanetReminderSystem(value) {
  const source = value && typeof value === "object" ? value : {};
  const legacyLevels = Array.isArray(source.levels) ? source.levels : [];
  const levels = legacyLevels.slice(0, 3).map((level, index) => {
    const isModel = level?.isModel === true || level?.mode === "model" || level?.kind === "model" || level?.type === "model";
    const type = LETTER_PLANET_REMINDER_LEVEL_TYPES.has(level?.type) ? level.type : isModel ? "model" : index === 0 ? "cue" : "strategy";
    return {
      level: Number(level?.level || index + 1),
      id: safeId(level?.id || `reminder_${index + 1}`),
      type,
      textZh: normalizeLetterPlanetTaskText(level?.textZh || level?.text || "", 180),
      trigger: LETTER_PLANET_REMINDER_TRIGGERS.has(level?.trigger) ? level.trigger : "on_request",
      leaksAnswer: level?.leaksAnswer === true,
      requiresAttempt: level?.requiresAttempt === false ? false : (type === "model" || level?.requiresAttempt === true)
    };
  }).filter((level) => level.id && level.textZh);
  return {
    schemaVersion: LETTER_PLANET_REMINDER_SYSTEM_SCHEMA,
    locateZh: normalizeLetterPlanetTaskText(source.locateZh || source.locate || "", 160),
    actionZh: normalizeLetterPlanetTaskText(source.actionZh || source.action || "", 160),
    levels,
    resultZh: normalizeLetterPlanetTaskText(source.resultZh || source.result || "", 160),
    trigger: LETTER_PLANET_REMINDER_TRIGGERS.has(source.trigger) ? source.trigger : "on_request",
    maxLevels: levels.length,
    evidencePolicy: {
      independent: "no_reminder",
      prompted: "cue_or_strategy",
      modeled: "model_after_attempt",
      notAttempted: "no_completed_response"
    }
  };
}

function reminderSystemToSupportLadder(reminderSystem) {
  const reminder = normalizeLetterPlanetReminderSystem(reminderSystem);
  return {
    locateZh: reminder.locateZh,
    actionZh: reminder.actionZh,
    levels: reminder.levels.map((level) => ({
      level: level.level,
      id: level.id,
      textZh: level.textZh,
      trigger: level.trigger,
      leaksAnswer: level.leaksAnswer,
      isModel: level.type === "model"
    })),
    resultZh: reminder.resultZh
  };
}

function validateLetterPlanetReminderSystem(reminderSystem, errors, index) {
  const raw = reminderSystem && typeof reminderSystem === "object" ? reminderSystem : {};
  const reminder = normalizeLetterPlanetReminderSystem(reminderSystem);
  const prefix = `task-system activities[${index}] reminderSystem`;
  if (raw.schemaVersion && raw.schemaVersion !== LETTER_PLANET_REMINDER_SYSTEM_SCHEMA) errors.push(`${prefix} schemaVersion 不正确。`);
  if (!reminder.locateZh || !reminder.actionZh || !reminder.resultZh) errors.push(`${prefix} 必须包含定位、动作和结果三层。`);
  if (raw.trigger && raw.trigger !== "on_request") errors.push(`${prefix} 只能按需触发，不能自动泄露提示。`);
  if (!reminder.levels.length || reminder.levels.length > 3) errors.push(`${prefix} 必须有1–3层提示。`);
  const ids = new Set();
  const rawLevels = Array.isArray(raw.levels) ? raw.levels : [];
  reminder.levels.forEach((level, levelIndex) => {
    if (ids.has(level.id)) errors.push(`${prefix}.levels[${levelIndex}] id 重复。`);
    ids.add(level.id);
    if (level.level !== levelIndex + 1) errors.push(`${prefix}.levels 必须连续编号。`);
    if (!LETTER_PLANET_REMINDER_LEVEL_TYPES.has(level.type)) errors.push(`${prefix}.levels[${levelIndex}] type 不支持。`);
    const rawLevel = rawLevels[levelIndex] || {};
    if (rawLevel.level != null && Number(rawLevel.level) !== levelIndex + 1) {
      errors.push(`${prefix}.levels[${levelIndex}] level 必须从1开始连续编号。`);
    }
    if (rawLevel.trigger && rawLevel.trigger !== "on_request") errors.push(`${prefix}.levels[${levelIndex}] 只能按需触发。`);
    if (rawLevel.type && !LETTER_PLANET_REMINDER_LEVEL_TYPES.has(rawLevel.type) && rawLevel.isModel !== true) errors.push(`${prefix}.levels[${levelIndex}] type 不支持。`);
    if (!rawLevel.textZh && !rawLevel.text) errors.push(`${prefix}.levels[${levelIndex}] 缺少提示文本。`);
    if (String(rawLevel.textZh || rawLevel.text || "").length > 180) errors.push(`${prefix}.levels[${levelIndex}] 文本不得超过180字。`);
    if (level.leaksAnswer) errors.push(`${prefix}.levels[${levelIndex}] 不得泄露答案。`);
    if (level.type === "model" && !level.requiresAttempt) errors.push(`${prefix}.levels[${levelIndex}] 示范必须要求先尝试。`);
  });
  return reminder;
}

function normalizeLetterPlanetReminderV2Text(value, limit = 120) {
  return typeof value === "string"
    ? value.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim().slice(0, limit)
    : "";
}

function letterPlanetReminderV2Tokens(value) {
  return (String(value || "").match(/[A-Za-z]+(?:['’][A-Za-z]+)?/g) || [])
    .map((token) => token.toLowerCase().replace(/[’']/g, ""))
    .filter(Boolean);
}

function letterPlanetReminderV2Comparable(value) {
  return String(value || "").toLowerCase().replace(/[“”"'’.,!?。，！？：:、()（）\s]/g, "");
}

function letterPlanetReminderV2LegacyKeys(value, path = "", output = []) {
  if (!value || typeof value !== "object") return output;
  if (Array.isArray(value)) {
    value.forEach((item, index) => letterPlanetReminderV2LegacyKeys(item, `${path}[${index}]`, output));
    return output;
  }
  Object.entries(value).forEach(([key, item]) => {
    const nextPath = path ? `${path}.${key}` : key;
    if (["supportLadder", "reminderSystem", "locateZh", "actionZh", "resultZh", "evidencePolicy", "leaksAnswer", "isModel", "text"].includes(key)) output.push(nextPath);
    letterPlanetReminderV2LegacyKeys(item, nextPath, output);
  });
  return output;
}

/**
 * Clean-room v2 reminder contract.  This validator is design-time only for
 * now; the v1 task parser deliberately does not call it.  A v2 reminder is
 * never upgraded from supportLadder/reminderSystem: old fields are rejected
 * so a pilot cannot pass by carrying v1 semantics under a new name.
 */
function validateLetterPlanetReminderSystemV2(input, context = {}) {
  const source = structuredCloneSafe(input || {});
  const errors = [];
  const warnings = [];
  const add = (message) => errors.push(`reminder-v2 ${message}`);
  const own = (object, key) => Object.prototype.hasOwnProperty.call(object || {}, key);
  if (!source || typeof source !== "object" || Array.isArray(source)) add("必须是对象。");
  if (source.schemaVersion !== LETTER_PLANET_REMINDER_V2_SCHEMA) add("schemaVersion 必须为 letter-planet-reminder-system/2。");
  if (source.standardId !== LETTER_PLANET_REMINDER_V2_STANDARD_ID) add("standardId 必须为 helen-letter-planet-reminder-v2-a1。" );
  const legacyPaths = letterPlanetReminderV2LegacyKeys(source);
  if (legacyPaths.length) add(`不得携带旧 reminderSystem/supportLadder 字段：${legacyPaths.slice(0, 8).join("、")}。`);
  ["levels", "trigger", "evidencePolicy"].forEach((key) => {
    if (own(source, key)) add(`不得使用旧顶层字段 ${key}。`);
  });

  const reminderId = normalizeLetterPlanetTaskRef(source.reminderId || "");
  const constructId = normalizeLetterPlanetTaskRef(source.constructId || "");
  if (!/^[a-z][a-z0-9._-]{2,79}$/.test(reminderId)) add("reminderId 缺失或格式不合理。");
  if (!/^[a-z][a-z0-9._-]{2,79}$/.test(constructId)) add("constructId 缺失或格式不合理。");
  const measurement = source.measurement && typeof source.measurement === "object" ? source.measurement : {};
  if (normalizeLetterPlanetTaskRef(measurement.constructId || "") !== constructId) add("measurement.constructId 必须与 constructId 一致。" );
  if (measurement.singleConstruct !== true) add("measurement.singleConstruct 必须为 true。" );
  if (measurement.singleActionPerLayer !== true) add("measurement.singleActionPerLayer 必须为 true。" );
  const evidenceIds = Array.isArray(measurement.evidenceTargetIds) ? measurement.evidenceTargetIds.map(normalizeLetterPlanetTaskRef).filter(Boolean) : [];
  if (!evidenceIds.length || new Set(evidenceIds).size !== evidenceIds.length) add("measurement.evidenceTargetIds 必须非空且唯一。" );
  if (context.activityConstructId && normalizeLetterPlanetTaskRef(context.activityConstructId) !== constructId) add("measurement.constructId 必须与活动 constructId 一致。" );
  if (Array.isArray(context.activityEvidenceTargetIds)) {
    const activityEvidence = context.activityEvidenceTargetIds.map(normalizeLetterPlanetTaskRef).filter(Boolean);
    if (activityEvidence.length !== evidenceIds.length || activityEvidence.some((id) => !evidenceIds.includes(id))) add("measurement.evidenceTargetIds 必须与活动 evidenceTargetIds 一致。" );
  }

  const layers = source.layers && typeof source.layers === "object" && !Array.isArray(source.layers) ? source.layers : {};
  const locate = layers.locate && typeof layers.locate === "object" ? layers.locate : {};
  const action = layers.action && typeof layers.action === "object" ? layers.action : {};
  const strategy = layers.strategy && typeof layers.strategy === "object" ? layers.strategy : {};
  const demonstration = layers.demonstration && typeof layers.demonstration === "object" ? layers.demonstration : {};
  const result = layers.result && typeof layers.result === "object" ? layers.result : {};
  ["locate", "action", "strategy", "demonstration", "result"].forEach((key) => {
    if (!layers[key] || typeof layers[key] !== "object") add(`layers.${key} 缺失。`);
  });

  const load = source.cognitiveLoad && typeof source.cognitiveLoad === "object" ? source.cognitiveLoad : {};
  const loadKeys = ["maxVisibleLines", "maxChineseCharacters", "maxEnglishTokens", "maxStrategyLevels"];
  loadKeys.forEach((key) => {
    if (!Number.isFinite(Number(load[key]))) add(`cognitiveLoad.${key} 缺失。`);
  });
  const maxVisibleLines = Number(load.maxVisibleLines);
  const maxChineseCharacters = Number(load.maxChineseCharacters);
  const maxEnglishTokens = Number(load.maxEnglishTokens);
  const maxStrategyLevels = Number(load.maxStrategyLevels);
  if (maxVisibleLines < 1 || maxVisibleLines > 3) add("cognitiveLoad.maxVisibleLines 必须为1–3。");
  if (maxChineseCharacters < 20 || maxChineseCharacters > 240) add("cognitiveLoad.maxChineseCharacters 必须为20–240。");
  if (maxEnglishTokens < 0 || maxEnglishTokens > 12) add("cognitiveLoad.maxEnglishTokens 必须为0–12。");
  if (maxStrategyLevels < 1 || maxStrategyLevels > 2) add("cognitiveLoad.maxStrategyLevels 必须为1–2。");
  const quality = source.quality && typeof source.quality === "object" ? source.quality : {};
  if (quality.standardId !== LETTER_PLANET_REMINDER_V2_STANDARD_ID) add("quality.standardId 必须与 v2 standardId 一致。" );
  if (quality.answerLeakageChecked !== true) add("quality.answerLeakageChecked 必须为 true。" );
  if (quality.a1LanguageChecked !== true) add("quality.a1LanguageChecked 必须为 true。" );
  if (quality.singleActionChecked !== true) add("quality.singleActionChecked 必须为 true。" );
  const qualityLoad = quality.cognitiveLoad && typeof quality.cognitiveLoad === "object" ? quality.cognitiveLoad : {};
  if (qualityLoad.checked !== true) add("quality.cognitiveLoad.checked 必须为 true。" );
  ["maxVisibleLines", "maxChineseCharacters", "maxEnglishTokens", "maxStrategyLevels"].forEach((key) => {
    if (Number(qualityLoad[key]) !== Number(load[key])) add(`quality.cognitiveLoad.${key} 必须与 cognitiveLoad 一致。`);
  });

  const layerIds = new Set();
  const visibleTexts = [];
  const nonDemonstrationTexts = [];
  const validateLayer = (layer, path, expectedTrigger, order, options = {}) => {
    if (!layer || typeof layer !== "object") return null;
    const id = normalizeLetterPlanetTaskRef(layer.id || "");
    const textZh = normalizeLetterPlanetReminderV2Text(layer.textZh, 120);
    if (!/^[a-z][a-z0-9._-]{2,79}$/.test(id)) add(`${path}.id 缺失或格式不合理。`);
    if (layerIds.has(id)) add(`${path}.id 重复。`);
    layerIds.add(id);
    if (!textZh) add(`${path}.textZh 缺失。`);
    if (typeof layer.textZh === "string" && /<[^>]*>|javascript:/i.test(layer.textZh)) add(`${path}.textZh 不得包含HTML或脚本。`);
    if (layer.trigger !== expectedTrigger) add(`${path}.trigger 必须为 ${expectedTrigger}。`);
    if (Number(layer.order) !== order) add(`${path}.order 必须为 ${order}。`);
    if (options.answerNeutral && layer.answerNeutral !== true) add(`${path} 必须明确 answerNeutral=true。`);
    if (textZh) {
      visibleTexts.push(textZh);
      if (!options.demonstration) nonDemonstrationTexts.push(textZh);
      const lineCount = textZh.split("\\n").length;
      const englishTokenCount = letterPlanetReminderV2Tokens(textZh).length;
      if (lineCount > maxVisibleLines) add(`${path}.textZh 超过认知负荷行数上限。`);
      if (textZh.length > maxChineseCharacters) add(`${path}.textZh 超过认知负荷字数上限。`);
      if (englishTokenCount > maxEnglishTokens) add(`${path}.textZh 超过认知负荷英文词数上限。`);
    }
    return { id, textZh, trigger: expectedTrigger, order };
  };

  const normalizedLocate = validateLayer(locate, "layers.locate", "initial", 1, { answerNeutral: true });
  const normalizedAction = validateLayer(action, "layers.action", "initial", 2, { answerNeutral: true });
  const strategyLevels = Array.isArray(strategy.levels) ? strategy.levels : [];
  if (strategyLevels.length < 1 || strategyLevels.length > 2) add("layers.strategy.levels 必须有1–2层。" );
  if (Number(strategy.maxLevels) !== strategyLevels.length || strategy.maxLevels !== maxStrategyLevels) add("layers.strategy.maxLevels 必须与实际层数和 cognitiveLoad.maxStrategyLevels 一致。");
  const normalizedStrategyLevels = strategyLevels.map((level, index) => validateLayer(level, `layers.strategy.levels[${index}]`, "on_request", 3 + index, { answerNeutral: true })).filter(Boolean);
  const demoOrder = 3 + strategyLevels.length;
  const normalizedDemonstration = validateLayer(demonstration, "layers.demonstration", "after_first_attempt", demoOrder, { demonstration: true });
  if (demonstration.requiresAttempt !== true) add("layers.demonstration.requiresAttempt 必须为 true。" );
  if (demonstration.answerExposure !== "after_first_attempt") add("layers.demonstration.answerExposure 必须为 after_first_attempt。" );
  if (demonstration.answerNeutral === true) add("layers.demonstration 不得伪装为 answer-neutral；示范必须单独标记答案暴露时机。" );

  const resultStatuses = Array.isArray(result.statuses) ? result.statuses : [];
  const resultStatusIds = resultStatuses.map((item) => normalizeLetterPlanetTaskRef(item?.id || ""));
  const expectedResultStatuses = ["independent", "prompted", "modeled", "not_yet"];
  if (result.trigger !== "on_completion") add("layers.result.trigger 必须为 on_completion。" );
  if (result.id && layerIds.has(normalizeLetterPlanetTaskRef(result.id))) add("layers.result.id 与其他层重复。" );
  if (!/^[a-z][a-z0-9._-]{2,79}$/.test(normalizeLetterPlanetTaskRef(result.id || ""))) add("layers.result.id 缺失或格式不合理。" );
  if (resultStatusIds.length !== expectedResultStatuses.length || expectedResultStatuses.some((id) => !resultStatusIds.includes(id)) || new Set(resultStatusIds).size !== resultStatusIds.length) add("layers.result.statuses 必须恰好包含四种独立性结果。" );
  if (result.separateFromCorrectness !== true) add("layers.result.separateFromCorrectness 必须为 true。" );
  resultStatuses.forEach((status, index) => {
    if (!normalizeLetterPlanetTaskRef(status?.id)) add(`layers.result.statuses[${index}].id 缺失。`);
    if (!normalizeLetterPlanetReminderV2Text(status?.labelZh, 40)) add(`layers.result.statuses[${index}].labelZh 缺失。`);
  });
  const resultId = normalizeLetterPlanetTaskRef(result.id || "");
  if (resultId) layerIds.add(resultId);

  const vocabulary = source.vocabularyPolicy && typeof source.vocabularyPolicy === "object" ? source.vocabularyPolicy : {};
  const allowedTokens = new Set((Array.isArray(vocabulary.allowedTokens) ? vocabulary.allowedTokens : []).map(letterPlanetReminderV2Comparable).filter(Boolean));
  if (vocabulary.source !== "english-source-graph-v1") add("vocabularyPolicy.source 必须为 english-source-graph-v1。" );
  if (vocabulary.allowNewTokens !== false) add("vocabularyPolicy.allowNewTokens 必须为 false。" );
  if (vocabulary.unknownTokenPolicy !== "reject") add("vocabularyPolicy.unknownTokenPolicy 必须为 reject。" );
  if (!allowedTokens.size) add("vocabularyPolicy.allowedTokens 不能为空。" );
  const vocabularyTexts = [...visibleTexts, ...resultStatuses.map((status) => status?.labelZh || "")];
  vocabularyTexts.forEach((textZh) => {
    letterPlanetReminderV2Tokens(textZh).forEach((token) => {
      if (!allowedTokens.has(letterPlanetReminderV2Comparable(token))) add(`发现未授权英文词 ${token}。`);
      const contextTokens = context.allowedEnglishTokens instanceof Set ? context.allowedEnglishTokens : Array.isArray(context.allowedEnglishTokens) ? new Set(context.allowedEnglishTokens.map(letterPlanetReminderV2Comparable)) : null;
      if (contextTokens && !contextTokens.has(letterPlanetReminderV2Comparable(token))) add(`英文词 ${token} 不在当前来源图谱上下文中。`);
    });
  });

  const answerTexts = context.answerTexts;
  if (!Array.isArray(answerTexts)) add("必须提供独立的 answerTexts 上下文进行答案泄漏审计，不能只依赖提醒自身字段。" );
  const comparableNonDemo = nonDemonstrationTexts.map(letterPlanetReminderV2Comparable).join("\n");
  (Array.isArray(answerTexts) ? answerTexts : []).map(letterPlanetReminderV2Comparable).filter(Boolean).forEach((answer) => {
    if (answer && comparableNonDemo.includes(answer)) add("定位/动作/策略文本包含答案或完整回应。" );
  });
  if (/正确答案|参考答案|家长脚本|内部编号|答案是|answer|parent|packid|activityid/i.test(nonDemonstrationTexts.join("\n"))) add("定位/动作/策略不得包含答案、家长脚本或内部字段。" );

  const replay = source.replay && typeof source.replay === "object" ? source.replay : {};
  const replayEvents = Array.isArray(replay.eventTypes) ? replay.eventTypes.map((item) => normalizeLetterPlanetTaskRef(item)) : [];
  const requiredReplayEvents = ["shown", "requested", "blocked", "completed", "revoked"];
  if (replay.schemaVersion !== LETTER_PLANET_REMINDER_V2_EVENT_SCHEMA) add("replay.schemaVersion 不正确。" );
  if (replay.appendOnly !== true) add("replay.appendOnly 必须为 true。" );
  if (Number(replay.maxEvents) < 4 || Number(replay.maxEvents) > 32) add("replay.maxEvents 必须为4–32。" );
  if (requiredReplayEvents.some((event) => !replayEvents.includes(event))) add("replay.eventTypes 必须包含 shown/requested/blocked/completed/revoked。" );
  const replayFields = new Set(Array.isArray(replay.storedFields) ? replay.storedFields.map((item) => String(item || "").trim()) : []);
  ["eventId", "reminderId", "layerId", "event", "attemptNumber", "at"].forEach((field) => {
    if (!replayFields.has(field)) add(`replay.storedFields 缺少 ${field}。`);
  });
  const idempotency = replay.idempotency && typeof replay.idempotency === "object" ? replay.idempotency : {};
  const idempotencyFields = new Set(Array.isArray(idempotency.keyFields) ? idempotency.keyFields.map((item) => String(item || "").trim()) : []);
  ["reminderId", "layerId", "attemptNumber"].forEach((field) => {
    if (!idempotencyFields.has(field)) add(`replay.idempotency.keyFields 缺少 ${field}。`);
  });
  if (idempotency.duplicatePolicy !== "ignore") add("replay.idempotency.duplicatePolicy 必须为 ignore。" );
  const undo = replay.undo && typeof replay.undo === "object" ? replay.undo : {};
  if (undo.supported !== true || undo.eventType !== "revoked") add("replay.undo 必须支持 revoked 撤销事件。" );

  const accessibility = source.accessibility && typeof source.accessibility === "object" ? source.accessibility : {};
  if (Number(accessibility.minTouchTargetPx) < 44) add("accessibility.minTouchTargetPx 不得小于44。" );
  if (accessibility.keyboardFocusable !== true) add("accessibility.keyboardFocusable 必须为 true。" );
  if (accessibility.visibleWithoutColor !== true) add("accessibility.visibleWithoutColor 必须为 true。" );
  if (!normalizeLetterPlanetReminderV2Text(accessibility.ariaLabelZh, 80)) add("accessibility.ariaLabelZh 缺失。" );
  const surfaces = source.surfaces && typeof source.surfaces === "object" ? source.surfaces : {};
  ["desktop", "mobile"].forEach((surface) => {
    const config = surfaces[surface] && typeof surfaces[surface] === "object" ? surfaces[surface] : {};
    if (!["inline", "stacked"].includes(config.layout)) add(`surfaces.${surface}.layout 必须为 inline 或 stacked。` );
    if (config.noHorizontalScroll !== true) add(`surfaces.${surface}.noHorizontalScroll 必须为 true。` );
  });

  const history = source.historyCompatibility && typeof source.historyCompatibility === "object" ? source.historyCompatibility : {};
  if (history.legacySchema !== LETTER_PLANET_REMINDER_SYSTEM_SCHEMA) add("historyCompatibility.legacySchema 必须明确为 v1。" );
  if (history.readLegacyProgress !== true || history.preserveProgress !== true) add("historyCompatibility 必须只读兼容并保留旧进度。" );
  if (history.writeLegacyFields !== false || history.migrationMode !== "read_only" || history.zeroWriteOnReject !== true) add("historyCompatibility 不得回写旧字段，migrationMode 必须为 read_only 且拒绝时零写入。" );

  const normalized = {
    schemaVersion: LETTER_PLANET_REMINDER_V2_SCHEMA,
    standardId: LETTER_PLANET_REMINDER_V2_STANDARD_ID,
    reminderId,
    constructId,
    measurement: { constructId, singleConstruct: true, singleActionPerLayer: true, evidenceTargetIds: evidenceIds },
    layers: {
      locate: normalizedLocate,
      action: normalizedAction,
      strategy: { maxLevels: normalizedStrategyLevels.length, levels: normalizedStrategyLevels },
      demonstration: normalizedDemonstration ? { ...normalizedDemonstration, requiresAttempt: true, answerExposure: "after_first_attempt" } : null,
      result: { id: resultId, trigger: "on_completion", statuses: expectedResultStatuses.map((id) => ({ id, labelZh: normalizeLetterPlanetReminderV2Text(resultStatuses.find((status) => normalizeLetterPlanetTaskRef(status?.id || "") === id)?.labelZh || "", 40) })), separateFromCorrectness: true }
    },
    cognitiveLoad: { maxVisibleLines, maxChineseCharacters, maxEnglishTokens, maxStrategyLevels },
    quality: {
      standardId: LETTER_PLANET_REMINDER_V2_STANDARD_ID,
      answerLeakageChecked: true,
      a1LanguageChecked: true,
      singleActionChecked: true,
      cognitiveLoad: { checked: true, maxVisibleLines, maxChineseCharacters, maxEnglishTokens, maxStrategyLevels }
    },
    vocabularyPolicy: { source: "english-source-graph-v1", allowedTokens: [...allowedTokens].sort(), allowNewTokens: false, unknownTokenPolicy: "reject" },
    replay: { schemaVersion: LETTER_PLANET_REMINDER_V2_EVENT_SCHEMA, appendOnly: true, eventTypes: requiredReplayEvents, maxEvents: Number(replay.maxEvents), storedFields: [...replayFields].sort(), idempotency: { keyFields: [...idempotencyFields].sort(), duplicatePolicy: "ignore" }, undo: { supported: true, eventType: "revoked" } },
    accessibility: { minTouchTargetPx: Number(accessibility.minTouchTargetPx), keyboardFocusable: true, visibleWithoutColor: true, ariaLabelZh: normalizeLetterPlanetReminderV2Text(accessibility.ariaLabelZh, 80) },
    surfaces: { desktop: { layout: surfaces.desktop?.layout, noHorizontalScroll: true }, mobile: { layout: surfaces.mobile?.layout, noHorizontalScroll: true } },
    historyCompatibility: { legacySchema: LETTER_PLANET_REMINDER_SYSTEM_SCHEMA, readLegacyProgress: true, preserveProgress: true, writeLegacyFields: false, migrationMode: "read_only", zeroWriteOnReject: true }
  };
  if (errors.length) {
    const error = new Error(errors.join(" "));
    error.details = { errors, warnings, protocol: LETTER_PLANET_REMINDER_V2_SCHEMA };
    throw error;
  }
  return normalized;
}

function letterPlanetTaskVisibleKeys(value, output = []) {
  if (!value || typeof value !== "object") return output;
  if (Array.isArray(value)) {
    value.forEach((item) => letterPlanetTaskVisibleKeys(item, output));
    return output;
  }
  Object.entries(value).forEach(([key, item]) => {
    output.push(key);
    letterPlanetTaskVisibleKeys(item, output);
  });
  return output;
}

function letterPlanetTaskStudentTextHasForbiddenContext(value) {
  const keys = letterPlanetTaskVisibleKeys(value).join("\n");
  const text = collectLetterPlanetTaskText(value).join("\n");
  return adaptiveStudentTextHasForbiddenContext(value) || /请家长|家长脚本|正确答案|参考答案|parentOnly|answerKey|expectedAnswer|acceptedAnswers|distractorRationale|sourceSentenceId|sourceMaterialIds|activityId|packId|selectionSeed|planId|evidenceTargetIds/i.test(`${keys}\n${text}`);
}

function validateLetterPlanetTaskAnswerShape(activity, options, errors, index) {
  const answerKey = activity.answerKey || activity.parentOnly?.answerKey || {};
  const optionIds = new Set(options.map((option) => option.optionId));
  const optionTexts = options.map((option) => normalizeEnglishText(option.text));
  if (optionIds.size !== options.length) errors.push(`english.taskSystem.activities[${index}] 的选项 id 不能重复。`);
  if (new Set(optionTexts).size !== optionTexts.length) errors.push(`english.taskSystem.activities[${index}] 含重复选项答案。`);
  if (LETTER_PLANET_TASK_OBJECTIVE_TYPES.has(activity.activityType) && (options.length < 2 || options.length > 4)) {
    errors.push(`english.taskSystem.activities[${index}] 客观题必须有2–4个选项。`);
  }
  const correctOptionIds = Array.isArray(answerKey.correctOptionIds)
    ? answerKey.correctOptionIds.map((item) => safeId(item)).filter(Boolean)
    : [];
  if (answerKey.correctOptionId) {
    if (!optionIds.has(safeId(answerKey.correctOptionId))) errors.push(`english.taskSystem.activities[${index}] 的 correctOptionId 不存在。`);
  }
  if (correctOptionIds.length && (new Set(correctOptionIds).size !== correctOptionIds.length || correctOptionIds.length !== 1)) {
    errors.push(`english.taskSystem.activities[${index}] 必须只有一个正确选项。`);
  }
  if (correctOptionIds.length === 1 && !optionIds.has(correctOptionIds[0])) {
    errors.push(`english.taskSystem.activities[${index}] 的 correctOptionIds 不存在。`);
  }
  if (answerKey.correctOptionId && correctOptionIds.length === 1 && safeId(answerKey.correctOptionId) !== correctOptionIds[0]) {
    errors.push(`english.taskSystem.activities[${index}] 的正确选项引用不一致。`);
  }
  if (LETTER_PLANET_TASK_OBJECTIVE_TYPES.has(activity.activityType)) {
    if (activity.activityType === "sequence_map") {
      const order = Array.isArray(answerKey.correctOrder) ? answerKey.correctOrder.map((item) => safeId(item)).filter(Boolean) : [];
      if (!order.length || new Set(order).size !== order.length || order.some((id) => !optionIds.has(id)) || order.length !== options.length) {
        errors.push(`english.taskSystem.activities[${index}] 的排序答案必须完整且唯一。`);
      }
    } else if (!answerKey.correctOptionId && correctOptionIds.length !== 1) {
      errors.push(`english.taskSystem.activities[${index}] 缺少唯一正确选项。`);
    }
  }
  return {
    correctOptionId: safeId(answerKey.correctOptionId || (answerKey.correctOptionIds || [])[0] || ""),
    correctOrder: Array.isArray(answerKey.correctOrder) ? answerKey.correctOrder.map((item) => safeId(item)).filter(Boolean) : [],
    acceptedPhrases: Array.isArray(answerKey.acceptedPhrases) ? answerKey.acceptedPhrases.map((item) => normalizeLetterPlanetTaskText(item, 240)).filter(Boolean) : []
  };
}

function validateLetterPlanetTaskSystemPack(input) {
  const source = structuredCloneSafe(input || {});
  const system = source.schemaVersion === LETTER_PLANET_TASK_SYSTEM_SCHEMA ? (source.taskSystem || source) : source.english?.taskSystem;
  const errors = [];
  const warnings = [];
  if (!system || typeof system !== "object") throw new Error("缺少 letter-planet-task-system/1 协议对象。");
  if (source.exampleOnly === true || system.exampleOnly === true) errors.push("exampleOnly 学习包只能作为文档示例，禁止解析或导入。");
  if (!["helen-learning-pack/2", LETTER_PLANET_TASK_SYSTEM_SCHEMA].includes(source.schemaVersion)) errors.push("task-system 学习包必须兼容 helen-learning-pack/2。");
  const packId = normalizeLetterPlanetTaskRef(source.packId || system.packId || "");
  if (!/^[a-zA-Z0-9._:-]{6,100}$/.test(packId)) errors.push("task-system packId 缺失或格式不合理。");
  const contentPolicy = validateContentPolicy(source.contentPolicy || system.contentPolicy || {});
  if (contentPolicy.authority !== FULL_COURSE_CONTENT_POLICY.authority || contentPolicy.websiteMode !== FULL_COURSE_CONTENT_POLICY.websiteMode || contentPolicy.allowModelGeneration !== false) {
    errors.push("task-system contentPolicy 必须是 codex-course-designer / render-only / allowModelGeneration=false。");
  }
  const allowedStatuses = new Set(["draft_pending_dr_george_review", "blocked", "content_complete_for_dr_george_dispatch"]);
  const status = allowedStatuses.has(system.status) ? system.status : "";
  if (!status) errors.push("task-system status 不在批准的状态集合中。");
  if (status !== LETTER_PLANET_TASK_SYSTEM_STATUS) warnings.push("候选包不是 draft_pending_dr_george_review，导入前仍需独立审核。");

  const plan = system.curriculumPlan || {};
  const curriculumPlan = {
    planId: normalizeLetterPlanetTaskRef(plan.planId || ""),
    selectionSeed: normalizeLetterPlanetTaskText(plan.selectionSeed || "", 120),
    reasonCodes: Array.isArray(plan.reasonCodes) ? plan.reasonCodes.map(normalizeLetterPlanetTaskRef).filter(Boolean).slice(0, 12) : [],
    sourceGraphRefs: Array.isArray(plan.sourceGraphRefs) ? plan.sourceGraphRefs.map(normalizeLetterPlanetTaskRef).filter(Boolean).slice(0, 64) : [],
    targetConstructs: Array.isArray(plan.targetConstructs) ? plan.targetConstructs.map(normalizeLetterPlanetTaskRef).filter(Boolean).slice(0, 12) : [],
    difficultyBand: normalizeLetterPlanetTaskRef(plan.difficultyBand || ""),
    difficultyRationale: normalizeLetterPlanetTaskText(plan.difficultyRationale || "", 260)
  };
  if (!curriculumPlan.planId) errors.push("task-system curriculumPlan.planId 缺失。");
  if (!curriculumPlan.selectionSeed) errors.push("task-system curriculumPlan.selectionSeed 缺失。");
  if (!curriculumPlan.reasonCodes.length) errors.push("task-system curriculumPlan.reasonCodes 不能为空。");
  if (!curriculumPlan.sourceGraphRefs.length) errors.push("task-system curriculumPlan.sourceGraphRefs 不能为空。");
  const graphNodeIds = new Set(LETTER_PLANET_SOURCE_GRAPH.nodes.map((node) => node.sourceSentenceId));
  const graphStoryIds = new Set(LETTER_PLANET_SOURCE_GRAPH.coverage.storyIds);
  if (curriculumPlan.sourceGraphRefs.some((ref) => !graphNodeIds.has(ref) && !graphStoryIds.has(ref))) {
    errors.push("task-system curriculumPlan.sourceGraphRefs 必须指向89句图谱节点或已登记 Story。");
  }

  const missionSource = system.dailyMission || {};
  const dailyMission = {
    titleZh: normalizeLetterPlanetTaskText(missionSource.titleZh, 100),
    primaryAbility: safeId(missionSource.primaryAbility || missionSource.primarySkill || ""),
    secondaryAbilities: (missionSource.secondaryAbilities || missionSource.secondarySkills || []).map((item) => safeId(item)).filter(Boolean).slice(0, 8),
    rationale: normalizeLetterPlanetTaskText(missionSource.rationale || "", 260)
  };
  if (!dailyMission.titleZh || !dailyMission.primaryAbility || !dailyMission.rationale) errors.push("task-system dailyMission 必须包含 titleZh、primaryAbility 和 rationale。");

  const durationSource = system.duration || {};
  const duration = {
    lightMinutes: clampNumber(durationSource.lightMinutes, 15, 20, 17),
    standardMinutes: clampNumber(durationSource.standardMinutes, 20, 25, 23),
    maxContinuousMinutes: clampNumber(durationSource.maxContinuousMinutes, 1, 12, 12),
    stopRules: Array.isArray(durationSource.stopRules) ? durationSource.stopRules.map((item) => normalizeLetterPlanetTaskText(item, 180)).filter(Boolean).slice(0, 8) : []
  };
  if (!duration.stopRules.length) errors.push("task-system duration.stopRules 不能为空。");

  const sourceMaterialsSource = Array.isArray(system.sourceMaterials) ? system.sourceMaterials : [];
  const sourceMaterials = sourceMaterialsSource.map((material, index) => {
    const sourceMaterialId = normalizeLetterPlanetTaskRef(material?.sourceMaterialId || material?.id || "");
    const sentenceIds = Array.isArray(material?.sentenceIds) ? material.sentenceIds.map(normalizeLetterPlanetTaskRef).filter(Boolean) : [];
    if (!sourceMaterialId) errors.push(`task-system sourceMaterials[${index}] 缺少 sourceMaterialId。`);
    if (!sentenceIds.length || sentenceIds.some((id) => !graphNodeIds.has(id))) errors.push(`task-system sourceMaterials[${index}] 缺少可回溯的89句正文来源。`);
    return {
      sourceMaterialId,
      sourceType: safeId(material?.sourceType || "story_sentence"),
      storyId: safeId(material?.storyId || sentenceIds[0]?.split(":")[0] || ""),
      sentenceIds,
      text: normalizeLetterPlanetTaskText(material?.text, 800),
      translationZh: normalizeLetterPlanetTaskText(material?.translationZh, 400),
      audioRef: normalizeLetterPlanetTaskAudioRef(material?.audioRef),
      license: normalizeLetterPlanetTaskText(material?.license || "project-owned-source", 100)
    };
  }).filter((material) => material.sourceMaterialId);
  if (!sourceMaterials.length) errors.push("task-system sourceMaterials 不能为空。");
  if (new Set(sourceMaterials.map((material) => material.sourceMaterialId)).size !== sourceMaterials.length) errors.push("task-system sourceMaterials 的 sourceMaterialId 不能重复。");
  const sourceMaterialIds = new Set(sourceMaterials.map((material) => material.sourceMaterialId));

  const activitiesSource = Array.isArray(system.activities) ? system.activities : [];
  const seenActivities = new Set();
  const seenEvidenceTargetIds = new Set();
  const activities = activitiesSource.map((activity, index) => {
    if (!activity || typeof activity !== "object") {
      errors.push(`task-system activities[${index}] 必须是对象。`);
      return null;
    }
    const activityId = normalizeLetterPlanetTaskRef(activity.activityId || activity.id || "");
    const activityType = normalizeLetterPlanetTaskRef(activity.activityType || "");
    if (!activityId) errors.push(`task-system activities[${index}] 缺少 activityId。`);
    if (seenActivities.has(activityId)) errors.push(`task-system activities[${index}] activityId 重复。`);
    seenActivities.add(activityId);
    if (!LETTER_PLANET_TASK_ACTIVITY_TYPES.has(activityType)) errors.push(`task-system activities[${index}] activityType 不支持：${activityType || "空"}。`);
    const sourceIds = Array.isArray(activity.sourceMaterialIds) ? activity.sourceMaterialIds.map(normalizeLetterPlanetTaskRef).filter(Boolean) : [];
    if (!sourceIds.length || sourceIds.some((id) => !sourceMaterialIds.has(id))) errors.push(`task-system activities[${index}] 缺少可回溯 sourceMaterialIds。`);
    if (new Set(sourceIds).size !== sourceIds.length) errors.push(`task-system activities[${index}] sourceMaterialIds 不能重复。`);
    const childVisible = sanitizeAdaptiveObject(activity.childVisible || {});
    const parentOnly = sanitizeAdaptiveObject(activity.parentOnly || {});
    if (letterPlanetTaskStudentTextHasForbiddenContext(childVisible)) errors.push(`task-system activities[${index}] childVisible 含内部字段、答案或家长脚本。`);
    const difficultySource = activity.difficulty || {};
    const dimensions = Object.fromEntries(LETTER_PLANET_TASK_DIFFICULTY_DIMENSIONS.map((key) => [key, clampNumber(difficultySource.dimensions?.[key], 0, 2, 0)]));
    const difficulty = { overall: clampNumber(difficultySource.overall, 0, 5, 0), dimensions };
    const options = normalizeLetterPlanetTaskOptions(activity.options || childVisible.options || childVisible.choices || []);
    const answerKey = validateLetterPlanetTaskAnswerShape(activity, options, errors, index);
    const audioRef = normalizeLetterPlanetTaskAudioRef(activity.audioRef || parentOnly.audioRef || sourceMaterials.find((item) => sourceIds.includes(item.sourceMaterialId))?.audioRef);
    if (LETTER_PLANET_TASK_LISTENING_TYPES.has(activityType) && (!audioRef || audioRef.mode === "none")) errors.push(`task-system activities[${index}] 听力活动缺少 audioRef。`);
    const candidateAnswerText = [answerKey.acceptedPhrases, parentOnly.oralRubric?.acceptedPhrases || []].flat().filter(Boolean);
    const v2AnswerTexts = [candidateAnswerText, options.map((option) => option.text), options.map((option) => option.value)].flat().filter(Boolean);
    if (activity.reminderSystemV3 || parentOnly.reminderSystemV3) {
      errors.push(`task-system activities[${index}] reminderSystemV3 目前仅允许设计时审计，尚未接入学生运行时；候选包必须保持零写入。`);
    }
    const rawReminderSystemV2 = activity.reminderSystemV2 || parentOnly.reminderSystemV2;
    let reminderSystemV2 = null;
    let reminderSystem = null;
    let supportLadder = null;
    if (rawReminderSystemV2) {
      if (activity.reminderSystem || parentOnly.reminderSystem || activity.supportLadder || parentOnly.supportLadder) {
        errors.push(`task-system activities[${index}] v2 提醒不得与旧 reminderSystem/supportLadder 同时存在。`);
      }
      try {
        reminderSystemV2 = validateLetterPlanetReminderSystemV2(rawReminderSystemV2, {
          answerTexts: v2AnswerTexts,
          allowedEnglishTokens: new Set(LETTER_PLANET_SOURCE_GRAPH.nodes.flatMap((node) => node.tokens || [])),
          activityConstructId: activity.constructId || activity.construct?.id || "",
          activityEvidenceTargetIds: activity.evidenceTargetIds
        });
      } catch (error) {
        errors.push(`task-system activities[${index}] v2 提醒校验失败：${error.message}`);
      }
    } else {
      const rawReminderSystem = activity.reminderSystem || parentOnly.reminderSystem || activity.supportLadder || parentOnly.supportLadder;
      reminderSystem = validateLetterPlanetReminderSystem(rawReminderSystem, errors, index);
      supportLadder = reminderSystemToSupportLadder(reminderSystem);
    }
    const evidenceTargetIds = Array.isArray(activity.evidenceTargetIds) ? activity.evidenceTargetIds.map(normalizeLetterPlanetTaskRef).filter(Boolean).slice(0, 24) : [];
    if (!evidenceTargetIds.length) errors.push(`task-system activities[${index}] evidenceTargetIds 不能为空。`);
    evidenceTargetIds.forEach((evidenceId) => {
      if (seenEvidenceTargetIds.has(evidenceId)) errors.push(`task-system activities[${index}] evidenceTargetIds 不得跨活动重复：${evidenceId}。`);
      seenEvidenceTargetIds.add(evidenceId);
    });
    const construct = {
      id: normalizeLetterPlanetTaskRef(activity.constructId || activity.construct?.id || ""),
      descriptorZh: normalizeLetterPlanetTaskText(activity.constructDescriptorZh || activity.construct?.descriptorZh || "", 220),
      observableBehaviorZh: normalizeLetterPlanetTaskText(activity.observableBehaviorZh || activity.construct?.observableBehaviorZh || "", 220),
      independenceRationaleZh: normalizeLetterPlanetTaskText(activity.independenceRationaleZh || activity.construct?.independenceRationaleZh || "", 220)
    };
    if (!construct.id || !construct.descriptorZh || !construct.observableBehaviorZh || !construct.independenceRationaleZh) errors.push(`task-system activities[${index}] 构念证据字段不完整。`);
    const visibleText = collectLetterPlanetTaskText(childVisible).join("\n");
    if (candidateAnswerText.some((answer) => answer && normalizeSentenceAnswer(visibleText).includes(normalizeSentenceAnswer(answer)))) errors.push(`task-system activities[${index}] childVisible 泄露口语答案。`);
    if (audioRef?.mode === "pack_asset" && audioRef.verified && !audioRef.url) errors.push(`task-system activities[${index}] 已验收 pack_asset 必须有可访问 url。`);
    if (LETTER_PLANET_TASK_LISTENING_TYPES.has(activityType) && (!audioRef?.provider || !audioRef?.text || !audioRef?.language)) errors.push(`task-system activities[${index}] 音频引用必须包含 provider、text 和 language。`);
    const standardOnly = activity.standardOnly === true || activity.lightMode === "skip";
    return {
      activityId,
      id: activityId,
      activityType,
      construct,
      sourceMaterialIds: sourceIds,
      titleZh: normalizeLetterPlanetTaskText(childVisible.titleZh || activity.titleZh || `活动 ${index + 1}`, 100),
      childVisible,
      parentOnly,
      difficulty,
      audioRef,
      reminderSystemV2,
      reminderSystem,
      supportLadder,
      evidenceTargetIds,
      stopRule: normalizeLetterPlanetTaskText(activity.stopRule || "完成一次记录后进入下一活动；孩子可以主动结束。", 220),
      options,
      answerKey,
      oralRubric: sanitizeAdaptiveObject(activity.oralRubric || parentOnly.oralRubric || {}),
      feedbackMapping: sanitizeAdaptiveObject(activity.feedbackMapping || {}),
      recording: validateRecordingConfig(activity.recording || parentOnly.recording),
      standardOnly,
      lightMode: standardOnly ? "skip" : "include",
      plannedMinutesByMode: {
        light: clampNumber(activity.plannedMinutesByMode?.light, 1, 20, 5),
        standard: clampNumber(activity.plannedMinutesByMode?.standard, 1, 25, 6)
      },
      readAloud: validateReadAloudConfig(activity.readAloud)
    };
  }).filter(Boolean);
  const visibleActivities = activities.filter((activity) => activity.activityType !== "exit_reflection");
  if (visibleActivities.length < 2 || visibleActivities.length > 5) errors.push(`task-system 学生可见活动必须为2–5个，实际为${visibleActivities.length}个。`);
  if (activities.some((activity) => activity.activityType === "exit_reflection" && (activity.options.length || activity.answerKey.correctOptionId))) errors.push("exit_reflection 只能作为反馈元数据，不能拥有语言题答案。");
  if (activities.some((activity) => activity.difficulty.overall > 5)) errors.push("task-system 单活动难度总负荷不得超过5。");
  if (activities.some((activity) => Object.values(activity.difficulty.dimensions).reduce((sum, value) => sum + value, 0) > 5)) errors.push("task-system 难度维度总负荷不得超过5。");

  const feedbackPolicy = {
    attemptAppendOnly: system.feedbackPolicy?.attemptAppendOnly === true,
    incompleteExport: system.feedbackPolicy?.incompleteExport === true,
    independenceSeparate: system.feedbackPolicy?.independenceSeparate === true,
    conflictRule: normalizeLetterPlanetTaskText(system.feedbackPolicy?.conflictRule || "", 260)
  };
  if (!feedbackPolicy.attemptAppendOnly || !feedbackPolicy.incompleteExport || !feedbackPolicy.independenceSeparate) errors.push("task-system feedbackPolicy 必须保持追加尝试、未完成导出和独立度分轨。");
  const normalized = {
    ...source,
    schemaVersion: source.schemaVersion || "helen-learning-pack/2",
    packId,
    contentVersion: Number.isFinite(Number(source.contentVersion || system.contentVersion)) ? Number(source.contentVersion || system.contentVersion) : 1,
    contentPolicy,
    taskSystem: {
      schemaVersion: LETTER_PLANET_TASK_SYSTEM_SCHEMA,
      status,
      curriculumPlan,
      dailyMission,
      duration,
      sourceMaterials,
      activities,
      feedbackPolicy,
      integrity: {
        sourceGraphVersion: LETTER_PLANET_SOURCE_GRAPH.graphVersion,
        sourceNodeCount: LETTER_PLANET_SOURCE_GRAPH.nodes.length,
        activityCount: visibleActivities.length,
        uniqueAnswer: errors.some((error) => /重复选项|正确选项/.test(error)) ? "fail" : "pass",
        answerLeakScan: errors.some((error) => /泄露|内部字段/.test(error)) ? "fail" : "pass",
        audioAssetScan: activities.some((activity) => activity.audioRef?.mode === "pack_asset" && !activity.audioRef.verified) ? "unverified" : "pass",
        reminderProtocol: activities.length && activities.every((activity) => activity.reminderSystemV2?.schemaVersion === LETTER_PLANET_REMINDER_V2_SCHEMA)
          ? LETTER_PLANET_REMINDER_V2_SCHEMA
          : "legacy_v1_requires_rebuild",
        unknownActivityType: "reject_before_write",
        exampleImport: "must_reject_exampleOnly",
        warnings
      }
    }
  };
  if (source.schemaVersion === LETTER_PLANET_TASK_SYSTEM_SCHEMA) normalized.english = { ...(source.english || {}), taskSystem: normalized.taskSystem };
  else normalized.english = { ...(source.english || {}), taskSystem: normalized.taskSystem };
  if (errors.length) {
    const error = new Error(errors.join(" "));
    error.details = { errors, warnings, protocol: LETTER_PLANET_TASK_SYSTEM_SCHEMA };
    throw error;
  }
  normalized._warnings = warnings;
  return normalized;
}

function adaptiveStudentTextHasForbiddenContext(value) {
  if (typeof value === "string") return /孩子|小朋友|宝贝|请家长|家长帮助|正确答案|参考答案/u.test(value);
  if (Array.isArray(value)) return value.some(adaptiveStudentTextHasForbiddenContext);
  if (value && typeof value === "object") return Object.values(value).some(adaptiveStudentTextHasForbiddenContext);
  return false;
}

function getLetterDiagnosticSpec(routeDay) {
  const key = String(routeDay || "").trim().toUpperCase();
  return /^D(?:0[1-9]|1[0-4])$/.test(key) ? LETTER_DIAGNOSTIC_SPECS[key] || null : null;
}

function buildLetterDiagnosticActivities(routeDay) {
  const spec = getLetterDiagnosticSpec(routeDay);
  if (!spec) return null;
  const day = String(routeDay).toLowerCase();
  const evidenceTargetIds = [`diagnostic_${day}`];
  const baseInteraction = (playCount, hideEnglish, delivery = "daily_english_listening") => ({
    delivery,
    externalTool: delivery === "daily_english_listening" ? "每日英语听力" : "",
    libraryId: "hello-school-story3-complete-32",
    materialId: spec.sourceSentenceId,
    materialIds: [spec.sourceSentenceId],
    lessonIndex: spec.lessonIndex,
    sourceSentenceId: spec.sourceSentenceId,
    targetSentence: spec.sentence,
    playCount,
    hideEnglish,
    hideChinese: false
  });
  const options = (values) => values.map((value, index) => ({
    id: `option_${index + 1}`,
    label: value,
    value
  }));
  const supportBoundaryZh = "可重读目标句或给出中文提示；提示后完成记录为有提示完成。";
  const hintPolicy = { levels: ["先听完整句。", "再只听本题要求的信息。"] };
  const recording = (category, promptZh) => ({
    mode: "required_response",
    maxSeconds: 90,
    promptZh,
    startCueZh: "准备好后点开始录音",
    stopAction: "done_button",
    allowMultipleTakes: true,
    includeInFeedback: true,
    category
  });
  return [
    {
      activityId: `${day}_01`, activityType: "select", questionRole: LETTER_DIAGNOSTIC_ROLES[0], titleZh: LETTER_DIAGNOSTIC_TITLES[0],
      plannedMinutesByMode: { recovery: 2, light: 3, standard: 3 },
      childVisible: { instructionZh: "播放后，从三条完整英文句中选出你听到的原句。", options: options(spec.q1) },
      interaction: baseInteraction(2, true), expectedAnswer: { value: spec.sentence }, acceptedAnswers: [spec.sentence],
      hintPolicy, evidenceTargetIds, supportBoundaryZh, parentOnly: { supportBoundaryZh }
    },
    {
      activityId: `${day}_02`, activityType: "select", questionRole: LETTER_DIAGNOSTIC_ROLES[1], titleZh: LETTER_DIAGNOSTIC_TITLES[1],
      plannedMinutesByMode: { recovery: 2, light: 3, standard: 3 },
      childVisible: { instructionZh: "听完后，选出这句话在当前场景中的作用。", options: options(spec.q2) },
      interaction: baseInteraction(1, true), expectedAnswer: { value: spec.q2[0] }, acceptedAnswers: [spec.q2[0]],
      hintPolicy, evidenceTargetIds, supportBoundaryZh, parentOnly: { supportBoundaryZh }
    },
    {
      activityId: `${day}_03`, activityType: "select", questionRole: LETTER_DIAGNOSTIC_ROLES[2], titleZh: LETTER_DIAGNOSTIC_TITLES[2],
      plannedMinutesByMode: { recovery: 2, light: 3, standard: 3 },
      childVisible: { instructionZh: "先听两遍；英文暂时隐藏，再从三个同场景词中选出听到的词。", options: options(spec.q3) },
      interaction: baseInteraction(2, true), expectedAnswer: { value: spec.q3[0] }, acceptedAnswers: [spec.q3[0]],
      hintPolicy, evidenceTargetIds, supportBoundaryZh, parentOnly: { supportBoundaryZh }
    },
    {
      activityId: `${day}_04`, activityType: "select", questionRole: LETTER_DIAGNOSTIC_ROLES[3], titleZh: LETTER_DIAGNOSTIC_TITLES[3],
      plannedMinutesByMode: { recovery: 2, light: 3, standard: 3 },
      childVisible: { instructionZh: `这次只听：${spec.q4.category}。播放后，从三个同类选项中选出句中真实出现的部分。`, categoryZh: spec.q4.category, options: options(spec.q4.options) },
      interaction: baseInteraction(1, true), expectedAnswer: { value: spec.q4.options[0], category: spec.q4.category }, acceptedAnswers: [spec.q4.options[0]],
      hintPolicy, evidenceTargetIds, supportBoundaryZh, parentOnly: { supportBoundaryZh }
    },
    {
      activityId: `${day}_05`, activityType: "dialogue", questionRole: LETTER_DIAGNOSTIC_ROLES[4], titleZh: LETTER_DIAGNOSTIC_TITLES[4],
      plannedMinutesByMode: { recovery: 3, light: 4, standard: 4 },
      childVisible: {
        instructionZh: "换一个新场景，用本课学过的句子说一句；不增加新词。",
        sceneZh: spec.q5.scene,
        firstSpeakerZh: "你自己",
        childResponseZh: "你的回应：说出符合场景的一句已学表达。",
        answerBoundaryZh: "判定范围：符合场景的已学表达；不增加未学词。"
      },
      interaction: baseInteraction(0, false, "website"), expectedAnswer: { value: spec.q5.answer }, acceptedAnswers: [spec.q5.answer, ...(spec.q5.accepted || [])],
      recording: recording("english_retrieval", "请录下示例回应或允许的已学等值表达。"), hintPolicy, evidenceTargetIds, supportBoundaryZh, parentOnly: { supportBoundaryZh }
    },
    {
      activityId: `${day}_06`, activityType: "dialogue", questionRole: LETTER_DIAGNOSTIC_ROLES[5], titleZh: LETTER_DIAGNOSTIC_TITLES[5],
      plannedMinutesByMode: { recovery: 3, light: 4, standard: 4 },
      childVisible: {
        instructionZh: "完成这一轮回应：先听对方说，再用另一句已学话回应；不增加新词。",
        firstSpeakerZh: spec.q6.first,
        childResponseZh: "你的回应：用另一句已学表达完成回应。",
        answerBoundaryZh: "判定范围：符合对话语境的已学回应；不增加未学词。"
      },
      interaction: baseInteraction(0, false, "website"), expectedAnswer: { value: spec.q6.answer }, acceptedAnswers: [spec.q6.answer, ...(spec.q6.accepted || [])],
      recording: recording("dialogue", "请录下示例回应或允许的已学等值表达。"), hintPolicy, evidenceTargetIds, supportBoundaryZh, parentOnly: { supportBoundaryZh }
    }
  ];
}

function validateAdaptiveEnglishLesson(source, english, sharedPlan, loadMode, errors, warnings) {
  const architecture = ADAPTIVE_ENGLISH_ARCHITECTURE;
  const lessonId = safeId(source.lessonId || english.lessonId || "");
  if (!lessonId) errors.push("english.lessonId 是可变日课必填项。");
  const diagnosticSource = source.diagnostic || english.diagnostic || {};
  const routeDay = sanitizeAdaptiveText(diagnosticSource.routeDay || "", 16).toUpperCase();
  // Diagnostic packs are authored data, not a hidden one-sentence template.
  // Use the pack's reviewed activities whenever they are present; keep the
  // legacy generator only as a compatibility fallback for an older pack that
  // genuinely has no activity list.
  const authoredActivities = Array.isArray(source.activities)
    ? source.activities
    : Array.isArray(english.activities)
      ? english.activities
      : [];
  // Published D01–D14 diagnostics must be authored from the historical
  // blueprint. Do not silently recreate the retired one-sentence template.
  const publishedDiagnosticDay = Boolean(getLetterDiagnosticSpec(routeDay));
  if (publishedDiagnosticDay && !authoredActivities.length) {
    errors.push("english.activities 必须提供跨历史源句的已审核诊断题；禁止回退到单句模板。");
  }
  const diagnosticActivities = authoredActivities.length || publishedDiagnosticDay ? null : buildLetterDiagnosticActivities(routeDay);
  const activitiesSource = authoredActivities.length ? authoredActivities : (diagnosticActivities || []);
  if (!activitiesSource.length) errors.push("english.activities 至少需要一项。");
  const seen = new Set();
  const activities = activitiesSource.map((activity, index) => {
    if (!activity || typeof activity !== "object") {
      errors.push(`english.activities[${index}] 必须是对象。`);
      return null;
    }
    const activityId = safeId(activity.activityId || activity.id || `activity_${index + 1}`);
    if (!activityId) errors.push(`english.activities[${index}].activityId 缺失。`);
    if (seen.has(activityId)) errors.push(`english.activities[${index}].activityId 重复：${activityId}。`);
    seen.add(activityId);
    const activityType = safeId(activity.activityType || "");
    if (!ADAPTIVE_ENGLISH_ACTIVITY_TYPES.has(activityType)) {
      errors.push(`english.activities[${index}].activityType 不支持：${activityType || "空"}。`);
    }
    const childVisible = sanitizeAdaptiveObject(activity.childVisible || {});
    const parentOnly = sanitizeAdaptiveObject(activity.parentOnly || {});
    if (adaptiveStudentTextHasForbiddenContext(childVisible)) {
      errors.push(`english.activities[${index}].childVisible 含有不应出现在学生题面的家长/儿童称呼或答案提示。`);
    }
    const planned = activity.plannedMinutesByMode || {};
    const normalized = {
      activityId,
      id: activityId,
      activityType,
      type: activityType,
      questionRole: safeId(activity.questionRole || ""),
      titleZh: sanitizeAdaptiveText(activity.titleZh || activity.title || `活动 ${index + 1}`, 80),
      plannedMinutesByMode: {
        recovery: clampNumber(planned.recovery, 0, 30, 2),
        light: clampNumber(planned.light, 0, 30, 3),
        standard: clampNumber(planned.standard, 0, 45, 5)
      },
      minutesByMode: {
        recovery: clampNumber(planned.recovery, 0, 30, 2),
        light: clampNumber(planned.light, 0, 30, 3),
        standard: clampNumber(planned.standard, 0, 45, 5)
      },
      standardOnly: activity.standardOnly === true || activity.lightMode === "skip",
      childVisible,
      parentOnly,
      interaction: sanitizeAdaptiveObject(activity.interaction || {}),
      expectedAnswer: sanitizeAdaptiveObject(activity.expectedAnswer || {}),
      acceptedAnswers: Array.isArray(activity.acceptedAnswers) ? activity.acceptedAnswers.map((item) => sanitizeAdaptiveObject(item)).slice(0, 20) : [],
      hintPolicy: sanitizeAdaptiveObject(activity.hintPolicy || {}),
      readAloud: validateReadAloudConfig(activity.readAloud),
      recording: validateRecordingConfig(activity.recording),
      evidenceTargetIds: Array.isArray(activity.evidenceTargetIds) ? activity.evidenceTargetIds.map((item) => safeId(item)).filter(Boolean).slice(0, 24) : [],
      supportBoundaryZh: sanitizeAdaptiveText(activity.supportBoundaryZh || activity.parentOnly?.supportBoundaryZh || "", 220),
      feedbackMapping: sanitizeAdaptiveObject(activity.feedbackMapping || {})
    };
    ["sceneZh", "firstSpeakerZh", "childResponseZh", "answerBoundaryZh", "categoryZh"].forEach((field) => {
      if (activity.childVisible?.[field]) normalized[field] = sanitizeAdaptiveText(activity.childVisible[field], 260);
    });
    if (!normalized.titleZh) errors.push(`english.activities[${index}].titleZh 不能为空。`);
    return normalized;
  }).filter(Boolean).slice(0, 20);
  const dailyMissionSource = source.dailyMission || english.dailyMission || {};
  const dailyMission = {
    titleZh: sanitizeAdaptiveText(dailyMissionSource.titleZh || "字母星球学习任务", 100),
    primarySkill: safeId(dailyMissionSource.primarySkill || "listening"),
    secondarySkills: Array.isArray(dailyMissionSource.secondarySkills) ? dailyMissionSource.secondarySkills.map((item) => safeId(item)).filter(Boolean).slice(0, 8) : []
  };
  const diagnosticList = (value) => (Array.isArray(value) ? value : [])
    .map((item) => sanitizeAdaptiveText(item, 120)).filter(Boolean).slice(0, 16);
  const diagnostic = {
    routeDay,
    baselineOrRetest: ["baseline", "retest"].includes(diagnosticSource.baselineOrRetest) ? diagnosticSource.baselineOrRetest : "",
    strengths: diagnosticList(diagnosticSource.strengths),
    reviewQueue: diagnosticList(diagnosticSource.reviewQueue),
    nextRecommendation: sanitizeAdaptiveText(diagnosticSource.nextRecommendation || "", 260),
    lifecycle: OXFORD_LEGACY_DIAGNOSTIC_ROUTE_RE.test(routeDay) ? OXFORD_LEGACY_DIAGNOSTIC_STATUS : "active",
    reviewStatus: OXFORD_LEGACY_DIAGNOSTIC_ROUTE_RE.test(routeDay) ? "待复审" : "",
    profileEligible: !OXFORD_LEGACY_DIAGNOSTIC_ROUTE_RE.test(routeDay),
    nextLessonEligible: !OXFORD_LEGACY_DIAGNOSTIC_ROUTE_RE.test(routeDay),
    exclusionReason: OXFORD_LEGACY_DIAGNOSTIC_ROUTE_RE.test(routeDay) ? OXFORD_LEGACY_DIAGNOSTIC_REASON : ""
  };
  const duration = source.durationByMode || english.durationByMode || {};
  const normalized = {
    courseArchitectureVersion: architecture,
    lessonId,
    contentVersion: Number.isFinite(Number(source.contentVersion || english.contentVersion)) ? Number(source.contentVersion || english.contentVersion) : 1,
    dailyMission,
    diagnostic,
    sourceLearningReference: sanitizeAdaptiveObject(source.sourceLearningReference || english.sourceLearningReference || {}),
    sourceMaterialIds: Array.isArray(source.sourceMaterialIds || english.sourceMaterialIds) ? (source.sourceMaterialIds || english.sourceMaterialIds).map((item) => safeId(item)).filter(Boolean).slice(0, 32) : [],
    evidenceTargetIds: Array.isArray(source.evidenceTargetIds || english.evidenceTargetIds) ? (source.evidenceTargetIds || english.evidenceTargetIds).map((item) => safeId(item)).filter(Boolean).slice(0, 32) : [],
    durationByMode: {
      lightMinutes: clampNumber(duration.lightMinutes, 0, 120, 12),
      standardMinutes: clampNumber(duration.standardMinutes, 0, 180, 22)
    },
    defaultMode: ["recovery", "light", "standard"].includes(source.defaultMode) ? source.defaultMode : (loadMode === "standard" ? "standard" : "light"),
    allowedModes: ["recovery", "light", "standard"],
    previousSentence: "",
    anchorSentence: sanitizeAdaptiveText(source.anchorSentence || english.anchorSentence || "", 240),
    translationZh: sanitizeAdaptiveText(source.translationZh || english.translationZh || "", 180),
    appLocator: validateAppLocator(source.appLocator || {}),
    activities
  };
  if (!normalized.dailyMission.titleZh) errors.push("english.dailyMission.titleZh 不能为空。");
  if (loadMode === "recovery") normalized.defaultMode = "recovery";
  return normalized;
}

function validateContentPolicy(policy) {
  return {
    authority: safePlainText(policy.authority || "", 80),
    websiteMode: safePlainText(policy.websiteMode || "", 40),
    allowModelGeneration: policy.allowModelGeneration === false ? false : Boolean(policy.allowModelGeneration)
  };
}

function validateAppLocator(locator) {
  return {
    appName: safePlainText(locator.appName || "每日英语听力", 60),
    folder: safePlainText(locator.folder || "", 80),
    article: safePlainText(locator.article || "", 100),
    targetSentence: safePlainText(locator.targetSentence || "", 240),
    settingsZh: safePlainText(locator.settingsZh || "隐藏原文和译文，按步骤播放", 160)
  };
}

function validateEnglishLessonStep(step, index, errors) {
  if (!step || typeof step !== "object") return null;
  const id = safeId(step.id || `step_${index + 1}`);
  const normalized = {
    id,
    number: Number.isFinite(Number(step.number)) ? Number(step.number) : index + 1,
    titleZh: safePlainText(step.titleZh || step.title || `第 ${index + 1} 步`, 80),
    tool: safePlainText(step.tool || "website", 80),
    minutesByMode: {
      recovery: clampNumber(step.minutesByMode?.recovery, 0, 20, 2),
      light: clampNumber(step.minutesByMode?.light, 0, 20, 3),
      standard: clampNumber(step.minutesByMode?.standard, 0, 25, 5)
    },
    parentSaysZh: safePlainText(step.parentSaysZh || "", 240),
    actionsZh: Array.isArray(step.actionsZh) ? step.actionsZh.map((item) => safePlainText(item, 140)).filter(Boolean).slice(0, 8) : [],
    successCriteriaZh: safePlainText(step.successCriteriaZh || "", 220),
    expectedAnswer: safePlainText(step.expectedAnswer || "", 300)
  };
  normalized.readAloud = validateReadAloudConfig(step.readAloud);
  normalized.recording = validateRecordingConfig(step.recording);
  if (Array.isArray(step.blocks)) normalized.blocks = step.blocks.map((item) => safePlainText(item, 80)).filter(Boolean).slice(0, 16);
  if (Array.isArray(step.targetSentences)) normalized.targetSentences = step.targetSentences.map((item) => safePlainText(item, 240)).filter(Boolean).slice(0, 8);
  if (Array.isArray(step.acceptedAnswers)) normalized.acceptedAnswers = step.acceptedAnswers.map((item) => safePlainText(item, 240)).filter(Boolean).slice(0, 12);
  if (step.focus) normalized.focus = safePlainText(step.focus, 60);
  if (Array.isArray(step.items)) normalized.items = step.items.map((item) => sanitizeLessonItem(item)).filter(Boolean).slice(0, 20);
  if (Array.isArray(step.dialogue)) normalized.dialogue = step.dialogue.map((item) => sanitizeDialogueLine(item)).filter(Boolean).slice(0, 12);
  if (Array.isArray(step.exitChecks)) normalized.exitChecks = step.exitChecks.map((item) => safePlainText(item, 120)).filter(Boolean).slice(0, 8);
  if (!normalized.titleZh) errors.push(`英语课程第 ${index + 1} 步标题为空。`);
  return normalized;
}

function validateArtLesson(art, errors, warnings) {
  if (!art) return null;
  const source = art.lesson && typeof art.lesson === "object" ? art.lesson : art;
  const steps = Array.isArray(source.steps) ? source.steps : [];
  if (!steps.length) warnings.push("美术课程没有 steps，将不能启动完整美术课。");
  const reflectionSource = source.reflection;
  const reflectionPrompts = Array.isArray(reflectionSource)
    ? reflectionSource
    : Array.isArray(reflectionSource?.promptsZh)
      ? reflectionSource.promptsZh
      : [];
  return {
    courseId: safeId(source.courseId || art.courseId || "marker-drawing-foundations"),
    lessonId: safeId(source.lessonId || art.lessonId || `art_${Date.now().toString(36)}`),
    title: safePlainText(source.titleZh || source.title || "今日马克笔画", 100),
    plannedMinutes: clampNumber(source.plannedMinutes, 0, 90, 20),
    difficulty: safePlainText(source.difficulty || "", 40),
    techniqueFocus: Array.isArray(source.techniqueFocus) ? source.techniqueFocus.map((item) => safePlainText(item, 40)).filter(Boolean).slice(0, 8) : [],
    creativeChoice: safePlainText(source.creativeChoice || "", 120),
    coverAssetId: safeOptionalId(source.coverAssetId || ""),
    finalExampleAssetId: safeOptionalId(source.finalExampleAssetId || ""),
    assetBasePath: sanitizeAssetBasePath(source.assetBasePath || art.assetBasePath || "assets/art/color-planet-lesson-01"),
    skillFocus: Array.isArray(source.skillFocus) ? source.skillFocus.map((item) => safePlainText(item, 30)).filter(Boolean).slice(0, 8) : [],
    toolProfile: sanitizeArtToolProfile(source.toolProfile || art.toolProfile),
    palette: sanitizeArtPalette(source.palette || art.palette),
    materials: Array.isArray(source.materials) ? source.materials.map((item) => ({
      name: safePlainText(item?.nameZh || item?.name || item, 80),
      nameZh: safePlainText(item?.nameZh || item?.name || item, 80),
      required: item?.required !== false,
      safetyNoteZh: safePlainText(item?.safetyNoteZh || "", 120)
    })).filter((item) => item.name).slice(0, 20) : [],
    safetyNotesZh: Array.isArray(source.safetyNotesZh) ? source.safetyNotesZh.map((item) => safePlainText(item, 160)).filter(Boolean).slice(0, 8) : [],
    warmup: source.warmup ? {
      id: safeId(source.warmup.id || "warmup"),
      title: safePlainText(source.warmup.titleZh || source.warmup.title || "热身", 80),
      instructionZh: safePlainText(source.warmup.instructionZh || "", 240),
      plannedMinutes: clampNumber(source.warmup.plannedMinutes, 0, 20, 3),
      successCriteriaZh: safePlainText(source.warmup.successCriteriaZh || "", 180),
      hintLevels: Array.isArray(source.warmup.hintLevels) ? source.warmup.hintLevels.map((item) => typeof item === "string" ? safePlainText(item, 160) : safePlainText(item?.textZh || "", 160)).filter(Boolean).slice(0, 3) : [],
      readAloud: validateReadAloudConfig(source.warmup.readAloud),
      recording: validateRecordingConfig(source.warmup.recording)
    } : null,
    steps: steps.map((step, index) => validateArtStep(step, index, errors)).filter(Boolean).slice(0, 16),
    reflection: reflectionPrompts.map((item) => safePlainText(item, 120)).filter(Boolean).slice(0, 8),
    nameArtwork: reflectionSource?.nameArtwork === true,
    completionCriteriaZh: safePlainText(source.completionCriteriaZh || source.completionCriteria || "", 220),
    assetManifest: (source.assetManifest || art.assetManifest) ? {
      packId: safePlainText((source.assetManifest || art.assetManifest).packId || "", 80),
      assets: Array.isArray((source.assetManifest || art.assetManifest).assets) ? (source.assetManifest || art.assetManifest).assets.map((item) => ({
        id: safeId(item?.id || ""),
        fileName: safePlainText(item?.fileName || "", 120),
        mime: safePlainText(item?.mime || "", 40),
        altZh: safePlainText(item?.altZh || item?.alt || "", 120)
      })).filter((item) => item.id && /^(image\/(png|jpeg|webp)|audio\/(mpeg|mp4|ogg|wav)|video\/(mp4|webm))$/.test(item.mime)).slice(0, 80) : []
    } : null
  };
}

function sanitizeArtToolProfile(profile) {
  if (!profile) return null;
  if (typeof profile === "string") {
    const displayNameZh = safePlainText(profile, 100).replace(/(\d+)\s*色/g, "$1色");
    return displayNameZh ? { displayNameZh, brandZh: "", colorCount: null, inkSystemZh: "", tipTypeZh: "", mediumZh: "" } : null;
  }
  if (typeof profile !== "object") return null;
  const colorCountValue = Number(profile.colorCount ?? profile.colourCount ?? profile.setSize);
  const colorCount = Number.isFinite(colorCountValue) ? clampNumber(colorCountValue, 1, 500, 120) : null;
  const normalized = {
    displayNameZh: safePlainText(profile.fullDisplayNameZh || profile.displayNameZh || profile.nameZh || "", 100).replace(/(\d+)\s*色/g, "$1色"),
    brandZh: safePlainText(profile.brandZh || profile.brand || "", 30),
    colorCount,
    seriesZh: safePlainText(profile.seriesZh || "", 60),
    inkSystemZh: safePlainText(profile.inkSystemZh || profile.inkDeliveryZh || profile.inkTypeZh || "", 30),
    tipTypeZh: safePlainText(profile.tipTypeZh || profile.tipZh || "", 30),
    mediumZh: safePlainText(profile.mediumZh || profile.markerTypeZh || profile.toolTypeZh || "", 40),
    colorAuthorityZh: safePlainText(profile.colorAuthorityZh || "", 100)
  };
  return Object.values(normalized).some((value) => value !== "" && value !== null) ? normalized : null;
}

function sanitizeArtPalette(palette) {
  const source = Array.isArray(palette)
    ? palette
    : Array.isArray(palette?.roles)
      ? palette.roles
      : Array.isArray(palette?.colors)
        ? palette.colors
        : [];
  return source.map((item, index) => sanitizeArtPaletteItem(item, index)).filter(Boolean).slice(0, 40);
}

function sanitizeArtPaletteItem(item, index) {
  if (!item || typeof item !== "object") return null;
  const normalized = {
    id: safeId(item.id || item.paletteId || `color_${index + 1}`),
    colorCode: safePlainText(item.colorCode || item.code || item.markerCode || item.colorNumber || "", 24),
    colorNameZh: safePlainText(item.colorNameZh || item.markerNameZh || item.nameZh || item.name || "", 40),
    targetHueZh: safePlainText(item.targetHueZh || item.targetColorNameZh || item.hueZh || "", 60),
    roleZh: safePlainText(item.roleZh || item.responsibilityZh || item.functionZh || "", 80),
    locationZh: safePlainText(item.locationZh || item.usageZh || item.positionZh || "", 100),
    finishZh: safePlainText(item.finishZh || item.finish || "", 30),
    verified: item.verified === true || item.colorCodeVerified === true || item.verificationRequired === false
  };
  return Object.values(normalized).some((value) => value !== "" && value !== false) ? normalized : null;
}

function sanitizeStudentFacingArtText(value, maxLength) {
  return safePlainText(cleanStudentInstructionText(value), maxLength)
    .replace(/儿童(?=安全|可用|水性)/g, "")
    .slice(0, maxLength);
}

function sanitizeArtTextList(value, maxItems = 8, maxLength = 100) {
  const source = Array.isArray(value) ? value : value ? [value] : [];
  return source.map((item) => sanitizeStudentFacingArtText(item, maxLength)).filter(Boolean).slice(0, maxItems);
}

function sanitizeArtMaterialsAndColorCodes(value, fallbackMaterials = []) {
  const source = value && typeof value === "object" && !Array.isArray(value) ? value : {};
  const directMaterials = Object.keys(source).length ? source.materialsZh : value;
  return {
    materialsZh: sanitizeArtTextList(directMaterials || fallbackMaterials, 12, 100),
    colorRoles: sanitizeArtPalette(source.colorRoles || []),
    noteZh: sanitizeStudentFacingArtText(source.noteZh || "", 220)
  };
}

function sanitizeArtProblemCorrections(value, fallback = "") {
  const source = Array.isArray(value) ? value : value ? [value] : fallback ? [fallback] : [];
  return source.map((item) => {
    if (typeof item === "string") {
      return { textZh: sanitizeStudentFacingArtText(item, 220), problemZh: "", correctionZh: "" };
    }
    if (!item || typeof item !== "object") return null;
    return {
      textZh: sanitizeStudentFacingArtText(item.textZh || "", 220),
      problemZh: sanitizeStudentFacingArtText(item.problemZh || item.problem || "", 140),
      correctionZh: sanitizeStudentFacingArtText(item.correctionZh || item.correction || "", 180)
    };
  }).filter((item) => item && (item.textZh || item.problemZh || item.correctionZh)).slice(0, 6);
}

function sanitizeArtStudentVisible(studentVisible, step) {
  const source = studentVisible && typeof studentVisible === "object" ? studentVisible : {};
  const taskZh = sanitizeStudentFacingArtText(source.taskZh || step.childActionZh || step.instructionZh || "", 360);
  const materialsAndColorCodes = sanitizeArtMaterialsAndColorCodes(source.materialsAndColorCodes, source.materialsZh);
  const teacherAudioZh = sanitizeStudentFacingArtText(
    source.teacherAudioZh || step.readAloud?.spokenTextZh || step.narration?.textZh || step.instructionZh || taskZh,
    500
  );
  return {
    taskZh,
    materialsZh: materialsAndColorCodes.materialsZh,
    materialsAndColorCodes,
    operationStepsZh: sanitizeArtTextList(source.operationStepsZh || step.instructionZh || taskZh, 10, 180),
    completionStandardZh: sanitizeArtTextList(source.completionStandardZh || step.successCriteriaZh || "", 8, 180),
    selfCheckZh: sanitizeArtTextList(source.selfCheckZh || step.completionCheckZh || "", 8, 180),
    commonProblemsAndCorrectionsZh: sanitizeArtProblemCorrections(source.commonProblemsAndCorrectionsZh, step.commonMistakeZh || ""),
    teacherAudioZh
  };
}

function sanitizeArtPaletteRoles(paletteRoles) {
  if (!Array.isArray(paletteRoles)) return [];
  return paletteRoles.map((item, index) => {
    if (typeof item === "string") {
      const text = safePlainText(item, 80);
      return text ? { paletteId: /^[a-z0-9_-]+$/i.test(text) ? safeOptionalId(text) : "", colorCode: "", colorNameZh: "", targetHueZh: "", roleZh: text, locationZh: "", order: index + 1 } : null;
    }
    if (!item || typeof item !== "object") return null;
    return {
      paletteId: safeOptionalId(item.paletteId || item.colorId || item.id || ""),
      colorCode: safePlainText(item.colorCode || item.code || item.markerCode || "", 24),
      colorNameZh: safePlainText(item.colorNameZh || item.markerNameZh || item.nameZh || "", 40),
      targetHueZh: safePlainText(item.targetHueZh || item.targetColorNameZh || item.hueZh || "", 60),
      roleZh: safePlainText(item.roleZh || item.responsibilityZh || item.functionZh || "", 80),
      locationZh: safePlainText(item.locationZh || item.usageZh || item.positionZh || "", 100),
      finishZh: safePlainText(item.finishZh || "", 30),
      verified: item.verified === true || item.colorCodeVerified === true || item.verificationRequired === false,
      order: Number.isFinite(Number(item.order)) ? clampNumber(item.order, 1, 40, index + 1) : index + 1
    };
  }).filter(Boolean).slice(0, 20);
}

function sanitizeArtParentOnly(parentOnly, legacyPrompt = "") {
  if (!parentOnly) {
    const note = safePlainText(legacyPrompt, 220);
    return note ? { titleZh: "家长提示", notesZh: [note] } : null;
  }
  if (typeof parentOnly === "string") {
    const note = safePlainText(parentOnly, 220);
    return note ? { titleZh: "家长提示", notesZh: [note] } : null;
  }
  if (typeof parentOnly !== "object") return null;
  const notes = [
    parentOnly.promptZh,
    parentOnly.instructionZh,
    parentOnly.noteZh,
    parentOnly.supportZh,
    parentOnly.safetyZh,
    ...(Array.isArray(parentOnly.textZh) ? parentOnly.textZh : []),
    ...(Array.isArray(parentOnly.notesZh) ? parentOnly.notesZh : []),
    ...(Array.isArray(parentOnly.tipsZh) ? parentOnly.tipsZh : []),
    ...(Array.isArray(parentOnly.actionsZh) ? parentOnly.actionsZh : [])
  ].map((item) => safePlainText(item, 220)).filter(Boolean).slice(0, 8);
  return notes.length ? {
    titleZh: safePlainText(parentOnly.titleZh || "家长提示", 40),
    notesZh: notes
  } : null;
}

function validateArtStep(step, index, errors) {
  if (!step || typeof step !== "object") return null;
  const id = safeId(step.id || `step_${index + 1}`);
  const studentVisible = sanitizeArtStudentVisible(step.studentVisible, step);
  const hardGate = step.hardGate && typeof step.hardGate === "object" ? {
    id: safeId(step.hardGate.id || ""),
    requiredBeforeNext: step.hardGate.requiredBeforeNext === true,
    messageZh: safePlainText(step.hardGate.messageZh || "", 160)
  } : null;
  const normalized = {
    id,
    order: Number.isFinite(Number(step.order)) ? Number(step.order) : index + 1,
    title: safePlainText(step.titleZh || step.title || `第 ${index + 1} 步`, 80),
    titleZh: safePlainText(step.titleZh || step.title || `第 ${index + 1} 步`, 80),
    instructionZh: sanitizeStudentFacingArtText(step.instructionZh || studentVisible.taskZh || "", 360),
    childActionZh: sanitizeStudentFacingArtText(step.childActionZh || studentVisible.taskZh || step.instructionZh || "", 360),
    parentPromptZh: safePlainText(step.parentPromptZh || "", 220),
    studentVisible,
    paletteRoles: sanitizeArtPaletteRoles(step.paletteRoles),
    parentOnly: sanitizeArtParentOnly(step.parentOnly, step.parentPromptZh || ""),
    plannedMinutes: clampNumber(step.plannedMinutes, 0, 30, 3),
    referenceAssetId: safeOptionalId(step.referenceAssetId || ""),
    imageAssetId: safeOptionalId(step.imageAssetId || step.referenceAssetId || ""),
    overlayAssetId: safeOptionalId(step.overlayAssetId || ""),
    narration: {
      textZh: safePlainText(step.narration?.textZh || "", 160),
      audioAssetId: safeOptionalId(step.narration?.audioAssetId || ""),
      slowAudioAssetId: safeOptionalId(step.narration?.slowAudioAssetId || ""),
      replayLabel: safePlainText(step.narration?.replayLabel || "再听一遍", 30)
    },
    readAloud: validateReadAloudConfig(step.readAloud),
    recording: validateRecordingConfig(step.recording),
    successCriteriaZh: sanitizeStudentFacingArtText(step.successCriteriaZh || studentVisible.completionStandardZh.join("；") || "", 260),
    completionCheckZh: sanitizeStudentFacingArtText(step.completionCheckZh || studentVisible.selfCheckZh.join("；") || "", 260),
    commonMistakeZh: sanitizeStudentFacingArtText(
      step.commonMistakeZh ||
      studentVisible.commonProblemsAndCorrectionsZh[0]?.textZh ||
      studentVisible.commonProblemsAndCorrectionsZh[0]?.problemZh ||
      "",
      220
    ),
    hardGate,
    hintLevels: Array.isArray(step.hintLevels) ? step.hintLevels.map((item) => typeof item === "string" ? { textZh: safePlainText(item, 180) } : {
      textZh: safePlainText(item?.textZh || "", 180),
      imageAssetId: safeOptionalId(item?.imageAssetId || ""),
      audioAssetId: safeOptionalId(item?.audioAssetId || "")
    }).filter((item) => item.textZh).slice(0, 3) : []
  };
  if (!normalized.studentVisible.taskZh && !normalized.instructionZh) errors.push(`art.steps.${id}.studentVisible.taskZh`);
  return normalized;
}

function sanitizeLessonItem(item) {
  if (typeof item === "string") return { text: safePlainText(item, 160) };
  if (!item || typeof item !== "object") return null;
  const normalized = {
    id: safeId(item.id || ""),
    text: safePlainText(item.text || item.word || item.character || "", 160),
    pinyin: safePlainText(item.pinyin || "", 40),
    meaning: safePlainText(item.meaning || item.meaningZh || "", 180),
    prompt: safePlainText(item.prompt || item.promptZh || "", 260),
    answer: safePlainText(item.answer || item.referenceAnswer || item.referenceAnswerZh || "", 260),
    responseMode: safePlainText(item.responseMode || "", 40),
    maxSeconds: clampNumber(item.maxSeconds, 0, 300, 0)
  };
  if (Array.isArray(item.stepsZh)) normalized.stepsZh = item.stepsZh.map((step) => safePlainText(step, 180)).filter(Boolean).slice(0, 8);
  if (item.setupZh) normalized.setupZh = safePlainText(item.setupZh, 180);
  if (item.referenceAnswerZh) normalized.referenceAnswerZh = safePlainText(item.referenceAnswerZh, 260);
  if (item.itemAudit && typeof item.itemAudit === "object") normalized.itemAudit = sanitizeChineseQualityMetadata(item.itemAudit, { includeTargets: false });
  return normalized;
}

function sanitizeChineseIdList(value, limit = 16) {
  // These IDs are evaluator references, not DOM IDs. Preserve Unicode goal
  // names and evidence labels instead of applying safeId's ASCII-only slug.
  return Array.isArray(value) ? value.map((item) => safePlainText(item, 120)).filter(Boolean).slice(0, limit) : [];
}

function sanitizeChineseQualityMetadata(item, options = {}) {
  if (!item || typeof item !== "object") return {};
  const normalized = {};
  ["target", "uniqueEvidence", "level", "support", "spacingReason", "selectionReason", "feedbackReason", "difficultyRationaleZh", "answerGranularity", "answerGranularityZh", "answerEvidenceZh", "evidenceLocation", "causalChain", "causeEvidence", "expectedAnswerShape", "answerLevel", "independenceRuleZh", "stopRuleZh", "sourceBoundary", "retrievalLevel", "transferLevel", "cognitiveLevel"].forEach((field) => {
    if (item[field] != null) normalized[field] = safePlainText(item[field], 320);
  });
  ["sourceStimulusId", "sourceSentenceId", "sourceMaterialId", "fingerprint", "questionFingerprint", "promptFingerprint"].forEach((field) => {
    if (item[field] != null) normalized[field] = safePlainText(item[field], 120);
  });
  ["sourceMaterialIds", "targetKnowledgePointIds", "knowledgePointIds", "targetIds", "feedbackEvidenceIds", "feedbackEvidenceRefs", "evidenceRefs", "evidenceTargetIds"].forEach((field) => {
    if (item[field] != null) normalized[field] = sanitizeChineseIdList(item[field]);
  });
  if (options.includeTargets === false) {
    delete normalized.targetKnowledgePointIds;
    delete normalized.knowledgePointIds;
    delete normalized.targetIds;
    delete normalized.feedbackEvidenceIds;
    delete normalized.feedbackEvidenceRefs;
    delete normalized.evidenceRefs;
  }
  return normalized;
}

function sanitizeQuestionItem(item, fallbackId) {
  if (!item || typeof item !== "object") return null;
  const options = Array.isArray(item.options) ? item.options.map((option) => safePlainText(option, 160)).filter(Boolean).slice(0, 8) : [];
  const normalized = {
    id: safeId(item.id || fallbackId),
    prompt: safePlainText(item.prompt || item.question || "", 260),
    options,
    answer: safePlainText(item.answer || "", 180),
    referenceAnswer: safePlainText(item.referenceAnswer || item.explanation || "", 260),
    readAloud: validateReadAloudConfig(item.readAloud),
    recording: validateRecordingConfig(item.recording)
  };
  if (item.answerPosition) normalized.answerPosition = safePlainText(item.answerPosition, 4);
  if (item.preserveOptionOrder === true || item.answerPosition) normalized.preserveOptionOrder = true;
  if (item.responseMode) normalized.responseMode = safePlainText(item.responseMode, 40);
  if (item.distractorRationaleZh) normalized.distractorRationaleZh = safePlainText(item.distractorRationaleZh, 300);
  if (Array.isArray(item.evidenceTargetIds)) normalized.evidenceTargetIds = item.evidenceTargetIds.map((value) => safeId(value)).filter(Boolean).slice(0, 8);
  if (item.difficultyLevel) normalized.difficultyLevel = safePlainText(item.difficultyLevel, 60);
  if (item.supportBoundaryZh) normalized.supportBoundaryZh = safePlainText(item.supportBoundaryZh, 220);
  Object.assign(normalized, sanitizeChineseQualityMetadata(item));
  if (item.displayCards) normalized.displayCards = sanitizeQuestionDisplayCards(item.displayCards);
  if (item.oralAssessment) normalized.oralAssessment = sanitizeOralAssessment(item.oralAssessment);
  return normalized;
}

function sanitizeChinesePromptItem(item, fallbackId) {
  if (typeof item === "string") return safePlainText(item, 160);
  if (!item || typeof item !== "object") return null;
  const normalized = sanitizeQuestionItem({ ...item, prompt: item.prompt || item.text || item.promptZh || "" }, fallbackId);
  if (!normalized) return null;
  normalized.text = safePlainText(item.text || item.prompt || item.promptZh || normalized.prompt, 160);
  return normalized;
}

function sanitizeQuestionDisplayCards(cards) {
  if (!cards || typeof cards !== "object") return null;
  return {
    artworkCard: safePlainText(cards.artworkCard || "", 80),
    labelCards: Array.isArray(cards.labelCards) ? cards.labelCards.map((card, index) => ({
      id: safePlainText(card?.id || choiceLetter(index), 4),
      text: safePlainText(card?.text || "", 100),
      control: safePlainText(card?.control || "", 60)
    })).filter((card) => card.text).slice(0, 6) : []
  };
}

function sanitizeOralAssessment(config) {
  if (!config || typeof config !== "object") return null;
  return {
    required: config.required === true,
    requiredConcepts: Array.isArray(config.requiredConcepts) ? config.requiredConcepts.map((item) => safePlainText(item, 30)).filter(Boolean).slice(0, 6) : [],
    resultField: safePlainText(config.resultField || "spokenCheckedFields", 40),
    supportField: safePlainText(config.supportField || "answerSupport", 40),
    keepSeparateFromSelection: config.keepSeparateFromSelection !== false
  };
}

function validateReadAloudConfig(config) {
  if (!config || typeof config !== "object") return null;
  const policies = new Set(["full", "instruction_only", "prompt_and_options", "prompt_only", "disabled_during_assessment"]);
  return {
    policy: policies.has(config.policy) ? config.policy : "instruction_only",
    spokenTextZh: safePlainText(config.spokenTextZh || "", 500),
    optionSpokenTexts: Array.isArray(config.optionSpokenTexts) ? config.optionSpokenTexts.map((item) => safePlainText(item, 120)).filter(Boolean).slice(0, 8) : [],
    audioAssetId: safeOptionalId(config.audioAssetId || ""),
    slowAudioAssetId: safeOptionalId(config.slowAudioAssetId || "")
  };
}

function validateRecordingConfig(config) {
  if (!config || typeof config !== "object") return null;
  const modes = new Set(["none", "optional_response", "required_response"]);
  const categories = new Set(["retell", "oral_answer", "english_retrieval", "dialogue", "exit_check", "art_reflection"]);
  return {
    mode: modes.has(config.mode) ? config.mode : "none",
    maxSeconds: clampNumber(config.maxSeconds, 1, RECORDING_MAX_SECONDS, 120),
    promptZh: safePlainText(config.promptZh || "", 220),
    startCueZh: safePlainText(config.startCueZh || "准备好后点麦克风", 120),
    stopAction: ["done_button", "next_step"].includes(config.stopAction) ? config.stopAction : "done_button",
    allowMultipleTakes: config.allowMultipleTakes !== false,
    includeInFeedback: config.includeInFeedback !== false,
    category: categories.has(config.category) ? config.category : "oral_answer"
  };
}

function sanitizeDialogueLine(item) {
  if (typeof item === "string") return { speaker: "parent", text: safePlainText(item, 180) };
  if (!item || typeof item !== "object") return null;
  return {
    speaker: safePlainText(item.speaker || "parent", 30),
    text: safePlainText(item.text || item.line || "", 220),
    referenceZh: safePlainText(item.referenceZh || "", 180)
  };
}

function sanitizeAnswerMap(answerKey) {
  return Object.fromEntries(Object.entries(answerKey || {}).map(([key, value]) => [
    safePlainText(key, 80),
    typeof value === "string" ? safePlainText(value, 300) : structuredCloneSafe(value)
  ]).filter(([key]) => key));
}

function buildLearningPackPreview(pack) {
  const normalized = normalizeLearningPackForStorage(pack);
  const checksum = checksumString(JSON.stringify(normalized));
  // Preview is read-only, but must report exactly the gate that import will
  // enforce.  Import recomputes this result below; preview data is never a
  // capability to write.
  const auditBlockers = auditChineseFeedbackImportGate(normalized);
  const existing = state.learningPacks?.[pack.packId] || null;
  const targets = collectLearningPackTargets(pack);
  const isPackUpdate = Boolean(existing && existing.checksum !== checksum);
  const changes = targets.map((target) => describeLearningPackTargetChange(target, existing, isPackUpdate));
  const added = changes.filter((item) => item.action === "add").length;
  const updated = changes.filter((item) => item.action === "update").length;
  const unchanged = changes.filter((item) => item.action === "same").length;
  return {
    valid: auditBlockers.length === 0,
    pack: normalized,
    checksum,
    existing,
    isRepeat: Boolean(existing && existing.checksum === checksum),
    isPackUpdate,
    changes,
    added,
    updated,
    unchanged,
    warnings: pack._warnings || [],
    errors: auditBlockers.length ? [`反馈闭环质量门闸未通过（${auditBlockers.join("、")}），保持零写入，不能导入或发布。`] : [],
    auditBlockers
  };
}

function collectLearningPackTargets(pack) {
  return [
    ...pack.chinese.characters.map((item) => ({ kind: "中文目标字", id: `char:${item.text}`, text: item.text })),
    ...pack.chinese.words.map((item) => ({ kind: "中文词语", id: `zhword:${item.text}`, text: item.text })),
    ...pack.english.words.map((item) => ({ kind: "英文单词", id: `en:${item.id}`, text: item.text || item.id })),
    ...(pack.english.anchorSentence ? [{ kind: "今日英语句", id: `sentence:${pack.packId}`, text: pack.english.anchorSentence }] : [])
  ];
}

function describeLearningPackTargetChange(target, existingPack, isPackUpdate = false) {
  const existingInApp = target.kind === "中文目标字"
    ? state.learnerChars?.[target.text]
    : target.kind === "中文词语"
      ? state.wordbook?.[`word:${target.text}`]
      : target.kind === "英文单词"
        ? englishLibrary.some((word) => word.id === normalizeEnglishWord(target.text))
        : existingPack?.data?.english?.anchorSentence === target.text;
  const existedInSamePack = Boolean(existingPack?.targets?.some((item) => item.id === target.id));
  const action = existedInSamePack ? (isPackUpdate ? "update" : "same") : existingInApp ? "update" : "add";
  return { ...target, action };
}

function renderLearningPackPreview(preview) {
  keepLegacyHomePanelsHidden();
  $("#packPreviewTitle").textContent = `${preview.pack.date} · ${preview.pack.loadMode}`;
  const pack = preview.pack;
  const byAction = (action) => preview.changes.filter((item) => item.action === action);
  $("#packPreviewContent").innerHTML = `
    <div class="pack-overview-grid">
      <div><strong>日期</strong><span>${escapeHtml(pack.date)}</span></div>
      <div><strong>负荷模式</strong><span>${escapeHtml(loadModeLabel(pack.loadMode))}</span></div>
      <div><strong>中文目标字</strong><span>${pack.chinese.characters.length}</span></div>
      <div><strong>中文目标词</strong><span>${pack.chinese.words.length}</span></div>
      <div><strong>英文目标词</strong><span>${pack.english.words.length}</span></div>
      <div><strong>复习项目</strong><span>${countReviewTargets(pack)}</span></div>
    </div>
    <div class="pack-preview-sentence">
      <strong>今日英语句</strong>
      <p>${escapeHtml(pack.english.anchorSentence || "暂无")}</p>
    </div>
    ${renderPackPreviewGroup("将新增", byAction("add"))}
    ${renderPackPreviewGroup("将更新", byAction("update"))}
    ${renderPackPreviewGroup("保持不变", byAction("same"))}
    ${preview.warnings.length ? `<div class="pack-warning">提示：${preview.warnings.map(escapeHtml).join("；")}</div>` : ""}
    ${preview.isRepeat ? `<div class="pack-warning">这个学习包已经导入过，再次确认不会重复增加次数。</div>` : ""}
  `;
}

function renderPackPreviewGroup(title, items) {
  const content = items.length ? items.map((item) => `<span class="pack-chip">${escapeHtml(item.kind)}：${escapeHtml(item.text)}</span>`).join("") : `<span class="pack-muted">无</span>`;
  return `<section class="pack-preview-group"><h3>${escapeHtml(title)}</h3><div class="chips">${content}</div></section>`;
}

function renderLearningPackError(error) {
  keepLegacyHomePanelsHidden();
  $("#packPreviewTitle").textContent = "解析失败";
  $("#packPreviewContent").innerHTML = `
    <div class="pack-error">
      <strong>${escapeHtml(error?.message || "学习包格式不正确")}</strong>
      <p>没有修改任何学习数据。</p>
    </div>
  `;
}

// Feedback-driven lessons must be replayable as:
// evidence -> profile version/delta -> weighted goals -> item evidence.
// These checks are intentionally fail-closed and only apply to generated or
// repair candidates; ordinary historical packs remain readable.
function auditFeedbackDrivenDesignRuntime(pack, items, eventIds) {
  const blockers = [];
  const profile = pack?.abilityProfile || {};
  const trace = pack?.feedbackTrace || {};
  const profileVersion = String(profile.version || profile.profileVersion || "").trim();
  const traceVersion = String(trace.profileVersion || trace.abilityProfileVersion || "").trim();
  if (!profileVersion || !traceVersion || profileVersion !== traceVersion) blockers.push("CN-PROFILE-VERSION");
  const profileAsOf = String(profile.asOf || profile.updatedAt || profile.date || "").trim();
  const traceAsOf = String(trace.profileAsOf || trace.asOf || trace.profileDate || "").trim();
  if (!profileAsOf || !traceAsOf || profileAsOf !== traceAsOf) blockers.push("CN-PROFILE-UPDATE");
  const rawGoals = trace.goalMap || trace.goals || profile.goalMap || profile.goals;
  const goals = Array.isArray(rawGoals) ? rawGoals.filter((goal) => goal && typeof goal === "object") : [];
  const goalIds = new Set();
  let goalProblem = false;
  goals.forEach((goal) => {
    const id = String(goal.targetId || goal.knowledgePointId || goal.goalId || "").trim();
    const weight = Number(goal.weight);
    const refs = goal.evidenceIds || goal.evidenceRefs || (goal.evidenceId ? [goal.evidenceId] : []);
    if (!id || !Number.isFinite(weight) || weight <= 0 || weight > 1 || !String(goal.status || goal.need || "").trim() || !Array.isArray(refs) || !refs.length || refs.some((ref) => !eventIds.has(String(ref || "").trim())) || !String(goal.spacingReason || goal.rationale || goal.nextStepReason || "").trim()) goalProblem = true;
    if (id) goalIds.add(id);
  });
  if (!goals.length || goalProblem) blockers.push("CN-GOAL-MAP");
  let itemProblem = false;
  items.forEach(({ item }) => {
    const targets = item.targetKnowledgePointIds || item.knowledgePointIds || item.targetIds || [];
    const refs = item.feedbackEvidenceIds || item.feedbackEvidenceRefs || item.evidenceRefs || [];
    const source = String(item.sourceSentenceId || item.sourceMaterialId || item.sourceStimulusId || (Array.isArray(item.sourceMaterialIds) ? item.sourceMaterialIds[0] : "") || "").trim();
    if (!Array.isArray(targets) || !targets.length || targets.some((target) => !goalIds.has(String(target || "").trim()))) itemProblem = true;
    if (!Array.isArray(refs) || !refs.length || refs.some((ref) => !eventIds.has(String(ref || "").trim()))) itemProblem = true;
    if (!String(item.spacingReason || item.selectionReason || item.feedbackReason || "").trim()) itemProblem = true;
    if (!String(item.retrievalLevel || item.transferLevel || item.cognitiveLevel || "").trim()) itemProblem = true;
    if (!source) itemProblem = true;
  });
  if (!items.length || itemProblem) blockers.push("CN-FEEDBACK-DESIGN");
  const itemTargets = new Set(items.flatMap(({ item }) => item.targetKnowledgePointIds || item.knowledgePointIds || item.targetIds || []).map((target) => String(target || "").trim()).filter(Boolean));
  const uncoveredGoals = goals.map((goal) => String(goal.targetId || goal.knowledgePointId || goal.goalId || "").trim()).filter(Boolean).filter((id) => !itemTargets.has(id));
  if (uncoveredGoals.length) blockers.push("CN-GOAL-COVERAGE");
  const sourceCounts = new Map();
  items.forEach(({ item }) => {
    const source = String(item.sourceSentenceId || item.sourceMaterialId || item.sourceStimulusId || (Array.isArray(item.sourceMaterialIds) ? item.sourceMaterialIds[0] : "") || "").trim();
    if (source) sourceCounts.set(source, (sourceCounts.get(source) || 0) + 1);
  });
  const maxSourceShare = items.length ? Math.max(...sourceCounts.values(), 0) / items.length : 1;
  if (items.length && (sourceCounts.size < Math.min(2, items.length) || maxSourceShare > 0.5)) blockers.push("CN-STIMULUS-MIX");
  const previousDigest = String(trace.previousLessonDigest || trace.previousPackDigest || pack.previousLessonDigest || "").trim();
  const priorPackDigest = String(pack.previousFeedback?.contentDigest || pack.previousPack?.contentDigest || "").trim();
  if (previousDigest && priorPackDigest && previousDigest !== priorPackDigest) blockers.push("CN-PRIOR-LESSON-LINK");
  const fingerprints = items.map(({ item }) => String(item.fingerprint || item.questionFingerprint || item.promptFingerprint || "").trim());
  if (!items.length || fingerprints.length !== items.length || new Set(fingerprints).size !== fingerprints.length) blockers.push("CN-ITEM-UNIQUENESS");
  const retrievalLevels = new Set(items.map(({ item }) => String(item.retrievalLevel || item.transferLevel || item.cognitiveLevel || "").trim()).filter(Boolean));
  if (items.length && retrievalLevels.size < 2) blockers.push("CN-COGNITIVE-MIX");
  return [...new Set(blockers)];
}

function auditChineseFeedbackImportGate(pack) {
  // Withdrawn packs remain readable in the historical archive.  Their formal
  // import is rejected separately at the write boundary; only the external
  // Revision 4 candidate is quarantined at preview time as well.
  if (WITHDRAWN_BUILTIN_PACK_IDS.has(pack?.packId)) return [];
  if (QUARANTINED_CHINESE_CANDIDATE_PACK_IDS.has(pack?.packId)) return ["CN-WITHDRAWN-ID"];
  const needsGate = Boolean(pack?.feedbackInput || pack?.feedbackTrace || pack?.abilityProfile || pack?.semanticReview || /repair/i.test(String(pack?.revision || "")));
  if (!needsGate) return [];
  const blockers = [];
  const sections = pack?.chinese?.lesson?.sections || [];
  const items = sections.flatMap((section) => [
    ...(Array.isArray(section.questions) ? section.questions : []),
    ...(Array.isArray(section.prompts) ? section.prompts.filter((item) => item && typeof item === "object") : [])
  ]);
  const events = [pack?.feedbackInput?.evidence, pack?.feedbackInput?.events, pack?.abilityProfile?.evidence, pack?.feedbackTrace?.feedbackEvidence].flatMap((value) => Array.isArray(value) ? value : []).filter((item) => item && typeof item === "object");
  const eventIds = new Set(events.map((event) => String(event.evidenceId || event.id || "").trim()).filter(Boolean));
  const required = ["evidenceId", "artifactDigest", "asOf", "sourceRole", "activityId", "firstResponse", "supportUsed", "finalState"];
  if (!events.length || events.some((event) => required.some((key) => !String(event?.[key] || "").trim()))) blockers.push("CN-FEEDBACK-EVENT");
  const deltas = [pack.abilityProfile?.delta, pack.abilityProfile?.abilityDelta, pack.abilityProfile?.statusChanges, pack.feedbackTrace?.abilityProfileDelta].flatMap((value) => Array.isArray(value) ? value : value && typeof value === "object" ? [value] : []).filter(Boolean);
  if (!deltas.length || deltas.some((delta) => {
    const refs = delta.evidenceIds || delta.evidenceRefs || delta.sourceEvidenceIds || (delta.evidenceId ? [delta.evidenceId] : []);
    const from = String(delta.from || "").trim();
    const to = String(delta.to || "").trim();
    return !refs.length || refs.some((ref) => !eventIds.has(String(ref || "").trim())) || !from || !to || from === to;
  })) blockers.push("CN-DELTA-DERIVATION");
  const fingerprints = Array.isArray(pack.crossDayFingerprints) ? pack.crossDayFingerprints.map((item) => String(item || "").trim()).filter(Boolean) : [];
  const fingerprintValue = (item) => JSON.stringify({ prompt: String(item?.prompt || item?.question || "").trim(), answer: String(item?.answer || item?.referenceAnswer || "").trim(), options: Array.isArray(item?.options) ? item.options.map((option) => String(option || "").trim()) : [], evidence: Array.isArray(item?.evidenceTargetIds) ? item.evidenceTargetIds.map((id) => String(id || "").trim()).sort() : [] });
  const itemFingerprints = items.map((item) => String(item?.fingerprint || item?.questionFingerprint || item?.promptFingerprint || "").trim());
  const historyFingerprints = new Set();
  Object.values(state.learningPacks || {}).map((record) => record?.data || record).filter(Boolean)
    // A repeated import is checked after the first write.  The just-imported
    // pack is not a prior lesson and must not collide with its own fingerprints;
    // different pack IDs remain subject to the cross-day duplicate gate.
    .filter((historyPack) => String(historyPack?.packId || "").trim() !== String(pack?.packId || "").trim())
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || ""))).slice(0, 7).forEach((historyPack) => {
    (historyPack?.chinese?.lesson?.sections || []).forEach((section) => {
      [...(section.questions || []), ...(section.prompts || [])].filter((item) => item && typeof item === "object").forEach((item) => {
        historyFingerprints.add(String(item.fingerprint || item.questionFingerprint || item.promptFingerprint || "").trim() || checksumString(fingerprintValue(item)));
      });
      (section.paragraphs || []).forEach((paragraph) => historyFingerprints.add(checksumString(String(paragraph || "").trim())));
    });
  });
  const derivedCurrentFingerprints = items.map((item) => String(item.fingerprint || item.questionFingerprint || item.promptFingerprint || "").trim() || checksumString(fingerprintValue(item)));
  if (!items.length || itemFingerprints.some((fingerprint) => !fingerprint || !fingerprints.includes(fingerprint)) || new Set(fingerprints).size !== fingerprints.length || new Set(derivedCurrentFingerprints).size !== derivedCurrentFingerprints.length || derivedCurrentFingerprints.some((fingerprint) => historyFingerprints.has(fingerprint))) blockers.push("CN-CROSS-DAY-FINGERPRINT");
  const targetCounts = new Map();
  let missingTarget = false;
  items.forEach((item) => {
    const targets = item.targetKnowledgePointIds || item.knowledgePointIds || item.targetIds || [];
    if (!Array.isArray(targets) || !targets.length) missingTarget = true;
    targets.forEach((target) => { const key = String(target || "").trim(); if (key) targetCounts.set(key, (targetCounts.get(key) || 0) + 1); });
  });
  const maxTargetShare = items.length ? Math.max(...targetCounts.values(), 0) / items.length : 1;
  if (missingTarget || targetCounts.size < 2 || maxTargetShare > 0.8) blockers.push("CN-TARGET-WEIGHT");
  blockers.push(...auditFeedbackDrivenDesignRuntime(pack, items.map((item) => ({ item })), eventIds));
  const review = pack.semanticReview || {};
  if (review.status !== "approved" || !String(review.revision || "").trim() || !String(review.candidateDigest || "").trim() || review.candidateDigest !== pack.contentDigest || !String(review.reviewerId || "").trim() || !Array.isArray(review.questionChecks) || review.questionChecks.length < items.length || review.questionChecks.some((check) => !String(check?.validityConclusion || "").trim() || !String(check?.ambiguityConclusion || "").trim())) blockers.push("CN-SEMANTIC-BINDING");
  const withdrawnDigest = String(pack?.withdrawnContentDigest || "").trim();
  const contentDigest = String(pack?.contentDigest || "").trim();
  if (withdrawnDigest && contentDigest && withdrawnDigest === contentDigest) blockers.push("CN-TOMBSTONE-DIGEST");
  if (contentDigest && Object.values(state.learningPacks || {}).some((record) => {
    const prior = record?.data || record;
    return prior?.packId && prior.packId !== pack.packId && String(prior.contentDigest || "").trim() === contentDigest;
  })) blockers.push("CN-TOMBSTONE-DIGEST");
  if (contentDigest && Object.values(state.learningPacks || {}).some((record) => WITHDRAWN_BUILTIN_PACK_IDS.has((record?.data || record)?.packId) && String((record?.data || record)?.contentDigest || "").trim() === contentDigest)) blockers.push("CN-TOMBSTONE-DIGEST");
  const status = String(pack?.feedbackInput?.completionStatus || pack?.feedbackInput?.status || "").toLowerCase();
  if (/incomplete|pending|abandoned|not_completed/.test(status) || (events.length && events.every((event) => ["prompted", "modeled", "not_yet", "supported"].includes(String(event.finalState || "").toLowerCase())))) blockers.push("CN-FEEDBACK-CONTINUITY");
  // A self-declared releaseAudit is informative only.  The checks above are
  // the authoritative oracle; this marker prevents old candidates from being
  // mistaken for audited content without allowing it to bypass a failure.
  if (pack?.releaseAudit?.ready !== true || pack?.releaseAudit?.auditVersion !== "chinese-feedback-quality-gates/1") blockers.push("CN-IMPORT-AUDIT");
  return [...new Set(blockers)];
}

function importLearningPack(pack, preview, options = {}) {
  if (WITHDRAWN_BUILTIN_PACK_IDS.has(pack?.packId)) {
    throw new Error("该学习包已撤回，不能重新导入或激活。");
  }
  const legacyOxford = getOxfordLegacyDiagnosticInfo(pack);
  if (legacyOxford.isLegacy && options.allowLegacyOxfordHistory !== true) {
    throw new Error("Oxford D01–D14 仅保留只读历史，当前重建待复审（design_only），不能作为新诊断或课程导入。");
  }
  const submissionStatus = String(pack?.submissionStatus || "").trim();
  const workflowStatus = String(pack?.workflowStatus || "").trim();
  if ((submissionStatus && submissionStatus !== "approved") || (workflowStatus && /pending|draft|review/i.test(workflowStatus))) {
    throw new Error("该学习包仍在审核中，不能导入或激活。");
  }
  const feedbackGateBlockers = auditChineseFeedbackImportGate(pack);
  if (feedbackGateBlockers.length) {
    throw new Error(`反馈闭环质量门闸未通过（${feedbackGateBlockers.join("、")}），保持零写入，不能导入或发布。`);
  }
  // Defense in depth: normal UI flow calls parseLearningPackInput first, but
  // this write boundary must remain fail-closed if an internal caller ever
  // hands it a raw candidate directly.  Design-only reminder protocols are
  // never allowed to reach mergeLearningPackTargets or state writes.
  if (containsReminderProtocolMarker(pack, {
    schema: LETTER_PLANET_REMINDER_OXFORD_A1_CLEAN_ROOM_V1_SCHEMA,
    standards: ["helen-oxford-a1-clean-room-reminder-v1"]
  })) {
    throw new Error("Oxford A1 clean-room v1 仍在全维度质量审核中，候选包保持零写入，不能导入公开课程。");
  }
  if (containsReminderProtocolMarker(pack, {
    schema: LETTER_PLANET_REMINDER_OXFORD_A1_V5_SCHEMA,
    standards: [LETTER_PLANET_REMINDER_OXFORD_A1_V5_STANDARD]
  })) {
    throw new Error("Oxford A1 reminder v5 仍在全维度质量审核中，候选包保持零写入，不能导入公开课程。");
  }
  if (containsReminderProtocolMarker(pack, {
    schema: LETTER_PLANET_REMINDER_OXFORD_A1_V6_SCHEMA,
    standards: [LETTER_PLANET_REMINDER_OXFORD_A1_V6_STANDARD]
  })) {
    throw new Error("Oxford A1 reminder v6 仍在全维度质量审核中，候选包保持零写入，不能导入公开课程。");
  }
  if (containsReminderProtocolMarker(pack, {
    schema: LETTER_PLANET_REMINDER_CLEAN_V1_SCHEMA,
    standards: ["helen-oxford-a1-reminder-clean-v1"]
  })) {
    throw new Error("clean-v1 提醒系统仍在多维质量审核中，当前候选包保持零写入，不能导入公开课程。");
  }
  if (containsReminderProtocolMarker(pack, {
    schema: LETTER_PLANET_REMINDER_OXFORD_A1_V1_SCHEMA,
    standards: ["helen-oxford-cefr-a1-reminder-v1"],
    architecture: "letter-planet-adaptive/oxford-a1-v1"
  })) {
    throw new Error("Oxford A1 提醒系统从零重建版仍在 E-01 至 E-17 全维度质量审核中，当前候选包保持零写入，不能导入公开课程。");
  }
  const taskSystem = getLetterPlanetTaskSystem(pack);
  if (taskSystem && taskSystem.status !== "content_complete_for_dr_george_dispatch") {
    throw new Error("letter-planet-task-system/1 候选包仍在审核中，禁止写入学习包、manifest或公开课程。");
  }
  if (taskSystem && taskSystem.activities?.some((activity) => activity.reminderSystemV2?.schemaVersion !== LETTER_PLANET_REMINDER_V2_SCHEMA)) {
    throw new Error("字母星球新课包必须先完成 reminderSystemV2 重建，旧 v1 提醒禁止导入。");
  }
  const assetBlockers = getOxfordDiagnosticAssetBlockers(pack);
  if (assetBlockers.length) {
    throw new Error(`Oxford/诊断课包含未验收音频或图片资产（${assetBlockers.slice(0, 6).join("、")}），保持零写入，不能进入正式课程。`);
  }
  const now = new Date().toISOString();
  const shouldSelect = options.select !== false;
  const markLatest = options.markLatest !== false;
  state.learningPacks ||= {};
  state.learningPackArchive ||= { version: 1, entries: [], byDate: {} };
  const existing = state.learningPacks[pack.packId] || null;
  const repeat = Boolean(existing && existing.checksum === preview.checksum);
  if (legacyOxford.isLegacy) {
    // Compatibility loading is archival only: retain the exact JSON and any
    // existing progress, but never merge targets, create progress, or change
    // the active/latest course pointers.
    if (!existing) {
      state.learningPacks[pack.packId] = {
        packId: pack.packId,
        schemaVersion: pack.schemaVersion,
        date: pack.date,
        checksum: preview.checksum,
        importedAt: now,
        updatedAt: now,
        data: pack,
        targets: [],
        importStats: { added: 0, updated: 0, unchanged: 0 },
        importCount: 1,
        readOnly: true
      };
    }
    upsertLearningPackArchiveEntry(state.learningPackArchive, {
      date: pack.date,
      packId: pack.packId,
      title: pack.title || "",
      schemaVersion: pack.schemaVersion,
      availableSubjects: getPackAvailableSubjects(pack),
      publishedAt: options.publishedAt || existing?.importedAt || "",
      lifecycle: OXFORD_LEGACY_DIAGNOSTIC_STATUS,
      visibility: "historical_read_only"
    });
    return { added: 0, updated: 0, unchanged: 0, repeat, packId: pack.packId, readOnly: true };
  }
  const stats = repeat ? { added: 0, updated: 0, unchanged: preview.changes.length } : {
    added: preview.added,
    updated: preview.updated,
    unchanged: preview.unchanged
  };
  const sourceId = `daily_pack:${pack.packId}`;
  if (!repeat) {
    mergeChinesePackTargets(pack, sourceId, now);
    mergeEnglishPackProgress(pack, sourceId, now);
  }
  const targets = collectLearningPackTargets(pack);
  state.learningPacks[pack.packId] = {
    packId: pack.packId,
    schemaVersion: pack.schemaVersion,
    date: pack.date,
    checksum: preview.checksum,
    importedAt: existing?.importedAt || now,
    updatedAt: now,
    data: pack,
    targets,
    importStats: stats,
    importCount: existing?.importCount || 1
  };
  upsertLearningPackArchiveEntry(state.learningPackArchive, {
    date: pack.date,
    packId: pack.packId,
    title: pack.title || "",
    schemaVersion: pack.schemaVersion,
    availableSubjects: getPackAvailableSubjects(pack),
    publishedAt: options.publishedAt || now
  });
  if (markLatest) state.latestLearningPackId = pack.packId;
  if (shouldSelect || !state.selectedLearningPackId) state.selectedLearningPackId = pack.packId;
  if (isAdaptiveEnglishPack(pack) && !legacyOxford.isLegacy) state.englishCourseSource = "adaptive";
  if (isLetterPlanetTaskSystemPack(pack)) state.englishCourseSource = "task_system";
  state.lastLearningPackRaw = JSON.stringify(pack, null, 2);
  state.latestLearning = focusFromLearningPack(pack);
  state.focusTitleOverride = familyFacingPackTitle(pack.title) || "今日学习包";
  return { ...stats, repeat, packId: pack.packId };
}

function getPackAvailableSubjects(pack) {
  return ["chinese", "english", "art"].filter((course) => isPlanetScheduled(pack, course));
}

function mergeChinesePackTargets(pack, sourceId, now) {
  state.learnerChars ||= {};
  state.wordbook ||= {};
  pack.chinese.characters.forEach((item) => {
    const existing = state.learnerChars[item.text] || {};
    state.learnerChars[item.text] = {
      ...existing,
      char: item.text,
      text: item.text,
      pinyin: item.pinyin || existing.pinyin || "",
      meaning: item.meaning || existing.meaning || "",
      words: item.words?.length ? item.words : existing.words || [],
      example: item.example || existing.example || existing.sentence || "",
      sentence: item.example || existing.sentence || "",
      status: existing.status === "mastered" ? existing.status : item.status || existing.status || "review",
      source: item.source || existing.source || "每日学习包",
      packSources: unique([...(existing.packSources || []), sourceId]),
      selectionReason: "每日学习包指定",
      latestFoundAt: now,
      firstFoundAt: existing.firstFoundAt || now,
      inWordbook: true,
      inCharacterPractice: true
    };
    mergeWordbookEntry(item.text, { type: "char", char: item.text, text: item.text, sourceId, status: item.status, contextWord: item.words?.[0] || "", now });
  });
  pack.chinese.words.forEach((item) => {
    mergeWordbookEntry(`word:${item.text}`, { type: "word", text: item.text, sourceId, status: item.status, contextWord: item.text, meaning: item.meaning, now });
  });
}

function mergeWordbookEntry(key, payload) {
  const existing = state.wordbook[key] || {};
  const sources = unique([...(existing.sources || []), payload.sourceId]);
  state.wordbook[key] = {
    ...existing,
    addedAt: existing.addedAt || payload.now,
    mastered: Boolean(existing.mastered),
    autoAdded: true,
    type: payload.type,
    text: payload.text,
    char: payload.char || existing.char || "",
    meaning: payload.meaning || existing.meaning || "",
    sources,
    count: Math.max(existing.count || 0, sources.length),
    latestStatus: payload.status || existing.latestStatus || "review",
    latestFoundAt: payload.now,
    contextWord: payload.contextWord || existing.contextWord || ""
  };
}

function mergeEnglishPackProgress(pack, sourceId, now) {
  englishProgress.words ||= {};
  pack.english.words.forEach((item) => {
    const existing = englishProgress.words[item.id] || {};
    englishProgress.words[item.id] = {
      ...existing,
      itemId: item.id,
      packSources: unique([...(existing.packSources || []), sourceId]),
      latestPackDate: pack.date,
      updatedAt: now
    };
  });
  saveEnglishProgress();
}

function generatePracticeFromLatestPack() {
  const pack = getLatestLearningPack();
  if (!pack) {
    $("#packStatus").textContent = "今日课程暂未准备好 / No course ready";
    return;
  }
  generatePracticeFromLearningPack(pack, { repeat: true, added: 0, updated: 0, unchanged: 0 });
}

function generatePracticeFromLearningPack(pack, result = {}) {
  const focus = focusFromLearningPack(pack);
  generatedQuestions = questionsFromLearningPack(pack);
  state.latestLearning = focus;
  const record = {
    date: new Date().toISOString(),
    source: `daily_pack:${pack.packId}`,
    sourceText: JSON.stringify(pack),
    packId: pack.packId,
    extracted: focus,
    questions: generatedQuestions,
    sourceDays: [pack.date],
    learnerSummary: { source: "learning_pack" },
    meta: { provider: "local_pack", requestId: pack.packId, latencyMs: 0 },
    approved: false,
    results: [],
    importResult: result
  };
  state.dailyRecords.push(record);
  saveState();
  renderFocus(focus);
  renderReview(generatedQuestions);
  $("#approveBtn").disabled = false;
  $("#regenerateBtn").disabled = false;
  state.answerPanelsHidden = false;
  applyAnswerPanelVisibility();
}

function focusFromLearningPack(pack) {
  return {
    theme: pack.title || "今日学习包",
    packId: pack.packId,
    loadMode: pack.loadMode,
    date: pack.date,
    chars: pack.chinese.characters.map((item) => item.text),
    weakChars: pack.chinese.characters.filter((item) => item.status !== "mastered").map((item) => item.text),
    words: pack.chinese.words.map((item) => item.text),
    sentences: [pack.english.anchorSentence, ...(pack.chinese.characters.map((item) => item.example))].filter(Boolean),
    charDetails: pack.chinese.characters.map((item) => ({
      character: item.text,
      char: item.text,
      pinyin: item.pinyin,
      meaning: item.meaning,
      commonWord: item.words?.[0] || "",
      words: item.words,
      wordGroups: item.words,
      example: item.example,
      source: item.source,
      status: item.status,
      selectionReason: "每日学习包指定"
    })),
    englishWords: pack.english.words.map((item) => item.text || item.id),
    englishSentence: pack.english.anchorSentence
  };
}

function questionsFromLearningPack(pack) {
  const chars = pack.chinese.characters;
  const words = pack.chinese.words;
  const questions = [];
  chars.forEach((item, index) => {
    questions.push({
      type: "认读",
      prompt: `${index + 1}. 读出这个字`,
      display: item.text,
      char: item.text,
      pinyin: item.pinyin,
      answer: item.meaning,
      words: item.words,
      example: item.example,
      explanation: item.meaning
    });
  });
  pack.chinese.confusedPairs.forEach((pair) => {
    questions.push({
      type: "易混字",
      prompt: "看一看，说说两个字怎么区分",
      display: pair.join(" / "),
      char: pair[0],
      choices: pair,
      answer: pair.join("、")
    });
  });
  words.forEach((item) => {
    questions.push({
      type: "词语认读",
      prompt: "读词语，说意思",
      display: item.text,
      char: [...item.text].find(isSingleChineseChar) || item.text[0],
      answer: item.meaning || `读出“${item.text}”并说一个小例子`
    });
  });
  return questions;
}

function renderLearningPackSuccess(pack, result) {
  keepLegacyHomePanelsHidden();
  $("#packSuccessTitle").textContent = `${pack.date} · ${loadModeLabel(pack.loadMode)}`;
  $("#packSuccessSummary").innerHTML = `
    <div class="pack-overview-grid">
      <div><strong>中文目标字</strong><span>${pack.chinese.characters.map((item) => escapeHtml(item.text)).join("、") || "无"}</span></div>
      <div><strong>中文目标词</strong><span>${pack.chinese.words.map((item) => escapeHtml(item.text)).join("、") || "无"}</span></div>
      <div><strong>英文目标词</strong><span>${pack.english.words.map((item) => escapeHtml(item.text || item.id)).join("、") || "无"}</span></div>
      <div><strong>复习项目</strong><span>${countReviewTargets(pack)}</span></div>
    </div>
    <div class="pack-preview-sentence"><strong>今日英语句</strong><p>${escapeHtml(pack.english.anchorSentence || "暂无")}</p></div>
    <p class="pack-muted">新增 ${result.added} · 更新 ${result.updated} · 保持 ${result.unchanged}</p>
  `;
}

function normalizeLearningPackForStorage(pack) {
  const clone = structuredCloneSafe(pack);
  delete clone._warnings;
  return clone;
}

function getLatestLearningPack() {
  const requestedId = state.selectedLearningPackId || state.latestLearningPackId;
  const id = WITHDRAWN_BUILTIN_PACK_IDS.has(requestedId) ? getLatestAvailableChinesePackId() : requestedId;
  return id ? state.learningPacks?.[id]?.data || null : null;
}

function getSelectedLearningPack() {
  return getLatestLearningPack();
}

function getLatestAvailableChinesePackId() {
  const sequenceLatest = getLearningCourseSequence("chinese").at(-1)?.packId;
  if (sequenceLatest) return sequenceLatest;
  return Object.values(state.learningPacks || {})
    .map((record) => ({ packId: record?.packId, pack: record?.data || record, stamp: record?.publishedAt || record?.updatedAt || record?.importedAt || "" }))
    .filter(({ packId, pack }) => packId && !WITHDRAWN_BUILTIN_PACK_IDS.has(packId) && isPackAvailableForCourse(pack, "chinese"))
    .sort((a, b) => String(a.pack?.date || "").localeCompare(String(b.pack?.date || "")) || String(a.stamp).localeCompare(String(b.stamp)) || String(a.packId).localeCompare(String(b.packId)))
    .at(-1)?.packId || "";
}

function getPackIdForDate(date) {
  return getPackArchiveEntriesForDate(date).at(0)?.packId || "";
}

function getPackArchiveEntriesForDate(date) {
  const entries = (state.learningPackArchive?.entries || [])
    .filter((entry) => entry.date === date && state.learningPacks?.[entry.packId] && !WITHDRAWN_BUILTIN_PACK_IDS.has(entry.packId));
  const latestId = state.latestLearningPackId || "";
  return entries.sort((a, b) => {
    if (a.packId === latestId) return -1;
    if (b.packId === latestId) return 1;
    const published = String(b.publishedAt || "").localeCompare(String(a.publishedAt || ""));
    if (published) return published;
    return String(b.packId || "").localeCompare(String(a.packId || ""));
  });
}

function getLearningPackDates() {
  return (state.learningPackArchive?.entries || [])
    .filter((entry) => state.learningPacks?.[entry.packId] && !WITHDRAWN_BUILTIN_PACK_IDS.has(entry.packId))
    .map((entry) => entry.date)
    .filter((date, index, arr) => date && arr.indexOf(date) === index)
    .sort();
}

function getLearningCourseSequence(kind = "chinese") {
  const selectedByCourse = new Map();
  (state.learningPackArchive?.entries || []).forEach((entry, archiveOrder) => {
    if (WITHDRAWN_BUILTIN_PACK_IDS.has(entry.packId)) return;
    const pack = state.learningPacks?.[entry.packId]?.data;
    if (!pack || !isPackAvailableForCourse(pack, kind, entry)) return;
    const courseKey = getLearningCourseKey(pack, kind);
    if (!courseKey) return;
    const candidate = {
      courseKey,
      packId: pack.packId,
      pack,
      publishedAt: entry.publishedAt || "",
      archiveOrder,
      title: getStudentCourseTitle(pack, kind)
    };
    const existing = selectedByCourse.get(courseKey);
    if (!existing || compareCourseRevision(existing, candidate) < 0) selectedByCourse.set(courseKey, candidate);
  });
  return [...selectedByCourse.values()].sort((a, b) => {
    const published = String(a.publishedAt || "").localeCompare(String(b.publishedAt || ""));
    if (published) return published;
    return a.archiveOrder - b.archiveOrder || String(a.packId).localeCompare(String(b.packId));
  });
}

function isPackAvailableForCourse(pack, kind, entry = null) {
  if (entry?.availableSubjects?.length && !entry.availableSubjects.includes(kind)) return false;
  if (kind === "chinese") return Boolean(pack.chinese?.lesson || pack.chinese?.characters?.length || pack.chinese?.words?.length);
  if (kind === "english") {
    // D01–D14 remain in storage for read-only history, but never enter the
    // current diagnostic sequence or seed a newly generated lesson/profile.
    if (isOxfordLegacyDiagnosticPack(pack)) return false;
    if (getOxfordDiagnosticAssetBlockers(pack).length) return false;
    return isAdaptiveEnglishPack(pack) || isLetterPlanetTaskSystemPack(pack);
  }
  if (kind === "art") return Boolean(pack.art);
  return false;
}

function getLearningCourseKey(pack, kind) {
  if (kind === "english" && (isAdaptiveEnglishPack(pack) || isLetterPlanetTaskSystemPack(pack))) {
    return `english:${getLetterPlanetTaskSystem(pack)?.curriculumPlan?.planId || pack.english?.lesson?.lessonId || pack.packId}`;
  }
  if (kind === "art") {
    return pack.art?.sequenceId || pack.art?.courseId || pack.art?.lessonId || `art:${pack.date || pack.packId}`;
  }
  const explicit = pack.chinese?.lesson?.sequenceId || pack.chinese?.sequenceId || "";
  if (explicit) return explicit;
  return `chinese:${pack.date || getStudentCourseTitle(pack, "chinese") || pack.packId}`;
}

function compareCourseRevision(a, b) {
  const published = String(a.publishedAt || "").localeCompare(String(b.publishedAt || ""));
  if (published) return published;
  if (b.packId === state.latestLearningPackId) return -1;
  if (a.packId === state.latestLearningPackId) return 1;
  return String(a.packId).localeCompare(String(b.packId));
}

function cleanStudentCourseTitle(value, fallback = "课程") {
  const cleaned = String(value || "")
    .replace(/\b20\d{2}-\d{2}-\d{2}\b/g, "")
    .replace(/\bHelen\s+Day\s*\d+\b/gi, "")
    .replace(/\bDay\s*\d+\b/gi, "")
    .replace(/\bRevision\s*[A-Z0-9._-]+\b/gi, "")
    .replace(/^\s*(?:第\s*\d+\s*课)\s*/u, "")
    .replace(/^[\s｜|·:：—-]+|[\s｜|·:：—-]+$/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
  return cleaned || fallback;
}

function getStudentCourseTitle(pack, kind = "chinese") {
  if (!pack) return kind === "art" ? "颜色课程" : "中文课程";
  if (kind === "english" && isLetterPlanetTaskSystemPack(pack)) {
    return cleanStudentCourseTitle(getLetterPlanetTaskSystem(pack)?.dailyMission?.titleZh, "字母星球学习任务");
  }
  if (kind === "english" && isAdaptiveEnglishPack(pack)) {
    return cleanStudentCourseTitle(pack.english.lesson.dailyMission?.titleZh, "字母星球学习任务");
  }
  if (kind === "art") {
    return cleanStudentCourseTitle(
      pack.art?.displayTitle || pack.art?.title || pack.art?.projectTitleZh || pack.art?.lessonTitleZh,
      "从草稿到成品"
    );
  }
  return cleanStudentCourseTitle(
    pack.chinese?.lesson?.displayTitle || pack.chinese?.lesson?.title || familyFacingPackTitle(pack.title),
    "中文课程"
  );
}

function getAdaptiveEnglishCourseOptionLabel(entry) {
  const pack = entry?.pack || null;
  const title = cleanStudentCourseTitle(entry?.title || getStudentCourseTitle(pack, "english"), "字母星球学习任务");
  const routeDay = safePlainText(pack?.english?.lesson?.diagnostic?.routeDay || pack?.english?.diagnostic?.routeDay || "", 16);
  return routeDay && !title.startsWith(`${routeDay}｜`) ? `${routeDay}｜${title}` : title;
}

function getStudentSectionTitle(value, fallback = "学习环节", markedTerms = []) {
  const title = safePlainText(value || fallback, 80);
  if (title === "今日阅读") return "短文阅读";
  if (/加点词/.test(title) && !getChineseMarkedTerms(markedTerms).length) return "说说词语在句中的意思";
  if (title === "压缩复述") return "复述要点";
  return title
    .replace(/^今日/u, "")
    .replace(/^今天/u, "")
    .replace(/^每日/u, "")
    .trim() || fallback;
}

function selectLearningPackDate(date, push = true) {
  const packId = getPackIdForDate(date);
  if (!packId) return false;
  state.selectedLearningPackId = packId;
  state.learningPackSelectionSource = "manual";
  saveState();
  showView(getActiveView(), push, { skipRouteDateSelection: true });
  return true;
}

function selectLearningCoursePack(packId, push = true, kind = "chinese") {
  const entry = getLearningCourseSequence(kind).find((item) => item.packId === packId);
  if (!entry) return false;
  const isEnglishGeneratedPack = kind === "english" && (
    isAdaptiveEnglishPack(entry.pack) || isLetterPlanetTaskSystemPack(entry.pack)
  );
  if (isEnglishGeneratedPack) {
    state.selectedEnglishDiagnosticPackId = entry.packId;
  } else {
    state.selectedLearningPackId = entry.packId;
  }
  state.learningPackSelectionSource = "manual";
  // English has two deliberately separate sources: the historical 32-lesson
  // library and imported adaptive daily packs.  Keep that choice explicit so
  // selecting a new daily lesson cannot silently fall back to Story 3.
  if (kind === "english") {
    state.englishPrimaryEntryPending = false;
    state.englishCourseSource = isEnglishGeneratedPack ? "adaptive" : "library";
  }
  saveState();
  showView(getActiveView(), push, { skipRouteDateSelection: true });
  return true;
}

function selectRelativeLearningCourse(direction, kind = "chinese") {
  const sequence = getLearningCourseSequence(kind);
  if (!sequence.length) return false;
  const selectedPack = kind === "english" ? getSelectedEnglishDiagnosticPack() : getSelectedLearningPack();
  const selectedKey = selectedPack ? getLearningCourseKey(selectedPack, kind) : "";
  let index = Math.max(0, sequence.findIndex((item) => item.courseKey === selectedKey));
  if (direction === "prev") index = Math.max(0, index - 1);
  if (direction === "next") index = Math.min(sequence.length - 1, index + 1);
  if (direction === "latest") index = sequence.length - 1;
  return selectLearningCoursePack(sequence[index].packId, true, kind);
}

function selectLatestLearningPackForPrimaryCourse() {
  const latestPackId = getLatestAvailableChinesePackId();
  if (!latestPackId || !state.learningPacks?.[latestPackId]) return false;
  state.selectedLearningPackId = latestPackId;
  state.learningPackSelectionSource = "auto";
  state.lastAutoSelectedBuiltinPackId = latestPackId;
  saveState();
  showView("chinese-course", true, { skipRouteDateSelection: true });
  return true;
}

function getDynamicEnglishWordsFromPacks() {
  const dailyWords = Object.values(state.learningPacks || {}).flatMap((record) => {
    const pack = record.data || record;
    const source = `daily_pack:${pack.packId}`;
    return (pack.english?.words || []).filter((item) => {
      const text = typeof item === "string" ? item : item?.text;
      return typeof text === "string" && text !== "[object Object]";
    }).map((item) => ({
      ...item,
      source,
      packId: pack.packId,
      packDate: pack.date,
      anchorSentence: pack.english?.anchorSentence || "",
      translationZh: pack.english?.translationZh || ""
    }));
  });
  const library = getEnglishLessonLibrary();
  const libraryWords = (library?.lessons || []).flatMap((lesson) => (lesson.wordFocus || [])
    .map(normalizeEnglishFocusWord)
    .filter(Boolean)
    .map((word) => ({
      ...word,
      source: `english_library:${lesson.lessonId}`,
      packId: getEnglishLessonPackId(library, lesson),
      packDate: "english-story3",
      anchorSentence: lesson.anchorSentence || "",
      translationZh: lesson.translationZh || ""
    })));
  return [...dailyWords, ...libraryWords];
}

function getTodayPackWordIds() {
  const pack = getActiveEnglishPack() || getLatestLearningPack();
  return new Set((pack?.english?.words || []).map((item) => item.id || normalizeEnglishWord(item.text)));
}

function getTodayPackBlockPattern() {
  const pack = getActiveEnglishPack() || getLatestLearningPack();
  if (!pack?.english?.anchorSentence) return null;
  const patternId = `daily_pack_${safeId(pack.packId)}`;
  const blocks = pack.english.pattern?.blocks?.length ? pack.english.pattern.blocks : splitSentenceToBlocks(pack.english.anchorSentence);
  return {
    id: patternId,
    category: "daily_pack",
    displayZh: "本课句型",
    displayEn: pack.english.anchorSentence,
    displayFormulaZh: pack.english.pattern?.displayZh || "本课句子",
    displayFormulaEn: pack.english.anchorSentence,
    explanationZh: pack.english.translationZh || "来自本课内容",
    example: pack.english.anchorSentence,
    translationZh: pack.english.translationZh || "",
    blocks,
    sourceTags: ["daily_pack"],
    sources: ["daily_pack"],
    exampleSeeds: [{
      english: pack.english.anchorSentence,
      chinese: pack.english.translationZh || "",
      source: "本课内容"
    }]
  };
}

function getCourseProgress(packId = state.selectedLearningPackId || state.latestLearningPackId) {
  if (!packId) return null;
  state.courseProgress ||= {};
    state.courseProgress[packId] ||= {
    packId,
    learnerId: "helen",
    chinese: createDefaultCourseSide("chinese", packId),
    english: createDefaultCourseSide("english", packId),
    art: createDefaultCourseSide("art", packId),
    // `breaks` is retained for old feedback readers. New rest records live in
    // sessionEvents so a break cannot masquerade as a course activity.
    breaks: [],
    sessionEvents: []
  };
  state.courseProgress[packId].sessionEvents ||= [];
  return state.courseProgress[packId];
}

function getSessionEvents(progress) {
  if (!progress) return [];
  progress.sessionEvents ||= [];
  // One-way compatibility for packs saved before sessionEvents existed. Keep
  // the old array untouched so older feedback exports remain readable.
  if (!progress.sessionEvents.length && Array.isArray(progress.breaks) && progress.breaks.length) {
    const toIso = (value) => {
      if (!value) return "";
      const date = new Date(Number(value) || value);
      return Number.isNaN(date.getTime()) ? "" : date.toISOString();
    };
    progress.sessionEvents = progress.breaks.map((entry, index) => ({
      eventId: entry.eventId || `legacy-break:${entry.activityId || "break"}:${entry.startedAt || index}`,
      type: "break",
      planetId: entry.planetId || getCourseKindFromKey(entry.activityId || "chinese:break"),
      packId: progress.packId || "",
      sessionId: entry.sessionId || "",
      activityId: entry.activityId || "",
      startedAt: toIso(entry.startedAt),
      endedAt: toIso(entry.endedAt),
      plannedDurationMs: Number(entry.plannedDurationMs || 0),
      elapsedMs: Number(entry.elapsedMs || 0),
      reason: entry.reason || "legacy",
      autoEnded: entry.autoEnded === true || entry.reason === "timer_complete",
      resumeCourseOnEnd: false,
      resumeRecordingOnEnd: false,
      recordingClipIds: []
    }));
  }
  return progress.sessionEvents;
}

function isBreakProgressItem(key, item = {}) {
  return Boolean(
    item?.breakEventId ||
    item?.breakStartedAt ||
    item?.breakFinishedAt ||
    /^((chinese|english|art):)?(?:fixed_)?break$/i.test(String(key || ""))
  );
}

function getActiveBreakEvent(progress, key = "") {
  return getSessionEvents(progress).find((event) => (
    event?.type === "break" &&
    (!key || event.activityId === key) &&
    !event.endedAt
  )) || null;
}

function getBreakEvents(progress) {
  return getSessionEvents(progress).filter((event) => event?.type === "break");
}

function isActiveCourseRecording(kind) {
  return Boolean(
    activeRecording?.course === kind &&
    activeRecording?.recorder?.state === "recording" &&
    !activeRecording.paused
  );
}

function createDefaultCourseSide(course, packId = state.selectedLearningPackId || state.latestLearningPackId) {
  const base = {
    planet: course,
    courseId: course === "chinese" ? "reading-bridge" : course === "english" ? "daily-english" : "marker-drawing-foundations",
    lessonId: "",
    sessionId: createCourseSessionId(packId, course),
    timerModelVersion: COURSE_TIMER_MODEL_VERSION,
    startedAt: "",
    finishedAt: "",
    sessionStatus: "not_started",
    timerStartedAt: "",
    accumulatedMs: 0,
    elapsedMs: 0,
    isRunning: false,
    runningSince: null,
    lastHeartbeatAt: "",
    pausedAt: "",
    pauseReason: "",
    childEase: null,
    parentEase: null,
    hardest: "",
    hardestSections: [],
    audioFeedbackExpected: false,
    note: ""
  };
  if (course === "chinese") return { ...base, sections: {}, readingAnnotations: {} };
  if (course === "english") return { ...base, steps: {}, selectedMode: "", currentActivityIndex: 0, blockAnswers: {} };
  return { ...base, steps: {}, artworkPhotoExpected: false, artworkFileName: "" };
}

function createCourseSessionId(packId, course) {
  courseSessionCounter += 1;
  return `${packId || "pack"}:${course}:${Date.now().toString(36)}:${courseSessionCounter.toString(36)}`;
}

function initializeCourseProgress(pack) {
  if (!pack?.packId) return null;
  const progress = getCourseProgress(pack.packId);
  ["chinese", "english", "art"].forEach((course) => {
    progress[course].courseId = getCourseId(pack, course);
    progress[course].lessonId = getLessonId(pack, course);
    progress[course].sessionId ||= `${pack.packId}:${course}:${Date.now().toString(36)}`;
    progress[course].planet = course;
  });
  getChineseLessonSections(pack).forEach((section) => {
    const key = `chinese:${section.id}`;
    progress.chinese.sections[key] ||= {};
  });
  getEnglishLessonSteps(pack).forEach((step) => {
    const key = `english:${step.id}`;
    progress.english.steps[key] ||= {};
  });
  getArtLessonSteps(pack).forEach((step) => {
    const key = `art:${step.id}`;
    progress.art.steps[key] ||= {};
  });
  if (!progress.english.selectedMode) progress.english.selectedMode = pack.english?.lesson?.defaultMode || pack.sharedPlan?.defaultEnglishMode || pack.loadMode || "light";
  if (isAdaptiveEnglishPack(pack) || isLetterPlanetTaskSystemPack(pack)) {
    const total = getEnglishLessonSteps(pack, getSelectedEnglishMode(pack)).length;
    progress.english.currentActivityIndex = Math.max(0, Math.min(total - 1, Number(progress.english.currentActivityIndex || 0)));
  }
  return progress;
}

function keepLegacyHomePanelsHidden() {
  LEGACY_HOME_PANEL_IDS.forEach((id) => {
    const node = $(`#${id}`);
    if (!node) return;
    node.hidden = true;
    node.setAttribute("aria-hidden", "true");
  });
}

function renderTodayDashboard() {
  const pack = getLatestLearningPack();
  const panel = $("#todayDashboardPanel");
  if (!panel) return;
  keepLegacyHomePanelsHidden();
  if (!pack) {
    return;
  }
  initializeCourseProgress(pack);
  const progress = getCourseProgress(pack.packId);
  const chineseDone = countCompletedChineseSections(pack, progress.chinese.sections);
  const chineseTotal = getExpectedActivityIds(pack, "chinese").length;
  const englishPack = getActiveEnglishPack() || pack;
  const englishProgressState = getCourseProgress(englishPack.packId);
  const selectedMode = getSelectedEnglishMode(englishPack);
  const englishSteps = getEnglishLessonSteps(englishPack, selectedMode);
  const englishDone = countCompletedCourseItems(englishProgressState.english.steps, englishSteps.map((step) => `english:${step.id}`));
  const englishTotal = englishSteps.length;
  const readiness = getFullCourseReadiness(pack);
  const familyTitle = familyFacingPackTitle(pack.title) || "Helen 每日学习";
  $("#todayDashboardTitle").textContent = `${pack.date} · ${familyTitle}`;
  $("#todayDashboardSummary").innerHTML = `
    <div class="today-metrics">
      <div><strong>日期</strong><span>${escapeHtml(pack.date)}</span></div>
      <div><strong>课程标题</strong><span>${escapeHtml(familyTitle || pack.chinese?.lesson?.title || "今日学习")}</span></div>
      <div><strong>中文预计</strong><span>${getPlannedChineseMinutes(pack)} 分钟</span></div>
      <div><strong>英语模式</strong><span>${escapeHtml(englishModeLabel(selectedMode))} · ${getPlannedEnglishMinutes(englishPack, selectedMode)} 分钟</span></div>
      <div><strong>共同负荷</strong><span>${escapeHtml(loadModeLabel(pack.loadMode))}</span></div>
      <div><strong>完成进度</strong><span>中文 ${chineseDone}/${chineseTotal} · 英语 ${englishDone}/${englishTotal}</span></div>
    </div>
    <p class="pack-muted">${escapeHtml(pack.sharedPlan?.sequenceNoteZh || "中文和英语可以分时完成")}</p>
    ${readiness.ready ? "" : renderCourseMissingBox(readiness.missing, "完整每日课程尚未就绪")}
  `;
}

function renderPlanetOverview() {
  const container = $("#planetOverview");
  if (!container) return;
  keepLegacyHomePanelsHidden();
  container.innerHTML = PLANET_REGISTRY
    .filter((planet) => planet.enabled)
    .map((planet) => buildPlanetCard(planet))
    .join("");
}

function buildPlanetCard(planet) {
  const kind = planet.id;
  const state = getPlanetHomeState(kind);
  const progress = state.showProgress ? `
    <div class="planet-card-progress" aria-label="课程进度 ${escapeHtml(state.progressText)}">
      <div class="planet-card-progress-track" aria-hidden="true">
        <span style="width: ${state.progressPercent}%"></span>
      </div>
      <strong>${escapeHtml(state.progressText)}</strong>
    </div>
  ` : "";
  return `
    <article class="planet-card planet-${kind}" data-planet-theme="${escapeHtml(planet.theme)}">
      <div class="planet-orb" aria-hidden="true">${escapeHtml(planet.icon)}</div>
      <h2>${escapeHtml(planet.nameZh)}</h2>
      <p class="planet-card-status">${escapeHtml(state.status)}</p>
      <h3 class="planet-card-course">${escapeHtml(state.title)}</h3>
      ${progress}
      <button class="button primary planet-card-action" data-go-view="${escapeHtml(state.route)}" data-home-course-kind="${escapeHtml(kind)}" data-home-course-id="${escapeHtml(state.courseId)}" type="button" ${state.actionDisabled ? "disabled" : ""}>${escapeHtml(state.actionText)}</button>
    </article>
  `;
}

function getPlanetHomeState(kind) {
  if (kind === "english") return getEnglishPlanetHomeState();
  if (kind === "art") return getColorPlanetHomeState();
  if (kind === "chinese") return getSequencedPlanetHomeState(kind);
  return emptyPlanetHomeState(kind);
}

// Reference-image generation is the Color Planet's primary course entry.
// Keep the static catalog available from explicit history cards, but never
// let a stale selectedCourseId decide what the home button opens.
function getColorPlanetHomeState() {
  return {
    status: "参考图课程",
    title: "参考图课程",
    progressText: "",
    progressPercent: 0,
    showProgress: false,
    actionText: "开始课程",
    route: "color-work-choice",
    courseId: ""
  };
}

function getSequencedPlanetHomeState(kind) {
  const sequence = getLearningCourseSequence(kind);
  if (!sequence.length) return emptyPlanetHomeState(kind);
  const courses = sequence.map((entry) => {
    const progress = state.courseProgress?.[entry.packId] || null;
    const side = progress?.[kind] || {};
    const items = kind === "chinese" ? side.sections : side.steps;
    const total = kind === "chinese" ? getExpectedActivityIds(entry.pack, "chinese").length : getArtLessonSteps(entry.pack).length;
    return {
      title: getStudentCourseTitle(entry.pack, kind),
      route: kind === "chinese" ? "chinese-course" : "color-course",
      courseId: entry.packId,
      progress: getHomeCourseProgress(side, items, total, kind === "chinese" ? getExpectedActivityIds(entry.pack, "chinese").map((id) => `chinese:${id}`) : null)
    };
  });
  const latest = courses.at(-1);
  if (latest.progress.started && !latest.progress.completed) return activePlanetHomeState(latest, "继续课程", "继续课程");
  if (!latest.progress.completed) return activePlanetHomeState(latest, "下一课", "开始课程", false);
  return activePlanetHomeState(latest, "已完成最新课程", "查看课程", false);
}

function getEnglishPlanetHomeState() {
  const adaptiveSequence = getLearningCourseSequence("english");
  if (adaptiveSequence.length) {
    const courses = adaptiveSequence.map((entry) => {
      const pack = entry.pack;
      const progress = state.courseProgress?.[entry.packId] || null;
      const mode = getSelectedEnglishMode(pack);
      const steps = getEnglishLessonSteps(pack, mode);
      const expectedKeys = steps.map((step) => `english:${step.id}`);
      return {
        title: getStudentCourseTitle(pack, "english"),
        routeDay: pack.english?.lesson?.diagnostic?.routeDay || pack.english?.diagnostic?.routeDay || "",
        route: "english-planet",
        courseId: entry.packId,
        progress: getHomeCourseProgress(progress?.english || {}, progress?.english?.steps, steps.length, expectedKeys)
      };
    });
    const selected = courses.find((course) => course.courseId === state.selectedEnglishDiagnosticPackId);
    const inProgress = courses.find((course) => course.progress.started && !course.progress.completed);
    const active = selected || inProgress || courses[0];
    if (active.progress.started && !active.progress.completed) return activePlanetHomeState(active, "继续课程", "继续课程");
    if (!active.progress.completed) return activePlanetHomeState(active, `开始 ${active.routeDay || "课程"}`, "开始课程", false);
    return activePlanetHomeState(active, "已完成课程", "查看课程", false);
  }
  // Do not fall back to the historical Story 3 anchor on a clean browser.
  // The daily adaptive pack is imported separately; until it arrives, expose
  // the approved shell and let the student explicitly open history.
  return {
    status: "待导入日课",
    title: "今日英语任务",
    progressText: "",
    progressPercent: 0,
    showProgress: false,
    // The built-in diagnostic packs are fetched one-by-one.  Keep the home
    // action inert until that sequence exists; otherwise a click during the
    // loading window falls through to the route guard and silently selects
    // D14 as a false "latest" course.
    actionText: "课程加载中…",
    actionDisabled: state.builtinLearningPackLoad?.ok !== true,
    route: "english-planet",
    courseId: ""
  };
}

function getHomeCourseProgress(side, items, total, expectedKeys = null) {
  const records = Object.values(items || {});
  const done = countCompletedCourseItems(items, expectedKeys);
  const started = Boolean(
    side?.startedAt ||
    side?.finishedAt ||
    side?.isRunning ||
    side?.sessionStatus === "in_progress" ||
    records.some((item) => !isBreakProgressItem("", item) && (item.startedAt || item.finishedAt || item.completedAt || item.attempts || item.result || item.elapsedMs))
  );
  const completed = total > 0 ? done >= total : Boolean(side?.finishedAt || side?.sessionStatus === "completed");
  return { done, total, started, completed };
}

function activePlanetHomeState(course, status, actionText, showProgress = true) {
  const done = Number(course?.progress?.done || 0);
  const total = Number(course?.progress?.total || 0);
  return {
    status,
    title: course?.title || "课程",
    progressText: total ? `${done}/${total}` : "",
    progressPercent: total ? Math.max(0, Math.min(100, Math.round((done / total) * 100))) : 0,
    showProgress: Boolean(showProgress && total),
    actionText,
    route: course?.route || "daily",
    courseId: course?.courseId || ""
  };
}

function emptyPlanetHomeState(kind) {
  return {
    status: "暂无课程",
    title: kind === "art" ? "颜色课程" : kind === "english" ? "字母课程" : "中文课程",
    progressText: "",
    progressPercent: 0,
    showProgress: false,
    actionText: "进入星球",
    route: kind === "art" ? "color-course" : kind === "english" ? "english-planet" : "chinese-course",
    courseId: ""
  };
}

function getPlanetStatus(kind, pack) {
  if (!pack) return { hasCourse: false, minutes: 0, progress: "等待学习包" };
  const progress = getCourseProgress(pack.packId);
  if (kind === "chinese") {
    const total = getExpectedActivityIds(pack, "chinese").length;
    const done = countCompletedChineseSections(pack, progress.chinese.sections);
    return { hasCourse: Boolean(pack.chinese?.lesson || pack.chinese?.characters?.length || pack.chinese?.words?.length), minutes: getPlannedChineseMinutes(pack), progress: `${done}/${total}` };
  }
  if (kind === "english") {
    const englishPack = getActiveEnglishPack() || pack;
    const englishProgressState = getCourseProgress(englishPack.packId);
    const mode = getSelectedEnglishMode(englishPack);
    const englishSteps = getEnglishLessonSteps(englishPack, mode);
    const expectedKeys = englishSteps.map((step) => `english:${step.id}`);
    const total = englishSteps.length;
    const done = countCompletedCourseItems(englishProgressState.english.steps, expectedKeys);
    const lesson = getSelectedEnglishLibraryLesson();
    const label = lesson?.lessonIndex ? `第${lesson.lessonIndex}课 ${done}/${total}` : `${done}/${total}`;
    return { hasCourse: Boolean(englishPack.english?.lesson || englishPack.english?.words?.length || englishPack.english?.anchorSentence), minutes: getPlannedEnglishMinutes(englishPack), progress: label };
  }
  if (kind === "art") {
    const total = getArtLessonSteps(pack).length;
    const done = countCompletedCourseItems(progress.art.steps);
    return { hasCourse: Boolean(pack.art), minutes: pack.art?.plannedMinutes || 0, progress: total ? `${done}/${total}` : "待开启" };
  }
  return { hasCourse: true, minutes: 0, progress: "导入与反馈" };
}

function renderPlanetPages() {
  const englishRecords = getEnglishLearningRecordsSummary();
  renderPlanetModules("#chinesePlanetSummary", [
    planetModule("中文课程", "chinese-course", getPlanetHomeState("chinese").status),
    planetModule("识字练习", "characters", String(getCharacterPracticeLibrary().length)),
    planetModule("生字本", "wordbook", String(Object.keys(state.wordbook || {}).length)),
    planetModule("字典", "dictionary", String(getCharacterLibrary().length))
  ]);
  renderPlanetModules("#englishPlanetSummary", [
    planetModule("单词认读", "word-recognition", String(englishLibrary.length), "recognition"),
    planetModule("英语生词本", "word-recognition", "重点复习", "wordbook", "review"),
    planetModule("学习记录", "learning-records", `${englishRecords.completed}/${englishRecords.total}`)
  ], englishRouteNotice);
  renderPlanetModules("#artPlanetSummary", [
    planetModule("参考图课程", "color-work-choice", ""),
    planetModule("基础技能", "color-foundation", ""),
    planetModule("作品画廊", "color-gallery", ""),
    planetModule("材料准备", "color-materials", "")
  ]);
}

function planetModule(title, view, meta, englishEntry = "", englishScope = "") {
  return { title, view, meta, englishEntry, englishScope };
}

function renderPlanetModules(selector, modules, notice = "") {
  const container = $(selector);
  if (!container) return;
  const noticeHtml = notice ? `<div class="pack-load-notice" role="status">${escapeHtml(notice)}</div>` : "";
  const cardsHtml = modules.map((module) => `
    <a class="surface planet-module-card" href="#${escapeHtml(module.view)}" data-go-view="${escapeHtml(module.view)}"${module.englishEntry ? ` data-english-entry="${escapeHtml(module.englishEntry)}"` : ""}${module.englishScope ? ` data-english-scope="${escapeHtml(module.englishScope)}"` : ""} aria-label="${escapeHtml(module.title)}">
      <h2>${escapeHtml(module.title)}</h2>
      ${module.meta ? `<span class="planet-module-meta">${escapeHtml(module.meta)}</span>` : ""}
      <span class="planet-module-arrow" aria-hidden="true">→</span>
    </a>
  `).join("");
  container.innerHTML = noticeHtml + cardsHtml;
}

function getEnglishLearningRecordsSummary() {
  const feedback = buildEnglishLessonLibraryFeedback();
  const lessons = feedback?.lessons || [];
  return {
    total: lessons.length,
    completed: lessons.filter((lesson) => lesson.status === "completed").length,
    partial: lessons.filter((lesson) => lesson.status === "partial").length,
    notStarted: lessons.filter((lesson) => lesson.status === "not_started").length,
    currentAnchorSentence: feedback?.currentAnchorSentence || "",
    lessons
  };
}

function renderEnglishLearningRecords() {
  const panel = $("#englishLearningRecords");
  if (!panel) return;
  const summary = getEnglishLearningRecordsSummary();
  panel.innerHTML = `
    <div class="student-metric-grid">
      <div><strong>${summary.completed}</strong><span>已完成</span></div>
      <div><strong>${summary.partial}</strong><span>进行中</span></div>
      <div><strong>${summary.notStarted}</strong><span>未开始</span></div>
      <div><strong>${summary.total}</strong><span>全部课程</span></div>
    </div>
    <div class="student-current-item">
      <span>当前课程</span>
      <strong>${escapeHtml(summary.currentAnchorSentence || "暂无课程记录")}</strong>
    </div>
  `;
}

function getLatestArtPack() {
  return getActiveColorCoursePack() || getLearningCourseSequence("art").at(-1)?.pack || getSelectedLearningPack();
}

function renderColorDataError() {
  return `
    <article class="surface empty-student-page">
      <h2>课程暂时无法打开</h2>
      <button class="button primary" data-color-data-retry="true" type="button">重试</button>
    </article>
  `;
}

function getColorPlanetDataStatus() {
  if (colorPlanetDataLoad?.status) return colorPlanetDataLoad.status;
  if (colorPlanetDataLoad?.ok && colorPlanetCatalog && colorCardRegister) return "ready";
  if (colorPlanetDataLoad && colorPlanetDataLoad.ok === false) return "error";
  return "idle";
}

function renderColorLoadingSkeleton(view = "choice") {
  const quietLine = (size = "medium") => `<span class="color-skeleton-line is-${size}"></span>`;
  const image = `<span class="color-skeleton-image"></span>`;
  if (view === "choice") {
    return `
      <div class="color-loading-skeleton color-loading-choice" data-color-loading-skeleton="choice" aria-hidden="true">
        <div class="color-choice-grid">
          ${Array.from({ length: 5 }, () => `
            <article class="surface color-choice-card color-skeleton-card">
              ${image}${quietLine("short")}${quietLine("long")}${quietLine("medium")}<span class="color-skeleton-action"></span>
            </article>
          `).join("")}
        </div>
      </div>
    `;
  }
  if (view === "foundation") {
    return Array.from({ length: 6 }, () => `
      <article class="surface foundation-skill-card color-loading-skeleton color-skeleton-card" data-color-loading-skeleton="foundation" aria-hidden="true">
        ${quietLine("short")}${quietLine("long")}${quietLine("medium")}<span class="color-skeleton-action"></span>
      </article>
    `).join("");
  }
  if (view === "gallery") {
    return Array.from({ length: 4 }, () => `
      <article class="surface gallery-record-card color-loading-skeleton color-skeleton-card" data-color-loading-skeleton="gallery" aria-hidden="true">
        ${image}${quietLine("medium")}${quietLine("short")}
      </article>
    `).join("");
  }
  if (view === "materials") {
    return `
      <div class="color-material-sections color-loading-skeleton" data-color-loading-skeleton="materials" aria-hidden="true">
        ${Array.from({ length: 4 }, () => `
          <section class="surface materials-summary-card color-skeleton-card">
            ${quietLine("short")}${quietLine("long")}${quietLine("medium")}${quietLine("long")}
          </section>
        `).join("")}
      </div>
    `;
  }
  return `
    <div class="color-loading-skeleton color-loading-course-header" data-color-loading-skeleton="course-header" aria-hidden="true">
      ${quietLine("medium")}<span class="color-skeleton-toolbar"></span><span class="color-skeleton-material"></span>
    </div>
  `;
}

function renderColorCourseLoadingSkeleton() {
  return `
    <div class="color-loading-skeleton color-loading-course-body" data-color-loading-skeleton="course-body" aria-hidden="true">
      <div class="color-skeleton-step-rail">${Array.from({ length: 14 }, () => "<span></span>").join("")}</div>
      <article class="course-card color-current-step color-skeleton-card">
        <div>${renderColorLoadingSkeletonLine("short")}${renderColorLoadingSkeletonLine("medium")}</div>
        <span class="color-skeleton-course-image"></span>
        ${renderColorLoadingSkeletonLine("long")}
        ${renderColorLoadingSkeletonLine("medium")}
        ${renderColorLoadingSkeletonLine("long")}
      </article>
    </div>
  `;
}

function renderColorLoadingSkeletonLine(size = "medium") {
  return `<span class="color-skeleton-line is-${size}"></span>`;
}

function renderColorDataGate(container, view) {
  const status = getColorPlanetDataStatus();
  if (status === "ready" && colorPlanetCatalog && colorCardRegister) {
    container.removeAttribute?.("aria-busy");
    return true;
  }
  container.setAttribute?.("aria-busy", status === "error" ? "false" : "true");
  container.innerHTML = status === "error" ? renderColorDataError() : renderColorLoadingSkeleton(view);
  return false;
}

function getColorCourseCardStatus(course) {
  const colorState = getColorPlanetState();
  const progress = getColorCourseProgress(course.courseId)?.art;
  if (progress?.finishedAt) return "已完成";
  if (progress?.startedAt) return "进行中";
  if (colorState.selectedCourseId === course.courseId) return "已选择";
  if (colorState.stageCompletedCourseId && colorState.stageCompletedCourseId !== course.courseId) return "备用题材";
  return "";
}

function sanitizeColorImageAssetUrl(value) {
  const url = String(value || "").trim();
  if (!/^(?:\.{0,2}\/)?(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9][a-zA-Z0-9._-]*\.(?:png|jpe?g|webp)(?:\?[a-zA-Z0-9=&._-]+)?$/i.test(url)) return "";
  return url;
}

function resolveColorBoardCell({ kind, courseId, assetId, stepId = "" } = {}) {
  const boardUrl = sanitizeColorImageAssetUrl(COLOR_COURSE_BOARD_URLS[courseId] || "");
  if (!boardUrl) return null;
  let cellIndex = 0;
  if (kind === "step") {
    const assetMatch = String(assetId || "").match(/_step(0[1-9]|1[0-4])$/i);
    const course = getColorCourseById(courseId);
    const stepIndex = course?.steps?.findIndex((step) => (
      step.diagramRequirement?.assetId === assetId ||
      (stepId && step.id === stepId)
    ));
    const resolvedStep = assetMatch ? Number(assetMatch[1]) : Number(stepIndex) + 1;
    if (!Number.isInteger(resolvedStep) || resolvedStep < 1 || resolvedStep > 14) return null;
    cellIndex = resolvedStep - 1;
  }
  const column = cellIndex % 4;
  const row = Math.floor(cellIndex / 4);
  return {
    boardUrl,
    cellIndex,
    column,
    row,
    positionX: COLOR_BOARD_POSITIONS[column],
    positionY: COLOR_BOARD_POSITIONS[row]
  };
}

function resolveColorImageAsset({ kind, courseId, assetId, stepId = "", url = "", altZh = "" } = {}) {
  const id = safeId(assetId || "");
  const normalizedKind = ["choice", "step", "gallery"].includes(kind) ? kind : "choice";
  const boardCell = resolveColorBoardCell({ kind: normalizedKind, courseId, assetId, stepId });
  const manifestAsset = (colorPlanetCatalog?.assetManifest?.assets || []).find((item) => (
    safeId(item.assetId || item.id) === id &&
    (!item.courseId || item.courseId === courseId) &&
    (!item.stepId || item.stepId === stepId)
  ));
  const resolvedUrl = boardCell?.boardUrl || sanitizeColorImageAssetUrl(url || manifestAsset?.url || manifestAsset?.path || "");
  return {
    kind: normalizedKind,
    courseId: safePlainText(courseId || "", 120),
    assetId: id,
    stepId: safePlainText(stepId || "", 120),
    url: resolvedUrl,
    altZh: safePlainText(altZh || manifestAsset?.altZh || "", 120),
    hasRealImage: Boolean(resolvedUrl),
    usesBoardSprite: Boolean(boardCell),
    boardUrl: boardCell?.boardUrl || "",
    cellIndex: boardCell?.cellIndex ?? null,
    cellColumn: boardCell?.column ?? null,
    cellRow: boardCell?.row ?? null,
    positionX: boardCell?.positionX ?? null,
    positionY: boardCell?.positionY ?? null
  };
}

function renderColorNeutralImageFallback(hidden = false) {
  return `
    <span class="color-board-fallback" ${hidden ? "hidden" : ""} aria-hidden="true">
      <svg viewBox="0 0 64 48" focusable="false"><path d="M17 31 26 22l7 7 6-6 8 8M18 36h28M21 14h22" /></svg>
    </span>
  `;
}

function renderColorImageFrame(options = {}) {
  const asset = resolveColorImageAsset(options);
  const data = `
    data-color-image-kind="${escapeHtml(asset.kind)}"
    data-color-course-id="${escapeHtml(asset.courseId)}"
    data-color-asset-id="${escapeHtml(asset.assetId)}"
    data-color-step-id="${escapeHtml(asset.stepId)}"
    data-has-real-image="${asset.hasRealImage ? "true" : "false"}"
    data-color-cell-index="${asset.cellIndex === null ? "" : asset.cellIndex}"
  `;
  return `
    <div class="color-image-frame color-image-frame-${escapeHtml(asset.kind)} ${asset.hasRealImage ? "has-real-image" : "is-empty"}" ${data} ${asset.hasRealImage ? "" : 'aria-hidden="true"'}>
      ${asset.usesBoardSprite
        ? `
          <span
            class="color-board-sprite"
            role="img"
            aria-label="${escapeHtml(asset.altZh)}"
            style="background-image: url('${escapeHtml(asset.boardUrl)}'); background-position: ${asset.positionX}% ${asset.positionY}%;"
          ></span>
          <img
            class="color-board-probe"
            data-color-board-probe
            src="${escapeHtml(asset.boardUrl)}"
            alt=""
            aria-hidden="true"
            decoding="async"
          />
          ${renderColorNeutralImageFallback(true)}
        `
        : asset.hasRealImage
          ? `<img src="${escapeHtml(asset.url)}" alt="${escapeHtml(asset.altZh)}" loading="lazy" decoding="async" />`
          : renderColorNeutralImageFallback(false)}
    </div>
  `;
}

function bindColorBoardImages() {
  document.addEventListener("load", (event) => {
    if (event.target?.matches?.("[data-color-board-probe]")) handleColorBoardProbeLoad(event.target);
  }, true);
  document.addEventListener("error", (event) => {
    if (event.target?.matches?.("[data-color-board-probe]")) handleColorBoardProbeError(event.target);
  }, true);
}

function setColorBoardFrameReady(probe, ready) {
  const frame = probe?.closest?.(".color-image-frame");
  if (!frame) return false;
  frame.dataset.hasRealImage = ready ? "true" : "false";
  frame.classList.toggle("has-real-image", ready);
  frame.classList.toggle("is-empty", !ready);
  if (ready) frame.removeAttribute?.("aria-hidden");
  else frame.setAttribute?.("aria-hidden", "true");
  const sprite = frame.querySelector?.(".color-board-sprite");
  const fallback = frame.querySelector?.(".color-board-fallback");
  if (sprite) sprite.hidden = !ready;
  if (fallback) fallback.hidden = ready;
  return true;
}

function handleColorBoardProbeLoad(probe) {
  return setColorBoardFrameReady(probe, true);
}

function handleColorBoardProbeError(probe) {
  return setColorBoardFrameReady(probe, false);
}

function openColorReferenceDb() {
  if (colorReferenceDbPromise) return colorReferenceDbPromise;
  colorReferenceDbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("浏览器无法保存参考图。"));
      return;
    }
    const request = indexedDB.open(COLOR_REFERENCE_DB_NAME, COLOR_REFERENCE_DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("images")) db.createObjectStore("images", { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("浏览器无法保存参考图。"));
  });
  return colorReferenceDbPromise;
}

async function saveColorReferenceImage(id, blob) {
  const db = await openColorReferenceDb();
  await new Promise((resolve, reject) => {
    const transaction = db.transaction("images", "readwrite");
    transaction.objectStore("images").put({ id, blob, savedAt: Date.now() });
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("参考图保存失败。"));
    transaction.onabort = () => reject(transaction.error || new Error("参考图保存失败。"));
  });
}

async function deleteColorReferenceImage(id) {
  if (!id) return;
  const db = await openColorReferenceDb();
  await new Promise((resolve, reject) => {
    const transaction = db.transaction("images", "readwrite");
    transaction.objectStore("images").delete(id);
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("参考图清理失败。"));
    transaction.onabort = () => reject(transaction.error || new Error("参考图清理失败。"));
  });
}

async function loadColorReferenceImage(id) {
  const db = await openColorReferenceDb();
  return new Promise((resolve, reject) => {
    const request = db.transaction("images", "readonly").objectStore("images").get(id);
    request.onsuccess = () => resolve(request.result?.blob || null);
    request.onerror = () => reject(request.error || new Error("参考图读取失败。"));
  });
}

function getColorReferenceImageUrl(id) {
  if (!id) return "";
  if (colorReferenceObjectUrls.has(id)) return colorReferenceObjectUrls.get(id);
  if (!colorReferenceLoadPending.has(id)) {
    colorReferenceLoadPending.add(id);
    loadColorReferenceImage(id).then((blob) => {
      if (blob) colorReferenceObjectUrls.set(id, URL.createObjectURL(blob));
    }).catch(() => {}).finally(() => {
      colorReferenceLoadPending.delete(id);
      renderColorWorkChoice();
      renderArtLesson();
    });
  }
  return "";
}

function resetColorReferenceDraft({ keepError = false } = {}) {
  if (colorReferenceDraft.previewUrl) URL.revokeObjectURL(colorReferenceDraft.previewUrl);
  const error = keepError ? colorReferenceDraft.error : "";
  colorReferenceDraft = { status: "idle", previewUrl: "", blob: null, mimeType: "", width: 0, height: 0, imageHash: "", error };
  renderColorWorkChoice();
}

async function decodeImageBlob(blob) {
  if (typeof createImageBitmap === "function") {
    const bitmap = await createImageBitmap(blob);
    return { source: bitmap, width: bitmap.width, height: bitmap.height, close: () => bitmap.close?.() };
  }
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob);
    const image = new Image();
    image.onload = () => resolve({ source: image, width: image.naturalWidth, height: image.naturalHeight, close: () => URL.revokeObjectURL(url) });
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("图片无法读取。"));
    };
    image.src = url;
  });
}

function canvasToJpegBlob(canvas) {
  return new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("图片压缩失败。")), "image/jpeg", 0.82));
}

async function compressColorReferenceFile(file) {
  if (!file || file.size > COLOR_REFERENCE_MAX_FILE_BYTES) throw new Error("图片不能超过10 MB。" );
  const accepted = new Set(["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"]);
  if (!accepted.has(String(file.type || "").toLowerCase())) throw new Error("请选择JPG、PNG、WebP或HEIC图片。" );
  let decoded;
  try {
    decoded = await decodeImageBlob(file);
  } catch (error) {
    if (/hei[cf]/i.test(file.type || file.name || "")) throw new Error("请将HEIC转为JPG，或使用截图。" );
    throw error;
  }
  try {
    const scale = Math.min(1, COLOR_REFERENCE_MAX_EDGE / Math.max(decoded.width, decoded.height));
    const width = Math.max(1, Math.round(decoded.width * scale));
    const height = Math.max(1, Math.round(decoded.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d", { alpha: false });
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, width, height);
    context.drawImage(decoded.source, 0, 0, width, height);
    const blob = await canvasToJpegBlob(canvas);
    const digest = await crypto.subtle.digest("SHA-256", await blob.arrayBuffer());
    const imageHash = [...new Uint8Array(digest)].map((value) => value.toString(16).padStart(2, "0")).join("");
    return { blob, mimeType: "image/jpeg", width, height, imageHash };
  } finally {
    decoded.close?.();
  }
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || "").split(",")[1] || "");
    reader.onerror = () => reject(reader.error || new Error("图片读取失败。"));
    reader.readAsDataURL(blob);
  });
}

function getGeneratedColorCourseByHash(imageHash) {
  return getGeneratedColorCourses().find((course) => course.imageHash === imageHash) || null;
}

async function selectColorReferenceFile(file) {
  colorReferenceDraft.status = "preparing";
  colorReferenceDraft.error = "";
  renderColorWorkChoice();
  try {
    const prepared = await compressColorReferenceFile(file);
    const existing = getGeneratedColorCourseByHash(prepared.imageHash);
    if (existing) {
      resetColorReferenceDraft();
      startColorCourse(existing.courseId);
      return true;
    }
    if (colorReferenceDraft.previewUrl) URL.revokeObjectURL(colorReferenceDraft.previewUrl);
    colorReferenceDraft = {
      status: "ready",
      previewUrl: URL.createObjectURL(prepared.blob),
      error: "",
      ...prepared
    };
    renderColorWorkChoice();
    return true;
  } catch (error) {
    colorReferenceDraft = { status: "error", previewUrl: "", blob: null, mimeType: "", width: 0, height: 0, imageHash: "", error: error?.message || "图片无法读取。" };
    renderColorWorkChoice();
    return false;
  }
}

function calculateA4PaperPlan(aspectRatio) {
  const ratio = Math.max(0.1, Math.min(10, Number(aspectRatio || 2 / 3)));
  const rawWidth = Math.sqrt(181.5 * ratio);
  const rawHeight = Math.sqrt(181.5 / ratio);
  const baseScale = Math.min(1, 17 / rawWidth, 25.7 / rawHeight);
  const makeVariant = (id, label, multiplier) => {
    const scale = Math.min(baseScale * multiplier, 17 / rawWidth, 25.7 / rawHeight);
    const widthCm = Math.round(rawWidth * scale * 10) / 10;
    const heightCm = Math.round(rawHeight * scale * 10) / 10;
    return {
      id,
      label,
      widthCm,
      heightCm,
      marginHorizontalCm: Math.round(((21 - widthCm) / 2) * 10) / 10,
      marginVerticalCm: Math.round(((29.7 - heightCm) / 2) * 10) / 10,
      marginLeftCm: Math.round(((21 - widthCm) / 2) * 10) / 10,
      marginRightCm: Math.round(((21 - widthCm) / 2) * 10) / 10,
      marginTopCm: Math.round(((29.7 - heightCm) / 2) * 10) / 10,
      marginBottomCm: Math.round(((29.7 - heightCm) / 2) * 10) / 10
    };
  };
  return {
    paper: "A4",
    widthCm: 21,
    heightCm: 29.7,
    targetAreaCm2: 181.5,
    selectedPreset: "recommended",
    variants: [
      makeVariant("small", "小", 0.9),
      makeVariant("recommended", "推荐", 1),
      makeVariant("large", "大", 1.1)
    ]
  };
}

function buildColorDraftGeometry(analysis = {}) {
  const overlays = analysis.overlays || {};
  const construction = analysis.construction || {};
  const readLayer = (source, name, limit = 12) => Array.isArray(source?.[name]) ? source[name].slice(0, limit) : [];
  const position = readLayer(overlays, "position", 20);
  const skeletonOverlay = readLayer(overlays, "skeleton", 20);
  const occlusionOverlay = readLayer(overlays, "occlusion", 20);
  const colorRegions = readLayer(overlays, "colorRegions", 20);
  const axes = readLayer(construction, "axes");
  const connections = readLayer(construction, "connections");
  const negativeSpaces = readLayer(construction, "negativeSpaces");
  const occlusionBreaks = readLayer(construction, "occlusionBreaks");
  const dimensionRelations = readLayer(construction, "dimensionRelations");
  const draftContours = readLayer(construction, "draftContours");
  // The closed-line stage may include bounded anatomical and plane contours
  // in addition to the seven outer silhouettes.  Keep those marks available
  // to the renderer so the learner sees a complete, traceable drawing rather
  // than an icon-like silhouette.
  const closedContours = readLayer(construction, "closedContours", 20);
  // Keep the traced internal structure lines separate from the closed outer
  // contours.  The process board uses them in steps 6–13 so a complete draft
  // teaches face planes, joins and cross-contours instead of showing only a
  // handful of silhouette arcs.
  const closedContourSignatures = new Set(closedContours.map(colorDraftGeometrySignature).filter(Boolean));
  const lineartDetails = readLayer(overlays, "lineart", 40).filter((item) => {
    const signature = colorDraftGeometrySignature(item);
    return signature && !closedContourSignatures.has(signature);
  });
  const modificationMarks = readLayer(construction, "modificationMarks");
  const repairMarks = readLayer(construction, "repairMarks");
  return {
    position,
    skeleton: skeletonOverlay.concat(axes).slice(0, 20),
    occlusion: occlusionOverlay.concat(occlusionBreaks).slice(0, 20),
    draft: draftContours.concat(connections).slice(0, 20),
    lineart: closedContours,
    lineartDetails: lineartDetails.slice(0, 20),
    colorRegions,
    axes,
    connections,
    negativeSpaces,
    occlusionBreaks,
    dimensionRelations,
    draftContours,
    closedContours,
    modificationMarks,
    repairMarks,
    lineHierarchy: construction.lineHierarchy || { outer: 1, structure: 0.72, guide: 0.42 }
  };
}

function colorDraftGeometrySignature(item) {
  if (!item || typeof item !== "object") return "";
  const type = String(item.type || "");
  const number = (value) => {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed.toFixed(2) : "";
  };
  if (type === "rect") return `${type}:${["x", "y", "width", "height"].map((key) => number(item[key])).join(",")}`;
  if (type === "ellipse") return `${type}:${["cx", "cy", "rx", "ry"].map((key) => number(item[key])).join(",")}`;
  if (type === "line") {
    const points = [[number(item.x1), number(item.y1)], [number(item.x2), number(item.y2)]].sort((a, b) => a.join(",").localeCompare(b.join(",")));
    return `${type}:${points.map((point) => point.join(",")).join(";")}`;
  }
  if (!["polyline", "polygon"].includes(type) || !Array.isArray(item.points) || !item.points.length) return "";
  const points = item.points.map((pair) => [number(pair?.[0]), number(pair?.[1])]);
  if (points.some((pair) => pair.some((value) => !value))) return "";
  const serial = (list) => list.map((pair) => pair.join(",")).join(";");
  const candidates = [points, [...points].reverse()];
  if (type === "polygon") {
    candidates.length = 0;
    for (const sequence of [points, [...points].reverse()]) {
      for (let index = 0; index < sequence.length; index += 1) candidates.push(sequence.slice(index).concat(sequence.slice(0, index)));
    }
  }
  return `${type}:${candidates.map(serial).sort()[0]}`;
}

function colorDraftGeometryOverlap(first, second) {
  const left = new Set((Array.isArray(first) ? first : []).map(colorDraftGeometrySignature).filter(Boolean));
  return (Array.isArray(second) ? second : []).some((item) => left.has(colorDraftGeometrySignature(item)));
}

function colorDraftItemPoints(item) {
  if (!item || typeof item !== "object") return [];
  const type = item.type;
  if (type === "line") return [[item.x1, item.y1], [item.x2, item.y2]];
  if (type === "polyline" || type === "polygon") return Array.isArray(item.points) ? item.points : [];
  if (type === "rect") {
    const { x, y, width, height } = item;
    return [[x, y], [Number(x) + Number(width), y], [Number(x) + Number(width), Number(y) + Number(height)], [x, Number(y) + Number(height)]];
  }
  if (type === "ellipse") {
    const { cx, cy, rx, ry } = item;
    return [[Number(cx) - Number(rx), cy], [Number(cx) + Number(rx), cy], [cx, Number(cy) - Number(ry)], [cx, Number(cy) + Number(ry)]];
  }
  return [];
}

function colorDraftPointInBBox(point, bbox, margin = 0) {
  if (!Array.isArray(point) || point.length !== 2 || !Array.isArray(bbox) || bbox.length !== 4) return false;
  const [x, y, bx, by, width, height] = [Number(point[0]), Number(point[1]), Number(bbox[0]), Number(bbox[1]), Number(bbox[2]), Number(bbox[3])];
  if (![x, y, bx, by, width, height].every(Number.isFinite)) return false;
  return bx - margin <= x && x <= bx + width + margin && by - margin <= y && y <= by + height + margin;
}

function colorDraftContourTurns(item) {
  const points = colorDraftItemPoints(item);
  if (points.length < 3) return 0;
  let turns = 0;
  for (let index = 1; index < points.length - 1; index += 1) {
    const ax = Number(points[index][0]) - Number(points[index - 1][0]);
    const ay = Number(points[index][1]) - Number(points[index - 1][1]);
    const bx = Number(points[index + 1][0]) - Number(points[index][0]);
    const by = Number(points[index + 1][1]) - Number(points[index][1]);
    if ([ax, ay, bx, by].every(Number.isFinite) && Math.abs(ax * by - ay * bx) >= 1) turns += 1;
  }
  return turns;
}

function colorDraftContourSupportsBBox(item, bbox) {
  const points = colorDraftItemPoints(item);
  if (points.length < 8 || colorDraftContourTurns(item) < 3) return false;
  const inside = points.filter((point) => colorDraftPointInBBox(point, bbox, 32)).length;
  return inside >= Math.max(4, Math.floor(points.length / 2));
}

function colorDraftObjectContour(item, objectId, bbox) {
  if (colorDraftOwnership(item) !== objectId || !["polyline", "polygon"].includes(item?.type)) return false;
  return colorDraftContourSupportsBBox(item, bbox);
}

function colorDraftOwnership(item) {
  if (!item || typeof item !== "object") return "";
  const normalize = (value) => safeOptionalId(String(value || "").toLowerCase()).slice(0, 40);
  const objectId = normalize(item.objectId);
  const subjectId = normalize(item.subjectId);
  return objectId && subjectId && objectId !== subjectId ? "" : objectId || subjectId;
}

function colorDraftRelatedObjectIds(item) {
  if (!item || typeof item !== "object") return [];
  const normalizeList = (value) => Array.isArray(value) ? value.map((item) => safeOptionalId(String(item || "").toLowerCase()).slice(0, 40)).filter(Boolean) : [];
  const objectIds = normalizeList(item.relatedObjectIds);
  const subjectIds = normalizeList(item.relatedSubjectIds);
  if (objectIds.length && subjectIds.length && objectIds.join("|") !== subjectIds.join("|")) return [];
  return [...new Set(objectIds.length ? objectIds : subjectIds)];
}

function colorDraftNearbyObjectIds(point, objects, margin = 64) {
  return objects.filter((item) => colorDraftPointInBBox(point, item.bbox, margin)).map((item) => item.id);
}

function colorDraftItemEndpoints(item) {
  const points = colorDraftItemPoints(item);
  return points.length >= 2 ? [points[0], points[points.length - 1]] : [];
}

function colorDraftStructureLine(items, objectId) {
  return items.some((item) => colorDraftOwnership(item) === objectId
    && ["line", "polyline", "polygon"].includes(item?.type)
    && colorDraftItemPoints(item).length >= 2
    && /轴|骨架|结构|中心|转折|体块|比例|姿态|关节|连接|轮廓/u.test(String(item.labelZh || "")));
}

function colorDraftConnectionIsReal(item, objects) {
  const endpoints = colorDraftItemEndpoints(item);
  const related = colorDraftRelatedObjectIds(item);
  if (!["line", "polyline", "polygon"].includes(item?.type) || endpoints.length !== 2 || JSON.stringify(endpoints[0]) === JSON.stringify(endpoints[1]) || related.length < 2) return false;
  const firstIds = colorDraftNearbyObjectIds(endpoints[0], objects);
  const secondIds = colorDraftNearbyObjectIds(endpoints[1], objects);
  return firstIds.some((firstId) => secondIds.some((secondId) => firstId !== secondId && related.includes(firstId) && related.includes(secondId)));
}

function colorDraftNegativeSpaceIsSemantic(item, objects, multiSubject = false) {
  const points = colorDraftItemPoints(item);
  const related = colorDraftRelatedObjectIds(item);
  if (!/负空间|间距|空隙|留白|空白|间隔|边缘/u.test(String(item?.labelZh || "")) || points.length < 3 || !related.length || (multiSubject && related.length < 2)) return false;
  return related.every((objectId) => {
    const object = objects.find((item) => item.id === objectId);
    return object && points.every((point) => colorDraftPointInBBox(point, object.bbox, 64));
  });
}

function colorDraftOcclusionBreakIsSemantic(item, objects, multiSubject = false) {
  const endpoints = colorDraftItemEndpoints(item);
  const related = colorDraftRelatedObjectIds(item);
  if (!/遮挡|被挡|断线|断开|覆盖|交界|前后/u.test(String(item?.labelZh || "")) || endpoints.length !== 2 || JSON.stringify(endpoints[0]) === JSON.stringify(endpoints[1]) || (multiSubject && !related.length)) return false;
  const scoped = related.length ? objects.filter((object) => related.includes(object.id)) : objects;
  return endpoints.every((endpoint) => colorDraftNearbyObjectIds(endpoint, scoped).length > 0);
}

function hasProfessionalColorDraftGeometry(analysis = {}) {
  const overlays = analysis.overlays || {};
  const construction = analysis.construction || {};
  const overlayLayers = ["position", "skeleton", "occlusion", "lineart", "colorRegions"];
  const constructionLayers = ["axes", "connections", "negativeSpaces", "occlusionBreaks", "dimensionRelations", "draftContours", "closedContours", "modificationMarks", "repairMarks"];
  if (!overlayLayers.every((layer) => Array.isArray(overlays[layer])) || !constructionLayers.every((layer) => Array.isArray(construction[layer]))) return false;
  const lineart = overlays.lineart;
  const skeleton = overlays.skeleton;
  const lineartTurns = lineart.filter((item) => ["polyline", "polygon"].includes(item?.type) && Array.isArray(item.points) && item.points.length >= 4);
  const objects = (analysis.objects || []).slice(0, 12).filter((item) => item && item.id && item.primitive === "polygon" && Array.isArray(item.bbox) && item.bbox.length === 4);
  const objectCount = Math.max(1, Math.min(12, objects.length));
  const hierarchy = construction.lineHierarchy || {};
  const draftContours = construction.draftContours;
  const closedContours = construction.closedContours;
  const dimensionLabels = construction.dimensionRelations.filter((item) => String(item?.labelZh || "").trim());
  const draftTurns = draftContours.filter((item) => ["polyline", "polygon"].includes(item?.type) && Array.isArray(item.points) && item.points.length >= 3 && JSON.stringify(item.points[0]) !== JSON.stringify(item.points[item.points.length - 1]));
  const closedTurns = closedContours.filter((item) => ["polyline", "polygon"].includes(item?.type) && Array.isArray(item.points) && item.points.length >= 4 && JSON.stringify(item.points[0]) === JSON.stringify(item.points[item.points.length - 1]));
  const stagePointCounts = [skeleton, draftContours, closedContours].map((items) => Math.max(0, ...(items || []).map((item) => colorDraftItemPoints(item).length)));
  const objectRecords = objects.map((item) => ({ id: safeId(String(item.id).toLowerCase()).slice(0, 40), bbox: item.bbox }));
  const structureLayers = [...(construction.axes || []), ...(construction.connections || [])];
  const contourLayers = [...lineart, ...draftContours, ...closedContours];
  const objectContoursReady = objectRecords.every((object) => contourLayers.some((item) => colorDraftOwnership(item) === object.id && colorDraftContourSupportsBBox(item, object.bbox)) && colorDraftStructureLine(structureLayers, object.id));
  const objectStageContoursReady = objectRecords.every((object) => {
    const stages = [skeleton, draftContours, closedContours].map((items) => (items || []).filter((item) => colorDraftObjectContour(item, object.id, object.bbox)));
    const counts = stages.map((items) => Math.max(0, ...items.map((item) => colorDraftItemPoints(item).length)));
    return stages.every((items) => items.length > 0) && counts[0] < counts[1] && counts[1] < counts[2];
  });
  const multiSubject = objectCount > 1;
  const semanticConstructionReady = multiSubject
    ? construction.connections.filter((item) => colorDraftConnectionIsReal(item, objectRecords)).length >= 2
      && construction.negativeSpaces.some((item) => colorDraftNegativeSpaceIsSemantic(item, objectRecords, true))
      && construction.occlusionBreaks.some((item) => colorDraftOcclusionBreakIsSemantic(item, objectRecords, true))
    : construction.negativeSpaces.some((item) => colorDraftNegativeSpaceIsSemantic(item, objectRecords))
      && (!construction.occlusionBreaks.length || construction.occlusionBreaks.some((item) => colorDraftOcclusionBreakIsSemantic(item, objectRecords)));
  return lineart.length >= Math.max(4, objectCount * 2)
    && lineartTurns.length >= 1
    && overlays.position.length >= 1
    && overlays.colorRegions.length >= 1
    && skeleton.length >= 1
    && draftContours.length >= 3
    && closedContours.length >= 4
    && draftTurns.length >= 1
    && closedTurns.length >= 1
    && !colorDraftGeometryOverlap(skeleton, draftContours)
    && !colorDraftGeometryOverlap(skeleton, closedContours)
    && !colorDraftGeometryOverlap(draftContours, closedContours)
    && !colorDraftGeometryOverlap(lineart, skeleton)
    && objectContoursReady
    && objectStageContoursReady
    && stagePointCounts[0] < stagePointCounts[1] && stagePointCounts[1] < stagePointCounts[2]
    && semanticConstructionReady
    && construction.axes.length >= Math.max(1, Math.min(4, objectCount))
    && construction.connections.length >= 1
    && construction.negativeSpaces.length >= 1
    && construction.modificationMarks.length >= 1 && construction.modificationMarks.length <= 3
    && construction.repairMarks.length >= 1 && construction.repairMarks.length <= 3
    && (objectCount < 2 || construction.occlusionBreaks.length >= 1)
    && dimensionLabels.length >= 2
    && ["outer", "structure", "guide"].every((key) => Number.isFinite(Number(hierarchy[key])))
    && Number(hierarchy.outer) > Number(hierarchy.structure) && Number(hierarchy.structure) > Number(hierarchy.guide);
}

function colorStructureCheckToken(geometry, order) {
  const requirement = COLOR_STRUCTURE_STEP_REQUIREMENTS[Number(order)];
  if (!requirement || !geometry || typeof geometry !== "object") return "";
  const layerCount = Array.isArray(geometry[requirement.layer]) ? geometry[requirement.layer].length : 0;
  const counts = requirement.required.map((key) => Array.isArray(geometry[key]) ? geometry[key].length : 0);
  if (layerCount < 1 || counts.some((count) => count < 1)) return "";
  return `color-structure-v1:${Number(order)}:${layerCount}:${counts.join(",")}`;
}

function colorStructureGateReason(course, step) {
  const order = Number(step?.order || 0);
  if (!course?.generatedFromReference || !COLOR_STRUCTURE_STEP_REQUIREMENTS[order]) return "";
  const missing = COLOR_STRUCTURE_REQUIRED_FIELDS.filter((field) => {
    const value = step?.[field];
    return field === "evidence" ? !Array.isArray(value) || value.length === 0 : !String(value || "").trim();
  });
  if (missing.length) return `缺少结构教学字段：${missing.join("、")}`;
  const expectedToken = colorStructureCheckToken(step.stageLayers, order);
  if (!expectedToken || step.structureCheckToken !== expectedToken) return "结构层证据不完整，需退回视觉复核";
  return "";
}

function buildGeneratedColorSteps(analysis, paperPlan = calculateA4PaperPlan(analysis.aspectRatio)) {
  const objects = (analysis.objects || []).slice(0, 4);
  const draftGeometry = buildColorDraftGeometry(analysis);
  const labels = objects.map((item) => item.labelZh).filter(Boolean);
  const backToFront = [...objects].sort((a, b) => Number(a.depth || 0) - Number(b.depth || 0)).map((item) => item.labelZh);
  // Step 1 is a real choice gate: only targets with at least one usable
  // candidate may be required.  Invalid/stub targets stay out of the student
  // route instead of creating an impossible selection or a false completion.
  const paletteTargets = (analysis.paletteTargets || []).filter((target) => target?.id && Array.isArray(target.candidates) && target.candidates.some((candidate) => candidate?.code));
  const targetIds = paletteTargets.map((item) => item.id).filter(Boolean);
  const targetText = (item) => `${item.roleZh || ""} ${item.targetColorZh || ""}`;
  const idsMatching = (pattern) => paletteTargets.filter((item) => pattern.test(targetText(item))).map((item) => item.id).filter(Boolean);
  const uniqueIds = (ids) => [...new Set(ids.filter((id) => targetIds.includes(id)))];
  const backgroundIds = idsMatching(/背景|地面|天空|水面|海面|云朵/);
  const outlineIds = idsMatching(/描边|线稿|轮廓|黑色|黑|眼|鼻|嘴/);
  const shadowIds = idsMatching(/阴影|暗部|深色|接触影|高光|水花|修补/);
  const detailIds = uniqueIds([...outlineIds, ...idsMatching(/细节|格纹|分隔|装饰/) ]);
  const mainIds = targetIds.filter((id) => !backgroundIds.includes(id) && !outlineIds.includes(id) && !shadowIds.includes(id));
  const localIds = mainIds.length ? mainIds : targetIds.filter((id) => !backgroundIds.includes(id) && !outlineIds.includes(id));
  const foregroundAndBackgroundIds = uniqueIds([...localIds, ...backgroundIds]);
  const allIds = uniqueIds(targetIds);
  const paper = paperPlan.variants.find((item) => item.id === "recommended") || paperPlan.variants[0];
  const cm = (value) => Number(value || 0).toFixed(1);
  const boardDimensions = [
    { id: "paper-size", kind: "size", labelZh: `画面 ${cm(paper?.widthCm)} × ${cm(paper?.heightCm)} cm` },
    { id: "paper-margins", kind: "margins", labelZh: `留白 左/右 ${cm(paper?.marginLeftCm ?? paper?.marginHorizontalCm)} cm · 上/下 ${cm(paper?.marginTopCm ?? paper?.marginVerticalCm)} cm` }
  ];
  const stepDimensions = [
    boardDimensions,
    [
      ...boardDimensions,
      { id: "center-line", kind: "position", labelZh: "中心线" },
      { id: "top-bottom", kind: "position", labelZh: "最高点 / 最低点" }
    ],
    [...boardDimensions, { id: "long-short-axis", kind: "relation", labelZh: "长轴方向与主体朝向一致" }],
    [...boardDimensions, { id: "negative-space", kind: "spacing", labelZh: "主体间负空间保持可见" }],
    [...boardDimensions, { id: "edge-spacing", kind: "spacing", labelZh: "外轮廓距画面边缘留白" }]
  ];
  const structureGuidance = {
    4: { target: "建立主体大形与中轴", observableChange: "新增体块、长短轴和主体连接，未新增装饰。", whyItMatters: "为比例、遮挡和后续轮廓提供同一坐标基准。", failureSignal: "主体宽高失衡或中轴偏离重心。", returnTo: "reference_step_03" },
    5: { target: "厘清前后关系与负形", observableChange: "新增遮挡断线和主体间负空间，后景线段被断开。", whyItMatters: "避免把前后对象画成一团互相穿透的轮廓。", failureSignal: "被挡线仍贯穿前景或空隙挤成细缝。", returnTo: "reference_step_04" },
    6: { target: "从体块推进到完整浅稿", observableChange: "连接体块并补主要轮廓，保留轻结构线和可修改余地。", whyItMatters: "让每条浅稿轮廓都能追溯到前一步结构。", failureSignal: "轮廓突然变形、结构线消失或细节先于大形。", returnTo: "reference_step_05" },
    7: { target: "完成一次主动比例修改", observableChange: "保留错误线、擦除方向和修正线三层关系。", whyItMatters: "把比例修正变成可复核的学习动作，而不是抹掉错误。", failureSignal: "只剩漂亮新线，无法判断原错误和修改理由。", returnTo: "reference_step_06" },
    8: { target: "从浅稿筛选闭合轮廓", observableChange: "外轮廓加重，内结构减轻，遮挡处断线且不穿透。", whyItMatters: "完成线面转换，同时保留体积、接触和前后层次。", failureSignal: "闭合线自交、遮挡处穿线或线重没有主次。", returnTo: "reference_step_07" }
  };
  const definitions = [
    { actions: ["逐组比较实体笔，点选最终使用的色号。", "把已选画笔按使用顺序排好。"], colors: allIds, boardMode: "reference", stageMode: "paper", stageLayer: "paper" },
    { actions: ["在A4纸上轻轻画出推荐边界。", "确认四边留白后再进入下一步。"], boardMode: "frame", stageMode: "paper", dimensions: stepDimensions[0] },
    { actions: [`标出${labels.slice(0, 3).join("、") || "主要对象"}的最高、最低、最左和最右位置。`], overlay: "position", boardMode: "position", stageMode: "paper", dimensions: stepDimensions[1], stageLayer: "position" },
    { actions: [`用${objects.map((item) => ({ ellipse: "椭圆", rect: "方形", polygon: "多边形" }[item.primitive] || "基本形")).join("、") || "基本形"}概括主体。`, "补长短轴和连接线，暂不补细节。"], overlay: "skeleton", boardMode: "skeleton", stageMode: "skeleton", dimensions: stepDimensions[2], stageLayer: "skeleton" },
    { actions: [`按${backToFront.join("→") || "后景→主体→前景"}标出前后关系。`, "擦掉被挡住的线段，保留负空间。"], overlay: "occlusion", boardMode: "occlusion", stageMode: "draft", dimensions: stepDimensions[3], stageLayer: "occlusion" },
    { actions: ["连接基本形，补全云朵、配件和主要轮廓。", "线条保持浅蓝，留出可修改空间。"], overlay: "lineart", boardMode: "draft", stageMode: "draft", dimensions: stepDimensions[4], stageLayer: "draft" },
    { actions: ["只改标出的1–3处比例或间距。", "擦掉错误线，再向正确方向移动。"], overlay: "lineart", boardMode: "draft", stageMode: "draft", dimensions: stepDimensions[4], stageLayer: "draft", correctionMarks: true },
    { actions: ["沿外轮廓分段勾线并闭合缺口。", "遮挡处不穿线，区域先留白。"], overlay: "lineart", colors: [], processColors: [], boardMode: "lineart", stageMode: "lineart", stageLayer: "lineart" },
    { actions: ["先完成主体大色块。", "已确认的描边色不重复选择。"], overlay: "colorRegions", colors: localIds, processColors: localIds, boardMode: "flatColor", stageMode: "flatColor", stageLayer: "flatColor" },
    { actions: ["再加入天空、水面和配件色区。", "已完成区域不重复覆盖。"], overlay: "colorRegions", colors: backgroundIds, processColors: foregroundAndBackgroundIds, boardMode: "flatColor", stageMode: "flatColor", stageLayer: "flatColor" },
    { actions: [`根据${analysis.lightingDirectionZh || "原图光线"}补充2–4处暗部。`, "高光用小白点，不能盖住轮廓。"], overlay: "colorRegions", colors: shadowIds, processColors: allIds, boardMode: "details", stageMode: "details", stageLayer: "details" },
    { actions: ["等待颜色完全干燥。", "补白点、断线和越界处，停止反复覆盖。"], processColors: allIds, boardMode: "repair", stageMode: "details" },
    { actions: ["把完成过程板与参考图并排观察。", "说出一处最满意的处理和一处下次要调整的地方。"], processColors: allIds, boardMode: "review", stageMode: "final" }
  ];
  return COLOR_REFERENCE_STEP_TITLES.map((titleZh, index) => {
    const order = index + 1;
    const structure = structureGuidance[order];
    const structureCheckToken = structure ? colorStructureCheckToken(draftGeometry, order) : "";
    const evidence = structure && analysis.imageHash && structureCheckToken
      ? [`image_hash:${analysis.imageHash}`, `geometry_token:${structureCheckToken}`]
      : [];
    return {
      id: `reference_step_${String(order).padStart(2, "0")}`,
      order,
      titleZh,
    studentVoiceZh: definitions[index].actions[0],
    actionsZh: definitions[index].actions,
    colorTargetIds: definitions[index].colors || [],
    // Colour choices are made once in step 1.  Steps 9–11 show the active
    // region and confirmed code as a summary instead of asking the student to
    // re-select an already confirmed marker.
    requiredColorTargetIds: index === 0 ? (definitions[index].colors || []) : [],
    processColorTargetIds: definitions[index].processColors || [],
    boardMode: definitions[index].boardMode || "",
    stageMode: definitions[index].stageMode || "paper",
    stageLayer: definitions[index].stageLayer || definitions[index].boardMode || "paper",
    stageLayers: draftGeometry,
    correctionMarks: Boolean(definitions[index].correctionMarks),
    processBoard: index >= 1,
    referenceVisible: index === 0 || index === 12,
    dimensionAnnotations: definitions[index].dimensions || [],
    overlayLayer: definitions[index].overlay || "",
    structureCheckToken,
    target: structure?.target || "",
    observableChange: structure?.observableChange || "",
    whyItMatters: structure?.whyItMatters || "",
    failureSignal: structure?.failureSignal || "",
    returnTo: structure?.returnTo || "",
    evidence,
    completionStandardZh: [
      "每个主体的中心、边界和留白已标出。",
      "长短轴方向与主体朝向一致，基本形连接清楚。",
      "被挡线段已擦除，主体间负空间没有挤成一条缝。",
      "主要轮廓、配件和前后关系齐全，仍保留浅线层级。",
      "只修正标出的比例或间距，错误线已擦掉。",
      "外轮廓闭合，遮挡处不穿线。"
    ][index - 2] || (index === 10 ? "暗部和高光控制在少量重点处。" : "")
    };
  });
}

function buildGeneratedColorCourse(analysis, draft) {
  const courseId = `color-reference-${analysis.imageHash.slice(0, 16)}`;
  const referenceImageId = `reference-${analysis.imageHash.slice(0, 24)}`;
  const draftGeometry = buildColorDraftGeometry(analysis);
  const referenceAnalysis = structuredCloneSafe(analysis);
  const paperPlan = calculateA4PaperPlan(analysis.aspectRatio);
  referenceAnalysis.draftGeometry = draftGeometry;
  return {
    courseId,
    generatedFromReference: true,
    imageHash: analysis.imageHash,
    referenceImageId,
    titleZh: safePlainText(analysis.titleZh || "参考图课程", 24),
    choiceCardZh: "参考图课程",
    sourceImage: { width: draft.width, height: draft.height, mimeType: draft.mimeType },
    paperPlan,
    referenceAnalysis,
    // A fixture carrying an explicit professionalEvidence gate must not leak
    // into the student route while it is still FAIL.  Provider responses that
    // do not carry this internal evidence object retain the normal geometry
    // gate and are handled by the same strict server validation.
    professionalReady: (!analysis.professionalEvidence || analysis.professionalEvidence.status === "PASS")
      && hasProfessionalColorDraftGeometry(analysis),
    paletteTargets: structuredCloneSafe(analysis.paletteTargets || []),
    palette: (analysis.paletteTargets || []).map((target) => ({
      code: target.candidates?.[0]?.code || "",
      nameZh: target.candidates?.[0]?.nameZh || "",
      roleZh: target.roleZh || target.targetColorZh || ""
    })).filter((item) => item.code),
    materials: ["pencil", "eraser", "markers", "art_paper", "reference"],
    steps: buildGeneratedColorSteps(analysis, paperPlan),
    createdAt: new Date().toISOString()
  };
}

function canRenderGeneratedProcessBoard(course) {
  if (!course?.generatedFromReference || !Array.isArray(course.steps) || course.steps.length !== 13) return false;
  const analysis = course.referenceAnalysis || {};
  const hasObjectGeometry = Array.isArray(analysis.objects) && analysis.objects.some((item) => {
    const bbox = item?.bbox;
    return Array.isArray(bbox) && bbox.length === 4 && Number(bbox[2]) > 0 && Number(bbox[3]) > 0;
  });
  const hasPalette = Array.isArray(course.paletteTargets) && course.paletteTargets.some((target) => target?.id && Array.isArray(target.candidates) && target.candidates.some((candidate) => candidate?.code));
  const hasA4 = Array.isArray(course.paperPlan?.variants) && course.paperPlan.variants.length > 0;
  const hasIndependentSteps = course.steps.slice(1, 12).every((step) => step.processBoard === true && step.referenceVisible === false && step.boardMode);
  return hasObjectGeometry && hasPalette && hasA4 && hasIndependentSteps && course.professionalReady === true;
}

function formatColorReferenceError(error) {
  const stage = typeof error === "object" ? String(error.stage || "") : "";
  const rawRequestId = typeof error === "object" ? String(error.requestId || error.traceId || "") : "";
  const requestId = /^[A-Za-z0-9_-]{1,80}$/.test(rawRequestId) ? ` 错误编号：${rawRequestId}` : "";
  const message = typeof error === "string" ? error : String(error?.error || error?.message || "");
  const modelUnavailableMessage = /区域|region|available in your region|available in this region/i.test(message)
    ? "当前模型在 OpenRouter 所在区域不可用，请在 OpenRouter 选择可用的模型路由后重试。"
    : "当前模型不支持最高推理，请选择高或更低推理强度后重试。";
  const stageMessages = {
    auth: "参考图分析授权不可用，请稍后重试或联系管理员。",
    quota_or_permission: "参考图分析额度或权限受限，请稍后重试或联系管理员。",
    model_unavailable: modelUnavailableMessage,
    provider_call: "参考图分析服务暂时不可用，请稍后重试。",
    network: "参考图分析服务连接失败，请检查网络后重试。",
    timeout: "参考图分析超时，请重试。",
    response_empty: "模型没有返回分析内容，请重试。",
    response_truncated: "参考图分析被模型截断，请重试。",
    json_parse: "参考图分析结果格式异常，请重试。",
    schema_validate: message || "参考图分析结果不完整，请重试。",
    course_write: "课程保存失败，参考图仍保留，请重试。",
    input: message || "参考图请求格式不正确，请重新选择图片。"
  };
  return `${stageMessages[stage] || message || "参考图分析失败，请重试。"}${requestId}`;
}

async function generateColorReferenceCourse() {
  if (colorReferenceDraft.status !== "ready" || !colorReferenceDraft.blob) return false;
  const existing = getGeneratedColorCourseByHash(colorReferenceDraft.imageHash);
  if (existing) {
    resetColorReferenceDraft();
    return startColorCourse(existing.courseId);
  }
  const clientTraceId = `color-client-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const colorState = getColorPlanetState();
  const previousColorState = {
    generatedCourses: colorState.generatedCourses.slice(),
    selectedCourseId: colorState.selectedCourseId,
    activeCourseId: colorState.activeCourseId,
    courseUi: structuredCloneSafe(colorState.courseUi)
  };
  let persistedImageId = "";
  let objectUrl = "";
  let courseWriteStarted = false;
  let committed = false;
  colorReferenceDraft.status = "analyzing";
  colorReferenceDraft.error = "";
  renderColorWorkChoice();
  try {
    const settings = getColorPlanetState().referenceSettings;
    const body = JSON.stringify({
      schemaVersion: COLOR_REFERENCE_REQUEST_SCHEMA,
      analysisProfile: {
        modelTier: settings.modelTier,
        reasoningEffort: settings.reasoningEffort
      },
      image: {
        mimeType: colorReferenceDraft.mimeType,
        dataBase64: await blobToBase64(colorReferenceDraft.blob)
      }
    });
    let responseData = null;
    let lastError = null;
    for (const endpoint of getAIEndpoints("/api/color-course/analyze")) {
      try {
        const response = await fetchWithTimeout(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Client-Trace-Id": clientTraceId },
          body
        }, AI_TIMEOUTS.colorReference, { promptOnUnauthorized: false });
        const data = await response.json().catch(() => null);
        if (!response.ok || !data?.ok) {
          lastError = data || new Error(`参考图分析服务返回 ${response.status}`);
          break;
        }
        responseData = data;
        break;
      } catch (error) {
        lastError = error;
      }
    }
    if (!responseData?.analysis || responseData.analysis.schemaVersion !== COLOR_REFERENCE_ANALYSIS_SCHEMA) {
      const error = new Error(typeof lastError?.error === "string" ? lastError.error : lastError?.message || "参考图分析失败，请重试。" );
      if (lastError && typeof lastError === "object") Object.assign(error, lastError);
      error.requestId ||= clientTraceId;
      throw error;
    }
    if (responseData.analysis.imageHash !== colorReferenceDraft.imageHash) throw new Error("参考图校验失败，请重新选择图片。" );
    const course = buildGeneratedColorCourse(responseData.analysis, colorReferenceDraft);
    if (!canRenderGeneratedProcessBoard(course)) {
      const error = new Error("独立过程板生成失败，请换一张主体和边界更清晰的图片。" );
      error.stage = "schema_validate";
      throw error;
    }
    course.analysisProfile = {
      modelTier: responseData.meta?.modelTier || settings.modelTier,
      reasoningEffort: responseData.meta?.reasoningEffort || settings.reasoningEffort
    };
    courseWriteStarted = true;
    await saveColorReferenceImage(course.referenceImageId, colorReferenceDraft.blob);
    persistedImageId = course.referenceImageId;
    objectUrl = URL.createObjectURL(colorReferenceDraft.blob);
    colorReferenceObjectUrls.set(course.referenceImageId, objectUrl);
    colorState.generatedCourses.unshift(course);
    colorState.selectedCourseId = course.courseId;
    colorState.activeCourseId = course.courseId;
    colorState.courseUi[course.courseId] = { currentStepIndex: 0, overlayVisible: true };
    saveState();
    committed = true;
    resetColorReferenceDraft();
    startColorCourse(course.courseId);
    return true;
  } catch (error) {
    if (!error?.stage && courseWriteStarted) {
      const wrapped = new Error(error?.message || "课程保存失败。" );
      Object.assign(wrapped, error);
      wrapped.stage = "course_write";
      error = wrapped;
    }
    if (!committed) {
      colorState.generatedCourses = previousColorState.generatedCourses;
      colorState.selectedCourseId = previousColorState.selectedCourseId;
      colorState.activeCourseId = previousColorState.activeCourseId;
      colorState.courseUi = previousColorState.courseUi;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
        colorReferenceObjectUrls.delete(persistedImageId);
      }
      if (persistedImageId) await deleteColorReferenceImage(persistedImageId).catch(() => {});
      try { saveState(); } catch {}
    }
    colorReferenceDraft.status = "ready";
    colorReferenceDraft.error = formatColorReferenceError(error);
    renderColorWorkChoice();
    return false;
  }
}

function setColorReferenceSetting(key, value) {
  const allowed = key === "modelTier" ? ["luna", "terra"] : ["low", "medium", "high", "max"];
  if (!allowed.includes(value)) return;
  getColorPlanetState().referenceSettings[key] = value;
  saveState();
  renderColorWorkChoice();
}

function renderColorReferenceUpload() {
  const draft = colorReferenceDraft;
  const busy = draft.status === "preparing" || draft.status === "analyzing";
  const settings = getColorPlanetState().referenceSettings;
  return `
    <article class="surface color-reference-uploader ${draft.previewUrl ? "has-preview" : ""}" data-color-reference-dropzone aria-busy="${busy ? "true" : "false"}">
      ${draft.previewUrl ? `
        <div class="color-reference-preview">
          <img src="${escapeHtml(draft.previewUrl)}" alt="待生成课程的参考图" />
          <button class="color-reference-clear" data-color-reference-clear type="button" aria-label="删除参考图">×</button>
        </div>
      ` : `
        <label class="color-reference-pick">
          <input data-color-reference-input type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif" ${busy ? "disabled" : ""} />
          <span>${draft.status === "preparing" ? "正在读取" : "拖入图片或点击选择"}</span>
        </label>
        <small>JPG、PNG、WebP、HEIC｜不超过10 MB</small>
      `}
      ${draft.previewUrl ? `
        <div class="color-reference-model-settings">
          <label>模型
            <select data-color-reference-setting="modelTier" ${busy ? "disabled" : ""}>
              <option value="luna" ${settings.modelTier === "luna" ? "selected" : ""}>Luna · 经济</option>
              <option value="terra" ${settings.modelTier === "terra" ? "selected" : ""}>Terra · 增强</option>
            </select>
          </label>
          <label>推理
            <select data-color-reference-setting="reasoningEffort" ${busy ? "disabled" : ""}>
              <option value="low" ${settings.reasoningEffort === "low" ? "selected" : ""}>低</option>
              <option value="medium" ${settings.reasoningEffort === "medium" ? "selected" : ""}>中</option>
              <option value="high" ${settings.reasoningEffort === "high" ? "selected" : ""}>高</option>
              <option value="max" ${settings.reasoningEffort === "max" ? "selected" : ""}>最高</option>
            </select>
          </label>
        </div>
        <small class="color-reference-setting-note">最高使用基础 ${settings.modelTier === "luna" ? "Luna" : "Terra"} 模型的原生 max 推理档位，不切换 Pro。</small>
        <div class="color-reference-actions">
          <label class="button secondary compact-button">
            换图
            <input data-color-reference-input type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif" ${busy ? "disabled" : ""} />
          </label>
        <button class="button primary" data-color-reference-generate type="button" ${busy ? "disabled" : ""}>${draft.status === "analyzing" ? "分析中" : draft.error ? "重新生成" : "生成课程"}</button>
        </div>
      ` : ""}
      ${draft.error ? `<p class="color-reference-error" role="alert">${escapeHtml(draft.error)}</p>` : ""}
    </article>
  `;
}

function renderColorWorkChoice() {
  const container = $("#colorWorkChoiceContent");
  if (!container) return;
  container.setAttribute?.("aria-busy", "false");
  const generatedCourses = getGeneratedColorCourses();
  container.innerHTML = `
    ${renderColorReferenceUpload()}
    ${generatedCourses.length ? `
      <section class="color-reference-history">
        <h2>已生成课程</h2>
        <div class="color-choice-grid color-reference-course-grid">
          ${generatedCourses.map((course) => {
            const imageUrl = getColorReferenceImageUrl(course.referenceImageId);
            const progress = getColorCourseProgress(course.courseId)?.art;
            return `
              <article class="surface color-choice-card">
                ${imageUrl ? `<div class="color-image-frame color-image-frame-choice has-real-image"><img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(course.titleZh)}" /></div>` : `<div class="color-image-frame color-image-frame-choice is-empty" aria-hidden="true">${renderColorNeutralImageFallback(false)}</div>`}
                <h3>${escapeHtml(course.titleZh)}</h3>
                <button class="button secondary" data-color-course-start="${escapeHtml(course.courseId)}" type="button">${progress?.startedAt && !progress?.finishedAt ? "继续课程" : progress?.finishedAt ? "查看课程" : "开始课程"}</button>
              </article>
            `;
          }).join("")}
        </div>
      </section>
    ` : ""}
  `;
}

function getFoundationSkillProgress(skillId) {
  const colorState = getColorPlanetState();
  colorState.foundationProgress[skillId] ||= { startedAt: "", finishedAt: "", completedStepIds: [] };
  return colorState.foundationProgress[skillId];
}

function foundationSkillStatus(skill) {
  const progress = getFoundationSkillProgress(skill.id);
  if (progress.finishedAt || progress.completedStepIds.length >= 4) return "已练习";
  if (progress.startedAt || progress.completedStepIds.length) return "进行中";
  return "";
}

function resolveColorMaterialNames(ids = []) {
  const byId = new Map((colorPlanetCatalog?.commonMaterials || []).map((item) => [item.id, item.nameZh]));
  return ids.map((id) => byId.get(id) || id);
}

function renderColorQualityCheck(completionStandard, selfCheck) {
  return `
    <div class="color-quality-check">
      <section>
        <h3>完成标准</h3>
        <p>${escapeHtml(completionStandard)}</p>
      </section>
      <section>
        <h3>自检</h3>
        <p>${escapeHtml(selfCheck)}</p>
      </section>
    </div>
  `;
}

function renderColorFoundation() {
  const container = $("#colorFoundationContent");
  if (!container) return;
  if (!renderColorDataGate(container, "foundation")) return;
  const colorState = getColorPlanetState();
  const skills = colorPlanetCatalog.sections.foundationSkills.modules;
  container.innerHTML = skills.map((skill) => {
    const practice = skill.microPractice;
    const progress = getFoundationSkillProgress(skill.id);
    const expanded = colorState.expandedSkillId === skill.id;
    const status = foundationSkillStatus(skill);
    const hasProgress = Boolean(progress.startedAt || progress.finishedAt || progress.completedStepIds.length);
    const practiceId = `color-foundation-practice-${safeId(skill.id)}`;
    const toggleLabel = expanded ? "收起" : hasProgress ? "继续练习" : "练习";
    return `
      <article class="surface foundation-skill-card ${expanded ? "is-expanded" : ""}">
        ${status ? `<span class="foundation-skill-status">${escapeHtml(status)}</span>` : ""}
        <h2>${escapeHtml(skill.titleZh)}</h2>
        <p>${escapeHtml(skill.contentZh)}</p>
        <button class="button secondary" data-color-foundation-toggle="${escapeHtml(skill.id)}" aria-expanded="${expanded ? "true" : "false"}" aria-controls="${escapeHtml(practiceId)}" type="button">${toggleLabel}</button>
        ${expanded ? `
          <div class="foundation-practice" id="${escapeHtml(practiceId)}">
            <div class="student-chip-list">
              ${resolveColorMaterialNames(practice.materials).map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
              ${(practice.palette || []).map((item) => `<span>${escapeHtml(item.code)} · ${escapeHtml(item.nameZh)}</span>`).join("")}
            </div>
            <ol>
              ${practice.steps.map((step) => {
                const complete = progress.completedStepIds.includes(step.id);
                return `
                <li class="${complete ? "is-complete" : ""}">
                  <span>${escapeHtml(step.instructionZh)}</span>
                  ${complete
                    ? `<span class="foundation-step-complete"><span aria-hidden="true">✓</span> 已完成</span>`
                    : `<button class="button ghost foundation-step-action" data-color-foundation-step="${escapeHtml(skill.id)}" data-color-foundation-step-id="${escapeHtml(step.id)}" type="button">完成</button>`}
                </li>
              `;
              }).join("")}
            </ol>
            ${renderColorQualityCheck(practice.completionStandard, practice.selfCheck)}
          </div>
        ` : `<div class="foundation-practice" id="${escapeHtml(practiceId)}" hidden></div>`}
      </article>
    `;
  }).join("");
}

function getColorGalleryEntries() {
  const catalogEntries = getColorCourses().flatMap((course) => {
    const progress = getColorCourseProgress(course.courseId)?.art;
    if (!progress?.finishedAt) return [];
    return [{
      packId: `color-planet:${course.courseId}`,
      courseId: course.courseId,
      assetId: course.galleryImageAssetId || `${course.courseId}_gallery`,
      imageUrl: course.galleryImageUrl || "",
      fileName: progress.artworkFileName || "",
      title: course.titleZh,
      status: "已完成"
    }];
  });
  const legacyEntries = Object.entries(state.courseProgress || {}).flatMap(([packId, progress]) => {
    if (String(packId).startsWith("color-planet:")) return [];
    const fileName = progress?.art?.artworkFileName || "";
    if (!fileName) return [];
    const pack = state.learningPacks?.[packId]?.data;
    return [{
      packId,
      courseId: pack ? getCourseId(pack, "art") : packId,
      assetId: `${safeId(packId)}_gallery`,
      imageUrl: "",
      fileName,
      title: getStudentCourseTitle(pack, "art"),
      status: "已完成"
    }];
  });
  return [...catalogEntries, ...legacyEntries];
}

function renderColorGallery() {
  const container = $("#colorGalleryContent");
  if (!container) return;
  if (!renderColorDataGate(container, "gallery")) return;
  const entries = getColorGalleryEntries();
  container.innerHTML = entries.length ? entries.map((entry) => `
    <article class="surface gallery-record-card">
      ${renderColorImageFrame({
        kind: "gallery",
        courseId: entry.courseId,
        assetId: entry.assetId,
        url: entry.imageUrl,
        altZh: entry.title
      })}
      <h2>${escapeHtml(entry.title)}</h2>
      <span>${escapeHtml(entry.status || "已完成")}</span>
    </article>
  `).join("") : `
    <article class="surface empty-student-page">
      <h2>还没有作品</h2>
      <a class="button primary" href="#color-work-choice" data-go-view="color-work-choice">创建课程</a>
    </article>
  `;
}

function renderColorMaterials() {
  const container = $("#colorMaterialsContent");
  if (!container) return;
  if (!renderColorDataGate(container, "materials")) return;
  const colorState = getColorPlanetState();
  const course = getActiveColorCourse();
  const query = String(colorState.materialSearch || "").trim().toLowerCase();
  const colors = colorCardRegister.colors.filter((item) => !query ||
    String(item.code || "").toLowerCase().includes(query) ||
    String(item.nameZh || "").toLowerCase().includes(query)
  );
  container.innerHTML = `
    <div class="color-material-sections">
      <section class="surface materials-summary-card">
        <h2>本课六色</h2>
        ${course ? `<div class="color-palette-grid">${course.palette.map((item) => `
          <div><strong>${escapeHtml(item.code)}</strong><span>${escapeHtml(item.nameZh)}</span><small>${escapeHtml(item.roleZh)}</small></div>
        `).join("")}</div>` : `<a class="button primary" href="#color-work-choice" data-go-view="color-work-choice">创建课程</a>`}
      </section>
      <section class="surface materials-summary-card">
        <h2>其他材料</h2>
        <div class="student-chip-list">${(colorPlanetCatalog.commonMaterials || []).filter((item) => item.id !== "markers").map((item) => `<span>${escapeHtml(item.nameZh)}</span>`).join("")}</div>
      </section>
      <section class="surface materials-summary-card color-register-section">
        <h2>120 色号</h2>
        <input class="color-register-search" data-color-material-search type="search" value="${escapeHtml(colorState.materialSearch || "")}" placeholder="输入色号或颜色名" aria-label="输入色号或颜色名" />
        ${colors.length ? `<div class="color-register-grid">${colors.map((item) => `
          <div><strong>${escapeHtml(item.code)}</strong><span>${escapeHtml(item.nameZh)}</span></div>
        `).join("")}</div>` : `<p class="color-register-empty">未找到色号</p>`}
      </section>
      <section class="surface materials-summary-card">
        <h2>收纳与安全</h2>
        <ul class="color-safety-list">
          <li>使用前保护桌面并保持通风。</li>
          <li>试色后再落笔，笔尖避免长时间按压。</li>
          <li>使用后扣紧笔帽，按色系横放收纳。</li>
          <li>颜料避免接触眼睛和口腔。</li>
        </ul>
      </section>
    </div>
  `;
}

function selectColorCourse(courseId) {
  const course = getColorCourseById(courseId);
  if (!course || getInProgressColorCourse()) return false;
  const colorState = getColorPlanetState();
  colorState.selectedCourseId = course.courseId;
  saveState();
  renderColorWorkChoice();
  renderColorMaterials();
  return true;
}

function reselectColorCourse() {
  if (getInProgressColorCourse()) return false;
  const colorState = getColorPlanetState();
  colorState.selectedCourseId = "";
  saveState();
  renderColorWorkChoice();
  renderColorMaterials();
  return true;
}

function startColorCourse(courseId) {
  const course = getColorCourseById(courseId);
  if (!course) return false;
  const inProgress = getInProgressColorCourse();
  if (inProgress && inProgress.courseId !== course.courseId && !course.generatedFromReference) return false;
  const colorState = getColorPlanetState();
  const pack = buildColorCoursePack(course);
  const progress = initializeCourseProgress(pack);
  progress.art.startedAt ||= new Date().toISOString();
  progress.art.sessionStatus = "in_progress";
  colorState.selectedCourseId = course.courseId;
  colorState.activeCourseId = course.courseId;
  // A generated reference course can outlive an earlier failed render.  Do
  // not let a stale step index (for example the last step from an older
  // attempt) reopen the course on a blank or completed-looking page.  Resume
  // at the first unfinished step; explicit step-rail clicks can still take
  // the learner back to any earlier step afterwards.
  const firstIncomplete = firstIncompleteColorStepIndex(course, progress);
  const courseUi = colorState.courseUi[course.courseId] ||= {};
  const storedIndex = Number(courseUi.currentStepIndex);
  if (course.generatedFromReference || !Number.isInteger(storedIndex) || storedIndex < 0 || storedIndex >= course.steps.length) {
    courseUi.currentStepIndex = firstIncomplete;
  }
  saveState();
  showView("color-course");
  return true;
}

function firstIncompleteColorStepIndex(course, progress = getColorCourseProgress(course?.courseId)) {
  if (!course) return 0;
  const index = course.steps.findIndex((step) => !progress?.art?.steps?.[`art:${step.id}`]?.finishedAt);
  return index < 0 ? course.steps.length - 1 : index;
}

function getColorCourseUi(courseId) {
  const colorState = getColorPlanetState();
  const course = getColorCourseById(courseId);
  colorState.courseUi[courseId] ||= {
    currentStepIndex: firstIncompleteColorStepIndex(course)
  };
  const ui = colorState.courseUi[courseId];
  const index = Number(ui.currentStepIndex);
  if (!Number.isInteger(index) || index < 0 || (course && index >= course.steps.length)) {
    ui.currentStepIndex = firstIncompleteColorStepIndex(course);
  }
  return ui;
}

function setColorCourseStep(courseId, index) {
  const course = getColorCourseById(courseId);
  if (!course) return false;
  const requestedIndex = Math.max(0, Math.min(course.steps.length - 1, Number(index || 0)));
  const firstIncomplete = firstIncompleteColorStepIndex(course);
  if (requestedIndex > firstIncomplete) return false;
  getColorCourseUi(courseId).currentStepIndex = requestedIndex;
  saveState();
  renderArtLesson();
  return true;
}

function scrollCurrentColorStepIntoView(root = $("#artLessonSections")) {
  const track = root?.querySelector?.(".color-step-index");
  const current = root?.querySelector?.(".color-step-index .is-current");
  if (!track || !current) return false;
  const trackRect = track.getBoundingClientRect?.();
  const currentRect = current.getBoundingClientRect?.();
  if (
    trackRect &&
    currentRect &&
    currentRect.left >= trackRect.left &&
    currentRect.right <= trackRect.right
  ) {
    return true;
  }
  if (typeof track.scrollTo === "function") {
    const left = Math.max(0, Number(current.offsetLeft || 0) - (Number(track.clientWidth || 0) - Number(current.offsetWidth || 0)) / 2);
    track.scrollTo({ left, behavior: "smooth" });
    return true;
  }
  current.scrollIntoView?.({ behavior: "smooth", block: "nearest", inline: "center" });
  return true;
}

function completeColorCourseStep(courseId, stepId) {
  const course = getColorCourseById(courseId);
  const stepIndex = course?.steps?.findIndex((step) => step.id === stepId) ?? -1;
  if (!course || stepIndex < 0) return false;
  const pack = buildColorCoursePack(course);
  const progress = course.generatedFromReference ? getGeneratedArtProgress(course) : initializeCourseProgress(pack);
  if (course.generatedFromReference && stepIndex > firstIncompleteColorStepIndex(course, progress)) return false;
  if (course.generatedFromReference) {
    progress.art.paletteSelections ||= {};
    // Keep the action-time gate identical to the rendered choice list,
    // including legacy step-1 records that stored an empty required array.
    const requiredIds = getGeneratedColorStepPaletteTargetIds(course, course.steps[stepIndex]);
    if (requiredIds.some((targetId) => !progress.art.paletteSelections[targetId])) return false;
    if (colorStructureGateReason(course, course.steps[stepIndex])) return false;
  }
  const key = `art:${stepId}`;
  progress.art.startedAt ||= new Date().toISOString();
  progress.art.sessionStatus = "in_progress";
  progress.art.steps[key] = {
    ...(progress.art.steps[key] || {}),
    startedAt: progress.art.steps[key]?.startedAt || new Date().toISOString(),
    finishedAt: new Date().toISOString(),
    result: "independent"
  };
  const ui = getColorCourseUi(courseId);
  // Keep the generated 13-step course in the same predictable flow as the
  // static lessons: finishing a step immediately opens the next one while
  // preserving the completed mark for the step rail and history.
  if (stepIndex < course.steps.length - 1) ui.currentStepIndex = stepIndex + 1;
  if (course.generatedFromReference && course.steps.every((step) => progress.art.steps?.[`art:${step.id}`]?.finishedAt)) {
    progress.art.finishedAt ||= new Date().toISOString();
    progress.art.sessionStatus = "completed";
    progress.art.isRunning = false;
    progress.art.runningSince = null;
  }
  saveState();
  renderArtLesson();
  renderColorWorkChoice();
  return true;
}

function completeColorCourse(courseId) {
  const course = getColorCourseById(courseId);
  const progress = getColorCourseProgress(courseId);
  if (!course || !progress) return false;
  const allComplete = course.steps.every((step) => progress.art.steps?.[`art:${step.id}`]?.finishedAt);
  if (!allComplete) return false;
  const colorState = getColorPlanetState();
  progress.art.finishedAt = new Date().toISOString();
  progress.art.sessionStatus = "completed";
  progress.art.isRunning = false;
  progress.art.runningSince = null;
  colorState.stageCompletedCourseId ||= courseId;
  colorState.activeCourseId = courseId;
  colorState.selectedCourseId = courseId;
  saveState();
  renderArtLesson();
  renderColorPlanetPages();
  renderPlanetPages();
  return true;
}

function toggleColorFoundation(skillId) {
  const skill = colorPlanetCatalog?.sections?.foundationSkills?.modules?.find((item) => item.id === skillId);
  if (!skill) return false;
  const colorState = getColorPlanetState();
  const progress = getFoundationSkillProgress(skillId);
  progress.startedAt ||= new Date().toISOString();
  colorState.expandedSkillId = colorState.expandedSkillId === skillId ? "" : skillId;
  saveState();
  renderColorFoundation();
  return true;
}

function completeColorFoundationStep(skillId, stepId) {
  const skill = colorPlanetCatalog?.sections?.foundationSkills?.modules?.find((item) => item.id === skillId);
  if (!skill?.microPractice?.steps?.some((step) => step.id === stepId)) return false;
  const progress = getFoundationSkillProgress(skillId);
  if (progress.completedStepIds.includes(stepId)) return false;
  progress.startedAt ||= new Date().toISOString();
  progress.completedStepIds.push(stepId);
  if (progress.completedStepIds.length >= skill.microPractice.steps.length) progress.finishedAt ||= new Date().toISOString();
  saveState();
  renderColorFoundation();
  return true;
}

function setColorMaterialSearch(value) {
  getColorPlanetState().materialSearch = safePlainText(value, 40);
  saveState();
  renderColorMaterials();
  const input = $("[data-color-material-search]");
  input?.focus?.();
  input?.setSelectionRange?.(input.value.length, input.value.length);
}

function renderCourseSequenceSwitcher(kind = "chinese") {
  const sequence = getLearningCourseSequence(kind);
  // English adaptive/task-system packs have their own selection pointer. If
  // this helper reads the Chinese daily pack, the selector renders with no
  // current option and prev/next silently resolve from index 0.
  const pack = kind === "english" ? getSelectedEnglishDiagnosticPack() : getSelectedLearningPack();
  if (!pack || !sequence.length) return "";
  const currentKey = getLearningCourseKey(pack, kind);
  const currentIndex = sequence.findIndex((item) => item.courseKey === currentKey);
  const canPrev = currentIndex > 0;
  const canNext = currentIndex >= 0 && currentIndex < sequence.length - 1;
  return `
    <div class="date-switcher">
      <button class="button ghost compact-button" data-course-sequence-nav="prev" data-course-kind="${kind}" ${canPrev ? "" : "disabled"} type="button">← 上一课</button>
      <button class="button secondary compact-button" data-course-sequence-nav="latest" data-course-kind="${kind}" type="button">最新课程</button>
      <button class="button ghost compact-button" data-course-sequence-nav="next" data-course-kind="${kind}" ${canNext ? "" : "disabled"} type="button">下一课 →</button>
      <label class="course-pack-select-label">
        <span>课程列表</span>
        <select data-course-pack-select data-course-kind="${kind}" aria-label="课程列表">
          ${sequence.map((item) => `<option value="${escapeHtml(item.packId)}" ${item.courseKey === currentKey ? "selected" : ""}>${escapeHtml(kind === "english" ? getAdaptiveEnglishCourseOptionLabel(item) : item.title)}</option>`).join("")}
        </select>
      </label>
    </div>
  `;
}

function renderDateSwitcher() {
  return renderCourseSequenceSwitcher("chinese");
}

function renderChineseLesson() {
  const pack = getLatestLearningPack();
  if (!$("#chineseLessonHeader")) return;
  if (!pack) {
    $("#chineseLessonHeader").innerHTML = renderEmptyCourse("课程尚未准备好");
    $("#chineseLessonSections").innerHTML = "";
    return;
  }
  initializeCourseProgress(pack);
  const readiness = getFullCourseReadiness(pack, "chinese");
  if (!readiness.ready) {
    $("#chineseLessonHeader").innerHTML = renderCourseMissingBox(readiness.missing);
    $("#chineseLessonSections").innerHTML = "";
    return;
  }
  const progress = getCourseProgress(pack.packId);
  const sections = getChineseLessonSections(pack);
  $("#chineseLessonHeader").innerHTML = `
    ${renderCourseSequenceSwitcher("chinese")}
    <div class="course-topline">
      <div>
        <h1>${escapeHtml(getStudentCourseTitle(pack, "chinese"))}</h1>
      </div>
    </div>
    ${renderCourseStartSettings("chinese", progress.chinese, sections)}
  `;
  $("#chineseLessonSections").innerHTML = sections.map((section, index) => renderChineseSection(pack, section, index, progress)).join("") + renderCourseEndFeedback("chinese", progress.chinese, sections);
}

function renderAdaptiveProgressRail(steps, currentIndex, progress) {
  return `
    <nav class="adaptive-progress-rail" aria-label="活动进度">
      ${steps.map((step, index) => {
        const key = `english:${step.id}`;
        const item = progress.english.steps[key] || {};
        const done = Boolean(item.finishedAt);
        const current = index === currentIndex;
        return `<button class="adaptive-progress-node ${current ? "is-current" : ""} ${done ? "is-complete" : ""}" data-english-adaptive-nav="${index}" type="button" aria-label="第${index + 1}题 ${escapeHtml(step.titleZh)}">${done ? "✓" : index + 1}<span>${current ? escapeHtml(step.titleZh) : ""}</span></button>`;
      }).join("")}
    </nav>
  `;
}

function renderEnglishLesson() {
  if (state.englishCourseSource === ADAPTIVE_ENGLISH_SHELL_SOURCE && !getLearningCourseSequence("english").length) {
    renderAdaptiveEnglishShellUnavailable();
    return;
  }
  const pack = getActiveEnglishPack();
  if (!$("#englishLessonHeader")) return;
  if (!pack) {
    $("#englishLessonHeader").innerHTML = renderEmptyCourse("英语课程库暂未准备好");
    $("#englishListeningZone").innerHTML = "";
    $("#englishLessonSteps").innerHTML = "";
    return;
  }
  initializeCourseProgress(pack);
  const readiness = getFullCourseReadiness(pack, "english");
  if (!readiness.ready) {
    $("#englishLessonHeader").innerHTML = renderCourseMissingBox(readiness.missing);
    $("#englishListeningZone").innerHTML = "";
    $("#englishLessonSteps").innerHTML = "";
    return;
  }
  const progress = getCourseProgress(pack.packId);
  const selectedMode = getSelectedEnglishMode(pack);
  const steps = getEnglishLessonSteps(pack, selectedMode);
  if (isLetterPlanetTaskSystemPack(pack)) {
    const taskSystem = getLetterPlanetTaskSystem(pack);
    const title = taskSystem.dailyMission?.titleZh || "字母星球学习任务";
    const currentIndex = Math.max(0, Math.min(Math.max(steps.length - 1, 0), Number(progress.english.currentActivityIndex || 0)));
    $("#englishLessonHeader").innerHTML = `
      ${renderCourseSequenceSwitcher("english")}
      <div class="course-topline adaptive-english-topline">
        <div><h1>${escapeHtml(title)}</h1><p class="pack-muted">${escapeHtml(taskSystem.dailyMission?.rationale || "按当天实际活动完成学习任务")}</p></div>
        <div class="mode-picker">${["light", "standard"].map((mode) => `<button class="button ${mode === selectedMode ? "primary" : "secondary"} compact-button" data-english-mode="${mode}" type="button">${escapeHtml(englishModeLabel(mode))}</button>`).join("")}</div>
      </div>
      ${renderAdaptiveProgressRail(steps, currentIndex, progress)}
      ${renderCourseStartSettings("english", progress.english, steps)}
    `;
    $("#englishListeningZone").innerHTML = "";
    $("#englishLessonSteps").innerHTML = renderLetterPlanetTaskSystemLesson(pack, selectedMode, progress) || renderCourseMissingBox(["english.taskSystem.activities"]);
    return;
  }
  if (isAdaptiveEnglishPack(pack)) {
    const activityIndex = Math.max(0, Math.min(steps.length - 1, Number(progress.english.currentActivityIndex || 0)));
    const activity = steps[activityIndex];
    const title = pack.english.lesson.dailyMission?.titleZh || "字母星球学习任务";
    const skillText = [pack.english.lesson.dailyMission?.primarySkill, ...(pack.english.lesson.dailyMission?.secondarySkills || [])]
      .filter(Boolean).map(adaptiveSkillLabel).filter(Boolean).join(" · ");
    const sequence = getLearningCourseSequence("english");
    const selectedKey = getLearningCourseKey(pack, "english");
    const seqIndex = sequence.findIndex((item) => item.courseKey === selectedKey);
    const prevPack = sequence[seqIndex - 1];
    const nextPack = sequence[seqIndex + 1];
    const historyAction = getEnglishLessonLibrary()?.lessons?.length
      ? `<button class="button ghost compact-button adaptive-history-link" data-english-history-library type="button">历史课程</button>`
      : "";
    const courseSwitcher = sequence.length > 1 ? `
      <div class="date-switcher english-adaptive-switcher">
        <button class="button ghost compact-button" data-course-sequence-nav="prev" data-course-kind="english" ${prevPack ? "" : "disabled"} type="button">← 上一课</button>
        <label class="course-pack-select-label adaptive-course-select-label">
          <span>课程列表</span>
          <select data-course-pack-select data-course-kind="english" aria-label="课程列表">
            ${sequence.map((item) => `<option value="${escapeHtml(item.packId)}" ${item.courseKey === selectedKey ? "selected" : ""}>${escapeHtml(getAdaptiveEnglishCourseOptionLabel(item))}</option>`).join("")}
          </select>
        </label>
        <button class="button ghost compact-button" data-course-sequence-nav="next" data-course-kind="english" ${nextPack ? "" : "disabled"} type="button">下一课 →</button>
        ${historyAction}
      </div>
    ` : historyAction;
    $("#englishLessonHeader").innerHTML = `
      ${courseSwitcher}
      <div class="course-topline adaptive-english-topline">
        <div><h1>${escapeHtml(title)}</h1>${skillText ? `<p class="pack-muted">${escapeHtml(skillText)}</p>` : ""}</div>
        <div class="mode-picker">${getAllowedEnglishModes(pack).filter((mode) => mode !== "recovery").map((mode) => `<button class="button ${mode === selectedMode ? "primary" : "secondary"} compact-button" data-english-mode="${escapeHtml(mode)}" type="button">${escapeHtml(englishModeLabel(mode))}</button>`).join("")}</div>
      </div>
      ${renderAdaptiveProgressRail(steps, activityIndex, progress)}
      ${renderCourseStartSettings("english", progress.english, steps)}
    `;
    $("#englishListeningZone").innerHTML = "";
    $("#englishLessonSteps").innerHTML = activity
      ? renderAdaptiveEnglishActivity(pack, activity, activityIndex, steps.length, selectedMode, progress)
      : renderCourseMissingBox(["english.activities"]);
    return;
  }
  const library = getEnglishLessonLibrary();
  const lessonRecord = getSelectedEnglishLibraryLesson();
  $("#englishLessonHeader").innerHTML = `
    ${renderEnglishLibraryLoadNotice()}
    ${renderEnglishLessonSwitcher(library, lessonRecord)}
    <div class="course-topline">
      <div>
        <h1>${escapeHtml(pack.english?.lesson?.anchorSentence || pack.english?.anchorSentence || "字母课程")}</h1>
        <p class="pack-muted">${escapeHtml(pack.english?.lesson?.translationZh || pack.english?.translationZh || "")}</p>
      </div>
      <div class="mode-picker">${getAllowedEnglishModes(pack).map((mode) => `<button class="button ${mode === selectedMode ? "primary" : "secondary"} compact-button" data-english-mode="${escapeHtml(mode)}" type="button">${escapeHtml(englishModeLabel(mode))}</button>`).join("")}</div>
    </div>
    ${renderCourseStartSettings("english", progress.english, steps, { pack, selectedMode })}
  `;
  const listeningSteps = steps.filter((step) => step.number <= 4 || ["retrieval", "blind_listening", "meaning_and_text", "echo"].includes(step.id));
  const websiteSteps = steps.filter((step) => !listeningSteps.includes(step));
  $("#englishListeningZone").innerHTML = renderListeningZone(pack, listeningSteps, selectedMode, progress);
  $("#englishLessonSteps").innerHTML = websiteSteps.map((step, index) => renderEnglishStep(pack, step, index + listeningSteps.length, selectedMode, progress)).join("") + renderCourseEndFeedback("english", progress.english, steps);
}

function renderAdaptiveEnglishShellUnavailable() {
  if (!$("#englishLessonHeader")) return;
  $("#englishLessonHeader").innerHTML = `
    <div class="course-topline adaptive-english-topline">
      <div>
        <h1>今日英语任务</h1>
        <p class="pack-muted">今日任务尚未导入</p>
      </div>
    </div>
    <div class="adaptive-shell-empty" role="status">
      <p>导入今日课包后，这里会显示按学习记录生成的活动。</p>
      <button class="button ghost compact-button" data-english-history-library type="button">历史课程</button>
    </div>
  `;
  $("#englishListeningZone").innerHTML = "";
  $("#englishLessonSteps").innerHTML = "";
}

function adaptiveSkillLabel(value) {
  return {
    listening: "听力",
    reading: "阅读",
    spoken_recall: "口头回忆",
    spoken_transfer: "口头迁移",
    writing_use: "书面表达",
    retention: "延迟保持",
    interaction: "互动表达",
    pronunciation: "语音语流"
  }[String(value || "")] || "";
}

function renderEnglishLibraryLoadNotice() {
  const load = englishLessonLibraryLoad || state.englishLessonLibraryLoad;
  if (!load) return "";
  if (load.ok) return "";
  return `<div class="pack-load-notice error" role="alert"><strong>英语课程库读取失败</strong><span>${escapeHtml(load.message || "无法读取 Story 3 课程库。")}</span></div>`;
}

function renderEnglishLessonSwitcher(library, lessonRecord) {
  if (!library?.lessons?.length || !lessonRecord) return "";
  const adaptiveAvailable = getLearningCourseSequence("english").length > 0;
  return `
    <div class="date-switcher english-lesson-switcher">
      <button class="button ghost compact-button" data-english-lesson-nav="prev" ${lessonRecord.previousLessonId ? "" : "disabled"} type="button">← 上一课</button>
      <label class="english-lesson-select-label">
        <span>课程选择</span>
        <select data-english-library-select>
          ${library.lessons.map((lesson) => `<option value="${escapeHtml(lesson.lessonId)}" ${lesson.lessonId === lessonRecord.lessonId ? "selected" : ""}>${escapeHtml(`第${lesson.lessonIndex}课 · ${lesson.anchorSentence}`)}</option>`).join("")}
        </select>
      </label>
      <button class="button ghost compact-button" data-english-lesson-nav="next" ${lessonRecord.nextLessonId ? "" : "disabled"} type="button">下一课 →</button>
      ${adaptiveAvailable ? `<button class="button ghost compact-button" data-english-adaptive-home type="button">今日任务</button>` : ""}
    </div>
  `;
}

function renderEnglishLessonViewingMeta(library, lessonRecord) {
  if (!library?.lessons?.length || !lessonRecord) return "";
  const anchor = getEnglishCurrentAnchorLesson(library);
  return `
    <div class="pack-load-notice ok english-lesson-meta">
      <span>正在查看：${escapeHtml(formatEnglishLessonLine(lessonRecord))}</span>
      <span>当前学习定位：${escapeHtml(formatEnglishLessonLine(anchor))}</span>
    </div>
  `;
}

function getEnglishCurrentAnchorLesson(library = getEnglishLessonLibrary()) {
  if (!library?.lessons?.length) return null;
  return library.lessons.find((lesson) => lesson.lessonId === (library.currentLessonId || HELLO_SCHOOL_CURRENT_LESSON_ID)) || library.lessons.find((lesson) => lesson.lessonId === HELLO_SCHOOL_CURRENT_LESSON_ID) || library.lessons[0];
}

function formatEnglishLessonLine(lessonRecord) {
  if (!lessonRecord) return "";
  return `第${lessonRecord.lessonIndex || ""}课 · ${lessonRecord.anchorSentence || lessonRecord.lesson?.anchorSentence || ""}`;
}

function englishSeedStatusLabel(status = "") {
  return {
    history_learned_unverified: "历史已学待核验",
    current_confirmed: "当前定位",
    future_not_started: "未来未开始"
  }[status] || status || "未标记";
}

function formatArtToolProfile(profile) {
  if (!profile) return "";
  if (profile.displayNameZh) return safePlainText(profile.displayNameZh, 100).replace(/(\d+)\s*色/g, "$1色");
  const setLabel = profile.colorCount ? `${profile.colorCount}色` : "";
  const specification = [setLabel, profile.inkSystemZh, profile.tipTypeZh, profile.mediumZh].filter(Boolean).join("");
  return [profile.brandZh, specification].filter(Boolean).join(" ");
}

function getArtPaletteRows(pack, step = null) {
  const palette = Array.isArray(pack?.art?.palette) ? pack.art.palette : [];
  if (!step) return palette;
  const roles = Array.isArray(step.paletteRoles) ? step.paletteRoles : [];
  if (!roles.length) return [];
  return roles.map((role) => {
    const base = palette.find((item) =>
      (role.paletteId && item.id === role.paletteId) ||
      (role.colorCode && item.colorCode === role.colorCode)
    ) || {};
    return {
      ...base,
      ...role,
      colorCode: role.colorCode || base.colorCode || "",
      colorNameZh: role.colorNameZh || base.colorNameZh || "",
      targetHueZh: role.targetHueZh || base.targetHueZh || "",
      roleZh: role.roleZh || base.roleZh || "",
      locationZh: role.locationZh || base.locationZh || "",
      finishZh: role.finishZh || base.finishZh || "",
      verified: Boolean(role.verified || base.verified)
    };
  }).sort((a, b) => Number(a.order || 0) - Number(b.order || 0));
}

function renderArtPaletteRows(rows, label = "本课色板") {
  if (!rows?.length) return "";
  return `
    <div class="art-palette" aria-label="${escapeHtml(label)}">
      ${rows.map((item) => {
        const colorName = [item.colorNameZh, item.targetHueZh].filter(Boolean).join(" / ") || "按课程目标选择";
        const code = item.colorCode || "按实体色卡确认";
        return `
          <div class="art-palette-row">
            <span><small>色号</small><strong>${escapeHtml(code)}</strong>${item.verified ? "<em>已核验</em>" : ""}</span>
            <span><small>色名 / 目标色相</small><strong>${escapeHtml(colorName)}</strong>${item.finishZh ? `<em>${escapeHtml(item.finishZh)}</em>` : ""}</span>
            <span><small>职责</small><strong>${escapeHtml(item.roleZh || "按步骤使用")}</strong></span>
            <span><small>位置</small><strong>${escapeHtml(item.locationZh || "对照步骤图")}</strong></span>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function renderArtProblemCorrections(items) {
  if (!items?.length) return "<p>对照步骤图，发现问题后先停笔再修正。</p>";
  return `<ul class="art-correction-list">${items.map((item) => {
    if (item.textZh) return `<li>${escapeHtml(item.textZh)}</li>`;
    const problem = item.problemZh ? `<b>${escapeHtml(item.problemZh)}</b>` : "";
    const correction = item.correctionZh ? `<span>${escapeHtml(item.correctionZh)}</span>` : "";
    return `<li>${problem}${problem && correction ? "：" : ""}${correction}</li>`;
  }).join("")}</ul>`;
}

function renderArtTextList(items, fallback = "") {
  const values = Array.isArray(items) ? items.filter(Boolean) : items ? [items] : fallback ? [fallback] : [];
  if (!values.length) return "";
  if (values.length === 1) return `<p>${escapeHtml(values[0])}</p>`;
  return `<ul class="art-instruction-list">${values.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function renderArtParentOnly(parentOnly) {
  if (!parentOnly?.notesZh?.length) return "";
  return `
    <details class="parent-prompt-detail">
      <summary>${escapeHtml(parentOnly.titleZh || "家长提示")}</summary>
      ${parentOnly.notesZh.map((note) => `<p>${escapeHtml(note)}</p>`).join("")}
    </details>
  `;
}

function getGeneratedArtProgress(course) {
  const pack = buildColorCoursePack(course);
  const progress = initializeCourseProgress(pack);
  progress.art.paletteSelections ||= {};
  progress.art.paperPreset ||= course.paperPlan?.selectedPreset || "recommended";
  let autoSelected = false;
  (course.paletteTargets || []).forEach((target) => {
    const candidates = Array.isArray(target.candidates) ? target.candidates : [];
    if (candidates.length === 1 && candidates[0]?.code && !progress.art.paletteSelections[target.id]) {
      progress.art.paletteSelections[target.id] = candidates[0].code;
      autoSelected = true;
    }
  });
  if (autoSelected) saveState();
  return progress;
}

function selectGeneratedColorSize(courseId, preset) {
  const course = getColorCourseById(courseId);
  if (!course?.generatedFromReference || !course.paperPlan?.variants?.some((item) => item.id === preset)) return false;
  const progress = getGeneratedArtProgress(course);
  progress.art.paperPreset = preset;
  saveState();
  renderArtLesson();
  return true;
}

function selectGeneratedColorPalette(courseId, targetId, code) {
  const course = getColorCourseById(courseId);
  const target = course?.paletteTargets?.find((item) => item.id === targetId);
  if (!course?.generatedFromReference || !target?.candidates?.some((item) => item.code === code)) return false;
  const progress = getGeneratedArtProgress(course);
  progress.art.paletteSelections[targetId] = code;
  saveState();
  renderArtLesson();
  return true;
}

function toggleGeneratedColorOverlay(courseId) {
  const course = getColorCourseById(courseId);
  if (!course?.generatedFromReference) return false;
  const ui = getColorCourseUi(courseId);
  ui.overlayVisible = ui.overlayVisible === false;
  saveState();
  renderArtLesson();
  return true;
}

function toggleGeneratedColorDimensions(courseId) {
  const course = getColorCourseById(courseId);
  if (!course?.generatedFromReference) return false;
  const ui = getColorCourseUi(courseId);
  ui.dimensionsVisible = ui.dimensionsVisible === false;
  saveState();
  renderArtLesson();
  return true;
}

function getGeneratedPaperVariant(course, progress) {
  const variants = course.paperPlan?.variants || [];
  return variants.find((item) => item.id === progress.art.paperPreset) || variants.find((item) => item.id === "recommended") || variants[0] || null;
}

function getGeneratedPaperDimensionAnnotations(course, progress = getGeneratedArtProgress(course)) {
  const paper = getGeneratedPaperVariant(course, progress);
  if (!paper) return [];
  return [
    { id: "paper-size", kind: "size", labelZh: `画面 ${Number(paper.widthCm).toFixed(1)} × ${Number(paper.heightCm).toFixed(1)} cm` },
    { id: "paper-margins", kind: "margins", labelZh: `留白 左/右 ${Number(paper.marginLeftCm ?? paper.marginHorizontalCm).toFixed(1)} cm · 上/下 ${Number(paper.marginTopCm ?? paper.marginVerticalCm).toFixed(1)} cm` }
  ];
}

function renderGeneratedPaperChoices(course, progress) {
  const selected = progress.art.paperPreset || "recommended";
  return `
    <div class="color-paper-choices" role="group" aria-label="A4画面大小">
      ${(course.paperPlan?.variants || []).map((item) => `
        <button class="${selected === item.id ? "is-selected" : ""}" data-color-size-preset="${escapeHtml(item.id)}" data-color-course-id="${escapeHtml(course.courseId)}" type="button" aria-pressed="${selected === item.id ? "true" : "false"}">
          <span>${escapeHtml(item.label)}</span>
          <strong>${Number(item.widthCm).toFixed(1)}×${Number(item.heightCm).toFixed(1)} cm</strong>
          <small>左右 ${Number(item.marginLeftCm ?? item.marginHorizontalCm).toFixed(1)} cm · 上下 ${Number(item.marginTopCm ?? item.marginVerticalCm).toFixed(1)} cm</small>
        </button>
      `).join("")}
    </div>
  `;
}

function getGeneratedCandidateScreenHex(target, candidate, index = 0) {
  const explicit = candidate?.screenHex || candidate?.hex || candidate?.referenceHex;
  if (/^#[0-9A-F]{6}$/i.test(String(explicit || ""))) return String(explicit).toUpperCase();
  const targetHex = String(target?.targetHex || "").toUpperCase();
  if (/^#[0-9A-F]{6}$/.test(targetHex)) {
    const rgb = targetHex.slice(1).match(/.{2}/g).map((part) => parseInt(part, 16));
    const delta = index === 0 ? 0 : index % 2 ? -28 : 28;
    return `#${rgb.map((value) => Math.max(0, Math.min(255, value + delta)).toString(16).padStart(2, "0")).join("")}`.toUpperCase();
  }
  const fallback = ["#4A82A8", "#D76B55", "#E5B83A", "#8C6BAA", "#5C6470", "#F2F1EA"];
  return fallback[index % fallback.length];
}

function renderGeneratedPaletteChoices(course, progress, targetIds = null) {
  const selections = progress.art.paletteSelections || {};
  const ids = Array.isArray(targetIds) ? targetIds : (course.paletteTargets || []).map((target) => target.id);
  const targets = (course.paletteTargets || []).filter((target) => ids.includes(target.id));
  if (!targets.length) return `<p class="color-reference-no-palette">本步无需新增色号选择。</p>`;
  return `
    <div class="color-reference-palette" aria-label="本步色号选择">
      ${targets.map((target) => `
        <section class="color-reference-palette-target" data-color-target="${escapeHtml(target.id)}">
          <div class="color-reference-palette-heading">
            ${target.targetHex ? `<span class="color-reference-target-swatch" style="--target-color:${escapeHtml(target.targetHex)}" aria-hidden="true"></span>` : ""}
            <div><strong>${escapeHtml(target.roleZh || target.targetColorZh || "本步色组")}</strong><small>负责区域 / 用途</small></div>
          </div>
          <div class="color-reference-candidates" role="group" aria-label="${escapeHtml(target.roleZh || target.targetColorZh)}">
            ${(target.candidates || []).map((candidate) => {
              const chosen = selections[target.id] === candidate.code;
              const candidateIndex = (target.candidates || []).findIndex((item) => item.code === candidate.code);
              const screenHex = getGeneratedCandidateScreenHex(target, candidate, candidateIndex);
              return `
                <button class="${chosen ? "is-selected" : ""}" data-color-palette-choice="${escapeHtml(candidate.code)}" data-color-palette-target="${escapeHtml(target.id)}" data-color-course-id="${escapeHtml(course.courseId)}" type="button" aria-pressed="${chosen ? "true" : "false"}">
                  <span class="color-candidate-swatch" style="--candidate-color:${escapeHtml(screenHex)}" aria-label="屏幕参考 ${escapeHtml(screenHex)}"></span>
                  <span class="color-candidate-code"><strong>${escapeHtml(candidate.code)}</strong><small class="color-candidate-name">${escapeHtml(candidate.nameZh || "未命名色")}</small></span>
                  <span class="color-candidate-use">屏幕参考 · ${escapeHtml(target.roleZh || target.targetColorZh || "本步使用")}</span>
                  ${chosen ? `<span class="color-candidate-check" aria-hidden="true">✓ ${target.candidates?.length === 1 ? "已确定" : "已选"}</span>` : ""}
                </button>
              `;
            }).join("")}
          </div>
        </section>
      `).join("")}
    </div>
  `;
}

function renderGeneratedPaletteSummary(course, progress, targetIds = null) {
  const selections = progress.art.paletteSelections || {};
  const ids = Array.isArray(targetIds) && targetIds.length ? targetIds : (course.paletteTargets || []).map((target) => target.id);
  const targets = (course.paletteTargets || []).filter((target) => ids.includes(target.id));
  if (!targets.length) return "";
  return `
    <section class="color-palette-summary" aria-label="本步色号信息">
      <h3>色号提示</h3>
      <div class="color-palette-summary-list">
        ${targets.map((target) => {
          const chosen = target.candidates?.find((item) => item.code === selections[target.id]);
          const shown = chosen || target.candidates?.[0];
          const screenHex = getGeneratedCandidateScreenHex(target, shown, chosen ? target.candidates.findIndex((item) => item.code === chosen.code) : 0);
          const candidateText = target.candidates?.length > 1 && !chosen ? `候选：${target.candidates.map((item) => `${item.code} ${item.nameZh || ""}`).join(" / ")}` : `${shown?.code || "待选"} ${shown?.nameZh || ""}`;
          return `<div class="color-palette-summary-row"><span class="color-candidate-swatch" style="--candidate-color:${escapeHtml(screenHex)}" aria-label="屏幕参考 ${escapeHtml(screenHex)}"></span><div><strong>${escapeHtml(candidateText)}</strong><small>屏幕参考 · 负责区域 / 用途：${escapeHtml(target.roleZh || target.targetColorZh || "本步使用")}</small></div>${chosen ? `<span class="color-candidate-check">✓ 已选</span>` : ""}</div>`;
        }).join("")}
      </div>
    </section>
  `;
}

function renderGeneratedSelectedColors(course, step, progress) {
  const ids = getGeneratedColorStepPaletteTargetIds(course, step);
  if (!ids.length) return "";
  const selections = progress.art.paletteSelections || {};
  const rows = ids.map((id) => {
    const target = course.paletteTargets?.find((item) => item.id === id);
    if (!target) return null;
    const chosen = target.candidates?.find((item) => item.code === selections[id]);
    return { target, chosen };
  }).filter(Boolean);
  if (!rows.length) return "";
  return `<div class="color-step-selected-colors">${rows.map(({ target, chosen }) => `<span><strong>${escapeHtml(chosen?.code || "待选")}</strong>${escapeHtml(target.roleZh || target.targetColorZh)}</span>`).join("")}</div>`;
}

function safeOverlayNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(0, Math.min(1000, number)) : 0;
}

function renderGeneratedOverlayPrimitive(item, course, layer) {
  const type = item?.type;
  if (!["rect", "ellipse", "line", "polyline", "polygon"].includes(type)) return "";
  const target = course.paletteTargets?.find((entry) => entry.id === item.targetId);
  const color = /^#[0-9A-F]{6}$/i.test(target?.targetHex || "") ? target.targetHex : "#466c82";
  const style = `--overlay-color:${escapeHtml(color)}`;
  const label = item.labelZh ? `<text x="${safeOverlayNumber(item.x ?? item.cx ?? item.x1)}" y="${Math.max(18, safeOverlayNumber(item.y ?? item.cy ?? item.y1) - 12)}">${escapeHtml(item.labelZh)}</text>` : "";
  if (type === "rect") return `<g style="${style}"><rect x="${safeOverlayNumber(item.x)}" y="${safeOverlayNumber(item.y)}" width="${safeOverlayNumber(item.width)}" height="${safeOverlayNumber(item.height)}" />${label}</g>`;
  if (type === "ellipse") return `<g style="${style}"><ellipse cx="${safeOverlayNumber(item.cx)}" cy="${safeOverlayNumber(item.cy)}" rx="${safeOverlayNumber(item.rx)}" ry="${safeOverlayNumber(item.ry)}" />${label}</g>`;
  if (type === "line") return `<g style="${style}"><line x1="${safeOverlayNumber(item.x1)}" y1="${safeOverlayNumber(item.y1)}" x2="${safeOverlayNumber(item.x2)}" y2="${safeOverlayNumber(item.y2)}" />${label}</g>`;
  const points = (item.points || []).slice(0, 30).map((pair) => `${safeOverlayNumber(pair?.[0])},${safeOverlayNumber(pair?.[1])}`).join(" ");
  if (!points) return "";
  return `<g style="${style}"><${type} points="${points}" />${label}</g>`;
}

function getGeneratedBoardGeometry(course, progress) {
  const variant = getGeneratedPaperVariant(course, progress) || {};
  const paperWidth = 21;
  const paperHeight = 29.7;
  const widthCm = Number(variant.widthCm || 11);
  const heightCm = Number(variant.heightCm || 16.5);
  const width = 1000 * Math.min(1, Math.max(0.05, widthCm / paperWidth));
  const height = 1414 * Math.min(1, Math.max(0.05, heightCm / paperHeight));
  return {
    width: 1000,
    height: 1414,
    x: (1000 - width) / 2,
    y: (1414 - height) / 2,
    drawWidth: width,
    drawHeight: height
  };
}

function mapGeneratedBoardX(value, geometry) {
  return geometry.x + (safeOverlayNumber(value) / 1000) * geometry.drawWidth;
}

function mapGeneratedBoardY(value, geometry) {
  return geometry.y + (safeOverlayNumber(value) / 1000) * geometry.drawHeight;
}

/*
 * Model output is deliberately restricted to polyline/polygon primitives.
 * Rendering every point as a hard corner made the D571 process board read as
 * a low-resolution icon instead of a continuous pencil construction.  Keep
 * the data contract conservative, but turn organic open/closed polylines into
 * a short Catmull–Rom-to-cubic path at render time.  Axes, dimensions,
 * connection marks and intentional geometric symbols opt out, so the
 * construction logic remains exact while contours regain a hand-drawn flow.
 */
function shouldSmoothGeneratedPolyline(item, options = {}) {
  if (options.smooth === false || options.smooth === true) return options.smooth;
  if (item?.type !== "polyline" || !Array.isArray(item.points) || item.points.length < 8) return false;
  const label = String(item.labelZh || "");
  return !/星星|帽锥|甜筒|轴|格面|连接|修改|修补|断线|体块|中心|方向|尺寸|长轴|短轴|动态|水平|承托|比例/u.test(label);
}

function generatedSmoothPath(points, closed = false) {
  const source = (points || [])
    .slice(0, 30)
    .map((pair) => [Number(pair?.[0]), Number(pair?.[1])])
    .filter((pair) => pair.every(Number.isFinite));
  if (closed && source.length > 2) {
    const first = source[0];
    const last = source[source.length - 1];
    if (Math.abs(first[0] - last[0]) < 0.5 && Math.abs(first[1] - last[1]) < 0.5) source.pop();
  }
  if (source.length < 3) return "";
  const fmt = (value) => Number(value).toFixed(2);
  const offset = (point, vector, factor) => [point[0] + vector[0] * factor, point[1] + vector[1] * factor];
  const offsetBack = (point, vector, factor) => [point[0] - vector[0] * factor, point[1] - vector[1] * factor];
  const cubic = (p1, p2, p3, p4) => `C ${fmt(p2[0])} ${fmt(p2[1])} ${fmt(p3[0])} ${fmt(p3[1])} ${fmt(p4[0])} ${fmt(p4[1])}`;
  let path = `M ${fmt(source[0][0])} ${fmt(source[0][1])}`;
  if (closed) {
    const n = source.length;
    for (let index = 0; index < n; index += 1) {
      const p0 = source[(index - 1 + n) % n];
      const p1 = source[index];
      const p2 = source[(index + 1) % n];
      const p3 = source[(index + 2) % n];
      path += ` ${cubic(p1, offset(p1, [p2[0] - p0[0], p2[1] - p0[1]], 1 / 6), offsetBack(p2, [p3[0] - p1[0], p3[1] - p1[1]], 1 / 6), p2)}`;
    }
    return `${path} Z`;
  }
  for (let index = 0; index < source.length - 1; index += 1) {
    const p0 = source[index === 0 ? 0 : index - 1];
    const p1 = source[index];
    const p2 = source[index + 1];
    const p3 = source[index + 2] || p2;
    path += ` ${cubic(p1, offset(p1, [p2[0] - p0[0], p2[1] - p0[1]], 1 / 6), offsetBack(p2, [p3[0] - p1[0], p3[1] - p1[1]], 1 / 6), p2)}`;
  }
  return path;
}

function getGeneratedTargetHex(course, targetId, fallback = "#6F9EB4") {
  const target = course.paletteTargets?.find((item) => item.id === targetId);
  return /^#[0-9A-F]{6}$/i.test(target?.targetHex || "") ? target.targetHex.toUpperCase() : fallback;
}

function renderGeneratedBoardPrimitive(item, course, geometry, options = {}) {
  const type = item?.type;
  if (!["rect", "ellipse", "line", "polyline", "polygon"].includes(type)) return "";
  const stroke = options.stroke || getGeneratedTargetHex(course, item?.targetId, "#6F9EB4");
  const fill = options.fill || "none";
  const strokeWidth = Number(options.strokeWidth || 4);
  const opacity = Number(options.opacity ?? 1);
  const style = `--board-color:${escapeHtml(stroke)};opacity:${Math.max(0, Math.min(1, opacity))}`;
  const className = options.className ? ` class="${escapeHtml(options.className)}"` : "";
  if (type === "rect") {
    const x = mapGeneratedBoardX(item.x, geometry);
    const y = mapGeneratedBoardY(item.y, geometry);
    const width = Math.max(0, safeOverlayNumber(item.width) / 1000 * geometry.drawWidth);
    const height = Math.max(0, safeOverlayNumber(item.height) / 1000 * geometry.drawHeight);
    return `<rect${className} x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${width.toFixed(2)}" height="${height.toFixed(2)}" fill="${escapeHtml(fill)}" stroke="${escapeHtml(stroke)}" stroke-width="${strokeWidth}" stroke-linejoin="round" style="${style}" />`;
  }
  if (type === "ellipse") {
    const cx = mapGeneratedBoardX(item.cx, geometry);
    const cy = mapGeneratedBoardY(item.cy, geometry);
    const rx = Math.max(0, safeOverlayNumber(item.rx) / 1000 * geometry.drawWidth);
    const ry = Math.max(0, safeOverlayNumber(item.ry) / 1000 * geometry.drawHeight);
    return `<ellipse${className} cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" rx="${rx.toFixed(2)}" ry="${ry.toFixed(2)}" fill="${escapeHtml(fill)}" stroke="${escapeHtml(stroke)}" stroke-width="${strokeWidth}" style="${style}" />`;
  }
  if (type === "line") {
    return `<line${className} x1="${mapGeneratedBoardX(item.x1, geometry).toFixed(2)}" y1="${mapGeneratedBoardY(item.y1, geometry).toFixed(2)}" x2="${mapGeneratedBoardX(item.x2, geometry).toFixed(2)}" y2="${mapGeneratedBoardY(item.y2, geometry).toFixed(2)}" fill="none" stroke="${escapeHtml(stroke)}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" style="${style}" />`;
  }
  const points = (item.points || []).slice(0, 30).map((pair) => `${mapGeneratedBoardX(pair?.[0], geometry).toFixed(2)},${mapGeneratedBoardY(pair?.[1], geometry).toFixed(2)}`).join(" ");
  if (!points) return "";
  if (type === "polyline" && fill === "none" && shouldSmoothGeneratedPolyline(item, options)) {
    const mapped = (item.points || []).slice(0, 30).map((pair) => [mapGeneratedBoardX(pair?.[0], geometry), mapGeneratedBoardY(pair?.[1], geometry)]);
    const first = mapped[0];
    const last = mapped[mapped.length - 1];
    const closed = Boolean(first && last && Math.abs(first[0] - last[0]) < 0.5 && Math.abs(first[1] - last[1]) < 0.5);
    const d = generatedSmoothPath(mapped, closed);
    if (d) return `<path${className} d="${d}" fill="none" stroke="${escapeHtml(stroke)}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" style="${style}" />`;
  }
  return `<${type}${className} points="${points}" fill="${escapeHtml(fill)}" stroke="${escapeHtml(stroke)}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" style="${style}" />`;
}

function getGeneratedStageMode(step) {
  const explicit = String(step?.stageMode || "");
  if (["paper", "skeleton", "draft", "lineart", "flatColor", "details", "final"].includes(explicit)) return explicit;
  const order = Number(step?.order || 0);
  if (order <= 3) return "paper";
  if (order === 4) return "skeleton";
  if (order <= 7) return "draft";
  if (order === 8) return "lineart";
  if (order <= 10) return "flatColor";
  if (order <= 12) return "details";
  return "final";
}

function renderGeneratedConstructionMarks(items, course, geometry, options = {}) {
  const stroke = options.stroke || "#7EA9B8";
  const fill = options.fill || "none";
  const opacity = Number(options.opacity ?? 0.72);
  const strokeWidth = Number(options.strokeWidth || 2);
  const className = options.className || "color-process-construction";
  const showLabels = options.showLabels !== false;
  return (items || []).slice(0, 12).map((item) => {
    const primitive = renderGeneratedBoardPrimitive(item, course, geometry, { stroke, fill, opacity, strokeWidth, className });
    if (!showLabels || !item?.labelZh) return primitive;
    const anchor = getGeneratedBoardItemAnchor(item, geometry);
    const label = safePlainText(item.labelZh, 24);
    const width = Math.max(52, Math.min(150, label.length * 14 + 18));
    const x = Math.max(geometry.x + 4, Math.min(geometry.x + geometry.drawWidth - width - 4, anchor.x + 8));
    const y = Math.max(geometry.y + 18, Math.min(geometry.y + geometry.drawHeight - 8, anchor.y - 8));
    return `${primitive}<text class="color-process-annotation" x="${x.toFixed(2)}" y="${y.toFixed(2)}" fill="${escapeHtml(stroke)}" text-anchor="start">${escapeHtml(label)}</text>`;
  }).join("");
}

function renderGeneratedDimensionOverlay(course, step, geometry) {
  const paper = getGeneratedPaperVariant(course, getGeneratedArtProgress(course)) || {};
  const lines = [];
  const widthY = geometry.y + geometry.drawHeight + 22;
  const heightX = geometry.x - 22;
  if (step.order === 2 || step.order >= 7) {
    lines.push(`<line x1="${geometry.x.toFixed(2)}" y1="${widthY.toFixed(2)}" x2="${(geometry.x + geometry.drawWidth).toFixed(2)}" y2="${widthY.toFixed(2)}" />`);
    lines.push(`<line x1="${heightX.toFixed(2)}" y1="${geometry.y.toFixed(2)}" x2="${heightX.toFixed(2)}" y2="${(geometry.y + geometry.drawHeight).toFixed(2)}" />`);
    lines.push(`<text x="${(geometry.x + geometry.drawWidth / 2).toFixed(2)}" y="${(widthY + 18).toFixed(2)}" text-anchor="middle" fill="#687A85" stroke="none" stroke-dasharray="none">${Number(paper.widthCm || 11).toFixed(1)} × ${Number(paper.heightCm || 16.5).toFixed(1)} cm</text>`);
    lines.push(`<text x="${(geometry.x + geometry.drawWidth / 2).toFixed(2)}" y="${Math.max(20, geometry.y - 14).toFixed(2)}" text-anchor="middle" fill="#687A85" stroke="none" stroke-dasharray="none">留白 左/右 ${Number(paper.marginLeftCm ?? paper.marginHorizontalCm ?? 5).toFixed(1)} · 上/下 ${Number(paper.marginTopCm ?? paper.marginVerticalCm ?? 6.6).toFixed(1)} cm</text>`);
  } else if (step.order === 3) {
    lines.push(`<line x1="${(geometry.x + geometry.drawWidth / 2).toFixed(2)}" y1="${geometry.y.toFixed(2)}" x2="${(geometry.x + geometry.drawWidth / 2).toFixed(2)}" y2="${(geometry.y + geometry.drawHeight).toFixed(2)}" />`);
    lines.push(`<line x1="${geometry.x.toFixed(2)}" y1="${(geometry.y + geometry.drawHeight * 0.18).toFixed(2)}" x2="${(geometry.x + geometry.drawWidth).toFixed(2)}" y2="${(geometry.y + geometry.drawHeight * 0.18).toFixed(2)}" />`);
    lines.push(`<line x1="${geometry.x.toFixed(2)}" y1="${(geometry.y + geometry.drawHeight * 0.82).toFixed(2)}" x2="${(geometry.x + geometry.drawWidth).toFixed(2)}" y2="${(geometry.y + geometry.drawHeight * 0.82).toFixed(2)}" />`);
  } else if (step.order >= 4 && step.order <= 6) {
    lines.push(`<line x1="${(geometry.x + geometry.drawWidth + 14).toFixed(2)}" y1="${geometry.y.toFixed(2)}" x2="${(geometry.x + geometry.drawWidth + 14).toFixed(2)}" y2="${(geometry.y + geometry.drawHeight).toFixed(2)}" />`);
  }
  if (!lines.length) return "";
  return `<g class="color-process-dimension-lines" fill="none" stroke="#8797A3" stroke-width="2" stroke-dasharray="8 7" stroke-linecap="round">${lines.join("")}</g>`;
}

function getGeneratedBoardItemAnchor(item, geometry) {
  const type = item?.type;
  let x = 500;
  let y = 500;
  if (type === "rect") {
    x = safeOverlayNumber(item.x) + safeOverlayNumber(item.width) / 2;
    y = safeOverlayNumber(item.y) + safeOverlayNumber(item.height) / 2;
  } else if (type === "ellipse") {
    x = safeOverlayNumber(item.cx);
    y = safeOverlayNumber(item.cy);
  } else if (type === "line") {
    x = (safeOverlayNumber(item.x1) + safeOverlayNumber(item.x2)) / 2;
    y = (safeOverlayNumber(item.y1) + safeOverlayNumber(item.y2)) / 2;
  } else if (["polyline", "polygon"].includes(type)) {
    const points = (item.points || []).slice(0, 30).filter((pair) => Array.isArray(pair) && pair.length >= 2);
    if (points.length) {
      x = points.reduce((sum, pair) => sum + safeOverlayNumber(pair[0]), 0) / points.length;
      y = points.reduce((sum, pair) => sum + safeOverlayNumber(pair[1]), 0) / points.length;
    }
  }
  const boardX = mapGeneratedBoardX(x, geometry);
  const boardY = mapGeneratedBoardY(y, geometry);
  return {
    x: Math.max(geometry.x + 28, Math.min(geometry.x + geometry.drawWidth - 28, boardX)),
    y: Math.max(geometry.y + 22, Math.min(geometry.y + geometry.drawHeight - 22, boardY))
  };
}

function getGeneratedColorLabelCode(course, targetId, progress) {
  const target = course.paletteTargets?.find((item) => item.id === targetId);
  if (!target) return "";
  const selected = progress?.art?.paletteSelections?.[targetId];
  const candidate = target.candidates?.find((item) => item.code === selected) || target.candidates?.[0];
  return safePlainText(candidate?.code || "", 24);
}

function renderGeneratedColorLabels(items, course, geometry, progress) {
  const seen = new Set();
  return (items || []).filter((item) => {
    const targetId = safePlainText(item?.targetId || "", 80);
    if (!targetId || seen.has(targetId)) return false;
    seen.add(targetId);
    return Boolean(getGeneratedColorLabelCode(course, targetId, progress));
  }).slice(0, 12).map((item) => {
    const targetId = safePlainText(item.targetId, 80);
    const code = getGeneratedColorLabelCode(course, targetId, progress);
    const anchor = getGeneratedBoardItemAnchor(item, geometry);
    const target = course.paletteTargets?.find((entry) => entry.id === targetId);
    const border = getGeneratedTargetHex(course, targetId, "#6F9EB4");
    const label = `${code}${target?.roleZh ? ` · ${safePlainText(target.roleZh, 28)}` : ""}`;
    const width = Math.max(58, Math.min(150, label.length * 13 + 20));
    const x = Math.max(geometry.x + 4, Math.min(geometry.x + geometry.drawWidth - width - 4, anchor.x - width / 2));
    const y = Math.max(geometry.y + 4, Math.min(geometry.y + geometry.drawHeight - 28, anchor.y - 14));
    return `<g class="color-process-color-label" aria-label="${escapeHtml(`${target?.roleZh || "颜色"}，色号 ${code}`)}"><rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${width.toFixed(2)}" height="24" rx="6" fill="#FFFFFF" fill-opacity="0.94" stroke="${escapeHtml(border)}" stroke-width="2" /><text x="${(x + width / 2).toFixed(2)}" y="${(y + 16).toFixed(2)}" text-anchor="middle">${escapeHtml(label)}</text></g>`;
  }).join("");
}

function renderGeneratedProcessBoard(course, step, progress, options = {}) {
  const geometry = getGeneratedBoardGeometry(course, progress);
  const analysis = course.referenceAnalysis || {};
  const draftGeometry = step.stageLayers || analysis.draftGeometry || {};
  const overlays = analysis.overlays || {};
  const mode = step.boardMode || "draft";
  const stageMode = getGeneratedStageMode(step);
  const processIds = step.processColorTargetIds || [];
  const colorRegions = Array.isArray(overlays.colorRegions) ? overlays.colorRegions : [];
  const position = Array.isArray(overlays.position) && overlays.position.length ? overlays.position : (draftGeometry.position || []);
  const stageSkeleton = draftGeometry.skeleton || [];
  const stageOcclusion = draftGeometry.occlusion || [];
  const stageDraft = draftGeometry.draft || [];
  const stageLineart = draftGeometry.lineart || [];
  const stageStructure = draftGeometry.lineartDetails || [];
  const allRegions = colorRegions.filter((item) => !item.targetId || processIds.includes(item.targetId));
  const regions = (items, fillOpacity = 0.68) => items.map((item) => renderGeneratedBoardPrimitive(item, course, geometry, {
    stroke: getGeneratedTargetHex(course, item.targetId, "#B7C8D0"),
    fill: getGeneratedTargetHex(course, item.targetId, "#B7C8D0"),
    opacity: fillOpacity,
    strokeWidth: 2,
    className: "color-process-region"
  })).join("");
  const lineShapes = (items, options = {}) => items.map((item) => renderGeneratedBoardPrimitive(item, course, geometry, options)).join("");
  let content = "";
  if (mode === "position") {
    content = renderGeneratedConstructionMarks(position, course, geometry, { stroke: "#A9B4BA", opacity: 0.46, strokeWidth: 1.2, className: "color-process-position-mark", showLabels: false });
    content += renderGeneratedConstructionMarks(draftGeometry.negativeSpaces || [], course, geometry, { stroke: "#A1B0B7", opacity: 0.44, strokeWidth: 1.2, className: "color-process-negative-space", showLabels: false });
  } else if (stageMode === "skeleton") {
    content = stageSkeleton.length ? lineShapes(stageSkeleton, { stroke: "#68777E", opacity: 0.76, strokeWidth: 2.25, className: "color-process-skeleton" }) : "";
    content += renderGeneratedConstructionMarks(draftGeometry.connections || [], course, geometry, { stroke: "#68777E", opacity: 0.76, strokeWidth: 2.25, className: "color-process-connection", showLabels: false });
    content += renderGeneratedConstructionMarks(draftGeometry.negativeSpaces || [], course, geometry, { stroke: "#A1B0B7", opacity: 0.48, strokeWidth: 1.15, className: "color-process-negative-space", showLabels: false });
  } else if (mode === "occlusion") {
    content = (stageSkeleton.length ? lineShapes(stageSkeleton, { stroke: "#7D8A91", opacity: 0.58, strokeWidth: 1.6, className: "color-process-skeleton" }) : "") + lineShapes(stageOcclusion.slice(0, 6), { stroke: "#64727A", opacity: 0.82, strokeWidth: 2.2, className: "color-process-occlusion" });
    content += renderGeneratedConstructionMarks(draftGeometry.negativeSpaces || [], course, geometry, { stroke: "#A1B0B7", opacity: 0.5, strokeWidth: 1.2, className: "color-process-negative-space", showLabels: false });
  } else if (stageMode === "draft") {
    // The underdrawing stays visible as a light construction layer while the
    // traced contour and internal planes carry the readable pencil weight.
    content = (stageSkeleton.length ? lineShapes(stageSkeleton, { stroke: "#A9B4BA", opacity: 0.38, strokeWidth: 1.25, className: "color-process-skeleton" }) : "")
      + (stageDraft.length ? lineShapes(stageDraft, { stroke: "#506773", opacity: 0.92, strokeWidth: 2.7, className: "color-process-draft" }) : "")
      + (stageStructure.length ? lineShapes(stageStructure, { stroke: "#667A83", opacity: 0.8, strokeWidth: 1.85, className: "color-process-structure" }) : "")
      // Keep the meaningful gaps visible while the learner connects the
      // basic forms.  A dashed, very light layer explains spacing without
      // competing with the blue contour they are meant to copy.
      + renderGeneratedConstructionMarks(draftGeometry.negativeSpaces || [], course, geometry, { stroke: "#A1B0B7", opacity: 0.46, strokeWidth: 1.1, className: "color-process-negative-space", showLabels: false });
    if (step.correctionMarks) content += renderGeneratedConstructionMarks((draftGeometry.modificationMarks || []).slice(0, 4), course, geometry, { stroke: "#9B7445", opacity: 0.82, strokeWidth: 1.8, className: "color-process-correction", showLabels: false });
  } else if (stageMode === "lineart") {
    // Give the seven true silhouettes the strongest pencil weight; inner
    // closures (ears, arm seams, cone planes, beak and volume lines) stay one
    // step lighter so the drawing reads like a professional construction
    // sheet rather than a uniformly thick cartoon icon.
    const outerLineart = stageLineart.filter((item) => /闭合(?:外)?轮廓/u.test(String(item?.labelZh || "")));
    const innerLineart = stageLineart.filter((item) => !/闭合(?:外)?轮廓/u.test(String(item?.labelZh || "")));
    content = (outerLineart.length ? lineShapes(outerLineart, { stroke: "#30383D", opacity: 0.97, strokeWidth: 3.2, className: "color-process-lineart" }) : "")
      + (innerLineart.length ? lineShapes(innerLineart, { stroke: "#46545C", opacity: 0.86, strokeWidth: 2.05, className: "color-process-structure" }) : "")
      + (stageStructure.length ? lineShapes(stageStructure, { stroke: "#46545C", opacity: 0.82, strokeWidth: 1.8, className: "color-process-structure" }) : "");
  } else if (stageMode === "flatColor") {
    content = regions(allRegions, 0.88) + (stageLineart.length ? lineShapes(stageLineart, { stroke: "#64727A", opacity: 0.78, strokeWidth: 1.8, className: "color-process-draft" }) : "")
      + (stageStructure.length ? lineShapes(stageStructure, { stroke: "#46545C", opacity: 0.86, strokeWidth: 1.85, className: "color-process-structure" }) : "");
  } else if (stageMode === "details") {
    content = regions(allRegions, 0.84) + (stageLineart.length ? lineShapes(stageLineart, { stroke: "#30383D", opacity: 0.92, strokeWidth: 2.4, className: "color-process-lineart" }) : "")
      + (stageStructure.length ? lineShapes(stageStructure, { stroke: "#46545C", opacity: 0.92, strokeWidth: 2.0, className: "color-process-structure" }) : "");
    if (mode === "shading") {
      content += lineShapes(colorRegions.filter((item) => item.targetId && (step.colorTargetIds || []).includes(item.targetId)).slice(0, 4), { stroke: "#5B6570", fill: "#5B6570", opacity: 0.48, strokeWidth: 2, className: "color-process-shade" });
    }
  } else if (stageMode === "final") {
    content = regions(colorRegions, 0.84) + (stageLineart.length ? lineShapes(stageLineart, { stroke: "#30383D", opacity: 0.96, strokeWidth: 3.2, className: "color-process-lineart" }) : "")
      + (stageStructure.length ? lineShapes(stageStructure, { stroke: "#30383D", opacity: 0.96, strokeWidth: 2.45, className: "color-process-structure" }) : "");
  } else if (mode === "local-color") {
    content = regions(allRegions, 0.84) + (stageLineart.length ? lineShapes(stageLineart, { stroke: "#64727A", opacity: 0.78, strokeWidth: 1.8, className: "color-process-draft" }) : "");
  } else if (mode === "background") {
    content = regions(allRegions, 0.8) + (stageLineart.length ? lineShapes(stageLineart, { stroke: "#64727A", opacity: 0.7, strokeWidth: 1.6, className: "color-process-draft" }) : "");
  } else if (["lineart", "details"].includes(mode)) {
    content = regions(allRegions, 0.78) + (stageLineart.length ? lineShapes(stageLineart, { stroke: "#30383D", opacity: 0.9, strokeWidth: 2.8, className: "color-process-lineart" }) : "");
  } else if (["shading", "repair", "review"].includes(mode)) {
    content = regions(colorRegions, 0.84) + (stageLineart.length ? lineShapes(stageLineart, { stroke: "#30383D", opacity: 0.92, strokeWidth: 2.8, className: "color-process-lineart" }) : "");
    if (mode === "shading") {
      content += lineShapes(colorRegions.filter((item) => item.targetId && (step.colorTargetIds || []).includes(item.targetId)).slice(0, 4), { stroke: "#5B6570", fill: "#5B6570", opacity: 0.48, strokeWidth: 2, className: "color-process-shade" });
    }
  }
  // Dimension relations are useful on the paper, position, skeleton,
  // occlusion and draft boards.  Keep them out of colour/detail stages so a
  // learner can focus on the chosen colour area rather than a measurement
  // overlay that no longer controls the drawing.
  const order = Number(step?.order || 0);
  if (order >= 2 && order <= 6 && Array.isArray(draftGeometry.dimensionRelations) && draftGeometry.dimensionRelations.length) {
    content += renderGeneratedConstructionMarks(draftGeometry.dimensionRelations.slice(0, 4), course, geometry, {
      stroke: "#A4B1B7",
      opacity: 0.58,
      strokeWidth: 1.05,
      className: "color-process-dimension-relations",
      showLabels: order <= 4
    });
  }
  if (mode === "repair" && draftGeometry.repairMarks?.length) {
    content += renderGeneratedConstructionMarks(draftGeometry.repairMarks.slice(0, 4), course, geometry, { stroke: "#9B7445", opacity: 0.82, strokeWidth: 1.8, className: "color-process-correction", showLabels: false });
  }
  const showColorLabels = [9, 10, 11].includes(Number(step?.order || 0)) && ["flatColor", "details"].includes(stageMode);
  const colorLabelRegions = colorRegions.filter((item) => item.targetId && (step.colorTargetIds || []).includes(item.targetId));
  if (showColorLabels) content += renderGeneratedColorLabels(colorLabelRegions.length ? colorLabelRegions : allRegions, course, geometry, progress);
  const dimensionVisible = options.dimensionsVisible === true;
  const showLayerLegend = order >= 2 && order <= 8;
  return `
    <div class="color-process-board-shell" data-board-mode="${escapeHtml(mode)}" data-stage-mode="${escapeHtml(stageMode)}">
      <svg class="color-process-board" viewBox="0 0 1000 1414" preserveAspectRatio="xMidYMid meet" role="img" aria-label="第${step.order}步独立白纸过程板">
        <rect class="color-process-paper" x="0" y="0" width="1000" height="1414" fill="#FFFFFF" />
        <rect class="color-process-drawing-area" x="${geometry.x.toFixed(2)}" y="${geometry.y.toFixed(2)}" width="${geometry.drawWidth.toFixed(2)}" height="${geometry.drawHeight.toFixed(2)}" fill="#FFFFFF" stroke="#DEE6EA" stroke-width="2" />
        ${content}
        ${dimensionVisible ? renderGeneratedDimensionOverlay(course, step, geometry) : ""}
      </svg>
      ${showLayerLegend ? `<div class="color-process-board-legend" aria-label="过程线层说明"><span><i class="is-guide" aria-hidden="true"></i>浅灰：定位/轴线</span><span><i class="is-draft" aria-hidden="true"></i>蓝灰：浅稿/结构</span><span><i class="is-outer" aria-hidden="true"></i>深色：闭合轮廓</span></div>` : ""}
    </div>
  `;
}

function getGeneratedDimensionAnnotations(course, step) {
  if (Number(step?.order || 0) >= 2 && Number(step?.order || 0) <= 5) return getGeneratedPaperDimensionAnnotations(course);
  if (Array.isArray(step?.dimensionAnnotations) && step.dimensionAnnotations.length) return step.dimensionAnnotations.slice(0, 4);
  if (Number(step?.order || 0) >= 7) return course.steps?.[1]?.dimensionAnnotations?.slice(0, 4) || [];
  return [];
}

function renderGeneratedDimensionCard(course, step, ui) {
  const annotations = getGeneratedDimensionAnnotations(course, step);
  if (!annotations.length) return "";
  const defaultVisible = Number(step.order || 0) <= 6;
  const visible = ui.dimensionsVisible === undefined ? defaultVisible : ui.dimensionsVisible !== false;
  return `
    <section class="color-dimension-card ${visible ? "is-visible" : "is-hidden"}" aria-label="尺寸标注">
      <div class="color-dimension-heading"><div><strong>尺寸</strong><small>${visible ? "辅助线已显示" : "辅助线已隐藏"}</small></div><button class="color-dimensions-toggle" data-color-dimensions-toggle data-color-course-id="${escapeHtml(course.courseId)}" type="button" aria-pressed="${visible ? "true" : "false"}">${visible ? "隐藏尺寸标注" : "显示尺寸标注"}</button></div>
      <ul>${visible ? annotations.slice(0, 4).map((item) => `<li>${escapeHtml(item.labelZh || "尺寸辅助线")}</li>`).join("") : "<li>尺寸线已隐藏，画布大小不变。</li>"}</ul>
    </section>
  `;
}

function renderGeneratedReferenceFigure(course, step, progress = getGeneratedArtProgress(course)) {
  const ui = getColorCourseUi(course.courseId);
  const order = Number(step?.order || 0);
  if (order === 13) {
    const url = getColorReferenceImageUrl(course.referenceImageId);
    const ratio = Math.max(0.1, Number(course.sourceImage?.width || 1) / Math.max(1, Number(course.sourceImage?.height || 1)));
    const dimensionsVisible = ui.dimensionsVisible === true;
    return `
      <div class="color-reference-review-comparison">
        ${renderGeneratedProcessBoard(course, step, progress, { dimensionsVisible })}
        <figure class="color-reference-source-card" style="--reference-ratio:${ratio}">${url ? `<img src="${escapeHtml(url)}" alt="${escapeHtml(course.titleZh)}参考图" />` : `<div class="color-reference-image-loading">图片正在加载</div>`}<figcaption>参考图 · 完成对照</figcaption></figure>
      </div>
    `;
  }
  if (order === 1) {
    const url = getColorReferenceImageUrl(course.referenceImageId);
    const ratio = Math.max(0.1, Number(course.sourceImage?.width || 1) / Math.max(1, Number(course.sourceImage?.height || 1)));
    return `
      <figure class="color-reference-source-card color-reference-source-card-small color-reference-step-one" style="--reference-ratio:${ratio}">${url ? `<img src="${escapeHtml(url)}" alt="${escapeHtml(course.titleZh)}参考图" />` : `<div class="color-reference-image-loading">图片正在加载</div>`}<figcaption>原图只作选色参照；从第 2 步开始在独立白纸过程板上画。</figcaption></figure>
    `;
  }
  const defaultVisible = order <= 6;
  const dimensionsVisible = ui.dimensionsVisible === undefined ? defaultVisible : ui.dimensionsVisible !== false;
  return renderGeneratedProcessBoard(course, step, progress, { dimensionsVisible });
}

function renderGeneratedColorCourseLesson(course) {
  const header = $("#artLessonHeader");
  const sections = $("#artLessonSections");
  const pack = buildColorCoursePack(course);
  const progress = getGeneratedArtProgress(course);
  const ui = getColorCourseUi(course.courseId);
  const stepIndex = Math.max(0, Math.min(course.steps.length - 1, Number(ui.currentStepIndex || 0)));
  const step = course.steps[stepIndex];
  const stepProgress = progress.art.steps?.[`art:${step.id}`] || {};
  const completedCount = course.steps.filter((item) => progress.art.steps?.[`art:${item.id}`]?.finishedAt).length;
  const selectedPaper = getGeneratedPaperVariant(course, progress);
  const actions = stepIndex === 1 && selectedPaper
    ? [`在A4纸上轻轻画出 ${Number(selectedPaper.widthCm).toFixed(1)}×${Number(selectedPaper.heightCm).toFixed(1)} cm边界。`, `左右各留 ${Number(selectedPaper.marginLeftCm ?? selectedPaper.marginHorizontalCm).toFixed(1)} cm，上下各留 ${Number(selectedPaper.marginTopCm ?? selectedPaper.marginVerticalCm).toFixed(1)} cm。`]
    : step.actionsZh || [];
  const requiredIds = getGeneratedColorStepPaletteTargetIds(course, step);
  const requiredTargets = requiredIds.map((targetId) => course.paletteTargets.find((target) => target.id === targetId));
  // Treat a missing target as incomplete as well.  Previously the render
  // filtered missing targets before calculating `canComplete`, so a malformed
  // or legacy course could show an enabled button that then silently failed
  // in completeColorCourseStep().
  const missingColorTargets = requiredTargets.filter((target) => !target?.id || !progress.art.paletteSelections?.[target.id]);
  const structureGateReason = colorStructureGateReason(course, step);
  const canComplete = missingColorTargets.length === 0 && !structureGateReason;
  const missingText = missingColorTargets.map((target) => target.roleZh || target.targetColorZh || target.id || "本步色组").join("、");
  const paletteDisplayIds = requiredIds.length ? requiredIds : (step.processColorTargetIds?.length ? step.processColorTargetIds : []);
  header.innerHTML = `
    <div class="course-topline color-course-heading">
      <div><h1>${escapeHtml(course.titleZh)}</h1></div>
      <span class="color-reference-progress">${completedCount} / ${course.steps.length}</span>
    </div>
    ${renderCourseStartSettings("art", progress.art, course.steps)}
  `;
  sections.innerHTML = `
    <nav class="color-step-index color-reference-step-index" aria-label="步骤">
      ${course.steps.map((item, index) => {
        const complete = Boolean(progress.art.steps?.[`art:${item.id}`]?.finishedAt);
        const current = index === stepIndex;
        const locked = index > firstIncompleteColorStepIndex(course, progress);
        return `<button class="${current ? "is-current" : ""} ${complete ? "is-complete" : ""}" data-color-step-jump="${index}" data-color-course-id="${escapeHtml(course.courseId)}" type="button" ${current ? 'aria-current="step"' : ""} ${locked ? "disabled" : ""}><span>${complete ? "✓" : index + 1}</span>${current ? `<strong>${escapeHtml(item.titleZh)}</strong>` : ""}</button>`;
      }).join("")}
    </nav>
    <article class="course-card color-reference-step-card">
      <div class="color-current-step-heading"><span>${stepIndex + 1} / ${course.steps.length}</span><h2>${escapeHtml(step.titleZh)}</h2></div>
      <div class="color-reference-work-layout">
        <div class="color-reference-process-column">
          ${renderGeneratedReferenceFigure(course, step, progress)}
        </div>
        <aside class="color-reference-guide-column">
          <div class="color-reference-guide-panel">
            <ol class="color-step-actions">${actions.map((action) => `<li>${escapeHtml(action)}</li>`).join("")}</ol>
            ${renderGeneratedDimensionCard(course, step, ui)}
            ${stepIndex === 1 ? renderGeneratedPaperChoices(course, progress) : ""}
            ${requiredIds.length ? renderGeneratedPaletteChoices(course, progress, requiredIds) : ""}
            ${requiredIds.length || !paletteDisplayIds.length ? "" : renderGeneratedPaletteSummary(course, progress, paletteDisplayIds)}
            ${renderGeneratedSelectedColors(course, step, progress)}
            ${missingText ? `<p class="color-reference-missing" role="status">还需选择：${escapeHtml(missingText)}</p>` : ""}
            ${structureGateReason ? `<p class="color-reference-missing" role="status">本步暂不能完成：${escapeHtml(structureGateReason)}</p>` : ""}
            ${step.completionStandardZh ? `<p class="color-reference-check">${escapeHtml(step.completionStandardZh)}</p>` : ""}
          </div>
        </aside>
      </div>
      <div class="color-course-nav color-reference-nav">
        <button class="button secondary" data-color-step-nav="-1" data-color-course-id="${escapeHtml(course.courseId)}" type="button" ${stepIndex === 0 ? "disabled" : ""}>上一步</button>
        <button class="button primary" data-color-step-complete="${escapeHtml(step.id)}" data-color-course-id="${escapeHtml(course.courseId)}" type="button" ${stepProgress.finishedAt || !canComplete ? "disabled" : ""}>${stepProgress.finishedAt ? "已完成" : "完成本步"}</button>
        <button class="button secondary" data-color-step-nav="1" data-color-course-id="${escapeHtml(course.courseId)}" type="button" ${!stepProgress.finishedAt || stepIndex === course.steps.length - 1 ? "disabled" : ""}>下一步</button>
      </div>
    </article>
  `;
  scrollCurrentColorStepIntoView(sections);
  return pack;
}

function renderColorChoiceLesson() {
  const header = $("#artLessonHeader");
  const sections = $("#artLessonSections");
  if (!header || !sections) return;
  // The legacy five-course catalog remains available to the data layer, but
  // it is no longer a primary student route.  A stale hash or an older local
  // activeCourseId can otherwise render the withdrawn puppy lesson before the
  // route normalizer gets a chance to send the student to the reference-image
  // workspace.  Only a locally generated reference course may render here.
  const generatedCourses = getGeneratedColorCourses();
  const colorState = normalizeColorPrimaryEntryState();
  const course = generatedCourses.find((item) => item.courseId === colorState.activeCourseId) ||
    generatedCourses.find((item) => item.courseId === colorState.selectedCourseId) ||
    null;
  if (!course) {
    header.innerHTML = `
      <div class="color-course-empty">
        <h1>参考图课程</h1>
        <a class="button primary" href="#color-work-choice" data-go-view="color-work-choice">选择参考图</a>
      </div>
    `;
    sections.innerHTML = "";
    return;
  }
  if (course.generatedFromReference) {
    if (!canRenderGeneratedProcessBoard(course)) {
      header.innerHTML = `
        <div class="color-course-empty">
          <h1>参考图课程</h1>
          <p class="color-reference-error">这张参考图缺少专业过程板，请重新上传并生成课程。</p>
          <a class="button primary" href="#color-work-choice" data-go-view="color-work-choice">重新选择参考图</a>
        </div>
      `;
      sections.innerHTML = "";
      return;
    }
    renderGeneratedColorCourseLesson(course);
    return;
  }
  const pack = buildColorCoursePack(course);
  const progress = initializeCourseProgress(pack);
  const ui = getColorCourseUi(course.courseId);
  const stepIndex = Math.max(0, Math.min(course.steps.length - 1, Number(ui.currentStepIndex || 0)));
  const step = course.steps[stepIndex];
  const stepProgress = progress.art.steps?.[`art:${step.id}`] || {};
  const completedCount = course.steps.filter((item) => progress.art.steps?.[`art:${item.id}`]?.finishedAt).length;
  const allComplete = completedCount === course.steps.length;
  const materialNames = resolveColorMaterialNames(step.materialRefs || []);
  const stepColors = course.palette.filter((item) => (step.colorRefs || []).includes(item.code));
  const readAloud = renderReadAloudButton(
    `art:${course.courseId}:${step.id}`,
    normalizeReadAloudConfig({ spokenTextZh: step.teacherAudioZh }, step.teacherAudioZh)
  );
  header.innerHTML = `
    <div class="course-topline color-course-heading">
      <div>
        <h1>${escapeHtml(course.titleZh)}</h1>
        ${progress.art.finishedAt ? `<span class="color-course-status">已完成</span>` : ""}
      </div>
    </div>
    ${renderCourseStartSettings("art", progress.art, course.steps)}
    <details class="color-course-material-overview">
      <summary>
        <span class="color-course-material-summary">
          <strong>材料</strong>
          <span class="color-course-material-codes">${course.palette.map((item) => `<span>${escapeHtml(item.code)}</span>`).join("")}</span>
        </span>
      </summary>
      <div class="color-course-overview-row">
        <section class="color-course-overview-group">
          <h3>其他材料</h3>
          <div class="student-chip-list">
            ${resolveColorMaterialNames(course.materials).map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
          </div>
        </section>
        <section class="color-course-overview-group">
          <h3>本课六色</h3>
          <div class="color-palette-grid compact">
            ${course.palette.map((item) => `<div><strong>${escapeHtml(item.code)}</strong><span>${escapeHtml(item.nameZh)}</span></div>`).join("")}
          </div>
        </section>
      </div>
    </details>
  `;
  sections.innerHTML = `
    <nav class="color-step-index" aria-label="步骤">
      ${course.steps.map((item, index) => {
        const complete = Boolean(progress.art.steps?.[`art:${item.id}`]?.finishedAt);
        const current = index === stepIndex;
        return `
          <button class="${current ? "is-current" : ""} ${complete ? "is-complete" : ""}" data-color-step-jump="${index}" data-color-course-id="${escapeHtml(course.courseId)}" aria-label="第 ${index + 1} 步 ${escapeHtml(item.titleZh)}" ${current ? 'aria-current="step"' : ""} type="button">
            <span>${current ? `第 ${index + 1} 步` : index + 1}</span>
            ${current ? `<strong>${escapeHtml(item.titleZh)}</strong>` : ""}
          </button>
        `;
      }).join("")}
    </nav>
    <article class="course-card color-current-step" data-image-asset-hook="${escapeHtml(step.diagramRequirement?.assetId || "")}">
      <div class="color-current-step-heading">
        <span>第 ${stepIndex + 1}/14 步</span>
        ${renderPromptRow(`<h2>${escapeHtml(step.titleZh)}</h2>`, readAloud)}
      </div>
      ${renderColorImageFrame({
        kind: "step",
        courseId: course.courseId,
        assetId: step.diagramRequirement?.assetId || `${course.courseId}_${step.id}`,
        stepId: step.id,
        url: step.diagramRequirement?.assetUrl || "",
        altZh: `${course.titleZh} ${step.titleZh}`
      })}
      ${(step.actionsZh || []).some((action) => normalizeSentenceAnswer(action) === normalizeSentenceAnswer(step.studentVoiceZh)) ? "" : `<p class="color-step-voice">${escapeHtml(step.studentVoiceZh)}</p>`}
      <ol class="color-step-actions">${step.actionsZh.map((action) => `<li>${escapeHtml(action)}</li>`).join("")}</ol>
      <section class="color-step-materials">
        <h3>材料</h3>
        <div class="student-chip-list">
          ${materialNames.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
          ${stepColors.map((item) => `<span>${escapeHtml(item.code)} · ${escapeHtml(item.nameZh)}</span>`).join("")}
        </div>
      </section>
      ${renderColorQualityCheck(step.completionStandardZh, step.selfCheckZh)}
      <div class="color-course-nav">
        ${stepIndex > 0 ? `<button class="button secondary" data-color-step-nav="-1" data-color-course-id="${escapeHtml(course.courseId)}" type="button">上一步</button>` : ""}
        ${stepProgress.finishedAt ? "" : `<button class="button primary" data-color-step-complete="${escapeHtml(step.id)}" data-color-course-id="${escapeHtml(course.courseId)}" type="button">完成本步</button>`}
        ${stepProgress.finishedAt && stepIndex < course.steps.length - 1 ? `<button class="button primary" data-color-step-nav="1" data-color-course-id="${escapeHtml(course.courseId)}" type="button">下一步</button>` : ""}
        ${stepIndex === course.steps.length - 1 && allComplete && !progress.art.finishedAt ? `<button class="button success" data-color-course-complete="${escapeHtml(course.courseId)}" type="button">完成课程</button>` : ""}
        ${stepProgress.finishedAt ? `<span class="color-step-completed-status" role="status"><span aria-hidden="true">✓</span> 本步已完成</span>` : ""}
      </div>
    </article>
  `;
  scrollCurrentColorStepIntoView(sections);
}

function renderArtLesson() {
  const header = $("#artLessonHeader");
  const sections = $("#artLessonSections");
  if (!header || !sections) return;
  const status = getColorPlanetDataStatus();
  if (status === "ready" && colorPlanetCatalog && colorCardRegister) {
    header.removeAttribute?.("aria-busy");
    sections.removeAttribute?.("aria-busy");
    renderColorChoiceLesson();
    return;
  }
  if (status === "error") {
    header.setAttribute?.("aria-busy", "false");
    sections.setAttribute?.("aria-busy", "false");
    header.innerHTML = renderColorDataError();
    sections.innerHTML = "";
    return;
  }
  header.setAttribute?.("aria-busy", "true");
  sections.setAttribute?.("aria-busy", "true");
  header.innerHTML = renderColorLoadingSkeleton("course");
  sections.innerHTML = renderColorCourseLoadingSkeleton();
}

function normalizeReadAloudConfig(config = {}, fallbackText = "", fallbackPolicy = "instruction_only") {
  config ||= {};
  return {
    policy: config.policy || fallbackPolicy || "instruction_only",
    spokenTextZh: safePlainText(config.spokenTextZh || fallbackText || "", 500),
    optionSpokenTexts: Array.isArray(config.optionSpokenTexts) ? config.optionSpokenTexts.map((item) => safePlainText(item, 120)).filter(Boolean).slice(0, 8) : [],
    audioAssetId: safeId(config.audioAssetId || ""),
    slowAudioAssetId: safeId(config.slowAudioAssetId || ""),
    audioUrl: safePlainText(config.audio?.url || config.audioUrl || "", 400),
    voiceId: safePlainText(config.audio?.voiceId || "", 80),
    textHash: safePlainText(config.audio?.textHash || "", 80)
  };
}

function getReadAloudText(config, options = {}) {
  if (!config || config.policy === "disabled_during_assessment") return "";
  if (options.assessment && options.targetText && config.spokenTextZh?.includes(options.targetText)) return "";
  if (config.policy === "prompt_and_options" && config.optionSpokenTexts?.length) {
    return [config.spokenTextZh, ...config.optionSpokenTexts.map((item, index) => `${String.fromCharCode(65 + index)}，${item}`)].filter(Boolean).join("。");
  }
  return config.spokenTextZh || "";
}

function renderReadAloudButton(activityKey, config, options = {}) {
  const text = getReadAloudText(config, options);
  if (!text) return "";
  return `<button class="read-aloud-icon" data-read-aloud="${escapeHtml(activityKey)}" data-read-text="${escapeHtml(text)}" data-audio-url="${escapeHtml(config.audioUrl || "")}" data-audio-asset="${escapeHtml(config.audioAssetId || "")}" data-slow-audio-asset="${escapeHtml(config.slowAudioAssetId || "")}" data-voice-id="${escapeHtml(config.voiceId || "")}" data-text-hash="${escapeHtml(config.textHash || "")}" data-assessment-risk="${options.assessmentRisk ? "true" : ""}" type="button" aria-label="朗读题目">${speakerIconSvg(false)}</button>`;
}

function speakerIconSvg(playing = false) {
  return `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4.75 9.25h3.1l4.4-3.35v12.2l-4.4-3.35h-3.1z"></path>
      <path d="M16.1 8.2c1.05.95 1.65 2.24 1.65 3.8s-.6 2.85-1.65 3.8"></path>
      ${playing ? `<path d="M18.85 6.1c1.55 1.5 2.4 3.47 2.4 5.9s-.85 4.4-2.4 5.9"></path>` : ""}
    </svg>
  `;
}

function renderPromptRow(textHtml, readButton = "", className = "") {
  return `<div class="prompt-row ${escapeHtml(className)}"><div class="prompt-text">${textHtml}${readButton}</div></div>`;
}

function toggleReadAloud(button) {
  const key = button.dataset.readAloud || "";
  if (currentReadAloud.key === key && button.classList.contains("is-playing")) {
    stopReadAloud();
    return;
  }
  stopReadAloud();
  const text = button.dataset.readText || "";
  if (!text) {
    button.dataset.error = "true";
    button.title = "没有播放成功，请再点一次";
    return;
  }
  const audioUrl = button.dataset.audioUrl || "";
  recordReadAloudUse(key, {
    voiceSource: audioUrl || button.dataset.audioAsset ? "pack_audio" : "device_tts",
    slow: button.dataset.slow === "true",
    assessmentInvalidated: button.dataset.assessmentRisk === "true"
  });
  if (audioUrl) {
    const audio = new Audio(audioUrl);
    audio.onended = () => stopReadAloud(false);
    audio.onerror = () => {
      recordReadAloudUse(key, { failed: true, voiceSource: "pack_audio" });
      playReadAloudWithDeviceVoice(button, key, text);
    };
    button.classList.add("is-playing");
    button.setAttribute("aria-label", "停止朗读");
    button.innerHTML = speakerIconSvg(true);
    currentReadAloud = { key, audio, utterance: null, button };
    audio.play().catch(() => {
      recordReadAloudUse(key, { failed: true, voiceSource: "pack_audio" });
      playReadAloudWithDeviceVoice(button, key, text);
    });
    return;
  }
  playReadAloudWithDeviceVoice(button, key, text);
}

function playReadAloudWithDeviceVoice(button, key, text) {
  if ("speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined") {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "zh-CN";
    utterance.rate = button.dataset.slow === "true" ? 0.85 : 0.92;
    utterance.volume = 1;
    const voices = speechSynthesis.getVoices?.() || [];
    utterance.voice = selectBestChineseVoice(voices);
    utterance.onend = () => stopReadAloud(false);
    utterance.onerror = () => {
      recordReadAloudUse(key, { failed: true });
      button.dataset.error = "true";
      button.title = "没有播放成功，请再点一次";
      stopReadAloud(false);
    };
    button.classList.add("is-playing");
    button.setAttribute("aria-label", "停止朗读");
    button.innerHTML = speakerIconSvg(true);
    currentReadAloud = { key, utterance, audio: null, button };
    speechSynthesis.speak(utterance);
  } else {
    recordReadAloudUse(key, { failed: true, voiceSource: "unavailable" });
    button.dataset.error = "true";
    button.title = "没有播放成功，请再点一次";
  }
}

function selectBestChineseVoice(voices = []) {
  const zhVoices = voices.filter((voice) => /zh|cmn|Chinese|中文/i.test(`${voice.lang} ${voice.name}`));
  const quality = /(natural|premium|google|microsoft|ting|mei|xia|yao|siri|婷婷|晓|美|女)/i;
  return zhVoices.find((voice) => quality.test(voice.name)) || zhVoices[0] || null;
}

function stopReadAloud(cancel = true) {
  if (cancel && "speechSynthesis" in window) speechSynthesis.cancel();
  if (currentReadAloud.audio) {
    currentReadAloud.audio.pause();
    currentReadAloud.audio.currentTime = 0;
  }
  currentReadAloud.button?.classList.remove("is-playing");
  currentReadAloud.button?.setAttribute("aria-label", "朗读题目");
  if (currentReadAloud.button) currentReadAloud.button.innerHTML = speakerIconSvg(false);
  currentReadAloud = { key: "", utterance: null, audio: null, button: null };
}

function recordReadAloudUse(key, detail = {}) {
  const progress = getCourseProgress();
  const bucket = getCourseBucket(progress, key);
  const item = bucket[key] || {};
  bucket[key] = {
    ...item,
    readAloudUsed: true,
    readAloudCount: (item.readAloudCount || 0) + (detail.failed ? 0 : 1),
    voiceSource: detail.voiceSource || item.voiceSource || "device_tts",
    readAloudSlowUsed: Boolean(detail.slow || item.readAloudSlowUsed),
    readAloudFailed: Boolean(detail.failed || item.readAloudFailed),
    assessmentInvalidated: Boolean(detail.assessmentInvalidated || item.assessmentInvalidated),
    updatedAt: new Date().toISOString()
  };
  saveState();
}

function renderArtStep(pack, step, index, progress) {
  const key = `art:${step.id}`;
  const itemProgress = progress.art.steps[key] || {};
  if (step.type === "break" || step.id === "break") return renderBreakCard(key, step.titleZh || step.title || "休息一下", step.plannedMinutes || 5, itemProgress, step.instructionZh || step.parentPromptZh || "");
  const student = step.studentVisible || {};
  const taskZh = student.taskZh || step.childActionZh || step.instructionZh || "按图完成这一小步";
  const teacherAudioZh = student.teacherAudioZh || step.readAloud?.spokenTextZh || step.narration?.textZh || taskZh;
  const readAloudSource = step.readAloud || step.narration || {};
  const readAloud = normalizeReadAloudConfig({ ...readAloudSource, spokenTextZh: teacherAudioZh }, teacherAudioZh, "full");
  const lock = getArtStepLock(pack, step, progress);
  const asset = resolveArtImageAsset(pack, step.imageAssetId || step.referenceAssetId || "");
  const materialsAndColorCodes = student.materialsAndColorCodes || {};
  const stepPaletteRows = materialsAndColorCodes.colorRoles?.length ? materialsAndColorCodes.colorRoles : getArtPaletteRows(pack, step);
  const materialsZh = Array.isArray(materialsAndColorCodes.materialsZh)
    ? materialsAndColorCodes.materialsZh
    : Array.isArray(student.materialsZh)
      ? student.materialsZh
      : [];
  const operationStepsZh = Array.isArray(student.operationStepsZh) ? student.operationStepsZh : [step.instructionZh || taskZh].filter(Boolean);
  return `
    <article class="course-card art-step-card ${lock.locked ? "is-locked" : ""}" data-course-card="${escapeHtml(key)}" ${lock.locked ? `data-art-locked="${escapeHtml(lock.gateId)}"` : ""}>
      <div class="course-card-head">
        <div><span>${index + 1}</span>${renderPromptRow(`<h3>${escapeHtml(step.title)}</h3>`, "")}</div>
        <strong>${step.plannedMinutes || 0} 分钟</strong>
      </div>
      ${lock.locked ? `<div class="pack-warning art-lock-message">先完成第 ${lock.requiredOrder} 步：${escapeHtml(lock.messageZh || "草稿检查完成后，才能打开下一步。")}</div>` : ""}
      <div class="art-step-layout">
        ${renderArtImageFrame(asset, step)}
        <div class="art-action-panel">
          <div class="art-step-facts">
            <section class="art-task-section">
              <strong>任务</strong>
              <p class="art-action-line">${escapeHtml(taskZh)}</p>
            </section>
            ${(materialsZh.length || stepPaletteRows.length) ? `
              <section class="art-step-materials">
                <strong>材料与色号</strong>
                ${renderArtTextList(materialsZh)}
                ${renderArtPaletteRows(stepPaletteRows, `第 ${index + 1} 步色板`)}
                ${materialsAndColorCodes.noteZh ? `<p class="art-material-note">${escapeHtml(materialsAndColorCodes.noteZh)}</p>` : ""}
              </section>
            ` : ""}
            <section>
              <strong>操作步骤</strong>
              ${renderArtTextList(operationStepsZh, taskZh)}
            </section>
            <section>
              <strong>完成标准</strong>
              ${renderArtTextList(student.completionStandardZh, step.successCriteriaZh || "完成当前步骤")}
            </section>
            <section>
              <strong>自查</strong>
              ${renderArtTextList(student.selfCheckZh, step.completionCheckZh || "对照步骤图检查")}
            </section>
            <section>
              <strong>常见问题与修正</strong>
              ${renderArtProblemCorrections(student.commonProblemsAndCorrectionsZh)}
            </section>
            <section class="art-teacher-audio">
              <strong>教师朗读</strong>
              ${renderPromptRow(`<p>${escapeHtml(teacherAudioZh)}</p>`, renderReadAloudButton(key, readAloud))}
            </section>
          </div>
          ${renderArtParentOnly(step.parentOnly)}
          <div class="actions compact">
            ${step.hintLevels?.length ? `<button class="button ghost compact-button" data-art-hint="${escapeHtml(key)}" data-hint-level="1" ${lock.locked ? "disabled" : ""} type="button">看小提示</button>` : ""}
          </div>
          <div class="art-hints">${(step.hintLevels || []).map((hint, hintIndex) => `<p data-art-hint-text="${escapeHtml(key)}" data-hint-index="${hintIndex + 1}" hidden>${escapeHtml(hint.textZh || hint)}</p>`).join("")}</div>
          <div class="actions compact">
            <button class="button success compact-button" data-course-complete="${escapeHtml(key)}" ${lock.locked ? "disabled" : ""} type="button">完成</button>
            <button class="button secondary compact-button" data-course-result="${escapeHtml(key)}" data-result-value="modeled" ${lock.locked ? "disabled" : ""} type="button">需要帮助</button>
            <button class="button secondary compact-button" data-course-pause="art" type="button">暂停</button>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderArtImageFrame(asset, step) {
  const label = step.title || step.titleZh || "步骤图";
  if (!asset?.url) {
    return `
      <div class="art-image-frame art-image-missing" role="status">
        <span>${step.imageAssetId ? "步骤图文件暂未到位" : "学习包未提供步骤图"}</span>
        ${step.imageAssetId ? `<small>缺少：${escapeHtml(step.imageAssetId)}</small>` : ""}
      </div>
    `;
  }
  const stepNumber = Number(step.order || 0) || "";
  const stepLabel = stepNumber ? `第${stepNumber}步` : "本步骤";
  const alt = asset.altZh || label;
  return `
    <div class="art-image-frame art-image-loading" data-art-image-frame="true" data-art-image-step="${escapeHtml(stepNumber || label)}" data-art-image-base-url="${escapeHtml(asset.url)}" data-art-image-alt="${escapeHtml(alt)}">
      <span class="art-image-loading-label" data-art-image-loading-label="true">${escapeHtml(stepLabel)}图片正在加载</span>
      <button class="art-image-preview" data-art-image-open="${escapeHtml(asset.url)}" data-art-image-alt="${escapeHtml(alt)}" type="button">
        <img src="${escapeHtml(asset.url)}" alt="${escapeHtml(alt)}" loading="eager" decoding="async" />
        <small>可放大查看</small>
      </button>
      <div class="art-image-fallback" role="status" hidden>
        <span>${escapeHtml(stepLabel)}图片加载失败</span>
        <button class="button secondary compact-button" data-art-image-retry="true" type="button">重新加载图片</button>
      </div>
    </div>
  `;
}

function preloadArtLessonImages(pack) {
  if (typeof Image !== "function") return;
  const steps = getArtLessonSteps(pack);
  for (const step of steps) {
    const asset = resolveArtImageAsset(pack, step.imageAssetId || step.referenceAssetId || "");
    if (!asset?.url || artImagePreloadCache.has(asset.url)) continue;
    const image = new Image();
    image.decoding = "async";
    image.loading = "eager";
    image.src = asset.url;
    artImagePreloadCache.set(asset.url, image);
  }
}

function handleArtImageLoad(event) {
  const image = event.target;
  if (image?.matches?.(".art-lightbox-panel img")) {
    const panel = image.closest(".art-lightbox-panel");
    panel?.querySelector?.(".art-lightbox-loading")?.setAttribute("hidden", "");
    return;
  }
  if (!image?.matches?.(".art-image-frame img")) return;
  const frame = image.closest("[data-art-image-frame]");
  if (!frame) return;
  frame.classList.remove("art-image-loading", "is-error");
  frame.classList.add("is-loaded");
  frame.querySelector("[data-art-image-loading-label]")?.setAttribute("hidden", "");
  const fallback = frame.querySelector(".art-image-fallback");
  if (fallback) fallback.hidden = true;
  const preview = frame.querySelector(".art-image-preview");
  if (preview) preview.hidden = false;
  image.hidden = false;
}

function handleArtImageError(event) {
  const image = event.target;
  if (image?.matches?.(".art-lightbox-panel img")) {
    const panel = image.closest(".art-lightbox-panel");
    panel?.querySelector?.(".art-lightbox-loading")?.setAttribute("hidden", "");
    const error = panel?.querySelector?.(".art-lightbox-error");
    if (error) error.hidden = false;
    image.hidden = true;
    return;
  }
  if (!image?.matches?.(".art-image-frame img")) return;
  const frame = image.closest("[data-art-image-frame]");
  if (!frame) return;
  frame.classList.remove("art-image-loading", "is-loaded");
  frame.classList.add("is-error");
  frame.querySelector("[data-art-image-loading-label]")?.setAttribute("hidden", "");
  image.hidden = true;
  const preview = frame.querySelector(".art-image-preview");
  if (preview) preview.hidden = true;
  const fallback = frame.querySelector(".art-image-fallback");
  if (fallback) fallback.hidden = false;
}

function retryArtImage(button) {
  const frame = button.closest("[data-art-image-frame]");
  if (!frame || frame.dataset.artImageRetried === "true") return;
  const baseUrl = frame.dataset.artImageBaseUrl || "";
  const image = frame.querySelector("img");
  const preview = frame.querySelector(".art-image-preview");
  if (!baseUrl || !image || !preview) return;
  const retryUrl = `${baseUrl}${baseUrl.includes("?") ? "&" : "?"}retry=${Date.now()}`;
  frame.dataset.artImageRetried = "true";
  frame.classList.remove("is-error", "is-loaded");
  frame.classList.add("art-image-loading");
  frame.querySelector("[data-art-image-loading-label]")?.removeAttribute("hidden");
  const fallback = frame.querySelector(".art-image-fallback");
  if (fallback) fallback.hidden = true;
  preview.hidden = false;
  preview.dataset.artImageOpen = retryUrl;
  image.hidden = false;
  image.src = retryUrl;
}

function resolveArtImageAsset(pack, assetId) {
  const id = safeId(assetId || "");
  if (!id) return null;
  const manifest = pack?.art?.assetManifest;
  const asset = manifest?.assets?.find((item) => item.id === id);
  if (!asset || !/^image\/(png|jpeg|webp)$/.test(asset.mime || "")) return null;
  const fileName = sanitizeAssetFileName(asset.fileName || "");
  if (!fileName) return null;
  const basePath = sanitizeAssetBasePath(pack?.art?.assetBasePath || "assets/art/color-planet-lesson-01");
  return {
    id,
    url: `${basePath}/${fileName}`,
    mime: asset.mime,
    altZh: safePlainText(asset.altZh || asset.alt || "", 120)
  };
}

function openArtImageLightbox(url, alt = "步骤图") {
  if (!url || !document?.body) return;
  closeArtImageLightbox();
  const overlay = document.createElement("div");
  overlay.className = "art-lightbox";
  overlay.dataset.artLightbox = "true";
  overlay.innerHTML = `
    <div class="art-lightbox-panel" role="dialog" aria-modal="true" aria-label="${escapeHtml(alt)}">
      <button class="art-lightbox-close" data-art-lightbox-close="true" type="button" aria-label="关闭步骤图">×</button>
      <span class="art-lightbox-loading">步骤图正在加载</span>
      <img src="${escapeHtml(url)}" alt="${escapeHtml(alt)}" loading="eager" decoding="async" />
      <div class="art-lightbox-error" role="status" hidden>
        <span>放大图没有加载成功</span>
        <button class="button secondary compact-button" data-art-lightbox-close="true" type="button">返回步骤卡</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
}

function closeArtImageLightbox() {
  document.querySelector("[data-art-lightbox]")?.remove();
}

function getArtStepLock(pack, step, progress) {
  const steps = getArtLessonSteps(pack);
  const currentOrder = Number(step.order || 0);
  const gateStep = steps.find((item) => item.hardGate?.requiredBeforeNext && Number(item.order || 0) < currentOrder);
  if (!gateStep) return { locked: false };
  const gateKey = `art:${gateStep.id}`;
  const completed = Boolean(progress?.art?.steps?.[gateKey]?.finishedAt);
  return {
    locked: !completed,
    gateId: gateStep.hardGate?.id || gateStep.id,
    requiredOrder: gateStep.order,
    requiredStepId: gateStep.id,
    messageZh: gateStep.hardGate?.messageZh || "草稿检查完成后，才能打开下一步。"
  };
}

function renderArtCompletion(pack, progress) {
  return `
    <article class="course-card">
      <div class="course-card-head">
        <div><span>✓</span><h3>作品完成页</h3><p>${escapeHtml(pack.art?.completionCriteriaZh || "今天先到这里也很好")}</p></div>
      </div>
      ${pack.art?.reflection?.length ? `<div class="course-chip-list">${pack.art.reflection.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}</div>` : ""}
      <p class="pack-muted">作品照片只在家长明确选择后本地记录文件名，不会自动上传。</p>
    </article>
  `;
}

function getArtLessonSteps(pack) {
  return pack?.art?.steps || [];
}

function getArtSafetyNotes(pack) {
  const notes = (pack.art?.safetyNotesZh?.length ? pack.art.safetyNotesZh : ["优先使用无毒的水性马克笔", "保护桌面，保持通风", "成人在旁陪同"])
    .map((item) => sanitizeStudentFacingArtText(item, 160)).filter(Boolean);
  const materialText = (pack.art?.materials || []).map((item) => item.nameZh || item.name).join(" ");
  if (/酒精/.test(materialText) && !notes.some((item) => item.includes("通风"))) {
    return [...notes, "酒精马克笔需通风、保护桌面，并由成人陪同"];
  }
  return notes;
}

function bindArtworkPhotoInput() {
  const input = $("#artworkPhotoInput");
  if (!input || input.dataset.bound) return;
  input.dataset.bound = "true";
  input.addEventListener("change", () => {
    const file = input.files?.[0];
    if (!file) return;
    const progress = getCourseProgress();
    if (!/^image\/(png|jpeg|webp)$/.test(file.type) || file.size > 5 * 1024 * 1024) {
      $("#reportPanel").textContent = "作品照片需为 PNG/JPG/WebP，且小于5MB。";
      return;
    }
    progress.art.artworkPhotoExpected = true;
    progress.art.artworkFileName = safePlainText(file.name, 160);
    saveState();
    renderArtLesson();
  });
}

function getChineseLessonSections(pack) {
  const sections = pack.chinese?.lesson?.sections || [];
  if (sections.length) return sections;
  return [{
    id: "daily_words",
    type: "post_check",
    title: "字词认读",
    plannedMinutes: Math.max(3, Math.min(10, (pack.chinese?.characters?.length || 0) + (pack.chinese?.words?.length || 0))),
    childInstructionZh: "直接认读；能说明意思即可。",
    parentInstructionZh: "直接认读；能说明意思即可。",
    characters: (pack.chinese?.characters || []).map((item) => item.text),
    words: (pack.chinese?.words || []).map((item) => item.text),
    answerMode: "spoken"
  }];
}

function getEnglishLessonSteps(pack, mode = null) {
  if (isLetterPlanetTaskSystemPack(pack)) {
    const taskSystem = getLetterPlanetTaskSystem(pack);
    return (taskSystem?.activities || [])
      .filter((activity) => activity.activityType !== "exit_reflection")
      .filter((activity) => !(mode === "light" && (activity.standardOnly === true || activity.lightMode === "skip")))
      .map((activity, index) => ({
        ...activity,
        id: activity.activityId || activity.id || `activity_${index + 1}`,
        number: index + 1,
        titleZh: activity.titleZh || `活动 ${index + 1}`,
        minutesByMode: activity.minutesByMode || activity.plannedMinutesByMode || {}
      }));
  }
  if (isAdaptiveEnglishPack(pack)) {
    const activities = pack.english.lesson.activities || [];
    return activities
      .filter((activity) => !(mode === "light" && activity.standardOnly))
      .map((activity, index) => ({
        ...activity,
        id: activity.activityId || activity.id || `activity_${index + 1}`,
        number: index + 1,
        titleZh: activity.titleZh || `活动 ${index + 1}`,
        minutesByMode: activity.minutesByMode || activity.plannedMinutesByMode || {}
      }));
  }
  return pack?.english?.lesson?.steps || [];
}

function renderChineseSection(pack, section, index, progress) {
  const key = `chinese:${section.id}`;
  const itemProgress = progress.chinese.sections[key] || {};
  const sectionTitle = getStudentSectionTitle(section.title, "学习环节", section.markedTerms);
  if (section.type === "break" || section.id === "break") return renderBreakCard(key, sectionTitle || "休息一下", section.plannedMinutes || 5, itemProgress, getChineseSectionChildInstruction(section));
  const displayIndex = getChineseLessonSections(pack).slice(0, index).filter((item) => item.type !== "break" && item.id !== "break").length + 1;
  const assessment = ["post_check", "word_review"].includes(section.type);
  const childInstruction = getChineseSectionChildInstruction(section);
  const readText = assessment ? (childInstruction || "请按要求完成这一部分。") : [sectionTitle, childInstruction || section.prompt || ""].filter(Boolean).join("。");
  const readAloud = normalizeReadAloudConfig(section.readAloud, readText, assessment ? "instruction_only" : "full");
  const showParentCompletion = shouldRenderChineseSectionControls(section);
  const showParentFeedback = section.type !== "four_grid_retell" && section.id !== "four_grid_retell";
  return `
    <article class="course-card" data-course-card="${escapeHtml(key)}">
      <div class="course-card-head">
        <div><span>${displayIndex}</span>${renderPromptRow(`<h3>${escapeHtml(sectionTitle)}</h3>`, renderReadAloudButton(key, readAloud, { assessment, targetText: [...(section.characters || []), ...(section.words || [])].join("") }))}${childInstruction ? `<p>${renderAnnotatableChineseText(childInstruction, section.id, "instruction", null, { markedTerms: section.markedTerms })}</p>` : ""}</div>
      </div>
      ${renderChineseSectionBody(pack, section, itemProgress)}
      ${showParentCompletion ? renderCourseItemControls(key, itemProgress, getChineseSectionResultLabels(section)) : ""}
      ${showParentFeedback ? renderChineseSectionFeedbackControls(section, itemProgress) : ""}
    </article>
  `;
}

function shouldRenderChineseSectionControls(section) {
  // Four-grid retell and reading-comprehension sections complete from their
  // child interactions. They still expose section feedback where appropriate,
  // but must not show a duplicate parent-level "确认" button.
  if (section?.type === "four_grid_retell" || section?.id === "four_grid_retell") return false;
  if (section?.type === "comprehension" || section?.id === "comprehension") return false;
  const childKeys = getChineseSectionChildKeys(section);
  return !childKeys.length || getChineseObjectiveQuestions(section).length > 0;
}

function renderChineseSectionFeedbackControls(section, itemProgress = {}) {
  if (!section || section.type === "break" || section.id === "break") return "";
  return renderCourseResultControls(`chinese:${section.id}`, itemProgress, getChineseSectionResultLabels(section), "完成情况");
}

function getChineseSectionResultLabels(section) {
  const configured = Array.isArray(section?.sectionResultOptions) && section.sectionResultOptions.length
    ? section.sectionResultOptions
    : CHINESE_SECTION_DEFAULT_RESULT_OPTIONS;
  // Older packs sometimes listed only a subset; incomplete configuration
  // falls back to the complete four-state child-facing feedback set.
  const options = configured.length < CHINESE_SECTION_DEFAULT_RESULT_OPTIONS.length
    ? CHINESE_SECTION_DEFAULT_RESULT_OPTIONS
    : configured;
  const values = options.map((option) => {
    if (typeof option === "string") return { value: option, label: COURSE_RESULT_LABELS[option] };
    const value = String(option?.value || option?.id || "");
    const label = safePlainText(option?.labelZh || option?.label || COURSE_RESULT_LABELS[value] || "", 40);
    return { value, label };
  }).filter((option) => option.value && option.label);
  return Object.fromEntries(values.map((option) => [option.value, option.label]));
}

function getChineseSectionChildKeys(section) {
  if (section.prompts?.length) return section.prompts.map((_, index) => `chinese:${section.id}:grid:${index}`);
  return (section.questions || []).flatMap((question, index) => {
    const options = Array.isArray(question.options) ? question.options.filter(Boolean) : [];
    const spoken = question.answerMode === "spoken" || (!options.length && (question.recording || question.referenceAnswer || question.answer));
    return spoken ? [`chinese:${section.id}_${index}`] : [];
  });
}

function getChineseSectionChildInstruction(section) {
  if (section?.type === "comprehension") return "读文后回答。";
  if (section?.type === "four_grid_retell") return "按顺序说清要点。";
  return safePlainText(section?.childInstructionZh || section?.childVisible?.instructionZh || section?.prompt || "", 260);
}

function renderChineseSectionBody(pack, section, itemProgress = {}) {
  if (section.paragraphs?.length) {
    return renderInteractiveReadingText(section);
  }
  const termItems = getChineseSectionTermItems(pack, section);
  const actionItems = getChineseActionItems(section);
  if (section.questions?.length) {
    return `
      ${termItems.length ? renderChineseTermList(termItems, section.id, section.markedTerms) : ""}
      ${actionItems.length ? renderChineseActionItems(actionItems, section.id, section.markedTerms) : ""}
      <div class="course-question-list">${section.questions.map((question, index) => renderCourseQuestion(question, `${section.id}_${index}`, itemProgress, index, section.markedTerms)).join("")}</div>
    `;
  }
  if (section.prompts?.length) {
    return `<div class="four-grid">${section.prompts.map((prompt, index) => {
      const childKey = `chinese:${section.id}:grid:${index}`;
      const done = getCourseProgress()?.chinese?.sections?.[childKey]?.finishedAt;
      const promptText = typeof prompt === "string" ? prompt : safePlainText(prompt?.prompt || prompt?.text || prompt?.promptZh || "", 180);
      return `<div class="four-grid-item"><strong>${index + 1}</strong><span>${renderAnnotatableChineseText(promptText, section.id, `prompt_${index}`, null, { markedTerms: section.markedTerms })}</span><button class="button secondary compact-button four-grid-action" data-course-complete="${escapeHtml(childKey)}" type="button">${done ? "已确认" : "确认"}</button></div>`;
    }).join("")}</div>`;
  }
  if (actionItems.length) return renderChineseActionItems(actionItems, section.id, section.markedTerms);
  if (termItems.length) return renderChineseTermList(termItems, section.id, section.markedTerms);
  if (section.prompt) return `<p class="course-prompt">${renderAnnotatableChineseText(section.prompt, section.id, "prompt", null, { markedTerms: section.markedTerms })}</p>`;
  return `<p class="pack-muted">按要求完成这一部分。</p>`;
}

function getChineseSectionTermItems(pack, section) {
  return [
    ...(section.items || []).filter((item) => !isChineseActionItem(item)).map((item) => item.text),
    ...(section.characters || []).map((item) => section.type === "post_check" ? safePlainText(item?.text || item, 8) : formatChineseCharacterTerm(pack, item)),
    ...(section.words || [])
  ].filter(Boolean);
}

function getChineseActionItems(section) {
  return (section.items || []).filter(isChineseActionItem);
}

function isChineseActionItem(item) {
  return Boolean(item?.stepsZh?.length || item?.responseMode);
}

function renderChineseActionItems(items = [], sectionId = "task", markedTerms = []) {
  return `
    <div class="chinese-action-list">
      ${items.map((item, index) => `
        <article class="chinese-action-item">
          <strong>${index + 1} ${renderAnnotatableChineseText(item.text || item.id || "任务", sectionId, `action_${index}_title`, null, { markedTerms })}</strong>
          ${item.setupZh ? `<p>${renderAnnotatableChineseText(item.setupZh, sectionId, `action_${index}_setup`, null, { markedTerms })}</p>` : ""}
          ${item.prompt ? `<p>${renderAnnotatableChineseText(item.prompt, sectionId, `action_${index}_prompt`, null, { markedTerms })}</p>` : ""}
          ${item.stepsZh?.length ? `<ol>${item.stepsZh.map((step, stepIndex) => `<li>${renderAnnotatableChineseText(step, sectionId, `action_${index}_step_${stepIndex}`, null, { markedTerms })}</li>`).join("")}</ol>` : ""}
          ${(item.referenceAnswerZh || item.answer) ? `<small>完成标准：${renderAnnotatableChineseText(item.referenceAnswerZh || item.answer, sectionId, `action_${index}_answer`, null, { markedTerms })}</small>` : ""}
        </article>
      `).join("")}
    </div>
  `;
}

function formatChineseCharacterTerm(pack, value) {
  const text = safePlainText(value?.text || value, 8);
  if (!text) return "";
  const target = (pack?.chinese?.characters || []).find((item) => item.text === text);
  return target?.pinyin ? `${text}（${target.pinyin}）` : text;
}

function renderChineseTermList(items = [], sectionId = "terms", markedTerms = []) {
  return `
    <ol class="chinese-term-list">
      ${items.map((item, index) => `<li><span class="term-index">${index + 1}</span><span class="term-text">${renderAnnotatableChineseText(item, sectionId, `term_${index}`, null, { markedTerms })}</span></li>`).join("")}
    </ol>
  `;
}

function renderInteractiveReadingText(section) {
  const progress = getCourseProgress();
  const annotation = getReadingAnnotationSection(progress, section.id);
  const stats = getReadingAnnotationStats(annotation);
  return `
    <div class="reading-annotation-bar">
      <span>红色：不认识　黄色：不熟悉</span>
      <strong>不认识 ${stats.unknown} 字｜不熟悉 ${stats.unsure} 字</strong>
    </div>
    <div class="reading-text interactive-reading-text" data-reading-section="${escapeHtml(section.id)}">
      ${section.textTitle ? `<h4>${renderAnnotatableChineseText(section.textTitle, section.id, "article_title", annotation, { markedTerms: section.markedTerms })}</h4>` : ""}
      ${(section.paragraphs || []).map((paragraph, paragraphIndex) => `<p>${renderReadingParagraph(section.id, paragraph, paragraphIndex, annotation, section.markedTerms)}</p>`).join("")}
    </div>
  `;
}

function renderReadingParagraph(sectionId, paragraph, paragraphIndex, annotation, markedTerms = []) {
  return renderAnnotatableChineseText(paragraph, sectionId, `paragraph_${paragraphIndex}`, annotation, { markedTerms, interactive: true });
}

function getChineseMarkedTerms(...sources) {
  return [...new Set(sources.flatMap((source) => Array.isArray(source) ? source : typeof source === "string" ? [source] : [])
    .map((term) => typeof term === "string" ? term : term?.text || term?.term || "")
    .map((term) => safePlainText(term, 40))
    .filter(Boolean))];
}

function getMarkedCharacterIndexes(text, markedTerms = []) {
  const chars = [...String(text || "")];
  const marked = new Set();
  getChineseMarkedTerms(markedTerms).forEach((term) => {
    const termChars = [...term];
    if (!termChars.length) return;
    for (let start = 0; start <= chars.length - termChars.length; start += 1) {
      if (termChars.every((char, offset) => chars[start + offset] === char)) {
        termChars.forEach((_, offset) => marked.add(start + offset));
      }
    }
  });
  return marked;
}

function renderAnnotatableChineseText(text, sectionId, sourceIndex = "text", existingAnnotation = null, options = {}) {
  const annotation = existingAnnotation || getReadingAnnotationSection(getCourseProgress(), sectionId);
  const markedTerms = getChineseMarkedTerms(options.markedTerms);
  const interactive = options.interactive === true || options.annotateAll === true;
  if (!interactive && !markedTerms.length) return escapeHtml(text);
  const markedIndexes = interactive ? new Set([...String(text || "")].map((_, index) => index)) : getMarkedCharacterIndexes(text, markedTerms);
  return [...String(text || "")].map((char, charIndex) => {
    if (!isHanCharacter(char)) return escapeHtml(char);
    if (!interactive && !markedIndexes.has(charIndex)) return escapeHtml(char);
    const state = annotation.characters?.[char]?.status || "";
    const stateLabel = state === "unknown" ? "不认识" : state === "unsure" ? "不熟悉" : "未标记";
    const marked = markedIndexes.has(charIndex);
    const classes = ["reading-char", state ? `is-${state}` : "", marked ? "is-marked-term" : ""].filter(Boolean).join(" ");
    const label = `${char}，${stateLabel}${marked ? "，加点词" : ""}`;
    return `<button class="${classes}" data-reading-char="${escapeHtml(char)}" data-reading-section="${escapeHtml(sectionId)}" data-reading-source="${escapeHtml(sourceIndex)}" data-reading-index="${charIndex}"${marked ? ' data-reading-marked="true"' : ""} type="button" aria-label="${escapeHtml(label)}">${escapeHtml(char)}</button>`;
  }).join("");
}

function isHanCharacter(char) {
  return /\p{Script=Han}/u.test(char);
}

function getReadingAnnotationSection(progress, sectionId) {
  const chinese = progress?.chinese || {};
  chinese.readingAnnotations ||= {};
  chinese.readingAnnotations[sectionId] ||= { sectionId, characters: {} };
  return chinese.readingAnnotations[sectionId];
}

function getReadingAnnotationStats(annotation) {
  const entries = Object.values(annotation?.characters || {});
  return {
    unknown: entries.filter((item) => item.status === "unknown").length,
    unsure: entries.filter((item) => item.status === "unsure").length
  };
}

function toggleReadingCharacter(button) {
  const char = button.dataset.readingChar;
  const sectionId = button.dataset.readingSection;
  if (!char || !sectionId) return;
  const progress = getCourseProgress();
  const annotation = getReadingAnnotationSection(progress, sectionId);
  const current = annotation.characters[char] || {
    character: char,
    paragraphIndexes: [],
    positions: [],
    firstMarkedAt: new Date().toISOString()
  };
  const nextStatus = current.status === "unknown" ? "unsure" : current.status === "unsure" ? "" : "unknown";
  if (!nextStatus) {
    delete annotation.characters[char];
  } else {
    const sourceIndex = button.dataset.readingSource || button.dataset.readingParagraph || "text";
    const charIndex = Number(button.dataset.readingIndex || 0);
    const nextPosition = { sourceIndex, charIndex };
    const positions = current.positions || [];
    annotation.characters[char] = {
      ...current,
      status: nextStatus,
      paragraphIndexes: [...new Set([...(current.paragraphIndexes || []), sourceIndex])],
      positions: positions.some((item) => item.sourceIndex === sourceIndex && item.charIndex === charIndex) ? positions : [...positions, nextPosition],
      firstMarkedAt: current.firstMarkedAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }
  syncReadingAnnotationEvidence(char, nextStatus, sectionId);
  saveState();
  renderChineseLesson();
}

function syncReadingAnnotationEvidence(char, status, sectionId) {
  if (!isSingleChineseChar(char)) return;
  const pack = getLatestLearningPack();
  const now = new Date().toISOString();
  state.learnerChars ||= {};
  const existing = state.learnerChars[char] || {};
  const evidenceId = `${pack?.packId || "current"}:${sectionId}:${char}`;
  const sourceBase = {
    evidenceId,
    packId: pack?.packId || "",
    dayId: pack?.chinese?.lesson?.title || pack?.date || "每日中文",
    status,
    sectionId,
    recordedAt: now
  };
  const liveSources = Array.isArray(existing.liveSources) ? [...existing.liveSources] : [];
  const isCurrentEvidence = (item) => item.evidenceId === evidenceId || (
    item.packId === sourceBase.packId && item.sectionId === sectionId && item.dayId === sourceBase.dayId
  );
  const previousEvidence = liveSources.find(isCurrentEvidence);
  const source = {
    ...sourceBase,
    firstRecordedAt: previousEvidence?.firstRecordedAt || previousEvidence?.recordedAt || now,
    priorLearnerStatus: previousEvidence?.priorLearnerStatus ?? existing.status ?? "",
    priorLatestStatus: previousEvidence?.priorLatestStatus ?? existing.latestStatus ?? "",
    priorSelectionReason: previousEvidence?.priorSelectionReason ?? existing.selectionReason ?? "",
    priorInCharacterPractice: previousEvidence?.priorInCharacterPractice ?? Boolean(existing.inCharacterPractice)
  };
  const nextLiveSources = liveSources.filter((item) => !isCurrentEvidence(item));
  if (status) nextLiveSources.push(source);
  const historicalCount = Number(existing.historicalFoundCount || 0);
  const foundCount = Math.max(historicalCount, Number(existing.foundCount || 0) + (!previousEvidence && status ? 1 : previousEvidence && !status ? -1 : 0));
  const latestRemaining = nextLiveSources.at(-1);
  const latestStatus = status || latestRemaining?.status || previousEvidence?.priorLatestStatus || "";
  const liveStatus = latestStatus === "unknown" ? "unknown" : latestStatus === "unsure" ? "unstable" : previousEvidence?.priorLearnerStatus || existing.status;
  state.learnerChars[char] = {
    ...existing,
    char,
    status: liveStatus,
    latestStatus,
    latestFoundAt: status ? now : existing.latestFoundAt || "",
    foundCount,
    liveSources: nextLiveSources,
    source: pack?.date || existing.source || "每日中文阅读",
    selectionReason: status || latestRemaining ? "每日阅读真实标记" : previousEvidence?.priorSelectionReason || existing.selectionReason,
    inCharacterPractice: status || latestRemaining ? true : previousEvidence?.priorInCharacterPractice ?? existing.inCharacterPractice,
    inWordbook: true,
    passiveRecognitionDays: []
  };
  const wordbook = state.wordbook?.[char] || {};
  state.wordbook ||= {};
  const wordbookSources = (wordbook.sources || []).filter((item) => typeof item !== "object" || !isCurrentEvidence(item));
  if (status) wordbookSources.push(source);
  state.wordbook[char] = {
    ...wordbook,
    char,
    text: char,
    type: "char",
    autoAdded: true,
    mastered: false,
    addedAt: wordbook.addedAt || now,
    latestStatus,
    latestFoundAt: status ? now : wordbook.latestFoundAt || "",
    count: foundCount,
    sources: wordbookSources
  };
}

function recordPassiveRecognitionEvidence(char, readingId, recordedAt = new Date().toISOString()) {
  if (!isSingleChineseChar(char) || !readingId) return false;
  state.learnerChars ||= {};
  const learner = state.learnerChars[char] || { char };
  const passiveDays = unique([...(learner.passiveRecognitionDays || []), readingId]);
  learner.passiveRecognitionDays = passiveDays;
  learner.lastPassiveRecognitionAt = recordedAt;
  state.learnerChars[char] = learner;
  if (passiveDays.length < 2) {
    if (!["unknown", "confused"].includes(learner.status)) learner.status = "consolidating";
    return false;
  }
  learner.status = "mastered";
  learner.latestStatus = "mastered";
  learner.inCharacterPractice = false;
  learner.masteredReason = "在后续两篇文章中出现且未再标记";
  learner.masteredAt = recordedAt;
  learner.recognitionEvidence = mergeLiveRecognitionEvidence(learner.recognitionEvidence, {
    evidenceId: `completed_reading:${readingId}`,
    status: "mastered",
    sourceType: "completed_reading",
    order: getRecognitionEvidenceOrder(readingId),
    recordedAt
  });
  const progress = getChineseProgress(char);
  progress.lastResult = "mastered";
  progress.lastSeenAt = Date.parse(recordedAt) || Date.now();
  progress.masteryCount = Math.max(2, Number(progress.masteryCount || 0));
  progress.recentResults = [...(progress.recentResults || []).slice(-7), "mastered"];
  return true;
}

function recordPassiveRecognitionFromCompletedReading(sectionKey) {
  const pack = getLatestLearningPack();
  const sectionId = String(sectionKey || "").replace(/^chinese:/, "");
  const section = getChineseLessonSections(pack).find((entry) => entry.id === sectionId);
  if (!section || section.type !== "reading_text") return;
  const progress = getCourseProgress(pack?.packId);
  const annotation = getReadingAnnotationSection(progress, sectionId);
  const marked = new Set(Object.keys(annotation.characters || {}));
  const textChars = new Set((section.paragraphs || []).flatMap((paragraph) => [...String(paragraph || "")]).filter(isSingleChineseChar));
  Object.entries(state.learnerChars || {}).forEach(([char, learner]) => {
    if (!learner.inCharacterPractice || marked.has(char) || !textChars.has(char)) return;
    const readingId = `${pack?.packId || pack?.date || "current"}:${sectionId}`;
    recordPassiveRecognitionEvidence(char, readingId);
  });
}

function renderCourseQuestion(question, key, itemProgress = {}, questionIndex = 0, markedTerms = []) {
  const annotationSectionId = parseChineseQuestionKey(key)?.sectionId || key;
  const questionMarkedTerms = getChineseMarkedTerms(markedTerms, question?.markedTerms);
  const options = getChineseQuestionOptionOrder(question, key, itemProgress);
  const isSpokenOpen = question.answerMode === "spoken" || (!options.length && (question.recording || question.referenceAnswer || question.answer));
  const fallbackSpokenText = isSpokenOpen ? (question.instructionZh || "请先自己读，再用自己的话说一说。") : (question.prompt || "请回答");
  const readAloud = normalizeReadAloudConfig(question.readAloud, fallbackSpokenText, options.length ? "prompt_and_options" : "instruction_only");
  if (options.length && !readAloud.optionSpokenTexts?.length) readAloud.optionSpokenTexts = options.map((option, index) => `${choiceLetter(index)}，${option}`);
  const draft = itemProgress.pendingChoices?.[key] || null;
  const result = (itemProgress.choiceResults || []).find((entry) => entry.questionKey === key);
  const selected = draft?.selected || result?.selected || "";
  const showFeedback = result && (!draft || draft.selected === result.selected);
  const oralResult = itemProgress.oralAssessmentResults?.[key] || null;
  return `
    <div class="course-question">
      ${renderQuestionDisplayCards(question, annotationSectionId, questionIndex, questionMarkedTerms)}
      ${renderPromptRow(`<strong>${questionIndex + 1}. ${question.prompt ? renderAnnotatableChineseText(question.prompt, annotationSectionId, `question_${questionIndex}_prompt`, null, { markedTerms: questionMarkedTerms }) : "请回答"}</strong>`, renderReadAloudButton(`chinese:${key}`, readAloud, { assessment: isSpokenOpen, targetText: question.prompt || question.answer || "" }))}
      ${options.length ? `<div class="course-options">${options.map((option, optionIndex) => {
        const selectedClass = normalizeSentenceAnswer(option) === normalizeSentenceAnswer(selected) ? "selected" : "";
        return `<div class="course-choice-button ${selectedClass}"><button class="choice-letter" data-course-choice="${escapeHtml(key)}" data-choice-value="${escapeHtml(option)}" data-choice-answer="${escapeHtml(question.answer || "")}" data-choice-index="${optionIndex}" type="button" aria-label="选择 ${choiceLetter(optionIndex)}"><span aria-hidden="true">${choiceLetter(optionIndex)}</span></button><span class="choice-text">${renderAnnotatableChineseText(option, annotationSectionId, `question_${questionIndex}_option_${optionIndex}`, null, { markedTerms: questionMarkedTerms })}</span></div>`;
      }).join("")}</div>` : ""}
      ${renderQuestionOralAssessment(question, key, oralResult)}
      ${showFeedback ? `<p class="answer-feedback ${result.correct ? "correct" : "needs-help"}"><strong>${result.correct ? "正确" : "再想想"}</strong><span>${escapeHtml(`你选了 ${result.selectedLetter || ""}`)}</span></p>` : ""}
      ${!options.length && !isSpokenOpen && (question.referenceAnswer || question.answer) ? `<button class="button ghost compact-button" data-course-toggle-answer="${escapeHtml(key)}" type="button">查看参考</button><p class="course-answer" data-course-answer="${escapeHtml(key)}" hidden>${renderAnnotatableChineseText(question.referenceAnswer || question.answer, annotationSectionId, `question_${questionIndex}_answer`, null, { markedTerms: questionMarkedTerms })}</p>` : ""}
      ${isSpokenOpen ? renderCourseItemControls(`chinese:${key}`, getCourseProgress()?.chinese?.sections?.[`chinese:${key}`] || {}) : ""}
    </div>
  `;
}

function renderQuestionDisplayCards(question, sectionId = "question", questionIndex = 0, markedTerms = []) {
  const cards = question.displayCards;
  if (!cards?.artworkCard && !cards?.labelCards?.length) return "";
  return `
    <div class="question-display-cards">
      ${cards.artworkCard ? `<div><strong>作品卡</strong><span>${renderAnnotatableChineseText(cards.artworkCard, sectionId, `question_${questionIndex}_artwork`, null, { markedTerms })}</span></div>` : ""}
      ${cards.labelCards?.length ? `<ol>${cards.labelCards.map((card, cardIndex) => `<li><strong>${escapeHtml(card.id)}</strong><span>${renderAnnotatableChineseText(card.text, sectionId, `question_${questionIndex}_label_${cardIndex}`, null, { markedTerms })}</span></li>`).join("")}</ol>` : ""}
    </div>
  `;
}

function renderQuestionOralAssessment(question, key, oralResult) {
  const config = question.oralAssessment;
  if (!config?.required || !config.requiredConcepts?.length) return "";
  const selected = new Set(oralResult?.[config.resultField || "spokenCheckedFields"] || oralResult?.spokenCheckedFields || []);
  return `
    <div class="oral-assessment-panel" data-oral-assessment="${escapeHtml(key)}">
      <strong>口答记录</strong>
      <span>回答要点</span>
      <div class="actions compact">
        ${config.requiredConcepts.map((concept) => `<button class="button secondary compact-button ${selected.has(concept) ? "selected" : ""}" data-chinese-oral-concept="${escapeHtml(key)}" data-oral-concept="${escapeHtml(concept)}" type="button">${escapeHtml(concept)}</button>`).join("")}
      </div>
    </div>
  `;
}

function choiceLetter(index) {
  return String.fromCharCode(65 + Number(index || 0));
}

function getChineseQuestionOptionOrder(question, key, itemProgress = {}) {
  const saved = (itemProgress.choiceResults || []).find((entry) => entry.questionKey === key)?.optionOrder;
  if (Array.isArray(saved) && saved.length) return saved;
  const pending = itemProgress.pendingChoices?.[key]?.optionOrder;
  if (Array.isArray(pending) && pending.length) return pending;
  const options = uniqueByNormalized((question.options || []).map((option) => String(option || "")).filter(Boolean)).slice(0, 4);
  if (options.length < 2) return [];
  if (question.preserveOptionOrder || question.answerPosition) return options;
  const ordered = stableShuffle(options, key);
  const answerIndex = ordered.findIndex((option) => normalizeSentenceAnswer(option) === normalizeSentenceAnswer(question.answer || ""));
  if (answerIndex === 0 && ordered.length > 1 && checksumString(`${key}:answer-position`) % 2 === 1) {
    const swapIndex = 1 + (checksumString(`${key}:answer-position`) % (ordered.length - 1));
    [ordered[0], ordered[swapIndex]] = [ordered[swapIndex], ordered[0]];
  }
  return ordered;
}

function parseChineseQuestionKey(questionKey = "") {
  const normalized = String(questionKey || "").replace(/^chinese:/, "");
  const separator = normalized.lastIndexOf("_");
  if (separator < 0) return null;
  const sectionId = normalized.slice(0, separator);
  const questionIndex = Number(normalized.slice(separator + 1));
  if (!sectionId || !Number.isInteger(questionIndex) || questionIndex < 0) return null;
  return { sectionId, sectionKey: `chinese:${sectionId}`, questionIndex, questionKey: normalized };
}

function getChineseQuestionContext(questionKey, pack = getLatestLearningPack()) {
  const parsed = parseChineseQuestionKey(questionKey);
  if (!parsed || !pack) return null;
  const section = getChineseLessonSections(pack).find((item) => item.id === parsed.sectionId);
  const question = section?.questions?.[parsed.questionIndex];
  if (!section || !question) return null;
  return { ...parsed, section, question };
}

function getChineseObjectiveQuestions(section) {
  return (section.questions || [])
    .map((question, index) => ({ question, index, questionKey: `${section.id}_${index}` }))
    .filter(({ question }) => Array.isArray(question.options) && question.options.length >= 2);
}

function renderListeningZone(pack, steps, mode, progress) {
  if (!steps.length) return "";
  const locator = pack.english?.lesson?.appLocator || {};
  const key = "english:app_stage";
  const itemProgress = progress.english.steps[key] || {};
  return `
    <article class="course-listening-card">
      <div class="course-card-head">
        <div><span>1-4</span><h3>应用内学习</h3></div>
      </div>
      <div class="course-app-path"><strong>路径</strong><span>${escapeHtml(renderAppPath(pack))}</span></div>
      <ol class="app-stage-list">
        ${steps.map((step) => `<li><strong>${escapeHtml(step.titleZh)}</strong><span>${escapeHtml(getEnglishStepInstructionText(step))}</span></li>`).join("")}
      </ol>
      <div class="actions compact">
        <button class="button success compact-button" data-english-app-complete="${escapeHtml(key)}" type="button">${itemProgress.finishedAt ? "已完成" : "完成"}</button>
      </div>
    </article>
  `;
}

function renderEnglishStep(pack, step, index, mode, progress, compact = false) {
  const key = `english:${step.id}`;
  const itemProgress = progress.english.steps[key] || {};
  if (step.type === "break" || step.id === "break") return renderBreakCard(key, step.titleZh || "休息一下", getStepMinutes(step, mode) || 5, itemProgress, step.parentSaysZh || step.actionsZh?.[0] || "");
  const body = renderEnglishStepBody(pack, step, mode);
  const assessment = /exit|check|reading|assessment/i.test(step.id || step.titleZh || "");
  const readText = [step.titleZh, getEnglishStepInstructionText(step), ...(step.childVisible?.actionsZh || step.actionsZh || [])].filter(Boolean).join("。");
  const readAloud = normalizeReadAloudConfig(step.readAloud, readText, assessment ? "instruction_only" : "full");
  return `
    <article class="${compact ? "course-mini-step" : "course-card"}" data-course-card="${escapeHtml(key)}">
      <div class="course-card-head">
        <div><span>${step.number || index + 1}</span>${renderPromptRow(`<h3>${escapeHtml(step.titleZh)}</h3>`, renderReadAloudButton(key, readAloud, { assessment, targetText: step.expectedAnswer || step.acceptedAnswers?.join(" ") || "" }))}</div>
      </div>
      ${body}
      ${renderCourseItemControls(key, itemProgress)}
    </article>
  `;
}

function adaptiveActivityOptions(activity) {
  const source = activity.interaction || {};
  const visible = activity.childVisible || {};
  const options = source.options || visible.options || source.choices || visible.choices || [];
  return Array.isArray(options) ? options.slice(0, 12).map((item, index) => {
    if (typeof item === "string") return { id: `option_${index + 1}`, label: item, value: item };
    return {
      id: safeId(item?.id || `option_${index + 1}`),
      label: sanitizeAdaptiveText(item?.label || item?.text || item?.value || `选项 ${index + 1}`, 180),
      value: typeof (item?.value ?? item?.text ?? item?.label) === "string"
        ? (item?.value ?? item?.text ?? item?.label)
        : ""
    };
  }) : [];
}

function adaptiveVisibleText(value) {
  if (typeof value === "string") return cleanStudentInstructionText(value);
  if (Array.isArray(value)) return value.filter((item) => typeof item === "string").map(cleanStudentInstructionText).join("\n");
  return "";
}

function renderAdaptiveSourceCard(activity, key, itemProgress = {}) {
  const interaction = activity.interaction || {};
  if (activity.questionRole && !["sentence_listen", "meaning_function", "blind_word", "key_component"].includes(activity.questionRole)) return "";
  const sentence = interaction.targetSentence || "";
  const audioUrl = safePlainText(interaction.audioUrl || interaction.audio?.url || interaction.audioAssetUrl || "", 400);
  const playCount = Math.max(1, Number(interaction.playCount || 1));
  const played = Math.min(playCount, Number(itemProgress.audioPlayCount || 0));
  const audioStatus = String(itemProgress.audioStatus || "");
  const statusText = audioStatus === "playing"
    ? "正在播放"
    : audioStatus === "device_tts_pending"
      ? "等待本机朗读"
    : audioStatus === "device_tts"
      ? "本机朗读"
      : audioStatus === "played"
        ? "已播放"
        : audioStatus === "failed"
          ? "播放失败"
          : "未播放";
  const playbackLabel = activity.questionRole === "sentence_listen"
    ? "播放整句"
    : activity.questionRole === "blind_word"
      ? "播放两遍"
      : "播放音频";
  const sourceLabel = audioUrl ? "课程音频" : "网站本机朗读";
  const optionalMobileSource = interaction.externalTool
    ? `移动端可选来源：${interaction.externalTool}；完成后回到本页记录。`
    : "移动端也可使用你已有的英语音频来源，完成后回到本页记录。";
  const target = interaction.hideEnglish ? "英文暂时隐藏" : sentence;
  return `
    <aside class="adaptive-source-card" aria-label="英语朗读来源">
      <div class="adaptive-source-card-title"><strong>朗读来源</strong><span>${escapeHtml(sourceLabel)}</span></div>
      <div class="adaptive-source-card-line"><strong>目标句</strong><span class="adaptive-source-sentence ${interaction.hideEnglish ? "is-hidden" : ""}">${escapeHtml(target)}</span></div>
      <div class="adaptive-source-card-line"><strong>播放</strong><span>${statusText} · 本题 ${played}/${playCount} 遍${interaction.hideEnglish ? " · 英文暂时隐藏" : ""}</span></div>
      <div class="adaptive-source-card-actions">
        <button class="button secondary compact-button" data-adaptive-audio-play="${escapeHtml(key)}" type="button">${playbackLabel} ${played}/${playCount}</button>
      </div>
      <p class="adaptive-source-card-note">桌面端${audioUrl ? "优先播放课程音频，也可使用" : "使用"}浏览器本机英语朗读。${escapeHtml(optionalMobileSource)} 网站不会显示打开外部 App 的按钮。</p>
      ${itemProgress.audioStatus === "failed" && itemProgress.audioError ? `<p class="adaptive-audio-error" role="status">${escapeHtml(itemProgress.audioError)}</p>` : ""}
    </aside>
  `;
}

function renderAdaptivePromptCard(activity) {
  const visible = activity.childVisible || {};
  const fields = [
    visible.sceneZh ? `<div><strong>新场景：</strong><span>${escapeHtml(visible.sceneZh)}</span></div>` : "",
    visible.firstSpeakerZh ? `<div><strong>先说者：</strong><span>${escapeHtml(visible.firstSpeakerZh)}</span></div>` : "",
    visible.childResponseZh ? `<div><strong>你的回应：</strong><span>${escapeHtml(visible.childResponseZh)}</span></div>` : "",
    visible.answerBoundaryZh ? `<p class="adaptive-answer-boundary">${escapeHtml(visible.answerBoundaryZh)}</p>` : ""
  ].filter(Boolean).join("");
  return fields ? `<div class="adaptive-prompt-card">${fields}</div>` : "";
}

function renderAdaptiveRecordingCard(key, activity, itemProgress, pack) {
  if (!activity.recording || activity.recording.mode === "none") return "";
  const clips = getRecordingClipsForActivity(key, {
    packId: pack?.packId || "",
    sessionId: getCourseProgress(pack?.packId)?.english?.sessionId || ""
  });
  const active = activeRecording?.activityKey === key && activeRecording?.course === "english";
  const status = itemProgress.recordingStatusText || (clips.length ? "录音已保存" : activity.recording.startCueZh || "准备好后点开始录音");
  return `
    <div class="adaptive-recording-card" aria-label="录音区">
      <div class="adaptive-recording-heading"><strong>录音回应</strong><span>${escapeHtml(status)}</span></div>
      <div class="adaptive-recording-actions">
        ${active ? `<button class="button primary compact-button recording-stop-button" data-recording-action="stop" data-recording-key="${escapeHtml(key)}" data-recording-course="english" type="button">停止录音</button>` : `<button class="button primary compact-button recording-start-button" data-recording-action="start" data-recording-key="${escapeHtml(key)}" data-recording-course="english" type="button">开始录音</button>`}
        ${clips.length && !active ? `<button class="button ghost compact-button" data-recording-action="retake" data-recording-key="${escapeHtml(key)}" data-recording-course="english" type="button">重录</button>` : ""}
      </div>
      ${clips.length ? `<p class="adaptive-recording-takes">已保存 ${clips.length} 段录音</p>` : ""}
    </div>
  `;
}

function renderAdaptiveActivityControls(key, itemProgress) {
  const labels = { independent: "独立完成", supported: "有提示完成", not_attempted: "暂未完成" };
  return `
    <div class="course-controls adaptive-activity-controls">
      <div class="course-timing-row">
        <button class="button ${itemProgress.finishedAt ? "success" : "primary"} compact-button" data-course-complete="${escapeHtml(key)}" type="button">${itemProgress.finishedAt ? "✓ 已完成" : "完成本题"}</button>
      </div>
      ${renderCourseResultControls(key, itemProgress, labels, "完成情况")}
    </div>
  `;
}

function renderAdaptiveChildVisible(activity, key, progress) {
  const visible = activity.childVisible || {};
  const interaction = activity.interaction || {};
  const instruction = adaptiveVisibleText(visible.instructionZh || visible.promptZh || visible.prompt || "");
  const bodyText = adaptiveVisibleText(visible.textZh || visible.text || visible.contentZh || "");
  const options = adaptiveActivityOptions(activity);
  const saved = progress.english.steps[key]?.adaptiveAnswer;
  const type = activity.activityType;
  const intro = [instruction ? `<p class="adaptive-activity-instruction">${escapeHtml(instruction)}</p>` : "", bodyText ? `<p class="adaptive-activity-text">${escapeHtml(bodyText)}</p>` : ""].join("");
  if (["select", "multi_select", "match", "classify", "order", "blocks"].includes(type) && options.length) {
    const itemProgress = progress.english.steps[key] || {};
    if (activity.questionRole === "blind_word" && Number(itemProgress.audioPlayCount || 0) < Number(interaction.playCount || 2)) {
      return `${intro}<p class="adaptive-audio-gate">播放两遍后，三个选项会显示在这里。</p>`;
    }
    const selected = Array.isArray(saved) ? saved : saved == null ? [] : [saved];
    return `${intro}<div class="adaptive-option-list ${type}" role="group" aria-label="${escapeHtml(activity.titleZh)}">${options.map((option) => {
      const isSelected = selected.some((item) => String(item) === String(option.value) || String(item) === String(option.id));
      return `<button class="adaptive-option ${isSelected ? "is-selected" : ""}" data-english-adaptive-option="${escapeHtml(key)}" data-adaptive-option-value="${escapeHtml(String(option.value))}" data-adaptive-multi="${type === "multi_select" ? "true" : "false"}" type="button">${escapeHtml(option.label)}</button>`;
    }).join("")}</div>`;
  }
  if (type === "guided_write") {
    const value = typeof saved === "string" ? saved : "";
    return `${intro}<textarea class="adaptive-writing-input" data-adaptive-writing="${escapeHtml(key)}" rows="4" placeholder="写下你的回答">${escapeHtml(value)}</textarea>`;
  }
  if (["speak", "dialogue"].includes(type)) {
    const dialogue = Array.isArray(visible.dialogue) ? visible.dialogue : Array.isArray(interaction.dialogue) ? interaction.dialogue : [];
    return `${intro}${renderAdaptivePromptCard(activity)}${dialogue.length ? `<div class="adaptive-dialogue">${dialogue.map((line) => `<p><strong>${escapeHtml(line.speaker || "")}</strong> ${escapeHtml(line.text || line)}</p>`).join("")}</div>` : ""}`;
  }
  const items = visible.items || interaction.items;
  if (Array.isArray(items) && items.length) return `${intro}<ul class="adaptive-activity-items">${items.map((item) => `<li>${escapeHtml(typeof item === "string" ? item : item.text || item.label || "")}</li>`).join("")}</ul>`;
  return intro || `<p class="adaptive-activity-instruction">按本活动要求完成。</p>`;
}

function adaptiveHintLevels(activity) {
  const source = activity?.hintPolicy || {};
  const levels = source.levels || source.hints || [];
  if (!Array.isArray(levels)) return [];
  return levels.map((item) => typeof item === "string" ? item : item?.textZh || item?.text || item?.hintZh || "")
    .map((item) => sanitizeAdaptiveText(item, 220)).filter(Boolean).slice(0, 3);
}

function renderAdaptiveHints(activity, key, itemProgress) {
  const hints = adaptiveHintLevels(activity);
  if (!hints.length) return "";
  const visible = Math.min(hints.length, Number(itemProgress?.hintLevelUsed || 0));
  return `
    <div class="adaptive-hints">
      <button class="button ghost compact-button" data-english-adaptive-hint="${escapeHtml(key)}" type="button">${visible ? "再看一点提示" : "查看提示"}</button>
      <div class="adaptive-hint-list">${hints.map((hint, index) => `<p ${index < visible ? "" : "hidden"}>${escapeHtml(hint)}</p>`).join("")}</div>
    </div>
  `;
}

function renderAdaptiveParentOnly(activity) {
  // Parent scaffolding is deliberately not rendered in the student lesson.
  // It remains in the normalized pack for the parent/feedback surface, but a
  // student must never see parent instructions or answer scaffolding mixed
  // into the activity flow.
  return "";
}

function renderAdaptiveEnglishActivity(pack, activity, index, total, mode, progress) {
  const key = `english:${activity.activityId || activity.id}`;
  const itemProgress = progress.english.steps[key] || {};
  const readText = [activity.titleZh, activity.childVisible?.instructionZh || activity.childVisible?.promptZh].filter(Boolean).join("。\n");
  const readAloud = normalizeReadAloudConfig(activity.readAloud, readText, "full");
  const isLast = index >= total - 1;
  const category = activity.childVisible?.categoryZh || activity.categoryZh || "";
  return `
    <article class="course-card adaptive-english-activity" data-course-card="${escapeHtml(key)}">
      <div class="course-card-head"><div><span>${index + 1}</span>${renderPromptRow(`<h3>${escapeHtml(activity.titleZh)}</h3>`, renderReadAloudButton(key, readAloud, { targetText: readText }))}</div></div>
      ${renderAdaptiveSourceCard(activity, key, itemProgress)}
      <div class="adaptive-english-student-zone">${category ? `<span class="adaptive-category-tag">这次只听：${escapeHtml(category)}</span>` : ""}${renderAdaptiveChildVisible(activity, key, progress)}</div>
      ${renderAdaptiveRecordingCard(key, activity, itemProgress, pack)}
      ${renderAdaptiveHints(activity, key, itemProgress)}
      ${renderAdaptiveActivityControls(key, itemProgress)}
      <div class="adaptive-activity-nav">
        <button class="button ghost compact-button" data-english-adaptive-nav="${index - 1}" ${index > 0 ? "" : "disabled"} type="button">上一步</button>
        ${isLast ? `<button class="button primary compact-button" data-course-end="english" type="button">完成课程</button>` : `<button class="button secondary compact-button" data-english-adaptive-next="${index + 1}" type="button">下一步</button>`}
      </div>
    </article>
  `;
}

function renderLetterPlanetTaskAudio(activity, key, itemProgress = {}) {
  const audio = activity.audioRef || {};
  const text = getLetterPlanetTaskLocalSpeechText(activity);
  const courseAudioReady = audio.mode === "pack_asset" && audio.verified === true && Boolean(audio.url);
  if (audio.mode === "pack_asset" && !courseAudioReady) {
    return `<aside class="adaptive-source-card letter-task-audio-card" aria-label="音频待验收"><div class="adaptive-source-card-title"><strong>听一听</strong><span>音频待设备验收</span></div><p class="adaptive-audio-error" role="status">这段课程音频还没有完成真实设备验收，暂不显示播放成功。</p></aside>`;
  }
  if (!courseAudioReady) {
    const status = itemProgress.audioStatus === "device_tts" || itemProgress.audioStatus === "device_tts_pending"
      ? "设备朗读中"
      : itemProgress.audioStatus === "device_tts_complete"
        ? "设备朗读完成"
        : itemProgress.audioStatus === "device_tts_failed"
          ? "设备朗读失败"
          : "可用";
    if (!text) return `<aside class="adaptive-source-card letter-task-audio-card" aria-label="音频待验收"><div class="adaptive-source-card-title"><strong>听一听</strong><span>暂不可播放</span></div><p class="adaptive-audio-error" role="status">这一步没有可朗读文本，也没有已验收课程音频。</p></aside>`;
    return `<aside class="adaptive-source-card letter-task-audio-card" aria-label="播放整句"><div class="adaptive-source-card-title"><strong>听一听</strong><span>${status} · 设备朗读</span></div><button class="button secondary compact-button" data-letter-task-local-speech="${escapeHtml(key)}" type="button">播放整句</button><p class="adaptive-source-card-note">本机朗读使用当前设备英语语音；这是非课程音频，不是已验收课程音频，也不计入课程音频播放记录。</p>${itemProgress.audioError ? `<p class="adaptive-audio-error" role="status">${escapeHtml(itemProgress.audioError)}</p>` : ""}</aside>`;
  }
  const status = itemProgress.audioStatus === "played" ? "已播放" : itemProgress.audioStatus === "failed" ? "播放失败" : "未播放";
  const played = Math.min(audio.maxPlays, Number(itemProgress.audioPlayCount || 0));
  return `<aside class="adaptive-source-card letter-task-audio-card" aria-label="课程音频"><div class="adaptive-source-card-title"><strong>听一听</strong><span>${status} · ${played}/${audio.maxPlays}遍</span></div><button class="button secondary compact-button" data-letter-task-audio="${escapeHtml(key)}" type="button">播放音频 ${played}/${audio.maxPlays}</button>${itemProgress.audioError ? `<p class="adaptive-audio-error" role="status">${escapeHtml(itemProgress.audioError)}</p>` : ""}</aside>`;
}

function renderLetterPlanetTaskPicture(visible = {}) {
  const picture = visible.pictureRef || visible.imageRef || {};
  if (!picture || typeof picture !== "object" || (!picture.assetId && !picture.url)) return "";
  if (picture.verified === true && picture.url) {
    return `<figure class="letter-task-picture"><img src="${escapeHtml(picture.url)}" alt="${escapeHtml(picture.altZh || "活动图片")}" loading="lazy"><figcaption>${escapeHtml(picture.captionZh || "")}</figcaption></figure>`;
  }
  return `<div class="adaptive-source-card letter-task-picture-pending" role="status"><strong>图片素材待验收</strong><p>这张图片还没有完成真实资产验收，暂不显示图片成功。</p></div>`;
}

function renderLetterPlanetTaskBody(activity, key, itemProgress = {}) {
  const visible = activity.childVisible || {};
  const support = getLetterPlanetReminderPresentation(activity);
  const intro = [
    support.locateZh ? `<p class="letter-task-layer locate">${escapeHtml(support.locateZh)}</p>` : "",
    support.actionZh ? `<p class="letter-task-layer action">${escapeHtml(support.actionZh)}</p>` : "",
    visible.instructionZh || visible.promptZh ? `<p class="adaptive-activity-instruction">${escapeHtml(visible.instructionZh || visible.promptZh)}</p>` : "",
    visible.textZh || visible.text ? `<p class="adaptive-activity-text">${escapeHtml(visible.textZh || visible.text)}</p>` : "",
    renderLetterPlanetTaskPicture(visible)
  ].filter(Boolean).join("");
  const ordered = Array.isArray(activity.answerKey?.correctOrder) && activity.answerKey.correctOrder.length > 0;
  const selected = Array.isArray(itemProgress.taskAnswer)
    ? itemProgress.taskAnswer
    : itemProgress.taskAnswer || itemProgress.adaptiveAnswer || (ordered ? [] : "");
  const options = activity.options || normalizeLetterPlanetTaskOptions(visible.options || visible.choices || []);
  if (options.length) {
    return `${intro}<div class="adaptive-option-list letter-task-option-list${ordered ? " letter-task-order-list" : ""}" role="group" aria-label="${escapeHtml(activity.titleZh)}">${options.map((option) => {
      const isSelected = ordered ? selected.includes(option.optionId) : String(selected) === String(option.optionId);
      const orderNumber = ordered && isSelected ? selected.indexOf(option.optionId) + 1 : "";
      return `<button class="adaptive-option ${isSelected ? "is-selected" : ""}" data-letter-task-option="${escapeHtml(key)}" data-letter-task-option-value="${escapeHtml(option.optionId)}" type="button">${orderNumber ? `${orderNumber}. ` : ""}${escapeHtml(option.text)}</button>`;
    }).join("")}</div>`;
  }
  if (activity.activityType === "guided_write") {
    const wordBank = Array.isArray(visible.wordBank) ? visible.wordBank.map((item) => typeof item === "string" ? item : item?.text || item?.label || "").filter(Boolean) : [];
    return `${intro}${wordBank.length ? `<div class="letter-task-word-bank" aria-label="词块提示">${wordBank.map((item) => `<span class="course-chip">${escapeHtml(item)}</span>`).join("")}</div>` : ""}<textarea class="adaptive-writing-input" data-letter-task-writing="${escapeHtml(key)}" rows="4" placeholder="写下你的回答">${escapeHtml(typeof selected === "string" ? selected : "")}</textarea>`;
  }
  const roleCue = visible.roleCueZh || visible.sceneZh || visible.promptZh;
  const responseBoundary = visible.responseBoundaryZh || visible.answerBoundaryZh;
  const dialogue = Array.isArray(visible.dialogue) ? visible.dialogue : [];
  return `${intro}${roleCue && roleCue !== visible.promptZh ? `<p class="adaptive-prompt-card">${escapeHtml(roleCue)}</p>` : ""}${responseBoundary ? `<p class="adaptive-answer-boundary">${escapeHtml(responseBoundary)}</p>` : ""}${dialogue.length ? `<div class="adaptive-dialogue">${dialogue.map((line) => `<p><strong>${escapeHtml(line.speaker || "")}</strong> ${escapeHtml(line.text || line)}</p>`).join("")}</div>` : ""}`;
}

function renderLetterPlanetTaskHints(activity, key, itemProgress = {}) {
  const support = getLetterPlanetReminderPresentation(activity);
  const levels = Array.isArray(support.levels) ? support.levels : [];
  if (!levels.length) return "";
  const visible = Math.min(levels.length, Number(itemProgress.hintLevelUsed || 0));
  const revoked = new Set(Array.isArray(itemProgress.revokedReminderLevelIds) ? itemProgress.revokedReminderLevelIds : []);
  const ariaLabel = support.accessibility?.ariaLabelZh || "查看分层学习提示";
  const shownLevels = levels.slice(0, visible).filter((level) => !revoked.has(level.id));
  return `<div class="adaptive-hints letter-task-hints" data-reminder-system="${escapeHtml(support.schemaVersion || LETTER_PLANET_REMINDER_SYSTEM_SCHEMA)}"><button class="button ghost compact-button" data-letter-task-hint="${escapeHtml(key)}" aria-label="${escapeHtml(ariaLabel)}" ${visible >= levels.length ? "disabled" : ""} type="button">${visible >= levels.length ? "提示已显示完" : visible ? "再看一点提示" : "查看提示"}</button><div class="adaptive-hint-list">${shownLevels.map((level) => `<p data-reminder-level="${escapeHtml(level.type || "cue")}">${escapeHtml(level.textZh)}</p>`).join("")}</div></div>`;
}

function getLetterPlanetReminderPresentation(activity) {
  const v2 = activity?.reminderSystemV2;
  if (v2?.schemaVersion === LETTER_PLANET_REMINDER_V2_SCHEMA) {
    const strategyLevels = Array.isArray(v2.layers?.strategy?.levels) ? v2.layers.strategy.levels : [];
    const levels = strategyLevels.map((level, index) => ({
      level: index + 1,
      id: level.id,
      type: index === 0 ? "cue" : "strategy",
      textZh: level.textZh,
      trigger: level.trigger,
      requiresAttempt: false
    }));
    if (v2.layers?.demonstration) levels.push({
      level: levels.length + 1,
      id: v2.layers.demonstration.id,
      type: "model",
      textZh: v2.layers.demonstration.textZh,
      trigger: v2.layers.demonstration.trigger,
      requiresAttempt: true
    });
    return {
      schemaVersion: v2.schemaVersion,
      locateZh: v2.layers?.locate?.textZh || "",
      actionZh: v2.layers?.action?.textZh || "",
      levels,
      resultZh: (v2.layers?.result?.statuses || []).map((status) => status.labelZh).filter(Boolean).join("、"),
      accessibility: v2.accessibility || {}
    };
  }
  const support = activity?.reminderSystem || activity?.supportLadder || {};
  return {
    ...support,
    schemaVersion: support.schemaVersion || LETTER_PLANET_REMINDER_SYSTEM_SCHEMA,
    accessibility: {}
  };
}

function renderLetterPlanetTaskActivity(pack, activity, index, total, mode, progress) {
  const key = `english:${activity.activityId || activity.id}`;
  const itemProgress = progress?.english?.steps?.[key] || {};
  const readText = [activity.titleZh, activity.childVisible?.instructionZh || activity.childVisible?.promptZh].filter(Boolean).join("。\n");
  const readAloud = normalizeReadAloudConfig(activity.readAloud, readText, "instruction_only");
  const isLast = index >= total - 1;
  return `<article class="course-card adaptive-english-activity letter-task-activity" data-course-card="${escapeHtml(key)}" data-letter-task-activity-type="${escapeHtml(activity.activityType)}"><div class="course-card-head"><div><span>${index + 1}</span>${renderPromptRow(`<h3>${escapeHtml(activity.titleZh)}</h3>`, renderReadAloudButton(key, readAloud, { targetText: readText }))}</div></div>${renderLetterPlanetTaskAudio(activity, key, itemProgress)}<div class="adaptive-english-student-zone">${renderLetterPlanetTaskBody(activity, key, itemProgress)}</div>${renderLetterPlanetTaskHints(activity, key, itemProgress)}${renderAdaptiveRecordingCard(key, activity, itemProgress, pack)}${renderAdaptiveActivityControls(key, itemProgress)}<div class="adaptive-activity-nav"><button class="button ghost compact-button" data-letter-task-nav="${index - 1}" ${index > 0 ? "" : "disabled"} type="button">上一步</button>${isLast ? `<button class="button primary compact-button" data-course-end="english" type="button">完成课程</button>` : `<button class="button secondary compact-button" data-letter-task-nav="${index + 1}" type="button">下一步</button>`}</div></article>`;
}

function renderLetterPlanetTaskSystemLesson(pack, mode = "light", progress = initializeCourseProgress(pack)) {
  const taskSystem = getLetterPlanetTaskSystem(pack);
  const steps = getEnglishLessonSteps(pack, mode);
  const currentIndex = Math.max(0, Math.min(Math.max(steps.length - 1, 0), Number(progress?.english?.currentActivityIndex || 0)));
  const activity = steps[currentIndex];
  if (!taskSystem || !activity) return "";
  return `${renderAdaptiveProgressRail(steps, currentIndex, progress)}${renderLetterPlanetTaskActivity(pack, activity, currentIndex, steps.length, mode, progress)}`;
}

function updateAdaptiveAudioProgress(pack, key, patch = {}, rerender = true) {
  const progress = initializeCourseProgress(pack);
  const item = progress.english.steps[key] || {};
  progress.english.steps[key] = { ...item, ...patch, updatedAt: new Date().toISOString() };
  saveState();
  if (rerender) renderEnglishLesson();
}

function stopAdaptiveAudioPlayback() {
  if (currentAdaptiveAudio.watchdog) clearTimeout(currentAdaptiveAudio.watchdog);
  if (currentAdaptiveAudio.audio) {
    currentAdaptiveAudio.audio.pause();
    currentAdaptiveAudio.audio.currentTime = 0;
  }
  if (currentAdaptiveAudio.utterance && typeof window !== "undefined" && window.speechSynthesis) window.speechSynthesis.cancel();
  currentAdaptiveAudio = { key: "", utterance: null, audio: null, watchdog: null, token: null };
}

function playAdaptiveAudio(key) {
  const pack = getActiveEnglishPack();
  if (!isAdaptiveEnglishPack(pack) || !key) return false;
  const activity = pack.english.lesson.activities.find((entry) => `english:${entry.activityId || entry.id}` === key);
  if (!activity) return false;
  stopAdaptiveAudioPlayback();
  const interaction = activity.interaction || {};
  const audioUrl = safePlainText(interaction.audioUrl || interaction.audio?.url || interaction.audioAssetUrl || "", 400);
  const speechText = safePlainText(interaction.targetSentence || activity.targetSentence || "", 500);
  const playCount = Math.max(1, Number(interaction.playCount || 1));
  const progress = initializeCourseProgress(pack);
  const previousCount = Math.min(playCount, Number(progress.english.steps[key]?.audioPlayCount || 0));
  const playbackToken = {};
  let startupWatchdog = null;
  const isCurrentPlayback = () => currentAdaptiveAudio.token === playbackToken;
  const clearStartupWatchdog = () => {
    if (startupWatchdog) clearTimeout(startupWatchdog);
    startupWatchdog = null;
  };
  const markStarted = (source) => {
    if (!isCurrentPlayback()) return;
    clearStartupWatchdog();
    const nextCount = Math.min(playCount, previousCount + 1);
    updateAdaptiveAudioProgress(pack, key, {
      audioPlayCount: nextCount,
      audioStatus: source === "device_tts" ? "device_tts" : "playing",
      audioSource: source,
      audioError: "",
      audioCompletedAt: nextCount >= playCount ? progress.english.steps[key]?.audioCompletedAt || new Date().toISOString() : progress.english.steps[key]?.audioCompletedAt || ""
    });
  };
  const markPlayed = () => {
    if (!isCurrentPlayback()) return;
    clearStartupWatchdog();
    updateAdaptiveAudioProgress(pack, key, {
      audioStatus: "played",
      audioCompletedAt: new Date().toISOString(),
      audioError: ""
    });
    currentAdaptiveAudio = { key: "", utterance: null, audio: null, watchdog: null, token: null };
  };
  const markFailed = (message) => {
    if (!isCurrentPlayback()) return false;
    clearStartupWatchdog();
    updateAdaptiveAudioProgress(pack, key, {
      audioStatus: "failed",
      audioSource: audioUrl ? "pack_audio" : "device_tts",
      audioError: message,
      audioCompletedAt: ""
    });
    currentAdaptiveAudio = { key: "", utterance: null, audio: null, watchdog: null, token: null };
    return false;
  };
  if (audioUrl && typeof Audio === "function") {
    const audio = new Audio(audioUrl);
    audio.preload = "auto";
    audio.onplay = () => markStarted("pack_audio");
    audio.onended = markPlayed;
    audio.onerror = () => markFailed("课程音频无法播放，请检查网络后重试。");
    currentAdaptiveAudio = { key, utterance: null, audio, watchdog: null, token: playbackToken };
    audio.play().catch(() => markFailed("课程音频无法播放，请检查网络后重试。"));
    return true;
  }
  const speech = typeof window !== "undefined" ? window.speechSynthesis : null;
  if (speechText && typeof SpeechSynthesisUtterance !== "undefined" && speech) {
    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.lang = "en-US";
    utterance.rate = 0.9;
    utterance.volume = 1;
    utterance.onstart = () => markStarted("device_tts");
    utterance.onend = markPlayed;
    utterance.onerror = () => markFailed("本机朗读没有播放成功，请检查设备音量后重试。");
    currentAdaptiveAudio = { key, utterance, audio: null, watchdog: null, token: playbackToken };
    updateAdaptiveAudioProgress(pack, key, { audioStatus: "device_tts_pending", audioSource: "device_tts", audioError: "" });
    // Chrome can drop a speech request when cancel() and speak() happen in
    // the same event turn, especially after switching lessons. Resume the
    // native queue and schedule speak on the next turn so the user gesture is
    // preserved while the stale utterance is cleared first.
    speech.cancel();
    if (typeof speech.resume === "function") speech.resume();
    setTimeout(() => {
      if (!isCurrentPlayback() || currentAdaptiveAudio.utterance !== utterance) return;
      try {
        speech.speak(utterance);
        // Chrome can leave a queued utterance pending without firing
        // onstart/onerror. Surface that state instead of pretending the
        // sentence was heard; the card will expose a retryable error.
        startupWatchdog = setTimeout(() => {
          if (isCurrentPlayback()) markFailed("本机朗读没有响应，请检查浏览器声音设置后重试。");
        }, 8000);
        currentAdaptiveAudio.watchdog = startupWatchdog;
      } catch {
        markFailed("本机朗读没有播放成功，请检查浏览器声音权限后重试。");
      }
    }, 0);
    return true;
  }
  return markFailed("当前设备没有可用课程音频或本机朗读，请检查浏览器声音设置后重试。");
}

function revealAdaptiveEnglishHint(key) {
  const pack = getActiveEnglishPack();
  if (!isAdaptiveEnglishPack(pack) || !key) return false;
  const progress = initializeCourseProgress(pack);
  const item = progress.english.steps[key] || {};
  const activity = pack.english.lesson.activities.find((entry) => `english:${entry.activityId || entry.id}` === key);
  const total = adaptiveHintLevels(activity).length;
  if (!total) return false;
  progress.english.steps[key] = {
    ...item,
    hintLevelUsed: Math.min(total, Number(item.hintLevelUsed || 0) + 1),
    result: item.result || "supported",
    updatedAt: new Date().toISOString()
  };
  saveState();
  renderEnglishLesson();
  return true;
}

function setAdaptiveEnglishActivity(index) {
  const pack = getActiveEnglishPack();
  if (!isAdaptiveEnglishPack(pack)) return false;
  const progress = initializeCourseProgress(pack);
  const total = getEnglishLessonSteps(pack, getSelectedEnglishMode(pack)).length;
  if (!total) return false;
  progress.english.currentActivityIndex = Math.max(0, Math.min(total - 1, Number(index || 0)));
  saveState();
  renderEnglishLesson();
  return true;
}

function selectAdaptiveEnglishOption(button) {
  const key = button.dataset.englishAdaptiveOption;
  const value = button.dataset.adaptiveOptionValue || "";
  const pack = getActiveEnglishPack();
  if (!isAdaptiveEnglishPack(pack) || !key) return;
  const progress = initializeCourseProgress(pack);
  const item = progress.english.steps[key] || {};
  const multi = button.dataset.adaptiveMulti === "true";
  const current = Array.isArray(item.adaptiveAnswer) ? [...item.adaptiveAnswer] : item.adaptiveAnswer ? [item.adaptiveAnswer] : [];
  const next = multi
    ? (current.includes(value) ? current.filter((item) => item !== value) : [...current, value])
    : value;
  progress.english.steps[key] = { ...item, adaptiveAnswer: next, updatedAt: new Date().toISOString() };
  saveState();
  renderEnglishLesson();
}

function updateAdaptiveWritingAnswer(input) {
  const key = input.dataset.adaptiveWriting || "";
  const pack = getActiveEnglishPack();
  if (!isAdaptiveEnglishPack(pack) || !key) return;
  const progress = initializeCourseProgress(pack);
  const item = progress.english.steps[key] || {};
  const value = String(input.value || "").slice(0, 2000);
  progress.english.steps[key] = { ...item, adaptiveAnswer: value, updatedAt: new Date().toISOString() };
  saveState();
}

function getActiveLetterPlanetTaskActivity(key = "") {
  const pack = getActiveEnglishPack();
  if (!isLetterPlanetTaskSystemPack(pack)) return { pack: null, activity: null, key };
  const activity = getEnglishLessonSteps(pack).find((entry) => `english:${entry.id}` === key) || null;
  return { pack, activity, key };
}

function setLetterPlanetTaskActivity(index) {
  const pack = getActiveEnglishPack();
  if (!isLetterPlanetTaskSystemPack(pack)) return false;
  const progress = initializeCourseProgress(pack);
  const total = getEnglishLessonSteps(pack, getSelectedEnglishMode(pack)).length;
  if (!total) return false;
  progress.english.currentActivityIndex = Math.max(0, Math.min(total - 1, Number(index || 0)));
  saveState();
  renderEnglishLesson();
  return true;
}

function selectLetterPlanetTaskOption(button) {
  const key = button?.dataset?.letterTaskOption || "";
  const value = button?.dataset?.letterTaskOptionValue || "";
  const { pack, activity } = getActiveLetterPlanetTaskActivity(key);
  if (!pack || !activity || !value) return false;
  const progress = initializeCourseProgress(pack);
  const item = progress.english.steps[key] || {};
  const ordered = Array.isArray(activity.answerKey?.correctOrder) && activity.answerKey.correctOrder.length > 0;
  const current = Array.isArray(item.taskAnswer) ? [...item.taskAnswer] : item.taskAnswer ? [item.taskAnswer] : [];
  const nextAnswer = ordered
    ? (current.includes(value) ? current.filter((item) => item !== value) : [...current, value])
    : value;
  progress.english.steps[key] = {
    ...item,
    taskAnswer: nextAnswer,
    selectedOptionId: ordered ? "" : value,
    selectedAt: new Date().toISOString(),
    independence: ["prompted", "modeled"].includes(item.independence) ? item.independence : "not_attempted",
    updatedAt: new Date().toISOString()
  };
  saveState();
  renderEnglishLesson();
  return true;
}

function evaluateLetterPlanetTaskResponse(activity, response) {
  if (!activity || response == null || response === "" || (Array.isArray(response) && !response.length)) return "not_attempted";
  const answerKey = activity.answerKey || {};
  if (answerKey.correctOptionId) return String(response) === String(answerKey.correctOptionId) ? "correct" : "not_yet";
  if (Array.isArray(answerKey.correctOrder) && answerKey.correctOrder.length) {
    return Array.isArray(response) && response.length === answerKey.correctOrder.length && response.every((item, index) => String(item) === String(answerKey.correctOrder[index])) ? "correct" : "not_yet";
  }
  return "not_attempted";
}

function updateLetterPlanetTaskWritingAnswer(input) {
  const key = input?.dataset?.letterTaskWriting || "";
  const { pack, activity } = getActiveLetterPlanetTaskActivity(key);
  if (!pack || !activity || !key) return false;
  const progress = initializeCourseProgress(pack);
  const item = progress.english.steps[key] || {};
  progress.english.steps[key] = {
    ...item,
    taskAnswer: String(input.value || "").slice(0, 2000),
    updatedAt: new Date().toISOString()
  };
  saveState();
  return true;
}

function revealLetterPlanetTaskHint(key) {
  const { pack, activity } = getActiveLetterPlanetTaskActivity(key);
  const reminder = activity?.reminderSystemV2 || activity?.reminderSystem || activity?.supportLadder || {};
  const presentation = getLetterPlanetReminderPresentation(activity);
  const levels = presentation.levels || [];
  if (!pack || !activity || !levels.length) return false;
  const progress = initializeCourseProgress(pack);
  const item = progress.english.steps[key] || {};
  const currentLevel = Math.max(0, Number(item.hintLevelUsed || 0));
  if (currentLevel >= levels.length) return false;
  const nextLevel = currentLevel + 1;
  const level = levels[nextLevel - 1];
  const hasAttempt = Boolean(item.startedAt || item.selectedAt || item.taskAnswer || item.attempts || item.attemptHistory?.length);
  const isV2 = reminder?.schemaVersion === LETTER_PLANET_REMINDER_V2_SCHEMA;
  const attemptNumber = Math.max(1, Number(item.attempts || 0) + 1);
  const reminderId = isV2 ? reminder.reminderId : key;
  let eventBuffer = Array.isArray(item.reminderEvents) ? item.reminderEvents : [];
  const appendEvent = (eventType) => {
    const eventId = `${key}:${reminderId}:${level.id}:${attemptNumber}:${eventType}`;
    if (eventBuffer.some((event) => event.eventId === eventId)) return eventBuffer;
    eventBuffer = [...eventBuffer, {
      schemaVersion: isV2 ? LETTER_PLANET_REMINDER_V2_EVENT_SCHEMA : LETTER_PLANET_REMINDER_SYSTEM_SCHEMA,
      eventId,
      reminderId,
      layerId: level.id,
      event: eventType,
      attemptNumber,
      at: new Date().toISOString()
    }].slice(- (isV2 ? 32 : 12));
    return eventBuffer;
  };
  appendEvent("requested");
  if ((level?.type === "model" || level?.isModel || level?.requiresAttempt) && !hasAttempt) {
    progress.english.steps[key] = {
      ...item,
      reminderEvents: appendEvent("blocked"),
      completionMessage: "先试一次，再看完整示范。",
      updatedAt: new Date().toISOString()
    };
    saveState();
    renderEnglishLesson();
    return false;
  }
  const reminderEvent = {
    level: nextLevel,
    type: level?.type || (level?.isModel ? "model" : "cue"),
    triggered: level?.trigger || "on_request",
    at: new Date().toISOString()
  };
  progress.english.steps[key] = {
    ...item,
    hintLevelUsed: nextLevel,
    independence: (level?.type === "model" || level?.isModel) ? "modeled" : "prompted",
    result: item.result || "prompted",
    reminderHistory: [...(Array.isArray(item.reminderHistory) ? item.reminderHistory : []), reminderEvent].slice(-12),
    reminderEvents: appendEvent("shown"),
    reminderSystemSchema: isV2 ? LETTER_PLANET_REMINDER_V2_SCHEMA : LETTER_PLANET_REMINDER_SYSTEM_SCHEMA,
    updatedAt: new Date().toISOString()
  };
  saveState();
  renderEnglishLesson();
  return true;
}

function revokeLetterPlanetTaskHint(key, levelId = "") {
  const { pack, activity } = getActiveLetterPlanetTaskActivity(key);
  const reminder = activity?.reminderSystemV2 || activity?.reminderSystem || activity?.supportLadder || {};
  if (!pack || !activity || reminder?.schemaVersion !== LETTER_PLANET_REMINDER_V2_SCHEMA) return false;
  const progress = initializeCourseProgress(pack);
  const item = progress.english.steps[key] || {};
  const target = levelId || getLetterPlanetReminderPresentation(activity).levels[Math.max(0, Number(item.hintLevelUsed || 1) - 1)]?.id;
  if (!target) return false;
  const existing = Array.isArray(item.reminderEvents) ? item.reminderEvents : [];
  const event = existing.find((entry) => entry.layerId === target && entry.event === "shown");
  if (!event) return false;
  const attemptNumber = Number(event.attemptNumber || 1);
  const eventId = `${key}:${reminder.reminderId}:${target}:${attemptNumber}:revoked`;
  if (existing.some((entry) => entry.eventId === eventId)) return false;
  progress.english.steps[key] = {
    ...item,
    revokedReminderLevelIds: [...new Set([...(item.revokedReminderLevelIds || []), target])],
    reminderEvents: [...existing, {
      schemaVersion: LETTER_PLANET_REMINDER_V2_EVENT_SCHEMA,
      eventId,
      reminderId: reminder.reminderId,
      layerId: target,
      event: "revoked",
      attemptNumber,
      at: new Date().toISOString()
    }].slice(-32),
    updatedAt: new Date().toISOString()
  };
  saveState();
  renderEnglishLesson();
  return true;
}

function playLetterPlanetTaskAudio(key) {
  const { pack, activity } = getActiveLetterPlanetTaskActivity(key);
  const audio = activity?.audioRef;
  if (!pack || !activity || !audio) return false;
  const progress = initializeCourseProgress(pack);
  const item = progress.english.steps[key] || {};
  if (audio.mode === "mobile_handoff") {
    progress.english.steps[key] = { ...item, audioStatus: "mobile_handoff", audioSource: "mobile_handoff", audioError: "", updatedAt: new Date().toISOString() };
    saveState();
    renderEnglishLesson();
    return false;
  }
  if (audio.mode !== "pack_asset" || audio.verified !== true || !audio.url || typeof Audio !== "function") {
    progress.english.steps[key] = { ...item, audioStatus: "unverified", audioSource: "pack_asset", audioError: "课程音频尚未完成真实设备验收，不能显示播放成功。", updatedAt: new Date().toISOString() };
    saveState();
    renderEnglishLesson();
    return false;
  }
  stopAdaptiveAudioPlayback();
  const maxPlays = Math.max(1, Number(audio.maxPlays || 1));
  const played = Math.min(maxPlays, Number(item.audioPlayCount || 0));
  const audioElement = new Audio(audio.url);
  audioElement.preload = "auto";
  audioElement.onplay = () => {
    progress.english.steps[key] = { ...progress.english.steps[key], audioPlayCount: Math.min(maxPlays, played + 1), audioStatus: "playing", audioSource: "pack_audio", audioError: "", updatedAt: new Date().toISOString() };
    saveState();
  };
  audioElement.onended = () => {
    progress.english.steps[key] = { ...progress.english.steps[key], audioStatus: "played", audioCompletedAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    saveState();
    renderEnglishLesson();
  };
  audioElement.onerror = () => {
    progress.english.steps[key] = { ...progress.english.steps[key], audioStatus: "failed", audioError: "课程音频无法播放，请检查资源后重试。", updatedAt: new Date().toISOString() };
    saveState();
    renderEnglishLesson();
  };
  currentAdaptiveAudio = { key, utterance: null, audio: audioElement };
  audioElement.play().catch(() => audioElement.onerror?.());
  return true;
}

function getLetterPlanetTaskLocalSpeechText(activity) {
  return [activity?.audioRef?.text, activity?.targetSentence, activity?.childVisible?.text]
    .map((text) => safePlainText(text || "", 600))
    .find((text) => /[A-Za-z]/.test(text)) || "";
}

function playLetterPlanetTaskLocalSpeech(key) {
  const { pack, activity } = getActiveLetterPlanetTaskActivity(key);
  const audio = activity?.audioRef || {};
  if (!pack || !activity || audio.mode === "pack_asset") return false;
  const text = getLetterPlanetTaskLocalSpeechText(activity);
  const update = (patch) => updateAdaptiveAudioProgress(pack, key, { audioSource: "device_tts", ...patch });
  if (!text || typeof SpeechSynthesisUtterance === "undefined" || typeof window === "undefined" || !window.speechSynthesis) {
    update({ audioStatus: "device_tts_failed", audioError: "当前设备没有可用本机朗读；请检查浏览器声音设置后重试。" });
    return false;
  }
  stopAdaptiveAudioPlayback();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = activity.audioRef?.language || "en-US";
  utterance.rate = 0.9;
  utterance.volume = 1;
  utterance.onstart = () => update({ audioStatus: "device_tts", audioError: "" });
  utterance.onend = () => {
    update({ audioStatus: "device_tts_complete", audioError: "" });
    currentAdaptiveAudio = { key: "", utterance: null, audio: null };
  };
  utterance.onerror = () => {
    update({ audioStatus: "device_tts_failed", audioError: "本机朗读没有播放成功，请检查设备音量后重试。" });
    currentAdaptiveAudio = { key: "", utterance: null, audio: null };
  };
  currentAdaptiveAudio = { key, utterance, audio: null };
  update({ audioStatus: "device_tts_pending", audioError: "" });
  window.speechSynthesis.cancel();
  if (typeof window.speechSynthesis.resume === "function") window.speechSynthesis.resume();
  setTimeout(() => {
    if (currentAdaptiveAudio.utterance !== utterance) return;
    try {
      window.speechSynthesis.speak(utterance);
    } catch {
      utterance.onerror?.();
    }
  }, 0);
  return true;
}

function renderEnglishStepBody(pack, step, mode) {
  if (step.id === "blocks" || step.blocks?.length || step.acceptedAnswers?.length) return renderCourseBlocks(step, pack);
  if (step.id === "phonics" || step.focus) {
    const child = step.childVisible || {};
    const items = child.items?.length ? child.items : step.items || [];
    return `<div class="phonics-panel"><strong>${escapeHtml(step.focus || "声音发现")}</strong><p>${escapeHtml(cleanStudentInstructionText(child.instructionZh || "听读整词即可，不要求拼写。"))}</p><div class="course-chip-list">${items.map((item) => `<span>${escapeHtml(item.text || item)}</span>`).join("")}</div></div>`;
  }
  if (step.id === "dialogue_exit" || step.dialogue?.length) {
    const child = step.childVisible || {};
    const actions = child.actionsZh || [];
    return `<div class="dialogue-panel"><p>${escapeHtml(cleanStudentInstructionText(child.instructionZh || "听一句话并自然回答。"))}</p>${actions.length ? `<ul>${actions.map((item) => `<li>${escapeHtml(cleanStudentInstructionText(item))}</li>`).join("")}</ul>` : ""}</div>`;
  }
  const child = step.childVisible || {};
  if (child.instructionZh || child.actionsZh?.length) {
    return `
      <div class="course-instructions">
        ${child.instructionZh ? `<p>${escapeHtml(cleanStudentInstructionText(child.instructionZh))}</p>` : ""}
        ${child.actionsZh?.length ? `<ul>${child.actionsZh.map((item) => `<li>${escapeHtml(cleanStudentInstructionText(item))}</li>`).join("")}</ul>` : ""}
      </div>
    `;
  }
  return `
    <div class="course-instructions">
      ${step.actionsZh?.length ? `<ul>${step.actionsZh.map((item) => `<li>${escapeHtml(cleanStudentInstructionText(item))}</li>`).join("")}</ul>` : ""}
      ${step.successCriteriaZh ? `<p><strong>完成标准</strong>${escapeHtml(cleanStudentInstructionText(step.successCriteriaZh))}</p>` : ""}
    </div>
  `;
}

function renderCourseBlocks(step, pack) {
  const key = `english:${step.id}`;
  const progress = getCourseProgress(pack.packId);
  const selected = progress.english.blockAnswers?.[key] || [];
  const blocks = getCourseBlockPool(step, pack);
  return `
    <div class="course-block-builder">
      <p>${escapeHtml(cleanStudentInstructionText(step.childVisible?.instructionZh || "点击积木，拼出本课句子"))}</p>
      <div class="course-block-pool">
        ${blocks.map((block, index) => selected.includes(index) ? "" : `<button class="block-chip" data-course-block="${escapeHtml(key)}" data-block-index="${index}" type="button">${escapeHtml(block)}</button>`).join("")}
      </div>
      <div class="course-answer-zone">
        ${selected.map((index) => `<button class="block-chip selected" data-course-block="${escapeHtml(key)}" data-block-index="${index}" type="button">${escapeHtml(blocks[index] || "")}</button>`).join("") || "<span>你的答案区</span>"}
      </div>
      <div class="actions compact">
        <button class="button primary compact-button" data-course-submit-blocks="${escapeHtml(key)}" type="button">提交</button>
        <button class="button secondary compact-button" data-course-reset-blocks="${escapeHtml(key)}" type="button">重置</button>
      </div>
      ${step.childVisible?.transferCueZh ? `<p class="pack-muted">${escapeHtml(cleanStudentInstructionText(step.childVisible.transferCueZh))}</p>` : ""}
      <p class="course-block-feedback" data-block-feedback="${escapeHtml(key)}">${escapeHtml(progress.english.steps[key]?.blockFeedback || "")}</p>
    </div>
  `;
}

function getEnglishStepInstructionText(step) {
  const child = step?.childVisible || {};
  return cleanStudentInstructionText(child.instructionZh || child.actionsZh?.[0] || step.actionsZh?.[0] || step.titleZh || "");
}

function cleanStudentInstructionText(value) {
  return String(value || "")
    .replace(/请家长帮助|家长帮助/g, "")
    .replace(/让孩子|请孩子/g, "请")
    .replace(/孩子请|(?:小朋友|宝贝|宝宝|小孩)请/g, "请")
    .replace(/孩子现在/g, "现在")
    .replace(/孩子(?=先|后|再|可|能|说|回答|用|尝试|不看|自己|自主|分段|选定|明显|卡住)/g, "你")
    .replace(/(?:小朋友|宝贝|宝宝|小孩)(?=[，、：:请要想先再说回答])/g, "你")
    .replace(/今天的原句/g, "本课原句")
    .replace(/今天的句子/g, "本课句子")
    .replace(/今天的积木/g, "本课积木")
    .replace(/今天场景/g, "本课场景")
    .replace(/今天最会的一块/g, "掌握最好的一块")
    .replace(/完成今天的/g, "完成本课的")
    .trim();
}

function renderCourseItemControls(key, itemProgress, resultLabels = COURSE_RESULT_LABELS) {
  const isChinese = key.startsWith("chinese:");
  const completeLabel = isChinese ? "确认" : "完成";
  const completeClass = isChinese ? "primary chinese-confirm-button" : "success";
  return `
    <div class="course-controls ${isChinese ? "is-chinese-confirm" : ""}">
      <div class="course-timing-row">
        <button class="button ${completeClass} compact-button" data-course-complete="${escapeHtml(key)}" type="button">${escapeHtml(completeLabel)}</button>
      </div>
      ${isChinese && itemProgress.confirmationMessage ? `<p class="course-confirm-message" role="alert">${escapeHtml(itemProgress.confirmationMessage)}</p>` : ""}
      ${renderCourseResultControls(key, itemProgress, resultLabels)}
    </div>
  `;
}

function renderCourseResultControls(key, itemProgress = {}, labels = COURSE_RESULT_LABELS, heading = "") {
  return `
    <div class="course-result-group">
      ${heading ? `<span class="course-result-heading">${escapeHtml(heading)}</span>` : ""}
      <div class="course-result-row" role="group" aria-label="${escapeHtml(heading || "完成情况")}">
        ${Object.entries(labels).map(([value, label]) => `<button class="button ${itemProgress.result === value ? "primary" : "ghost"} compact-button" data-course-result="${escapeHtml(key)}" data-result-value="${escapeHtml(value)}" type="button">${itemProgress.result === value ? "✓ " : ""}${escapeHtml(label)}</button>`).join("")}
      </div>
    </div>
  `;
}

function renderRecordingCard(activityKey, config, course) {
  return "";
}

function renderBreakCard(key, title, minutes = 5, itemProgress = {}, instruction = "") {
  const active = Boolean(itemProgress.breakStartedAt && !itemProgress.breakFinishedAt);
  const finished = Boolean(itemProgress.breakFinishedAt);
  const remainingMs = active ? Math.max(0, Number(itemProgress.breakEndsAt || 0) - Date.now()) : Math.max(0, Number(minutes || 5) * 60000);
  const expired = active && remainingMs <= 0;
  const recordingPaused = itemProgress.breakResumeRecordingOnEnd === true;
  const status = active
    ? `计时已暂停 · ${recordingPaused ? "录音已暂停" : "录音未启动"}`
    : finished ? "已结束" : "准备休息";
  const description = [instruction || "喝水、看远处，放松一下", status].filter(Boolean).join(" · ");
  return `
    <article class="course-card break-card" data-course-card="${escapeHtml(key)}">
      <div class="course-card-head">
        <div><span>休</span><h3>${escapeHtml(title || "休息一下")}</h3><p>${escapeHtml(description)}</p></div>
      </div>
      <div class="break-countdown ${active ? "is-active" : ""} ${expired ? "is-expired" : ""}" aria-live="polite">${formatClock(remainingMs)}</div>
      ${expired ? `<p class="break-expired" role="status">休息时间到</p>` : ""}
      <div class="actions compact break-actions">
        <button class="button secondary compact-button" data-break-start="${escapeHtml(key)}" data-break-minutes="${Number(minutes || 5)}" ${active || finished ? "disabled" : ""} type="button">开始</button>
        <button class="button primary compact-button" data-break-end="${escapeHtml(key)}" ${active ? "" : "disabled"} type="button">结束</button>
      </div>
    </article>
  `;
}

function formatClock(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function getRecordingClipsForActivity(activityKey, options = {}) {
  return Object.values(state.recordingClips || {}).filter((clip) => (
    clip.activityId === activityKey &&
    clip.includeInFeedback !== false &&
    (!options.packId || clip.packId === options.packId) &&
    (!options.sessionId || clip.sessionId === options.sessionId)
  ));
}

function getCourseRecordingKey(kind) {
  return `${kind}:course_recording`;
}

function getCourseRecordingClips(kind) {
  const pack = getActivePackForCourse(kind);
  const progress = pack ? state.courseProgress?.[pack.packId] : null;
  const sessionId = progress?.[kind]?.sessionId || "";
  return getRecordingClipsForActivity(getCourseRecordingKey(kind), { packId: pack?.packId || "", sessionId })
    .sort((a, b) => Number(a.segmentIndex || 0) - Number(b.segmentIndex || 0) || String(a.startedAt).localeCompare(String(b.startedAt)));
}

function getCourseRecordingUiState(kind, side = getActiveProgressForCourse(kind)?.[kind]) {
  const pack = getActivePackForCourse(kind);
  const active = activeRecording?.course === kind &&
    activeRecording?.activityKey === getCourseRecordingKey(kind) &&
    (!pack?.packId || activeRecording?.packId === pack.packId);
  const clips = getCourseRecordingClips(kind);
  if (side?.recordingUnavailable) return "unavailable";
  if (side?.courseRecordingStatus === "requesting") return "requesting";
  if (activeRecording?.requesting && active) return "requesting";
  if (activeRecording?.paused && active) return "paused";
  if (active) return "recording";
  if (side?.courseRecordingStatus === "saving") return "saving";
  if (side?.courseRecordingStatus === "interrupted" || clips.some((clip) => clip.status === "interrupted")) return "interrupted";
  if (clips.length) return "saved";
  return "idle";
}

function getCourseToolbarModel(kind, progress) {
  normalizeCourseTimer(progress);
  const elapsed = getCourseElapsed(progress);
  const started = hasCourseTimerStarted(progress);
  const running = Boolean(progress.isRunning);
  const recordingState = getCourseRecordingUiState(kind, progress);
  const recordingPressed = ["recording", "paused", "interrupted"].includes(recordingState);
  const savedFlash = recordingState === "saved" && Number(progress.recordingSavedUiUntil || 0) > Date.now();
  return {
    kind,
    elapsed,
    elapsedText: started ? formatElapsed(elapsed) : "计时",
    started,
    running,
    recordingState,
    recordingPressed,
    savedFlash,
    showMicError: recordingState === "unavailable"
  };
}

function renderCourseToolbarControls(kind, progress, options = {}) {
  const model = getCourseToolbarModel(kind, progress);
  const pauseAction = model.running ? `data-course-pause="${kind}"` : model.started ? `data-course-session-start="${kind}"` : "";
  const pauseLabel = model.running ? "暂停计时" : "继续计时";
  const recordingDisabled = ["requesting", "saving"].includes(model.recordingState);
  const recordingLabel = model.recordingPressed ? "停止并保存录音" : "开始录音";
  const timerLabel = model.started ? `已计时 ${formatElapsedForAria(model.elapsed)}` : "计时";
  const recordingClass = model.recordingState === "requesting"
    ? "is-requesting"
    : model.recordingPressed
      ? "is-recording"
      : model.savedFlash
        ? "is-saved"
        : "";
  return `
    <button class="course-toolbar-time" data-course-timer-display="${escapeHtml(kind)}" ${model.started ? "disabled" : `data-course-session-start="${escapeHtml(kind)}"`} aria-label="${escapeHtml(timerLabel)}" type="button">${escapeHtml(model.elapsedText)}</button>
    <button class="course-toolbar-icon course-toolbar-pause ${model.running ? "shows-pause" : "shows-resume"}" ${pauseAction} ${model.started ? "" : "disabled"} aria-label="${pauseLabel}" aria-pressed="${model.started && !model.running ? "true" : "false"}" type="button"><span aria-hidden="true">${model.running ? "Ⅱ" : "▷"}</span></button>
    <button class="course-toolbar-icon course-toolbar-reset" data-course-session-reset="${escapeHtml(kind)}" ${model.started || model.elapsed > 0 ? "" : "disabled"} aria-label="复位计时" type="button"><span aria-hidden="true">↻</span></button>
    <button class="course-toolbar-record ${recordingClass}" data-course-recording-action="toggle" data-course-recording-kind="${escapeHtml(kind)}" ${recordingDisabled ? "disabled" : ""} aria-label="${recordingLabel}" aria-pressed="${model.recordingPressed ? "true" : "false"}" type="button"><span aria-hidden="true">${model.savedFlash ? "✓" : ""}</span></button>
    <span class="course-toolbar-error" role="status" ${model.showMicError ? "" : "hidden"}>麦克风未授权</span>
    <span class="sr-only" aria-live="polite" data-course-toolbar-live="${escapeHtml(kind)}">${escapeHtml(model.running ? `计时 ${model.elapsedText}` : model.started ? `已暂停 ${model.elapsedText}` : "计时未开始")}</span>
  `;
}

function renderCourseStartSettings(kind, progress, items) {
  return `
    <div class="course-start-settings">
      <div class="course-toolbar" data-course-toolbar="${escapeHtml(kind)}" data-course-timer-root="${escapeHtml(kind)}" role="toolbar" aria-label="${escapeHtml(courseLabel(kind))}课程工具">
        ${renderCourseToolbarControls(kind, progress)}
      </div>
    </div>
  `;
}

function renderCourseEndFeedback(kind, progress, items) {
  const hardestOptions = items
    .filter((item) => item.type !== "break" && item.id !== "break")
    .map((item, index) => ({ id: item.id || `item_${index}`, title: getStudentSectionTitle(item.title || item.titleZh || `第 ${index + 1} 步`) }));
  const selectedHardest = progress.hardestSections || (progress.hardest ? [progress.hardest] : []);
  return `
    <article class="course-end-feedback">
      <div class="section-title">
        <h2>学习反馈</h2>
      </div>
      <div class="course-feedback-controls">
      <label>学习轻松度 <input data-course-ease="${kind}" data-ease-kind="childEase" type="number" min="0" max="10" value="${progress.childEase ?? ""}" /></label>
      <label>家长轻松度 <input data-course-ease="${kind}" data-ease-kind="parentEase" type="number" min="0" max="10" value="${progress.parentEase ?? ""}" /></label>
      <div class="hardest-picker">
        <strong>最困难环节（可多选）</strong>
        <div class="hardest-chip-list">
          <label class="${selectedHardest.includes("none") ? "is-selected" : ""}"><input data-course-hardest="${kind}" data-hardest-id="none" type="checkbox" ${selectedHardest.includes("none") ? "checked" : ""} />没有明显困难</label>
          ${hardestOptions.map((item) => `<label class="${selectedHardest.includes(item.id) ? "is-selected" : ""}"><input data-course-hardest="${kind}" data-hardest-id="${escapeHtml(item.id)}" type="checkbox" ${selectedHardest.includes(item.id) ? "checked" : ""} />${escapeHtml(item.title)}</label>`).join("")}
        </div>
      </div>
      <label class="course-note">备注 <textarea data-course-note="${kind}" rows="2">${escapeHtml(progress.note || "")}</textarea></label>
      <div class="actions compact course-session-actions">
        <button class="button primary compact-button" data-course-end="${kind}" type="button">完成课程</button>
      </div>
      </div>
    </article>
  `;
}

function renderCourseFeedbackControls(kind, progress, items) {
  return renderCourseStartSettings(kind, progress, items) + renderCourseEndFeedback(kind, progress, items);
}

function renderEmptyCourse(text) {
  return `<div class="pack-error"><strong>${escapeHtml(text)}</strong></div>`;
}

function getFullCourseReadiness(pack, side = "all") {
  const missing = [];
  if (!pack) return { ready: false, missing: ["今日学习包"] };
  if (pack.contentPolicy?.authority !== FULL_COURSE_CONTENT_POLICY.authority) missing.push("contentPolicy.authority = codex-course-designer");
  if (pack.contentPolicy?.websiteMode !== FULL_COURSE_CONTENT_POLICY.websiteMode) missing.push("contentPolicy.websiteMode = render-only");
  if (pack.contentPolicy?.allowModelGeneration !== false) missing.push("contentPolicy.allowModelGeneration = false");
  if (side === "all" || side === "chinese") validateChineseCourseCompleteness(pack, missing);
  if (side === "all" || side === "english") validateEnglishCourseCompleteness(pack, missing);
  return { ready: missing.length === 0, missing };
}

function validateChineseCourseCompleteness(pack, missing) {
  const lesson = pack.chinese?.lesson;
  if (!lesson) {
    missing.push("chinese.lesson");
    return;
  }
  if (!lesson.title) missing.push("chinese.lesson.title");
  if (!lesson.sections?.length) missing.push("chinese.lesson.sections");
  lesson.sections?.forEach((section) => {
    const prefix = `chinese.lesson.sections.${section.id}`;
    if (!section.title) missing.push(`${prefix}.title`);
    if (!section.type) missing.push(`${prefix}.type`);
    if (!section.parentInstructionZh) missing.push(`${prefix}.parentInstructionZh`);
    if (section.type === "reading_text" && !section.paragraphs?.length) missing.push(`${prefix}.paragraphs`);
    if (section.questions?.length) section.questions.forEach((question, index) => {
      if (!question.prompt) missing.push(`${prefix}.questions[${index}].prompt`);
      if (question.options?.length && !question.answer) missing.push(`${prefix}.questions[${index}].answer`);
      if (question.options?.length && question.options.length < 2) missing.push(`${prefix}.questions[${index}].options`);
    });
    if (section.type === "four_grid_retell" && !section.prompts?.length) missing.push(`${prefix}.prompts`);
    if (section.type === "school_scenario" && !section.prompt) missing.push(`${prefix}.prompt`);
    if (section.type === "post_check" && !section.characters?.length && !section.words?.length) missing.push(`${prefix}.characters/words`);
  });
}

function validateEnglishCourseCompleteness(pack, missing) {
  const assetBlockers = getOxfordDiagnosticAssetBlockers(pack);
  if (assetBlockers.length) missing.push("english.assets 尚有未验收音频/图片");
  if (isLetterPlanetTaskSystemPack(pack)) {
    const taskSystem = getLetterPlanetTaskSystem(pack);
    const activities = (taskSystem?.activities || []).filter((activity) => activity.activityType !== "exit_reflection");
    if (taskSystem?.status !== "content_complete_for_dr_george_dispatch") missing.push("english.taskSystem.status 尚未通过课程终审");
    if (!taskSystem?.curriculumPlan?.planId) missing.push("english.taskSystem.curriculumPlan.planId");
    if (!taskSystem?.dailyMission?.titleZh) missing.push("english.taskSystem.dailyMission.titleZh");
    if (activities.length < 2 || activities.length > 5) missing.push("english.taskSystem.activities 2–5个");
    activities.forEach((activity, index) => {
      const prefix = `english.taskSystem.activities.${activity.activityId || index}`;
      if (!LETTER_PLANET_TASK_ACTIVITY_TYPES.has(activity.activityType)) missing.push(`${prefix}.activityType`);
      if (!activity.titleZh) missing.push(`${prefix}.titleZh`);
      if (!activity.childVisible || typeof activity.childVisible !== "object") missing.push(`${prefix}.childVisible`);
      if (!activity.sourceMaterialIds?.length) missing.push(`${prefix}.sourceMaterialIds`);
      if (!activity.evidenceTargetIds?.length) missing.push(`${prefix}.evidenceTargetIds`);
    });
    return;
  }
  const lesson = pack.english?.lesson;
  if (!lesson) {
    missing.push("english.lesson");
    return;
  }
  if (isAdaptiveEnglishPack(pack)) {
    if (lesson.courseArchitectureVersion !== ADAPTIVE_ENGLISH_ARCHITECTURE) missing.push("english.courseArchitectureVersion");
    if (!lesson.lessonId) missing.push("english.lessonId");
    if (!lesson.dailyMission?.titleZh) missing.push("english.dailyMission.titleZh");
    if (!lesson.activities?.length) missing.push("english.activities");
    lesson.activities?.forEach((activity, index) => {
      const prefix = `english.activities.${activity.activityId || index}`;
      if (!ADAPTIVE_ENGLISH_ACTIVITY_TYPES.has(activity.activityType)) missing.push(`${prefix}.activityType`);
      if (!activity.titleZh) missing.push(`${prefix}.titleZh`);
      if (!activity.childVisible || typeof activity.childVisible !== "object") missing.push(`${prefix}.childVisible`);
    });
    return;
  }
  if (!lesson.anchorSentence) missing.push("english.lesson.anchorSentence");
  if (!lesson.translationZh) missing.push("english.lesson.translationZh");
  if (!lesson.allowedModes?.length) missing.push("english.lesson.allowedModes");
  if (!lesson.appLocator?.appName || !lesson.appLocator?.article || !lesson.appLocator?.targetSentence) missing.push("english.lesson.appLocator");
  const steps = lesson.steps || [];
  if (steps.length < 7 && lesson.defaultMode !== "recovery") missing.push("english.lesson.steps 七步完整内容");
  const requiredIds = lesson.defaultMode === "recovery"
    ? ["retrieval", "meaning_and_text", "echo", "dialogue_exit"]
    : ["retrieval", "blind_listening", "meaning_and_text", "echo", "blocks", "phonics", "dialogue_exit"];
  requiredIds.forEach((id) => {
    if (!steps.some((step) => step.id === id)) missing.push(`english.lesson.steps.${id}`);
  });
  steps.forEach((step) => {
    const prefix = `english.lesson.steps.${step.id}`;
    if (!step.titleZh) missing.push(`${prefix}.titleZh`);
    if (!step.actionsZh?.length && !step.blocks?.length && !step.dialogue?.length && !step.items?.length) missing.push(`${prefix}.actionsZh`);
    if (!step.successCriteriaZh && !step.exitChecks?.length) missing.push(`${prefix}.successCriteriaZh`);
    if (step.id === "blocks") {
      if (!step.blocks?.length) missing.push(`${prefix}.blocks`);
      if (!step.acceptedAnswers?.length) missing.push(`${prefix}.acceptedAnswers`);
    }
    if (step.id === "phonics" && !step.items?.length) missing.push(`${prefix}.items`);
    if (step.id === "dialogue_exit" && !step.dialogue?.length) missing.push(`${prefix}.dialogue`);
  });
}

function renderCourseMissingBox(missing, title = "今天的学习包内容不完整，请重新从总课程设计师获取") {
  return `
    <div class="pack-error course-missing">
      <strong>${escapeHtml(title)}</strong>
      <p>网站只执行学习包已有内容，不会调用模型补全。</p>
      <ul>${missing.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    </div>
  `;
}

function startCourseItem(key) {
  const progress = getCourseProgressForKey(key);
  const bucket = getCourseBucket(progress, key);
  const item = bucket[key] || {};
  if (item.runningSince) return;
  bucket[key] = { ...item, startedAt: item.startedAt || new Date().toISOString(), runningSince: Date.now() };
  if (key.startsWith("chinese:")) progress.chinese.startedAt ||= bucket[key].startedAt;
  if (key.startsWith("english:")) progress.english.startedAt ||= bucket[key].startedAt;
  saveState();
  rerenderCourseViews();
}

async function startCourseSession(kind, options = {}) {
  const progress = getActiveProgressForCourse(kind);
  const side = progress?.[kind];
  if (!side) return;
  if (getActiveBreakEvent(progress, `${kind}:fixed_break`) || Object.entries(side.sections || side.steps || {}).some(([key, item]) => getActiveBreakEvent(progress, key) || isBreakProgressItem(key, item) && item.breakStartedAt && !item.breakFinishedAt)) return;
  normalizeCourseTimer(side);
  if (side.isRunning) return;
  const now = Date.now();
  pauseOtherRunningCoursesAcrossProgress(progress, kind, "switched_course", { skipRecording: true });
  side.startedAt ||= new Date(now).toISOString();
  side.timerStartedAt ||= new Date(now).toISOString();
  side.accumulatedMs = Number(side.accumulatedMs || 0);
  side.isRunning = true;
  side.runningSince = now;
  side.lastHeartbeatAt = now;
  side.timerModelVersion = COURSE_TIMER_MODEL_VERSION;
  side.pausedAt = "";
  side.pauseReason = "";
  side.sessionStatus = "in_progress";
  saveState();
  if (!options.skipRecordingSync && activeRecording?.course === kind && activeRecording.paused) resumeActiveRecording(kind);
  rerenderCourseViews();
  updateCourseTimerUi();
}

function getCourseElapsed(side, map = {}) {
  normalizeCourseTimer(side);
  const delta = side?.isRunning && side?.runningSince ? Math.max(0, Date.now() - Number(side.runningSince)) : 0;
  return clampDuration((side?.accumulatedMs || 0) + delta);
}

function normalizeCourseTimer(side) {
  if (!side) return side;
  side.timerModelVersion ||= COURSE_TIMER_MODEL_VERSION;
  const accumulated = clampDuration(Math.max(Number(side.accumulatedMs || 0), Number(side.elapsedMs || 0)));
  const hasLegacyTimerEvidence = Boolean(side.isRunning || side.runningSince || accumulated > 0);
  if (!side.timerStartedAt && hasLegacyTimerEvidence) {
    side.timerStartedAt = side.startedAt || new Date().toISOString();
  }
  side.timerStartedAt ||= "";
  side.accumulatedMs = accumulated;
  if (side.isRunning === undefined) side.isRunning = Boolean(side.runningSince);
  if (side.isRunning && !side.runningSince) side.runningSince = Date.now();
  if (!side.isRunning) side.runningSince = null;
  side.accumulatedMs = clampDuration(Number(side.accumulatedMs || 0));
  side.elapsedMs = side.accumulatedMs;
  return side;
}

function hasCourseTimerStarted(side) {
  return Boolean(
    side?.timerStartedAt ||
    side?.isRunning ||
    side?.runningSince ||
    Number(side?.accumulatedMs || 0) > 0
  );
}

function pauseCourseItem(key) {
  const progress = getCourseProgressForKey(key);
  const bucket = getCourseBucket(progress, key);
  const item = bucket[key] || {};
  if (!item.runningSince) return;
  bucket[key] = {
    ...item,
    elapsedMs: (item.elapsedMs || 0) + (Date.now() - item.runningSince),
    runningSince: null,
    updatedAt: new Date().toISOString()
  };
  saveState();
  rerenderCourseViews();
}

function startBreak(key, minutes = 5) {
  const progress = getCourseProgressForKey(key);
  const kind = getCourseKindFromKey(key);
  const side = progress?.[kind];
  if (!progress || !side) return false;
  const bucket = getCourseBucket(progress, key);
  const item = bucket[key] || {};
  if (item.breakStartedAt && !item.breakFinishedAt) return false;
  if (item.breakFinishedAt) return false;
  const startedAt = Date.now();
  const wasSessionRunning = Boolean(side.isRunning && side.runningSince);
  const wasRecordingActive = isActiveCourseRecording(kind);
  const recordingClipIds = activeRecording?.clipId ? [activeRecording.clipId] : [];
  const eventId = `${progress.packId}:${kind}:break:${startedAt.toString(36)}`;
  const plannedDurationMs = Math.max(1, Number(minutes) || 5) * 60000;
  const event = {
    eventId,
    type: "break",
    planetId: kind,
    packId: progress.packId || "",
    sessionId: side.sessionId || "",
    activityId: key,
    startedAt: new Date(startedAt).toISOString(),
    endedAt: "",
    plannedDurationMs,
    elapsedMs: 0,
    reason: "",
    autoEnded: false,
    resumeCourseOnEnd: wasSessionRunning,
    resumeRecordingOnEnd: wasRecordingActive,
    recordingClipIds
  };
  getSessionEvents(progress).push(event);
  pauseCourseSide(progress, kind, "break");
  bucket[key] = {
    ...item,
    breakEventId: eventId,
    breakStartedAt: startedAt,
    breakEndsAt: startedAt + plannedDurationMs,
    breakFinishedAt: null,
    breakActive: true,
    breakPlannedDurationMs: plannedDurationMs,
    breakResumeCourseOnEnd: wasSessionRunning,
    breakResumeRecordingOnEnd: wasRecordingActive,
    breakRecordingClipIds: recordingClipIds
  };
  saveState();
  rerenderCourseViews();
  return true;
}

async function endBreak(key, reason = "manual") {
  const progress = getCourseProgressForKey(key);
  const kind = getCourseKindFromKey(key);
  const bucket = getCourseBucket(progress, key);
  const item = bucket[key] || {};
  let event = getSessionEvents(progress).find((entry) => entry.eventId === item.breakEventId) || getActiveBreakEvent(progress, key);
  if (!event && item.breakStartedAt && !item.breakFinishedAt) {
    event = {
      eventId: item.breakEventId || `legacy-active-break:${progress.packId}:${key}:${item.breakStartedAt}`,
      type: "break",
      planetId: kind,
      packId: progress.packId || "",
      sessionId: progress?.[kind]?.sessionId || "",
      activityId: key,
      startedAt: new Date(Number(item.breakStartedAt)).toISOString(),
      endedAt: "",
      plannedDurationMs: Number(item.breakPlannedDurationMs || 0),
      elapsedMs: 0,
      reason: "",
      autoEnded: false,
      resumeCourseOnEnd: item.breakResumeCourseOnEnd === true,
      resumeRecordingOnEnd: item.breakResumeRecordingOnEnd === true,
      recordingClipIds: item.breakRecordingClipIds || []
    };
    getSessionEvents(progress).push(event);
  }
  if (!event || item.breakFinishedAt) return false;
  const now = Date.now();
  const elapsedMs = item.breakStartedAt ? Math.max(0, now - Number(item.breakStartedAt)) : 0;
  const endedAt = new Date(now).toISOString();
  event.endedAt = endedAt;
  event.elapsedMs = elapsedMs;
  event.reason = reason === "timer_complete" ? "manual" : reason;
  event.autoEnded = false;
  bucket[key] = {
    ...item,
    breakFinishedAt: new Date(now).toISOString(),
    breakActive: false,
    interruptionReason: ""
  };
  saveState();
  playSoftBreakSignal();
  rerenderCourseViews();
  if (event.resumeCourseOnEnd) {
    await startCourseSession(kind, { skipRecordingSync: true });
  }
  if (event.resumeRecordingOnEnd) {
    const resumed = resumeActiveRecording(kind);
    if (!resumed) await new Promise((resolve) => setTimeout(resolve, 0));
    const previousClip = event.recordingClipIds?.map((id) => state.recordingClips?.[id]).find(Boolean);
    if (!resumed && previousClip && !["recording", "paused"].includes(previousClip.status)) await startCourseRecording(kind, { append: true });
  }
  saveState();
  rerenderCourseViews();
  return true;
}

function completeCourseItem(key) {
  const progress = getCourseProgressForKey(key);
  if (isCourseItemLocked(key, progress)) return;
  const bucket = getCourseBucket(progress, key);
  const item = bucket[key] || {};
  const taskContext = key.startsWith("english:") ? getActiveLetterPlanetTaskActivity(key) : { pack: null, activity: null };
  const hasTaskResponse = Array.isArray(item.taskAnswer) ? item.taskAnswer.length > 0 : Boolean(item.taskAnswer || item.adaptiveAnswer);
  if (taskContext.activity?.options?.length && !hasTaskResponse) {
    bucket[key] = { ...item, completionMessage: "请先完成这一项，再确认。", updatedAt: new Date().toISOString() };
    saveState();
    rerenderCourseViews();
    return;
  }
  if (key.startsWith("chinese:") && !confirmChineseObjectiveSection(key, item, progress)) {
    saveState();
    renderChineseLesson();
    renderPlanetOverview();
    return;
  }
  const elapsedMs = (item.elapsedMs || 0) + (item.runningSince ? Date.now() - item.runningSince : 0);
  const finishedAt = new Date().toISOString();
  const taskIndependence = taskContext.activity
    ? (["prompted", "modeled"].includes(item.independence)
      ? item.independence
      : hasTaskResponse || item.recordingClipIds?.length ? "independent" : "not_attempted")
    : "independent";
  const taskCorrectness = taskContext.activity ? evaluateLetterPlanetTaskResponse(taskContext.activity, item.taskAnswer) : "";
  const nextItem = {
    ...item,
    elapsedMs,
    runningSince: null,
    finishedAt,
    correctness: taskCorrectness || item.correctness || "not_attempted",
    independence: taskContext.activity ? taskIndependence : item.independence || taskIndependence,
    result: item.result || taskIndependence
  };
  if (key.startsWith("english:")) appendEnglishStepAttempt(nextItem, key, progress, finishedAt);
  bucket[key] = nextItem;
  if (key.startsWith("chinese:")) {
    recordPassiveRecognitionFromCompletedReading(key);
    maybeCompleteChineseParentSection(key, progress);
    const pack = getLatestLearningPack();
    progress.chinese.finishedAt = areChineseSectionsComplete(pack, progress.chinese.sections) ? new Date().toISOString() : progress.chinese.finishedAt;
  }
  if (key.startsWith("english:")) progress.english.finishedAt = maybeAllDone(progress.english.steps) ? new Date().toISOString() : progress.english.finishedAt;
  saveState();
  rerenderCourseViews();
}

function maybeCompleteChineseParentSection(childKey, progress) {
  const pack = getLatestLearningPack();
  const section = getChineseLessonSections(pack).find((item) => {
    const parentKey = `chinese:${item.id}`;
    return parentKey === childKey || getChineseSectionChildKeys(item).includes(childKey);
  });
  if (!section) return false;
  const objectiveQuestions = getChineseObjectiveQuestions(section);
  // Objective questions in ordinary sections still require an explicit
  // parent confirmation. Reading comprehension is the one mixed section
  // whose choice question is confirmed as soon as every question is done.
  if (objectiveQuestions.length && section.type !== "comprehension" && section.id !== "comprehension") return false;
  const childKeys = getChineseSectionChildKeys(section);
  const parentKey = `chinese:${section.id}`;
  const parent = progress.chinese.sections[parentKey] || {};
  if (objectiveQuestions.length) {
    const hasSelection = ({ questionKey }) => {
      const result = (parent.choiceResults || []).find((entry) => entry.questionKey === questionKey);
      const draft = parent.pendingChoices?.[questionKey];
      return Boolean(draft?.selected || result?.selected);
    };
    if (!objectiveQuestions.every(hasSelection)) return false;
    const needsConfirmation = objectiveQuestions.some(({ questionKey }) => {
      const result = (parent.choiceResults || []).find((entry) => entry.questionKey === questionKey);
      const draft = parent.pendingChoices?.[questionKey];
      return !result || (draft?.selected && draft.selected !== result.selected);
    });
    if (needsConfirmation && !confirmChineseObjectiveSection(parentKey, parent, progress)) return false;
  }
  if (childKeys.length && !childKeys.every((key) => progress.chinese.sections[key]?.finishedAt)) return false;
  progress.chinese.sections[parentKey] = {
    ...parent,
    startedAt: parent.startedAt || progress.chinese.sections[childKeys[0]]?.startedAt || new Date().toISOString(),
    finishedAt: parent.finishedAt || new Date().toISOString(),
    result: parent.result || "independent",
    completedFromChildren: true
  };
  return true;
}

function countCompletedChineseSections(pack, map) {
  const keys = getChineseLessonSections(pack)
    .filter((section) => section.type !== "break" && section.id !== "break")
    .map((section) => `chinese:${section.id}`);
  return countCompletedCourseItems(map, keys);
}

function areChineseSectionsComplete(pack, map) {
  const sections = getChineseLessonSections(pack).filter((section) => section.type !== "break" && section.id !== "break");
  return sections.length > 0 && countCompletedChineseSections(pack, map) === sections.length;
}

function appendEnglishStepAttempt(item, key, progress, completedAt) {
  const pack = state.learningPacks?.[progress?.packId]?.data || getActiveEnglishPack();
  const lesson = getSelectedEnglishLibraryLesson();
  const taskActivity = isLetterPlanetTaskSystemPack(pack)
    ? getEnglishLessonSteps(pack).find((step) => `english:${step.id}` === key)
    : null;
  item.attemptHistory ||= [];
  item.attemptHistory.push({
    attemptId: `${key}:${Date.now().toString(36)}:${item.attemptHistory.length + 1}`,
    packId: pack?.packId || progress?.packId || "",
    libraryId: pack?.english?.libraryId || "",
    lessonId: pack?.english?.lesson?.lessonId || lesson?.lessonId || "",
    lessonIndex: lesson?.lessonIndex || pack?.english?.lessonIndex || null,
    stepId: key.replace(/^english:/, ""),
    mode: progress?.english?.selectedMode || "",
    result: item.result || "independent",
    correctness: item.correctness || "not_attempted",
    independence: item.independence || (item.hintLevelUsed ? "prompted" : "independent"),
    taskSystemSchema: taskActivity ? LETTER_PLANET_TASK_SYSTEM_SCHEMA : "",
    activityType: taskActivity?.activityType || "",
    taskAnswer: item.taskAnswer ?? null,
    evidenceTargetIds: [...(taskActivity?.evidenceTargetIds || [])],
    hintLevelUsed: Number(item.hintLevelUsed || 0),
    reminderSystemSchema: taskActivity?.reminderSystemV2?.schemaVersion || taskActivity?.reminderSystem?.schemaVersion || "",
    reminderHistory: structuredCloneSafe(item.reminderHistory || []),
    migrationDistance: item.migrationDistance || "",
    selectedAt: item.selectedAt || "",
    elapsedMs: item.elapsedMs || 0,
    completedAt
  });
  if (taskActivity?.reminderSystemV2?.schemaVersion === LETTER_PLANET_REMINDER_V2_SCHEMA) {
    const reminder = taskActivity.reminderSystemV2;
    const attemptNumber = item.attemptHistory.length;
    const layerId = reminder.layers?.result?.id || "result";
    const eventId = `${key}:${reminder.reminderId}:${layerId}:${attemptNumber}:completed`;
    const events = Array.isArray(item.reminderEvents) ? item.reminderEvents : [];
    if (!events.some((event) => event.eventId === eventId)) {
      item.reminderEvents = [...events, {
        schemaVersion: LETTER_PLANET_REMINDER_V2_EVENT_SCHEMA,
        eventId,
        reminderId: reminder.reminderId,
        layerId,
        event: "completed",
        attemptNumber,
        at: completedAt || new Date().toISOString()
      }].slice(-32);
    }
  }
  item.attempts = item.attemptHistory.length;
}

function confirmChineseObjectiveSection(sectionKey, item, progress) {
  const pack = getLatestLearningPack();
  const sectionId = sectionKey.replace(/^chinese:/, "");
  const section = getChineseLessonSections(pack).find((entry) => entry.id === sectionId);
  const objectiveQuestions = section ? getChineseObjectiveQuestions(section) : [];
  if (!objectiveQuestions.length) {
    item.confirmationMessage = "";
    return true;
  }
  item.pendingChoices ||= {};
  const now = new Date().toISOString();
  for (const { questionKey, index } of objectiveQuestions) {
    const existing = (item.choiceResults || []).find((entry) => entry.questionKey === questionKey);
    const draft = item.pendingChoices[questionKey];
    if (!draft?.selected && !existing?.selected) {
      item.confirmationMessage = `请先完成第${index + 1}题`;
      progress.chinese.sections[sectionKey] = item;
      return false;
    }
  }
  const nextResults = [];
  let correctCount = 0;
  for (const { question, questionKey } of objectiveQuestions) {
    const existing = (item.choiceResults || []).find((entry) => entry.questionKey === questionKey);
    const optionOrder = getChineseQuestionOptionOrder(question, questionKey, item);
    const draft = item.pendingChoices[questionKey];
    const selected = draft?.selected || existing?.selected || "";
    const selectedIndex = optionOrder.findIndex((option) => normalizeSentenceAnswer(option) === normalizeSentenceAnswer(selected));
    const correctIndex = optionOrder.findIndex((option) => normalizeSentenceAnswer(option) === normalizeSentenceAnswer(question.answer || ""));
    const correct = selectedIndex >= 0 && selectedIndex === correctIndex;
    if (correct) correctCount += 1;
    nextResults.push({
      questionKey,
      selected,
      answer: question.answer || "",
      correct,
      selectedLetter: selectedIndex >= 0 ? choiceLetter(selectedIndex) : "",
      correctLetter: correctIndex >= 0 ? choiceLetter(correctIndex) : "",
      optionOrder,
      selectedAt: draft?.selectedAt || existing?.selectedAt || now,
      confirmedAt: now
    });
    item.pendingChoices[questionKey] = {
      selected,
      selectedLetter: selectedIndex >= 0 ? choiceLetter(selectedIndex) : "",
      optionOrder,
      selectedAt: draft?.selectedAt || existing?.selectedAt || now
    };
    if (question.oralAssessment?.required) {
      item.oralAssessmentResults ||= {};
      const field = question.oralAssessment.resultField || "spokenCheckedFields";
      const existingOral = item.oralAssessmentResults[questionKey] || {};
      const spoken = Array.isArray(existingOral[field]) ? existingOral[field] : Array.isArray(existingOral.spokenCheckedFields) ? existingOral.spokenCheckedFields : [];
      item.oralAssessmentResults[questionKey] = {
        questionKey,
        requiredConcepts: question.oralAssessment.requiredConcepts || [],
        [field]: spoken,
        complete: (question.oralAssessment.requiredConcepts || []).every((concept) => spoken.includes(concept)),
        supportField: question.oralAssessment.supportField || "answerSupport",
        answerSupport: existingOral.answerSupport || "none",
        confirmedAt: now,
        updatedAt: now
      };
    }
  }
  item.choiceResults = nextResults;
  item.correctCount = correctCount;
  item.totalCount = objectiveQuestions.length;
  item.allCorrect = correctCount === objectiveQuestions.length;
  item.attempts = (item.attempts || 0) + 1;
  // Keep an explicit parent feedback selection (for example, "需要示范")
  // when automatic choice grading runs. Only derive a result when the parent
  // has not already supplied one.
  item.result = item.result || (item.allCorrect ? "independent" : "prompted");
  item.confirmationMessage = "";
  item.updatedAt = now;
  progress.chinese.sections[sectionKey] = item;
  return true;
}

function toggleChineseOralConcept(button) {
  const questionKey = button.dataset.chineseOralConcept || "";
  const concept = button.dataset.oralConcept || "";
  const context = getChineseQuestionContext(questionKey);
  if (!context || !concept) return;
  const progress = getCourseProgress();
  const bucket = getCourseBucket(progress, context.sectionKey);
  const item = bucket[context.sectionKey] || {};
  const config = context.question.oralAssessment || {};
  const field = config.resultField || "spokenCheckedFields";
  const existing = item.oralAssessmentResults?.[context.questionKey] || {};
  const current = new Set(Array.isArray(existing[field]) ? existing[field] : Array.isArray(existing.spokenCheckedFields) ? existing.spokenCheckedFields : []);
  if (current.has(concept)) current.delete(concept);
  else current.add(concept);
  const selected = [...current];
  bucket[context.sectionKey] = {
    ...item,
    oralAssessmentResults: {
      ...(item.oralAssessmentResults || {}),
      [context.questionKey]: {
        questionKey: context.questionKey,
        requiredConcepts: config.requiredConcepts || [],
        [field]: selected,
        complete: (config.requiredConcepts || []).every((item) => selected.includes(item)),
        supportField: config.supportField || "answerSupport",
        answerSupport: existing.answerSupport || "none",
        updatedAt: new Date().toISOString()
      }
    },
    updatedAt: new Date().toISOString()
  };
  saveState();
  renderChineseLesson();
}

function completeEnglishAppStage(key = "english:app_stage") {
  const pack = getActiveEnglishPack();
  const progress = getCourseProgress(pack?.packId);
  if (!progress) return;
  const now = new Date().toISOString();
  const listeningSteps = getEnglishLessonSteps(pack).filter((step) => step.number <= 4 || ["retrieval", "blind_listening", "meaning_and_text", "echo"].includes(step.id));
  progress.english.steps[key] = {
    ...(progress.english.steps[key] || {}),
    startedAt: progress.english.steps[key]?.startedAt || progress.english.startedAt || now,
    finishedAt: now,
    result: "independent"
  };
  appendEnglishStepAttempt(progress.english.steps[key], key, progress, now);
  listeningSteps.forEach((step) => {
    const stepKey = `english:${step.id}`;
    progress.english.steps[stepKey] = {
      ...(progress.english.steps[stepKey] || {}),
      startedAt: progress.english.steps[stepKey]?.startedAt || progress.english.startedAt || now,
      finishedAt: progress.english.steps[stepKey]?.finishedAt || now,
      result: progress.english.steps[stepKey]?.result || "independent",
      completedViaAppStage: true
    };
    appendEnglishStepAttempt(progress.english.steps[stepKey], stepKey, progress, now);
  });
  saveState();
  renderEnglishLesson();
  renderPlanetOverview();
}

function pauseCourseSide(progress, kind, reason = "manual", options = {}) {
  const side = progress?.[kind];
  if (!side) return false;
  normalizeCourseTimer(side);
  side.sessionStatus = "paused";
  side.pausedAt = new Date().toISOString();
  side.pauseReason = reason;
  if (side.isRunning && side.runningSince) {
    side.accumulatedMs = clampDuration((side.accumulatedMs || 0) + Math.max(0, Date.now() - Number(side.runningSince)));
    side.elapsedMs = side.accumulatedMs;
    side.isRunning = false;
    side.runningSince = null;
    side.lastHeartbeatAt = "";
  }
  const map = side.sections || side.steps || {};
  Object.values(map).forEach((item) => {
    if (item.runningSince) {
      item.elapsedMs = clampDuration((item.elapsedMs || 0) + Math.max(0, Date.now() - item.runningSince));
      item.runningSince = null;
      item.pauseReason = reason;
    }
  });
  if (!options.skipRecording && activeRecording?.course === kind) pauseActiveRecording(kind);
  return true;
}

function pauseOtherRunningCourses(progress, activeKind, reason = "switched_course", options = {}) {
  ["chinese", "english", "art"].forEach((course) => {
    if (course !== activeKind && progress?.[course]?.isRunning) pauseCourseSide(progress, course, reason, options);
  });
}

function pauseOtherRunningCoursesAcrossProgress(activeProgress, activeKind, reason = "switched_course", options = {}) {
  Object.values(state.courseProgress || {}).forEach((progress) => {
    ["chinese", "english", "art"].forEach((course) => {
      if (progress === activeProgress && course === activeKind) return;
      if (progress?.[course]?.isRunning || hasRunningCourseItems(progress?.[course])) pauseCourseSide(progress, course, reason, options);
    });
  });
}

function pauseAllRunningCourseTimers(reason = "page_hidden", options = {}) {
  let changed = false;
  Object.values(state.courseProgress || {}).forEach((progress) => {
    ["chinese", "english", "art"].forEach((course) => {
      if (progress?.[course]?.isRunning || hasRunningCourseItems(progress?.[course])) {
        changed = pauseCourseSide(progress, course, reason, options) || changed;
      }
    });
  });
  if (changed) {
    saveState();
    rerenderCourseViews();
    updateCourseTimerUi();
  }
  return changed;
}

function hasRunningCourseItems(side) {
  return Object.values(side?.sections || side?.steps || {}).some((item) => item.runningSince);
}

function pauseCourse(kind) {
  const progress = getActiveProgressForCourse(kind);
  if (!progress?.[kind]) return;
  pauseCourseSide(progress, kind, "manual");
  saveState();
  rerenderCourseViews();
  updateCourseTimerUi();
}

async function resetCourseSession(kind) {
  const pack = getActivePackForCourse(kind);
  const progress = pack ? getCourseProgress(pack.packId) : getCourseProgress();
  if (!pack || !progress?.[kind]) return false;
  const side = progress[kind];
  side.timerStartedAt = "";
  side.accumulatedMs = 0;
  side.elapsedMs = 0;
  side.isRunning = false;
  side.runningSince = null;
  side.lastHeartbeatAt = "";
  side.timerModelVersion = COURSE_TIMER_MODEL_VERSION;
  side.timerResetAt = new Date().toISOString();
  saveState();
  rerenderCourseViews();
  updateCourseTimerUi();
  return true;
}

function endCourse(kind, status = "stopped_early") {
  const progress = getActiveProgressForCourse(kind);
  const side = progress?.[kind];
  if (!side) return;
  normalizeCourseTimer(side);
  if (side.isRunning && side.runningSince) {
    side.accumulatedMs = (side.accumulatedMs || 0) + (Date.now() - Number(side.runningSince));
    side.elapsedMs = side.accumulatedMs;
    side.isRunning = false;
    side.runningSince = null;
  }
  side.sessionStatus = countPendingActivities(kind, getActivePackForCourse(kind), progress).pending.length ? status : "completed";
  side.finishedAt = new Date().toISOString();
  if (activeRecording?.course === kind) stopActiveRecording("complete");
  saveState();
  rerenderCourseViews();
  const panel = $("#reportPanel");
  if (panel) panel.textContent = `${courseLabel(kind)}已保存。需要反馈时，请到家长观察站生成当前反馈。`;
}

function setCourseItemResult(key, result, hintLevelValue = 0) {
  const progress = getCourseProgressForKey(key);
  if (isCourseItemLocked(key, progress)) return;
  const bucket = getCourseBucket(progress, key);
  const hintLevel = Number(hintLevelValue || 0);
  bucket[key] = {
    ...(bucket[key] || {}),
    result,
    hintLevelUsed: Math.max(bucket[key]?.hintLevelUsed || 0, Number.isFinite(hintLevel) ? hintLevel : 0),
    updatedAt: new Date().toISOString()
  };
  saveState();
  rerenderCourseViews();
}

function getCourseBucket(progress, key) {
  if (!progress) return {};
  if (key.startsWith("english:")) {
    progress.english.steps ||= {};
    return progress.english.steps;
  }
  if (key.startsWith("art:")) {
    progress.art.steps ||= {};
    return progress.art.steps;
  }
  progress.chinese.sections ||= {};
  return progress.chinese.sections;
}

function getCourseKindFromKey(key) {
  if (String(key).startsWith("english:")) return "english";
  if (String(key).startsWith("art:")) return "art";
  return "chinese";
}

function isCourseItemLocked(key, progress = getCourseProgress(), pack = getLatestLearningPack()) {
  if (!String(key).startsWith("art:")) return false;
  const stepId = String(key).replace(/^art:/, "");
  const step = getArtLessonSteps(pack).find((item) => item.id === stepId);
  if (!step) return false;
  return getArtStepLock(pack, step, progress).locked === true;
}

function setRecordingConsent(kind, value) {
  const progress = getActiveProgressForCourse(kind);
  if (!progress?.[kind]) return;
  progress[kind].recordingConsent = value === "yes";
  progress[kind].recordingUnavailable = false;
  progress[kind].recordingUnavailableReason = "";
  saveState();
  rerenderCourseViews();
}

async function handleCourseRecordingAction(button) {
  const action = button.dataset.courseRecordingAction;
  const kind = button.dataset.courseRecordingKind || "chinese";
  if (action === "toggle") {
    const recordingState = getCourseRecordingUiState(kind);
    if (["requesting", "saving"].includes(recordingState)) return null;
    if (["recording", "paused", "interrupted"].includes(recordingState)) return saveCourseRecording(kind);
    return startCourseRecording(kind);
  }
  if (action === "start") return startCourseRecording(kind);
  if (action === "pause") return pauseCourse(kind);
  if (action === "resume") {
    await startCourseSession(kind);
    if (getCourseRecordingUiState(kind) === "interrupted") return startCourseRecording(kind, { append: true });
    return null;
  }
  if (action === "save") return saveCourseRecording(kind);
  if (action === "play") return playCourseRecording(kind);
  if (action === "restart") return restartCourseRecording(kind);
  if (action === "delete") return deleteCourseRecording(kind);
  return null;
}

async function startCourseRecording(kind, options = {}) {
  const pack = getActivePackForCourse(kind);
  const progress = pack ? getCourseProgress(pack.packId) : null;
  const side = progress?.[kind];
  if (!pack || !side) return;
  const alreadyActive = activeRecording?.course === kind &&
    activeRecording?.activityKey === getCourseRecordingKey(kind) &&
    activeRecording?.packId === pack.packId &&
    activeRecording?.sessionId === side.sessionId;
  if (recordingStartPending.has(kind) || side.courseRecordingStatus === "requesting" || alreadyActive) return;
  if (activeRecording) await stopActiveRecording("replaced");
  recordingStartPending.add(kind);
  side.recordingConsent = true;
  side.recordingUnavailable = false;
  side.recordingUnavailableReason = "";
  side.courseRecordingStatus = "requesting";
  saveState();
  try {
    if (!side.isRunning) await startCourseSession(kind, { skipRecordingSync: true });
    await startOrRetakeRecording(getCourseRecordingKey(kind), kind, Boolean(options.replace), {
      category: "course_recording",
      skipConsent: true,
      immediate: true,
      pack,
      packId: pack.packId,
      sessionId: side.sessionId
    });
  } finally {
    recordingStartPending.delete(kind);
  }
}

function pauseActiveRecording(kind) {
  if (!activeRecording || activeRecording.course !== kind || activeRecording.paused) return;
  const session = activeRecording;
  try { session.recorder?.requestData?.(); } catch {}
  if (session.recorder && session.recorder.state === "recording" && typeof session.recorder.pause === "function") {
    session.recorder.pause();
    session.paused = true;
    updateRecordingClip(session.clipId, { status: "paused" });
    updateCourseRecordingStatus(kind, "paused", "", session);
    updateActivityRecordingStatus(session.activityKey, "录音已暂停", session);
  } else {
    stopActiveRecording("paused");
    updateCourseRecordingStatus(kind, "interrupted", "paused", session);
  }
  saveState();
}

function resumeActiveRecording(kind) {
  if (!activeRecording || activeRecording.course !== kind || !activeRecording.paused) return false;
  const session = activeRecording;
  if (session.recorder && session.recorder.state === "paused" && typeof session.recorder.resume === "function") {
    session.recorder.resume();
    session.paused = false;
    updateRecordingClip(session.clipId, { status: "recording" });
    updateCourseRecordingStatus(kind, "recording", "", session);
    updateActivityRecordingStatus(session.activityKey, "正在录音", session);
    saveState();
    rerenderCourseViews();
    return true;
  }
  return false;
}

async function saveCourseRecording(kind) {
  const pack = getActivePackForCourse(kind);
  const progress = pack ? getCourseProgress(pack.packId) : null;
  const context = activeRecording?.course === kind
    ? activeRecording
    : { packId: pack?.packId || "", sessionId: progress?.[kind]?.sessionId || "" };
  updateCourseRecordingStatus(kind, "saving", "", context);
  if (activeRecording?.course === kind) {
    try { activeRecording.recorder?.requestData?.(); } catch {}
    await stopActiveRecording("complete");
  } else {
    updateCourseRecordingStatus(kind, "saved", "", context);
  }
  rerenderCourseViews();
}

async function restartCourseRecording(kind) {
  if (!confirm("确认重新录制本节中文课吗？已有本节录音会被删除，学习进度和计时不会受影响。")) return;
  await deleteCourseRecording(kind, { skipConfirm: true });
  return startCourseRecording(kind, { replace: true });
}

async function deleteCourseRecording(kind, options = {}) {
  if (!options.skipConfirm && !confirm("确认删除当前日期中文课录音吗？学习进度和计时不会受影响。")) return;
  const pack = getActivePackForCourse(kind);
  const progress = pack ? getCourseProgress(pack.packId) : null;
  const sessionId = progress?.[kind]?.sessionId || "";
  if (activeRecording?.course === kind && activeRecording?.packId === pack?.packId && activeRecording?.sessionId === sessionId) {
    await stopActiveRecording("deleted");
  }
  const clips = getCourseRecordingClips(kind);
  for (const clip of clips) {
    try { await deleteRecordingChunks(clip.clipId); } catch {}
    delete state.recordingClips?.[clip.clipId];
  }
  if (progress?.[kind]) {
    progress[kind].courseRecordingStatus = "idle";
    progress[kind].recordingConsent = false;
  }
  saveState();
  rerenderCourseViews();
}

async function buildCourseRecordingBlob(kind) {
  const clips = getCourseRecordingClips(kind);
  const parts = [];
  let mimeType = "";
  for (const clip of clips) {
    const chunks = await getRecordingChunks(clip.clipId);
    chunks.forEach((item) => parts.push(item.blob));
    mimeType ||= clip.mimeType || "";
  }
  return parts.length ? new Blob(parts, { type: mimeType || "audio/webm" }) : null;
}

async function playCourseRecording(kind) {
  const blob = await buildCourseRecordingBlob(kind);
  if (!blob) {
    $("#recordingLibraryPanel") && ($("#recordingLibraryPanel").textContent = "这节课还没有可播放的录音。");
    return;
  }
  const url = URL.createObjectURL(blob);
  const audio = new Audio(url);
  audio.onended = () => URL.revokeObjectURL(url);
  await audio.play();
}

function updateCourseRecordingStatus(kind, status, reason = "", context = {}) {
  const packId = context.packId || getActivePackForCourse(kind)?.packId || "";
  const progress = packId ? getCourseProgress(packId) : null;
  if (!progress?.[kind]) return;
  if (context.sessionId && progress[kind].sessionId !== context.sessionId) return;
  progress[kind].courseRecordingStatus = status;
  if (reason) progress[kind].recordingInterruptionReason = reason;
  if (status === "saved") progress[kind].recordingSavedUiUntil = Date.now() + 1600;
  progress[kind].recordingUpdatedAt = new Date().toISOString();
  saveState();
}

function getSupportedRecordingMime() {
  if (typeof MediaRecorder === "undefined") return "";
  const candidates = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus", "audio/ogg"];
  return candidates.find((mime) => MediaRecorder.isTypeSupported?.(mime)) || "";
}

async function handleRecordingAction(button) {
  const action = button.dataset.recordingAction;
  const key = button.dataset.recordingKey;
  const course = button.dataset.recordingCourse || getCourseKindFromKey(key);
  if (action === "start" || action === "retake") {
    if (!(course === "english" && /^english:d\d{2}_\d{2}$/i.test(String(key || "")))) {
      return startOrRetakeRecording(key, course, action === "retake");
    }
    const progress = getActiveProgressForCourse(course);
    if (progress?.[course]) progress[course].recordingConsent = true;
    saveState();
    return startOrRetakeRecording(key, course, action === "retake", { skipConsent: true });
  }
  if (action === "stop") return stopActiveRecording("complete");
  return null;
}

async function startOrRetakeRecording(activityKey, course, retake = false, options = {}) {
  stopReadAloud();
  if (activeRecording) await stopActiveRecording("replaced");
  const pack = options.pack || getActivePackForCourse(course);
  const progress = pack ? getCourseProgress(options.packId || pack.packId) : null;
  const side = progress?.[course];
  const sessionId = options.sessionId || side?.sessionId || "";
  if (!pack || !side || (side.sessionId && sessionId !== side.sessionId)) return;
  if (!side.recordingConsent && !options.skipConsent) return;
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
    markRecordingUnavailable(course, "当前浏览器不支持网页录音", { packId: pack.packId, sessionId });
    return;
  }
  const mimeType = getSupportedRecordingMime();
  if (!mimeType) {
    markRecordingUnavailable(course, "当前浏览器没有可用音频格式", { packId: pack.packId, sessionId });
    return;
  }
  try {
    updateCourseRecordingStatus(course, "requesting", "", { packId: pack.packId, sessionId });
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const bucket = getCourseBucket(progress, activityKey);
    const clipFilter = { packId: pack.packId, sessionId };
    const existingClips = getRecordingClipsForActivity(activityKey, clipFilter);
    const existingTakes = existingClips.length;
    const takeNumber = existingTakes + 1;
    const clipId = `${pack.packId}-${activityKey.replace(/[^a-z0-9_-]+/gi, "-")}-${Date.now().toString(36)}`;
    const startedAt = new Date().toISOString();
    const clip = {
      clipId,
      sessionId,
      packId: pack.packId,
      planetId: course,
      courseId: getCourseId(pack, course),
      lessonId: getLessonId(pack, course),
      activityId: activityKey,
      takeNumber,
      startedAt,
      endedAt: "",
      duration: 0,
      mimeType,
      size: 0,
      status: "countdown",
      chunkCount: 0,
      includeInFeedback: true,
      category: options.category || findRecordingConfigForActivity(pack, activityKey)?.category || "oral_answer",
      segmentIndex: existingTakes,
      interruptionReason: "",
      retakeOf: retake ? existingClips.at(-1)?.clipId || "" : ""
    };
    state.recordingClips ||= {};
    state.recordingClips[clipId] = clip;
    bucket[activityKey] = { ...(bucket[activityKey] || {}), recordingStatusText: "3秒后开始记录", recordingUnavailable: false };
    saveState();
    rerenderCourseViews();
    activeRecording = {
      clipId,
      activityKey,
      course,
      packId: pack.packId,
      sessionId,
      stream,
      recorder: null,
      startedAtMs: 0,
      countdownTimer: null,
      maxTimer: null,
      maxSeconds: getRecordingMaxSeconds(activityKey, course, pack),
      requesting: true,
      paused: false
    };
    const begin = () => beginMediaRecorder(activeRecording, mimeType);
    if (options.immediate) begin();
    else activeRecording.countdownTimer = setTimeout(begin, 3000);
  } catch (error) {
    markRecordingUnavailable(
      course,
      error?.name === "NotAllowedError" ? "麦克风授权被拒绝" : "麦克风无法启动",
      { packId: pack.packId, sessionId }
    );
  }
}

function beginMediaRecorder(session, mimeType) {
  if (!activeRecording || activeRecording.clipId !== session.clipId) return;
  const recorder = new MediaRecorder(session.stream, { mimeType });
  session.recorder = recorder;
  session.requesting = false;
  session.startedAtMs = Date.now();
  updateRecordingClip(session.clipId, { status: "recording" });
  updateCourseRecordingStatus(session.course, "recording", "", session);
  updateActivityRecordingStatus(session.activityKey, "正在记录", session);
  session.stream?.getTracks?.().forEach((track) => {
    track.onended = () => {
      if (activeRecording?.clipId === session.clipId) stopActiveRecording("track_ended");
    };
  });
  recorder.ondataavailable = async (event) => {
    if (!event.data || event.data.size === 0) return;
    await saveRecordingChunk(session.clipId, event.data);
  };
  recorder.onerror = () => stopActiveRecording("recorder_error");
  recorder.onstop = () => finishRecordingSession(session);
  recorder.start(RECORDING_TIMESLICE_MS);
  session.maxTimer = setTimeout(() => stopActiveRecording("max_seconds"), session.maxSeconds * 1000);
  rerenderCourseViews();
}

async function stopActiveRecording(reason = "complete") {
  if (!activeRecording) return;
  const session = activeRecording;
  activeRecording = null;
  clearTimeout(session.countdownTimer);
  clearTimeout(session.maxTimer);
  try { session.recorder?.requestData?.(); } catch {}
  updateRecordingClip(session.clipId, { interruptionReason: reason === "complete" ? "" : reason });
  if (session.recorder && session.recorder.state !== "inactive") {
    try { session.recorder.stop(); } catch {}
  } else {
    finishRecordingSession(session, reason);
  }
}

function interruptActiveRecording(reason) {
  if (!activeRecording) return;
  stopActiveRecording(reason);
}

function finishRecordingSession(session) {
  const clip = state.recordingClips?.[session.clipId];
  const endedAt = new Date().toISOString();
  const duration = session.startedAtMs ? Math.round((Date.now() - session.startedAtMs) / 1000) : 0;
  const interrupted = Boolean(clip?.interruptionReason && !["complete", ""].includes(clip.interruptionReason));
  updateRecordingClip(session.clipId, {
    endedAt,
    duration,
    status: interrupted ? "interrupted" : "complete"
  });
  session.stream?.getTracks?.().forEach((track) => track.stop());
  updateActivityRecordingStatus(session.activityKey, interrupted ? "录音已中断，可继续录一段" : "录音已保存", session);
  updateCourseRecordingStatus(session.course, interrupted ? "interrupted" : "saved", clip?.interruptionReason || "", session);
  saveState();
  rerenderCourseViews();
}

function updateActivityRecordingStatus(activityKey, text, context = {}) {
  const course = context.course || getCourseKindFromKey(activityKey);
  const packId = context.packId || getActivePackForCourse(course)?.packId || "";
  const progress = packId ? getCourseProgress(packId) : null;
  if (!progress || (context.sessionId && progress[course]?.sessionId !== context.sessionId)) return;
  const bucket = getCourseBucket(progress, activityKey);
  const clipIds = getRecordingClipsForActivity(activityKey, {
    packId,
    sessionId: context.sessionId || progress[course]?.sessionId || ""
  }).map((clip) => clip.clipId);
  bucket[activityKey] = { ...(bucket[activityKey] || {}), recordingStatusText: text, recordingClipIds: clipIds, recordingUpdatedAt: new Date().toISOString() };
  saveState();
}

function markRecordingUnavailable(course, reason, context = {}) {
  const packId = context.packId || getActivePackForCourse(course)?.packId || "";
  const progress = packId ? getCourseProgress(packId) : null;
  if (!progress?.[course]) return;
  if (context.sessionId && progress[course].sessionId !== context.sessionId) return;
  progress[course].courseRecordingStatus = "idle";
  progress[course].recordingUnavailable = true;
  progress[course].recordingUnavailableReason = reason;
  saveState();
  rerenderCourseViews();
}

function updateRecordingClip(clipId, patch) {
  state.recordingClips ||= {};
  state.recordingClips[clipId] = { ...(state.recordingClips[clipId] || { clipId }), ...patch };
  saveState();
}

function findRecordingConfigForActivity(pack, activityKey) {
  const [course, ...rest] = String(activityKey).split(":");
  const id = rest[0];
  if (course === "chinese") {
    const section = getChineseLessonSections(pack).find((item) => item.id === id);
    if (section?.recording) return section.recording;
    const questionId = rest.join(":").replace(/^/, "");
    return section?.questions?.find((_, index) => `${section.id}_${index}` === questionId)?.recording || null;
  }
  if (course === "english") return getEnglishLessonSteps(pack).find((item) => item.id === id)?.recording || null;
  if (course === "art") return [pack.art?.warmup, ...(pack.art?.steps || [])].find((item) => item?.id === id)?.recording || null;
  return null;
}

function getRecordingMaxSeconds(activityKey, course = getCourseKindFromKey(activityKey), pack = getActivePackForCourse(course)) {
  if (activityKey === getCourseRecordingKey(course)) return COURSE_RECORDING_MAX_SECONDS;
  const config = findRecordingConfigForActivity(pack, activityKey);
  return Math.min(RECORDING_MAX_SECONDS, Math.max(1, Number(config?.maxSeconds || 120)));
}

function openRecordingDb() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("indexedDB unavailable"));
      return;
    }
    const request = indexedDB.open(RECORDING_DB_NAME, RECORDING_DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("chunks")) db.createObjectStore("chunks", { keyPath: "chunkId" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function saveRecordingChunk(clipId, blob) {
  const db = await openRecordingDb();
  const clip = state.recordingClips?.[clipId] || {};
  const chunkIndex = Number(clip.chunkCount || 0);
  const chunkId = `${clipId}-${chunkIndex}`;
  await new Promise((resolve, reject) => {
    const tx = db.transaction("chunks", "readwrite");
    tx.objectStore("chunks").put({ chunkId, clipId, chunkIndex, blob, size: blob.size, createdAt: new Date().toISOString() });
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
  db.close();
  updateRecordingClip(clipId, { chunkCount: chunkIndex + 1, size: Number(clip.size || 0) + blob.size });
}

async function getRecordingChunks(clipId) {
  const db = await openRecordingDb();
  const chunks = await new Promise((resolve, reject) => {
    const tx = db.transaction("chunks", "readonly");
    const request = tx.objectStore("chunks").getAll();
    request.onsuccess = () => resolve(request.result.filter((item) => item.clipId === clipId).sort((a, b) => a.chunkIndex - b.chunkIndex));
    request.onerror = () => reject(request.error);
  });
  db.close();
  return chunks;
}

async function playRecordingClip(clipId) {
  try {
    const clip = state.recordingClips?.[clipId];
    const chunks = await getRecordingChunks(clipId);
    if (!clip || !chunks.length) {
      $("#recordingLibraryPanel").textContent = "这段录音没有可播放的数据。";
      return;
    }
    const blob = new Blob(chunks.map((item) => item.blob), { type: clip.mimeType || "audio/webm" });
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    audio.onended = () => URL.revokeObjectURL(url);
    await audio.play();
  } catch {
    $("#recordingLibraryPanel").textContent = "没有播放成功，请再点一次。";
  }
}

async function deleteRecordingClip(clipId) {
  if (!confirm("确认删除这段本机录音吗？")) return;
  try {
    await deleteRecordingChunks(clipId);
  } catch {
    // Metadata deletion still proceeds so broken records can be cleared.
  }
  delete state.recordingClips?.[clipId];
  saveState();
  renderRecordingLibrary();
  rerenderCourseViews();
}

async function deleteRecordingChunks(clipId) {
  const db = await openRecordingDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction("chunks", "readwrite");
    const store = tx.objectStore("chunks");
    const request = store.getAll();
    request.onsuccess = () => {
      request.result.filter((item) => item.clipId === clipId).forEach((item) => store.delete(item.chunkId));
    };
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

function renderRecordingLibrary() {
  const panel = $("#recordingLibraryPanel");
  if (!panel) return;
  const clips = Object.values(state.recordingClips || {}).sort((a, b) => String(b.startedAt).localeCompare(String(a.startedAt)));
  if (!clips.length) {
    panel.textContent = "暂无录音。";
    return;
  }
  panel.innerHTML = `
    <div class="recording-library">
      ${clips.map((clip) => `
        <div class="recording-library-item">
          <strong>${escapeHtml(courseLabel(clip.planetId))} · ${escapeHtml(clip.activityId)}</strong>
          <p>${escapeHtml(clip.status)} · ${Math.round(clip.duration || 0)}秒 · ${escapeHtml(clip.mimeType || "")} · ${clip.chunkCount || 0} chunks</p>
          <div class="actions compact">
            <button class="button secondary compact-button" data-recording-play="${escapeHtml(clip.clipId)}" type="button">试听</button>
            <button class="button ghost compact-button" data-recording-delete="${escapeHtml(clip.clipId)}" type="button">删除</button>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

function maybeAllDone(map) {
  const entries = Object.values(map || {});
  return entries.length > 0 && entries.every((item) => item.finishedAt);
}

function toggleCourseAnswer(button) {
  const key = button.dataset.courseToggleAnswer;
  const answer = document.querySelector(`[data-course-answer="${CSS.escape(key)}"]`);
  if (answer) answer.hidden = !answer.hidden;
  const progress = getCourseProgress();
  const bucketKey = key.includes(":") ? key : `chinese:${key}`;
  const bucket = getCourseBucket(progress, bucketKey);
  bucket[bucketKey] = {
    ...(bucket[bucketKey] || {}),
    hintLevelUsed: Math.max(bucket[bucketKey]?.hintLevelUsed || 0, 2),
    viewedAnswer: !answer?.hidden,
    updatedAt: new Date().toISOString()
  };
  saveState();
}

function selectCourseChoice(button) {
  const questionKey = button.dataset.courseChoice;
  const value = button.dataset.choiceValue || "";
  const context = getChineseQuestionContext(questionKey);
  if (!context || !value) return;
  const progress = getCourseProgress();
  const bucket = getCourseBucket(progress, context.sectionKey);
  const existing = bucket[context.sectionKey] || {};
  const optionOrder = getChineseQuestionOptionOrder(context.question, context.questionKey, existing);
  const selectedIndex = optionOrder.findIndex((option) => normalizeSentenceAnswer(option) === normalizeSentenceAnswer(value));
  bucket[context.sectionKey] = {
    ...existing,
    pendingChoices: {
      ...(existing.pendingChoices || {}),
      [context.questionKey]: {
        questionKey: context.questionKey,
        selected: value,
        selectedLetter: selectedIndex >= 0 ? choiceLetter(selectedIndex) : "",
        optionOrder,
        selectedAt: new Date().toISOString()
      }
    },
    confirmationMessage: "",
    updatedAt: new Date().toISOString()
  };
  // Reading comprehension mixes spoken child questions with one or more
  // choices. Once the choice set is complete, grade it automatically; the
  // spoken child confirmations then finish the parent section.
  if (context.section.type === "comprehension" || context.section.id === "comprehension") {
    maybeCompleteChineseParentSection(context.sectionKey, progress);
  }
  saveState();
  renderChineseLesson();
}

function playArtNarration(button) {
  const key = button.dataset.artAudio;
  const assetId = button.dataset.audioAsset || "";
  const text = button.dataset.ttsText || "";
  const progress = getCourseProgress();
  const item = progress.art.steps[key] || {};
  const usedFallback = !assetId;
  progress.art.steps[key] = {
    ...item,
    audioPlays: (item.audioPlays || 0) + 1,
    audioFallbackUsed: Boolean(item.audioFallbackUsed || usedFallback),
    updatedAt: new Date().toISOString()
  };
  saveState();
  if (assetId) {
    $("#reportPanel").textContent = `音频资产 ${assetId} 已记录。本阶段资源包播放器接口已预留。`;
    return;
  }
  if (text) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "zh-CN";
    utterance.rate = button.dataset.slow ? 0.85 : 1;
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
  }
}

function revealArtHint(button) {
  const key = button.dataset.artHint;
  const progress = getCourseProgress();
  if (isCourseItemLocked(key, progress)) return;
  const item = progress.art.steps[key] || {};
  const nextLevel = Math.min((item.hintLevelUsed || 0) + 1, 3);
  progress.art.steps[key] = { ...item, hintLevelUsed: nextLevel, result: item.result || "prompted", updatedAt: new Date().toISOString() };
  saveState();
  document.querySelectorAll(`[data-art-hint-text="${CSS.escape(key)}"]`).forEach((node) => {
    node.hidden = Number(node.dataset.hintIndex || 0) > nextLevel;
  });
}

function setEnglishCourseMode(mode) {
  const pack = getActiveEnglishPack();
  if (!pack || !getAllowedEnglishModes(pack).includes(mode)) return;
  const progress = getCourseProgress(pack.packId);
  progress.english.selectedMode = mode;
  saveState();
  renderTodayDashboard();
  renderEnglishLesson();
}

function getSelectedEnglishMode(pack) {
  const progress = getCourseProgress(pack.packId);
  const allowed = getAllowedEnglishModes(pack);
  const selected = progress?.english?.selectedMode || pack.english?.lesson?.defaultMode || pack.sharedPlan?.defaultEnglishMode || pack.loadMode || "light";
  return allowed.includes(selected) ? selected : allowed[0] || "light";
}

function getSuggestedEnglishMode(pack, progress = getCourseProgress(pack.packId)) {
  const allowed = getAllowedEnglishModes(pack);
  const rules = pack.sharedPlan?.fallbackRules || {};
  const chineseElapsedMinutes = Math.round(getTotalElapsed(progress.chinese.sections) / 60000);
  const childEase = Number(progress.chinese.childEase);
  const parentEase = Number(progress.chinese.parentEase);
  const minEase = Math.min(Number.isFinite(childEase) ? childEase : 10, Number.isFinite(parentEase) ? parentEase : 10);
  if (minEase < (rules.recoveryEaseBelow ?? 6) && allowed.includes("recovery")) return "recovery";
  if ((chineseElapsedMinutes > (rules.chineseOverMinutes ?? 45) || minEase < (rules.easeBelow ?? 7)) && allowed.includes("light")) return "light";
  const defaultMode = pack.english?.lesson?.defaultMode || pack.sharedPlan?.defaultEnglishMode || "light";
  return allowed.includes(defaultMode) ? defaultMode : allowed[0] || "light";
}

function getAllowedEnglishModes(pack) {
  return pack.english?.lesson?.allowedModes?.length ? pack.english.lesson.allowedModes : ["recovery", "light", "standard"];
}

function getPlannedChineseMinutes(pack) {
  return pack.sharedPlan?.plannedChineseMinutes || pack.practice?.chineseMinutes || 35;
}

function getPlannedEnglishMinutes(pack, mode = getSelectedEnglishMode(pack)) {
  const steps = getEnglishLessonSteps(pack);
  const bySteps = steps.reduce((sum, step) => sum + getStepMinutes(step, mode), 0);
  if (bySteps) return bySteps;
  return pack.sharedPlan?.plannedEnglishMinutes || pack.practice?.englishMinutes || (mode === "standard" ? 28 : mode === "recovery" ? 12 : 20);
}

function getStepMinutes(step, mode) {
  return Number(step.minutesByMode?.[mode] ?? step.minutesByMode?.light ?? step.plannedMinutes ?? 0) || 0;
}

function englishModeLabel(mode) {
  return { recovery: "恢复", light: "轻量", standard: "标准" }[mode] || mode;
}

function toolLabel(tool) {
  if (tool === "daily_english_listening") return "每日英语听力 App";
  if (tool === "website_and_daily_english_listening") return "网站 + 每日英语听力";
  if (tool === "website_and_parent") return "网站 + 家长";
  if (tool === "website") return "网站";
  return tool || "网站";
}

function renderAppPath(pack) {
  const locator = pack.english?.lesson?.appLocator || {};
  return [locator.appName || "每日英语听力", locator.folder, locator.article, locator.targetSentence || pack.english?.anchorSentence].filter(Boolean).join(" · ");
}

function countCompletedCourseItems(map, expectedKeys = null) {
  if (Array.isArray(expectedKeys)) return expectedKeys.filter((key) => map?.[key]?.finishedAt).length;
  return Object.values(map || {}).filter((item) => item.finishedAt).length;
}

function getTotalElapsed(map) {
  return Object.values(map || {}).reduce((sum, item) => sum + (item.elapsedMs || 0) + (item.runningSince ? Date.now() - item.runningSince : 0), 0);
}

function formatElapsed(ms) {
  const seconds = Math.max(0, Math.floor((ms || 0) / 1000));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rest = seconds % 60;
  if (hours > 0) return `${hours}:${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
  return `${minutes}:${String(rest).padStart(2, "0")}`;
}

function formatElapsedForAria(ms) {
  const seconds = Math.max(0, Math.floor((ms || 0) / 1000));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rest = seconds % 60;
  return [
    hours ? `${hours}小时` : "",
    minutes ? `${minutes}分钟` : "",
    `${rest}秒`
  ].filter(Boolean).join("");
}

function getCourseTimerState(kind) {
  const pack = getActivePackForCourse(kind);
  const progress = pack ? getCourseProgress(pack.packId) : getCourseProgress();
  const side = progress?.[kind];
  normalizeCourseTimer(side);
  const elapsed = getCourseElapsed(side);
  const started = hasCourseTimerStarted(side);
  return {
    kind,
    started,
    running: Boolean(side?.isRunning),
    elapsed,
    elapsedText: started ? formatElapsed(elapsed) : "计时"
  };
}

function startCourseTimerTicker() {
  if (courseTimerInterval) return;
  courseTimerInterval = setInterval(updateCourseTimerUi, 1000);
  window.addEventListener?.("scroll", updateCourseTimerUi, { passive: true });
  window.addEventListener?.("resize", updateCourseTimerUi);
  updateCourseTimerUi();
}

function persistCourseTimerHeartbeat(force = false) {
  const now = Date.now();
  if (!force && now - lastCourseTimerHeartbeatWriteAt < COURSE_TIMER_HEARTBEAT_MS) return false;
  let changed = false;
  Object.values(state.courseProgress || {}).forEach((progress) => {
    ["chinese", "english", "art"].forEach((course) => {
      const side = progress?.[course];
      if (!side?.isRunning) return;
      side.timerModelVersion = COURSE_TIMER_MODEL_VERSION;
      side.lastHeartbeatAt = now;
      changed = true;
    });
  });
  if (changed) {
    lastCourseTimerHeartbeatWriteAt = now;
    saveState();
  }
  return changed;
}

function getActiveCourseKind() {
  const active = getActiveView();
  if (active === "today-chinese") return "chinese";
  if (active === "today-english") return "english";
  if (active === "today-art") return "art";
  return "";
}

function ensureCourseFloatingTimer() {
  let bar = $("#courseFloatingTimer");
  if (bar) return bar;
  if (!document.createElement || !document.body?.appendChild) {
    return { hidden: true, dataset: {}, querySelector: () => null };
  }
  bar = document.createElement("div");
  bar.id = "courseFloatingTimer";
  bar.className = "course-floating-timer course-toolbar";
  bar.setAttribute?.("role", "toolbar");
  bar.hidden = true;
  document.body.appendChild(bar);
  return bar;
}

function syncCourseToolbar(root, kind) {
  const progress = getActiveProgressForCourse(kind)?.[kind];
  if (!root || !progress) return;
  const model = getCourseToolbarModel(kind, progress);
  const signature = [
    model.started ? "started" : "idle",
    model.running ? "running" : "paused",
    model.recordingState,
    model.savedFlash ? "saved-flash" : "",
    model.showMicError ? "mic-error" : ""
  ].join(":");
  if (root.dataset.courseToolbarSignature !== signature) {
    root.innerHTML = renderCourseToolbarControls(kind, progress, { floating: root.id === "courseFloatingTimer" });
    root.dataset.courseToolbarSignature = signature;
  }
  root.dataset.courseToolbar = kind;
  root.setAttribute?.("aria-label", `${courseLabel(kind)}课程工具`);
  const time = root.querySelector?.(`[data-course-timer-display="${kind}"]`);
  if (time) {
    time.textContent = model.elapsedText;
    time.setAttribute?.("aria-label", model.started ? `已计时 ${formatElapsedForAria(model.elapsed)}` : "计时");
  }
  const live = root.querySelector?.(`[data-course-toolbar-live="${kind}"]`);
  if (live) {
    live.textContent = model.running
      ? `计时 ${model.elapsedText}`
      : model.started
        ? `已暂停 ${model.elapsedText}`
        : "计时未开始";
  }
}

function updateCourseTimerUi() {
  persistCourseTimerHeartbeat(false);
  const activeKind = getActiveCourseKind();
  ["chinese", "english", "art"].forEach((kind) => {
    $$(`[data-course-toolbar="${kind}"]`).forEach((toolbar) => syncCourseToolbar(toolbar, kind));
  });
  const bar = ensureCourseFloatingTimer();
  if (!activeKind) {
    bar.hidden = true;
    if (courseTimerObserver) courseTimerObserver.disconnect();
    courseTimerObserver = null;
    courseTimerObservedKind = "";
    return;
  }
  bar.dataset.courseKind = activeKind;
  if (bar.dataset.courseToolbar !== activeKind) {
    bar.dataset.courseToolbarSignature = "";
    bar.dataset.courseToolbar = activeKind;
  }
  syncCourseToolbar(bar, activeKind);
  setupCourseTimerObserver(activeKind);
  updateFloatingTimerVisibility(activeKind);
}

function setupCourseTimerObserver(kind) {
  const root = document.querySelector(`[data-course-timer-root="${kind}"]`);
  const bar = ensureCourseFloatingTimer();
  if (!root || !("IntersectionObserver" in window)) {
    bar.hidden = !kind;
    return;
  }
  if (courseTimerObservedKind === kind && courseTimerObserver) return;
  if (courseTimerObserver) courseTimerObserver.disconnect();
  courseTimerObservedKind = kind;
  courseTimerObserver = new IntersectionObserver((entries) => {
    if (entries[0]) updateFloatingTimerVisibility(kind);
  }, { threshold: 0 });
  courseTimerObserver.observe(root);
}

function updateFloatingTimerVisibility(kind) {
  const bar = ensureCourseFloatingTimer();
  const root = document.querySelector?.(`[data-course-timer-root="${kind}"]`);
  const active = getActiveCourseKind() === kind;
  bar.hidden = !active || !shouldShowCourseFloatingTimer(root);
}

function shouldShowCourseFloatingTimer(root, viewportHeight = window.innerHeight || 0) {
  if (!root?.getBoundingClientRect) return false;
  const rect = root.getBoundingClientRect();
  return rect.bottom <= 0 || rect.top >= viewportHeight;
}

function updateCourseFeedbackField(target) {
  const kind = target.dataset.courseEase || target.dataset.courseHardest || target.dataset.courseAudio || target.dataset.courseNote;
  const pack = getActivePackForCourse(kind);
  if (!pack) return;
  const progress = getCourseProgress(pack.packId);
  const bucket = kind === "english" ? progress.english : kind === "art" ? progress.art : progress.chinese;
  if (target.dataset.courseEase) bucket[target.dataset.easeKind] = target.value === "" ? null : clampNumber(target.value, 0, 10, null);
  if (target.dataset.courseHardest) {
    const value = target.dataset.hardestId || target.value;
    const current = new Set(bucket.hardestSections || (bucket.hardest ? [bucket.hardest] : []));
    if (value === "none") {
      bucket.hardestSections = target.checked ? ["none"] : [];
    } else {
      current.delete("none");
      if (target.checked) current.add(value);
      else current.delete(value);
      bucket.hardestSections = [...current];
    }
    bucket.hardest = bucket.hardestSections[0] || "";
  }
  if (target.dataset.courseAudio) bucket.audioFeedbackExpected = target.checked;
  if (target.dataset.courseNote) bucket.note = safePlainText(target.value, 800);
  saveState();
  renderTodayDashboard();
}

function getCourseBlockPool(step, pack) {
  const required = step.childVisible?.blocks?.length ? step.childVisible.blocks : step.blocks?.length ? step.blocks : pack.english?.pattern?.blocks || splitSentenceToBlocks(step.targetSentences?.[0] || pack.english?.anchorSentence || "");
  return stableShuffle(required, `${pack.packId}:${step.id}:blocks`);
}

function selectCourseBlock(button) {
  const key = button.dataset.courseBlock;
  const index = Number(button.dataset.blockIndex);
  const progress = getCourseProgressForKey(key);
  progress.english.blockAnswers ||= {};
  const selected = progress.english.blockAnswers[key] || [];
  progress.english.blockAnswers[key] = selected.includes(index) ? selected.filter((item) => item !== index) : [...selected, index];
  saveState();
  renderEnglishLesson();
}

function resetCourseBlocks(key) {
  const progress = getCourseProgressForKey(key);
  progress.english.blockAnswers ||= {};
  progress.english.blockAnswers[key] = [];
  progress.english.steps[key] = { ...(progress.english.steps[key] || {}), blockFeedback: "" };
  saveState();
  renderEnglishLesson();
}

function submitCourseBlocks(key) {
  const pack = getActiveEnglishPack();
  const step = getEnglishLessonSteps(pack).find((item) => `english:${item.id}` === key);
  if (!step) return;
  const progress = getCourseProgress(pack.packId);
  const pool = getCourseBlockPool(step, pack);
  const selected = progress.english.blockAnswers?.[key] || [];
  const answer = selected.map((index) => pool[index]).join(" ").replace(/\s+([,.!?])/g, "$1");
  const accepted = (step.acceptedAnswers?.length ? step.acceptedAnswers : step.targetSentences || [pack.english?.anchorSentence]).filter(Boolean);
  const correct = accepted.some((item) => normalizeSentenceAnswer(item) === normalizeSentenceAnswer(answer));
  progress.english.steps[key] = {
    ...(progress.english.steps[key] || {}),
    result: correct ? "independent" : "prompted",
    blockAnswer: answer,
    blockFeedback: correct ? "拼对了，可以继续下一步。" : "再想想哪些积木不需要，或顺序哪里不对。",
    blockSubmissions: (progress.english.steps[key]?.blockSubmissions || 0) + 1,
    updatedAt: new Date().toISOString()
  };
  saveState();
  renderEnglishLesson();
}

function normalizeSentenceAnswer(value) {
  return String(value || "").toLowerCase().replace(/[“”"'.!?。，！？]/g, "").replace(/\s+/g, " ").trim();
}

function rerenderCourseViews() {
  renderTodayDashboard();
  renderPlanetOverview();
  renderPlanetPages();
  if ($("#today-chinese")?.classList.contains("active")) renderChineseLesson();
  if ($("#today-english")?.classList.contains("active")) renderEnglishLesson();
  if ($("#today-art")?.classList.contains("active")) renderArtLesson();
  scheduleBreakCountdown();
  updateCourseTimerUi();
}

function scheduleBreakCountdown() {
  if (breakCountdownTimer) {
    clearInterval(breakCountdownTimer);
    breakCountdownTimer = null;
  }
  const progress = getCourseProgress();
  const maps = [progress?.chinese?.sections, progress?.english?.steps, progress?.art?.steps].filter(Boolean);
  const hasActiveBreak = maps.some((map) => Object.values(map).some((item) => item.breakStartedAt && !item.breakFinishedAt));
  if (!hasActiveBreak) return;
  breakCountdownTimer = setInterval(() => {
    // Countdown reaching zero is a visual cue only. The learner must click
    // “结束休息”; never auto-complete or resume a break from this ticker.
    if ($("#today-chinese")?.classList.contains("active")) renderChineseLesson();
    if ($("#today-english")?.classList.contains("active")) renderEnglishLesson();
    if ($("#today-art")?.classList.contains("active")) renderArtLesson();
  }, 1000);
}

function playSoftBreakSignal() {
  try {
    const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextCtor) return;
    const context = new AudioContextCtor();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.value = 660;
    gain.gain.value = 0.04;
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.16);
    setTimeout(() => context.close?.(), 300);
  } catch {
    // Browser may block non-user initiated audio; the visual countdown remains authoritative.
  }
}

function buildFeedbackWorkflowEnvelope(payload, course = payload?.course || "snapshot") {
  const traceId = safePlainText(payload?.feedbackId || payload?.snapshotId || `${payload?.packId || "feedback"}-${course}`, 180);
  return {
    schemaVersion: "helen-feedback-workflow/1",
    traceId,
    course,
    status: "pending_human_review",
    participants: ["Nick", "Allen", "George"],
    entry: {
      receivedBy: "George",
      source: "parent_direct_feedback_package",
      packageSchema: "helen-learning-feedback/1",
      automaticCourseWrite: false
    },
    handoff: [
      { from: "Parent", to: "George", artifact: "feedback_package", status: "submitted" },
      { from: "George", to: "Nick", artifact: "feedback_package", status: "queued" },
      { from: "Nick", to: "Allen", artifact: "analysis_and_next_day_draft", status: "pending" },
      { from: "Allen", to: "George", artifact: "reviewed_analysis_and_pack", status: "pending" },
      { from: "George", to: "Parent", artifact: "three_final_deliverables", status: "pending" }
    ],
    route: [
      { actor: "Nick", role: "draft_and_package", status: "submitted" },
      { actor: "Allen", role: "content_review", status: "pending" },
      { actor: "George", role: "device_and_release_review", status: "pending" }
    ],
    deliverables: {
      parentReport: { id: "parent_report", labelZh: "家长报告", format: "markdown", required: true, status: "pending" },
      childReport: { id: "child_report", labelZh: "孩子报告", format: "markdown", required: true, status: "pending" },
      nextDayCoursePack: { id: "next_day_course_pack", labelZh: "次日可复制课包", format: "helen-learning-pack/2", required: true, status: "pending" }
    },
    deliverableIds: ["parent_report", "child_report", "next_day_course_pack"],
    completionRule: "三项 deliverables 均由 George 标记 approved 后，才算本次反馈闭环；未完成不得自动写入或替换课程。",
    approval: {
      automatic: false,
      autoApprove: false,
      requiresHumanApproval: true,
      approvedBy: ""
    }
  };
}

function buildFeedbackPackage(course = "snapshot") {
  const pack = getLatestLearningPack();
  if (!pack) return null;
  const progress = getCourseProgress(pack.packId);
  if (course === "english") {
    const englishPack = getActiveEnglishPack() || pack;
    return buildSingleCourseFeedback(englishPack, getCourseProgress(englishPack.packId), course);
  }
  if (course === "art") {
    const artPack = getActiveColorCoursePack() || pack;
    return buildSingleCourseFeedback(artPack, getCourseProgress(artPack.packId), course);
  }
  if (course === "chinese") return buildSingleCourseFeedback(pack, progress, course);
  return buildCurrentFeedbackSnapshot(pack, progress);
}

function buildCurrentFeedbackSnapshot(pack, progress) {
  const sequence = Number(state.feedbackSnapshotSequence || 0) + 1;
  const generatedAt = new Date().toISOString();
  const englishPack = getActiveEnglishPack() || pack;
  const englishProgressState = getCourseProgress(englishPack.packId);
  const artPack = getActiveColorCoursePack() || pack;
  const artProgressState = getCourseProgress(artPack.packId);
  const planets = {
    chinese: buildPlanetSnapshot(pack, progress, "chinese"),
    english: buildPlanetSnapshot(englishPack, englishProgressState, "english"),
    art: buildPlanetSnapshot(artPack, artProgressState, "art")
  };
  const plannedPlanetCount = Object.values(planets).filter((planet) => planet.status !== "not_scheduled").length;
  const startedPlanetCount = Object.values(planets).filter((planet) => !["not_scheduled", "not_started"].includes(planet.status)).length;
  const completedPlanetCount = Object.values(planets).filter((planet) => planet.status === "completed").length;
  const payload = {
    schemaVersion: "helen-learning-feedback/1",
    schema: "helen-learning-feedback/1",
    reportMode: "current_snapshot",
    snapshotId: `${pack.packId}-snapshot-${Date.now().toString(36)}`,
    sequence,
    generatedAt,
    localDate: new Date().toISOString().slice(0, 10),
    learnerId: progress.learnerId || "helen",
    packId: pack.packId,
    date: pack.date,
    activeDate: pack.date,
    activeLearningContext: {
      importedPackIds: Object.keys(state.learningPacks || {}),
      activePackIdsByPlanet: {
        chinese: planets.chinese.status === "not_scheduled" ? [] : [pack.packId],
        english: planets.english.status === "not_scheduled" ? [] : [englishPack.packId],
        art: planets.art.status === "not_scheduled" ? [] : [artPack.packId]
      }
    },
    overall: {
      plannedPlanetCount,
      startedPlanetCount,
      completedPlanetCount,
      totalActiveMinutes: roundMinutes(Object.values(planets).reduce((sum, planet) => sum + (planet.elapsedSeconds || 0), 0) * 1000),
      breakMinutes: roundMinutes(Object.values(planets).reduce((sum, planet) => sum + Number(planet.breakMinutes || 0), 0) * 60000)
    },
    planets,
    attachmentsExpected: collectSnapshotAttachments(planets)
  };
  payload.workflowEnvelope = buildFeedbackWorkflowEnvelope(payload, "snapshot");
  const human = formatSnapshotHuman(payload, pack);
  return { human, payload };
}

function buildPlanetSnapshot(pack, progress, course) {
  const scheduled = isPlanetScheduled(pack, course);
  const single = buildSingleCourseFeedback(pack, progress, course, { scheduled }).payload;
  return {
    status: scheduled ? single.sessionStatus : "not_scheduled",
    courseId: scheduled ? single.courseId : "",
    lessonId: scheduled ? single.lessonId : "",
    sessionId: scheduled ? single.resumeToken : "",
    packId: scheduled ? pack.packId : "",
    completionRatio: scheduled ? single.completionRatio : 0,
    completedActivityIds: scheduled ? single.completedActivityIds : [],
    lastCompletedActivityId: scheduled ? single.lastCompletedActivityId : "",
    pendingActivityIds: scheduled ? single.pendingActivityIds : [],
    activeMinutes: scheduled ? roundMinutes((single.shared?.totalElapsedSeconds || 0) * 1000) : 0,
    elapsedMinutes: scheduled ? roundMinutes((single.shared?.totalElapsedSeconds || 0) * 1000) : 0,
    elapsedSeconds: scheduled ? (single.shared?.totalElapsedSeconds || 0) : 0,
    breakMinutes: Number(single.shared?.breakSeconds || 0) / 60,
    childEase: single.shared?.childEase ?? null,
    parentEase: single.shared?.parentEase ?? null,
    hardestActivityId: single.shared?.hardestActivityId || "",
    hardestSections: single.shared?.hardestSections || [],
    stoppedReason: single.stoppedReason || "",
    notes: progress?.[course]?.note || "",
    audioFeedbackExpected: Boolean(single.audioFeedbackExpected),
    audioFileNames: single.audioFileNames || [],
    artworkPhotoExpected: Boolean(single.art?.artworkPhotoExpected),
    artworkFileName: single.art?.artworkFileName || "",
    recordings: getRecordingManifestForCourse(course),
    recordingSummary: summarizeRecordings(getRecordingManifestForCourse(course)),
    courseRecording: summarizeCourseRecording(course),
    sessionEvents: single.sessionEvents || [],
    readingAnnotations: course === "chinese" && scheduled ? summarizeReadingAnnotations(progress.chinese.readingAnnotations || {}) : null,
    interactions: scheduled ? getCourseInteractions(single, course) : [],
    answers: scheduled ? getCourseAnswers(single, course) : [],
    rawCourse: scheduled ? single[course] : null
  };
}

function summarizeReadingAnnotations(annotations = {}) {
  const details = Object.values(annotations).flatMap((section) => Object.values(section.characters || {}).map((item) => ({
    character: item.character,
    status: item.status,
    sectionId: section.sectionId,
    paragraphIndexes: item.paragraphIndexes || [],
    firstMarkedAt: item.firstMarkedAt || "",
    updatedAt: item.updatedAt || ""
  })));
  return {
    unknownCharacters: [...new Set(details.filter((item) => item.status === "unknown").map((item) => item.character))],
    unsureCharacters: [...new Set(details.filter((item) => item.status === "unsure").map((item) => item.character))],
    details
  };
}

function formatSnapshotHuman(payload, pack) {
  const planetLine = (label, planet) => `${label}：${snapshotStatusLabel(planet.status)}${["in_progress", "paused"].includes(planet.status) ? ` ${Math.round((planet.completionRatio || 0) * 100)}%` : ""}`;
  const audioCount = payload.attachmentsExpected?.audio?.length || 0;
  return [
    "请将此反馈包直接发送给 Dr. George，由 George 统一编排 Nick→Allen→George 流程。",
    "本包只提供证据，不自动生成或写入下一节课。",
    audioCount ? `本次另有${audioCount}段录音，请同时发送反馈资源包。` : "本次没有网页录音附件。",
    "George 最终需要返回：家长报告、孩子报告、次日可复制课包。",
    "Helen 当前反馈快照",
    `生成时间：${payload.generatedAt}`,
    `日期：${pack.date}`,
    `课程：${pack.title || ""}`,
    `packId：${pack.packId}`,
    "",
    planetLine("中文星球", payload.planets.chinese),
    planetLine("字母星球", payload.planets.english),
    planetLine("颜色星球", payload.planets.art),
    "",
    "```json",
    JSON.stringify(payload, null, 2),
    "```"
  ].join("\n");
}

function snapshotStatusLabel(status) {
  return {
    not_scheduled: "今天未安排",
    not_started: "未开始",
    in_progress: "进行中",
    paused: "已暂停",
    completed: "已完成",
    stopped_early: "提前结束",
    skipped: "已跳过"
  }[status] || status;
}

function collectSnapshotAttachments(planets) {
  return {
    audio: Object.values(planets).flatMap((planet) => (planet.recordings || []).map((clip) => clip.fileName)),
    images: planets.art.artworkPhotoExpected ? [planets.art.artworkFileName || "artwork-photo"] : [],
    video: []
  };
}

function getRecordingManifestForCourse(course) {
  const pack = getActivePackForCourse(course);
  const progress = pack ? getCourseProgress(pack.packId) : null;
  const sessionId = progress?.[course]?.sessionId || "";
  return Object.values(state.recordingClips || {})
    .filter((clip) => (
      clip.planetId === course &&
      clip.includeInFeedback !== false &&
      (!pack?.packId || clip.packId === pack.packId) &&
      (!sessionId || clip.sessionId === sessionId)
    ))
    .map((clip) => ({
      clipId: clip.clipId,
      sessionId: clip.sessionId,
      planetId: clip.planetId,
      courseId: clip.courseId,
      lessonId: clip.lessonId,
      activityId: clip.activityId,
      takeNumber: clip.takeNumber,
      segmentIndex: clip.segmentIndex ?? clip.takeNumber ?? 0,
      startedAt: clip.startedAt,
      endedAt: clip.endedAt,
      duration: clip.duration || 0,
      mimeType: clip.mimeType,
      size: clip.size || 0,
      status: clip.status,
      chunkCount: clip.chunkCount || 0,
      interruptionReason: clip.interruptionReason || "",
      category: clip.category || "",
      fileName: `${safeFilePart(clip.clipId)}.${recordingExtension(clip.mimeType)}`
    }));
}

function summarizeCourseRecording(course) {
  const courseClips = getRecordingManifestForCourse(course)
    .filter((clip) => clip.category === "course_recording" || clip.activityId === `${course}:course_recording`);
  const progress = getActiveProgressForCourse(course);
  return {
    enabled: Boolean(progress?.[course]?.recordingConsent),
    active: activeRecording?.course === course &&
      activeRecording?.activityKey === `${course}:course_recording` &&
      activeRecording?.packId === progress?.packId &&
      activeRecording?.sessionId === progress?.[course]?.sessionId,
    clipCount: courseClips.length,
    totalSeconds: Math.round(courseClips.reduce((sum, clip) => sum + (clip.duration || 0), 0)),
    totalBytes: courseClips.reduce((sum, clip) => sum + (clip.size || 0), 0),
    clips: courseClips
  };
}

function summarizeRecordings(clips) {
  return {
    clipCount: clips.length,
    totalSeconds: clips.reduce((sum, clip) => sum + Number(clip.duration || 0), 0),
    interruptedCount: clips.filter((clip) => clip.status === "interrupted").length,
    completeCount: clips.filter((clip) => clip.status === "complete").length
  };
}

function recordingExtension(mimeType = "") {
  if (/mp4|m4a/.test(mimeType)) return "m4a";
  if (/ogg/.test(mimeType)) return "ogg";
  if (/wav/.test(mimeType)) return "wav";
  return "webm";
}

function safeFilePart(value) {
  return String(value || "file").replace(/[^a-z0-9_-]+/gi, "-").slice(0, 120);
}

function getCourseInteractions(single, course) {
  const data = single[course] || {};
  const items = data.sections || data.steps || [];
  return items.filter((item) => !isBreakProgressItem(item.sectionId || item.stepId || item.activityId, item) && (item.startedAt || item.completedAt || item.result || item.hintLevelUsed || item.viewedAnswer || item.attempts || item.readAloudUsed));
}

function getCourseAnswers(single, course) {
  if (course === "english") return [...(single.english?.choiceResults || []), ...(single.english?.blockResults || [])];
  if (course === "chinese") return (single.chinese?.sections || []).flatMap((item) => item.choiceResults || item.answers || []);
  if (course === "art") return (single.art?.steps || []).filter((item) => item.result || item.readAloudUsed).map((item) => ({ activityId: item.stepId, result: item.result, hintLevelUsed: item.hintLevelUsed }));
  return [];
}

function isPlanetScheduled(pack, course) {
  if (!pack) return false;
  if (course === "chinese") return Boolean(pack.chinese?.lesson || pack.chinese?.characters?.length || pack.chinese?.words?.length);
  if (course === "english") return Boolean(pack.english?.lesson || pack.english?.words?.length || pack.english?.anchorSentence);
  if (course === "art") return Boolean(pack.art);
  return false;
}

function roundMinutes(ms) {
  return Math.round((ms || 0) / 60000);
}

function storeLatestFeedbackSnapshot(feedback) {
  if (!feedback?.payload) return;
  state.feedbackSnapshotSequence = feedback.payload.sequence;
  state.latestFeedbackSnapshot = feedback.payload;
  state.feedbackSnapshots ||= [];
  state.feedbackSnapshots.push({ snapshotId: feedback.payload.snapshotId, generatedAt: feedback.payload.generatedAt, payload: feedback.payload });
  state.feedbackSnapshots = state.feedbackSnapshots.slice(-8);
  saveState();
}

function renderFeedbackSnapshotPreview(feedback) {
  const panel = $("#reportPanel");
  if (!panel || !feedback?.payload) return;
  const planets = feedback.payload.planets;
  const line = (label, planet) => `${label}：${snapshotStatusLabel(planet.status)}${["in_progress", "paused"].includes(planet.status) ? ` ${Math.round(planet.completionRatio * 100)}%` : ""}`;
  const audioCount = feedback.payload.attachmentsExpected?.audio?.length || 0;
  panel.innerHTML = `
    <div class="report-block feedback-snapshot-preview">
      <strong>当前反馈已生成</strong>
      <p>请优先使用最新生成时间的反馈：${escapeHtml(feedback.payload.generatedAt)}</p>
      <p>${escapeHtml(line("语文", planets.chinese))}</p>
      <p>${escapeHtml(line("英语", planets.english))}</p>
      <p>${escapeHtml(line("美术", planets.art))}</p>
      <p>${audioCount ? `另有 ${audioCount} 段录音，请下载完整反馈一起发送。` : "当前没有网页录音附件。"}</p>
    </div>
  `;
  $("#copyFeedbackBtn").hidden = false;
  $("#downloadFeedbackBtn").hidden = false;
}

function renderCurrentFeedbackSnapshot() {
  const feedback = buildFeedbackPackage();
  if (!feedback) {
    $("#reportPanel").textContent = "今日课程暂未准备好。";
    return null;
  }
  storeLatestFeedbackSnapshot(feedback);
  renderFeedbackSnapshotPreview(feedback);
  renderLexicalCheck();
  return feedback;
}

// Keep the append-only task evidence useful to the parent review workflow
// without copying the whole mutable progress item (which may contain runtime
// timers or UI-only fields).  This is intentionally a narrow, replayable
// shape: result, correctness and independence stay separate.
function sanitizeLetterPlanetTaskAttempt(attempt = {}) {
  const allowedResult = new Set(["independent", "prompted", "modeled", "not_yet", "not_attempted"]);
  const allowedCorrectness = new Set(["correct", "not_yet", "not_attempted"]);
  const allowedIndependence = new Set(["independent", "prompted", "modeled", "not_attempted"]);
  return {
    attemptId: safePlainText(attempt.attemptId || "", 140),
    result: allowedResult.has(attempt.result) ? attempt.result : "not_attempted",
    correctness: allowedCorrectness.has(attempt.correctness) ? attempt.correctness : "not_attempted",
    independence: allowedIndependence.has(attempt.independence) ? attempt.independence : "not_attempted",
    activityType: safeId(attempt.activityType || ""),
    taskAnswer: structuredCloneSafe(attempt.taskAnswer ?? null),
    evidenceTargetIds: Array.isArray(attempt.evidenceTargetIds) ? attempt.evidenceTargetIds.map(normalizeLetterPlanetTaskRef).filter(Boolean).slice(0, 24) : [],
    hintLevelUsed: Number(attempt.hintLevelUsed || 0),
    reminderSystemSchema: [LETTER_PLANET_REMINDER_SYSTEM_SCHEMA, LETTER_PLANET_REMINDER_V2_SCHEMA].includes(attempt.reminderSystemSchema)
      ? attempt.reminderSystemSchema
      : safePlainText(attempt.reminderSystemSchema || "", 80),
    reminderHistory: Array.isArray(attempt.reminderHistory) ? attempt.reminderHistory.slice(-12).map((event) => ({
      level: Number(event?.level || 0),
      type: safeId(event?.type || ""),
      triggered: safeId(event?.triggered || ""),
      at: safePlainText(event?.at || "", 40)
    })) : [],
    reminderEvents: Array.isArray(attempt.reminderEvents) ? attempt.reminderEvents.slice(-32).map((event) => ({
      schemaVersion: [LETTER_PLANET_REMINDER_SYSTEM_SCHEMA, LETTER_PLANET_REMINDER_V2_EVENT_SCHEMA].includes(event?.schemaVersion) ? event.schemaVersion : "",
      eventId: safePlainText(event?.eventId || "", 180),
      reminderId: safeId(event?.reminderId || ""),
      layerId: safeId(event?.layerId || ""),
      event: safeId(event?.event || ""),
      attemptNumber: Number(event?.attemptNumber || 0),
      at: safePlainText(event?.at || "", 40)
    })) : [],
    migrationDistance: safeId(attempt.migrationDistance || ""),
    selectedAt: safePlainText(attempt.selectedAt || "", 40),
    elapsedSeconds: Math.round(Number(attempt.elapsedMs || 0) / 1000),
    completedAt: safePlainText(attempt.completedAt || "", 40)
  };
}

function buildSingleCourseFeedback(pack, progress, course, options = {}) {
  const side = progress[course] || {};
  const activityMap = side.sections || side.steps || {};
  const hardestSections = unique([
    ...(Array.isArray(side.hardestSections) ? side.hardestSections : []),
    ...(side.hardest ? [side.hardest] : [])
  ]).filter((id) => !isBreakProgressItem(`${course}:${id}`, {}));
  const pending = countPendingActivities(course, pack, progress);
  const scheduled = options.scheduled ?? isPlanetScheduled(pack, course);
  const startedAt = [side.startedAt, ...Object.values(activityMap).map((item) => item.startedAt)].filter(Boolean).sort()[0] || "";
  const completedAt = side.finishedAt || "";
  const courseElapsed = getCourseElapsed(side, activityMap);
  const feedbackId = `${pack.packId}-${course}-${Date.now().toString(36)}`;
  const base = {
    schemaVersion: "helen-learning-feedback/1",
    feedbackId,
    packId: pack.packId,
    course,
    courseId: getCourseId(pack, course),
    lessonId: getLessonId(pack, course),
    date: pack.date,
    startedAt,
    completedAt,
    sessionStatus: scheduled ? inferSessionStatus(side, pending) : "not_scheduled",
    completionRatio: pending.total ? (pending.completed / pending.total) : 0,
    completedActivityIds: pending.completedIds,
    lastCompletedActivityId: pending.lastCompletedActivityId,
    pendingActivityIds: pending.pending,
    stoppedReason: side.stoppedReason || "",
    resumeToken: side.sessionId || `${pack.packId}:${course}`,
    audioFeedbackExpected: Boolean(side.audioFeedbackExpected),
    audioFileNames: side.audioFeedbackExpected && side.audioFileName ? [side.audioFileName] : [],
    shared: {
      totalElapsedSeconds: Math.round(courseElapsed / 1000),
      breakSeconds: Math.round(getBreakEvents(progress).reduce((sum, item) => sum + Number(item.elapsedMs || 0), 0) / 1000),
      childEase: side.childEase ?? null,
      parentEase: side.parentEase ?? null,
      hardestActivityId: hardestSections.includes(side.hardest) ? side.hardest : "",
      hardestSections
    },
    generatedAt: new Date().toISOString(),
    sessionEvents: getBreakEvents(progress).map((event) => structuredCloneSafe(event))
  };
  if (course === "chinese") {
    base.chinese = {
      elapsedSeconds: Math.round(getCourseElapsed(progress.chinese, progress.chinese.sections) / 1000),
      sections: summarizeCourseItems(progress.chinese.sections, "section"),
      choiceResults: collectNestedResults(progress.chinese.sections, "choiceResults"),
      oralAssessmentResults: collectOralAssessmentResults(progress.chinese.sections)
    };
  } else if (course === "english") {
    const adaptive = isAdaptiveEnglishPack(pack);
    const taskSystemPack = isLetterPlanetTaskSystemPack(pack);
    const lessonSteps = getEnglishLessonSteps(pack, getSelectedEnglishMode(pack));
    const expectedKeys = lessonSteps.map((step) => `english:${step.id}`);
    base.english = {
      mode: getSelectedEnglishMode(pack),
      modeUsed: getSelectedEnglishMode(pack),
      elapsedSeconds: Math.round(getCourseElapsed(progress.english, progress.english.steps) / 1000),
      steps: summarizeCourseItems(progress.english.steps, "step"),
      choiceResults: collectNestedResults(progress.english.steps, "choiceResults"),
      blockResults: collectBlockResults(progress.english.steps),
      phonicsResults: collectStepResults(progress.english.steps, "phonics"),
      exitCheckResults: collectStepResults(progress.english.steps, "dialogue_exit"),
      anchorSentence: pack.english?.lesson?.anchorSentence || pack.english?.anchorSentence || "",
      lessonLibrary: adaptive || taskSystemPack ? null : buildEnglishLessonLibraryFeedback(pack)
    };
    const diagnosticGate = adaptive ? getOxfordLegacyDiagnosticInfo(pack) : null;
    if (diagnosticGate?.isLegacy) {
      // Historical attempts are exportable as raw session records only.  They
      // are intentionally not transformed into an ability profile or next
      // lesson recommendation.
      base.english.historicalDiagnostic = {
        lifecycle: OXFORD_LEGACY_DIAGNOSTIC_STATUS,
        readOnly: true,
        profileEligible: false,
        nextLessonEligible: false,
        exclusionReason: OXFORD_LEGACY_DIAGNOSTIC_REASON
      };
    } else if (adaptive) {
      base.english.adaptive = {
        architectureVersion: ADAPTIVE_ENGLISH_ARCHITECTURE,
        lessonId: pack.english.lesson.lessonId,
        contentVersion: pack.english.lesson.contentVersion || 1,
        dailyMission: structuredCloneSafe(pack.english.lesson.dailyMission || {}),
        sourceLearningReference: structuredCloneSafe(pack.english.lesson.sourceLearningReference || {}),
       sourceMaterialIds: [...(pack.english.lesson.sourceMaterialIds || [])],
       evidenceTargetIds: [...(pack.english.lesson.evidenceTargetIds || [])],
        diagnostic: structuredCloneSafe(pack.english.lesson.diagnostic || {
          routeDay: "",
          baselineOrRetest: "",
          strengths: [],
          reviewQueue: [],
          nextRecommendation: "",
          lifecycle: "active",
          profileEligible: true,
          nextLessonEligible: true
        }),
        lifecycle: diagnosticGate.isLegacy ? OXFORD_LEGACY_DIAGNOSTIC_STATUS : "active",
        profileEligible: diagnosticGate.profileEligible,
        nextLessonEligible: diagnosticGate.nextLessonEligible,
        exclusionReason: diagnosticGate.reason,
        routeDay: pack.english.lesson.diagnostic?.routeDay || "",
        baselineOrRetest: pack.english.lesson.diagnostic?.baselineOrRetest || "",
        strengths: [...(pack.english.lesson.diagnostic?.strengths || [])],
        reviewQueue: [...(pack.english.lesson.diagnostic?.reviewQueue || [])],
        nextRecommendation: pack.english.lesson.diagnostic?.nextRecommendation || "",
       activityCount: expectedKeys.length,
        activities: lessonSteps.map((step) => {
          const item = progress.english.steps?.["english:" + step.id] || {};
          const attempts = Number(item.attempts || item.attemptHistory?.length || 0);
          return {
            activityId: step.id,
            activityType: step.activityType || step.type || "",
            titleZh: step.titleZh || "",
            completion: item.finishedAt ? "completed" : "not_completed",
            result: ["independent", "prompted", "not_yet"].includes(item.result) ? item.result : item.result || "",
            adaptiveAnswer: item.adaptiveAnswer ?? null,
            attempts,
            hintLevelUsed: Number(item.hintLevelUsed || 0),
            elapsedSeconds: Math.round(Number(item.elapsedMs || 0) / 1000),
            recordingClipIds: Array.isArray(item.recordingClipIds) ? [...item.recordingClipIds] : [],
            evidenceTargetIds: [...(step.evidenceTargetIds || [])]
          };
        })
      };
    }
    if (taskSystemPack) {
      const taskSystem = getLetterPlanetTaskSystem(pack);
      base.english.taskSystem = {
        schemaVersion: LETTER_PLANET_TASK_SYSTEM_SCHEMA,
        status: taskSystem.status,
        curriculumPlan: structuredCloneSafe(taskSystem.curriculumPlan || {}),
        dailyMission: structuredCloneSafe(taskSystem.dailyMission || {}),
        duration: structuredCloneSafe(taskSystem.duration || {}),
        activityCount: expectedKeys.length,
        activities: lessonSteps.map((step) => {
          const item = progress.english.steps?.[`english:${step.id}`] || {};
          return {
            activityId: step.id,
            activityType: step.activityType || "",
            constructId: step.construct?.id || "",
            completion: item.finishedAt ? "completed" : item.startedAt ? "partial" : "not_started",
            correctness: item.correctness || "not_attempted",
            independence: item.independence || (item.hintLevelUsed ? "prompted" : "not_attempted"),
            result: item.result || "not_attempted",
            migrationDistance: item.migrationDistance || "",
            taskAnswer: item.taskAnswer ?? null,
            selectedAt: item.selectedAt || "",
            attempts: Number(item.attempts || item.attemptHistory?.length || 0),
            attemptHistory: Array.isArray(item.attemptHistory) ? item.attemptHistory.slice(-12).map(sanitizeLetterPlanetTaskAttempt) : [],
            hintLevelUsed: Number(item.hintLevelUsed || 0),
            reminderSystemSchema: step.reminderSystemV2?.schemaVersion || step.reminderSystem?.schemaVersion || "",
            reminderHistory: structuredCloneSafe(item.reminderHistory || []),
            reminderEvents: Array.isArray(item.reminderEvents) ? item.reminderEvents.slice(-32).map((event) => ({
              schemaVersion: [LETTER_PLANET_REMINDER_SYSTEM_SCHEMA, LETTER_PLANET_REMINDER_V2_EVENT_SCHEMA].includes(event?.schemaVersion) ? event.schemaVersion : "",
              eventId: safePlainText(event?.eventId || "", 180),
              reminderId: safeId(event?.reminderId || ""),
              layerId: safeId(event?.layerId || ""),
              event: safeId(event?.event || ""),
              attemptNumber: Number(event?.attemptNumber || 0),
              at: safePlainText(event?.at || "", 40)
            })) : [],
            elapsedSeconds: Math.round(Number(item.elapsedMs || 0) / 1000),
            recordingClipIds: Array.isArray(item.recordingClipIds) ? [...item.recordingClipIds] : [],
            evidenceTargetIds: [...(step.evidenceTargetIds || [])]
          };
        }),
        feedbackPolicy: structuredCloneSafe(taskSystem.feedbackPolicy || {})
      };
    }
  } else if (course === "art") {
    base.art = {
      elapsedSeconds: Math.round(getCourseElapsed(progress.art, progress.art.steps) / 1000),
      steps: summarizeCourseItems(progress.art.steps, "step"),
      audioFallbackUsed: Object.values(progress.art.steps || {}).some((item) => item.audioFallbackUsed),
      artworkPhotoExpected: Boolean(progress.art.artworkPhotoExpected),
      artworkFileName: progress.art.artworkFileName || "",
      favoritePart: progress.art.favoritePart || "",
      difficultPart: progress.art.hardest || "",
      paperPreset: progress.art.paperPreset || "",
      paletteSelections: structuredCloneSafe(progress.art.paletteSelections || {})
    };
  }
  base.workflowEnvelope = buildFeedbackWorkflowEnvelope(base, course);
  const human = [
    `Helen ${courseLabel(course)}反馈包`,
    "请直接发送给 Dr. George；George 负责安排 Nick 分析、Allen 审核，再由 George 交付最终结果。",
    "最终交付固定为：家长报告、孩子报告、次日可复制课包。",
    `日期：${pack.date}`,
    `课程：${pack.title || ""}`,
    `packId：${pack.packId}`,
    `完成度：${pending.completed}/${pending.total}`,
    `状态：${base.sessionStatus}`,
    `最困难环节：${base.shared.hardestSections?.length ? base.shared.hardestSections.join("、") : "未填"}`,
    `另附录音/照片：${base.audioFeedbackExpected || base.art?.artworkPhotoExpected ? "是" : "否"}`,
    `流程追踪：${base.workflowEnvelope?.traceId || ""}`,
    `最终交付：家长报告 + 孩子报告 + 次日可复制课包（均需 George 审核）。`,
    "本包只记录证据，不自动批准、不自动写入下一节课。",
    "",
    "```json",
    JSON.stringify(base, null, 2),
    "```"
  ].join("\n");
  return { human, payload: base };
}

function summarizeCourseItems(map, idName) {
  return Object.entries(map || {}).filter(([key, item]) => !isBreakProgressItem(key, item)).map(([key, item]) => ({
    [`${idName}Id`]: key,
    elapsedSeconds: Math.round((item.elapsedMs || 0) / 1000),
    completion: item.finishedAt ? "completed" : item.startedAt ? "started" : "not_started",
    result: item.result === "not_yet" ? "notYet" : item.result || "",
    parentResult: item.result === "not_yet" ? "notYet" : item.result || "",
    hintLevelUsed: item.hintLevelUsed || 0,
    attempts: item.attempts || (item.blockSubmissions || 0) || (item.choiceResults?.length || 0) || 0,
    answers: item.choiceResults || [],
    viewedAnswer: Boolean(item.viewedAnswer),
    readAloudUsed: Boolean(item.readAloudUsed),
    readAloudCount: item.readAloudCount || 0,
    voiceSource: item.voiceSource || "",
    readAloudSlowUsed: Boolean(item.readAloudSlowUsed),
    readAloudFailed: Boolean(item.readAloudFailed),
    assessmentInvalidated: Boolean(item.assessmentInvalidated),
    recordingClipIds: item.recordingClipIds || [],
    recordingStatusText: item.recordingStatusText || "",
    recordingUnavailable: Boolean(item.recordingUnavailable),
    parentNote: item.parentNote || "",
    startedAt: item.startedAt || "",
    completedAt: item.finishedAt || ""
  }));
}

function collectNestedResults(map, field) {
  return Object.entries(map || {}).flatMap(([activityId, item]) => (item[field] || []).map((entry) => ({ activityId, ...entry })));
}

function collectOralAssessmentResults(map) {
  return Object.entries(map || {}).flatMap(([activityId, item]) => Object.values(item.oralAssessmentResults || {}).map((entry) => ({ activityId, ...entry })));
}

function collectBlockResults(map) {
  return Object.entries(map || {}).filter(([, item]) => item.blockAnswer || item.blockFeedback).map(([activityId, item]) => ({
    activityId,
    submittedAnswer: item.blockAnswer || "",
    correct: item.blockFeedback?.includes("拼对了") || false,
    attempts: item.blockSubmissions || 0,
    feedback: item.blockFeedback || ""
  }));
}

function buildEnglishLessonLibraryFeedback(activePack = getActiveEnglishPack()) {
  const library = getEnglishLessonLibrary();
  if (!library?.lessons?.length) return null;
  const selected = getSelectedEnglishLibraryLesson();
  return {
    schemaVersion: "hello-school-lesson-library-feedback/1",
    libraryId: library.libraryId,
    storyId: library.storyId || "",
    storyTitle: library.storyTitle || "",
    currentLessonId: selected?.lessonId || "",
    currentLessonIndex: selected?.lessonIndex || null,
    currentPackId: activePack?.packId || "",
    currentAnchorSentence: selected?.anchorSentence || "",
    progressIndependentFromChineseDate: true,
    lessons: library.lessons.map((lessonRecord) => summarizeEnglishLibraryLessonProgress(library, lessonRecord))
  };
}

function summarizeEnglishLibraryLessonProgress(library, lessonRecord) {
  const packId = getEnglishLessonPackId(library, lessonRecord);
  const progress = state.courseProgress?.[packId]?.english || createDefaultCourseSide("english", packId);
  const steps = lessonRecord.lesson?.steps || [];
  const expectedKeys = steps.map((step) => `english:${step.id}`);
  const completedKeys = expectedKeys.filter((key) => progress.steps?.[key]?.finishedAt);
  const hasActivity = expectedKeys.some((key) => {
    const item = progress.steps?.[key] || {};
    return item.startedAt || item.finishedAt || item.result || item.blockAnswer || item.attempts || item.attemptHistory?.length;
  });
  const status = completedKeys.length === expectedKeys.length && expectedKeys.length ? "completed" : hasActivity ? "partial" : "not_started";
  return {
    lessonId: lessonRecord.lessonId,
    lessonIndex: lessonRecord.lessonIndex,
    sourceSentenceId: lessonRecord.sourceSentenceId || "",
    anchorSentence: lessonRecord.anchorSentence || lessonRecord.lesson?.anchorSentence || "",
    progressSeedStatus: lessonRecord.progressSeedStatus || "",
    status,
    stepCompletion: {
      completed: completedKeys.length,
      total: expectedKeys.length,
      completedStepIds: completedKeys.map((key) => key.replace(/^english:/, ""))
    },
    elapsedSeconds: Math.round(getCourseElapsed(progress, progress.steps || {}) / 1000),
    mode: progress.selectedMode || lessonRecord.lesson?.defaultMode || "",
    attempts: expectedKeys.flatMap((key) => (progress.steps?.[key]?.attemptHistory || []).map((attempt) => ({ activityId: key, ...attempt }))),
    blockAnswers: Object.entries(progress.blockAnswers || {}).map(([activityId, blockIndexes]) => ({ activityId, blockIndexes })),
    stepRecords: summarizeCourseItems(Object.fromEntries(expectedKeys.map((key) => [key, progress.steps?.[key] || {}])), "step")
  };
}

function collectStepResults(map, stepId) {
  return Object.entries(map || {}).filter(([key]) => key.includes(stepId)).map(([activityId, item]) => ({
    activityId,
    result: item.result || "",
    elapsedSeconds: Math.round((item.elapsedMs || 0) / 1000),
    hintLevelUsed: item.hintLevelUsed || 0
  }));
}

function countPendingActivities(course, pack = getActivePackForCourse(course), progress = getActiveProgressForCourse(course)) {
  const expected = getExpectedActivityIds(pack, course);
  const side = progress?.[course] || {};
  const map = side.sections || side.steps || {};
  const completedIds = expected.filter((id) => map[`${course}:${id}`]?.finishedAt || map[id]?.finishedAt);
  const pending = expected.filter((id) => !completedIds.includes(id));
  return {
    total: expected.length,
    completed: completedIds.length,
    completedIds,
    pending,
    lastCompletedActivityId: completedIds.at(-1) || ""
  };
}

function getExpectedActivityIds(pack, course) {
  if (!pack) return [];
  if (course === "chinese") return getChineseLessonSections(pack).filter((item) => item.type !== "break" && item.id !== "break").map((item) => item.id);
  if (course === "english") return getEnglishLessonSteps(pack, getSelectedEnglishMode(pack)).map((item) => item.id);
  if (course === "art") return getArtLessonSteps(pack).map((item) => item.id);
  return [];
}

function inferSessionStatus(side, pending) {
  const map = side.sections || side.steps || {};
  const hasActivity = Object.entries(map).some(([key, item]) => !isBreakProgressItem(key, item) && (item.startedAt || item.finishedAt || item.result));
  if (side.sessionStatus && !(side.sessionStatus === "not_started" && hasActivity)) return side.sessionStatus;
  if (side.finishedAt && pending.pending.length === 0) return "completed";
  if (side.finishedAt) return "stopped_early";
  if (side.pausedAt) return "paused";
  if (hasActivity) return "in_progress";
  return "not_started";
}

function getCourseId(pack, course) {
  if (course === "chinese") return pack.chinese?.courseId || "reading-bridge";
  if (course === "english") return pack.english?.courseId || pack.english?.storyId || "daily-english";
  if (course === "art") return pack.art?.courseId || "marker-drawing-foundations";
  return "daily";
}

function getLessonId(pack, course) {
  if (course === "chinese") return pack.chinese?.lesson?.lessonId || pack.chinese?.lesson?.title || pack.packId;
  if (course === "english") return pack.english?.lesson?.lessonId || pack.english?.lesson?.anchorSentence || pack.packId;
  if (course === "art") return pack.art?.lessonId || pack.packId;
  return pack.packId;
}

function courseLabel(course) {
  return { chinese: "中文", english: "字母", art: "颜色", combined: "综合", snapshot: "当前" }[course] || course;
}

function getLatestFeedbackForOutput() {
  if (state.latestFeedbackSnapshot) {
    const pack = getLatestLearningPack();
    return { payload: state.latestFeedbackSnapshot, human: formatSnapshotHuman(state.latestFeedbackSnapshot, pack || { date: "", title: "", packId: "" }) };
  }
  return renderCurrentFeedbackSnapshot();
}

async function copyFeedbackPackage() {
  const feedback = getLatestFeedbackForOutput();
  if (!feedback?.payload) {
    $("#reportPanel").textContent = "今日课程暂未准备好。";
    return;
  }
  try {
    await navigator.clipboard.writeText(feedback.human);
    $("#reportPanel").textContent = "当前反馈已复制，可以发给总课程设计师。";
  } catch {
    $("#reportPanel").textContent = feedback.human;
  }
}

async function downloadFeedbackPackage() {
  const feedback = getLatestFeedbackForOutput();
  if (!feedback?.payload) {
    $("#reportPanel").textContent = "今日课程暂未准备好。";
    return;
  }
  const files = [{ name: "feedback.json", blob: new Blob([JSON.stringify(feedback.payload, null, 2)], { type: "application/json" }) }];
  for (const clip of Object.values(state.recordingClips || {}).filter((item) => item.includeInFeedback !== false)) {
    try {
      const chunks = await getRecordingChunks(clip.clipId);
      if (!chunks.length) continue;
      files.push({ name: `audio/${safeFilePart(clip.clipId)}.${recordingExtension(clip.mimeType)}`, blob: new Blob(chunks.map((item) => item.blob), { type: clip.mimeType || "audio/webm" }) });
    } catch {
      // Keep feedback export usable even when an audio blob cannot be recovered.
    }
  }
  const fileName = `${feedback.payload.localDate || "today"}-complete-feedback-${feedback.payload.sequence || 1}.hfeedback.zip`;
  const blob = await createStoredZip(files);
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  $("#reportPanel").textContent = `完整反馈已下载：feedback.json${files.length > 1 ? ` + ${files.length - 1} 段录音` : ""}。`;
}

async function createStoredZip(files) {
  const encoder = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  for (const file of files) {
    const data = new Uint8Array(await file.blob.arrayBuffer());
    const nameBytes = encoder.encode(file.name.replace(/^\/+/, "").replace(/\.\./g, "_"));
    const crc = crc32(data);
    const local = zipLocalHeader(nameBytes, crc, data.length);
    localParts.push(local, data);
    centralParts.push(zipCentralHeader(nameBytes, crc, data.length, offset));
    offset += local.byteLength + data.byteLength;
  }
  const centralSize = centralParts.reduce((sum, part) => sum + part.byteLength, 0);
  const end = zipEndRecord(files.length, centralSize, offset);
  return new Blob([...localParts, ...centralParts, end], { type: "application/zip" });
}

function zipLocalHeader(nameBytes, crc, size) {
  const header = new Uint8Array(30 + nameBytes.length);
  const view = new DataView(header.buffer);
  view.setUint32(0, 0x04034b50, true);
  view.setUint16(4, 20, true);
  view.setUint16(8, 0, true);
  view.setUint32(14, crc, true);
  view.setUint32(18, size, true);
  view.setUint32(22, size, true);
  view.setUint16(26, nameBytes.length, true);
  header.set(nameBytes, 30);
  return header;
}

function zipCentralHeader(nameBytes, crc, size, offset) {
  const header = new Uint8Array(46 + nameBytes.length);
  const view = new DataView(header.buffer);
  view.setUint32(0, 0x02014b50, true);
  view.setUint16(4, 20, true);
  view.setUint16(6, 20, true);
  view.setUint32(16, crc, true);
  view.setUint32(20, size, true);
  view.setUint32(24, size, true);
  view.setUint16(28, nameBytes.length, true);
  view.setUint32(42, offset, true);
  header.set(nameBytes, 46);
  return header;
}

function zipEndRecord(fileCount, centralSize, centralOffset) {
  const header = new Uint8Array(22);
  const view = new DataView(header.buffer);
  view.setUint32(0, 0x06054b50, true);
  view.setUint16(8, fileCount, true);
  view.setUint16(10, fileCount, true);
  view.setUint32(12, centralSize, true);
  view.setUint32(16, centralOffset, true);
  return header;
}

function crc32(bytes) {
  let crc = -1;
  for (const byte of bytes) {
    crc ^= byte;
    for (let index = 0; index < 8; index += 1) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
    }
  }
  return (crc ^ -1) >>> 0;
}

async function renderLearningPackApiStatus() {
  const panel = $("#learningPackApiStatus");
  if (!panel) return;
  try {
    const response = await fetch("/api/health", { cache: "no-store" });
    const data = await response.json();
    const enabled = Boolean(data.learningPackApi?.writeEnabled);
    panel.innerHTML = `
      <p>学习包主通道：手动粘贴或选择文件。</p>
      <p>未来自动接口：${enabled ? "已启用访问码保护" : "未启用写入，线上不会开放自动推送"}。</p>
      <p class="muted">本地文件保存存在部署平台临时文件系统风险，正式同步前仍以手动导入为准。</p>
    `;
  } catch {
    panel.textContent = "无法读取接口状态，手动导入仍可使用。";
  }
}

function stableShuffle(items, seed) {
  const array = [...items];
  return array.map((item, index) => ({ item, score: checksumString(`${seed}:${item}:${index}`) }))
    .sort((a, b) => a.score - b.score)
    .map((entry) => entry.item);
}

function countReviewTargets(pack) {
  return [
    ...(pack.chinese?.characters || []),
    ...(pack.chinese?.words || []),
    ...(pack.english?.words || [])
  ].filter((item) => item.status === "review").length + (pack.chinese?.confusedPairs?.length || 0);
}

function normalizePackStatus(status) {
  const value = String(status || "review").trim().toLowerCase();
  return ["new", "review", "unstable", "unknown", "confused", "consolidating", "mastered"].includes(value) ? value : "review";
}

function loadModeLabel(mode) {
  return { standard: "标准 / Standard", light: "轻量 / Light", recovery: "恢复复习 / Recovery" }[mode] || mode;
}

function safePlainText(value, maxLength = 120) {
  return String(value || "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function safeId(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9_-]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 80) || "daily_pack";
}

function safeOptionalId(value) {
  const id = String(value || "").toLowerCase().replace(/[^a-z0-9_-]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 80);
  return id || "";
}

function sanitizeAssetFileName(value) {
  const fileName = String(value || "").trim();
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,120}\.(png|jpe?g|webp)$/i.test(fileName)) return "";
  return fileName;
}

function sanitizeAssetBasePath(value) {
  const path = String(value || "").trim().replace(/^\/+/, "").replace(/\/+$/, "");
  if (!path || path.includes("..") || /^https?:/i.test(path) || /[<>"'\\]/.test(path)) return "assets/art/color-planet-lesson-01";
  return path.split("/").map((part) => safeFilePart(part)).filter(Boolean).join("/") || "assets/art/color-planet-lesson-01";
}

function clampNumber(value, min, max, fallback) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.min(max, Math.max(min, number));
}

function uniqueBy(items, key) {
  const seen = new Set();
  return items.filter((item) => {
    const value = item?.[key];
    if (!value || seen.has(value)) return false;
    seen.add(value);
    return true;
  });
}

function structuredCloneSafe(value) {
  return JSON.parse(JSON.stringify(value || {}));
}

function checksumString(text) {
  let hash = 5381;
  for (let index = 0; index < text.length; index += 1) hash = ((hash << 5) + hash) ^ text.charCodeAt(index);
  return `c${(hash >>> 0).toString(16)}`;
}

// Legacy only: retained for old manual debugging, but the v3.0.0 homepage no
// longer calls /api/read-share or extracts targets from ChatGPT share pages.
async function readShareLink(link) {
  const path = `/api/read-share?url=${encodeURIComponent(link)}`;
  const endpoints = getApiEndpoints(path);
  for (const endpoint of endpoints) {
    try {
      const response = await fetchWithTimeout(endpoint, {}, 45000);
      if (!response.ok) continue;
      const data = await response.json();
      if (data.text && data.text.length > 120) return data.text;
    } catch {
      // Try the next API endpoint.
    }
  }

  throw new Error("local-api-unavailable");
}

function syncFeedbackDiscoveredWords(sourceText) {
  const extracted = extractFeedbackDiscoveredItems(sourceText);
  const now = new Date().toISOString();
  state.learnerChars ||= {};
  state.wordbook ||= {};
  state.feedbackDiscoveredItems ||= {};
  let added = 0;
  let updated = 0;

  extracted.items.forEach((item) => {
    const key = item.type === "word" ? `word:${item.text}` : item.text;
    const existingRecord = state.feedbackDiscoveredItems[key] || null;
    if (existingRecord) updated += 1;
    else added += 1;
    const sources = mergeFeedbackSources(existingRecord?.sources || [], item.source);
    const nextRecord = {
      ...(existingRecord || {}),
      id: key,
      text: item.text,
      char: item.type === "char" ? item.text : "",
      type: item.type,
      contextWord: item.contextWord || existingRecord?.contextWord || "",
      sources,
      count: sources.length,
      latestStatus: item.status,
      confusedWith: item.confusedWith || existingRecord?.confusedWith || "",
      firstFoundAt: existingRecord?.firstFoundAt || now,
      latestFoundAt: now,
      inWordbook: true,
      inCharacterPractice: item.type === "char"
    };
    state.feedbackDiscoveredItems[key] = nextRecord;

    if (item.type === "char") {
      const existingChar = state.learnerChars[item.text] || {};
      state.learnerChars[item.text] = {
        ...existingChar,
        char: item.text,
        source: item.source.day || existingChar.source || "家长反馈",
        sourceText: item.contextWord || item.source.context || existingChar.sourceText || "",
        selectionReason: "通过卡顿发现的生字",
        status: mapFeedbackStatusToLearnerStatus(item.status),
        latestStatus: item.status,
        feedbackSources: sources,
        contextWords: unique([item.contextWord, ...(existingChar.contextWords || [])]).filter(Boolean),
        firstFoundAt: existingChar.firstFoundAt || now,
        latestFoundAt: now,
        foundCount: sources.length,
        inWordbook: true,
        inCharacterPractice: true,
        confusedWith: item.confusedWith || existingChar.confusedWith || ""
      };
    }

    const wordbookKey = item.type === "word" ? key : item.text;
    const existingWordbook = state.wordbook[wordbookKey] || {};
    state.wordbook[wordbookKey] = {
      ...existingWordbook,
      addedAt: existingWordbook.addedAt || now,
      mastered: false,
      autoAdded: true,
      type: item.type,
      text: item.text,
      char: item.type === "char" ? item.text : "",
      sources,
      count: sources.length,
      latestStatus: item.status,
      latestFoundAt: now,
      contextWord: item.contextWord || existingWordbook.contextWord || "",
      confusedWith: item.confusedWith || existingWordbook.confusedWith || ""
    };
  });

  state.lastFeedbackExtraction = {
    at: now,
    total: extracted.items.length,
    added,
    updated,
    sourceDays: extracted.days,
    addedItems: extracted.items.map((item) => item.text)
  };
  return state.lastFeedbackExtraction;
}

function mergeFeedbackSources(existingSources, nextSource) {
  const sources = Array.isArray(existingSources) ? [...existingSources] : [];
  const key = `${nextSource.day || ""}__${nextSource.context || ""}__${nextSource.status || ""}`;
  const exists = sources.some((source) => `${source.day || ""}__${source.context || ""}__${source.status || ""}` === key);
  if (!exists) sources.push(nextSource);
  return sources;
}

function extractFeedbackDiscoveredItems(sourceText) {
  const days = getRecentCompleteFeedbackDays(sourceText, 5);
  const itemMap = new Map();
  days.forEach((day) => {
    day.blocks.forEach((block) => {
      block.lines.forEach((line) => {
        parseFeedbackDiscoveryLine(line).forEach((item) => {
          const source = {
            day: day.day,
            context: line,
            status: item.status,
            contextWord: item.contextWord || "",
            confusedWith: item.confusedWith || "",
            field: "通过卡顿发现的生字"
          };
          const key = `${item.type}:${item.text}`;
          const existing = itemMap.get(key);
          itemMap.set(key, { ...item, source, sources: existing ? [...existing.sources, source] : [source] });
        });
      });
    });
  });
  return { days: days.map((day) => day.day), items: [...itemMap.values()] };
}

function getRecentCompleteFeedbackDays(sourceText, limit = 5) {
  const lines = normalizeShareLines(sourceText);
  const entries = [];
  let current = null;
  lines.forEach((line, index) => {
    const day = detectDayLabel(line);
    if (day) {
      current = { day, startIndex: index, lines: [], hasLesson: false, hasFeedback: false };
      entries.push(current);
    }
    if (!current) {
      current = { day: "未知日期", startIndex: 0, lines: [], hasLesson: false, hasFeedback: false };
      entries.push(current);
    }
    current.lines.push(line);
    if (/学习内容|桥梁阅读|融合课|阅读正文|今日课程|Day\s*\d+/i.test(line)) current.hasLesson = true;
    if (/反馈表|今日反馈|家长反馈|通过卡顿发现的生字/.test(line)) current.hasFeedback = true;
  });

  return entries
    .map((entry) => ({ ...entry, blocks: extractStumbleBlocksFromLines(entry.lines) }))
    .filter((entry) => entry.hasLesson && entry.hasFeedback && entry.blocks.length)
    .slice(-limit);
}

function normalizeShareLines(sourceText) {
  return String(sourceText || "").replace(/\r/g, "\n").split(/\n+/).map((line) => line.trim()).filter(Boolean);
}

function detectDayLabel(line) {
  const match = line.match(/\bDay\s*(\d+)\b/i) || line.match(/第\s*(\d+)\s*天/);
  return match ? `Day${match[1]}` : "";
}

function extractStumbleBlocksFromLines(lines) {
  const blocks = [];
  lines.forEach((line, index) => {
    if (!/^#{0,6}\s*通过卡顿发现的生字\s*[:：]?\s*/.test(line)) return;
    const first = line.replace(/^#{0,6}\s*通过卡顿发现的生字\s*[:：]?\s*/, "").trim();
    const blockLines = [];
    if (first) blockLines.push(first);
    for (let cursor = index + 1; cursor < lines.length; cursor += 1) {
      const next = lines[cursor].trim();
      if (!next) continue;
      if (isTopLevelFeedbackHeading(next)) break;
      blockLines.push(next);
    }
    if (blockLines.length) blocks.push({ startLine: index, lines: blockLines });
  });
  return blocks;
}

function isTopLevelFeedbackHeading(line) {
  const text = line.replace(/^#{1,6}\s*/, "").trim();
  if (!/[:：]$/.test(text)) return false;
  if (/^通过卡顿发现的生字[:：]$/.test(text)) return false;
  return /^(家长陪读反馈|孩子体感轻松程度|家长体感轻松程度|第[一二三四五六七八九十\d]+部分|词语积累|阅读理解|课堂总结|小学情境迁移|阅读后的生字预测|生字预测|学生反馈|家长整体反馈|助手反馈|参考答案|今日反馈|反馈表)[:：]$/.test(text);
}

function parseFeedbackDiscoveryLine(line) {
  const text = cleanFeedbackLine(line);
  if (!text || !/[\u4e00-\u9fff]/.test(text)) return [];
  const status = inferFeedbackStatus(text);
  const confusedWith = inferConfusedWith(text);
  const items = [];
  const confusedTarget = text.match(/(?:将|把)?([\u4e00-\u9fff])(?:认读成了?|认成|念成|读成)([\u4e00-\u9fff])/);
  if (confusedTarget) {
    items.push({ type: "char", text: confusedTarget[1], contextWord: "", status: "混淆", confusedWith: confusedTarget[2] });
    return dedupeFeedbackItems(items);
  }
  const explicit = text.match(/([\u4e00-\u9fff]{2,8})的([\u4e00-\u9fff])/);
  if (explicit) {
    items.push({ type: "char", text: explicit[2], contextWord: explicit[1], status, confusedWith });
    return dedupeFeedbackItems(items);
  }
  const phrase = text.match(/^([\u4e00-\u9fff]{1,8})(?:不认识|不会读|不熟悉|猜读|猜出来|可以猜读|卡顿|有点卡|认成|念成|读成|又认成|又将|不稳|没读出|读不出)/);
  if (phrase) {
    addWordAndChars(items, phrase[1], status, confusedWith);
    return dedupeFeedbackItems(items);
  }
  const chars = [...text].filter((char) => /[\u4e00-\u9fff]/.test(char));
  if (chars.length === 1) items.push({ type: "char", text: chars[0], contextWord: "", status, confusedWith });
  return dedupeFeedbackItems(items);
}

function cleanFeedbackLine(line) {
  return String(line || "").replace(/^[-*•\d.、\s]+/, "").replace(/[✅❌]/g, "").trim();
}

function addWordAndChars(items, word, status, confusedWith) {
  const cleanWord = cleanCandidate(word);
  if (!cleanWord) return;
  if (cleanWord.length > 1) items.push({ type: "word", text: cleanWord, contextWord: cleanWord, status, confusedWith });
  [...cleanWord].filter((char) => /[\u4e00-\u9fff]/.test(char)).forEach((char) => {
    items.push({ type: "char", text: char, contextWord: cleanWord, status, confusedWith });
  });
}

function dedupeFeedbackItems(items) {
  const seen = new Set();
  return items.filter((item) => {
    const key = `${item.type}:${item.text}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function inferFeedbackStatus(text) {
  if (/认成|念成|读成|混淆/.test(text)) return "混淆";
  if (/不认识|不会读|没读出|读不出/.test(text)) return "不认识";
  if (/不熟悉|不稳/.test(text)) return "不熟悉";
  if (/猜读|猜出来|可以猜读/.test(text)) return "猜读";
  if (/卡顿|有点卡/.test(text)) return "卡顿";
  if (/可以认读|能认读/.test(text)) return "可认读";
  return "卡顿";
}

function inferConfusedWith(text) {
  const match = text.match(/(?:认成|念成|读成|认读成了?|读成了?)([\u4e00-\u9fff])/);
  return match ? match[1] : "";
}

function mapFeedbackStatusToLearnerStatus(status) {
  if (status === "混淆") return "confused";
  if (status === "不认识") return "unknown";
  if (status === "猜读" || status === "卡顿" || status === "不熟悉") return "unstable";
  if (status === "可认读") return "consolidating";
  return "unstable";
}

function getApiEndpoints(path) {
  const endpoints = [];
  if (location.protocol === "http:" || location.protocol === "https:") {
    endpoints.push(path);
    endpoints.push(`${location.origin}${path}`);
  }
  LOCAL_API_ORIGINS.forEach((origin) => endpoints.push(`${origin}${path}`));
  return [...new Set(endpoints)];
}

async function generatePractice(sourceText, source) {
  generationInFlight = true;
  if ($("#parsePackBtn")) $("#parsePackBtn").disabled = true;
  $("#regenerateBtn").disabled = true;
  if ($("#packStatus")) $("#packStatus").textContent = "AI正在出题…… / AI Generating";
  const { plan: aiPlan, error } = await generateWithAI(sourceText);
  generationInFlight = false;
  if ($("#parsePackBtn")) $("#parsePackBtn").disabled = false;
  const normalizedPlan = mergeFeedbackFocusIntoPlan(normalizePracticePlan(aiPlan));
  if (!normalizedPlan.focus || !normalizedPlan.questions?.length || !isAuthenticAiMeta(normalizedPlan.meta)) {
    if ($("#packStatus")) $("#packStatus").textContent = error || "AI出题失败，请稍后重试 / AI generation failed";
    $("#approveBtn").disabled = true;
    $("#regenerateBtn").disabled = true;
    return;
  }
  const extracted = normalizedPlan.focus;
  generatedQuestions = normalizeAIQuestions(normalizedPlan.questions, extracted);
  mergeLearnerCharacterData(normalizedPlan);
  state.latestLearning = extracted;
  state.focusTitleOverride = extracted.theme;

  const record = {
    date: new Date().toISOString(),
    source,
    sourceText,
    extracted,
    questions: generatedQuestions,
    sourceDays: normalizedPlan.sourceDays || [],
    learnerSummary: normalizedPlan.learnerSummary || {},
    meta: normalizedPlan.meta || null,
    approved: false,
    results: []
  };
  state.dailyRecords.push(record);
  saveState();

  renderFocus(extracted);
  renderReview(generatedQuestions);
  $("#approveBtn").disabled = false;
  state.answerPanelsHidden = false;
  applyAnswerPanelVisibility();
  renderCharacters();
  renderDictionary();
  $("#regenerateBtn").disabled = false;
  console.info("[AI_META]", normalizedPlan.meta || {});
  if ($("#packStatus")) $("#packStatus").textContent = "AI题目已生成 / AI practice ready";
}

function mergeFeedbackFocusIntoPlan(plan) {
  if (!plan?.focus) return plan;
  const recentDays = new Set(state.lastFeedbackExtraction?.sourceDays || []);
  const feedbackItems = Object.values(state.feedbackDiscoveredItems || {}).filter((item) => {
    if (!recentDays.size) return true;
    return (item.sources || []).some((source) => recentDays.has(source.day));
  });
  const chars = feedbackItems.filter((item) => item.type === "char" && isSingleChineseChar(item.text)).map((item) => item.text);
  const words = feedbackItems.filter((item) => item.type === "word").map((item) => item.text);
  if (!chars.length && !words.length) return plan;
  return {
    ...plan,
    focus: {
      ...plan.focus,
      chars: unique([...chars, ...(plan.focus.chars || [])]).slice(0, 30),
      weakChars: unique([...chars, ...(plan.focus.weakChars || [])]).slice(0, 18),
      words: unique([...words, ...(plan.focus.words || [])]).filter(isGoodWord).slice(0, 20)
    }
  };
}

async function generateWithAI(sourceText) {
  const body = JSON.stringify({
    model: "deepseek-v4-pro",
    reasoning: "high",
    sourceText,
    practiceData: buildPracticeDataForModel()
  });
  let lastError = "";
  const endpoints = getAIEndpoints("/api/generate-practice");
  for (const endpoint of endpoints) {
    try {
      const response = await fetchWithTimeout(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body
      }, AI_TIMEOUTS.dailyPractice);
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        lastError = data || { error: `AI 服务返回 ${response.status}`, status: response.status };
        break;
      }
      if (data?.ok) return { plan: data.plan, error: "" };
      lastError = data || { error: "AI 服务没有返回题目" };
      break;
    } catch (error) {
      lastError = error?.message || "AI 服务连接失败";
    }
  }
  return { plan: null, error: formatAIError(lastError) };
}

function buildPracticeDataForModel() {
  const recentRecords = state.dailyRecords.slice(-7).map((record) => ({
    date: record.date,
    theme: record.extracted?.theme,
    focusChars: record.extracted?.chars || [],
    focusWords: record.extracted?.words || [],
    results: record.results || [],
    sourceDays: record.sourceDays || []
  }));
  return {
    recentRecords,
    attempts: state.attempts || {},
    mastery: state.mastery || {},
    learnerChars: state.learnerChars || {},
    wordbook: state.wordbook || {},
    feedbackDiscoveredItems: state.feedbackDiscoveredItems || {},
    lastFeedbackExtraction: state.lastFeedbackExtraction || null
  };
}

function normalizePracticePlan(plan) {
  if (!plan) return { focus: null, questions: [] };
  if (plan.focus && Array.isArray(plan.questions)) return plan;

  const sections = Array.isArray(plan.sections) ? plan.sections : [];
  const characterItems = sectionItems(sections, "character_reading");
  const charDetailByChar = Object.fromEntries(characterItems.filter((item) => item.character).map((item) => [item.character, item]));
  const pinyinItems = sectionItems(sections, "pinyin_choice");
  const contextItems = sectionItems(sections, "context_choice");
  const sentenceItems = sectionItems(sections, "sentence_making");
  const learnerSummary = plan.learnerSummary || {};
  const chars = unique([
    ...characterItems.map((item) => item.character),
    ...pinyinItems.map((item) => item.targetCharacter || item.answer),
    ...contextItems.map((item) => item.answer),
    ...(learnerSummary.confirmedUnknown || []),
    ...(learnerSummary.unstable || []),
    ...(learnerSummary.consolidating || []),
    ...(learnerSummary.confusedPairs || []).flat()
  ]).filter(isSingleChineseChar).slice(0, 24);
  const words = unique([
    ...characterItems.map((item) => item.commonWord),
    ...sentenceItems.map((item) => item.word)
  ]).filter(isGoodWord).slice(0, 16);
  const sentences = unique([
    ...characterItems.map((item) => item.example),
    ...contextItems.map((item) => item.sentence),
    ...sentenceItems.map((item) => item.referenceSentence)
  ]).filter(isGoodSentence).slice(0, 8);
  const weakChars = unique([
    ...(learnerSummary.confirmedUnknown || []),
    ...(learnerSummary.unstable || []),
    ...(learnerSummary.confusedPairs || []).flat()
  ]).filter(isSingleChineseChar).slice(0, 12);

  return {
    meta: plan.meta || null,
    sourceDays: plan.sourceDays || [],
    learnerSummary,
    charDetails: characterItems,
    focus: {
      theme: inferPlanTheme(plan),
      chars,
      words,
      sentences,
      weakChars,
      charDetails: characterItems,
      learnerSummary
    },
    questions: [
      ...characterItems.map((item) => ({
        type: "认读",
        prompt: "读出这个字",
        display: item.character,
        answer: item.commonWord || "",
        char: item.character,
        pinyin: item.pinyin || "",
        reference: item.example || "",
        status: item.status,
        source: item.source,
        selectionReason: item.selectionReason,
        commonWord: item.commonWord,
        example: item.example,
        meaning: item.meaning || "",
        wordGroups: item.wordGroups || []
      })),
      ...pinyinItems.map((item) => ({
        ...pickDailyLexicalFields(charDetailByChar[item.targetCharacter || item.answer]),
        type: "拼音",
        prompt: "看拼音，选汉字",
        display: item.pinyin,
        answer: item.answer,
        char: item.targetCharacter || item.answer,
        pinyin: item.pinyin,
        choices: item.options || [],
        reference: item.answer
      })),
      ...contextItems.map((item) => ({
        ...pickDailyLexicalFields(charDetailByChar[item.answer]),
        type: "语境辨字",
        prompt: "读句子，选合适的字",
        display: item.sentence,
        answer: item.answer,
        char: item.answer,
        choices: item.options || [],
        reference: item.sentence
      })),
      ...sentenceItems.map((item) => ({
        ...pickDailyLexicalFields(charDetailByChar[[...(item.word || "")].find(isSingleChineseChar)]),
        type: "造句",
        prompt: "用词语说一句话",
        display: item.word,
        answer: item.referenceSentence || "",
        char: [...(item.word || "")].find(isSingleChineseChar) || "",
        reference: item.referenceSentence || ""
      }))
    ]
  };
}

function pickDailyLexicalFields(item = {}) {
  return {
    commonWord: item.commonWord || "",
    example: item.example || "",
    meaning: item.meaning || "",
    wordGroups: item.wordGroups || []
  };
}

function sectionItems(sections, type) {
  return sections.find((section) => section.type === type)?.items || [];
}

function inferPlanTheme(plan) {
  const day = plan.sourceDays?.find((item) => item.feedbackFound)?.day;
  return day || "今日识字复习";
}

function unique(items) {
  return [...new Set(items.filter(Boolean).map((item) => String(item).trim()).filter(Boolean))];
}

function isSingleChineseChar(value) {
  return /^[\u4e00-\u9fff]$/.test(value || "");
}

function mergeLearnerCharacterData(plan) {
  state.learnerChars ||= {};
  (plan.charDetails || []).forEach((item) => {
    if (!isSingleChineseChar(item.character)) return;
    const existing = state.learnerChars[item.character] || {};
    state.learnerChars[item.character] = {
      ...existing,
      char: item.character,
      pinyin: item.pinyin || existing.pinyin || "",
      words: unique([item.commonWord, ...(item.wordGroups || []), ...(existing.words || [])]).slice(0, 5),
      meaning: item.meaning || existing.meaning || "",
      sentence: item.example || existing.sentence || "",
      source: item.source || existing.source || "DeepSeek",
      selectionReason: item.selectionReason || existing.selectionReason || "",
      status: item.status || existing.status || "unstable",
      lastPracticeAt: new Date().toISOString()
    };
  });
  const summary = plan.learnerSummary || {};
  [
    ["unknown", summary.confirmedUnknown || []],
    ["unstable", summary.unstable || []],
    ["consolidating", summary.consolidating || []]
  ].forEach(([status, chars]) => {
    chars.filter(isSingleChineseChar).forEach((char) => {
      state.learnerChars[char] ||= { char };
      state.learnerChars[char].status = state.learnerChars[char].status || status;
    });
  });
  (summary.confusedPairs || []).flat().filter(isSingleChineseChar).forEach((char) => {
    state.learnerChars[char] ||= { char };
    state.learnerChars[char].status = "confused";
  });
}

function getAIEndpoints(path) {
  if (CONFIGURED_AI_ORIGIN) return [`${CONFIGURED_AI_ORIGIN}${path}`];
  return unique([path, ...LOCAL_API_ORIGINS.map((origin) => `${origin}${path}`)]);
}

function getStoredAppAccessCode() {
  try {
    return localStorage.getItem(APP_ACCESS_CODE_STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

function saveAppAccessCode(code) {
  try {
    if (code) localStorage.setItem(APP_ACCESS_CODE_STORAGE_KEY, code);
  } catch {
    // Ignore storage failures; the current request can still use the typed code.
  }
}

function withAppAccessHeaders(options = {}, code = getStoredAppAccessCode()) {
  const headers = { ...(options.headers || {}) };
  if (code) headers["X-App-Access-Code"] = code;
  return { ...options, headers };
}

function requestAppAccessCode() {
  const code = window.prompt("请输入学习网站访问码 / Access code");
  const clean = String(code || "").trim();
  if (clean) saveAppAccessCode(clean);
  return clean;
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 90000, { promptOnUnauthorized = true } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    let response = await fetch(url, { ...withAppAccessHeaders(options), signal: controller.signal });
    if (response.status === 401 && promptOnUnauthorized) {
      const code = requestAppAccessCode();
      if (code) {
        response = await fetch(url, { ...withAppAccessHeaders(options, code), signal: controller.signal });
      }
    }
    return response;
  } catch (error) {
    if (error?.name === "AbortError") {
      const timeoutError = new Error("AI request timeout");
      timeoutError.stage = "timeout";
      throw timeoutError;
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

function formatAIError(error) {
  if (!error) return "AI 服务连接失败 / AI service unavailable";
  const message = typeof error === "string" ? error : String(error.error || error.message || "");
  const stage = typeof error === "object" ? error.stage || "" : "";
  const requestId = typeof error === "object" && error.requestId ? ` 错误编号：${error.requestId}` : "";
  if (stage === "prompt_build") return `AI出题失败：系统提示词构建异常，请检查模板。${requestId}`;
  if (stage === "provider_call") return `AI出题失败：模型服务调用失败，请稍后重试。${requestId}`;
  if (stage === "json_parse") return `AI出题失败：AI返回格式异常，已拦截。请重新生成。${requestId}`;
  if (stage === "schema_validate") return `AI题目结构不完整，请重新生成。${requestId}`;
  if (stage === "rate_limit") return `DeepSeek 请求受限：额度不足或请求过于频繁，请稍后重试或检查 API 额度 / Rate limited${requestId}`;
  if (stage === "auth") return `出题服务未配置授权 / AI key missing${requestId}`;
  if (stage === "network") return `AI出题失败：网络连接异常，请稍后重试。${requestId}`;
  if (stage === "timeout" || message.includes("timeout")) return `AI出题超时，请重新生成。${requestId}`;
  if (message.includes("Server API key is not configured")) return `出题服务未配置授权 / AI key missing${requestId}`;
  if (message.includes("429") || message.includes("Too Many Requests") || message.includes("rate limit") || message.includes("quota")) {
    return `DeepSeek 请求受限：额度不足或请求过于频繁，请稍后重试或检查 API 额度 / Rate limited${requestId}`;
  }
  if (message.includes("UNEXPECTED_EOF_WHILE_READING") || message.includes("EOF occurred")) {
    return `DeepSeek 连接中断，请稍后再试 / DeepSeek connection interrupted${requestId}`;
  }
  if (message.includes("model") || message.includes("reasoning") || message.includes("unsupported")) return `出题模型配置失败：${message}${requestId}`;
  return `AI 出题失败：${message || "请重新生成"}${requestId}`;
}

function simpleHash(value) {
  const text = String(value || "");
  let hash = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

function normalizeAIQuestions(questions, focus) {
  const byChar = Object.fromEntries(getCharacterLibrary().map((item) => [item.char, item]));
  return questions.map((question) => {
    const char = question.char || [...(question.display || question.answer || "")].find((item) => /[\u4e00-\u9fff]/.test(item)) || focus.chars[0] || "日";
    const item = byChar[char] || makeFallbackChar(char);
    return {
      type: question.type || "认读",
      prompt: question.prompt || "读一读",
      display: question.display || char,
      answer: question.answer || "",
      char,
      pinyin: question.pinyin || item.pinyin || PINYIN_MAP[char] || "",
      choices: question.choices?.length ? question.choices : question.type === "拼音" ? makeChoices(char, focus.chars) : undefined,
      reference: question.reference || item.sentence || ""
    };
  });
}

function extractLearningFocus(text) {
  const knownChars = BASE_HANZI_DATA.map((item) => item.char);
  const priorityChars = extractPriorityChars(text);
  const words = extractPriorityWords(text);
  const sentences = extractReadingSentences(text);
  const weakChars = extractWeakChars(text, priorityChars);
  const foundKnownChars = [...new Set([...text].filter((char) => knownChars.includes(char)))];
  const wordChars = words.flatMap((word) => [...word].filter((char) => /[\u4e00-\u9fff]/.test(char)));
  const chars = [...new Set([...priorityChars, ...weakChars, ...wordChars, ...foundKnownChars])].slice(0, 18);
  const fallbackWords = [...new Set(chars.flatMap((char) => getCharacterByChar(char).words || []).filter(isGoodWord))].slice(0, 8);
  return {
    chars: chars.length ? chars : ["日", "月", "水", "火"],
    words: words.length ? words.slice(0, 10) : fallbackWords,
    sentences: sentences.length ? sentences : ["今天的日光很温暖"],
    weakChars: weakChars.length ? weakChars : chars.slice(-2),
    theme: inferTheme(text)
  };
}

function extractPriorityChars(text) {
  const chars = [];
  const add = (value) => {
    [...value].forEach((char) => {
      if (/[\u4e00-\u9fff]/.test(char) && !chars.includes(char)) chars.push(char);
    });
  };

  [...text.matchAll(/（([\u4e00-\u9fff])／([\u4e00-\u9fff])）/g)].forEach((match) => {
    add(match[1]);
    add(match[2]);
  });

  extractSections(text, ["生字", "认读", "易错字", "易混字", "不认识的字", "需要核对的字词"]).forEach((block) => {
    splitChineseItems(block).forEach((item) => {
      if (/^[\u4e00-\u9fff]{1,4}$/.test(item)) add(item);
    });
  });

  return chars.slice(0, 24);
}

function extractPriorityWords(text) {
  const words = [];
  const add = (value) => {
    const word = cleanCandidate(value);
    if (isGoodWord(word) && !words.includes(word)) words.push(word);
  };

  extractSections(text, ["今日词语", "词语积累", "昨日词语", "阅读后生词预测", "生词预测", "组词", "词语"]).forEach((block) => {
    splitChineseItems(block).forEach(add);
  });
  extractFeedbackBlocks(text).forEach((block) => splitChineseItems(block).forEach(add));

  BASE_HANZI_DATA.flatMap((item) => item.words).forEach((word) => {
    if (text.includes(word)) add(word);
  });

  return words.slice(0, 16);
}

function extractReadingSentences(text) {
  const sentences = [];
  const add = (value) => {
    const sentence = cleanSentence(value);
    if (isGoodSentence(sentence) && !sentences.includes(sentence)) sentences.push(sentence);
  };

  extractSections(text, ["短句", "句子", "阅读理解", "原文", "阅读内容"]).forEach((block) => {
    block.split(/[。！？!?\n]/).forEach(add);
  });
  text.split(/[。！？!?\n]/).forEach(add);
  return sentences.slice(0, 8);
}

function extractWeakChars(text, chars) {
  const weak = [];
  const add = (value) => {
    [...value].forEach((char) => {
      if (/[\u4e00-\u9fff]/.test(char) && !weak.includes(char)) weak.push(char);
    });
  };

  extractSections(text, ["通过卡顿发现的生字", "卡顿发现的生字", "易错", "易混", "卡住", "不熟", "复习", "回答错误", "读错"]).forEach((block) => {
    splitChineseItems(block).forEach(add);
  });
  extractFeedbackBlocks(text).forEach((block) => {
    if (/错|卡|不会|不熟|没读出|读不出/.test(block)) splitChineseItems(block).forEach(add);
  });
  chars.forEach((char) => {
    if (text.includes(`易错：${char}`) || text.includes(`易错:${char}`)) add(char);
  });
  return weak.slice(0, 8);
}

function extractFeedbackBlocks(text) {
  return extractSections(text, ["我的反馈", "家长反馈", "反馈", "正确", "错误", "卡顿"]);
}

function extractSections(text, headings) {
  const lines = text.split(/\n+/);
  const blocks = [];
  lines.forEach((line, index) => {
    if (headings.some((heading) => line.includes(heading))) {
      blocks.push(lines.slice(index, index + 8).join("\n"));
    }
  });
  return blocks;
}

function splitChineseItems(block) {
  return block
    .replace(/[，,；;、]/g, "\n")
    .split(/\n+/)
    .map((item) => item.replace(/^[\s\d.、-]+/, "").replace(/^[^：:]{1,12}[：:]/, "").trim())
    .flatMap((item) => item.split(/\s+/))
    .filter(Boolean);
}

function cleanCandidate(value) {
  return String(value || "").replace(/[^\u4e00-\u9fff]/g, "").trim();
}

function isGoodWord(word) {
  const blocked = ["请直接认读", "回答尽量包含", "孩子卡住时", "今日词语", "词语积累", "阅读内容", "短句理解", "生字认读"];
  if (word.endsWith("了") && word.length >= 5) return false;
  return /^[\u4e00-\u9fff]{2,6}$/.test(word) && !blocked.some((item) => word.includes(item));
}

function cleanSentence(value) {
  return String(value || "")
    .replace(/\s+/g, "")
    .replace(/^[\d.、-]+/, "")
    .replace(/^[^：:]{1,10}[：:]/, "")
    .trim();
}

function isGoodSentence(sentence) {
  if (!/[\u4e00-\u9fff]/.test(sentence)) return false;
  if (sentence.length < 5 || sentence.length > 36) return false;
  if (/[、：:《》]/.test(sentence)) return false;
  const blocked = ["请直接认读", "回答尽量包含", "孩子卡住时", "今日重点", "家长审核", "拼音", "组词", "生字", "词语", "易错"];
  return !blocked.some((item) => sentence.includes(item));
}

function inferTheme(text) {
  const storyTitle = text.match(/《([^》]{2,24})》/);
  if (storyTitle) return storyTitle[1];
  const dayTitle = text.match(/#\s*(Day\s*\d+[^#\n]*)/i);
  if (dayTitle) return dayTitle[1].replace(/[｜|].*/, "").trim();
  return "今日练习";
}

function buildQuestions(focus) {
  const byChar = Object.fromEntries(getCharacterLibrary().map((item) => [item.char, item]));
  const charItems = focus.chars.map((char) => byChar[char] || makeFallbackChar(char));
  const weak = focus.weakChars.map((char) => byChar[char] || makeFallbackChar(char));
  const choicePool = [...new Set(charItems.map((item) => item.char))];
  const questions = [];

  charItems.slice(0, 16).forEach((item) => {
    questions.push({
      type: "认读",
      prompt: "读字，说词语",
      display: item.char,
      answer: "",
      char: item.char
    });
  });

  charItems.filter((item) => item.pinyin).slice(0, 8).forEach((item) => {
    questions.push({
      type: "拼音",
      prompt: "看拼音，找汉字",
      display: item.pinyin,
      answer: item.char,
      char: item.char,
      choices: makeChoices(item.char, choicePool)
    });
  });

  (focus.words.length ? focus.words : charItems.flatMap((item) => item.words).slice(0, 8)).slice(0, 12).forEach((word) => {
    questions.push({
      type: "造句",
      prompt: "读词语，说句子",
      display: word,
      answer: makeWordReference(word, focus.sentences),
      char: [...word].find((char) => byChar[char]) || word[0]
    });
  });

  focus.sentences.slice(0, 5).forEach((sentence) => {
    questions.push({
      type: "短句理解",
      prompt: "读句子，说意思",
      display: sentence,
      answer: makeSentenceReference(sentence, focus.theme),
      char: [...sentence].find((char) => byChar[char]) || "日"
    });
  });

  weak.slice(0, 2).forEach((item) => {
    questions.push({
      type: "复习",
      prompt: "复习易错字，组词",
      display: item.char,
      answer: item.words.join("、"),
      char: item.char
    });
  });

  return questions;
}

function makeChoices(answer, pool) {
  const candidates = [...new Set([answer, ...pool, ...BASE_HANZI_DATA.map((item) => item.char)])].filter(Boolean);
  const distractors = candidates.filter((char) => char !== answer).slice(0, 3);
  return shuffle([answer, ...distractors]).slice(0, Math.min(4, candidates.length));
}

function shuffle(items) {
  return [...items].sort((a, b) => a.localeCompare(b, "zh-Hans"));
}

function makeWordReference(word, sentences) {
  const source = sentences.find((sentence) => sentence.includes(word)) || "";
  if (source) return `例句：${source}`;
  const local = BASE_HANZI_DATA.find((item) => item.words?.includes(word) && item.sentence);
  if (local) return `例句：${local.sentence}`;
  return `例句：请用“${word}”说一句完整的话`;
}

function makeSentenceReference(sentence, theme) {
  if (sentence.includes("上课铃响了")) return "参考：上课铃响了，说明要开始上课或回到教室";
  if (sentence.includes("终点")) return "参考：这句话在说谁坚持到了终点";
  if (sentence.includes("骄傲")) return "参考：这句话提醒我们不要骄傲";
  return `参考：这句话和“${theme || "短文阅读"}”有关，说清谁在做什么即可`;
}

function makeFallbackChar(char) {
  const lexical = getChineseLexicalInfo(char);
  const common = COMMON_CHAR_INFO[char];
  const words = lexical?.words?.map((item) => item.word) || common?.[1];
  return {
    char,
    pinyin: lexical?.pinyin || PINYIN_MAP[char] || "",
    meaning: lexical?.meaning || common?.[0] || "",
    words: words || [char],
    sentence: common?.[2] || ""
  };
}

function normalizeChineseText(input) {
  return String(input || "")
    .trim()
    .replace(/^char:/, "")
    .replace(/\s+/g, "");
}

function getChineseLexicalInfo(text) {
  const key = normalizeChineseText(text);
  return CHINESE_LEXICAL_INFO[key] || null;
}

function getDisplayTextFromItem(item) {
  return normalizeChineseText(item?.text || item?.char || item?.character || "");
}

function lookupFromExistingDictionary(text) {
  const key = normalizeChineseText(text);
  const cached = state.dictionaryCache?.[key];
  if (cached?.meaning) {
    return {
      text: key,
      type: key.length === 1 ? "character" : "word",
      pinyin: cached.pinyin || PINYIN_MAP[key] || "",
      meaning: cached.meaning,
      words: normalizeWordExamples(cached.words || []),
      source: ["在线字典缓存"]
    };
  }
  const local = BASE_HANZI_DATA.find((item) => item.char === key);
  if (local?.meaning) {
    return {
      text: key,
      type: "character",
      pinyin: local.pinyin || PINYIN_MAP[key] || "",
      meaning: local.meaning,
      words: normalizeWordExamples(local.words || []),
      source: ["基础识字字库"]
    };
  }
  const common = COMMON_CHAR_INFO[key];
  if (common?.[0]) {
    return {
      text: key,
      type: "character",
      pinyin: PINYIN_MAP[key] || "",
      meaning: common[0],
      words: normalizeWordExamples(common[1] || []),
      source: ["一年级常用字库"]
    };
  }
  return null;
}

function resolveChineseLexicalInfo(text) {
  const key = normalizeChineseText(text);
  if (!key) return null;
  const existing = lookupFromExistingDictionary(key);
  const supplemental = getChineseLexicalInfo(key);
  if (existing && supplemental) {
    return {
      ...existing,
      pinyin: supplemental.pinyin || existing.pinyin,
      meaning: hasRealMeaning(existing.meaning) ? existing.meaning : supplemental.meaning,
      words: resolveWordExamples(supplemental.words, existing.words),
      source: unique([...(existing.source || []), ...(supplemental.source || ["补充词汇库"])])
    };
  }
  return supplemental || existing;
}

function resolveChineseMeaning(text) {
  return resolveChineseLexicalInfo(text)?.meaning || "";
}

function resolveChineseWords(text) {
  return resolveChineseLexicalInfo(text)?.words || [];
}

function resolveWordExamples(primary = [], fallback = []) {
  const combined = [...normalizeWordExamples(primary), ...normalizeWordExamples(fallback)];
  const seen = new Set();
  return combined.filter((item) => {
    const key = normalizeChineseText(item.word);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 3);
}

function normalizeWordExamples(words) {
  return (words || []).map((item) => {
    if (typeof item === "string") return { word: item };
    return { word: item.word || "", pinyin: item.pinyin || "", meaning: item.meaning || "" };
  }).filter((item) => item.word);
}

function getRecognitionHistoryProfile() {
  return globalThis.HELEN_RECOGNITION_HISTORY || {};
}

function initializeHistoricalRecognitionProfile() {
  const profile = getRecognitionHistoryProfile();
  const version = Number(profile.version || 0);
  if (!version || Number(state.recognitionHistoryVersion || 0) >= version) return;
  state.learnerChars ||= {};
  state.wordbook ||= {};
  const snapshot = buildHistoricalRecognitionSnapshot(profile);
  snapshot.forEach((history, char) => {
    const existing = state.learnerChars[char] || {};
    const liveEvidence = getLatestLiveRecognitionEvidence(char, existing);
    const useLiveEvidence = isRecognitionEvidenceNewer(liveEvidence, history.latest, profile);
    const effective = useLiveEvidence ? liveEvidence : history.latest;
    const active = effective.status !== "mastered";
    state.learnerChars[char] = {
      ...existing,
      char,
      historicalStatus: history.latest.status,
      historicalSources: history.sources,
      historicalFoundCount: history.difficultyCount,
      historyOrder: history.latest.historyOrder,
      latestDifficultyOrder: Math.max(
        Number(existing.latestDifficultyOrder || 0),
        ...history.sources.filter((item) => item.status !== "mastered").map((item) => Number(item.historyOrder || 0)),
        effective.status !== "mastered" ? Number(effective.order || effective.historyOrder || 0) : 0
      ),
      source: existing.source || "过往中文阅读反馈",
      selectionReason: existing.selectionReason || "过往真实卡顿记录",
      status: effective.status,
      inCharacterPractice: active,
      effectiveRecognitionSource: useLiveEvidence ? "live" : "history"
    };
    const oldWordbook = state.wordbook[char] || {};
    if (active || Object.keys(oldWordbook).length) {
      state.wordbook[char] = {
        ...oldWordbook,
        char,
        text: char,
        type: "char",
        autoAdded: oldWordbook.autoAdded ?? true,
        addedAt: oldWordbook.addedAt || profile.updatedAt || new Date().toISOString(),
        latestStatus: effective.status,
        mastered: effective.status === "mastered" ? true : Boolean(oldWordbook.mastered),
        count: Math.max(Number(oldWordbook.count || 0), history.difficultyCount),
        sources: oldWordbook.sources?.length ? oldWordbook.sources : history.sources
      };
    }
  });
  state.recognitionHistoryVersion = version;
  state.recognitionHistoryAudit = {
    auditedThrough: profile.auditedThrough || "",
    totalHistoricalCharacters: snapshot.size,
    activeHistoricalCharacters: [...snapshot.keys()].filter((char) => state.learnerChars[char]?.inCharacterPractice).length,
    importedAt: new Date().toISOString()
  };
  saveState();
}

function buildHistoricalRecognitionSnapshot(profile) {
  const snapshot = new Map();
  (profile.chinese?.days || []).forEach((day, index) => {
    const historyOrder = getRecognitionEvidenceOrder(day.dayId, index + 1);
    [
      ["unstable", day.unsure],
      ["unknown", day.unknown],
      ["mastered", day.mastered]
    ].forEach(([status, characters]) => {
      [...new Set([...(characters || "")])].filter(isSingleChineseChar).forEach((char) => {
        const current = snapshot.get(char) || { sources: [], latest: null, difficultyCount: 0 };
        const source = { dayId: day.dayId, status, historyOrder };
        current.sources = mergeHistoricalRecognitionSources(current.sources, source);
        if (status !== "mastered") current.difficultyCount += 1;
        if (!current.latest
          || historyOrder > current.latest.historyOrder
          || (historyOrder === current.latest.historyOrder && recognitionStatusPriority(status) > recognitionStatusPriority(current.latest.status))) {
          current.latest = source;
        }
        snapshot.set(char, current);
      });
    });
  });
  return snapshot;
}

function recognitionStatusPriority(status) {
  if (status === "mastered") return 3;
  if (status === "unknown" || status === "confused") return 2;
  if (status === "unstable" || status === "unsure") return 1;
  return 0;
}

function normalizeRecognitionEvidenceStatus(status) {
  const value = String(status || "").trim().toLowerCase();
  if (["mastered", "掌握", "已掌握", "correct"].includes(value)) return "mastered";
  if (["unknown", "不认识", "错误"].includes(value)) return "unknown";
  if (["confused", "混淆"].includes(value)) return "confused";
  if (["unstable", "unsure", "不熟悉", "有点熟", "迟疑"].includes(value)) return "unstable";
  return "";
}

function getRecognitionEvidenceOrder(value, fallback = 0) {
  const match = String(value || "").match(/(?:day|第)\s*0*(\d+)/i);
  return match ? Number(match[1]) : Number(fallback || 0);
}

function getLatestLiveRecognitionEvidence(char, learner = {}) {
  const candidates = [];
  (learner.recognitionEvidence || []).forEach((item) => {
    const status = normalizeRecognitionEvidenceStatus(item.status);
    if (!status || !["reading_annotation", "recognition_action", "feedback", "completed_reading"].includes(item.sourceType)) return;
    candidates.push({ ...item, status, order: Number(item.order || getRecognitionEvidenceOrder(item.dayId)) });
  });
  (learner.liveSources || []).forEach((item) => {
    const status = normalizeRecognitionEvidenceStatus(item.status);
    if (!status) return;
    candidates.push({
      evidenceId: `reading:${item.dayId || ""}:${item.sectionId || ""}:${status}`,
      status,
      sourceType: "reading_annotation",
      order: getRecognitionEvidenceOrder(item.dayId),
      recordedAt: item.recordedAt || ""
    });
  });
  (learner.feedbackSources || []).forEach((item) => {
    const status = normalizeRecognitionEvidenceStatus(item.status);
    if (!status) return;
    candidates.push({
      evidenceId: `feedback:${item.day || ""}:${status}`,
      status,
      sourceType: "feedback",
      order: getRecognitionEvidenceOrder(item.day),
      recordedAt: item.recordedAt || ""
    });
  });
  const progress = state.chineseRecognition?.items?.[`char:${char}`];
  const progressStatus = normalizeRecognitionEvidenceStatus(progress?.lastResult);
  if (progressStatus && progress?.lastSeenAt && (progressStatus !== "mastered" || Number(progress.masteryCount || 0) >= 2)) {
    candidates.push({
      evidenceId: `recognition:${progress.lastSeenAt}:${progressStatus}`,
      status: progressStatus,
      sourceType: "recognition_action",
      order: Number(learner.liveEvidenceOrder || getRecognitionEvidenceOrder(learner.source)),
      recordedAt: new Date(progress.lastSeenAt).toISOString()
    });
  }
  return candidates.sort(compareRecognitionEvidence).at(-1) || null;
}

function compareRecognitionEvidence(a, b) {
  const orderDifference = Number(a.order || 0) - Number(b.order || 0);
  if (orderDifference) return orderDifference;
  const timeDifference = recognitionEvidenceTime(a) - recognitionEvidenceTime(b);
  if (timeDifference) return timeDifference;
  return recognitionStatusPriority(a.status) - recognitionStatusPriority(b.status);
}

function recognitionEvidenceTime(evidence) {
  const value = Date.parse(evidence?.recordedAt || "");
  return Number.isFinite(value) ? value : 0;
}

function isRecognitionEvidenceNewer(live, history, profile) {
  if (!live || !history) return Boolean(live);
  const liveOrder = Number(live.order || 0);
  const historyOrder = Number(history.historyOrder || 0);
  if (liveOrder && liveOrder !== historyOrder) return liveOrder > historyOrder;
  const profileUpdatedAt = Date.parse(profile.updatedAt || "");
  const liveAt = recognitionEvidenceTime(live);
  if (liveOrder && liveOrder === historyOrder) {
    return liveAt > 0 && (!Number.isFinite(profileUpdatedAt) || liveAt > profileUpdatedAt);
  }
  return liveAt > 0 && (!Number.isFinite(profileUpdatedAt) || liveAt > profileUpdatedAt);
}

function mergeHistoricalRecognitionSources(existing, source) {
  const sources = Array.isArray(existing) ? [...existing] : [];
  const key = `${source.dayId}:${source.status}`;
  if (!sources.some((item) => `${item.dayId}:${item.status}` === key)) sources.push(source);
  return sources.sort((a, b) => Number(a.historyOrder || 0) - Number(b.historyOrder || 0));
}

function mergeLiveRecognitionEvidence(existing, source) {
  const sources = Array.isArray(existing) ? [...existing] : [];
  const evidenceId = source.evidenceId || `${source.sourceType}:${source.recordedAt}:${source.status}`;
  if (!sources.some((item) => item.evidenceId === evidenceId)) sources.push({ ...source, evidenceId });
  return sources.sort(compareRecognitionEvidence).slice(-40);
}

function getCharacterPracticeLibrary() {
  const currentPackChars = new Set((getLatestLearningPack()?.chinese?.characters || [])
    .filter((item) => normalizePackStatus(item.status) !== "mastered")
    .map((item) => item.text));
  return getCharacterLibrary().filter((item) => {
    const learner = state.learnerChars?.[item.char] || {};
    const progress = getChineseProgress(item.char);
    const hasLiveDifficulty = progress.lastResult === "unknown"
      || progress.lastResult === "unsure"
      || ["unknown", "unstable", "confused"].includes(learner.status);
    if (hasLiveDifficulty || currentPackChars.has(item.char)) return true;
    if (progress.masteryCount >= 2 || learner.status === "mastered") return false;
    return learner.inCharacterPractice === true;
  }).sort((a, b) => {
    const priorityDifference = getCharacterPracticePriority(b.char) - getCharacterPracticePriority(a.char);
    if (priorityDifference) return priorityDifference;
    const aScore = getChineseItemWeight(a, getChineseProgress(a.char), state.chineseRecognition?.recentlyShownIds || []);
    const bScore = getChineseItemWeight(b, getChineseProgress(b.char), state.chineseRecognition?.recentlyShownIds || []);
    return bScore - aScore || a.char.localeCompare(b.char, "zh-Hans");
  });
}

function getCharacterPracticePriority(char) {
  const learner = state.learnerChars?.[char] || {};
  const progress = getChineseProgress(char);
  const difficultyCount = Number(learner.historicalFoundCount || 0)
    + Number(progress.unknownCount || 0) * 2
    + Number(progress.unsureCount || 0)
    + Number(learner.foundCount || 0);
  const recencyOrder = Math.max(Number(learner.latestDifficultyOrder || 0), Number(learner.historyOrder || 0));
  const liveSeverity = progress.lastResult === "unknown" || learner.status === "unknown"
    ? 30
    : progress.lastResult === "unsure" || ["unstable", "confused"].includes(learner.status)
      ? 18
      : 0;
  const recentAt = Date.parse(learner.latestFoundAt || "") || Number(progress.lastSeenAt || 0);
  const recentDay = recentAt ? Math.floor(recentAt / 86400000) : 0;
  return difficultyCount * 1000 + recencyOrder * 40 + liveSeverity + recentDay / 100000;
}

function getCharacterLibrary() {
  const byChar = new Map();
  const addItem = (item, source) => {
    if (!item?.char) return;
    const next = { ...item, source };
    const existing = byChar.get(item.char);
    if (!existing) {
      byChar.set(item.char, next);
      return;
    }
    byChar.set(item.char, mergeCharacterItem(existing, next));
  };

  Object.values(state.learnerChars || {}).forEach((item) => addItem(makeLearnerCharItem(item), "learner"));
  (state.latestLearning?.chars || []).forEach((char) => addItem(makeFallbackChar(char), "latest"));
  (state.latestLearning?.charDetails || []).forEach((item) => addItem(makeLearnerCharItem(item), "latest"));
  BASE_HANZI_DATA.forEach((item) => addItem(item, "base"));
  Object.values(state.dictionaryCache || {}).forEach((item) => addItem(makeDictionaryCharItem(item), "dictionary"));
  [...new Set([...PEP_GRADE_ONE_CHARS])].forEach((char) => addItem(makeFallbackChar(char), "pep"));
  [...new Set([...GRADE_ONE_MATH_CHARS])].forEach((char) => addItem(makeFallbackChar(char), "math"));
  return sortByMastery([...byChar.values()]);
}

function makeLearnerCharItem(item) {
  const char = item.character || item.char;
  const local = makeFallbackChar(char);
  return {
    ...local,
    char,
    pinyin: item.pinyin || local.pinyin,
    words: item.words?.length ? item.words : unique([item.commonWord, ...(item.wordGroups || []), ...local.words]).filter(Boolean),
    meaning: item.meaning || local.meaning,
    sentence: item.example || item.sentence || local.sentence,
    status: item.status || "unstable",
    sourceText: item.source || "",
    selectionReason: item.selectionReason || ""
  };
}

function makeDictionaryCharItem(entry) {
  return {
    char: entry.char,
    pinyin: entry.pinyin || "",
    meaning: entry.meaning || "",
    words: entry.words?.length ? entry.words : [entry.char],
    sentence: entry.sentence || ""
  };
}

function sortByMastery(items) {
  return items.sort((a, b) => {
    const aScore = getChineseItemWeight(a, getChineseProgress(a.char), state.chineseRecognition?.recentlyShownIds || []);
    const bScore = getChineseItemWeight(b, getChineseProgress(b.char), state.chineseRecognition?.recentlyShownIds || []);
    if (aScore !== bScore) return bScore - aScore;
    return a.char.localeCompare(b.char, "zh-Hans");
  });
}

function getChineseProgress(char) {
  const id = `char:${char}`;
  state.chineseRecognition ||= { version: 2, items: {}, recentlyShownIds: [] };
  state.chineseRecognition.items ||= {};
  const progress = normalizeProgress(state.chineseRecognition.items[id], id);
  state.chineseRecognition.items[id] = progress;
  return progress;
}

function getChineseItemWeight(item, progress, recentlyShownIds) {
  const id = `char:${item.char}`;
  const learner = state.learnerChars?.[item.char] || {};
  const sourceBoost = Math.max(1, sourcePriority(item.source) / 40);
  const learnerBoost = ["learner", "latest"].includes(item.source) ? 2.5 : 1;
  const unseenBoost = progress.seenCount === 0 ? 3 : 1;
  const masteryFactor = Math.max(0.08, Math.pow(0.55, progress.masteryCount || getMasteryLevel(item.char)));
  const difficultyFactor = 1 + progress.unknownCount * 0.9 + progress.unsureCount * 0.35;
  const recentMistakeBoost = progress.lastResult === "unknown" ? 1.7 : progress.lastResult === "unsure" ? 1.25 : 1;
  const historyFrequencyBoost = 1 + Math.min(4, Number(learner.historicalFoundCount || learner.foundCount || 0)) * 0.45;
  const liveStatusBoost = learner.status === "unknown" ? 2.1 : learner.status === "confused" ? 1.9 : learner.status === "unstable" ? 1.45 : 1;
  const recencyBoost = 1 + Math.min(14, Number(learner.historyOrder || 0)) * 0.035;
  const recentPenalty = recentlyShownIds.includes(id) ? 0.03 : 1;
  return Math.max(0.001, sourceBoost * learnerBoost * unseenBoost * masteryFactor * difficultyFactor * recentMistakeBoost * historyFrequencyBoost * liveStatusBoost * recencyBoost * recentPenalty);
}

function sourcePriority(source) {
  if (source === "learner") return 140;
  if (source === "latest") return 100;
  if (source === "dictionary") return 80;
  if (source === "base") return 40;
  if (source === "math") return 25;
  return 10;
}

function masteryWeight(level) {
  return [0, -20, -45, -80, -130][Math.min(level, 4)] || -130;
}

function getMasteryLevel(char) {
  return state.mastery?.[char]?.level || 0;
}

function mergeCharacterItem(existing, next) {
  return {
    ...existing,
    pinyin: betterValue(existing.pinyin, next.pinyin),
    meaning: betterMeaning(existing.meaning, next.meaning),
    words: next.words?.length && next.words.join("") !== next.char ? next.words : existing.words,
    sentence: betterValue(existing.sentence, next.sentence),
    source: ["learner", "latest"].includes(existing.source) ? existing.source : next.source || existing.source
  };
}

function betterValue(current, incoming) {
  return current || incoming || "";
}

function betterMeaning(current, incoming) {
  const weak = !current
    || current.includes("暂无本地释义")
    || current.includes("结合今天")
    || current.includes("一年级常用字")
    || current.includes("结合学习内容");
  return weak && incoming ? incoming : current;
}

async function hydrateMeaningElement(char, element) {
  const text = normalizeChineseText(char);
  const item = getCharacterByChar(text);
  element.innerHTML = renderMeaningContent(item);
  recordMissingLexicalInfo(text);
}

function hasRealMeaning(value) {
  return Boolean(value)
    && !value.includes("请在字典页")
    && !value.includes("暂无")
    && !value.includes("结合");
}

async function ensureDictionaryEntry(char) {
  if (!isSingleChineseChar(char)) return null;
  state.dictionaryCache ||= {};
  if (state.dictionaryCache[char]?.meaning) return state.dictionaryCache[char];
  const online = await fetchOnlineDictionary(char);
  if (!online?.meaning) return null;
  state.dictionaryCache[char] = online;
  saveState();
  return online;
}

function renderMeaningContent(item, sourceLabel = getSourceLabel(item)) {
  const text = getDisplayTextFromItem(item);
  const lexical = resolveChineseLexicalInfo(text);
  const pinyin = item?.pinyin || lexical?.pinyin || PINYIN_MAP[text] || "";
  const meaning = item?.meaning || lexical?.meaning || makeGenericChineseMeaning(text);
  const sentenceText = item?.sentence || lexical?.sentence || "";
  const sentence = sentenceText ? `<br>例句 / Sentence: ${escapeHtml(displayText(sentenceText))}` : "";
  const lexicalSource = Array.isArray(lexical?.source) ? lexical.source.join("、") : lexical?.source;
  const source = item?.source || lexicalSource || sourceLabel;
  return `
    <strong>${escapeHtml(text)}${pinyin ? ` ${escapeHtml(pinyin)}` : ""}</strong><br>
    ${escapeHtml(displayText(meaning))}
    <small class="source-note">${escapeHtml(source)}</small>
    ${sentence}
  `;
}

function renderWordsContent(item) {
  const text = getDisplayTextFromItem(item);
  const ownWords = normalizeWordExamples(item?.words || []);
  const words = ownWords.length ? ownWords : resolveChineseWords(text);
  if (!words.length) {
    recordMissingLexicalInfo(text);
    return renderGeneratedWordGroups(text);
  }
  return `
    <div class="word-examples">
      ${words.slice(0, 3).map((word) => `
        <span class="word-example-chip">
          <strong>${escapeHtml(word.word)}</strong>
          ${word.meaning ? `<small>${escapeHtml(word.meaning)}</small>` : ""}
        </span>
      `).join("")}
    </div>
  `;
}

function makeGenericChineseMeaning(text) {
  const key = normalizeChineseText(text);
  if (!key) return "常用汉字，可结合词语和句子理解。";
  return key.length === 1
    ? `“${key}”是常用汉字，可结合组词认读和理解。`
    : `“${key}”是练习词语，可结合短句认读和理解。`;
}

function renderGeneratedWordGroups(text) {
  const key = normalizeChineseText(text);
  const groups = key.length === 1
    ? [`${key}字`, `${key}词`, `${key}句`]
    : [key, `${key}练习`, `${key}短句`];
  return `
    <div class="word-examples">
      ${groups.map((word) => `
        <span class="word-example-chip">
          <strong>${escapeHtml(word)}</strong>
        </span>
      `).join("")}
    </div>
  `;
}

function recordMissingLexicalInfo(text) {
  const key = normalizeChineseText(text);
  if (!key) return;
  state.missingLexicalInfo ||= { meanings: [], words: [] };
  if (!resolveChineseMeaning(key) && !state.missingLexicalInfo.meanings.includes(key)) {
    state.missingLexicalInfo.meanings.push(key);
  }
  if (resolveChineseWords(key).length < 3 && !state.missingLexicalInfo.words.includes(key)) {
    state.missingLexicalInfo.words.push(key);
  }
  saveState();
  renderLexicalCheck();
}

function getSourceLabel(item) {
  if (item?.source === "learner") return "今日重点字词";
  if (item?.source === "latest") return "今日练习来源";
  if (item?.source === "dictionary") return "在线字典";
  if (item?.source === "base") return "一年级语文常用字库";
  if (item?.source === "math") return "一年级数学常用字库";
  if (item?.source === "pep") return "人民教育出版社一年级字库";
  return "本地字典来源";
}

function getCharacterByChar(char) {
  return getCharacterLibrary().find((item) => item.char === char) || makeFallbackChar(char);
}

function getCharacterPageSize() {
  return window.matchMedia("(max-width: 620px)").matches ? 6 : 12;
}

function renderFocus(focus) {
  const title = state.focusTitleOverride || focus.theme;
  $("#focusTitle").textContent = title;
  $("#focusItemsInput").value = focusToEditableText(focus);
  renderFocusChips(focus);
}

function focusToEditableText(focus) {
  return [...new Set([
    ...focus.chars,
    ...focus.words,
    ...focus.sentences
  ])].join("\n");
}

function renderFocusChips(focus) {
  $("#focusChips").innerHTML = [
    ...focus.chars,
    ...focus.words,
    ...focus.sentences.slice(0, 4)
  ].map((label) => `<span>${escapeHtml(label)}</span>`).join("");
}

function renderPendingReview() {
  $("#reviewList").classList.add("empty");
  $("#reviewList").textContent = "请先确认今日重点 / Confirm today's focus first.";
}

function renderReview(questions) {
  $("#reviewList").classList.remove("empty");
  const grouped = groupQuestions(questions);
  $("#reviewList").innerHTML = grouped.map((group, index) => `
    <div class="review-item review-group">
      <strong>${index + 1}. ${escapeHtml(group.type)}</strong>
      <div class="review-prompt">${escapeHtml(group.prompt)}${group.sharedAnswer ? ` ${escapeHtml(group.sharedAnswer)}` : ""}</div>
      <div class="review-targets">
        ${group.items.map((item) => `<span>${escapeHtml(reviewDisplay(item))}</span>`).join("")}
      </div>
    </div>
  `).join("");
}

function reviewDisplay(question) {
  if ((question.type === "拼音" || question.type === "语境辨字") && question.choices?.length) {
    return `${question.display}：${question.choices.join(" / ")}`;
  }
  return question.display;
}

function groupQuestions(questions) {
  const map = new Map();
  questions.forEach((question) => {
    const key = `${question.type}__${question.prompt}`;
    if (!map.has(key)) {
      map.set(key, {
        type: question.type,
        prompt: question.prompt,
        sharedAnswer: getSharedInstruction(question),
        items: []
      });
    }
    map.get(key).items.push(question);
  });
  return [...map.values()];
}

function getSharedInstruction(question) {
  if (question.type === "认读") return "";
  if (question.type === "造句") return "点击词语看例句";
  if (question.type === "语境辨字") return "每题只有一个合适的字";
  if (question.type === "短句理解") return "点击句子看参考";
  return "";
}

function confirmFocusItems() {
  const base = state.latestLearning || extractLearningFocus(SAMPLE_TEXT);
  const edited = parseFocusItems($("#focusItemsInput").value, base);
  state.latestLearning = edited;
  const value = edited.theme;
  state.focusTitleOverride = value;
  const latest = state.dailyRecords.at(-1);
  if (!generatedQuestions.length) {
    $("#packStatus").textContent = "今日课程暂未准备好 / Course not ready";
    $("#approveBtn").disabled = true;
    return;
  }
  if (latest) {
    latest.extracted = edited;
    latest.questions = generatedQuestions;
    latest.approved = false;
  }
  saveState();
  renderFocusChips(edited);
  renderReview(generatedQuestions);
  renderCharacters();
  renderDictionary();
  $("#approveBtn").disabled = false;
  $("#focusTitle").textContent = value;
  $("#packStatus").textContent = "今日重点已确认 / Focus confirmed";
}

function parseFocusItems(value, base) {
  const lines = [...new Set(value.split(/\n+/).map((line) => line.trim()).filter(Boolean))];
  const chars = [];
  const words = [];
  const sentences = [];

  lines.forEach((line) => {
    if (/^[\u4e00-\u9fff]$/.test(line)) {
      chars.push(line);
    } else if (isGoodSentence(line)) {
      sentences.push(line);
      [...line].forEach((char) => {
        if (/[\u4e00-\u9fff]/.test(char) && chars.length < 24 && !chars.includes(char)) chars.push(char);
      });
    } else if (isGoodWord(line)) {
      words.push(line);
      [...line].forEach((char) => {
        if (!chars.includes(char)) chars.push(char);
      });
    }
  });

  return {
    ...base,
    chars: chars.length ? chars.slice(0, 24) : base.chars,
    words: words.length ? words.slice(0, 16) : base.words,
    sentences: sentences.length ? sentences.slice(0, 8) : base.sentences,
    weakChars: base.weakChars?.filter((char) => chars.includes(char)) || [],
    theme: base.theme || "今日练习"
  };
}

function approvePractice() {
  approvedQuestions = generatedQuestions;
  currentQuestionIndex = 0;
  const latest = state.dailyRecords.at(-1);
  if (latest) latest.approved = true;
  state.answerPanelsHidden = true;
  saveState();
  applyAnswerPanelVisibility();
  keepLegacyHomePanelsHidden();
  renderQuestion();
}

function toggleAnswerPanel(scope) {
  if (scope === "focus") $("#focusPanel").classList.toggle("answer-hidden");
  if (scope === "review") $("#reviewPanel").classList.toggle("answer-hidden");
  syncAnswerPanelButtons();
  state.answerPanelsHidden = $("#focusPanel").classList.contains("answer-hidden") && $("#reviewPanel").classList.contains("answer-hidden");
  saveState();
}

function applyAnswerPanelVisibility() {
  $("#focusPanel").classList.toggle("answer-hidden", Boolean(state.answerPanelsHidden));
  $("#reviewPanel").classList.toggle("answer-hidden", Boolean(state.answerPanelsHidden));
  syncAnswerPanelButtons();
}

function syncAnswerPanelButtons() {
  syncPanelButton("#focusPanel", "#toggleFocusBtn");
  syncPanelButton("#reviewPanel", "#toggleReviewBtn");
}

function syncPanelButton(panelSelector, buttonSelector) {
  const hidden = $(panelSelector).classList.contains("answer-hidden");
  $(buttonSelector).textContent = hidden ? "展示" : "隐藏";
}

function renderQuestion() {
  const question = approvedQuestions[currentQuestionIndex];
  if (!question) {
    finishPractice();
    return;
  }
  const baseItem = getCharacterByChar(question.char);
  const item = makeQuestionCharacterItem(question, baseItem);
  const isSingleChar = question.display === question.char;
  const revealTarget = isSingleChar ? question.char : item.char;
  const inWordbook = Boolean(state.wordbook[revealTarget]);
  const mainDisplay = renderQuestionMain(question, item, isSingleChar, revealTarget);
  const questionNumber = getQuestionNumber(question, currentQuestionIndex);
  const meaning = question.meaning || item.meaning || resolveChineseMeaning(revealTarget) || makeGenericChineseMeaning(revealTarget);
  $("#questionCard").innerHTML = `
    <div class="question-prompt">
      <span>${escapeHtml(questionNumber)} · ${escapeHtml(question.type)}</span>
      <strong>${escapeHtml(question.prompt)}</strong>
    </div>
    <div class="question-nav-row">
      <button class="arrow-button" data-question-prev="true" type="button" aria-label="上一个">‹</button>
      <div class="question-character-wrap">
        <button class="star question-star" data-star="${escapeHtml(revealTarget)}" type="button" aria-label="加入或移出生字本">${inWordbook ? "★" : "☆"}</button>
        ${mainDisplay}
        <button class="button secondary meaning-under-char" data-detail="${escapeHtml(revealTarget)}" type="button">查看释义</button>
        <button class="button ghost meaning-under-char" data-words="${escapeHtml(revealTarget)}" type="button">组词</button>
      </div>
      <button class="arrow-button" data-question-next="true" type="button" aria-label="下一个">›</button>
    </div>
    <div class="meaning" data-meaning-for="${escapeHtml(revealTarget)}" hidden>
      ${renderMeaningContent({ ...item, meaning })}
    </div>
    <div class="meaning word-panel" data-words-for="${escapeHtml(revealTarget)}" hidden>
      ${renderWordsContent(item)}
    </div>
  `;
}

function makeQuestionCharacterItem(question, baseItem) {
  const wordGroups = Array.isArray(question.wordGroups) ? question.wordGroups : [];
  const words = wordGroups.length
    ? wordGroups.map((word) => typeof word === "string" ? { word } : word)
    : [];
  return {
    ...baseItem,
    char: question.char || baseItem.char,
    pinyin: question.pinyin || baseItem.pinyin || "",
    meaning: question.meaning || baseItem.meaning || "",
    words: words.length ? words : baseItem.words,
    sentence: question.example || question.reference || baseItem.sentence || "",
    source: question.meaning || wordGroups.length ? "AI每日生成" : baseItem.source
  };
}

function renderQuestionMain(question, item, isSingleChar, revealTarget) {
  const pinyin = getQuestionPinyin(question, item);
  if (question.type === "拼音") {
    return `
      <span class="big-char phrase-display pinyin-prompt">${escapeHtml(question.display)}</span>
      ${renderChoices(question)}
      <button class="pinyin" data-pinyin-for="${escapeHtml(revealTarget)}" data-pinyin-speak="${escapeHtml(revealTarget)}" hidden type="button">${escapeHtml(pinyin)}</button>
    `;
  }

  if (question.type === "语境辨字") {
    return `
      <span class="big-char phrase-display context-prompt">${escapeHtml(question.display)}</span>
      ${renderChoices(question)}
      <button class="pinyin" data-pinyin-for="${escapeHtml(revealTarget)}" data-pinyin-speak="${escapeHtml(revealTarget)}" hidden type="button">${escapeHtml(pinyin)}</button>
    `;
  }

  if (question.type === "造句" || question.type === "短句理解") {
    return `
      <button class="big-char phrase-display reference-trigger" data-reference="${escapeHtml(question.answer || "")}" type="button">${escapeHtml(question.display)}</button>
      <div class="reference-answer" hidden>${escapeHtml(question.answer || "")}</div>
      <button class="pinyin" data-pinyin-for="${escapeHtml(revealTarget)}" data-pinyin-speak="${escapeHtml(revealTarget)}" hidden type="button">${escapeHtml(pinyin)}</button>
    `;
  }

  return `
    ${isSingleChar
      ? `<button class="big-char char-reveal" data-reveal="${escapeHtml(revealTarget)}" type="button">${escapeHtml(question.display)}</button>`
      : `<span class="big-char phrase-display">${escapeHtml(question.display)}</span>`}
    <button class="pinyin" data-pinyin-for="${escapeHtml(revealTarget)}" data-pinyin-speak="${escapeHtml(revealTarget)}" hidden type="button">${escapeHtml(pinyin)}</button>
  `;
}

function getQuestionPinyin(question, item) {
  return question.pinyin || item.pinyin || PINYIN_MAP[question.char] || "";
}

function getQuestionNumber(question, index) {
  const order = ["认读", "拼音", "语境辨字", "造句", "复习", "短句理解"];
  const group = Math.max(1, order.indexOf(question.type) + 1);
  const sub = approvedQuestions.slice(0, index + 1).filter((item) => item.type === question.type).length || 1;
  return `${group}.${sub}`;
}

function renderChoices(question) {
  const labels = ["A", "B", "C", "D"];
  return `
    <div class="choice-grid">
      ${(question.choices || [question.answer]).map((choice, index) => `
        <button class="choice-button" data-choice="${escapeHtml(choice)}" type="button">
          <span>${labels[index]}</span>
          <strong>${escapeHtml(choice)}</strong>
        </button>
      `).join("")}
    </div>
  `;
}

function toggleReference(target) {
  const answer = target.parentElement?.querySelector(".reference-answer");
  if (answer) answer.hidden = !answer.hidden;
}

function selectChoice(target) {
  const buttons = [...(target.parentElement?.querySelectorAll(".choice-button") || [])];
  const wasSelected = target.classList.contains("selected");
  buttons.forEach((button) => button.classList.remove("selected"));
  if (!wasSelected) target.classList.add("selected");
}

function moveQuestion(delta) {
  if (!approvedQuestions.length) return;
  currentQuestionIndex = (currentQuestionIndex + delta + approvedQuestions.length) % approvedQuestions.length;
  renderQuestion();
}

function answerCurrent(outcome) {
  const question = approvedQuestions[currentQuestionIndex];
  if (!question) return;
  const isCorrect = outcome === "correct";
  state.attempts[question.char] ||= { correct: 0, wrong: 0, hesitated: 0 };
  if (outcome === "correct") {
    state.attempts[question.char].correct += 1;
    updateChineseRecognitionResult(question.char, "mastered", false);
  } else if (outcome === "hesitated") {
    state.attempts[question.char].hesitated += 1;
    updateLearnerCharFromAnswer(question, "unstable");
    updateChineseRecognitionResult(question.char, "unsure", false);
  } else {
    state.attempts[question.char].wrong += 1;
    addToWordbook(question.char);
    updateLearnerCharFromAnswer(question, "unknown");
    updateChineseRecognitionResult(question.char, "unknown", false);
  }
  if (outcome === "correct") updateLearnerCharFromAnswer(question, "consolidating");
  const latest = state.dailyRecords.at(-1);
  if (latest) latest.results.push({
    char: question.char,
    type: question.type,
    correct: isCorrect,
    outcome,
    display: question.display,
    answer: question.answer,
    at: new Date().toISOString()
  });
  saveState();
  currentQuestionIndex += 1;
  renderQuestion();
  renderWordbook();
}

function updateLearnerCharFromAnswer(question, status) {
  if (!isSingleChineseChar(question.char)) return;
  state.learnerChars ||= {};
  const current = state.learnerChars[question.char] || { char: question.char };
  const now = new Date().toISOString();
  const correctStreak = status === "consolidating" ? (current.correctStreak || 0) + 1 : 0;
  state.learnerChars[question.char] = {
    ...current,
    char: question.char,
    pinyin: question.pinyin || current.pinyin || "",
    words: unique([question.commonWord, ...(question.wordGroups || []), ...(current.words || [])]).slice(0, 5),
    meaning: question.meaning || current.meaning || "",
    sentence: question.example || question.reference || current.sentence || "",
    status,
    lastPracticeAt: now,
    correctCount: (current.correctCount || 0) + (status === "consolidating" ? 1 : 0),
    hesitatedCount: (current.hesitatedCount || 0) + (status === "unstable" ? 1 : 0),
    wrongCount: (current.wrongCount || 0) + (status === "unknown" ? 1 : 0),
    correctStreak
  };
}

function finishPractice() {
  $("#questionCard").innerHTML = "<p>今天完成 / Completed</p><p>错题已同步生字本</p>";
  renderReport();
}

function getCurrentQuestionText() {
  return approvedQuestions[currentQuestionIndex]?.display || "每日练习";
}

function speak(text) {
  if (!("speechSynthesis" in window)) {
    $("#packStatus").textContent = "当前浏览器不支持朗读 / Speech unavailable";
    return;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-CN";
  utterance.rate = 0.82;
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}

function renderCharacters() {
  const library = getCharacterPracticeLibrary();
  const pageSize = getCharacterPageSize();
  const totalPages = Math.max(1, Math.ceil(library.length / pageSize));
  if (characterPage >= totalPages) characterPage = 0;
  const start = characterPage * pageSize;
  const items = library.slice(start, start + pageSize);
  $("#characterSetTitle").textContent = `第 ${characterPage + 1} 组`;
  $("#characterSetMeta").textContent = `共 ${library.length} 字`;
  $("#characterGrid").innerHTML = items.length
    ? items.map(renderCharacterCard).join("")
    : `<article class="surface empty-card">暂无复习字</article>`;
}

function renderCharacterCard(item) {
  const inWordbook = Boolean(state.wordbook[item.char]);
  const masteryLevel = getMasteryLevel(item.char);
  const progress = getChineseProgress(item.char);
  return `
    <article class="character-card">
      <button class="star" data-star="${item.char}" aria-label="加入生字本 Add to Wordbook">${inWordbook ? "★" : "☆"}</button>
      <div class="character-main-row">
        <button class="char-main char-reveal" data-reveal="${item.char}" type="button">${item.char}</button>
        <button class="pinyin" data-pinyin-for="${item.char}" data-pinyin-speak="${item.char}" hidden type="button">${item.pinyin}</button>
      </div>
      <button class="button secondary meaning-under-char" data-detail="${item.char}" type="button">查看释义</button>
      <button class="button ghost meaning-under-char" data-words="${item.char}" type="button">组词</button>
      <div class="meaning" data-meaning-for="${item.char}" hidden>
        ${renderMeaningContent({ ...item, meaning: item.meaning || resolveChineseMeaning(item.char) || makeGenericChineseMeaning(item.char) })}
      </div>
      <div class="meaning word-panel" data-words-for="${item.char}" hidden>
        ${renderWordsContent(item)}
      </div>
      <div class="mini-actions">
        <button class="button warning" data-chinese-char="${item.char}" data-chinese-result="unknown" type="button">不认识</button>
        <button class="button secondary" data-chinese-char="${item.char}" data-chinese-result="unsure" type="button">有点熟</button>
        <button class="button success" data-master-char="${item.char}" type="button">已掌握</button>
        <button class="button ghost" data-chinese-char="${item.char}" data-chinese-result="skipped" type="button">跳过</button>
      </div>
    </article>
  `;
}

function markCharacterMastered(char) {
  state.mastery[char] ||= { level: 0, updatedAt: "" };
  state.mastery[char].level = Math.min(4, state.mastery[char].level + 1);
  state.mastery[char].updatedAt = new Date().toISOString();
  updateChineseRecognitionResult(char, "mastered", false);
  const progress = getChineseProgress(char);
  state.learnerChars ||= {};
  state.learnerChars[char] ||= { char };
  if (progress.masteryCount >= 2) {
    state.learnerChars[char].status = "mastered";
    state.learnerChars[char].inCharacterPractice = false;
    state.learnerChars[char].masteredAt = new Date().toISOString();
  }
  saveState();
  renderCharacters();
}

function updateChineseRecognitionResult(char, result, rerender = true) {
  if (!isSingleChineseChar(char)) return;
  const id = `char:${char}`;
  const now = new Date();
  const pack = getLatestLearningPack();
  state.chineseRecognition ||= { version: 2, items: {}, recentlyShownIds: [] };
  updateRecognitionProgress(state.chineseRecognition.items, id, result);
  state.chineseRecognition.recentlyShownIds = pushRecent(state.chineseRecognition.recentlyShownIds, id);
  state.learnerChars ||= {};
  state.learnerChars[char] ||= { char };
  if (result === "unknown" || result === "unsure") {
    state.learnerChars[char].status = result === "unknown" ? "unknown" : "unstable";
    state.learnerChars[char].inCharacterPractice = true;
    state.learnerChars[char].latestStatus = result;
    state.learnerChars[char].latestFoundAt = now.toISOString();
    state.learnerChars[char].latestDifficultyOrder = Math.max(
      Number(state.learnerChars[char].latestDifficultyOrder || 0),
      getRecognitionEvidenceOrder(pack?.chinese?.lesson?.title || pack?.packId || pack?.date)
    );
    state.learnerChars[char].passiveRecognitionDays = [];
    state.learnerChars[char].recognitionEvidence = mergeLiveRecognitionEvidence(state.learnerChars[char].recognitionEvidence, {
      evidenceId: `recognition_action:${now.getTime()}:${result}`,
      status: result,
      sourceType: "recognition_action",
      order: state.learnerChars[char].latestDifficultyOrder,
      recordedAt: now.toISOString()
    });
  } else if (result === "mastered") {
    state.learnerChars[char].status = "mastered";
    state.learnerChars[char].latestStatus = "mastered";
    state.learnerChars[char].inCharacterPractice = false;
    state.learnerChars[char].masteredAt = now.toISOString();
    state.learnerChars[char].passiveRecognitionDays = [];
    state.learnerChars[char].recognitionEvidence = mergeLiveRecognitionEvidence(state.learnerChars[char].recognitionEvidence, {
      evidenceId: `recognition_action:${now.getTime()}:mastered`,
      status: "mastered",
      sourceType: "recognition_action",
      order: getRecognitionEvidenceOrder(pack?.chinese?.lesson?.title || pack?.packId || pack?.date),
      recordedAt: now.toISOString()
    });
  }
  if (result === "unknown") addToWordbook(char);
  if (rerender) {
    saveState();
    renderCharacters();
    renderWordbook();
  }
}

function bindCardActions() {
  // Event delegation in bindCharacterPractice keeps reveal controls working after refresh.
}

function addToWordbook(char) {
  if (!/^[\u4e00-\u9fff]$/.test(char || "")) return;
  state.wordbook[char] ||= { addedAt: new Date().toISOString(), mastered: false };
  saveState();
}

function toggleWordbook(char) {
  if (!/^[\u4e00-\u9fff]$/.test(char || "")) return;
  if (state.wordbook[char]) {
    delete state.wordbook[char];
  } else {
    state.wordbook[char] = { addedAt: new Date().toISOString(), mastered: false };
  }
  saveState();
}

function rerenderCharacterSurfaces() {
  renderCharacters();
  renderDictionary();
  renderWordbook();
  if (!$("#practiceRunner").hidden && approvedQuestions.length) renderQuestion();
}

function renderWordbook() {
  const entries = Object.entries(state.wordbook || {});
  if (!entries.length) {
    $("#wordbookList").innerHTML = `<article class="surface wordbook-card">还没有生字 / No saved characters yet.</article>`;
    return;
  }
  $("#wordbookList").innerHTML = entries.map(([key, record]) => {
    const text = record.text || record.char || key.replace(/^word:/, "");
    const isChar = isSingleChineseChar(text);
    const item = isChar ? getCharacterByChar(text) : null;
    const days = Math.max(1, Math.ceil((Date.now() - new Date(record.addedAt || Date.now()).getTime()) / 86400000));
    const latestSource = record.sources?.at(-1) || {};
    const statusLine = record.latestStatus ? `<p class="source-note">状态：${escapeHtml(record.latestStatus)} · 出现 ${record.count || 1} 次</p>` : "";
    const sourceLine = latestSource.context ? `<p class="source-note">来源：${escapeHtml(latestSource.day || "反馈")} · ${escapeHtml(latestSource.contextWord || record.contextWord || text)} · ${escapeHtml(latestSource.context)}</p>` : "";
    if (!isChar) {
      return `
        <article class="wordbook-card">
          <button class="char-main" type="button">${escapeHtml(text)}</button>
          <p class="days">进入生字本 ${days} 天 / ${days} day(s) in Wordbook</p>
          ${statusLine}
          ${sourceLine}
          <div class="mini-actions">
            <button class="button success" data-mastered="${escapeHtml(key)}">已掌握</button>
          </div>
        </article>
      `;
    }
    return `
      <article class="wordbook-card">
        <button class="char-main char-reveal" data-reveal="${text}" type="button">${text}</button>
        <button class="pinyin" data-pinyin-for="${text}" data-pinyin-speak="${text}" hidden type="button">${item?.pinyin || ""}</button>
        <p class="days">进入生字本 ${days} 天 / ${days} day(s) in Wordbook</p>
        ${statusLine}
        ${sourceLine}
        <div class="meaning" data-meaning-for="${text}" hidden>
          ${renderMeaningContent({ ...item, meaning: resolveChineseMeaning(text) || item?.meaning || makeGenericChineseMeaning(text) })}
        </div>
        <div class="meaning word-panel" data-words-for="${text}" hidden>
          ${renderWordsContent(item)}
        </div>
        <div class="mini-actions">
          <button class="button secondary" data-detail="${text}">查看释义</button>
          <button class="button ghost" data-words="${text}">组词</button>
          <button class="button success" data-mastered="${escapeHtml(key)}">已掌握</button>
        </div>
      </article>
    `;
  }).join("");
  $$("[data-mastered]").forEach((button) => button.addEventListener("click", () => {
    delete state.wordbook[button.dataset.mastered];
    saveState();
    renderWordbook();
    renderCharacters();
    renderDictionary();
  }));
}

async function renderDictionary() {
  const query = $("#dictionarySearch")?.value?.trim() || "";
  const list = $("#dictionaryList");
  const char = [...query].find((item) => /[\u4e00-\u9fff]/.test(item));

  if (!char) {
    dictionaryLookupToken += 1;
    list.innerHTML = `
      <article class="surface dictionary-empty">
        <strong>输入一个汉字</strong>
        <span>拼音、部首、笔画、释义、组词、例句</span>
      </article>
    `;
    return;
  }

  const token = ++dictionaryLookupToken;
  list.innerHTML = `<article class="surface dictionary-empty">正在查询 / Searching</article>`;

  const local = buildLocalDictionaryEntry(char);
  const online = await fetchOnlineDictionary(char);
  if (token !== dictionaryLookupToken) return;

  list.innerHTML = renderDictionaryDetail(mergeDictionaryEntry(local, online));
}

function buildLocalDictionaryEntry(char) {
  const item = getCharacterByChar(char);
  return {
    char,
    pinyin: item.pinyin || PINYIN_MAP[char] || "",
    radical: RADICAL_MAP[char] || "待补充",
    strokes: STROKE_MAP[char] || "待补充",
    structure: STRUCTURE_MAP[char] || "独体或待补充",
    meaning: item.meaning || "",
    words: item.words?.length ? item.words : [char],
    sentence: item.sentence || "",
    source: "本地字库"
  };
}

async function fetchOnlineDictionary(char) {
  try {
    const response = await fetchWithTimeout(`/api/dictionary?char=${encodeURIComponent(char)}`, {}, 30000);
    if (!response.ok) return null;
    const data = await response.json();
    return data.ok ? data.entry : null;
  } catch {
    return null;
  }
}

function mergeDictionaryEntry(local, online) {
  if (!online) return local;
  return {
    ...local,
    pinyin: local.pinyin || online.pinyin || "",
    radical: local.radical !== "待补充" ? local.radical : online.radical || local.radical,
    strokes: local.strokes !== "待补充" ? local.strokes : online.strokes || local.strokes,
    structure: local.structure !== "独体或待补充" ? local.structure : online.structure || local.structure,
    meaning: online.meaning || local.meaning,
    words: online.words?.length ? online.words : local.words,
    sentence: online.sentence || local.sentence,
    source: online.source ? `${online.source} + 本地校对` : local.source
  };
}

function renderDictionaryDetail(entry) {
  const inWordbook = Boolean(state.wordbook[entry.char]);
  const words = entry.words?.length ? entry.words : [entry.char];
  return `
    <article class="dictionary-detail surface">
      <button class="star" data-star="${escapeHtml(entry.char)}" aria-label="加入或移出生字本">${inWordbook ? "★" : "☆"}</button>
      <div class="dictionary-hero">
        <button class="char-main char-reveal" data-reveal="${escapeHtml(entry.char)}" type="button">${escapeHtml(entry.char)}</button>
        <button class="pinyin" data-pinyin-for="${escapeHtml(entry.char)}" data-pinyin-speak="${escapeHtml(entry.char)}" hidden type="button">${escapeHtml(entry.pinyin || "")}</button>
      </div>
      <div class="dictionary-facts">
        <span>部首 <strong>${escapeHtml(entry.radical || "待补充")}</strong></span>
        <span>笔画 <strong>${escapeHtml(entry.strokes || "待补充")}</strong></span>
        <span>结构 <strong>${escapeHtml(entry.structure || "待补充")}</strong></span>
        <span>来源 <strong>${escapeHtml(entry.source || "本地字库")}</strong></span>
      </div>
      <section class="dictionary-section">
        <h2>释义</h2>
        <p>${escapeHtml(displayText(entry.meaning || makeGenericChineseMeaning(entry.char)))}</p>
      </section>
      <section class="dictionary-section">
        <h2>组词</h2>
        <div class="review-targets">${words.map((word) => `<span>${escapeHtml(word)}</span>`).join("")}</div>
      </section>
      <section class="dictionary-section">
        <h2>例句</h2>
        <p>${escapeHtml(displayText(entry.sentence || `请用“${entry.char}”说一句话`))}</p>
      </section>
    </article>
  `;
}

function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function isToday(iso, key = todayKey()) {
  return iso ? todayKey(new Date(iso)) === key : false;
}

function buildTodayReport() {
  const date = todayKey();
  const records = state.dailyRecords.filter((record) => isToday(record.date, date));
  const answers = records.flatMap((record) => record.results || []);
  const correct = answers.filter((item) => item.correct).length;
  const wrong = answers.filter((item) => !item.correct);
  const focusChars = [...new Set(records.flatMap((record) => record.extracted?.chars || []))];
  const focusWords = [...new Set(records.flatMap((record) => record.extracted?.words || []))];
  const themes = [...new Set(records.map((record) => record.extracted?.theme).filter(Boolean))];
  const newWordbook = Object.entries(state.wordbook)
    .filter(([, value]) => isToday(value.addedAt, date))
    .map(([char]) => char);

  return {
    date,
    generatedAt: new Date().toISOString(),
    practiceCount: records.length,
    approvedCount: records.filter((record) => record.approved).length,
    questionCount: records.reduce((sum, record) => sum + (record.questions?.length || 0), 0),
    answeredCount: answers.length,
    correctCount: correct,
    wrongCount: wrong.length,
    accuracy: answers.length ? Math.round((correct / answers.length) * 100) : null,
    themes,
    focusChars,
    focusWords,
    wrongChars: [...new Set(wrong.map((item) => item.char).filter(Boolean))],
    newWordbook,
    sourceCount: records.filter((record) => /^https?:/.test(record.source)).length
  };
}

function renderReport(force = false) {
  if (!force) {
    if (state.latestFeedbackSnapshot) {
      renderFeedbackSnapshotPreview({ payload: state.latestFeedbackSnapshot });
    } else if ($("#reportPanel")) {
      $("#reportPanel").textContent = "随时都可以生成，会自动汇总三颗星球的当前进度。";
    }
    renderParentProgressPanel();
    renderLexicalCheck();
    return;
  }
  renderCurrentFeedbackSnapshot();
  return;
  const report = buildTodayReport();
  if (!force && report.answeredCount === 0) return;
  $("#reportPanel").innerHTML = `
    <div class="report-block">
      <strong>${report.date}</strong>
      <p>生成 ${report.practiceCount} 次 · 确认 ${report.approvedCount} 次 · ${report.questionCount} 题</p>
      <p>完成 ${report.answeredCount} 题 · 正确 ${report.correctCount} · 错误 ${report.wrongCount} · 正确率 ${report.accuracy === null ? "暂无" : `${report.accuracy}%`}</p>
      <p>主题 ${report.themes.length ? report.themes.join("、") : "暂无"}</p>
      <p>重点字 ${report.focusChars.length ? report.focusChars.join("、") : "暂无"}</p>
      <p>重点词 ${report.focusWords.length ? report.focusWords.join("、") : "暂无"}</p>
      <p>错题字 ${report.wrongChars.length ? report.wrongChars.join("、") : "暂无"}</p>
      <p>新生字本 ${report.newWordbook.length ? report.newWordbook.join("、") : "暂无"}</p>
      <p>链接来源 ${report.sourceCount} 条</p>
    </div>
  `;
  renderLexicalCheck();
}

function renderParentProgressPanel() {
  const panel = $("#parentProgressPanel");
  if (!panel) return;
  const pack = getSelectedLearningPack();
  if (!pack) {
    panel.textContent = "今日课程暂未准备好。";
    return;
  }
  const progress = getCourseProgress(pack.packId);
  const lines = ["chinese", "english", "art"].map((course) => {
    const coursePack = getActivePackForCourse(course) || pack;
    const courseProgress = course === "english" ? getCourseProgress(coursePack.packId) : progress;
    const status = getPlanetStatus(course, coursePack);
    const pending = countPendingActivities(course, coursePack, courseProgress);
    return `<div class="parent-progress-line"><strong>${escapeHtml(courseLabel(course))}</strong><span>${escapeHtml(status.hasCourse ? `${pending.completed}/${pending.total}` : "这一天未安排")}</span><em>${escapeHtml(status.progress)}</em></div>`;
  }).join("");
  panel.innerHTML = `
    <div class="parent-progress-date">${escapeHtml(pack.date)} · ${escapeHtml(familyFacingPackTitle(pack.title))}</div>
    ${lines}
    ${renderDateSwitcher()}
  `;
}

function analyzeChineseLexicalCoverage() {
  const items = getCharacterLibrary().filter((item) => isSingleChineseChar(item.char));
  const missingMeanings = items.filter((item) => !resolveChineseMeaning(item.char));
  const missingWordExamples = items.filter((item) => resolveChineseWords(item.char).length < 3);
  return {
    total: items.length,
    meaningCount: items.length - missingMeanings.length,
    missingMeaningCount: missingMeanings.length,
    wordsCount: items.length - missingWordExamples.length,
    missingWordsCount: missingWordExamples.length,
    missingMeanings: missingMeanings.map((item) => item.char),
    missingWordExamples: missingWordExamples.map((item) => item.char)
  };
}

function renderLexicalCheck() {
  const panel = $("#lexicalCheckPanel");
  if (!panel) return;
  const coverage = analyzeChineseLexicalCoverage();
  const missingMeaningPreview = coverage.missingMeanings.slice(0, 20).join("、") || "暂无";
  const missingWordsPreview = coverage.missingWordExamples.slice(0, 20).join("、") || "暂无";
  panel.innerHTML = `
    <div class="report-block lexical-check">
      <p>当前字库总数：${coverage.total}</p>
      <p>已有释义：${coverage.meaningCount} · 缺失释义：${coverage.missingMeaningCount}</p>
      <p>已有3个组词：${coverage.wordsCount} · 组词不足3个：${coverage.missingWordsCount}</p>
      <p>缺失释义前20个：${escapeHtml(missingMeaningPreview)}</p>
      <p>组词不足前20个：${escapeHtml(missingWordsPreview)}</p>
    </div>
  `;
}

function showLastPractice() {
  const pack = getLatestLearningPack();
  if (!pack) {
    $("#packStatus").textContent = "还没有导入课程 / No previous pack";
    return;
  }
  state.latestLearning = focusFromLearningPack(pack);
  state.focusTitleOverride = familyFacingPackTitle(pack.title);
  saveState();
  const questions = questionsFromLearningPack(pack);
  generatedQuestions = questions;
  renderFocus(state.latestLearning);
  renderReview(questions);
  renderLearningPackSuccess(pack, { added: 0, updated: 0, unchanged: collectLearningPackTargets(pack).length, repeat: true });
  renderCharacters();
  renderDictionary();
  $("#approveBtn").disabled = false;
  $("#regenerateBtn").disabled = false;
  $("#packStatus").textContent = "已显示上次课程 / Last pack loaded";
}

function stripHtml(html) {
  const template = document.createElement("template");
  template.innerHTML = html;
  return template.content.textContent.replace(/\s+/g, " ").trim();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function displayText(value) {
  return String(value || "").replace(/[。.]$/g, "");
}
