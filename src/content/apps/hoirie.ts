import { l, type AppDefinition } from "@/content/types";

/**
 * Hoirie — préparer et comprendre le calcul des droits de succession
 * (France), en suivant les sept étapes de la notice officielle 2705-NOT.
 *
 * Facts mirror the app (hoirie repo) and its App Store copy
 * (`store-assets/metadata/fiche.md`): free = deadlines, inventory, net estate,
 * total tax, list of out-of-scope situations; Hoirie Pro (one-time, 19,99 €,
 * France only) adds the per-heir breakdown and the PDF summary.
 *
 * PRODUCT RULE — LEGAL.md R1-R16 of the hoirie repo, in particular R14:
 * never "sans notaire", "remplace le notaire", "évitez les frais de notaire",
 * "déclaration garantie conforme", and no comparison whatsoever with a
 * notary's fees. The app calculates from the user's own entries; it gives no
 * legal or tax advice, recommends no option, fills in no official form and
 * files nothing. Keep it that way when editing.
 *
 * The app is in French only and sold in France only; the page is translated,
 * the app is not, and the Languages requirement says so.
 */
export const hoirie: AppDefinition = {
  slug: "hoirie",
  name: l("Hoirie", "Hoirie", "Hoirie"),
  category: "productivity",

  tagline: l(
    "Prepare and understand the French inheritance tax calculation.",
    "Préparez et comprenez le calcul des droits de succession.",
    "准备并理解法国遗产税的计算。",
  ),
  shortDescription: l(
    "Hoirie follows the seven steps of the official French notice 2705-NOT: deadlines, inventory, shares, allowances, then the tax per heir, bracket by bracket, from your own entries. A calculation and information tool: no legal or tax advice, nothing filed.",
    "Hoirie suit les sept étapes de la notice officielle n° 2705-NOT : échéances, inventaire, parts, abattements, puis les droits par héritier, tranche par tranche, d'après vos saisies. Un outil de calcul et d'information : ni consultation juridique ni conseil fiscal, rien n'est déposé.",
    "Hoirie 按照法国官方说明 2705-NOT 的七个步骤进行：期限、财产清单、份额、减免额，再根据你输入的数据，按税级逐一计算每位继承人的税额。这是计算与信息工具：不提供法律或税务建议，也不代为申报。",
  ),
  longDescription: l(
    "When someone dies in France, the heirs have six months to file the inheritance return in most cases. Hoirie walks through the official notice step by step: the deceased and the deadlines, the situations the app does not handle, the heirs and their relationship as you state them, assets and debts, shares and allowances, gifts made in the last fifteen years, then the tax calculated for each heir. Every figure cites the article of the Code général des impôts it applies. Hoirie is a calculation and information tool: it gives neither legal advice nor tax advice and does not replace a notary. The amounts rest solely on your entries; only the tax authority sets the tax due.",
    "Après un décès, les héritiers ont en général six mois pour déposer la déclaration de succession. Hoirie déroule la notice officielle étape par étape : le défunt et les échéances, les situations que l'app ne traite pas, les héritiers et leurs liens tels que vous les indiquez, l'actif et le passif, les parts et les abattements, les donations de moins de quinze ans, puis les droits calculés pour chaque héritier. Chaque chiffre cite l'article du Code général des impôts qu'il applique. Hoirie est un outil de calcul et d'information : elle ne fournit ni consultation juridique ni conseil fiscal et ne remplace pas un notaire. Les montants reposent uniquement sur vos saisies ; l'administration fiscale reste seule à arrêter les droits.",
    "在法国，有人去世后，继承人一般有六个月时间提交遗产申报。Hoirie 按官方说明逐步进行：死者与各项期限、应用不处理的情形、由你填写的继承人及其亲属关系、资产与负债、份额与减免额、十五年内的赠与，最后计算每位继承人的税额。每个数字都注明所依据的《法国税法典》条文。Hoirie 是计算与信息工具：不提供法律咨询或税务建议，也不能取代公证人。金额完全基于你输入的数据，最终税额只由税务机关确定。",
  ),

  platforms: ["iOS 18+", "iPadOS 18+", "macOS 15+"],
  version: "1.0",
  // Not released yet: the dates below are those of this page. Set both to the
  // real release date when the app clears App Review.
  releasedAt: "2026-12-08",
  updatedAt: "2026-12-08",
  status: "coming-soon",
  heroScene: "hoiriesteps",

  licenseProductID: "com.appsthere.hoirie.pro",
  // Not on the App Store yet (2026-12-08). Leave undefined until the app is
  // live — apps.apple.com 404s for an app that isn't.
  appStoreUrl: undefined,

  features: [
    {
      id: "deadlines",
      icon: "calendar",
      title: l("The deadlines, dated", "Les échéances, datées", "期限，一目了然"),
      description: l(
        "From the date of death: the filing deadline, the date late-payment interest starts and the date of the 10 % surcharge, with the article behind each.",
        "À partir de la date du décès : la date limite de dépôt, le début des intérêts de retard et la date de la majoration de 10 %, avec l'article de chacune.",
        "根据死亡日期：申报截止日、滞纳利息起算日以及 10% 加征日期，并注明各自依据的条文。",
      ),
    },
    {
      id: "scope",
      icon: "shield",
      title: l(
        "What it does not handle, in plain words",
        "Ce qu'elle ne traite pas, en toutes lettres",
        "明确列出不处理的情形",
      ),
      description: l(
        "Real estate, a will, a gift between spouses, assets or heirs abroad, a minor heir, a disagreement… If one of these situations applies, the calculation stops and the app says so.",
        "Un bien immobilier, un testament, une donation entre époux, des biens ou héritiers à l'étranger, un héritier mineur, un désaccord… Si l'une de ces situations vous concerne, le calcul s'arrête et l'app vous le dit.",
        "不动产、遗嘱、夫妻间赠与、境外财产或继承人、未成年继承人、继承人之间有分歧……如涉及其中任一情形，计算即停止，应用会明确告知。",
      ),
    },
    {
      id: "inventory",
      icon: "book",
      title: l("Assets and debts, line by line", "L'actif et le passif, ligne par ligne", "资产与负债，逐项列出"),
      description: l(
        "Accounts, belongings, the flat-rate furniture allowance, funeral costs and debts, with no limit on lines. The values are yours: the app values nothing.",
        "Comptes, biens, forfait mobilier, frais funéraires et dettes, sans limite de lignes. Les valeurs sont les vôtres : l'app n'évalue rien.",
        "账户、财物、家具定额、丧葬费与债务，条目数量不限。数值由你填写：应用不做任何估价。",
      ),
    },
    {
      id: "tax",
      icon: "pencil",
      title: l("The tax per heir, bracket by bracket", "Les droits par héritier, tranche par tranche", "每位继承人的税额，按税级计算"),
      description: l(
        "Shares entered by you, the allowance for each relationship, gifts from the last fifteen years recalled, then each bracket of the scale with its amount.",
        "Les parts saisies par vous, l'abattement de chaque lien, le rappel des donations de moins de quinze ans, puis chaque tranche du barème avec son montant.",
        "由你填写的份额、各亲属关系的减免额、十五年内赠与的追溯，再列出税率表每一级及其金额。",
      ),
    },
    {
      id: "summary",
      icon: "download",
      title: l("A working summary as PDF", "Un récapitulatif de travail en PDF", "PDF 工作摘要"),
      description: l(
        "In the order of the official sheet 2705-S: devolution, assets and debts, the calculation per heir. It is not a filled-in official form: it is your aide-memoire for completing the tax authority's forms.",
        "Dans l'ordre de la feuille n° 2705-S : dévolution, actif et passif, calcul par héritier. Ce n'est pas un formulaire officiel rempli : c'est votre aide-mémoire pour remplir les formulaires de l'administration.",
        "按官方 2705-S 表的顺序：继承顺序、资产与负债、每位继承人的计算。它不是填好的官方表格，而是你填写税务机关表格时的备忘稿。",
      ),
    },
    {
      id: "private",
      icon: "lock",
      title: l("No account, no server", "Sans compte, sans serveur", "无账号、无服务器"),
      description: l(
        "No sign-in, no analytics, nothing collected. Your file is stored on your device and leaves it only in the files you export.",
        "Pas de connexion, pas de mesure d'audience, rien n'est collecté. Votre dossier reste sur votre appareil et n'en sort que dans les fichiers que vous exportez.",
        "无需登录，没有统计分析，不收集任何数据。你的资料保存在设备上，只会随你导出的文件离开设备。",
      ),
    },
  ],

  featureBlocks: [
    {
      id: "steps-block",
      eyebrow: l("Notice 2705-NOT", "Notice 2705-NOT", "2705-NOT 说明"),
      title: l(
        "The official notice, step by step.",
        "La notice officielle, étape par étape.",
        "官方说明，逐步完成。",
      ),
      body: l(
        "The home screen is the seven steps of the notice, each with its status, and the countdown to the filing deadline. You qualify your own situation: who inherits, how they are related to the deceased and what share each receives. For simple cases an indicative split under the Civil Code is offered, clearly labelled and always editable; for a surviving spouse, the app calculates the option you say was chosen.",
        "L'écran principal, ce sont les sept étapes de la notice, chacune avec son état, et le compte à rebours jusqu'à la date limite de dépôt. C'est vous qui qualifiez votre situation : qui hérite, quel est son lien avec le défunt, quelle part chacun reçoit. Pour les cas simples, une répartition indicative selon le Code civil est proposée, signalée comme telle et toujours modifiable ; pour le conjoint survivant, l'app calcule l'option que vous déclarez avoir choisie.",
        "主屏幕即说明中的七个步骤，每一步都显示状态，并倒计时至申报截止日。由你自己界定情况：谁是继承人、与死者是什么关系、各自得到多少份额。对于简单情形，应用会提供依据《民法典》的参考分配，明确标注且随时可改；对于在世配偶，应用按你声明已选择的方案计算。",
      ),
      bullets: [
        l(
          "Countdown to the six-month deadline (CGI, art. 641)",
          "Compte à rebours du délai de six mois (CGI, art. 641)",
          "六个月期限倒计时（《法国税法典》第 641 条）",
        ),
        l(
          "Out-of-scope situations listed and blocking",
          "Situations hors périmètre listées et bloquantes",
          "列出超出范围的情形，并停止计算",
        ),
        l(
          "Shares always entered or confirmed by you",
          "Parts toujours saisies ou confirmées par vous",
          "份额始终由你填写或确认",
        ),
      ],
      scene: "hoiriesteps",
    },
    {
      id: "droits-block",
      eyebrow: l("Sources shown", "Sources visibles", "注明依据"),
      title: l(
        "Every figure cites its article.",
        "Chaque chiffre cite son article.",
        "每个数字都注明条文。",
      ),
      body: l(
        "The calculation shows the share received, the allowance applied, each bracket of the scale and the result, with the article of the Code général des impôts next to it and the date the scale was last checked on Légifrance. Bases are in whole euros, tax in cents, one rounding at the end, as the notice does. The worked examples of the notice are part of the app's tests.",
        "Le calcul affiche la part reçue, l'abattement appliqué, chaque tranche du barème et le résultat, avec l'article du Code général des impôts en regard et la date à laquelle le barème a été relu sur Légifrance. Les bases sont en euros entiers, les droits en centimes, un seul arrondi à la fin, comme dans la notice. Les exemples chiffrés de la notice font partie des tests de l'app.",
        "计算结果显示所得份额、适用的减免额、税率表每一级及最终结果，旁边注明《法国税法典》条文，以及最近一次在 Légifrance 上核对税率表的日期。税基以整欧元计，税额以分计，最后只取整一次，与官方说明一致。说明中的计算示例都纳入了应用的测试。",
      ),
      bullets: [
        l(
          "Allowances by relationship and the fifteen-year recall of gifts",
          "Abattements selon le lien et rappel des donations sur quinze ans",
          "按亲属关系的减免额，以及十五年内赠与的追溯",
        ),
        l(
          "\"Calculated from your entries\" on every result",
          "« D'après les éléments saisis » sur chaque résultat",
          "每项结果都注明「根据输入的数据」",
        ),
        l(
          "Not affiliated with the DGFiP or any public body",
          "Sans lien avec la DGFiP ni avec aucune administration",
          "与法国公共财政总局（DGFiP）或任何行政机构均无关联",
        ),
      ],
      scene: "hoiriedroits",
    },
  ],

  screenshots: [
    {
      id: "shot-steps",
      scene: "hoiriesteps",
      title: l("Seven steps and a deadline", "Sept étapes et une échéance", "七个步骤与一个期限"),
      description: l(
        "The file at a glance: the filing deadline and the state of each step.",
        "Le dossier en un coup d'œil : la date limite de dépôt et l'état de chaque étape.",
        "资料一览：申报截止日与每一步的状态。",
      ),
    },
    {
      id: "shot-droits",
      scene: "hoiriedroits",
      title: l("The tax per heir", "Les droits par héritier", "每位继承人的税额"),
      description: l(
        "Share, allowance and each bracket of the scale, with the article applied.",
        "Part, abattement et chaque tranche du barème, avec l'article appliqué.",
        "份额、减免额与税率表每一级，并注明所适用的条文。",
      ),
    },
  ],

  pricing: [
    {
      id: "free",
      name: l("Free", "Gratuit", "免费版"),
      amountUsd: 0,
      currency: "EUR",
      billing: "free",
      description: l(
        "The whole file, up to the total tax.",
        "Tout le dossier, jusqu'au total des droits.",
        "完整资料，直至税额总计。",
      ),
      features: [
        l("Deadlines and countdown", "Échéances et compte à rebours", "期限与倒计时"),
        l("Full inventory of assets and debts", "Inventaire complet de l'actif et du passif", "完整的资产与负债清单"),
        l("Net estate and total tax calculated", "Actif net et total des droits calculés", "计算净遗产与税额总计"),
        l("List of situations outside its scope", "Liste des situations hors périmètre", "超出范围的情形清单"),
        l("iPhone, iPad and Mac", "iPhone, iPad et Mac", "iPhone、iPad 与 Mac"),
      ],
      cta: "download",
      highlighted: false,
    },
    {
      id: "pro",
      name: l("Hoirie Pro", "Hoirie Pro", "Hoirie Pro"),
      amountUsd: 19.99,
      currency: "EUR",
      billing: "one-time",
      description: l(
        "The detail per heir and the PDF summary. One purchase, no subscription.",
        "Le détail par héritier et le récapitulatif PDF. Un seul achat, pas d'abonnement.",
        "每位继承人的明细与 PDF 摘要。一次购买，无订阅。",
      ),
      features: [
        l("Everything in Free", "Tout le gratuit", "包含免费版全部功能"),
        l("Calculation per heir, bracket by bracket", "Calcul par héritier, tranche par tranche", "按税级计算每位继承人的税额"),
        l("PDF working summary in the order of sheet 2705-S", "Récapitulatif PDF de travail dans l'ordre de la feuille 2705-S", "按 2705-S 表顺序的 PDF 工作摘要"),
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
        "Does Hoirie give legal or tax advice?",
        "Hoirie donne-t-elle des conseils juridiques ou fiscaux ?",
        "Hoirie 提供法律或税务建议吗？",
      ),
      answer: l(
        "No. Hoirie is a calculation and information tool. It applies the public scale to the figures you enter and shows the article it applies. It does not decide who inherits, recommends no option and does not replace a notary. Only the tax authority sets the tax due.",
        "Non. Hoirie est un outil de calcul et d'information. Elle applique le barème public aux chiffres que vous saisissez et affiche l'article appliqué. Elle ne détermine pas qui hérite, ne recommande aucune option et ne remplace pas un notaire. L'administration fiscale reste seule à arrêter les droits.",
        "不提供。Hoirie 是计算与信息工具。它把公开的税率表应用于你输入的数字，并显示所依据的条文。它不判定谁是继承人，不推荐任何方案，也不能取代公证人。最终税额只由税务机关确定。",
      ),
    },
    {
      id: "faq-filing",
      question: l(
        "Does it file the return for me?",
        "Dépose-t-elle la déclaration à ma place ?",
        "它会替我提交申报吗？",
      ),
      answer: l(
        "No. Hoirie files nothing, signs nothing and does not fill in the official forms. The PDF is a working summary, marked as such on every page, that helps you complete the tax authority's forms yourself.",
        "Non. Hoirie ne dépose rien, ne signe rien et ne remplit pas les formulaires officiels. Le PDF est un récapitulatif de travail, signalé comme tel sur chaque page, qui vous aide à remplir vous-même les formulaires de l'administration.",
        "不会。Hoirie 不提交、不签署，也不填写官方表格。PDF 是工作摘要，每一页都如此标明，帮助你自行填写税务机关的表格。",
      ),
    },
    {
      id: "faq-scope",
      question: l(
        "Which situations does it not handle?",
        "Quelles situations ne traite-t-elle pas ?",
        "它不处理哪些情形？",
      ),
      answer: l(
        "Among others: an estate with real estate, a will, a gift between spouses, a marriage contract other than the default regime, a business, assets or heirs abroad, simple adoption, an heir who renounces, a minor or protected heir, a disagreement between heirs, life insurance and partial exemptions. The full list is in step 2; if one applies, the calculation stops. These cases fall outside Hoirie's scope; a notary can examine them.",
        "Entre autres : une succession comportant un bien immobilier, un testament, une donation entre époux, un contrat de mariage autre que le régime légal, une entreprise, des biens ou héritiers à l'étranger, une adoption simple, un héritier qui renonce, un héritier mineur ou protégé, un désaccord entre héritiers, l'assurance-vie et les exonérations partielles. La liste complète est à l'étape 2 ; si l'une s'applique, le calcul s'arrête. Ces cas sortent du périmètre de Hoirie ; un notaire peut les examiner.",
        "包括但不限于：含不动产的遗产、遗嘱、夫妻间赠与、非法定制度的婚姻契约、企业、境外财产或继承人、简单收养、放弃继承的继承人、未成年或受保护的继承人、继承人之间的分歧、人寿保险以及部分免税。完整清单见第 2 步；如涉及其中任一情形，计算即停止。这些情形超出 Hoirie 的范围，公证人可以予以审查。",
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
        "On your device. Hoirie has no account, no server and no analytics, and collects nothing. Nobody at appsthere ever sees your file.",
        "Sur votre appareil. Hoirie n'a ni compte, ni serveur, ni mesure d'audience, et ne collecte rien. Personne chez appsthere ne voit jamais votre dossier.",
        "在你的设备上。Hoirie 没有账号、没有服务器、没有统计分析，也不收集任何数据。appsthere 的任何人都看不到你的资料。",
      ),
    },
    {
      id: "faq-country",
      question: l(
        "Where is it available?",
        "Où est-elle disponible ?",
        "在哪些地区提供？",
      ),
      answer: l(
        "On the French App Store only, in French: it calculates French inheritance tax.",
        "Sur l'App Store français uniquement, en français : elle calcule les droits de succession français.",
        "仅在法国 App Store 上架，界面为法语：它计算的是法国遗产税。",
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
        "Write to support@appsthere.com. We can help with how the app works; we cannot answer questions about your own estate or your own situation.",
        "Écrivez à support@appsthere.com. Nous pouvons vous aider sur le fonctionnement de l'app ; nous ne pouvons pas répondre aux questions sur votre succession ou votre situation personnelle.",
        "请写信至 support@appsthere.com。我们可以协助解答应用的使用问题，但无法解答有关你个人遗产或个人情况的问题。",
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
      value: l("France only", "France uniquement", "仅限法国"),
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
        "French (the app is not translated)",
        "Français",
        "法语（应用界面未提供中文）",
      ),
    },
    {
      id: "req-purchase",
      label: l("Purchase", "Achat", "购买"),
      value: l(
        "Free; Hoirie Pro is a one-time in-app purchase (€19.99)",
        "Gratuite ; Hoirie Pro est un achat intégré unique (19,99 €)",
        "免费；Hoirie Pro 为一次性应用内购买（19.99 欧元）",
      ),
    },
  ],

  changelog: [
    {
      version: "1.0",
      date: "2026-12-08",
      title: l("Coming soon", "Bientôt disponible", "即将推出"),
      changes: [
        l(
          "The seven steps of notice 2705-NOT, with deadlines",
          "Les sept étapes de la notice 2705-NOT, avec les échéances",
          "2705-NOT 说明的七个步骤及各项期限",
        ),
        l(
          "Tax per heir, bracket by bracket, with the article applied",
          "Droits par héritier, tranche par tranche, avec l'article appliqué",
          "按税级计算每位继承人的税额，并注明所适用的条文",
        ),
        l(
          "PDF working summary in the order of sheet 2705-S",
          "Récapitulatif PDF de travail dans l'ordre de la feuille 2705-S",
          "按 2705-S 表顺序的 PDF 工作摘要",
        ),
        l("French", "Français", "法语"),
      ],
    },
  ],

  // Not shipped: no reviews. The Reviews section hides itself while empty.
  reviews: [],
};
