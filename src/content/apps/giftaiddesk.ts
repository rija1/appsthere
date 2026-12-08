import { l, type AppDefinition } from "@/content/types";

/**
 * Gift Aid Desk — a Gift Aid register for the volunteer treasurer of a small
 * UK charity, church or club: declarations, gifts sorted into trays with the
 * reason, small donations (GASDS) and the HMRC schedule spreadsheet.
 *
 * Facts mirror the app (giftaiddesk repo) and its App Store copy
 * (`store-assets/metadata/listing.md`): free for up to 25 donors with every
 * check, the claim preview and CSV; Gift Aid Desk Pro (one-time, £19.99,
 * United Kingdom only) adds unlimited donors, statement import and the filled
 * HMRC .ods spreadsheet.
 *
 * PRODUCT RULE — never suggest the app is official, connected to HMRC,
 * submits anything, or gives tax advice. Keep it that way when editing.
 *
 * The app is in British English only and sold in the United Kingdom only.
 */
export const giftAidDesk: AppDefinition = {
  slug: "giftaiddesk",
  name: l("Gift Aid Desk", "Gift Aid Desk", "Gift Aid Desk"),
  category: "productivity",

  tagline: l(
    "Your Gift Aid register, ready for the claim.",
    "Votre registre Gift Aid, prêt pour la demande.",
    "你的 Gift Aid 登记簿，随时可以申领。",
  ),
  shortDescription: l(
    "For the volunteer treasurer of a small UK charity, church or club: Gift Aid Desk keeps declarations and gifts, shows which gifts can be claimed and why the others cannot, and prepares the HMRC schedule spreadsheet. It submits nothing and gives no tax advice.",
    "Pour le trésorier bénévole d'une petite association, église ou club britannique : Gift Aid Desk tient les déclarations et les dons, montre quels dons peuvent être réclamés et pourquoi les autres ne le peuvent pas, et prépare le tableur de la demande HMRC. Il ne transmet rien et ne donne pas de conseil fiscal.",
    "为英国小型慈善机构、教会或俱乐部的志愿财务人员而设：Gift Aid Desk 保存捐赠声明与捐款记录，显示哪些捐款可以申领、其他为何不能，并准备 HMRC 申领明细表。它不提交任何内容，也不提供税务建议。",
  ),
  longDescription: l(
    "Gift Aid lets a UK charity claim 25p from HMRC for every pound a taxpayer gives, provided the donor has made a valid declaration. Keeping track of who declared what, which gifts are covered and which deadline applies is usually a spreadsheet and a box of forms. Gift Aid Desk is a register built for that job: each gift lands in a tray — ready to claim, to fix, excluded, claimed — with the reason the rules give, and the claim period becomes the schedule spreadsheet you attach in Charities Online. It does not connect to HMRC, submits nothing, and you remain responsible for your claim.",
    "Le Gift Aid permet à une association britannique de réclamer à l'administration fiscale (HMRC) 25 pence par livre donnée par un contribuable, à condition que le donateur ait signé une déclaration valide. Suivre qui a déclaré quoi, quels dons sont couverts et quel délai s'applique tient d'ordinaire dans un tableur et une boîte de formulaires. Gift Aid Desk est un registre fait pour ce travail : chaque don arrive dans un bac — prêt à réclamer, à corriger, exclu, réclamé — avec la raison que donnent les règles, et la période de la demande devient le tableur à joindre dans Charities Online. Il ne se connecte pas à HMRC, ne transmet rien, et vous restez responsable de votre demande.",
    "Gift Aid 让英国慈善机构可以就纳税人每捐出的一英镑，向英国税务海关总署（HMRC）申领 25 便士，前提是捐赠人已签署有效声明。记录谁签了什么声明、哪些捐款在范围内、适用哪个期限，通常要靠一张电子表格和一盒表格。Gift Aid Desk 正是为此而做的登记簿：每笔捐款都会进入一个托盘——可申领、待修正、已排除、已申领——并附上规则给出的原因；申领期间则生成可在 Charities Online 中附上的明细表。它不连接 HMRC，不提交任何内容，申领责任仍由你承担。",
  ),

  platforms: ["iOS 18+", "iPadOS 18+", "macOS 15+"],
  version: "1.0",
  // Not released yet: the dates below are those of this page. Set both to the
  // real release date when the app clears App Review.
  releasedAt: "2026-12-08",
  updatedAt: "2026-12-08",
  status: "coming-soon",
  heroScene: "giftdesk",

  licenseProductID: "com.appsthere.giftaiddesk.pro",
  // Not on the App Store yet (2026-12-08). Leave undefined until the app is
  // live — apps.apple.com 404s for an app that isn't.
  appStoreUrl: undefined,

  features: [
    {
      id: "declarations",
      icon: "book",
      title: l("Donors and declarations", "Donateurs et déclarations", "捐赠人与声明"),
      description: l(
        "Written, oral or online declarations with their scope — past four years and future, from a date, a single gift or a period — checked against HMRC's guidance, with cancellations.",
        "Déclarations écrites, orales ou en ligne, avec leur portée — quatre années passées et l'avenir, à partir d'une date, un seul don ou une période —, vérifiées d'après les instructions de HMRC, annulations comprises.",
        "书面、口头或在线声明及其适用范围——过去四年及以后、自某日起、单笔捐款或某一期间——按 HMRC 指引核对，并支持撤销。",
      ),
    },
    {
      id: "trays",
      icon: "house",
      title: l("Gifts sorted into trays", "Les dons rangés dans des bacs", "捐款分入托盘"),
      description: l(
        "Ready to claim, To fix, Excluded and Claimed, each gift with the reason. Benefits to donors are checked against the limits.",
        "Prêts à réclamer, À corriger, Exclus et Réclamés, chaque don avec sa raison. Les contreparties aux donateurs sont comparées aux plafonds.",
        "可申领、待修正、已排除与已申领，每笔捐款都附有原因。捐赠人所获回馈会与上限核对。",
      ),
    },
    {
      id: "deadlines",
      icon: "calendar",
      title: l("Deadlines on the Desk", "Les délais sur le Desk", "期限显示在主页"),
      description: l(
        "Gifts close to the four-year claim deadline are flagged, with what would be lost.",
        "Les dons proches du délai de quatre ans pour réclamer sont signalés, avec ce qui serait perdu.",
        "临近四年申领期限的捐款会被标出，并显示可能损失的金额。",
      ),
    },
    {
      id: "gasds",
      icon: "shield",
      title: l("Small donations (GASDS)", "Petits dons (GASDS)", "小额捐款（GASDS）"),
      description: l(
        "Cash and contactless collections, the yearly limit and the matching rule worked out per tax year.",
        "Quêtes en espèces et sans contact, plafond annuel et règle de proportion calculés par année fiscale.",
        "现金与非接触式募捐、年度上限及配比规则，按税务年度计算。",
      ),
    },
    {
      id: "schedule",
      icon: "download",
      title: l("The HMRC schedule spreadsheet", "Le tableur de la demande HMRC", "HMRC 申领明细表"),
      description: l(
        "Choose a period, see the total at 25p per pound line by line, and export HMRC's own spreadsheet (.ods), a CSV, or copy the rows. Record a claim as submitted so the same gifts are never claimed twice.",
        "Choisissez une période, voyez le total à 25 pence par livre ligne par ligne, et exportez le tableur de HMRC (.ods), un CSV, ou copiez les lignes. Marquez la demande comme envoyée pour ne jamais réclamer deux fois les mêmes dons.",
        "选择一个期间，逐行查看按每英镑 25 便士计算的总额，导出 HMRC 官方表格（.ods）、CSV，或直接复制各行。将申领标记为已提交，避免同一笔捐款重复申领。",
      ),
    },
    {
      id: "private",
      icon: "lock",
      title: l("No account, no server", "Sans compte, sans serveur", "无账号、无服务器"),
      description: l(
        "No sign-in, no analytics, nothing collected. Your register is stored on your device and leaves it only in the files you export.",
        "Pas de connexion, pas de mesure d'audience, rien n'est collecté. Votre registre reste sur votre appareil et n'en sort que dans les fichiers que vous exportez.",
        "无需登录，没有统计分析，不收集任何数据。你的登记簿保存在设备上，只会随你导出的文件离开设备。",
      ),
    },
  ],

  featureBlocks: [
    {
      id: "desk-block",
      eyebrow: l("The Desk", "Le Desk", "主页"),
      title: l(
        "What can be claimed, and why not.",
        "Ce qui peut être réclamé, et pourquoi pas.",
        "哪些可以申领，哪些不能及原因。",
      ),
      body: l(
        "The Desk shows the amount ready to claim, the gifts about to pass the deadline and those that need attention — a missing donor, a declaration that does not cover the date — with what putting them right would add. Each accounting period has its own bar: claimed, ready, needs attention, not claimable.",
        "Le Desk montre le montant prêt à réclamer, les dons sur le point de dépasser le délai et ceux qui demandent une correction — un donateur manquant, une déclaration qui ne couvre pas la date —, avec ce que leur correction ajouterait. Chaque exercice a sa barre : réclamé, prêt, à corriger, non réclamable.",
        "主页显示可申领金额、即将超过期限的捐款，以及需要处理的捐款——缺少捐赠人、声明未覆盖该日期——并显示修正后可增加的金额。每个会计期间都有自己的进度条：已申领、可申领、待处理、不可申领。",
      ),
      bullets: [
        l("A reason on every gift that cannot be claimed", "Une raison pour chaque don non réclamable", "每笔不可申领的捐款都附有原因"),
        l("Claim deadline per accounting period", "Délai de demande par exercice", "按会计期间显示申领期限"),
        l("Invented demo data only — never a real charity's", "Données de démonstration inventées uniquement", "仅使用虚构的演示数据"),
      ],
      scene: "giftdesk",
    },
    {
      id: "claim-block",
      eyebrow: l("Charities Online", "Charities Online", "Charities Online"),
      title: l(
        "The schedule, ready to attach.",
        "Le tableur, prêt à joindre.",
        "明细表，随时可以附上。",
      ),
      body: l(
        "Pick the period, choose one line per donor and period if you wish, enter any over-claimed tax, and Gift Aid Desk lays out the schedule with Box 1 and the estimated repayment. You then upload the spreadsheet yourself in HMRC's Charities Online service. Gift Aid Desk is an independent app, not affiliated with, endorsed by or connected to HMRC, GOV.UK or the UK government.",
        "Choisissez la période, une ligne par donateur et par exercice si vous le souhaitez, saisissez un éventuel trop-perçu, et Gift Aid Desk présente le tableur avec la case 1 et le remboursement estimé. Vous déposez ensuite vous-même le fichier dans le service Charities Online de HMRC. Gift Aid Desk est une app indépendante, sans lien avec HMRC, GOV.UK ni le gouvernement britannique, ni approuvée par eux.",
        "选择期间，可按捐赠人和期间合并为一行，填写多申领的税额，Gift Aid Desk 即会列出明细表、第 1 栏日期及预计退款。之后由你自己在 HMRC 的 Charities Online 服务中上传该表格。Gift Aid Desk 是独立应用，与 HMRC、GOV.UK 或英国政府均无关联，也未获其认可。",
      ),
      bullets: [
        l("HMRC's .ods template, as published on GOV.UK", "Le gabarit .ods de HMRC, tel que publié sur GOV.UK", "GOV.UK 发布的 HMRC .ods 模板"),
        l("CSV export and copy of the rows", "Export CSV et copie des lignes", "CSV 导出与复制各行"),
        l("Nothing is sent to HMRC by the app", "L'app n'envoie rien à HMRC", "应用不会向 HMRC 发送任何内容"),
      ],
      scene: "giftclaim",
    },
  ],

  screenshots: [
    {
      id: "shot-desk",
      scene: "giftdesk",
      title: l("The Desk", "Le Desk", "主页"),
      description: l(
        "Ready to claim, needs attention, and each accounting period at a glance.",
        "Prêt à réclamer, à corriger, et chaque exercice en un coup d'œil.",
        "可申领、待处理，以及各会计期间一览。",
      ),
    },
    {
      id: "shot-claim",
      scene: "giftclaim",
      title: l("The claim schedule", "Le tableur de la demande", "申领明细表"),
      description: l(
        "Lines, total donations, Box 1 and the estimated repayment.",
        "Lignes, total des dons, case 1 et remboursement estimé.",
        "行数、捐款总额、第 1 栏与预计退款。",
      ),
    },
  ],

  pricing: [
    {
      id: "free",
      name: l("Free", "Gratuit", "免费版"),
      amountUsd: 0,
      currency: "GBP",
      billing: "free",
      description: l(
        "Up to 25 donors, with every check.",
        "Jusqu'à 25 donateurs, avec toutes les vérifications.",
        "最多 25 位捐赠人，包含全部核对功能。",
      ),
      features: [
        l("Up to 25 donors", "Jusqu'à 25 donateurs", "最多 25 位捐赠人"),
        l("Declarations, trays and reasons", "Déclarations, bacs et raisons", "声明、托盘与原因"),
        l("Small donations (GASDS)", "Petits dons (GASDS)", "小额捐款（GASDS）"),
        l("Claim preview and CSV export", "Aperçu de la demande et export CSV", "申领预览与 CSV 导出"),
        l("iPhone, iPad and Mac", "iPhone, iPad et Mac", "iPhone、iPad 与 Mac"),
      ],
      cta: "download",
      highlighted: false,
    },
    {
      id: "pro",
      name: l("Gift Aid Desk Pro", "Gift Aid Desk Pro", "Gift Aid Desk Pro"),
      amountUsd: 19.99,
      currency: "GBP",
      billing: "one-time",
      description: l(
        "Unlimited donors, import and the HMRC .ods file. One purchase, no subscription.",
        "Donateurs illimités, import et fichier .ods de HMRC. Un seul achat, pas d'abonnement.",
        "捐赠人不限、导入功能与 HMRC .ods 文件。一次购买，无订阅。",
      ),
      features: [
        l("Everything in Free", "Tout le gratuit", "包含免费版全部功能"),
        l("Unlimited donors", "Donateurs illimités", "捐赠人数量不限"),
        l("Import from a CSV statement", "Import depuis un relevé CSV", "从 CSV 对账单导入"),
        l("The filled HMRC .ods spreadsheet", "Le tableur .ods de HMRC rempli", "填好的 HMRC .ods 表格"),
        l("Universal purchase — iPhone, iPad and Mac", "Achat universel — iPhone, iPad et Mac", "通用购买——iPhone、iPad 与 Mac"),
      ],
      cta: "buy",
      highlighted: true,
    },
  ],

  faq: [
    {
      id: "faq-hmrc",
      question: l(
        "Does Gift Aid Desk submit my claim to HMRC?",
        "Gift Aid Desk transmet-il ma demande à HMRC ?",
        "Gift Aid Desk 会替我向 HMRC 提交申领吗？",
      ),
      answer: l(
        "No. The app does not connect to HMRC or to any server. It prepares the schedule spreadsheet; you upload it yourself in Charities Online. Gift Aid Desk is not affiliated with HMRC or the UK government.",
        "Non. L'app ne se connecte ni à HMRC ni à aucun serveur. Elle prépare le tableur ; vous le déposez vous-même dans Charities Online. Gift Aid Desk n'a aucun lien avec HMRC ni avec le gouvernement britannique.",
        "不会。应用不连接 HMRC 或任何服务器。它只准备明细表，由你自己在 Charities Online 中上传。Gift Aid Desk 与 HMRC 及英国政府均无关联。",
      ),
    },
    {
      id: "faq-advice",
      question: l(
        "Is it tax advice?",
        "Est-ce un conseil fiscal ?",
        "这是税务建议吗？",
      ),
      answer: l(
        "No. Gift Aid Desk applies HMRC's published guidance to the records you enter and shows the reason for each result. It gives no tax advice, and you remain responsible for your claim.",
        "Non. Gift Aid Desk applique les instructions publiées par HMRC aux données que vous saisissez et affiche la raison de chaque résultat. Il ne donne pas de conseil fiscal, et vous restez responsable de votre demande.",
        "不是。Gift Aid Desk 将 HMRC 公布的指引应用于你输入的记录，并显示每项结果的原因。它不提供税务建议，申领责任仍由你承担。",
      ),
    },
    {
      id: "faq-privacy",
      question: l(
        "Where are my donors' details stored?",
        "Où sont stockées les données des donateurs ?",
        "捐赠人的资料存在哪里？",
      ),
      answer: l(
        "On your device. Gift Aid Desk has no account, no server and no analytics, and collects nothing. Donor details leave the device only in the files you export yourself.",
        "Sur votre appareil. Gift Aid Desk n'a ni compte, ni serveur, ni mesure d'audience, et ne collecte rien. Les données des donateurs ne quittent l'appareil que dans les fichiers que vous exportez vous-même.",
        "在你的设备上。Gift Aid Desk 没有账号、没有服务器、没有统计分析，也不收集任何数据。捐赠人资料只会随你自己导出的文件离开设备。",
      ),
    },
    {
      id: "faq-pro",
      question: l(
        "What does Gift Aid Desk Pro add?",
        "Qu'ajoute Gift Aid Desk Pro ?",
        "Gift Aid Desk Pro 增加了什么？",
      ),
      answer: l(
        "Donors beyond 25, import from a CSV statement, and the filled HMRC .ods spreadsheet. Every check, the claim preview and the CSV export are free. Pro is a one-time purchase covering iPhone, iPad and Mac; there is no subscription.",
        "Les donateurs au-delà de 25, l'import d'un relevé CSV et le tableur .ods de HMRC rempli. Toutes les vérifications, l'aperçu de la demande et l'export CSV sont gratuits. Pro est un achat unique qui couvre iPhone, iPad et Mac ; il n'y a pas d'abonnement.",
        "超过 25 位的捐赠人、从 CSV 对账单导入，以及填好的 HMRC .ods 表格。全部核对、申领预览与 CSV 导出均免费。Pro 为一次性购买，涵盖 iPhone、iPad 与 Mac，没有订阅。",
      ),
    },
    {
      id: "faq-country",
      question: l(
        "Where is it available?",
        "Où est-il disponible ?",
        "在哪些地区提供？",
      ),
      answer: l(
        "On the UK App Store only: Gift Aid is a UK scheme.",
        "Sur l'App Store britannique uniquement : le Gift Aid est un dispositif britannique.",
        "仅在英国 App Store 上架：Gift Aid 是英国的制度。",
      ),
    },
    {
      id: "faq-support",
      question: l(
        "How do I get help?",
        "Comment obtenir de l'aide ?",
        "如何获得帮助？",
      ),
      answer: l(
        "Write to support@appsthere.com. We can help with the app itself; we cannot advise on your charity's tax position.",
        "Écrivez à support@appsthere.com. Nous pouvons vous aider sur l'app elle-même ; nous ne pouvons pas vous conseiller sur la situation fiscale de votre association.",
        "请写信至 support@appsthere.com。我们可以协助解决应用本身的问题，但无法就你所在机构的税务情况提供建议。",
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
      id: "req-store",
      label: l("App Store", "App Store", "App Store"),
      value: l("United Kingdom only", "Royaume-Uni uniquement", "仅限英国"),
    },
    {
      id: "req-internet",
      label: l("Internet", "Internet", "互联网"),
      value: l(
        "Not required. Only the purchase and its restoration go through the App Store.",
        "Non requis. Seuls l'achat et sa restauration passent par l'App Store.",
        "无需联网。只有购买与恢复购买需通过 App Store。",
      ),
    },
    {
      id: "req-account",
      label: l("Account", "Compte", "账号"),
      value: l("None", "Aucun", "无需账号"),
    },
    {
      id: "req-languages",
      label: l("Languages", "Langues", "语言"),
      value: l(
        "English (UK)",
        "Anglais britannique (l'app n'est pas traduite)",
        "英式英语（应用界面未提供中文）",
      ),
    },
    {
      id: "req-purchase",
      label: l("Purchase", "Achat", "购买"),
      value: l(
        "Free; Gift Aid Desk Pro is a one-time in-app purchase (£19.99)",
        "Gratuit ; Gift Aid Desk Pro est un achat intégré unique (19,99 £)",
        "免费；Gift Aid Desk Pro 为一次性应用内购买（19.99 英镑）",
      ),
    },
  ],

  changelog: [
    {
      version: "1.0",
      date: "2026-12-08",
      title: l("Coming soon", "Bientôt disponible", "即将推出"),
      changes: [
        l("Donors and declarations with validity checks", "Donateurs et déclarations avec contrôle de validité", "捐赠人与声明，附有效性核对"),
        l("Gifts sorted into trays, each with its reason", "Dons rangés dans des bacs, chacun avec sa raison", "捐款分入托盘，并附原因"),
        l("Small donations (GASDS)", "Petits dons (GASDS)", "小额捐款（GASDS）"),
        l("HMRC schedule spreadsheet (.ods) and CSV", "Tableur de la demande HMRC (.ods) et CSV", "HMRC 申领明细表（.ods）与 CSV"),
        l("English (UK)", "Anglais britannique", "英式英语"),
      ],
    },
  ],

  // Not shipped: no reviews. The Reviews section hides itself while empty.
  reviews: [],
};
