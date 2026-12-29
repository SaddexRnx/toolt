import type { Lang } from "./i18n";

/** Words for the Chrome extension page and its link on the home page. */
const en = {
  name: "To_olT for Chrome",
  short: "Right-click any picture or PDF to convert it, make it smaller or remove the background.",
  see: "Get the extension",
  title: "Right-click a picture or a PDF. Change it right there.",
  desc: "The To_olT extension puts the jobs you need most in Chrome's right-click menu. It is free, and your files stay on your computer.",
  download: "Download for Chrome",
  size: "46 MB zip, version 1.0.0. For Chrome 118 or later on a computer.",
  phone: "Extensions need Chrome on a computer. Open this page there to install it.",
  code: "See the code",
  all: "All tools",
  picturesH: "Pictures",
  pictures: [
    "Save as JPG, PNG, WebP or PDF",
    "Fit under 100 KB, 200 KB or your own limit",
    "Remove the background",
    "Change width and height",
  ],
  pdfH: "PDFs",
  pdf: [
    "Make the file smaller",
    "Turn pages into pictures",
    "Keep only some pages",
    "Get the text",
  ],
  installH: "Install it",
  install: [
    "Download the zip and unzip it.",
    "Open chrome://extensions and turn on Developer mode.",
    "Press Load unpacked and choose the Toolt-extension folder. Keep that folder on your computer.",
    "Right-click any picture and choose To_olT.",
  ],
  note: "It is not in the Chrome Web Store yet, so it does not update by itself. If a PDF is already open in the tab, use the To_olT button in the toolbar.",
  privacyH: "Your files stay with you",
  privacy:
    "Everything runs on your computer, including the background remover. Nothing is sent anywhere. If a file sits on another site, Chrome asks you before To_olT may read it.",
  altPanel: "The To_olT panel in Chrome after removing the background of a coffee cup",
  altMenu: "The To_olT menu after a right-click on a picture",
};

type Words = typeof en;

const fr: Words = {
  name: "To_olT pour Chrome",
  short: "Clic droit sur une image ou un PDF pour convertir, alléger ou enlever le fond.",
  see: "Obtenir l’extension",
  title: "Clic droit sur une image ou un PDF. Modifiez-le sur place.",
  desc: "L’extension To_olT met les tâches les plus utiles dans le menu du clic droit de Chrome. Elle est gratuite et vos fichiers restent sur votre ordinateur.",
  download: "Télécharger pour Chrome",
  size: "Zip de 46 Mo, version 1.0.0. Pour Chrome 118 ou plus récent, sur ordinateur.",
  phone:
    "Les extensions demandent Chrome sur ordinateur. Ouvrez cette page là-bas pour l’installer.",
  code: "Voir le code",
  all: "Tous les outils",
  picturesH: "Images",
  pictures: [
    "Enregistrer en JPG, PNG, WebP ou PDF",
    "Passer sous 100 Ko, 200 Ko ou votre limite",
    "Enlever le fond",
    "Changer les dimensions",
  ],
  pdfH: "PDF",
  pdf: [
    "Alléger le fichier",
    "Transformer les pages en images",
    "Garder certaines pages",
    "Extraire le texte",
  ],
  installH: "Installation",
  install: [
    "Téléchargez le zip et décompressez-le.",
    "Ouvrez chrome://extensions et activez le Mode développeur.",
    "Cliquez sur Charger l’extension non empaquetée et choisissez le dossier Toolt-extension. Gardez ce dossier sur votre ordinateur.",
    "Faites un clic droit sur une image et choisissez To_olT.",
  ],
  note: "Elle n’est pas encore dans le Chrome Web Store, donc elle ne se met pas à jour toute seule. Si un PDF est déjà ouvert dans l’onglet, utilisez le bouton To_olT de la barre d’outils.",
  privacyH: "Vos fichiers restent chez vous",
  privacy:
    "Tout se fait sur votre ordinateur, même l’effacement du fond. Rien n’est envoyé. Si un fichier vient d’un autre site, Chrome demande votre accord avant que To_olT puisse le lire.",
  altPanel: "Le panneau To_olT dans Chrome après avoir enlevé le fond d’une tasse de café",
  altMenu: "Le menu To_olT après un clic droit sur une image",
};

const ar: Words = {
  name: "To_olT لمتصفح Chrome",
  short: "انقر بالزر الأيمن على صورة أو PDF للتحويل أو تصغير الحجم أو إزالة الخلفية.",
  see: "احصل على الإضافة",
  title: "انقر بالزر الأيمن على صورة أو PDF وعدّله في مكانه.",
  desc: "تضع إضافة To_olT أهم المهام في قائمة الزر الأيمن في Chrome. مجانية، وملفاتك تبقى على جهازك.",
  download: "تحميل لمتصفح Chrome",
  size: "ملف مضغوط بحجم 46 م.ب، الإصدار 1.0.0. يحتاج إلى Chrome 118 أو أحدث على الحاسوب.",
  phone: "تعمل الإضافات في Chrome على الحاسوب. افتح هذه الصفحة هناك لتثبيتها.",
  code: "عرض الكود",
  all: "كل الأدوات",
  picturesH: "الصور",
  pictures: [
    "الحفظ بصيغة JPG أو PNG أو WebP أو PDF",
    "التصغير إلى أقل من 100 أو 200 ك.ب أو الحد الذي تختاره",
    "إزالة الخلفية",
    "تغيير العرض والارتفاع",
  ],
  pdfH: "ملفات PDF",
  pdf: ["تصغير حجم الملف", "تحويل الصفحات إلى صور", "الاحتفاظ ببعض الصفحات", "استخراج النص"],
  installH: "التثبيت",
  install: [
    "حمّل الملف المضغوط وفك ضغطه.",
    "افتح chrome://extensions وفعّل وضع مطوّري البرامج (Developer mode).",
    "اضغط Load unpacked واختر المجلد Toolt-extension، واحتفظ بالمجلد على جهازك.",
    "انقر بالزر الأيمن على أي صورة واختر To_olT.",
  ],
  note: "الإضافة غير متوفرة بعد في متجر Chrome، لذلك لا تُحدَّث تلقائيًا. وإن كان ملف PDF مفتوحًا في التبويب، فاستخدم زر To_olT في شريط الأدوات.",
  privacyH: "ملفاتك تبقى معك",
  privacy:
    "كل شيء يعمل على جهازك، حتى إزالة الخلفية، ولا يُرسل أي شيء. وإن كان الملف على موقع آخر، يطلب Chrome إذنك قبل أن تقرأه To_olT.",
  altPanel: "لوحة To_olT في Chrome بعد إزالة خلفية فنجان قهوة",
  altMenu: "قائمة To_olT بعد النقر بالزر الأيمن على صورة",
};

export const extensionWords = (lang: Lang): Words => (lang === "fr" ? fr : lang === "ar" ? ar : en);
/** Languages without their own text read this page in English, left to right. */
export const extensionDir = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr");
