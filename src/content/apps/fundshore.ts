import { l, type AppDefinition } from "@/content/types";

/**
 * Fundshore — Form 8621 (PFIC) figures and FBAR / Form 8938 threshold checks
 * for US persons with foreign funds and foreign accounts. On-device.
 *
 * Facts here mirror the app (fundshore repo) and its App Store copy
 * (`store-assets/metadata/description.md`): the foreign accounts module is
 * free and unlimited (FBAR and Form 8938 worksheets, PDF and CSV), one fund
 * is calculated in full on screen for free, Fundshore Pro (one-time, from
 * `PRICING.md`) adds further funds and the Form 8621 worksheets. Section
 * 1291, mark-to-market and QEF; Treasury year-end rates 2020 to 2025.
 *
 * PRODUCT RULE — calculation and documentation, never tax advice: nothing on
 * this page may say or imply that the app tells you whether you must file,
 * which election to make, what you owe overall, or that it files anything.
 * Keep it that way when editing.
 *
 * The app is in English only; this page is translated, the app is not, and
 * the Languages requirement says so.
 */
export const fundshore: AppDefinition = {
  slug: "fundshore",
  name: l("Fundshore", "Fundshore", "Fundshore"),
  category: "productivity",

  tagline: l(
    "Your Form 8621 figures, line by line.",
    "Vos chiffres du formulaire 8621, ligne par ligne.",
    "8621 表的数字，逐行算清。",
  ),
  shortDescription: l(
    "For US persons with funds or bank accounts abroad: Fundshore works out the Form 8621 figures for each foreign fund and checks whether the FBAR and Form 8938 thresholds are crossed. It calculates and documents; it does not give tax advice and files nothing.",
    "Pour les contribuables américains qui ont des fonds ou des comptes à l'étranger : Fundshore calcule les chiffres du formulaire 8621 pour chaque fonds étranger et vérifie si les seuils du FBAR et du formulaire 8938 sont franchis. Il calcule et documente ; il ne donne pas de conseil fiscal et ne dépose rien.",
    "为在海外持有基金或银行账户的美国纳税人准备：Fundshore 为每只外国基金计算 8621 表的数字，并核对是否超过 FBAR 与 8938 表的门槛。它只负责计算与存档，不提供税务建议，也不代为申报。",
  ),
  longDescription: l(
    "If you are a US person holding a fund outside the United States, that fund is probably a PFIC, and each one needs its own Form 8621 every year. Foreign bank accounts bring the FBAR and Form 8938 with them. Fundshore does the arithmetic and keeps the record: you enter balances and fund transactions, and the app lays the results out like the forms, each figure tagged with its line number. It never tells you which election to make, whether you must file, or what you owe overall. Have a qualified preparer review the figures before you file.",
    "Si vous êtes contribuable américain et détenez un fonds hors des États-Unis, ce fonds est probablement une PFIC, et chacun exige son propre formulaire 8621 chaque année. Les comptes bancaires étrangers amènent avec eux le FBAR et le formulaire 8938. Fundshore fait le calcul et tient le registre : vous saisissez les soldes et les opérations sur vos fonds, et l'app présente les résultats comme les formulaires, chaque chiffre portant son numéro de ligne. Elle ne vous dit jamais quelle option choisir, si vous devez déclarer, ni ce que vous devez au total. Faites relire les chiffres par un préparateur qualifié avant de déclarer.",
    "如果你是美国纳税人，并在美国境外持有基金，这只基金很可能属于 PFIC，而每一只每年都需要单独填报一份 8621 表。外国银行账户则会带来 FBAR 与 8938 表。Fundshore 负责计算并保存记录：你输入余额和基金交易，应用按表格的样式呈现结果，每个数字都标明对应的行号。它从不告诉你该做哪种选择、是否必须申报，或总共应缴多少。申报前，请让合格的报税人员复核这些数字。",
  ),

  platforms: ["iOS 18+", "iPadOS 18+", "macOS 15+"],
  version: "1.0",
  // Not released yet: the dates below are those of this page. Set both to the
  // real release date when the app clears App Review.
  releasedAt: "2026-12-05",
  updatedAt: "2026-12-05",
  status: "coming-soon",
  heroScene: "fundoverview",

  licenseProductID: "com.appsthere.fundshore.pro",
  // Not on the App Store yet (2026-12-05). Leave undefined until the app is
  // live — apps.apple.com 404s for an app that isn't.
  appStoreUrl: undefined,

  features: [
    {
      id: "accounts",
      icon: "house",
      title: l(
        "FBAR and Form 8938, checked",
        "FBAR et formulaire 8938, vérifiés",
        "核对 FBAR 与 8938 表",
      ),
      description: l(
        "Enter each account's highest balance and year-end balance in its own currency. Fundshore adds up the maximum values against the $10,000 FBAR threshold and compares your totals with the Form 8938 thresholds for your filing status and where you live.",
        "Saisissez le plus haut solde et le solde de fin d'année de chaque compte, dans sa devise. Fundshore additionne les valeurs maximales face au seuil FBAR de 10 000 $ et compare vos totaux aux seuils du formulaire 8938 selon votre situation et votre lieu de résidence.",
        "以账户本币输入每个账户的年内最高余额和年末余额。Fundshore 汇总最高值并对照 FBAR 的 10,000 美元门槛，再按你的申报身份和居住地，将合计数与 8938 表的门槛比较。",
      ),
    },
    {
      id: "register",
      icon: "book",
      title: l(
        "A register for each fund",
        "Un registre par fonds",
        "每只基金一本登记簿",
      ),
      description: l(
        "Purchases, distributions, sales (first in, first out, or a block you pick) and year-end prices, kept year after year so the holding period is always there when the calculation needs it.",
        "Achats, distributions, cessions (premier entré, premier sorti, ou le bloc que vous désignez) et prix de fin d'année, tenus année après année : la durée de détention est toujours là quand le calcul en a besoin.",
        "买入、分配、卖出（先进先出，或由你指定批次）以及年末价格，逐年保存，计算需要持有期时随时可用。",
      ),
    },
    {
      id: "section-1291",
      icon: "calendar",
      title: l(
        "Section 1291, worked through",
        "Section 1291, calculée de bout en bout",
        "第 1291 条，完整演算",
      ),
      description: l(
        "The default treatment: excess distribution, allocation across your holding period day by day, tax at the highest rate of each prior year, and the interest charge — shown as lines 15a to 16f, with the working behind line 16a.",
        "Le régime par défaut : distribution excédentaire, répartition jour par jour sur la durée de détention, impôt au taux le plus élevé de chaque année antérieure, et intérêts — présentés en lignes 15a à 16f, avec le détail de la ligne 16a.",
        "默认处理方式：超额分配、按持有期逐日分摊、按各以往年度的最高税率计税，以及利息费用——以第 15a 至 16f 行呈现，并附第 16a 行的演算过程。",
      ),
    },
    {
      id: "elections",
      icon: "pencil",
      title: l(
        "Mark-to-market and QEF",
        "Mark-to-market et QEF",
        "按市值计价与 QEF",
      ),
      description: l(
        "Part IV: yearly gain or loss, adjusted basis and unreversed inclusions. Part III: the ordinary earnings and net capital gain from your fund's annual statement, and the basis that follows. The app computes the treatment you select; it does not choose one for you.",
        "Partie IV : gain ou perte de l'année, base ajustée et inclusions non reprises. Partie III : les revenus ordinaires et la plus-value nette du relevé annuel de votre fonds, et la base qui en découle. L'app calcule le régime que vous sélectionnez ; elle ne choisit pas à votre place.",
        "第 IV 部分：年度损益、调整后的计税基础与未转回的计入额。第 III 部分：基金年度报表中的普通收益与净资本利得，以及由此得出的计税基础。应用按你选定的处理方式计算，不替你做选择。",
      ),
    },
    {
      id: "worksheets",
      icon: "download",
      title: l(
        "Worksheets for you or your preparer",
        "Des feuilles pour vous ou votre préparateur",
        "给你或报税人员的工作表",
      ),
      description: l(
        "Export the FBAR, Form 8938 and Form 8621 worksheets as PDF and CSV. Every page carries the rule applied and the reminder that it is not tax advice.",
        "Exportez les feuilles FBAR, 8938 et 8621 en PDF et en CSV. Chaque page porte la règle appliquée et le rappel qu'il ne s'agit pas d'un conseil fiscal.",
        "将 FBAR、8938 表与 8621 表的工作表导出为 PDF 和 CSV。每一页都注明所依据的规则，并提示这不是税务建议。",
      ),
    },
    {
      id: "private",
      icon: "lock",
      title: l(
        "No account, no server",
        "Sans compte, sans serveur",
        "无账号、无服务器",
      ),
      description: l(
        "No sign-in, no analytics, nothing collected. Your figures are stored on your device and leave it only in the files you export.",
        "Pas de connexion, pas de mesure d'audience, rien n'est collecté. Vos chiffres restent sur votre appareil et n'en sortent que dans les fichiers que vous exportez.",
        "无需登录，没有统计分析，不收集任何数据。你的数字保存在设备上，只会随你导出的文件离开设备。",
      ),
    },
  ],

  featureBlocks: [
    {
      id: "form-block",
      eyebrow: l("Form 8621", "Formulaire 8621", "8621 表"),
      title: l(
        "Laid out like the form.",
        "Présenté comme le formulaire.",
        "按表格的样式呈现。",
      ),
      body: l(
        "Each fund's result follows the form itself: Part I, then Part III, IV or V depending on the treatment you selected, each figure tagged with its line number so it can be copied across. Every result names the rule it applies, and where the form instructions are silent, the app says which reading it follows. Conversion uses the Treasury year-end rates built into the app (2020 to 2025), or a rate you enter along with its source.",
        "Le résultat de chaque fonds suit le formulaire lui-même : partie I, puis partie III, IV ou V selon le régime que vous avez sélectionné, chaque chiffre portant son numéro de ligne pour être reporté. Chaque résultat nomme la règle qu'il applique, et là où les instructions sont muettes, l'app dit quelle lecture elle suit. La conversion utilise les taux de fin d'année du Trésor intégrés à l'app (2020 à 2025), ou un taux que vous saisissez avec sa source.",
        "每只基金的结果都依表格本身排列：第 I 部分，然后按你选定的处理方式进入第 III、IV 或 V 部分，每个数字都标明行号，便于誊录。每项结果都注明所依据的规则；表格说明未作规定之处，应用会说明它采用的解读。换算使用应用内置的美国财政部年末汇率（2020 至 2025 年），或你自行输入并注明来源的汇率。",
      ),
      bullets: [
        l(
          "Section 1291: lines 15a to 16f, block by block, with the line 16a allocation",
          "Section 1291 : lignes 15a à 16f, bloc par bloc, avec la répartition de la ligne 16a",
          "第 1291 条：第 15a 至 16f 行，逐批次计算，并附第 16a 行的分摊",
        ),
        l(
          "Mark-to-market (Part IV) and QEF (Part III)",
          "Mark-to-market (partie IV) et QEF (partie III)",
          "按市值计价（第 IV 部分）与 QEF（第 III 部分）",
        ),
        l(
          "Yearly rate tables are included in the purchase",
          "Les tables de taux annuelles sont incluses dans l'achat",
          "每年的税率与汇率表更新已包含在购买内",
        ),
      ],
      scene: "fundform",
    },
    {
      id: "limits-block",
      eyebrow: l("Its limits", "Ses limites", "它的边界"),
      title: l(
        "Honest about what it does not do.",
        "Honnête sur ce qu'elle ne fait pas.",
        "对不做的事直言不讳。",
      ),
      body: l(
        "Fundshore is a calculation and record-keeping tool. Settings lists what it does not compute — among them the first year of a mark-to-market election on a fund already under section 1291, and sales of QEF shares. It does not decide what counts as a financial account, does not choose an election, and does not file anything. It is not affiliated with the IRS or FinCEN.",
        "Fundshore est un outil de calcul et de tenue de registre. Les réglages listent ce qu'elle ne calcule pas — notamment la première année d'une option mark-to-market sur un fonds déjà sous la section 1291, et les cessions de parts QEF. Elle ne décide pas de ce qui constitue un compte financier, ne choisit pas d'option et ne dépose rien. Elle n'est affiliée ni à l'IRS ni au FinCEN.",
        "Fundshore 是一款计算与记录工具。「设置」中列出了它不计算的情形——例如已适用第 1291 条的基金在选择按市值计价的第一年，以及 QEF 份额的卖出。它不判断什么属于金融账户，不替你做选择，也不代为申报。它与美国国税局（IRS）和 FinCEN 均无关联。",
      ),
      bullets: [
        l(
          "A \"Not tax advice\" screen at first launch, and a reminder on every exported page",
          "Un écran « Pas un conseil fiscal » au premier lancement, et un rappel sur chaque page exportée",
          "首次启动时显示「非税务建议」页面，每一页导出文件上也有提示",
        ),
        l(
          "The situations it does not compute are listed in the app",
          "Les situations non calculées sont listées dans l'app",
          "应用内列明了不予计算的情形",
        ),
        l(
          "Have a qualified preparer review the figures before you file",
          "Faites relire les chiffres par un préparateur qualifié avant de déclarer",
          "申报前请让合格的报税人员复核数字",
        ),
      ],
      scene: "fundoverview",
    },
  ],

  screenshots: [
    {
      id: "shot-overview",
      scene: "fundoverview",
      title: l("The year at a glance", "L'année en un coup d'œil", "年度一览"),
      description: l(
        "FBAR, Form 8938 and Form 8621: the key figure and the deadline for each.",
        "FBAR, formulaire 8938 et formulaire 8621 : le chiffre clé et l'échéance de chacun.",
        "FBAR、8938 表与 8621 表：各自的关键数字与截止日期。",
      ),
    },
    {
      id: "shot-form",
      scene: "fundform",
      title: l("Part V, line by line", "La partie V, ligne par ligne", "第 V 部分，逐行呈现"),
      description: l(
        "A section 1291 fund, with each figure tagged with its Form 8621 line.",
        "Un fonds sous la section 1291, chaque chiffre portant sa ligne du formulaire 8621.",
        "一只适用第 1291 条的基金，每个数字都标明其在 8621 表中的行号。",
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
        "Every foreign account, and one fund calculated in full on screen.",
        "Tous vos comptes étrangers, et un fonds calculé en entier à l'écran.",
        "所有外国账户，以及一只在屏幕上完整计算的基金。",
      ),
      features: [
        l("Unlimited foreign accounts, every year", "Comptes étrangers illimités, toutes les années", "外国账户数量不限，覆盖所有年度"),
        l("FBAR and Form 8938 threshold checks", "Vérification des seuils FBAR et 8938", "核对 FBAR 与 8938 表门槛"),
        l("FBAR and Form 8938 worksheets, PDF and CSV", "Feuilles FBAR et 8938, PDF et CSV", "FBAR 与 8938 表工作表，PDF 与 CSV"),
        l("One fund, every year, calculated in full on screen", "Un fonds, toutes les années, calculé en entier à l'écran", "一只基金，所有年度，在屏幕上完整计算"),
        l("iPhone, iPad and Mac", "iPhone, iPad et Mac", "iPhone、iPad 与 Mac"),
      ],
      cta: "download",
      highlighted: false,
    },
    {
      id: "pro",
      name: l("Fundshore Pro", "Fundshore Pro", "Fundshore Pro"),
      amountUsd: 49.99,
      billing: "one-time",
      description: l(
        "More funds and the Form 8621 worksheets. One purchase, no subscription.",
        "Davantage de fonds et les feuilles du formulaire 8621. Un seul achat, pas d'abonnement.",
        "更多基金，以及 8621 表工作表。一次购买，无订阅。",
      ),
      features: [
        l("Everything in Free", "Tout le gratuit", "包含免费版全部功能"),
        l("Additional funds", "Fonds supplémentaires", "更多基金"),
        l("Form 8621 worksheets as PDF and CSV", "Feuilles du formulaire 8621 en PDF et CSV", "8621 表工作表，PDF 与 CSV"),
        l("Yearly rate tables included", "Tables de taux annuelles incluses", "包含每年的税率与汇率表更新"),
        l("Universal purchase — iPhone, iPad and Mac", "Achat universel — iPhone, iPad et Mac", "通用购买——iPhone、iPad 与 Mac"),
        l("Restore on any new device", "Restauration sur tout nouvel appareil", "在任何新设备上恢复"),
      ],
      cta: "buy",
      highlighted: true,
    },
  ],

  faq: [
    {
      id: "faq-advice",
      question: l(
        "Does Fundshore give tax advice?",
        "Fundshore donne-t-il des conseils fiscaux ?",
        "Fundshore 提供税务建议吗？",
      ),
      answer: l(
        "No. Fundshore calculates and documents. It does not give tax, legal or investment advice, does not tell you which election to make or whether you must file, and does not work out what you owe overall. Have a qualified preparer review the figures before you file.",
        "Non. Fundshore calcule et documente. Il ne donne pas de conseil fiscal, juridique ou d'investissement, ne vous dit pas quelle option choisir ni si vous devez déclarer, et ne calcule pas ce que vous devez au total. Faites relire les chiffres par un préparateur qualifié avant de déclarer.",
        "不提供。Fundshore 只负责计算与存档。它不提供税务、法律或投资建议，不告诉你该做哪种选择或是否必须申报，也不计算你总共应缴多少。申报前，请让合格的报税人员复核这些数字。",
      ),
    },
    {
      id: "faq-filing",
      question: l(
        "Does it file the FBAR or Form 8621 for me?",
        "Dépose-t-il le FBAR ou le formulaire 8621 à ma place ?",
        "它会替我提交 FBAR 或 8621 表吗？",
      ),
      answer: l(
        "No. Fundshore files nothing and sends nothing to the IRS or FinCEN. It produces worksheets, as PDF and CSV, that you or your preparer copy onto the forms. Fundshore is not affiliated with any government agency.",
        "Non. Fundshore ne dépose rien et n'envoie rien à l'IRS ni au FinCEN. Il produit des feuilles de calcul, en PDF et en CSV, que vous ou votre préparateur reportez sur les formulaires. Fundshore n'est affilié à aucune administration.",
        "不会。Fundshore 不提交任何文件，也不向 IRS 或 FinCEN 发送任何内容。它生成 PDF 和 CSV 工作表，由你或报税人员誊录到表格上。Fundshore 与任何政府机构均无关联。",
      ),
    },
    {
      id: "faq-treatments",
      question: l(
        "Which PFIC treatments does it compute?",
        "Quels régimes PFIC calcule-t-il ?",
        "它计算哪些 PFIC 处理方式？",
      ),
      answer: l(
        "Section 1291 (the default when no election was made), mark-to-market, and QEF. Some situations are not computed at all, such as the first year of a mark-to-market election on a fund already under section 1291, sales of QEF shares, and funds held through another entity. The full list is in the app, under Settings.",
        "La section 1291 (le régime par défaut en l'absence d'option), le mark-to-market et le QEF. Certaines situations ne sont pas calculées du tout, comme la première année d'une option mark-to-market sur un fonds déjà sous la section 1291, les cessions de parts QEF et les fonds détenus à travers une autre entité. La liste complète est dans l'app, dans les réglages.",
        "第 1291 条（未作任何选择时的默认方式）、按市值计价，以及 QEF。有些情形完全不予计算，例如已适用第 1291 条的基金在选择按市值计价的第一年、QEF 份额的卖出，以及通过其他实体持有的基金。完整清单见应用的「设置」。",
      ),
    },
    {
      id: "faq-rates",
      question: l(
        "Which exchange rates does it use?",
        "Quels taux de change utilise-t-il ?",
        "它使用哪些汇率？",
      ),
      answer: l(
        "For account balances, the Treasury year-end rates built into the app, for 2020 to 2025, or a rate you enter along with its source. Fund transactions use the rate you enter for the day of each transaction.",
        "Pour les soldes de comptes, les taux de fin d'année du Trésor intégrés à l'app, de 2020 à 2025, ou un taux que vous saisissez avec sa source. Les opérations sur les fonds utilisent le taux que vous saisissez pour le jour de chaque opération.",
        "账户余额使用应用内置的美国财政部年末汇率（2020 至 2025 年），或你自行输入并注明来源的汇率。基金交易使用你为每笔交易当天输入的汇率。",
      ),
    },
    {
      id: "faq-privacy",
      question: l(
        "Where is my data stored?",
        "Où sont stockées mes données ?",
        "我的数据存在哪里？",
      ),
      answer: l(
        "On your device. Fundshore has no account, no server and no analytics, and collects nothing. Your figures leave the device only in the files you export yourself.",
        "Sur votre appareil. Fundshore n'a ni compte, ni serveur, ni mesure d'audience, et ne collecte rien. Vos chiffres ne quittent l'appareil que dans les fichiers que vous exportez vous-même.",
        "在你的设备上。Fundshore 没有账号、没有服务器、没有统计分析，也不收集任何数据。你的数字只会随你自己导出的文件离开设备。",
      ),
    },
    {
      id: "faq-pro",
      question: l(
        "What does Fundshore Pro add?",
        "Qu'ajoute Fundshore Pro ?",
        "Fundshore Pro 增加了什么？",
      ),
      answer: l(
        "Funds beyond the first, and the Form 8621 worksheets as PDF and CSV. The foreign accounts module, with its FBAR and Form 8938 worksheets, is free and stays free. Pro is a one-time purchase that covers iPhone, iPad and Mac; there is no subscription.",
        "Les fonds au-delà du premier, et les feuilles du formulaire 8621 en PDF et CSV. Le module des comptes étrangers, avec ses feuilles FBAR et 8938, est gratuit et le reste. Pro est un achat unique qui couvre iPhone, iPad et Mac ; il n'y a pas d'abonnement.",
        "第一只之外的更多基金，以及 PDF 和 CSV 格式的 8621 表工作表。外国账户模块及其 FBAR 与 8938 表工作表免费，并将一直免费。Pro 为一次性购买，涵盖 iPhone、iPad 与 Mac，没有订阅。",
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
        "Write to support@appsthere.com. We can help with the app itself; we cannot answer questions about your own tax situation.",
        "Écrivez à support@appsthere.com. Nous pouvons vous aider sur l'app elle-même ; nous ne pouvons pas répondre aux questions sur votre situation fiscale.",
        "请写信至 support@appsthere.com。我们可以协助解决应用本身的问题，但无法解答有关你个人税务情况的问题。",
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
        "English",
        "Anglais (l'app n'est pas traduite)",
        "英语（应用界面未提供中文）",
      ),
    },
    {
      id: "req-purchase",
      label: l("Purchase", "Achat", "购买"),
      value: l(
        "Free; Fundshore Pro is a one-time in-app purchase",
        "Gratuit ; Fundshore Pro est un achat intégré unique",
        "免费；Fundshore Pro 为一次性应用内购买",
      ),
    },
  ],

  changelog: [
    {
      version: "1.0",
      date: "2026-12-05",
      title: l("Coming soon", "Bientôt disponible", "即将推出"),
      changes: [
        l(
          "Foreign accounts with FBAR and Form 8938 threshold checks",
          "Comptes étrangers avec vérification des seuils FBAR et 8938",
          "外国账户，并核对 FBAR 与 8938 表门槛",
        ),
        l(
          "Fund registers: purchases, distributions, sales and year-end prices",
          "Registres de fonds : achats, distributions, cessions et prix de fin d'année",
          "基金登记簿：买入、分配、卖出与年末价格",
        ),
        l(
          "Form 8621 figures under section 1291, mark-to-market and QEF",
          "Chiffres du formulaire 8621 sous la section 1291, en mark-to-market et en QEF",
          "按第 1291 条、按市值计价与 QEF 计算 8621 表数字",
        ),
        l(
          "Worksheets as PDF and CSV",
          "Feuilles de calcul en PDF et CSV",
          "PDF 与 CSV 工作表",
        ),
        l("English", "Anglais", "英语"),
      ],
    },
  ],

  // Not shipped: no reviews. The Reviews section hides itself while empty.
  reviews: [],
};
