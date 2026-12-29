import type { Lang } from "./i18n";

/** Words for the Chrome extension page and its link on the home page. */
const en = {
  name: "To_olT for Chrome",
  short:
    "Right-click any picture or PDF to convert it, make it smaller, copy its text or remove the background.",
  see: "Get the extension",
  title: "Right-click a picture or a PDF. Change it right there.",
  desc: "The To_olT extension puts the jobs you need most in Chrome's right-click menu. It is free, and your files stay on your computer.",
  download: "Download for Chrome",
  size: "60 MB zip, version 1.1.0. For Chrome 118 or later on a computer.",
  phone: "Extensions need Chrome on a computer. Open this page there to install it.",
  code: "See the code",
  all: "All tools",
  picturesH: "Pictures",
  pictures: [
    "Save as JPG, PNG, WebP or PDF",
    "Fit under 100 KB, 200 KB or your own limit",
    "Remove the background, or make a product photo with your logo",
    "Cut an ID photo to the right size for Algeria, France or the USA",
    "Copy the text in a picture, in Arabic, French or English",
    "Hide a name, a number or a face for good",
  ],
  pdfH: "PDFs",
  pdf: [
    "Make the file smaller",
    "Turn pages into pictures",
    "Keep only some pages",
    "Copy the text, even from a scan",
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
    "Everything runs on your computer, including the background remover and the text reader. Nothing is sent anywhere. If a file sits on another site, Chrome asks you before To_olT may read it.",
  altPanel: "The To_olT panel in Chrome showing the text it read from a picture",
  altTools: "Three screens: ID photo, hide private info and product photo",
  altMenu: "The To_olT menu after a right-click on a picture",
};

type Words = typeof en;

const fr: Words = {
  name: "To_olT pour Chrome",
  short:
    "Clic droit sur une image ou un PDF pour convertir, alléger, copier le texte ou enlever le fond.",
  see: "Obtenir l’extension",
  title: "Clic droit sur une image ou un PDF. Modifiez-le sur place.",
  desc: "L’extension To_olT met les tâches les plus utiles dans le menu du clic droit de Chrome. Elle est gratuite et vos fichiers restent sur votre ordinateur.",
  download: "Télécharger pour Chrome",
  size: "Zip de 60 Mo, version 1.1.0. Pour Chrome 118 ou plus récent, sur ordinateur.",
  phone:
    "Les extensions demandent Chrome sur ordinateur. Ouvrez cette page là-bas pour l’installer.",
  code: "Voir le code",
  all: "Tous les outils",
  picturesH: "Images",
  pictures: [
    "Enregistrer en JPG, PNG, WebP ou PDF",
    "Passer sous 100 Ko, 200 Ko ou votre limite",
    "Enlever le fond, ou faire une photo produit avec votre logo",
    "Recadrer une photo d’identité pour l’Algérie, la France ou les États-Unis",
    "Copier le texte d’une image, en arabe, français ou anglais",
    "Masquer pour de bon un nom, un numéro ou un visage",
  ],
  pdfH: "PDF",
  pdf: [
    "Alléger le fichier",
    "Transformer les pages en images",
    "Garder certaines pages",
    "Copier le texte, même d’un scan",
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
    "Tout se fait sur votre ordinateur, même l’effacement du fond et la lecture du texte. Rien n’est envoyé. Si un fichier vient d’un autre site, Chrome demande votre accord avant que To_olT puisse le lire.",
  altPanel: "Le panneau To_olT dans Chrome avec le texte lu dans une image",
  altTools: "Trois écrans : photo d’identité, masquage et photo produit",
  altMenu: "Le menu To_olT après un clic droit sur une image",
};

const ar: Words = {
  name: "To_olT لمتصفح Chrome",
  short: "انقر بالزر الأيمن على صورة أو PDF للتحويل أو تصغير الحجم أو نسخ النص أو إزالة الخلفية.",
  see: "احصل على الإضافة",
  title: "انقر بالزر الأيمن على صورة أو PDF وعدّله في مكانه.",
  desc: "تضع إضافة To_olT أهم المهام في قائمة الزر الأيمن في Chrome. مجانية، وملفاتك تبقى على جهازك.",
  download: "تحميل لمتصفح Chrome",
  size: "ملف مضغوط بحجم 60 م.ب، الإصدار 1.1.0. يحتاج إلى Chrome 118 أو أحدث على الحاسوب.",
  phone: "تعمل الإضافات في Chrome على الحاسوب. افتح هذه الصفحة هناك لتثبيتها.",
  code: "عرض الكود",
  all: "كل الأدوات",
  picturesH: "الصور",
  pictures: [
    "الحفظ بصيغة JPG أو PNG أو WebP أو PDF",
    "التصغير إلى أقل من 100 أو 200 ك.ب أو الحد الذي تختاره",
    "إزالة الخلفية، أو صنع صورة منتج مع شعارك",
    "قص صورة هوية بالمقاس الصحيح للجزائر أو فرنسا أو أمريكا",
    "نسخ النص من صورة بالعربية أو الفرنسية أو الإنجليزية",
    "إخفاء اسم أو رقم أو وجه نهائيًا",
  ],
  pdfH: "ملفات PDF",
  pdf: [
    "تصغير حجم الملف",
    "تحويل الصفحات إلى صور",
    "الاحتفاظ ببعض الصفحات",
    "نسخ النص حتى من ملف ممسوح",
  ],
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
    "كل شيء يعمل على جهازك، حتى إزالة الخلفية وقراءة النص، ولا يُرسل أي شيء. وإن كان الملف على موقع آخر، يطلب Chrome إذنك قبل أن تقرأه To_olT.",
  altPanel: "لوحة To_olT في Chrome تعرض النص المقروء من صورة",
  altTools: "ثلاث شاشات: صورة هوية، وإخفاء المعلومات، وصورة منتج",
  altMenu: "قائمة To_olT بعد النقر بالزر الأيمن على صورة",
};

export const extensionWords = (lang: Lang): Words => (lang === "fr" ? fr : lang === "ar" ? ar : en);
/** Languages without their own text read this page in English, left to right. */
export const extensionDir = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr");
