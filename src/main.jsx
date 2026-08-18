import React from "react";
import { createRoot } from "react-dom/client";
import { ArrowLeft, ArrowUp, ChevronLeft, ChevronRight, Heart, Mail, Maximize2, MessageCircle, Pause, Play, UserRound } from "lucide-react";
import AccordionGallery from "./AccordionGallery";
import Lightfall from "./Lightfall";
import "./styles.css";

const navItems = ["About Me", "Core Tags"];
const materialAsset = (fileName) => `/assets/project-materials/${fileName}`;

const coreTagSlides = [
  {
    eyebrow: "Content Creator",
    title: "内容创作者",
    text: "覆盖图文、短视频、活动传播、企业项目传播等不同内容形态。",
  },
  {
    eyebrow: "Multi-platform Operator",
    title: "多平台运营者",
    text: "实际接触并独立运营过抖音、小红书、微信公众号等平台",
  },
  {
    eyebrow: "AI-powered Creator",
    title: "AI协同创作者",
    text: "把AI融入选题、文案、视觉和内容批量生产流程。",
  },
];

const projects = [
  {
    id: "P-01",
    title: "Skyline Notes",
    tag: "Travel UI",
    desc: "A diary-style city route page with soft cards and dreamy sky moments.",
    detail:
      "围绕轻旅行与日常记录设计的目的地页面，强调浏览节奏、图片氛围和低压力的信息阅读。",
    highlights: ["手绘天空背景系统", "玻璃拟态信息卡", "目的地浏览与收藏动线"],
    theme: "project-a",
  },
  {
    id: "P-02",
    title: "Cloud Market",
    tag: "Lifestyle",
    desc: "A calm collection page for handpicked daily objects and tiny stories.",
    detail:
      "把生活物件、随手拍和简短备注组合成轻盈的内容流，适合个人主页中的作品展示。",
    highlights: ["模块化图片卡片", "柔和 hover 反馈", "适配宽屏展示"],
    theme: "project-b",
  },
  {
    id: "P-03",
    title: "Picnic Planner",
    tag: "Interaction",
    desc: "A playful planner for casual weekends, tiny trips, and picnic lists.",
    detail:
      "用更亲切的界面语言处理计划、清单和时间安排，让工具感变得轻松而不商务。",
    highlights: ["状态切换动画", "清单式信息组织", "轻量任务入口"],
    theme: "project-c",
  },
  {
    id: "P-04",
    title: "Postcard Room",
    tag: "Gallery",
    desc: "A postcard wall for visual memories, snapshots, and destination tags.",
    detail:
      "以大图卡片承载作品图片和主题标签，适合继续扩展成作品详情页或影像集。",
    highlights: ["大卡片视觉优先", "独立详情内容", "可延展作品图库"],
    theme: "project-d",
  },
];

const abilityCards = [
  {
    no: "01",
    title: "内容策划",
    text: "选题策划 / 文案撰写 / 标题优化 / 内容排期 / 活动推文 / 短视频脚本",
    className: "stack-purple",
  },
  {
    no: "02",
    title: "平台运营",
    text: "抖音 / 小红书 / 微信公众号 / 视频号 / 快手 / 评论维护",
    className: "stack-rose",
  },
  {
    no: "03",
    title: "视觉制作",
    text: "剪映 / 视频剪辑 / 字幕制作 / 封面设计 / 海报制作 / 图文排版",
    className: "stack-blue",
  },
  {
    no: "04",
    title: "AI 辅助",
    text: "GPT / 豆包 / AI 选题发散 / AI 脚本优化 / AI 文案润色 / AI 图片辅助",
    className: "stack-peach",
  },
];

const portfolioProjects = [
  {
    id: "P-01",
    slug: "short-video",
    title: "短视频账号运营案例",
    label: "Short Video Operation",
    tag: "Operation Case",
    desc: "把我在商业账号和个人账号里做过的短视频工作放在一起，记录从制作、发布到复盘的过程。",
    detail:
      "这是我做短视频时留下的一组记录：有商业账号的日常内容，也有个人账号的试错。内容从脚本、剪辑到发布后回看数据，都是我实际参与过的环节。",
    badges: ["月增粉7000+", "最高播放32w+", "私域200+"],
    coverTiles: ["账号主页", "视频封面", "数据后台"],
    coverImages: [
      materialAsset("p01-cover-account.jpeg"),
      materialAsset("p01-cover-video.jpeg"),
      materialAsset("p01-cover-data.jpeg"),
    ],
    meta: [
      ["Project Type", "Short Video Operation"],
      ["Role", "Video Editing / Publishing / Data Observation"],
      ["Output", "Video Content / Cover Design / Community Growth"],
    ],
    metrics: [
      ["7000+", "月增长粉丝"],
      ["4.4w+", "累计获赞"],
      ["32w+", "单条最高播放"],
      ["200+", "私域社群用户"],
      ["40w+", "个人账号最高曝光"],
    ],
    anchors: [
      ["overview", "Overview"],
      ["process", "Process"],
      ["output", "Output"],
      ["summary", "Summary"],
    ],
    role:
      "内容理解 / 脚本拆解 / 配音录制 / 视频剪辑 / 字幕制作 / 封面设计 / 发布运营 / 数据观察 / 用户沉淀",
    background:
      "这组内容来自两种不同的抖音实践。商业账号让我熟悉一条视频从任务到上线的协作节奏；个人账号则更像自己的小实验田，可以慢慢试选题、看反馈。",
    process: ["内容理解", "脚本拆解", "配音录制", "视频剪辑", "字幕制作", "封面设计", "标题优化", "发布运营", "数据观察", "用户沉淀"],
    summary:
      "这个项目让我持续练习短视频从内容理解、制作到发布后的完整流程。做内容时，我会反复看标题和封面是否准确，节奏会不会拖，发布后也会回来看用户反馈，再调整下一条的做法。商业账号和个人账号的经历，也让我更熟悉不同内容场景下的表达节奏。",
    gallery: [
      ["商业账号主页截图", "账号定位、内容矩阵与持续运营痕迹。", materialAsset("p01-gallery-account.jpeg")],
      ["最高播放视频截图", "内容包装与平台传播峰值。", materialAsset("p01-gallery-video.jpeg")],
      ["剪辑时间线截图", "从素材到成片的完整制作过程。", materialAsset("p01-gallery-timeline.png")],
      ["封面截图", "封面视觉与标题信息的包装能力。", materialAsset("p01-gallery-cover.jpeg")],
      ["私域社群截图", "用户沉淀与社群承接结果，隐私信息需打码。", materialAsset("p01-gallery-community.jpeg")],
      ["个人抖音主页截图", "独立内容测试与持续发布能力。", materialAsset("p01-gallery-personal-home.jpeg")],
      ["个人高曝光作品截图", "自然流量下的选题与平台反馈。", materialAsset("p01-gallery-personal-viral.jpeg")],
    ],
    theme: "project-a",
  },
  {
    id: "P-02",
    slug: "brand-content",
    title: "企业内容运营与活动传播",
    label: "Brand Content Operation",
    tag: "Brand Case",
    desc: "参与产业园项目传播，做过活动预热、现场拍摄、公众号与短视频平台内容支持，也负责整理会后的素材。",
    detail:
      "这是一次跟着活动节奏往前走的内容工作：前期准备宣传信息，现场补拍素材，结束后再把零散内容整理成能继续使用的记录。",
    badges: ["活动前中后传播", "多平台发布", "素材归档"],
    coverTiles: ["活动海报", "公众号推文", "现场照片"],
    coverImages: [
      materialAsset("p02-cover-poster.png"),
      materialAsset("p02-cover-article.jpeg"),
      materialAsset("p02-cover-event.jpeg"),
    ],
    meta: [
      ["Project Type", "Brand Content Operation"],
      ["Role", "Content Support / Event Communication"],
      ["Output", "Poster / Article / Video Account / Event Recap"],
      ["Method", "活动前预热 → 活动中采集 → 活动后传播"],
    ],
    anchors: [
      ["overview", "Overview"],
      ["timeline", "Timeline"],
      ["materials", "Materials"],
      ["summary", "Summary"],
    ],
    background:
      "项目围绕湾区影视文化出海产业园的日常传播展开。我主要参与活动宣传和内容整理，也在这个过程中慢慢理解企业内容为什么需要前、中、后接得上。",
    role:
      "活动方案撰写 / 内容素材整理 / 公众号内容支持 / 视频号内容支持 / 活动预热宣传 / 现场拍摄 / 会后传播 / 数据整理",
    timeline: [
      ["活动前｜预热宣传", ["活动方案撰写", "活动信息整理", "海报 / 推文 / 报名文案", "公众号 / 视频号 / 朋友圈内容准备"]],
      ["活动中｜素材采集", ["现场照片", "视频素材", "关键环节记录", "活动流程支持"]],
      ["活动后｜成果输出", ["成果推文", "素材归档", "数据整理", "后续宣传复用"]],
    ],
    gallery: [
      ["公众号推文截图", "企业内容口径与图文发布支持。", materialAsset("p02-cover-article.jpeg")],
      ["抖音号截图", "短视频平台的内容发布与传播适配。", materialAsset("p02-gallery-douyin.png")],
      ["活动现场照片", "现场素材采集与关键环节记录。", materialAsset("p02-cover-event.jpeg")],
      ["小红书笔记截图", "活动信息在生活方式平台的内容转译与二次传播。", materialAsset("p02-gallery-xiaohongshu.jpeg")],
      ["素材归档与会后复盘截图", "内容资产归档、结果整理与后续复用能力。", materialAsset("p02-gallery-archive.jpeg")],
    ],
    summary:
      "这次经历让我发现，企业内容不是发完一条就结束。前期说清楚活动，中间把现场留下来，后期再整理成推文或素材包，整个过程接起来，内容才不会散掉。",
    theme: "project-b",
  },
  {
    id: "P-03",
    slug: "ai-workflow",
    title: "AI辅助内容运营工作流Demo",
    label: "AI 内容运营工作流",
    tag: "练习案例",
    desc: "从公开内容里挑样本做拆解，再把评论区、选题和 AI 辅助写作，慢慢整理成一套自己的练习流程。",
    detail:
      "这是一次基于公开样本的练习。我把刷到的内容现象、评论区的问题和自己想做的选题记在一起，再让 AI 帮忙搭个初稿；哪些能留、哪些要改，最后还是自己一条条看。",
    badges: ["公开案例拆解", "选题策划", "AI提效"],
    coverTiles: ["工作流图", "选题库", "评论区整理"],
    coverImages: [
      materialAsset("p03-cover-workflow.png"),
      materialAsset("p03-cover-topic-bank.png"),
      materialAsset("p03-cover-comments.png"),
    ],
    demoNote: "ⓘ 练习案例 · 基于公开内容整理，不代表本人参与原账号运营，也不代表内容已经发布。",
    meta: [
      ["项目类型", "内容运营练习"],
      ["个人角色", "内容策划 / AI 协作流程"],
      ["主要产出", "案例拆解 / 选题库 / 文案初稿 / 内容排期"],
      ["使用工具", "ChatGPT / Excel / Notion / 飞书文档"],
    ],
    anchors: [
      ["overview", "概览"],
      ["breakdown", "拆解"],
      ["workflow", "工作流"],
      ["summary", "小结"],
    ],
    background:
      "我平时刷内容时会随手记下：这条为什么让我点进去，评论区又在问什么。这个练习就从这些零散笔记出发，试着把它们整理成选题，再看看 AI 能在哪些环节搭把手。",
    role:
      "挑公开案例 / 记标题和评论区 / 从评论挖掘用户需求 / 建立选题库 / 聚类、扩展、初稿 / 人工优化",
    tabs: [
      {
        title: "爆款拆解",
        body: "从标题、开头、封面到评论区，看看一条内容到底哪里让人愿意停下来。",
        images: [["公开案例截图", "分析对象来自公开平台样本。", materialAsset("p03-breakdown-sample.png")]],
      },
      {
        title: "用户需求",
        body: "把评论区里反复出现的问题记下来，看看大家在意什么、还想看什么。",
        images: [["评论区需求提炼表", "我会从评论里找用户真实想看的内容。", materialAsset("p03-user-needs.png")]],
      },
      {
        title: "选题策划",
        body: "把零散观察写进选题库，顺手试试不同标题、角度和发布节奏。",
        images: [["选题策划表", "我把观察结果转成可以发布的选题方向。", materialAsset("p03-topic-planning.png")]],
      },
    ],
    workflow: ["挑公开案例", "记标题 / 封面 / 评论区", "圈出大家常问的问题", "把内容角度分个类", "用 AI 多试几个选题", "自己挑一挑、改一改", "写标题 / 文案 / 脚本", "试着排个发布顺序", "先想好要看什么反馈"],
    workflowEvidence: [["流程材料", "AI 只是帮我提高整理效率，最后仍然需要人工判断。", materialAsset("p03-workflow-material.png")]],
    summary:
      "这部分更像是我给自己做的一次内容练习。AI 可以帮我把资料先理顺，也能在没想法的时候给一点方向；但哪些内容真的能用、说出来像不像正常人说话，最后还是要自己一遍遍看、一点点改。",
    theme: "project-c",
  },
  {
    id: "P-04",
    slug: "creative-exploration",
    title: "AI视觉创作与五行IP内容策划",
    label: "Creative Exploration",
    tag: "Personal Exploration",
    desc: "围绕 AI 影像、五行 IP 和小红书内容方向做的一些个人创作练习。",
    detail:
      "这里放的是我课余时间做的创意尝试：从一张图的氛围开始，慢慢延展到人物、场景和适合发布的内容方向。",
    badges: ["AIGC视觉", "文化IP", "内容策划"],
    coverTiles: ["AI影像", "五行角色", "色彩风格板"],
    coverImages: [
      materialAsset("p04-cover-ai.png"),
      materialAsset("p04-cover-ip.png"),
      materialAsset("p04-cover-style.png"),
    ],
    demoNote: "个人创意探索，不作为商业增长案例展示。",
    meta: [
      ["Project Type", "Creative Exploration"],
      ["Role", "Visual Direction / IP Content Planning"],
      ["Output", "AI Visual Frames / Character IP / Xiaohongshu Content Direction"],
      ["Note", "个人创意探索，不作为商业增长案例展示"],
    ],
    anchors: [
      ["overview", "Overview"],
      ["ai-visual", "AI Visual"],
      ["ip-planning", "IP Planning"],
      ["summary", "Summary"],
    ],
    background:
      "这一部分不是商业项目，更像我的创作草稿本。里面有我对 AI 影像、传统文化和视觉包装的兴趣，也保留了一些还在继续完善的想法。",
    role:
      "故事主题构思 / 人物关系设计 / 分镜规划 / AI提示词优化 / IP角色方向设计 / 小红书内容方向规划 / 用户画像分析",
    explorations: [
      {
        id: "ai-visual",
        title: "AI影像创作探索《过去，我，未来》",
        text: "先从主题、人物和场景聊起，再一点点试分镜、改提示词，把脑海里的画面慢慢做出来。",
        flow: ["主题设定", "人物关系", "场景风格", "分镜规划", "AI提示词", "视觉生成", "画面修改"],
        images: [["AI影像项目封面", "影像项目的整体视觉方向。", materialAsset("p04-ai-cover.png")], ["人物设定图", "角色关系和情绪设定。", materialAsset("p04-ai-character.png")], ["场景设定图", "画面风格和叙事氛围。", materialAsset("p04-ai-scene.png")], ["分镜表局部截图", "从故事到镜头的规划过程。", materialAsset("p04-ai-storyboard.png")], ["AI提示词结构截图", "视觉生成的提示词逻辑。", materialAsset("p04-ai-prompt.png")]],
      },
      {
        id: "ip-planning",
        title: "五行IP内容策划",
        text: "把五行里有意思的部分做成角色，再想想它们能在小红书上讲哪些轻松的小故事。",
        flow: ["文化元素提取", "IP角色设计", "用户画像", "内容定位", "小红书栏目方向", "视觉风格统一"],
        images: [["五行IP角色图", "文化元素的角色化表达。", materialAsset("p04-ip-character.png")], ["IP色彩系统 / 风格板", "视觉统一与内容包装意识。", materialAsset("p04-ip-style.png")], ["小红书内容方向卡片", "IP向平台内容栏目的延展。", materialAsset("p04-ip-xiaohongshu.png")], ["用户画像卡片", "内容定位对应的目标用户。", materialAsset("p04-ip-audience.png")]],
      },
    ],
    summary:
      "这些内容还在慢慢长大，不把它们当成已经完成的商业案例。对我来说，它们更像一块可以自由试画面、试故事、试表达的地方。",
    theme: "project-d",
  },
];

const diaryAbilityCards = [
  {
    no: "01",
    title: "内容策划",
    text: "选题策划 / 文案撰写 / 标题优化 / 内容排期 / 活动推文 / 短视频脚本",
    className: "stack-purple",
  },
  {
    no: "02",
    title: "平台运营",
    text: "抖音 / 小红书 / 微信公众号 / 视频号 / 快手 / 评论维护",
    className: "stack-rose",
  },
  {
    no: "03",
    title: "视觉制作",
    text: "剪映 / 视频剪辑 / 字幕制作 / 封面设计 / 海报制作 / 图文排版",
    className: "stack-blue",
  },
  {
    no: "04",
    title: "AI 辅助",
    text: "GPT / 豆包 / AI 选题发散 / AI 脚本优化 / AI 文案润色 / AI 图片辅助",
    className: "stack-peach",
  },
];

function CapsuleNav({ active = "Home" }) {
  return (
    <nav className="capsule-nav" aria-label="Section navigation">
      {navItems.map((item) => (
        <a className={item === active ? "active" : ""} href={`#${item.toLowerCase().replaceAll(" ", "-")}`} key={item}>
          {item}
        </a>
      ))}
    </nav>
  );
}

function SoftHero() {
  const heroRef = React.useRef(null);
  const [lightfallPaused, setLightfallPaused] = React.useState(false);

  React.useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;

    const updateVisibility = (isVisible) => {
      setLightfallPaused(!isVisible || document.hidden);
    };

    const observer = new IntersectionObserver(
      ([entry]) => updateVisibility(entry.isIntersecting),
      { threshold: 0.08 }
    );
    observer.observe(hero);

    const handleVisibility = () => {
      updateVisibility(hero.getBoundingClientRect().bottom > 0 && hero.getBoundingClientRect().top < window.innerHeight);
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <section className="soft-hero" id="home" ref={heroRef}>
      <div className="hero-lightfall" aria-hidden="true">
        <Lightfall
          paused={lightfallPaused}
          dpr={0.55}
          colors={["#DDEEFF", "#BBD9FF", "#F6D7EA"]}
          backgroundColor="#F0F8FF"
          speed={0.22}
          streakCount={2}
          streakWidth={1}
          streakLength={0.7}
          glow={0.32}
          density={0.36}
          twinkle={1}
          zoom={3}
          backgroundGlow={0.08}
          opacity={0.36}
          mouseInteraction={false}
          mouseStrength={0.25}
          mouseRadius={1}
          mixBlendMode="screen"
        />
      </div>
      <article className="hero-sky-card">
        <nav className="hero-top-nav" aria-label="Hero quick links">
          <a href="#projects">Projects</a>
          <a href="#about-me">Diary</a>
          <a href="#core-tags">Tags</a>
        </nav>
        <div className="hero-mark" aria-hidden="true">D</div>
        <div className="hero-contact-pill">Let&apos;s talk</div>
        <div className="hero-title-block">
          <h1>
            <span className="hero-title-line title-welcome">Welcome to</span>
            <span className="hero-title-line title-portfolio">My Portfolio</span>
          </h1>
        </div>
        <div className="hero-cloudbank" aria-hidden="true" />
        <nav className="hero-bottom-nav" aria-label="Homepage navigation">
          <a href="#about-me">
            <small>About Me</small>
            <span>Casual day diary</span>
          </a>
          <a href="#core-tags">
            <small>Core Tags</small>
            <span>Soft visual space</span>
          </a>
          <a href="#projects">
            <small>Works</small>
            <span>Selected projects</span>
          </a>
          <a className="hero-nav-action" href="#contact" aria-label="Contact">
            Contact
          </a>
        </nav>
      </article>
    </section>
  );
}

function AboutMe() {
  return (
    <section className="dream-section about-section" id="about-me">
      <div className="section-shell">
        <h2 className="section-title">Personal introduction</h2>
        <p className="section-note">A personal page written like a soft travel entry.</p>
        <CapsuleNav active="About Me" />
        <article className="about-card">
          <img className="avatar profile-photo" src="/assets/profile-avatar.jpg" alt="邓雨欣个人头像" />
          <span className="tiny-label intro-fade delay-1">DENG YUXIN</span>
          <h3 className="intro-fade delay-2">你好，我是邓雨欣</h3>
          <div className="about-intro-copy intro-fade delay-3">
            <p>今年22岁，是华南师范大学27届毕业生。MBTI INFP。</p>
            <p>我是一个慢热，但进入状态很专注的人。脑子里的想法通常比说出来的多。</p>
            <p>我喜欢把零散信息慢慢整理清楚，也在学习把脑海里的点子做成真正可以发布、可以传播、可以落地的作品。</p>
          </div>
          <div className="social-row" aria-label="social links">
            <button aria-label="message"><MessageCircle size={18} /></button>
            <button aria-label="heart"><Heart size={18} /></button>
            <button aria-label="profile"><UserRound size={18} /></button>
            <button aria-label="mail"><Mail size={18} /></button>
          </div>
          <a className="primary-pill" href="#projects">Browse Works</a>
        </article>
      </div>
    </section>
  );
}

function CoreTags() {
  return (
    <section className="dream-section core-section" id="core-tags">
      <div className="section-shell">
        <h2 className="section-title">Personal introduction</h2>
        <p className="section-note">Three small coordinates for the way this diary moves.</p>
        <CapsuleNav active="Core Tags" />
        <CoreTagCarousel />
      </div>
    </section>
  );
}

function CoreTagCarousel() {
  const [active, setActive] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(true);
  const total = coreTagSlides.length;

  React.useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % total);
    }, 2800);

    return () => window.clearInterval(timer);
  }, [isPlaying, total]);

  const move = (direction) => {
    setIsPlaying(false);
    setActive((current) => (current + direction + total) % total);
  };

  const selectSlide = (index) => {
    setIsPlaying(false);
    setActive(index);
  };

  const getPositionClass = (index) => {
    const offset = (index - active + total) % total;
    if (offset === 0) return "center-card";
    if (offset === 1) return "right-card";
    if (offset === total - 1) return "left-card";
    return "back-card";
  };

  return (
    <div className="core-space-card">
      <aside className="core-icons" aria-label="core carousel controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous core tag">
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          className={isPlaying ? "is-playing" : ""}
          onClick={() => setIsPlaying((value) => !value)}
          aria-label={isPlaying ? "Pause core tag carousel" : "Play core tag carousel"}
        >
          {isPlaying ? <Pause size={18} /> : <Play size={18} fill="currentColor" />}
        </button>
        <button type="button" onClick={() => move(1)} aria-label="Next core tag">
          <ChevronRight size={20} />
        </button>
      </aside>
      <div className="card-carousel" aria-label="core tags carousel">
        {coreTagSlides.map((slide, index) => (
          <button
            className={`mini-card ${getPositionClass(index)}`}
            key={slide.title}
            type="button"
            onClick={() => selectSlide(index)}
            aria-label={`Show ${slide.title}`}
            aria-current={active === index ? "true" : undefined}
          >
            <span>{slide.eyebrow}</span>
            <strong>{slide.title}</strong>
            <p>{slide.text}</p>
          </button>
        ))}
      </div>
      <div className="dots" aria-label="core tag slides">
        {coreTagSlides.map((slide, index) => (
          <button
            className={active === index ? "active" : ""}
            key={slide.title}
            type="button"
            onClick={() => selectSlide(index)}
            aria-label={`Go to ${slide.title}`}
          />
        ))}
      </div>
    </div>
  );
}

function DiaryHub() {
  return (
    <section className="dream-section diary-hub-section" id="diary-hub">
      <div className="diary-strip" aria-label="Personal introduction panels">
        <section className="diary-panel" id="about-me">
          <h2 className="section-title">Personal introduction</h2>
          <CapsuleNav active="About Me" />
          <article className="about-card">
            <img className="avatar profile-photo" src="/assets/profile-avatar.jpg" alt="邓雨欣个人头像" />
            <span className="tiny-label intro-fade delay-1">DENG YUXIN</span>
            <h3 className="intro-fade delay-2">你好，我是邓雨欣</h3>
            <div className="about-intro-copy intro-fade delay-3">
              <p>今年22岁，是华南师范大学27届毕业生。MBTI INFP。</p>
              <p>我是一个慢热，但进入状态很专注的人。脑子里的想法通常比说出来的多。</p>
              <p>我喜欢把零散信息慢慢整理清楚，也在学习把脑海里的点子做成真正可以发布、可以传播、可以落地的作品。</p>
            </div>
            <div className="social-row" aria-label="social links">
              <button aria-label="message"><MessageCircle size={18} /></button>
              <button aria-label="heart"><Heart size={18} /></button>
              <button aria-label="profile"><UserRound size={18} /></button>
              <button aria-label="mail"><Mail size={18} /></button>
            </div>
            <a className="primary-pill" href="#projects">Browse Works</a>
          </article>
        </section>

        <section className="diary-panel" id="core-tags">
          <h2 className="section-title">Personal introduction</h2>
          <CapsuleNav active="Core Tags" />
          <div className="core-panel">
            <CoreTagCarousel />
          </div>
        </section>
      </div>
    </section>
  );
}

function ProjectCoverVisual({ project, large = false }) {
  return (
    <div className={`project-cover-collage ${large ? "is-large" : ""}`} aria-label={`${project.title} cover materials`}>
      {project.coverTiles.map((tile, index) => (
        <div className={`cover-tile tile-${index + 1}`} key={tile}>
          {project.coverImages?.[index] && <img src={project.coverImages[index]} alt="" aria-hidden="true" />}
          <span>{tile}</span>
          {!project.coverImages?.[index] && <small>IMAGE PLACEHOLDER</small>}
        </div>
      ))}
    </div>
  );
}

function ChapterCard({ no, eyebrow, title, text, children }) {
  return (
    <article className="chapter-card">
      <div className="chapter-index">{no}</div>
      <div className="chapter-copy">
        {eyebrow && <span>{eyebrow}</span>}
        <h4>{title}</h4>
        {text && <p>{text}</p>}
        {children}
      </div>
    </article>
  );
}

function InsightCard({ no, title, text }) {
  return (
    <article className="insight-card">
      <span>{String(no).padStart(2, "0")}</span>
      <h5>{title}</h5>
      <p>{text}</p>
    </article>
  );
}

function WorkflowCard({ steps, autoLoop = false, wide = false }) {
  const renderSteps = (copyIndex = 0) => steps.map((step, index) => (
    <React.Fragment key={`${copyIndex}-${step}`}>
      <div className="workflow-step">
        <small>{String(index + 1).padStart(2, "0")}</small>
        <span>{step}</span>
      </div>
      {(autoLoop || index < steps.length - 1) && (
        <span className="workflow-arrow" aria-hidden="true">→</span>
      )}
    </React.Fragment>
  ));

  if (autoLoop) {
    return (
      <div className={`workflow-card is-auto ${wide ? "is-wide" : ""}`} aria-label={`project workflow: ${steps.join("，")}`}>
        <div
          className="workflow-track"
          style={{ "--workflow-duration": `${Math.max(26, steps.length * 3.2)}s` }}
        >
          <div className="workflow-loop-group">{renderSteps(0)}</div>
          <div className="workflow-loop-group" aria-hidden="true">{renderSteps(1)}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="workflow-card" aria-label="project workflow">
      {renderSteps()}
    </div>
  );
}

function RoleList({ text }) {
  return (
    <div className="role-list">
      {text.split(" / ").map((item) => <span key={item}>{item}</span>)}
    </div>
  );
}

function GalleryGrid({ items = [], onOpen, compact = false }) {
  return (
    <div className={`case-gallery ${compact ? "compact-gallery" : ""} ${items.length === 1 ? "single-gallery" : ""}`}>
      {items.map(([title, proof, image], index) => (
        <button className="case-image-card evidence-card" key={`${title}-${index}`} type="button" onClick={() => onOpen(items, index)}>
          <div className={`image-placeholder ${image ? "has-image" : ""}`}>
            {image ? <img src={image} alt={title} /> : <span>Image {String(index + 1).padStart(2, "0")}</span>}
            <Maximize2 size={18} aria-hidden="true" />
          </div>
          <strong>{title}</strong>
          <p>这张图证明：{proof}</p>
        </button>
      ))}
    </div>
  );
}

function AccordionMaterialGallery({ items, height = 430, expandRatio = 0.5, className = "", onOpen }) {
  return (
    <AccordionGallery
      className={`material-accordion ${className}`}
      items={items.map(([title, proof, image]) => ({
        label: title,
        description: `这张图证明：${proof}`,
        alt: title,
        image,
      }))}
      defaultIndex={0}
      accentColor="#f5faf1"
      overlayColor="#3c5748"
      textColor="#f9fbf7"
      height={height}
      gap={12}
      radius={24}
      expandRatio={expandRatio}
      onOpen={(index) => onOpen?.(items, index)}
    />
  );
}

function AiVisualVideoCard() {
  return (
    <article className="ai-visual-video-card" aria-label="AI visual music video preview">
      <div className="ai-visual-video-frame">
        <video controls preload="metadata" playsInline src={materialAsset("watermarked-mv.mp4")}>
          当前浏览器不支持视频播放。
        </video>
      </div>
      <p>BGM由Suno生成。</p>
    </article>
  );
}

function AnchorNav({ project, onBack }) {
  const [activeAnchor, setActiveAnchor] = React.useState("overview");

  React.useEffect(() => {
    const sections = project.anchors
      .map(([anchor]) => document.getElementById(`${project.slug}-${anchor}`))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActiveAnchor(visible.target.id.replace(`${project.slug}-`, ""));
        }
      },
      { rootMargin: "-18% 0px -62% 0px", threshold: [0, 0.15, 0.4] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [project]);

  const scrollToAnchor = (anchor) => {
    setActiveAnchor(anchor);
    document.getElementById(`${project.slug}-${anchor}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="project-anchor-nav" aria-label={`${project.title} internal navigation`}>
      <button className="anchor-back" type="button" onClick={onBack}>
        <ArrowLeft size={15} aria-hidden="true" />
        Back to Works
      </button>
      <div className="anchor-chapters">
        {project.anchors.map(([anchor, label]) => (
          <button
            className={activeAnchor === anchor ? "active" : ""}
            type="button"
            key={anchor}
            aria-current={activeAnchor === anchor ? "location" : undefined}
            onClick={() => scrollToAnchor(anchor)}
          >
            {label}
          </button>
        ))}
      </div>
      <span className="anchor-project-id">{project.id}</span>
    </nav>
  );
}

function ProjectHero({ project, onBack }) {
  return (
    <section className="project-detail-hero" id={`${project.slug}-overview`}>
      <article className={`project-cover-postcard glass-card ${project.theme}`}>
        <span className="project-tag">{project.id} / {project.label}</span>
        <ProjectCoverVisual project={project} large />
        <div className="cover-caption">
          <span>{project.slug === "ai-workflow" ? "项目封面" : "PROJECT COVER"}</span>
          <p>{project.badges.join(" · ")}</p>
        </div>
      </article>
      <article className="project-hero-copy glass-card">
        <span className="project-tag">{project.tag}</span>
        <h3>{project.title}</h3>
        <p>{project.detail}</p>
        {project.demoNote && <p className="demo-note">{project.demoNote}</p>}
        <div className="project-meta-grid">
          {project.meta.map(([label, value]) => (
            <div key={label}>
              <small>{label}</small>
              <span>{value}</span>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}

function ShortVideoDetail({ project, onOpen }) {
  return (
    <>
      <section className="case-section" id={`${project.slug}-process`}>
        <ChapterCard
          no="02"
          eyebrow="Process"
          title="一条视频是怎么慢慢做出来的"
          text="从看懂需求、改脚本，到剪完再发布，我把自己经手的步骤按顺序记了下来。"
        />
        <WorkflowCard steps={project.process} autoLoop />
      </section>

      <section className="case-section" id={`${project.slug}-output`}>
        <ChapterCard
          no="03"
          eyebrow="Output & Evidence"
          title="成果数据与项目证据"
        />
        <div className="metric-grid">
          {project.metrics.map(([value, label]) => (
            <div className="metric-card" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <AccordionMaterialGallery items={project.gallery} height={450} expandRatio={0.44} onOpen={onOpen} />
      </section>

      <section className="case-section" id={`${project.slug}-summary`}>
        <ChapterCard no="04" eyebrow="Summary" title="项目复盘" text={project.summary} />
        <div className="insight-grid">
          <InsightCard no={1} title="从头跟到尾" text="从制作、包装到发布后的回看，每一步都有实际参与。" />
          <InsightCard no={2} title="边做边看" text="标题、封面和节奏有没有被看见，发布后的反馈会告诉我。" />
          <InsightCard no={3} title="两种账号节奏" text="商业账号更讲协作，个人账号更适合慢慢试选题，收获也不一样。" />
        </div>
      </section>
    </>
  );
}

function BrandContentDetail({ project, onOpen }) {
  return (
    <>
      <section className="case-section" id={`${project.slug}-timeline`}>
        <ChapterCard
          no="02"
          eyebrow="Timeline"
          title="跟着活动节奏做内容"
          text="前期先把信息说清楚，现场把素材留下来，结束后再把内容慢慢整理好。"
        />
        <div className="editorial-timeline">
          {project.timeline.map(([title, steps], index) => (
            <article className="timeline-card" key={title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h5>{title}</h5>
              <ul>{steps.map((step) => <li key={step}>{step}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
      <section className="case-section" id={`${project.slug}-materials`}>
        <ChapterCard
          no="03"
          eyebrow="Materials"
          title="传播材料与过程证据"
          text="从活动预热到素材归档，每张材料都对应传播链路中的一个具体工作节点。"
        />
        <AccordionMaterialGallery items={project.gallery} height={430} expandRatio={0.5} onOpen={onOpen} />
      </section>
      <section className="case-section" id={`${project.slug}-summary`}>
        <ChapterCard no="04" eyebrow="Summary" title="这次我学到什么" text={project.summary} />
        <div className="insight-grid">
          <InsightCard no={1} title="先把话说清楚" text="企业内容需要大家说的是同一件事，信息准确比花哨更重要。" />
          <InsightCard no={2} title="素材别乱放" text="照片、视频和文案及时分好类，后面找起来真的会轻松很多。" />
          <InsightCard no={3} title="活动结束也没结束" text="会后还有推文、归档和复盘，这些也是内容的一部分。" />
        </div>
      </section>
    </>
  );
}

function AiWorkflowDetail({ project, onOpen }) {
  const [activeTab, setActiveTab] = React.useState(0);
  const tab = project.tabs[activeTab];

  return (
    <>
      <section className="case-section" id={`${project.slug}-breakdown`}>
        <ChapterCard
          no="02"
          eyebrow="内容拆解"
          title="从刷到一条内容开始"
          text="把我平时会做的拆解、记评论和想选题，整理成三个小步骤。"
        />
        <p className="demo-note prominent-note">{project.demoNote}</p>
        <div className="case-tabs">
          {project.tabs.map((item, index) => (
            <button className={activeTab === index ? "active" : ""} type="button" key={item.title} onClick={() => setActiveTab(index)}>
              {item.title}
            </button>
          ))}
        </div>
        <article className="tab-editorial-panel">
          <span>0{activeTab + 1} / 0{project.tabs.length}</span>
          <div>
            <h4>{tab.title}</h4>
            <p>{tab.body}</p>
          </div>
        </article>
        <GalleryGrid items={tab.images} onOpen={onOpen} compact />
      </section>
      <section className="case-section" id={`${project.slug}-workflow`}>
        <ChapterCard
          no="03"
          eyebrow="工作流"
          title="AI 帮我搭把手的流程"
          text="让 AI 先帮忙整理和发散，最后要不要用、怎么改，还是我自己来定。"
        />
        <WorkflowCard steps={project.workflow} autoLoop wide />
        {project.workflowEvidence && <GalleryGrid items={project.workflowEvidence} onOpen={onOpen} compact />}
      </section>
      <section className="case-section" id={`${project.slug}-summary`}>
        <ChapterCard no="04" title="我的小结" text={project.summary} />
        <div className="insight-grid">
          <InsightCard no={1} title="整理会快一点" text="资料很多的时候，先让 AI 帮我分分类，至少不会一上来就卡在空白页。" />
          <InsightCard no={2} title="最后还是要自己看" text="语气怪不怪、信息准不准，不能全丢给工具，还是要自己慢慢改。" />
          <InsightCard no={3} title="零碎想法也有用" text="平时刷到的评论、标题和小灵感先记下来，后面想选题时真的能翻出来用。" />
        </div>
      </section>
    </>
  );
}

function CreativeExplorationDetail({ project, onOpen }) {
  return (
    <>
      {project.explorations.map((item, index) => (
        <section className="case-section" id={`${project.slug}-${item.id}`} key={item.id}>
          <ChapterCard
            no={`0${index + 2}`}
            eyebrow={item.id === "ai-visual" ? "AI Visual" : "IP Planning"}
            title={item.title}
            text={item.text}
          />
          <WorkflowCard steps={item.flow} autoLoop wide />
          {item.id === "ai-visual" && <AiVisualVideoCard />}
          <AccordionMaterialGallery items={item.images} height={420} expandRatio={0.5} className="exploration-accordion" onOpen={onOpen} />
        </section>
      ))}
      <section className="case-section" id={`${project.slug}-summary`}>
        <ChapterCard no="04" eyebrow="Summary" title="还在继续画的草稿" text={project.summary} />
        <div className="insight-grid">
          <InsightCard no={1} title="先把画面想清楚" text="故事是什么感觉，光线、颜色和镜头就会慢慢有方向。" />
          <InsightCard no={2} title="让文化元素更好玩" text="不急着讲大道理，先试着把它们变成有性格的角色。" />
          <InsightCard no={3} title="想想它能怎么讲下去" text="一张图之外，也试着为它补一点栏目和日常内容的可能。" />
        </div>
      </section>
    </>
  );
}

function ProjectDetail({ project, onBack, onOpenLightbox }) {
  const renderBody = () => {
    if (project.slug === "short-video") return <ShortVideoDetail project={project} onOpen={onOpenLightbox} />;
    if (project.slug === "brand-content") return <BrandContentDetail project={project} onOpen={onOpenLightbox} />;
    if (project.slug === "ai-workflow") return <AiWorkflowDetail project={project} onOpen={onOpenLightbox} />;
    return <CreativeExplorationDetail project={project} onOpen={onOpenLightbox} />;
  };

  return (
    <div className="project-detail-shell">
      <AnchorNav project={project} onBack={onBack} />
      <ProjectHero project={project} />
      <section className="case-section overview-context">
        <ChapterCard no="01" eyebrow="Overview" title="案例概览与个人角色" text={project.background}>
          <div className="role-heading">MY ROLE</div>
          <RoleList text={project.role} />
        </ChapterCard>
      </section>
      {renderBody()}
    </div>
  );
}

function Lightbox({ lightbox, onClose, onMove }) {
  if (!lightbox) return null;
  const [title, proof, image] = lightbox.items[lightbox.index];

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={title}>
      <button className="lightbox-close" type="button" onClick={onClose}>关闭</button>
      <button className="lightbox-arrow prev" type="button" onClick={() => onMove(-1)}>‹</button>
      <article className="lightbox-card">
        <div className={`lightbox-image ${image ? "has-image" : ""}`}>
          {image ? <img src={image} alt={title} /> : "后续放置图片材料"}
        </div>
        <h4>{title}</h4>
        <p>这张图证明：{proof}</p>
      </article>
      <button className="lightbox-arrow next" type="button" onClick={() => onMove(1)}>›</button>
    </div>
  );
}

function Projects() {
  const [selected, setSelected] = React.useState(null);
  const [showProjectTop, setShowProjectTop] = React.useState(false);
  const [lightbox, setLightbox] = React.useState(null);
  const sectionRef = React.useRef(null);
  const current = selected === null ? null : portfolioProjects[selected];

  React.useEffect(() => {
    if (!current) {
      setShowProjectTop(false);
      return undefined;
    }

    const updateTopButton = () => {
      const section = sectionRef.current;
      if (!section) return;
      const top = section.getBoundingClientRect().top + window.scrollY;
      setShowProjectTop(window.scrollY > top + window.innerHeight * 0.9);
    };

    updateTopButton();
    window.addEventListener("scroll", updateTopButton, { passive: true });
    return () => window.removeEventListener("scroll", updateTopButton);
  }, [current]);

  const openProject = (index) => {
    setSelected(index);
    window.setTimeout(() => sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 40);
  };

  const backToWorks = () => {
    setSelected(null);
    window.setTimeout(() => sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 40);
  };

  const openLightbox = (items, index) => setLightbox({ items, index });
  const moveLightbox = (direction) => {
    setLightbox((box) => {
      if (!box) return box;
      return { ...box, index: (box.index + direction + box.items.length) % box.items.length };
    });
  };

  return (
    <section className={`projects-section ${current ? "project-detail-mode" : ""}`} id="projects" ref={sectionRef}>
      <div className="section-shell wide">
        {!current ? (
          <>
            <span className="works-eyebrow">NEW MEDIA OPERATION PORTFOLIO</span>
            <h2 className="section-title">核心项目</h2>
            <p className="section-note">四个项目，分别呈现内容执行、企业传播、AI协作与视觉策划能力。</p>
            <div className="project-stage overview-stage">
              <div className="selected-card-area">
                {portfolioProjects.map((project, index) => (
                  <button
                    className={`project-card glass-card ${project.theme}`}
                    key={project.id}
                    onClick={() => openProject(index)}
                    type="button"
                  >
                    <div className="project-card-meta">
                      <span className="project-tag">{project.id} / {project.label}</span>
                      {project.tag === "Demo Case" && <span className="demo-case-mark">Demo Case</span>}
                    </div>
                    <ProjectCoverVisual project={project} />
                    <h3>{project.title}</h3>
                    <p>{project.desc}</p>
                    <div className="card-badge-row">
                      {project.badges.map((badge) => <span key={badge}>{badge}</span>)}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : (
          <ProjectDetail project={current} onBack={backToWorks} onOpenLightbox={openLightbox} />
        )}
      </div>

      {current && showProjectTop && (
        <button
          className="project-top-button"
          type="button"
          title="回到当前项目首页"
          aria-label="回到当前项目首页"
          onClick={() => document.getElementById(`${current.slug}-overview`)?.scrollIntoView({ behavior: "smooth", block: "start" })}
        >
          <ArrowUp size={19} aria-hidden="true" />
        </button>
      )}
      <Lightbox lightbox={lightbox} onClose={() => setLightbox(null)} onMove={moveLightbox} />
    </section>
  );
}

function ScrollStack() {
  const sectionRef = React.useRef(null);
  const cardRefs = React.useRef([]);

  React.useEffect(() => {
    let frame = 0;

    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

    const updateCards = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      if (rect.bottom < -viewportHeight * 0.2 || rect.top > viewportHeight * 1.2) return;

      const totalScroll = section.offsetHeight - window.innerHeight;
      const progress = clamp(-rect.top / totalScroll, 0, 1);
        const step = 1 / diaryAbilityCards.length;

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const cardProgress = clamp((progress - index * step) / step, 0, 1);
        const activeIndex = Math.min(diaryAbilityCards.length - 1, Math.floor(progress / step));
        const depth = clamp(activeIndex - index, 0, 3);
        const isUpcoming = index > activeIndex;
        const enterY = (1 - cardProgress) * 150;
        const stackedY = -depth * 24;
        const scale = isUpcoming ? 0.98 : 1 - depth * 0.04;
        const opacity = isUpcoming ? 0.18 + cardProgress * 0.82 : 1 - depth * 0.12;
        const y = isUpcoming ? enterY : stackedY;
        const contentOpacity = index === activeIndex ? 1 : isUpcoming ? clamp((cardProgress - 0.72) / 0.22, 0, 1) : 0;
        const zIndex = index === activeIndex ? 40 : isUpcoming ? 10 + index : 20 - depth;

        card.style.transform = `translate(-50%, calc(-50% + ${y}px)) scale(${scale})`;
        card.style.opacity = String(clamp(opacity, 0, 1));
        card.style.zIndex = String(zIndex);
        card.style.setProperty("--stack-content-opacity", String(contentOpacity));
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateCards);
    };

    updateCards();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="scroll-stack-section" id="abilities" ref={sectionRef}>
      <div className="stack-sticky">
        <h2 className="section-title">个人能力</h2>
        <p className="section-note stack-note">把内容、平台、视觉与 AI 工具整理成四张能力卡。</p>
        {diaryAbilityCards.map((card, index) => (
          <article
            className={`stack-card ${card.className}`}
            key={card.no}
            ref={(node) => {
              cardRefs.current[index] = node;
            }}
          >
            <span>{card.no}</span>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/**
 * @typedef {Object} ThanksSignatureProps
 * @property {string} [text]
 * @property {string} [color]
 * @property {number} [size]
 * @property {number} [duration]
 * @property {string} [className]
 */

/** @param {ThanksSignatureProps} props */
function ThanksSignature({
  text = "Thanks",
  color = "rgba(255,255,255,0.96)",
  size = 980,
  duration = 4.6,
  className = "",
}) {
  const signatureRef = React.useRef(null);
  const hasPlayedRef = React.useRef(false);
  const isAnimatingRef = React.useRef(false);
  const [hasPlayed, setHasPlayed] = React.useState(false);
  const [isAnimating, setIsAnimating] = React.useState(false);
  const [animationKey, setAnimationKey] = React.useState(0);

  const playAnimation = React.useCallback(() => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setIsAnimating(true);
    setAnimationKey((key) => key + 1);
  }, []);

  React.useEffect(() => {
    const signature = signatureRef.current;
    if (!signature) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasPlayedRef.current) {
          hasPlayedRef.current = true;
          setHasPlayed(true);
          playAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(signature);
    return () => observer.disconnect();
  }, [playAnimation]);

  const replay = () => {
    if (isAnimatingRef.current) return;
    if (!hasPlayedRef.current) {
      hasPlayedRef.current = true;
      setHasPlayed(true);
    }
    playAnimation();
  };

  React.useLayoutEffect(() => {
    if (!isAnimating) return undefined;

    const paths = Array.from(
      signatureRef.current?.querySelectorAll(".signature-hand-path") ?? [],
    );
    if (!paths.length) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      paths.forEach((path) => {
        path.style.strokeDasharray = "none";
        path.style.strokeDashoffset = "0";
        path.style.opacity = "1";
      });
      isAnimatingRef.current = false;
      setIsAnimating(false);
      return undefined;
    }

    const lengths = paths.map((path) => Math.max(path.getTotalLength(), 1));
    const totalLength = lengths.reduce((sum, length) => sum + length, 0);
    const pauses = paths.map((path, index) => {
      if (index === 0) return 0;
      return path.dataset.letter === paths[index - 1].dataset.letter ? 28 : 52;
    });
    const pauseTotal = pauses.reduce((sum, pause) => sum + pause, 0);
    const drawingTime = Math.max(duration * 1000 - pauseTotal, 600);
    let cursor = 0;
    let cancelled = false;

    const animations = paths.map((path, index) => {
      const length = lengths[index];
      const pathDuration = drawingTime * (length / totalLength);
      cursor += pauses[index];
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
      path.style.opacity = "1";
      const animation = path.animate(
        [
          { strokeDashoffset: `${length}` },
          { strokeDashoffset: "0" },
        ],
        {
          duration: pathDuration,
          delay: cursor,
          easing: "linear",
          fill: "forwards",
        },
      );
      cursor += pathDuration;
      return animation;
    });

    Promise.all(animations.map((animation) => animation.finished.catch(() => undefined))).then(() => {
      if (cancelled) return;
      paths.forEach((path) => {
        path.style.strokeDashoffset = "0";
      });
      isAnimatingRef.current = false;
      setIsAnimating(false);
    });

    return () => {
      cancelled = true;
      animations.forEach((animation) => animation.cancel());
    };
  }, [animationKey, duration, isAnimating]);

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      replay();
    }
  };

  return (
    <div
      ref={signatureRef}
      className={`thanks-signature ${hasPlayed ? "has-played" : ""} ${isAnimating ? "is-animating" : ""} ${className}`.trim()}
      style={{
        "--signature-color": color,
        "--signature-size": `${size}px`,
        "--signature-duration": `${duration}s`,
      }}
      role="button"
      tabIndex={0}
      aria-label={`${text}，点击重新播放手写动画`}
      onClick={replay}
      onKeyDown={handleKeyDown}
    >
      <svg
        key={animationKey}
        className="thanks-signature-svg"
        viewBox="0 0 1000 360"
        role="img"
        aria-label={text}
      >
        <title>{text}</title>
        <path
          className="signature-hand-path signature-continuous-path"
          fill="none"
          d="M137 257
             C161 288 205 299 236 277
             C264 257 271 212 272 161
             C273 119 278 96 300 84
             C268 94 228 80 185 64
             C145 49 111 66 91 96
             C70 129 82 164 111 178
             C143 194 182 179 202 138
             C230 105 276 88 320 83
             C337 81 350 79 360 77
             C347 53 329 48 319 70
             C305 100 316 151 324 194
             C312 221 305 250 317 263
             C327 274 342 266 351 246
             C362 221 370 191 388 190
             C407 189 408 216 400 239
             C393 260 400 271 416 268
             C432 266 441 245 449 218
             C457 195 474 188 490 198
             C508 209 507 236 496 253
             C484 272 464 271 456 255
             C448 238 458 209 480 199
             C496 192 508 204 505 225
             C501 249 507 264 522 263
             C539 261 548 232 555 200
             C550 223 549 251 559 262
             C570 273 580 261 588 240
             C599 211 612 188 629 191
             C648 194 644 221 638 243
             C633 260 640 271 656 266
             C674 260 686 232 690 201
             C696 155 699 111 698 73
             C697 59 704 57 706 72
             C709 117 704 189 700 262
             C714 242 731 220 750 203
             C736 218 722 230 708 239
             C728 240 738 258 754 269
             C768 279 783 269 795 253
             C806 247 814 233 821 217
             C828 201 838 190 849 195
             C860 200 859 212 850 221
             C840 231 827 235 817 241
             C828 251 844 255 858 260
             C873 266 879 279 871 288
             C861 300 838 299 820 291
             C807 285 796 275 787 266"
        />
      </svg>
    </div>
  );
}

function WaterRippleFinale() {
  return (
    <section className="water-ripple-page static-contact-page" id="contact" aria-label="Garden water reflection background">
      <ThanksSignature />
      <nav className="contact-dock water-contact-dock" aria-label="contact navigation">
        <a href="mailto:2324400680@qq.com">2324400680@qq.com</a>
        <span className="dock-static">13672492849</span>
        <a href="#home">Back Home</a>
      </nav>
    </section>
  );

  const canvasRef = React.useRef(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: true });
    const image = new Image();

    // 图片路径配置
    image.src = "/assets/water-bg.png";

    // 波纹强度配置
    const waveConfig = {
      amplitude: 5.8,
      smallAmplitude: 1.6,
      frequency: 0.012,
      secondaryFrequency: 0.021,
      stripHeight: 6,
    };

    // 波纹速度配置
    const speedConfig = {
      primary: 0.0019,
      secondary: 0.00135,
      shimmer: 0.0024,
    };

    // 鼠标涟漪配置
    const rippleConfig = {
      hoverRadius: 92,
      clickRadius: 220,
      maxLife: 1,
      hoverOpacity: 0.08,
      clickOpacity: 0.16,
    };

    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let source = null;
    let sourceCtx = null;
    let ripples = [];
    let sparkles = [];
    let started = false;
    let cover = { sx: 0, sy: 0, sw: 1, sh: 1, dx: 0, dy: 0, dw: 1, dh: 1 };
    let lastHoverRipple = 0;

    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

    const computeCover = () => {
      const imageRatio = image.width / image.height;
      const canvasRatio = width / height;
      if (canvasRatio > imageRatio) {
        const sh = image.width / canvasRatio;
        cover = {
          sx: 0,
          sy: (image.height - sh) / 2,
          sw: image.width,
          sh,
          dx: 0,
          dy: 0,
          dw: width,
          dh: height,
        };
      } else {
        const sw = image.height * canvasRatio;
        cover = {
          sx: (image.width - sw) / 2,
          sy: 0,
          sw,
          sh: image.height,
          dx: 0,
          dy: 0,
          dw: width,
          dh: height,
        };
      }
    };

    // resize 适配逻辑
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.35);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;

      source = document.createElement("canvas");
      source.width = Math.round(width * dpr);
      source.height = Math.round(height * dpr);
      sourceCtx = source.getContext("2d", { alpha: false });
      sourceCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sourceCtx.imageSmoothingEnabled = true;

      if (image.complete && image.width) {
        computeCover();
        drawSource();
      }

      sparkles = Array.from({ length: 16 }, (_, index) => ({
        x: ((index * 193) % 997) / 997,
        y: 0.28 + (((index * 317) % 1000) / 1000) * 0.62,
        size: 0.8 + (((index * 67) % 100) / 100) * 1.7,
        phase: (((index * 131) % 100) / 100) * Math.PI * 2,
      }));
    };

    const drawSource = () => {
      if (!sourceCtx) return;
      sourceCtx.fillStyle = "#9dddf1";
      sourceCtx.fillRect(0, 0, width, height);
      sourceCtx.drawImage(image, cover.sx, cover.sy, cover.sw, cover.sh, cover.dx, cover.dy, cover.dw, cover.dh);
    };

    const addRipple = (x, y, strength = 1, isHover = false) => {
      ripples.push({
        x,
        y,
        age: 0,
        strength,
        maxRadius: isHover ? rippleConfig.hoverRadius : rippleConfig.clickRadius,
        opacity: isHover ? rippleConfig.hoverOpacity : rippleConfig.clickOpacity,
      });
      if (ripples.length > 10) {
        ripples = ripples.slice(-10);
      }
    };

    const drawRipples = (time) => {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ripples.forEach((ripple) => {
        const progress = clamp(ripple.age / rippleConfig.maxLife, 0, 1);
        const radius = 12 + ripple.maxRadius * progress;
        const opacity = ripple.opacity * (1 - progress);

        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.lineWidth = 1.2 + ripple.strength * 0.8;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, radius * 0.72 + Math.sin(time * 0.002) * 3, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(176, 242, 255, ${opacity * 0.62})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      });
      ctx.restore();
    };

    const drawSparkles = (time) => {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      sparkles.forEach((sparkle) => {
        const twinkle = (Math.sin(time * speedConfig.shimmer + sparkle.phase) + 1) * 0.5;
        const opacity = 0.045 + twinkle * 0.075;
        ctx.beginPath();
        ctx.arc(sparkle.x * width, sparkle.y * height, sparkle.size + twinkle * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.fill();
      });
      ctx.restore();
    };

    const render = (time) => {
      if (!image.complete || !image.width) {
        frame = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // 先绘制完整底图，防止条带位移时边缘或采样缝隙露出黑底。
      ctx.drawImage(source, 0, 0, Math.round(width * dpr), Math.round(height * dpr), 0, 0, width, height);

      const stripHeight = waveConfig.stripHeight;
      const t1 = time * speedConfig.primary;
      const t2 = time * speedConfig.secondary;
      const overdraw = Math.ceil((waveConfig.amplitude + waveConfig.smallAmplitude + 8) * 2);

      for (let y = 0; y < height; y += stripHeight) {
        const waterWeight = clamp((y / height - 0.18) / 0.82, 0, 1);
        const softness = 0.45 + waterWeight * 0.55;
        let offsetX =
          Math.sin(y * waveConfig.frequency + t1) * waveConfig.amplitude * softness +
          Math.cos(y * waveConfig.secondaryFrequency - t2) * waveConfig.smallAmplitude * softness;
        let offsetY = Math.cos(y * 0.006 + t2) * 0.85 * waterWeight;

        ripples.forEach((ripple) => {
          const dy = y - ripple.y;
          const progress = clamp(ripple.age / rippleConfig.maxLife, 0, 1);
          const radius = 12 + ripple.maxRadius * progress;
          const band = Math.exp(-Math.pow((Math.abs(dy) - radius) / 28, 2));
          const fade = (1 - progress) * ripple.strength;
          offsetX += Math.sin(dy * 0.055 - time * 0.006) * band * fade * 4.5;
          offsetY += Math.cos(dy * 0.04 + time * 0.004) * band * fade * 1.2;
        });

        ctx.drawImage(
          source,
          0,
          Math.round(y * dpr),
          Math.round(width * dpr),
          Math.round(stripHeight * dpr),
          offsetX - overdraw,
          y + offsetY,
          width + overdraw * 2,
          stripHeight + 2
        );
      }

      const sheen = ctx.createLinearGradient(0, height * 0.2, width, height * 0.92);
      sheen.addColorStop(0, "rgba(205, 255, 250, 0.035)");
      sheen.addColorStop(0.54, "rgba(255, 255, 255, 0.02)");
      sheen.addColorStop(1, "rgba(116, 226, 255, 0.04)");
      ctx.fillStyle = sheen;
      ctx.fillRect(0, 0, width, height);

      // 顶部雾化层让 04 页水彩背景到 05 页水面图之间更慢显现，避免交界硬切。
      const topMistHeight = height * 0.16;
      const topMist = ctx.createLinearGradient(0, 0, 0, topMistHeight);
      topMist.addColorStop(0, "rgba(221, 243, 233, 1)");
      topMist.addColorStop(0.24, "rgba(221, 243, 233, 0.78)");
      topMist.addColorStop(0.64, "rgba(211, 242, 233, 0.2)");
      topMist.addColorStop(1, "rgba(190, 236, 230, 0)");
      ctx.fillStyle = topMist;
      ctx.fillRect(0, 0, width, topMistHeight);

      ripples.forEach((ripple) => {
        ripple.age += 0.014;
      });
      ripples = ripples.filter((ripple) => ripple.age < rippleConfig.maxLife);

      drawRipples(time);
      drawSparkles(time);
      frame = requestAnimationFrame(render);
    };

    const pointerToCanvas = (event) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
    };

    const handlePointerMove = (event) => {
      if (event.timeStamp - lastHoverRipple < 90) return;
      const point = pointerToCanvas(event);
      lastHoverRipple = event.timeStamp;
      addRipple(point.x, point.y, 0.26, true);
    };

    const handlePointerDown = (event) => {
      const point = pointerToCanvas(event);
      addRipple(point.x, point.y, 1, false);
    };

    image.onload = () => {
      computeCover();
      drawSource();
      if (!started) {
        started = true;
        frame = requestAnimationFrame(render);
      }
    };

    resize();
    if (image.complete && image.width && !started) {
      computeCover();
      started = true;
      frame = requestAnimationFrame(render);
    }
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerdown", handlePointerDown);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  return (
    <section className="water-ripple-page" id="contact" aria-label="Water ripple garden background">
      <canvas ref={canvasRef} className="water-ripple-canvas" />
      <nav className="contact-dock water-contact-dock" aria-label="contact navigation">
        <a href="mailto:2324400680@qq.com">2324400680@qq.com</a>
        <span className="dock-static">13672492849</span>
        <a href="#home">Back Home</a>
      </nav>
    </section>
  );
}

function AboutShot() {
  return (
    <section className="diary-panel about-shot-panel" id="about-shot">
      <h2 className="section-title">Personal introduction</h2>
      <CapsuleNav active="About Me" />
      <article className="about-card">
        <img className="avatar profile-photo" src="/assets/profile-avatar.jpg" alt="邓雨欣个人头像" />
        <span className="tiny-label intro-fade delay-1">DENG YUXIN</span>
        <h3 className="intro-fade delay-2">你好，我是邓雨欣</h3>
        <div className="about-intro-copy intro-fade delay-3">
          <p>今年22岁，是华南师范大学27届毕业生。MBTI INFP。</p>
          <p>我是一个慢热，但进入状态很专注的人。脑子里的想法通常比说出来的多。</p>
          <p>我喜欢把零散信息慢慢整理清楚，也在学习把脑海里的点子做成真正可以发布、可以传播、可以落地的作品。</p>
        </div>
        <div className="social-row" aria-label="social links">
          <button aria-label="message"><MessageCircle size={18} /></button>
          <button aria-label="favorite"><Heart size={18} /></button>
          <button aria-label="profile"><UserRound size={18} /></button>
          <button aria-label="mail"><Mail size={18} /></button>
        </div>
        <a className="primary-pill" href="#projects">Browse Works</a>
      </article>
    </section>
  );
}

function App() {
  React.useEffect(() => {
    const scrollToHash = () => {
      const id = decodeURIComponent(window.location.hash.replace("#", ""));
      if (!id) return;
      const target = document.getElementById(id);
      target?.scrollIntoView({ behavior: "auto", block: "start", inline: "center" });
    };

    const timer = window.setTimeout(scrollToHash, 250);
    window.addEventListener("hashchange", scrollToHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, []);

  const shot = new URLSearchParams(window.location.search).get("shot");
  const shotViews = {
    home: <SoftHero />,
    about: <AboutShot />,
    projects: <Projects />,
    abilities: <ScrollStack />,
    contact: <WaterRippleFinale />,
  };

  if (shot && shotViews[shot]) {
    return <main>{shotViews[shot]}</main>;
  }

  return (
    <main>
      <SoftHero />
      <DiaryHub />
      <Projects />
      <ScrollStack />
      <WaterRippleFinale />
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
