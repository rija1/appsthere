import { l, type AppDefinition } from "@/content/types";

/**
 * DayLedger — a day-by-day residency record for people who split the year
 * between New York and somewhere else. Manual entry, no GPS, on-device.
 *
 * Facts here mirror the app (residency repo, target `DayLedger`) and its
 * App Store copy (`store-assets/metadata/description.md`): two separate
 * New York State / New York City counters, the transit and inpatient
 * exceptions attested by the user, the 548-day rule, the Connecticut, New
 * Jersey and Massachusetts packs, California shown as a note and never as a
 * counter, the seven-day "written later" disclosure, the append-only record,
 * the audit report PDF (English only), CSV round-trip and full backup, the
 * free first tax year and the one-time Pro purchase from `iap.md`,
 * deployment targets from `project.yml`.
 *
 * PRODUCT RULE — "no verdict, ever" (SPEC.md): DayLedger counts and
 * documents. Nothing on this page may say or imply that the app tells you
 * whether you are a resident, where your domicile is, what to file, or that
 * a record will be accepted. Keep it that way when editing.
 *
 * The brand name is not localized: "DayLedger" everywhere, contained in the
 * App Store names of both languages ("DayLedger: Residency Record" /
 * "DayLedger – Jours de résidence", validated 2026-11-30).
 */
export const dayLedger: AppDefinition = {
  slug: "dayledger",
  name: l("DayLedger", "DayLedger", "DayLedger"),
  category: "productivity",

  tagline: l(
    "Where you were, written down day by day.",
    "Où vous étiez, consigné jour par jour.",
    "你在哪里，逐日记下。",
  ),
  shortDescription: l(
    "A residency day record for people who split the year between New York and somewhere else: you write each day, published rules do the counting, and the record shows when every line was written. No GPS, no account, one purchase.",
    "Un registre de jours de résidence pour ceux qui partagent l'année entre New York et ailleurs : vous écrivez chaque jour, les règles publiées font le compte, et le registre montre quand chaque ligne a été écrite. Sans GPS, sans compte, un seul achat.",
    "为一年中往返于纽约与其他地方的人准备的居住天数记录：你逐日填写，由公开的规则来计数，记录会显示每一行是何时写下的。无 GPS、无账号、一次购买。",
  ),
  longDescription: l(
    "If you keep a home in New York and spend part of the year elsewhere, the state can treat you as a resident once you pass 183 days there — and in an audit, it is up to you to show where you were, day by day. DayLedger is the record you keep for that day. You write the days yourself, attach what backs them up, and the app counts them under the published rules. It never tells you whether you are a resident, where your domicile is, or what to file: it counts and documents, and those questions stay with you and your adviser.",
    "Si vous gardez un logement à New York et passez une partie de l'année ailleurs, l'État peut vous considérer comme résident au-delà de 183 jours — et en cas de contrôle, c'est à vous de montrer où vous étiez, jour par jour. DayLedger est le registre que vous tenez pour ce jour-là. Vous écrivez les jours vous-même, vous y joignez ce qui les étaye, et l'app les compte selon les règles publiées. Elle ne vous dit jamais si vous êtes résident, où est votre domicile ni quoi déclarer : elle compte et documente, et ces questions restent entre vous et votre conseil.",
    "如果你在纽约保有住所，而一年中有部分时间住在别处，一旦在当地超过 183 天，州政府就可能将你视为居民——而在稽查中，需要由你逐日说明自己身在何处。DayLedger 就是你为那一天准备的记录。日子由你自己填写，附上佐证材料，应用再按公开的规则计数。它从不告诉你是否属于居民、住所在哪里或该如何申报：它只负责计数与存档，这些问题留给你和你的顾问。",
  ),

  platforms: ["iOS 18+", "iPadOS 18+", "macOS 15+"],
  version: "1.0",
  // Not released yet: the dates below are those of this page. Set both to the
  // real release date when the app clears App Review.
  releasedAt: "2026-11-30",
  updatedAt: "2026-11-30",
  status: "coming-soon",
  heroScene: "dayyear",

  licenseProductID: "com.dayledger.app.pro",
  // No App Store Connect record yet (2026-11-30). Leave undefined until the
  // app is live — apps.apple.com 404s for an app that isn't.
  appStoreUrl: undefined,

  features: [
    {
      id: "journal",
      icon: "calendar",
      title: l(
        "A day, or a whole season",
        "Un jour, ou une saison entière",
        "记一天，或记一整季",
      ),
      description: l(
        "Enter one day, or a range in a single gesture: \"Florida, November 1 to April 30\" takes three taps. An optional evening reminder keeps the record current.",
        "Saisissez un jour, ou une plage en un seul geste : « Floride, du 1er novembre au 30 avril » se saisit en trois gestes. Un rappel du soir, si vous le voulez, garde le registre à jour.",
        "可以记一天，也可以一次填入一个区间：「佛罗里达，11 月 1 日至 4 月 30 日」三步即可完成。可选的晚间提醒帮你保持记录不断。",
      ),
    },
    {
      id: "counters",
      icon: "book",
      title: l(
        "Two New York counters",
        "Deux compteurs new-yorkais",
        "纽约的两个计数器",
      ),
      description: l(
        "New York State and New York City are counted separately, as the law has them. Any part of a day counts as a day, with the exceptions the regulations allow — each attested by you, never assumed.",
        "L'État de New York et la ville de New York sont comptés séparément, comme dans la loi. Une partie de journée compte pour un jour, avec les exceptions que prévoit la réglementation — toujours attestées par vous, jamais supposées.",
        "纽约州与纽约市分开计数，与法律的规定一致。一天中的任何一部分都算作一天，法规允许的例外除外——每项例外都由你声明，绝不由应用推定。",
      ),
    },
    {
      id: "evidence",
      icon: "pencil",
      title: l(
        "Evidence on the day itself",
        "La pièce, sur le jour lui-même",
        "佐证直接附在当天",
      ),
      description: l(
        "Attach a receipt photo, a boarding pass or a written note to a day. The Year view lists the days with no entry and the counted days that rest on your word alone.",
        "Joignez à un jour une photo de reçu, une carte d'embarquement ou une note écrite. La vue Année liste les jours sans saisie et les jours comptés qui ne reposent que sur votre parole.",
        "为某一天附上收据照片、登机牌或文字备注。「年度」视图会列出尚未填写的日子，以及仅凭你本人陈述计入的日子。",
      ),
    },
    {
      id: "append-only",
      icon: "shield",
      title: l(
        "Nothing is ever erased",
        "Rien n'est jamais effacé",
        "任何内容都不会被抹去",
      ),
      description: l(
        "A correction keeps the original line and the time it was written. Any line written more than seven days after its day is marked \"written later\", in the app and in the report.",
        "Une correction garde la ligne d'origine et l'heure où elle a été écrite. Toute ligne écrite plus de sept jours après son jour est marquée « écrite plus tard », dans l'app comme dans le dossier.",
        "更正时会保留原始记录及其写入时间。任何在当天之后超过七天才写下的记录，都会在应用和报告中标注为「事后补记」。",
      ),
    },
    {
      id: "report",
      icon: "download",
      title: l(
        "An audit report, and your data",
        "Un dossier d'audit, et vos données",
        "稽查报告，以及你的数据",
      ),
      description: l(
        "Export a PDF report in English: attestation, yearly summary, day-by-day calendar, days with no evidence yet, corrections and an index of attachments. CSV export and import, and a full backup with your photos. Exports are never locked.",
        "Exportez un dossier PDF en anglais : attestation, synthèse annuelle, calendrier jour par jour, jours encore sans preuve, corrections et index des pièces jointes. Export et import CSV, sauvegarde complète avec vos photos. Les exports ne sont jamais verrouillés.",
        "导出英文 PDF 报告：声明页、年度汇总、逐日日历、尚无佐证的日子、更正记录以及附件索引。支持 CSV 导出与导入，以及包含照片的完整备份。导出功能从不上锁。",
      ),
    },
    {
      id: "private",
      icon: "lock",
      title: l(
        "No GPS, no account, no network",
        "Sans GPS, sans compte, sans réseau",
        "无 GPS、无账号、无网络",
      ),
      description: l(
        "Nothing is tracked in the background and nothing is collected. The record lives on your device; it leaves only when you export it yourself.",
        "Rien n'est suivi en arrière-plan et rien n'est collecté. Le registre vit sur votre appareil ; il n'en sort que lorsque vous l'exportez vous-même.",
        "后台不做任何追踪，也不收集任何数据。记录保存在你的设备上，只有你自己导出时才会离开设备。",
      ),
    },
  ],

  featureBlocks: [
    {
      id: "rules-block",
      eyebrow: l("The counting", "Le décompte", "计数方式"),
      title: l(
        "Published rules do the counting.",
        "Les règles publiées font le compte.",
        "由公开的规则来计数。",
      ),
      body: l(
        "DayLedger applies each jurisdiction's own definitions instead of one generic counter. New York State and New York City run side by side. Travel through the state and inpatient hospital stays are exceptions you attest, day by day. The 548-day rule is computed rather than summarised: the app looks for a qualifying window across years, checks the 90-day limit for you, your spouse and your minor children separately, and prorates partial years. \"What if\" shows where a planned trip would leave each count on December 31 — figures only, never a recommendation.",
        "DayLedger applique les définitions propres à chaque juridiction plutôt qu'un compteur générique. L'État de New York et la ville de New York avancent côte à côte. La traversée de l'État et l'hospitalisation sont des exceptions que vous attestez, jour par jour. La règle des 548 jours est calculée, pas résumée : l'app cherche une fenêtre qualifiante à travers les années, vérifie le plafond de 90 jours pour vous, votre conjoint et vos enfants mineurs séparément, et proratise les années partielles. « Et si » montre où un voyage prévu laisserait chaque compteur au 31 décembre — des chiffres, jamais une recommandation.",
        "DayLedger 采用各司法辖区自己的定义，而不是一个通用计数器。纽约州与纽约市并行计数。过境途经本州与住院治疗属于例外，由你逐日声明。548 天规则是算出来的，而不是概括出来的：应用会跨年度寻找符合条件的窗口，分别为你、你的配偶和未成年子女核对 90 天上限，并对不完整的年度按比例折算。「假如」功能显示一次计划中的行程会让各项计数在 12 月 31 日停在哪里——只给数字，从不给建议。",
      ),
      bullets: [
        l(
          "New York State and New York City: two separate counters",
          "État de New York et ville de New York : deux compteurs distincts",
          "纽约州与纽约市：两个独立的计数器",
        ),
        l(
          "Connecticut, New Jersey and Massachusetts follow their own definitions",
          "Le Connecticut, le New Jersey et le Massachusetts suivent leurs propres définitions",
          "康涅狄格、新泽西与马萨诸塞各依其自身定义",
        ),
        l(
          "California is shown for what it is: a presumption weighed on many factors, never a day counter",
          "La Californie est montrée pour ce qu'elle est : une présomption pesée sur de nombreux facteurs, jamais un compteur",
          "加利福尼亚按其本来面目呈现：一项需综合多种因素权衡的推定，而不是天数计数器",
        ),
      ],
      scene: "dayyear",
    },
    {
      id: "record-block",
      eyebrow: l("The record", "Le registre", "记录本身"),
      title: l(
        "A record that says when it was written.",
        "Un registre qui dit quand il a été écrit.",
        "一份会说明自己何时写下的记录。",
      ),
      body: l(
        "The time a line is recorded always comes from the clock, never from what you type. You can still enter the past — a week away is usually written on the way home — but any line written more than seven days after its day is disclosed as \"written later\". Imported lines and restored backups are disclosed too. Withdrawing an entry never deletes it: it stays in the record, marked withdrawn, and appears in the report's corrections register. The report states all of this plainly, so whoever reads it knows what they are looking at.",
        "L'heure d'enregistrement d'une ligne vient toujours de l'horloge, jamais de ce que vous tapez. Vous pouvez tout de même saisir le passé — une semaine d'absence s'écrit souvent au retour — mais toute ligne écrite plus de sept jours après son jour est signalée « écrite plus tard ». Les lignes importées et les sauvegardes restaurées sont signalées aussi. Retirer une saisie ne la supprime jamais : elle reste au registre, marquée retirée, et figure au registre des corrections du dossier. Le dossier dit tout cela en clair : qui le lit sait ce qu'il a sous les yeux.",
        "每一行的记录时间始终取自系统时钟，而不是你输入的内容。你仍然可以补记过去——外出一周，往往是回程路上才写——但任何在当天之后超过七天才写下的记录，都会被标注为「事后补记」。导入的记录与恢复的备份同样会被注明。撤回一条记录并不会删除它：它仍保留在记录中，标记为已撤回，并出现在报告的更正登记里。报告会把这一切写明，让阅读者清楚自己看到的是什么。",
      ),
      bullets: [
        l(
          "Each attachment keeps the date it was added — the report prints it",
          "Chaque pièce garde la date de son ajout — le dossier l'imprime",
          "每份附件都保留添加日期——报告会将其印出",
        ),
        l(
          "Corrections keep the original line and its timestamp",
          "Les corrections gardent la ligne d'origine et son horodatage",
          "更正会保留原始记录及其时间戳",
        ),
        l(
          "The report is in English whatever the app's language",
          "Le dossier est en anglais quelle que soit la langue de l'app",
          "无论应用使用何种语言，报告均为英文",
        ),
      ],
      scene: "dayjournal",
    },
  ],

  screenshots: [
    {
      id: "shot-year",
      scene: "dayyear",
      title: l("The year so far", "L'année en cours", "今年至今"),
      description: l(
        "Each counter, the days with no entry yet, and the counted days that still have no evidence.",
        "Chaque compteur, les jours encore sans saisie, et les jours comptés encore sans preuve.",
        "每个计数器、尚未填写的日子，以及已计入但仍无佐证的日子。",
      ),
    },
    {
      id: "shot-journal",
      scene: "dayjournal",
      title: l("The journal", "Le journal", "日志"),
      description: l(
        "Every day with its jurisdiction, what you attested, and what is attached.",
        "Chaque jour avec sa juridiction, ce que vous avez attesté, et ce qui y est joint.",
        "每一天及其所属辖区、你的声明，以及所附材料。",
      ),
    },
  ],

  pricing: [
    {
      id: "free",
      name: l("Free", "Gratuit", "免费版"),
      amountUsd: 0,
      billing: "free",
      description: l(
        "Your first tax year, free for good, with New York State and New York City.",
        "Votre première année fiscale, gratuite pour toujours, avec l'État et la ville de New York.",
        "你的第一个纳税年度永久免费，包含纽约州与纽约市。",
      ),
      features: [
        l("One tax year — the first one you open", "Une année fiscale — la première que vous ouvrez", "一个纳税年度——你打开的第一个"),
        l("New York State and New York City counters", "Compteurs État de New York et ville de New York", "纽约州与纽约市计数器"),
        l("Evidence attached to each day", "Pièces jointes à chaque jour", "为每一天附加佐证"),
        l("Audit report PDF, CSV export and import", "Dossier d'audit PDF, export et import CSV", "PDF 稽查报告、CSV 导出与导入"),
        l("Full backup with your photos", "Sauvegarde complète avec vos photos", "包含照片的完整备份"),
        l("iPhone, iPad and Mac", "iPhone, iPad et Mac", "iPhone、iPad 与 Mac"),
      ],
      cta: "download",
      highlighted: false,
    },
    {
      id: "pro",
      name: l("DayLedger Pro", "DayLedger Pro", "DayLedger Pro"),
      amountUsd: 39.99,
      billing: "one-time",
      description: l(
        "Every tax year and every state. One purchase, no subscription.",
        "Toutes les années fiscales et tous les États. Un seul achat, pas d'abonnement.",
        "所有纳税年度与所有州。一次购买，无订阅。",
      ),
      features: [
        l("Everything in Free", "Tout le gratuit", "包含免费版全部功能"),
        l("Every tax year", "Toutes les années fiscales", "所有纳税年度"),
        l("Connecticut, New Jersey, Massachusetts, and the California note", "Connecticut, New Jersey, Massachusetts, et la note sur la Californie", "康涅狄格、新泽西、马萨诸塞，以及加利福尼亚说明"),
        l("Universal purchase — iPhone, iPad and Mac", "Achat universel — iPhone, iPad et Mac", "通用购买——iPhone、iPad 与 Mac"),
        l("Restore on any new device", "Restauration sur tout nouvel appareil", "在任何新设备上恢复"),
      ],
      cta: "buy",
      highlighted: true,
    },
  ],

  faq: [
    {
      id: "faq-verdict",
      question: l(
        "Does DayLedger tell me whether I am a resident?",
        "DayLedger me dit-il si je suis résident ?",
        "DayLedger 会告诉我是否属于居民吗？",
      ),
      answer: l(
        "No, and it never will. DayLedger counts the days you record under each jurisdiction's published rules and documents them. Whether you are a resident, where your domicile is, and what to file depend on facts and judgment the app does not have — those questions are for you and your tax adviser. DayLedger is not tax or legal advice.",
        "Non, et il ne le fera jamais. DayLedger compte les jours que vous consignez selon les règles publiées de chaque juridiction, et les documente. Savoir si vous êtes résident, où est votre domicile et quoi déclarer dépend de faits et d'une appréciation que l'app n'a pas — ces questions sont pour vous et votre conseil fiscal. DayLedger n'est pas un conseil fiscal ni juridique.",
        "不会，而且永远不会。DayLedger 按各辖区公开的规则，对你记录的天数进行计数并存档。你是否属于居民、住所在哪里、该如何申报，取决于应用并不掌握的事实与判断——这些问题应由你和你的税务顾问来回答。DayLedger 不构成税务或法律建议。",
      ),
    },
    {
      id: "faq-gps",
      question: l(
        "Why is there no GPS tracking?",
        "Pourquoi n'y a-t-il pas de suivi GPS ?",
        "为什么没有 GPS 追踪？",
      ),
      answer: l(
        "By design. DayLedger is a record you write, not a trace collected in the background: there is no location tracking, no account and no network code at all. Each day carries where you say you were and what you attached to back it up — a receipt photo, a boarding pass, a note.",
        "C'est voulu. DayLedger est un registre que vous écrivez, pas une trace collectée en arrière-plan : il n'y a ni suivi de position, ni compte, ni le moindre code réseau. Chaque jour porte le lieu que vous déclarez et ce que vous y avez joint pour l'étayer — photo de reçu, carte d'embarquement, note.",
        "这是有意为之。DayLedger 是由你书写的记录，而不是后台采集的轨迹：没有位置追踪、没有账号，也没有任何联网代码。每一天记载的是你声明的所在地，以及你为佐证而附上的材料——收据照片、登机牌、备注。",
      ),
    },
    {
      id: "faq-past",
      question: l(
        "Can I enter days from the past?",
        "Puis-je saisir des jours passés ?",
        "可以补记过去的日子吗？",
      ),
      answer: l(
        "Yes. A week away is usually written on the way back, and an existing spreadsheet can be imported as CSV. What DayLedger never does is change when a line was recorded: that time comes from the clock. A line written more than seven days after its day is marked \"written later\", and imported lines and restored backups are disclosed as such, in the app and in the report.",
        "Oui. Une semaine d'absence s'écrit souvent au retour, et un tableur existant s'importe en CSV. Ce que DayLedger ne fait jamais, c'est modifier le moment où une ligne a été enregistrée : il vient de l'horloge. Une ligne écrite plus de sept jours après son jour est marquée « écrite plus tard », et les lignes importées comme les sauvegardes restaurées sont signalées comme telles, dans l'app et dans le dossier.",
        "可以。外出一周，往往是回程时才写；已有的电子表格也可以用 CSV 导入。DayLedger 绝不会做的，是改动一行记录的写入时间：该时间取自系统时钟。在当天之后超过七天才写下的记录会标注为「事后补记」，导入的记录和恢复的备份也会在应用与报告中如实注明。",
      ),
    },
    {
      id: "faq-report",
      question: l(
        "What is in the audit report?",
        "Que contient le dossier d'audit ?",
        "稽查报告包含哪些内容？",
      ),
      answer: l(
        "A PDF in English: an attestation page, a yearly summary, a day-by-day calendar with the rule applied and the evidence behind each day, the days with no evidence yet, the corrections, and an index of attached documents. It sets out what you recorded and when; it does not conclude anything about your status, and how an auditor weighs it is not something an app can promise.",
        "Un PDF en anglais : une page d'attestation, une synthèse annuelle, un calendrier jour par jour avec la règle appliquée et la pièce de chaque jour, les jours encore sans preuve, les corrections, et un index des pièces jointes. Il expose ce que vous avez consigné et quand ; il ne conclut rien sur votre statut, et la façon dont un contrôleur l'appréciera n'est pas une chose qu'une app peut promettre.",
        "一份英文 PDF：声明页、年度汇总、标明所适用规则与每日佐证的逐日日历、尚无佐证的日子、更正记录，以及附件索引。它陈述的是你记录了什么、何时记录；它不对你的身份下任何结论，稽查人员如何采信也不是一款应用所能承诺的。",
      ),
    },
    {
      id: "faq-states",
      question: l(
        "Which states are covered?",
        "Quels États sont couverts ?",
        "涵盖哪些州？",
      ),
      answer: l(
        "New York State and New York City, as two separate counters, are included in the free tier. DayLedger Pro adds Connecticut, New Jersey and Massachusetts, each with its own definitions. California is not a day counter: its rule is a presumption weighed on many factors, and the app shows it as an explanatory note only.",
        "L'État de New York et la ville de New York, en deux compteurs distincts, sont inclus dans le palier gratuit. DayLedger Pro ajoute le Connecticut, le New Jersey et le Massachusetts, chacun avec ses propres définitions. La Californie n'est pas un compteur de jours : sa règle est une présomption pesée sur de nombreux facteurs, et l'app la présente uniquement comme une note explicative.",
        "纽约州与纽约市作为两个独立的计数器，包含在免费版中。DayLedger Pro 增加康涅狄格、新泽西与马萨诸塞，各依其自身定义。加利福尼亚不是天数计数器：其规则是一项需综合多种因素权衡的推定，应用仅将其作为说明性备注呈现。",
      ),
    },
    {
      id: "faq-privacy",
      question: l(
        "Where is my data, and what do you collect?",
        "Où sont mes données, et que collectez-vous ?",
        "我的数据存在哪里？你们会收集什么？",
      ),
      answer: l(
        "Your record and its attachments are stored on your device. We collect nothing: no account, no analytics, no third-party SDK, no network code. The app never asks for a Social Security Number. The only things that leave the device are the files you export yourself and, if you choose to write to us, your email. Because nothing is stored on our side, keeping a backup is up to you — the full backup includes your photos.",
        "Votre registre et ses pièces jointes sont stockés sur votre appareil. Nous ne collectons rien : pas de compte, pas de statistiques, pas de SDK tiers, pas de code réseau. L'app ne demande jamais de numéro de sécurité sociale. Ne quittent l'appareil que les fichiers que vous exportez vous-même et, si vous choisissez de nous écrire, votre courriel. Comme rien n'est stocké chez nous, la sauvegarde vous revient — la sauvegarde complète inclut vos photos.",
        "你的记录及其附件保存在你的设备上。我们不收集任何数据：无账号、无统计分析、无第三方 SDK、无联网代码。应用从不索取社会安全号。离开设备的只有你自己导出的文件，以及在你选择联系我们时发出的邮件。由于我们这边不存储任何内容，备份需要由你自己保管——完整备份包含你的照片。",
      ),
    },
    {
      id: "faq-pro",
      question: l(
        "What is free, and what does Pro add?",
        "Qu'est-ce qui est gratuit, et qu'apporte Pro ?",
        "哪些功能免费？Pro 增加了什么？",
      ),
      answer: l(
        "Your first tax year is free, for good, with New York State and New York City. DayLedger Pro is a one-time in-app purchase, billed by Apple, that opens every tax year and the other states; it covers iPhone, iPad and Mac, and there is no subscription. Reports, CSV, backups and imports are never restricted, with or without Pro.",
        "Votre première année fiscale est gratuite, pour toujours, avec l'État et la ville de New York. DayLedger Pro est un achat intégré unique, facturé par Apple, qui ouvre toutes les années fiscales et les autres États ; il couvre iPhone, iPad et Mac, sans abonnement. Dossiers, CSV, sauvegardes et imports ne sont jamais restreints, avec ou sans Pro.",
        "你的第一个纳税年度永久免费，包含纽约州与纽约市。DayLedger Pro 是由 Apple 计费的一次性应用内购买，可开启所有纳税年度及其他各州；适用于 iPhone、iPad 与 Mac，无订阅。无论是否购买 Pro，报告、CSV、备份与导入都不受限制。",
      ),
    },
    {
      id: "faq-support",
      question: l(
        "Something's wrong, or I have a question. How do I reach you?",
        "Un problème, ou une question ? Comment vous joindre ?",
        "遇到问题或有疑问，如何联系？",
      ),
      answer: l(
        "Email support@appsthere.com, or use Settings → Help → Contact in the app: it prepares a message with the app version and your system version, and never includes anything you have recorded. We can help with how the app works; we cannot advise on your tax situation.",
        "Écrivez à support@appsthere.com, ou passez par Réglages → Aide → Contacter dans l'app : elle prépare un message avec la version de l'app et celle de votre système, sans jamais y joindre ce que vous avez consigné. Nous pouvons vous aider sur le fonctionnement de l'app ; nous ne pouvons pas vous conseiller sur votre situation fiscale.",
        "请发送邮件至 support@appsthere.com，或在应用中前往「设置 → 帮助 → 联系」：它会生成一封附有应用版本与系统版本的邮件，绝不包含你记录的任何内容。我们可以解答应用的使用问题，但无法就你的税务情况提供建议。",
      ),
    },
  ],

  requirements: [
    {
      id: "req-os",
      label: l("Operating system", "Système d'exploitation", "操作系统"),
      value: l(
        "iOS 18+, iPadOS 18+, or macOS 15 Sequoia+",
        "iOS 18+, iPadOS 18+ ou macOS 15 Sequoia+",
        "iOS 18 及以上、iPadOS 18 及以上，或 macOS 15 Sequoia 及以上",
      ),
    },
    {
      id: "req-location",
      label: l("Location", "Localisation", "定位"),
      value: l(
        "Never requested — days are entered by hand",
        "Jamais demandée — les jours se saisissent à la main",
        "从不请求——日子由手动填写",
      ),
    },
    {
      id: "req-internet",
      label: l("Internet", "Internet", "互联网"),
      value: l(
        "Never required — the app has no account and no server",
        "Jamais requis — l'app n'a ni compte ni serveur",
        "完全不需要——应用没有账号，也没有服务器",
      ),
    },
    {
      id: "req-languages",
      label: l("Languages", "Langues", "语言"),
      value: l(
        "English and French; the audit report is always in English",
        "Anglais et français ; le dossier d'audit est toujours en anglais",
        "英语与法语；稽查报告始终为英文",
      ),
    },
    {
      id: "req-purchase",
      label: l("Purchase", "Achat", "购买"),
      value: l(
        "Free download; Pro is a one-time in-app purchase (universal across iPhone, iPad, Mac)",
        "Téléchargement gratuit ; Pro est un achat intégré unique (universel iPhone, iPad, Mac)",
        "免费下载；Pro 为一次性应用内购买（iPhone、iPad、Mac 通用）",
      ),
    },
  ],

  changelog: [
    {
      version: "1.0",
      date: "2026-11-30",
      title: l("Coming soon", "Bientôt disponible", "即将推出"),
      changes: [
        l(
          "Day journal with single-day and range entry, and an optional evening reminder",
          "Journal des jours avec saisie à la journée ou par plage, et rappel du soir optionnel",
          "逐日日志，支持单日与区间填写，并提供可选的晚间提醒",
        ),
        l(
          "Separate New York State and New York City counters, with attested transit and inpatient exceptions",
          "Compteurs distincts État de New York et ville de New York, avec exceptions de transit et d'hospitalisation attestées",
          "纽约州与纽约市独立计数，过境与住院例外须经声明",
        ),
        l(
          "548-day rule computed across years; Connecticut, New Jersey and Massachusetts; California as a note",
          "Règle des 548 jours calculée à travers les années ; Connecticut, New Jersey et Massachusetts ; la Californie en note",
          "跨年度计算 548 天规则；康涅狄格、新泽西与马萨诸塞；加利福尼亚以说明形式呈现",
        ),
        l(
          "Evidence attached to each day; append-only record with the \"written later\" disclosure",
          "Pièces jointes à chaque jour ; registre sans suppression avec la mention « écrite plus tard »",
          "为每一天附加佐证；只增不删的记录，并标注「事后补记」",
        ),
        l(
          "\"What if\" projection to December 31",
          "Projection « Et si » au 31 décembre",
          "「假如」推算至 12 月 31 日",
        ),
        l(
          "Audit report PDF, CSV export and import, full backup with photos",
          "Dossier d'audit PDF, export et import CSV, sauvegarde complète avec photos",
          "PDF 稽查报告、CSV 导出与导入、包含照片的完整备份",
        ),
        l("English and French", "Anglais et français", "英语与法语"),
      ],
    },
  ],

  // Not shipped: no reviews. The Reviews section hides itself while empty.
  reviews: [],
};
