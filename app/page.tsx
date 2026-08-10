"use client";

import { useState } from "react";

type Language = "en" | "ja";

const copy = {
  en: {
    nav: [
      ["story", "Story"],
      ["experience", "Experience"],
      ["work", "Selected work"],
      ["contact", "Contact"],
    ],
    availability: "Auckland, New Zealand · Open to global teams",
    eyebrow: "Operations · IT Support · Localization",
    headlineA: "I turn complex work into",
    headlineB: "clearer flow.",
    intro:
      "I’m Guozhi “Sam” Chen — a multilingual technology and operations professional who connects people, systems, and the work happening on the ground.",
    contact: "Start a conversation",
    linkedin: "LinkedIn",
    scroll: "Explore my work",
    stats: [
      ["04", "Working languages"],
      ["N1", "Japanese proficiency"],
      ["05+", "Years in localization"],
      ["120", "Postgraduate credits"],
    ],
    storyLabel: "01 / Profile",
    storyTitle: "Technology thinking, grounded in real operations.",
    storyBody:
      "My path spans IT support, web work, customer service, inventory control, logistics, and Japanese–Chinese localization. That mix helps me see both the system and the people using it — then find practical ways to make the work more accurate, efficient, and understandable.",
    pillars: [
      ["Bridge", "Work across English, Japanese, Mandarin, and Cantonese to keep multicultural teams aligned."],
      ["Improve", "Spot friction in everyday processes and turn it into clearer tools, records, and routines."],
      ["Deliver", "Bring detail, reliability, and a hands-on mindset from warehouse floor to customer-facing systems."],
    ],
    experienceLabel: "02 / Experience",
    experienceTitle: "A career built across systems and service.",
    roles: [
      {
        period: "2023 — Present*",
        company: "TOKYO FOOD Co., LTD",
        role: "Logistics & Operations",
        detail:
          "Inventory analysis, quality checks, stocktakes, inbound and outbound coordination, forklift operations, and multilingual team support. Recent career materials also highlight internal workflow tools and website maintenance.",
        tags: ["Inventory", "Process improvement", "Coordination"],
      },
      {
        period: "2022 — 2023",
        company: "Greenstar Wholesale Holding Ltd",
        role: "Warehouse Assistant & Customer Service",
        detail:
          "Managed Excel inventory records, product quality, shelf organization, sales, customer enquiries, and dispatch preparation while helping improve stock visibility and workflow.",
        tags: ["Excel", "Customer service", "Quality"],
      },
      {
        period: "2022",
        company: "LECHO International Limited",
        role: "IT Support Technician",
        detail:
          "Configured and maintained POS systems, shaped customer-specific interfaces, supported demonstrations and troubleshooting, and translated client needs into practical technical responses.",
        tags: ["POS systems", "Technical support", "Client needs"],
      },
      {
        period: "2018 — 2020",
        company: "TV33 · Atua Trading",
        role: "Web & Technology Roles",
        detail:
          "Built responsive Vue interface work for TV33’s 33GO project, then handled website production, maintenance, sales, and customer service at Atua Trading.",
        tags: ["Vue", "Web operations", "Responsive UI"],
      },
      {
        period: "2017",
        company: "Lucror Foreign Exchange",
        role: "Office & IT Support",
        detail:
          "Maintained accurate client records and regulatory files, supported business units, and advised on software for timely, reliable processing.",
        tags: ["Data accuracy", "Compliance records", "IT support"],
      },
    ],
    sourceNote: "*Current-role status follows the latest supplied résumé, dated April 2025.",
    workLabel: "03 / Selected work",
    workTitle: "Evidence of how I learn and build.",
    projects: [
      {
        number: "A",
        title: "License plate recognition",
        category: "Machine learning",
        body: "A TensorFlow-based training and detection project developed through postgraduate computing study.",
        meta: "TensorFlow · Python · Model training",
      },
      {
        number: "B",
        title: "33GO responsive interface",
        category: "Frontend development",
        body: "A Vue-based experience using router navigation, two-way binding, local storage, and responsive layouts.",
        meta: "Vue · Vuex · Webpack · Axios",
      },
      {
        number: "C",
        title: "Japanese–Chinese localization",
        category: "Language & content",
        body: "Five years of volunteer subtitle translation, proofreading, and cultural adaptation for video content.",
        meta: "Translation · QA · Aegisub",
      },
    ],
    capabilityLabel: "04 / Capability map",
    capabilityTitle: "One profile. Three ways to contribute.",
    capabilities: [
      {
        title: "Technology",
        lead: "Support, troubleshoot, and build with context.",
        items: ["HTML / CSS / JavaScript", "Vue / ASP.NET", "Java / C# / Python / R", "SQL / MySQL / MS SQL", "Git / Node.js"],
      },
      {
        title: "Operations",
        lead: "Make physical and digital workflows more reliable.",
        items: ["Inventory & quality control", "Excel / VLOOKUP / pivot tables", "Logistics coordination", "Process improvement", "Customer support"],
      },
      {
        title: "Communication",
        lead: "Create clarity across languages and teams.",
        items: ["Mandarin", "Cantonese", "Japanese — JLPT N1", "English", "Localization & proofreading"],
      },
    ],
    educationLabel: "05 / Education & proof",
    educationTitle: "A computing foundation with practical depth.",
    education: [
      ["2021—22", "Postgraduate Diploma in Computing", "Unitec Institute of Technology · 120 credits · Data Science, Machine Learning, Cloud, Cyber Security, IoT, Business Intelligence"],
      ["2018", "Bachelor of Information Technology", "Whitireia Community Polytechnic · awarded August 2018"],
      ["2024", "Chinese–Japanese Business Translation, Level 3", "General translation proficiency certification"],
      ["2023", "Japanese Language Proficiency Test — N1", "Advanced Japanese language certification"],
    ],
    quote:
      "A former supervisor described Sam as punctual, accurate, courteous, and someone who uses initiative well when solving problems.",
    quoteSource: "— Professional reference, Auckland",
    contactLabel: "06 / Contact",
    contactTitle: "Need someone who can connect the dots?",
    contactBody:
      "I’m interested in roles where technology, operations, customer needs, and international communication meet.",
    email: "Email me",
    footer: "Guozhi “Sam” Chen · Auckland, New Zealand",
    privacy: "Public profile intentionally omits private identity and address details.",
  },
  ja: {
    nav: [
      ["story", "プロフィール"],
      ["experience", "職務経験"],
      ["work", "実績"],
      ["contact", "連絡先"],
    ],
    availability: "ニュージーランド・オークランド · グローバルチームに対応",
    eyebrow: "オペレーション · ITサポート · ローカライズ",
    headlineA: "複雑な仕事を、",
    headlineB: "わかりやすい流れへ。",
    intro:
      "陳 国治（Guozhi “Sam” Chen）です。人・システム・現場をつなぐ、多言語対応のIT／オペレーション人材です。",
    contact: "お問い合わせ",
    linkedin: "LinkedIn",
    scroll: "経歴を見る",
    stats: [
      ["04", "対応言語"],
      ["N1", "日本語能力"],
      ["05+", "翻訳経験年数"],
      ["120", "大学院取得単位"],
    ],
    storyLabel: "01 / プロフィール",
    storyTitle: "ITの視点と、現場に根ざした実行力。",
    storyBody:
      "ITサポート、Web制作、接客、在庫・物流管理、日中ローカライズまで、幅広い現場を経験してきました。システムと利用者の両方を理解し、正確さ・効率・伝わりやすさを高める実践的な改善を得意としています。",
    pillars: [
      ["つなぐ", "英語・日本語・中国語・広東語を活かし、多文化チームの認識を揃えます。"],
      ["改善する", "日々の業務にある摩擦を見つけ、より明確なツール、記録、手順へ変えます。"],
      ["やり切る", "倉庫現場から顧客向けシステムまで、丁寧さと責任感を持って実行します。"],
    ],
    experienceLabel: "02 / 職務経験",
    experienceTitle: "システムとサービスの両面で築いたキャリア。",
    roles: [
      {
        period: "2023 — 現在*",
        company: "TOKYO FOOD Co., LTD",
        role: "物流・オペレーション",
        detail:
          "在庫分析、品質確認、棚卸、入出荷調整、フォークリフト作業、多言語でのチーム支援を担当。最近の職務経歴書では、社内向け簡易ツールとWebサイト保守も記載されています。",
        tags: ["在庫管理", "業務改善", "調整力"],
      },
      {
        period: "2022 — 2023",
        company: "Greenstar Wholesale Holding Ltd",
        role: "倉庫アシスタント・接客",
        detail:
          "Excelでの在庫更新、商品品質、棚整理、販売、問い合わせ対応、出荷準備を担当し、在庫の見える化と業務フロー改善を支援しました。",
        tags: ["Excel", "顧客対応", "品質管理"],
      },
      {
        period: "2022",
        company: "LECHO International Limited",
        role: "ITサポート・製品エンジニア",
        detail:
          "POSシステムの設定・保守、顧客別インターフェース、デモ、トラブルシューティングを担当し、要望を実用的な技術対応へつなげました。",
        tags: ["POS", "テクニカルサポート", "要件理解"],
      },
      {
        period: "2018 — 2020",
        company: "TV33 · Atua Trading",
        role: "Web・IT関連職",
        detail:
          "TV33の33GOでVueを用いたレスポンシブUIに携わり、Atua TradingではWebサイト制作・保守、販売、顧客対応を担当しました。",
        tags: ["Vue", "Web運用", "レスポンシブUI"],
      },
      {
        period: "2017",
        company: "Lucror Foreign Exchange",
        role: "事務・ITサポート",
        detail:
          "顧客記録と規制対応ファイルを正確に管理し、業務部門を支援。迅速で信頼性の高い処理に適したソフトウェア選定にも助言しました。",
        tags: ["データ精度", "規制対応記録", "IT支援"],
      },
    ],
    sourceNote: "*現職情報は、提供された最新の履歴書（2025年4月時点）に基づきます。",
    workLabel: "03 / 実績",
    workTitle: "学び、形にしてきたこと。",
    projects: [
      {
        number: "A",
        title: "ナンバープレート認識",
        category: "機械学習",
        body: "大学院で取り組んだ、TensorFlowを用いた学習・検出プロジェクト。",
        meta: "TensorFlow · Python · モデル学習",
      },
      {
        number: "B",
        title: "33GO レスポンシブUI",
        category: "フロントエンド開発",
        body: "Vue、ルーティング、双方向バインディング、ローカルストレージを活用した画面開発。",
        meta: "Vue · Vuex · Webpack · Axios",
      },
      {
        number: "C",
        title: "日中ローカライズ",
        category: "言語・コンテンツ",
        body: "約5年間、動画字幕の翻訳・校正・文化的調整をボランティアとして担当。",
        meta: "翻訳 · 品質確認 · Aegisub",
      },
    ],
    capabilityLabel: "04 / スキルマップ",
    capabilityTitle: "一つのプロフィール、三つの貢献領域。",
    capabilities: [
      {
        title: "Technology",
        lead: "背景を理解し、支え、直し、つくる。",
        items: ["HTML / CSS / JavaScript", "Vue / ASP.NET", "Java / C# / Python / R", "SQL / MySQL / MS SQL", "Git / Node.js"],
      },
      {
        title: "Operations",
        lead: "現場とデジタルの流れを、より確実に。",
        items: ["在庫・品質管理", "Excel / VLOOKUP / ピボット", "物流調整", "業務改善", "顧客サポート"],
      },
      {
        title: "Communication",
        lead: "言語とチームの間に、共通理解をつくる。",
        items: ["中国語", "広東語", "日本語 — JLPT N1", "英語", "翻訳・校正"],
      },
    ],
    educationLabel: "05 / 学歴・資格",
    educationTitle: "実務につながる、確かなIT基盤。",
    education: [
      ["2021—22", "Postgraduate Diploma in Computing", "Unitec Institute of Technology · 120単位 · データサイエンス、機械学習、クラウド、サイバーセキュリティ、IoT、BI"],
      ["2018", "Bachelor of Information Technology", "Whitireia Community Polytechnic · 2018年8月取得"],
      ["2024", "中日ビジネス一般翻訳能力検定 3級", "一般翻訳能力の認定"],
      ["2023", "日本語能力試験 N1", "高度な日本語能力の認定"],
    ],
    quote:
      "元上司からは、時間に正確で、仕事が丁寧かつ正確、礼儀正しく、問題解決に自発性を発揮する人物と評価されています。",
    quoteSource: "— オークランドでの推薦状より",
    contactLabel: "06 / 連絡先",
    contactTitle: "点と点をつなぐ人材をお探しですか？",
    contactBody:
      "IT、オペレーション、顧客ニーズ、国際コミュニケーションが交わるポジションに関心があります。",
    email: "メールを送る",
    footer: "陳 国治 / Guozhi “Sam” Chen · Auckland, New Zealand",
    privacy: "公開プロフィールでは、住所・身分証明などの個人情報を意図的に省いています。",
  },
} as const;

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const t = copy[language];

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Guozhi Chen home">
          <span className="brand-mark">GC</span>
          <span className="brand-name">Guozhi Chen</span>
        </a>
        <nav aria-label="Primary navigation">
          {t.nav.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <div className="language-switcher" aria-label="Language selection">
          <button
            className={language === "en" ? "active" : ""}
            onClick={() => setLanguage("en")}
            aria-pressed={language === "en"}
          >
            EN
          </button>
          <button
            className={language === "ja" ? "active" : ""}
            onClick={() => setLanguage("ja")}
            aria-pressed={language === "ja"}
          >
            日本語
          </button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid-line" aria-hidden="true" />
        <div className="status-pill">
          <span aria-hidden="true" />
          {t.availability}
        </div>
        <div className="hero-copy">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>
            {t.headlineA}
            <span>{t.headlineB}</span>
          </h1>
          <p className="hero-intro">{t.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="mailto:gchen.sam@gmail.com">
              {t.contact} <span aria-hidden="true">↗</span>
            </a>
            <a
              className="button button-secondary"
              href="https://www.linkedin.com/in/gchen-sam"
              target="_blank"
              rel="noreferrer"
            >
              {t.linkedin} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="hero-card" aria-label="Profile monogram">
          <div className="orb orb-one" aria-hidden="true" />
          <div className="orb orb-two" aria-hidden="true" />
          <p className="card-kicker">GUOZHI / SAM</p>
          <div className="monogram" aria-hidden="true">
            G<span>C</span>
          </div>
          <p className="card-caption">People × Systems × Flow</p>
          <div className="card-coordinate">36.85° S / 174.76° E</div>
        </div>
        <a className="scroll-cue" href="#story">
          <span aria-hidden="true">↓</span> {t.scroll}
        </a>
      </section>

      <section className="stat-strip" aria-label="Profile highlights">
        {t.stats.map(([value, label]) => (
          <div className="stat" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </section>

      <section className="section story" id="story">
        <div className="section-label">{t.storyLabel}</div>
        <div className="section-content">
          <h2>{t.storyTitle}</h2>
          <p className="section-lead">{t.storyBody}</p>
          <div className="pillar-grid">
            {t.pillars.map(([title, body], index) => (
              <article className="pillar" key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section experience" id="experience">
        <div className="section-label">{t.experienceLabel}</div>
        <div className="section-content">
          <h2>{t.experienceTitle}</h2>
          <div className="timeline">
            {t.roles.map((role, index) => (
              <article className="role" key={`${role.company}-${role.period}`}>
                <div className="role-index">0{index + 1}</div>
                <div className="role-period">{role.period}</div>
                <div className="role-main">
                  <p className="role-company">{role.company}</p>
                  <h3>{role.role}</h3>
                  <p>{role.detail}</p>
                  <div className="tag-row">
                    {role.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="source-note">{t.sourceNote}</p>
        </div>
      </section>

      <section className="section selected-work" id="work">
        <div className="section-label">{t.workLabel}</div>
        <div className="section-content">
          <h2>{t.workTitle}</h2>
          <div className="project-grid">
            {t.projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span>{project.number}</span>
                  <p>{project.category}</p>
                </div>
                <h3>{project.title}</h3>
                <p className="project-body">{project.body}</p>
                <p className="project-meta">{project.meta}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section capability">
        <div className="section-label">{t.capabilityLabel}</div>
        <div className="section-content">
          <h2>{t.capabilityTitle}</h2>
          <div className="capability-grid">
            {t.capabilities.map((capability, index) => (
              <article key={capability.title}>
                <div className="capability-number">0{index + 1}</div>
                <h3>{capability.title}</h3>
                <p>{capability.lead}</p>
                <ul>
                  {capability.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section education">
        <div className="section-label">{t.educationLabel}</div>
        <div className="section-content">
          <h2>{t.educationTitle}</h2>
          <div className="education-list">
            {t.education.map(([year, title, detail]) => (
              <article key={`${year}-${title}`}>
                <span>{year}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              </article>
            ))}
          </div>
          <blockquote>
            <p>“{t.quote}”</p>
            <cite>{t.quoteSource}</cite>
          </blockquote>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <p className="section-label">{t.contactLabel}</p>
        <h2>{t.contactTitle}</h2>
        <p>{t.contactBody}</p>
        <div className="contact-links">
          <a href="mailto:gchen.sam@gmail.com">
            {t.email} <span aria-hidden="true">↗</span>
          </a>
          <a href="mailto:gchen.sam@gmail.com">gchen.sam@gmail.com</a>
        </div>
        <div className="contact-mark" aria-hidden="true">GC</div>
      </section>

      <footer>
        <p>{t.footer}</p>
        <p>{t.privacy}</p>
        <a href="#top" aria-label="Back to top">↑</a>
      </footer>
    </main>
  );
}
