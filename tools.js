/* 货架唯一维护文件：改这里即可增删工具、替换联盟链接。
 * AFFILIATE_MAP 的键对应每条工具的 affKey；值留空则显示官网，填入你的推广链接后自动生效。
 * 未取得平台联盟资格前请留空，不要填写他人推广码。 */
window.AFFILIATE_MAP = {
  kling: "",
  jimeng: "",
  hailuo: "",
  runway: "",
  midjourney: "",
  elevenlabs: "",
  suno: "",
  capcut: ""
};

window.TOOLS = [
  {
    cat: "剧本与分镜",
    name: "文本大模型工作台（DeepSeek / 豆包 / Kimi 等）",
    badge: "低成本",
    desc: "用于梗概、分集大纲、人物小传、分镜表初稿与台词打磨，先出结构再进画面生成。",
    tip: "分镜表固定列：镜号 / 景别 / 机位 / 画面 / 台词 / 时长 / 备注。每轮只改一个维度，方便回退和复用。",
    tags: ["剧本", "分镜", "大纲", "台词"],
    url: "https://www.deepseek.com",
    affKey: ""
  },
  {
    cat: "定妆与角色一致性",
    name: "可灵 AI · 角色定妆与首尾帧",
    badge: "主力",
    desc: "用定妆照做角色基准，配合首尾帧控制镜头起止画面，适合需要跨镜头保持人物一致的短剧。",
    tip: "先定一张正面定妆基准照，同角色所有镜头复用同一描述词；服装、发型、光线写进固定前缀，不要每镜重写。",
    tags: ["定妆", "一致性", "首尾帧", "换脸"],
    url: "https://klingai.com",
    affKey: "kling"
  },
  {
    cat: "定妆与角色一致性",
    name: "Midjourney · 概念与定妆基准图",
    badge: "参考",
    desc: "适合开机前做角色定妆概念、场景气氛图与色调参考，给后续视频生成统一视觉锚点。",
    tip: "先锁色调与光线词，再换人物特征；定稿图归档成「角色资产包」，避免不同集之间风格漂移。",
    tags: ["定妆照", "概念图", "色调"],
    url: "https://www.midjourney.com",
    affKey: "midjourney"
  },
  {
    cat: "视频生成",
    name: "即梦 AI",
    badge: "主力",
    desc: "图生视频、文生视频与本地化素材联动，适合对镜头的口型、动作幅度做快速试错。",
    tip: "先用低分辨率短片段试动作，确认运镜和表演后再出正式长度；单镜头时长越短越容易稳定。",
    tags: ["图生视频", "文生视频", "运镜"],
    url: "https://jimeng.jianying.com",
    affKey: "jimeng"
  },
  {
    cat: "视频生成",
    name: "海螺 AI",
    badge: "备选",
    desc: "人物微表情与肢体动作的备选生成通道，同一分镜可多平台对比后择优。",
    tip: "同一个镜头别只押一个平台：保留分镜描述词，用两三个平台各出一版再挑，成本可控、成片更稳。",
    tags: ["动作", "表情", "备选"],
    url: "https://hailuoai.video",
    affKey: "hailuo"
  },
  {
    cat: "视频生成",
    name: "Runway",
    badge: "进阶",
    desc: "偏专业后期的生成与局部编辑能力，适合需要精细控制画面或做镜头延展的场景。",
    tip: "涉及订阅与按量计费时，先做小样核算单次成本；批量任务一律先预演、确认消耗后再跑。",
    tags: ["局部编辑", "镜头延展", "后期"],
    url: "https://runwayml.com",
    affKey: "runway"
  },
  {
    cat: "配音与音频",
    name: "ElevenLabs · 语音合成",
    badge: "备选",
    desc: "多语种与情绪化配音，适合试配、多版本台词对比与外语片段。",
    tip: "中文短剧优先对比国内 TTS 的自然度与口型同步；定稿后保留音色 ID 与语速参数，续集沿用。",
    tags: ["配音", "TTS", "音色"],
    url: "https://elevenlabs.io",
    affKey: "elevenlabs"
  },
  {
    cat: "配音与音频",
    name: "Suno · 配乐草案",
    badge: "注意授权",
    desc: "快速生成氛围与情绪配乐草案，用于预演节奏和审片沟通。",
    tip: "商用前务必核对当前套餐的商用授权条款并留存凭证；正式上线前建议复核版权风险。",
    tags: ["配乐", "BGM", "版权"],
    url: "https://suno.com",
    affKey: "suno"
  },
  {
    cat: "剪辑与交付",
    name: "剪映专业版",
    badge: "粗剪首选",
    desc: "适合粗剪、字幕手调、节奏卡点与成片包装，上手快、和主流短视频平台适配好。",
    tip: "本机实测：剪映无官方自动化接口，草稿核心文件加密，不能直接脚本改草稿；批量工序请交给 ffmpeg。",
    tags: ["剪辑", "字幕", "粗剪"],
    url: "https://www.capcut.cn",
    affKey: "capcut"
  },
  {
    cat: "剪辑与交付",
    name: "ffmpeg · 本地批处理与交付",
    badge: "必备",
    desc: "批量烧录中文字幕、统一响度、转码与拼接，命令可复现，适合交付前的最后一道工序。",
    tip: "macOS 上 libass 读不到 PingFang 的 ttc，中文字幕建议用 Hiragino Sans GB 并传 fontsdir=/System/Library/Fonts；详见资料包 02。",
    tags: ["ffmpeg", "字幕烧录", "响度", "转码"],
    url: "https://ffmpeg.org",
    affKey: ""
  },
  {
    cat: "合规与流程",
    name: "AI 生成内容标识与授权清单",
    badge: "发布前必查",
    desc: "核对生成内容标识、数字人直播规范、素材与音乐授权、平台规则，避免上线后返工。",
    tip: "每条成片留一份制作记录：用了哪些模型、哪些素材、是否已获商用授权、是否已做显著标识。",
    tags: ["合规", "标识", "版权", "直播"],
    url: "docs/04-合规与避坑清单.md",
    affKey: ""
  },
  {
    cat: "合规与流程",
    name: "额度与成本管理原则",
    badge: "防翻车",
    desc: "把「先估消耗、再看余额、确认后执行」固化为流程，批量任务只允许带确认开关的脚本运行。",
    tip: "会员额度与官方 CLI 常共用同一池；批量换脸、批量生视频前先跑 dry-run 预演并打印预估消耗。",
    tags: ["额度", "灵感值", "成本", "批量"],
    url: "docs/03-AI工具选型与额度管理.md",
    affKey: ""
  }
];

window.KITS = [
  { num: "01 / SOP", title: "短剧 AI 制作流程检查表", desc: "从剧本到成片交付的 7 个阶段与回退点", file: "docs/01-短剧AI制作SOP.md" },
  { num: "02 / 命令", title: "ffmpeg 中文字幕与交付命令清单", desc: "macOS 实测可用参数、字体坑与响度统一", file: "docs/02-ffmpeg中文字幕与交付命令清单.md" },
  { num: "03 / 选型", title: "AI 工具选型与额度管理", desc: "按镜头场景选工具，批量任务先估消耗", file: "docs/03-AI工具选型与额度管理.md" },
  { num: "04 / 合规", title: "合规与避坑清单", desc: "生成内容标识、商用授权与平台规则自查", file: "docs/04-合规与避坑清单.md" }
];
