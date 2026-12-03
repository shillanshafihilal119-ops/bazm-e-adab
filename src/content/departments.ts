import type { Department } from "@/content/types";

export const departments: Department[] = [
  {
    id: "poetry",
    number: "I",
    name: {
      en: "Poetry and Poetic Craft",
      ur: "فنِ شاعری",
    },
    shortName: {
      en: "Poetry",
      ur: "شاعری",
    },
    intro: {
      en: "The study of the ghazal, the nazm and the poet's tools: metre, image, voice and the charged silence of the line.",
      ur: "غزل، نظم اور شاعر کے اوزار کا مطالعہ: بحر، تصویر، آواز اور مصرع کی بھری ہوئی خاموشی۔",
    },
    longIntro: {
      en: "Poetry is the academy's first room. Here the ghazal is studied as a living architecture — of metre, refrain, image and silence — alongside the nazm and the modern poem. We read closely and historically, attending to the music of the line and the traditions that give a poem its depth. Students learn to recognise form, to speak about craft with precision, and to write with greater freedom because they understand the discipline beneath it.",
      ur: "شاعری اکادمی کا پہلا کمرہ ہے۔ یہاں غزل کو ایک زندہ تعمیر کے طور پر پڑھا جاتا ہے — بحر، ردیف، تصویر اور خاموشی کی تعمیر — اور اس کے ساتھ نظم اور جدید شعر بھی۔ ہم قریبی اور تاریخی قرأت کرتے ہیں، مصرع کی موسیقی اور ان روایات پر توجہ دیتے ہیں جو شعر کو گہرائی بخشتی ہیں۔ طلبہ شکل کو پہچاننا، فن پر درست زبان میں بات کرنا، اور اس نظم کو سمجھ کر زیادہ آزادی سے لکھنا سیکھتے ہیں جو فن کے اندر موجود ہے۔",
    },
    areas: {
      en: [
        "The Urdu ghazal",
        "Prosody and metre (aruz)",
        "Image, metaphor and suggestion",
        "Voice and address",
        "The poetics of the couplet",
      ],
      ur: [
        "اردو غزل",
        "عروض اور بحر",
        "تصویر، استعارہ اور اشارہ",
        "آواز اور خطاب",
        "شعر کی شعریات",
      ],
    },
    topics: {
      en: [
        "Matla, maqta and the architecture of the ghazal",
        "Radif, qafia and the returning sound",
        "Behr and the discipline of metre",
        "Reading Mir, Ghalib and Iqbal",
        "The modern nazm and free verse",
        "Translation as a way of reading",
      ],
      ur: [
        "مطلع، مقطع اور غزل کی ساخت",
        "ردیف، قافیہ اور لوٹتی ہوئی آواز",
        "بحر اور وزن کا نظم",
        "میر، غالب اور اقبال کی قرأت",
        "جدید نظم اور آزاد شعر",
        "ترجمہ بطور قرأت",
      ],
    },
    image: "/images/department-poetry.webp",
    imageAlt: {
      en: "A Mughal garden painting with figures among cypress trees and a pale palace wall.",
      ur: "ایک مغل باغ کی مصوری، سرون کے درختوں اور ہلکی رنگت والی محل کی دیوار کے درمیان کچھ شخصیات۔",
    },
    imagePosition: "50% 42%",
    courseSlugs: [
      "understanding-the-urdu-ghazal",
      "from-thought-to-ghazal",
      "the-craft-of-writing-a-ghazal",
      "introduction-to-urdu-prosody",
    ],
  },
  {
    id: "psychology",
    number: "II",
    name: {
      en: "Literary Psychology",
      ur: "نفسیاتِ ادب",
    },
    shortName: {
      en: "Psychology",
      ur: "نفسیات",
    },
    intro: {
      en: "The inner weather of fiction: character, motive, memory, estrangement and the mind of the reader.",
      ur: "افسانے کا باطنی موسم: کردار، محرک، یادداشت، بےگانگی اور قاری کا ذہن۔",
    },
    longIntro: {
      en: "Literature is one of the most exact records we have of inner life. The Department of Literary Psychology asks how fiction represents consciousness, and how reading itself changes us. We study the great novelists of interiority, the techniques of narrative access, and the psychological ideas that illuminate — without replacing — the literary experience. The aim is not to diagnose characters, but to read them with greater attention.",
      ur: "ادب باطنی زندگی کے سب سے دقیق ریکارڈوں میں سے ایک ہے۔ شعبۂ نفسیاتِ ادب پوچھتا ہے کہ افسانہ شعور کی نمائندگی کیسے کرتا ہے، اور خود قرأت ہمیں کیسے بدلتی ہے۔ ہم باطن کی عکاسی کرنے والے بڑے ناول نگاروں، بیانیے کی تکنیکوں اور ان نفسیاتی تصورات کا مطالعہ کرتے ہیں جو ادبی تجربے کو روشن کرتے ہیں مگر اس کی جگہ نہیں لیتے۔ مقصد کرداروں کی تشخیص نہیں، بلکہ انھیں زیادہ توجہ سے پڑھنا ہے۔",
    },
    areas: {
      en: [
        "Character and interiority",
        "Desire, guilt and alienation",
        "The reader's mind",
        "Dream, memory and narrative",
      ],
      ur: [
        "کردار اور باطن",
        "خواہش، جرم اور بےگانگی",
        "قاری کا ذہن",
        "خواب، یادداشت اور بیانیہ",
      ],
    },
    topics: {
      en: [
        "Dostoevsky's divided selves",
        "Kafka's alienation and absurdity",
        "The unreliable narrator",
        "Grief, elegy and the work of mourning",
        "The psychology of literary characters",
        "Reading with care, not diagnosis",
      ],
      ur: [
        "دوستوفسکی کی منقسم ذاتیں",
        "کافکا کی بےگانگی اور عبثیت",
        "ناقابلِ اعتماد راوی",
        "غم، مرثیہ اور سوگ کا عمل",
        "ادبی کرداروں کی نفسیات",
        "تشخیص نہیں، توجہ سے قرأت",
      ],
    },
    image: "/images/department-psychology.webp",
    imageAlt: {
      en: "A philosopher seated by a window in a shadowed room, lit by warm light, in the manner of Rembrandt.",
      ur: "ایک فلسفی کمرے کی کھڑکی کے پاس بیٹھا ہے، اندھیرے میں گرم روشنی اس کے گرد ہے، ریمبرانڈ کے اسلوب میں۔",
    },
    imagePosition: "50% 40%",
    courseSlugs: [
      "the-psychology-of-dostoevsky",
      "understanding-kafka",
      "psychology-of-literary-characters",
    ],
  },
  {
    id: "criticism",
    number: "III",
    name: {
      en: "Literary Criticism and Appreciation",
      ur: "تنقید و تفہیمِ ادب",
    },
    shortName: {
      en: "Criticism",
      ur: "تنقید",
    },
    intro: {
      en: "Close reading, interpretation and judgment: learning to give an account of what a text does and how it does it.",
      ur: "قریبی قرأت، تعبیر اور فیصلہ: یہ سیکھنا کہ متن کیا کرتا ہے اور کیسے کرتا ہے۔",
    },
    longIntro: {
      en: "Criticism is the art of attending to a text and giving an account of what one has found. The Department of Literary Criticism and Appreciation is devoted to the disciplined conversation between reader and text. We study the history of criticism, the uses of evidence, and the difference between opinion and argument. Whether the subject is a novel, a ghazal or a single metaphor, the aim is the same: to read with care, to write with clarity, and to keep the work open to further reading.",
      ur: "تنقید متن کی طرف توجہ دینے اور جو کچھ پایا ہے اس کا حساب دینے کا فن ہے۔ شعبۂ تنقید و تفہیمِ ادب قاری اور متن کے درمیان منظم مکالمے کے لیے وقف ہے۔ ہم تنقید کی تاریخ، دلیل کے استعمال، اور رائے اور استدلال کے فرق کا مطالعہ کرتے ہیں۔ موضوع ناول ہو، غزل ہو یا ایک استعارہ، مقصد ایک ہی ہے: احتیاط سے پڑھنا، وضاحت سے لکھنا، اور فن پارے کو مزید قرأت کے لیے کھلا رکھنا۔",
    },
    areas: {
      en: [
        "Close reading",
        "The history of criticism",
        "Meaning and interpretation",
        "The ethics of judgment",
      ],
      ur: [
        "قریبی قرأت",
        "تنقید کی تاریخ",
        "معنی اور تعبیر",
        "فیصلے کی اخلاقیات",
      ],
    },
    topics: {
      en: [
        "How to read and analyse a novel",
        "Metaphor and meaning in Ghalib",
        "Form, context and intention",
        "The critic's vocabulary",
        "Evaluation without dogma",
        "Writing the critical essay",
      ],
      ur: [
        "ناول کیسے پڑھیں اور سمجھیں",
        "غالب میں استعارہ اور معنی",
        "ہیئت، سیاق اور نیت",
        "ناقد کی اصطلاحات",
        "عقیدے کے بغیر قدر",
        "تنقیدی مضمون لکھنا",
      ],
    },
    image: "/images/department-criticism.webp",
    imageAlt: {
      en: "An engraving of Saint Jerome at his writing desk with a lion and books, by Albrecht Dürer.",
      ur: "سینٹ جیروم اپنے لکھنے کی میز پر، شیر اور کتابوں کے ساتھ، البرخت ڈورر کی کندہ کاری۔",
    },
    imagePosition: "50% 45%",
    courseSlugs: [
      "introduction-to-literary-criticism",
      "how-to-read-and-analyse-a-novel",
      "reading-ghalib",
    ],
  },
  {
    id: "creative-writing",
    number: "IV",
    name: {
      en: "Creative Writing",
      ur: "فنِ تحریر",
    },
    shortName: {
      en: "Writing",
      ur: "تحریر",
    },
    intro: {
      en: "The making of poems, stories and essays — a disciplined, generous practice of attention, draft and revision.",
      ur: "نظم، افسانے اور مضمون کی تخلیق — توجہ، مسودے اور نظرِ ثانی کی ایک منظم اور فیاض مشق۔",
    },
    longIntro: {
      en: "Writing is learned in the act of writing, and refined in the company of attentive readers. The Department of Creative Writing treats craft as a form of attention. We work through exercises, close study of admired writing, and rigorous but generous feedback. Writers are encouraged to discover the form that their material demands, and to revise until the work is clearer, stranger and more alive.",
      ur: "تحریر لکھنے کے عمل میں سیکھی جاتی ہے اور توجہ سے پڑھنے والوں کی صحبت میں نکھرتی ہے۔ شعبۂ فنِ تحریر دستکاری کو توجہ کی ایک صورت سمجھتا ہے۔ ہم مشقوں، پسندیدہ تحریروں کے قریبی مطالعے، اور سخت مگر فیاض رائے کے ذریعے کام کرتے ہیں۔ لکھنے والوں کی حوصلہ افزائی کی جاتی ہے کہ وہ اپنے مواد کی مانگی ہوئی شکل دریافت کریں اور اس وقت تک نظرِ ثانی کریں جب تک تحریر زیادہ واضح، زیادہ عجیب اور زیادہ زندہ نہ ہو جائے۔",
    },
    areas: {
      en: [
        "The short story",
        "The literary essay",
        "Poetry",
        "Voice, structure and revision",
      ],
      ur: [
        "مختصر افسانہ",
        "ادبی مضمون",
        "شاعری",
        "آواز، ساخت اور نظرِ ثانی",
      ],
    },
    topics: {
      en: [
        "Beginnings and endings",
        "Scene, summary and pressure",
        "The essay as an act of enquiry",
        "Line, image and breath",
        "Editing as a form of reading",
        "The workshop and its uses",
      ],
      ur: [
        "آغاز اور اختتام",
        "منظر، خلاصہ اور شدت",
        "مضمون بطور سوال",
        "مصرع، تصویر اور سانس",
        "نظرِ ثانی بطور قرأت",
        "کارگاہ اور اس کے فوائد",
      ],
    },
    image: "/images/department-writing.webp",
    imageAlt: {
      en: "A dark still life with a skull, a writing quill, a candlestick and old books, by Pieter Claesz.",
      ur: "ایک گہری رنگت والی ساکن تصویر جس میں کھوپڑی، لکھنے کا قلم، شمع دان اور پرانی کتابیں ہیں، پیٹر کلاس کے اسلوب میں۔",
    },
    imagePosition: "50% 50%",
    courseSlugs: [
      "short-story-writing-workshop",
      "introduction-to-literary-essays",
      "creative-poetry-writing",
    ],
  },
  {
    id: "aesthetics",
    number: "V",
    name: {
      en: "Aesthetics and Philosophy of Art",
      ur: "جمالیات و فلسفۂ فن",
    },
    shortName: {
      en: "Aesthetics",
      ur: "جمالیات",
    },
    intro: {
      en: "Beauty, form, expression and the sublime: philosophical inquiry into why art moves us and what it asks of us.",
      ur: "حسن، ہیئت، اظہار اور رفعت: اس فلسفیانہ تحقیق کا سفر کہ فن ہمیں کیوں متاثر کرتا ہے اور ہم سے کیا مانگتا ہے۔",
    },
    longIntro: {
      en: "What is beauty? Why does art move us? The Department of Aesthetics and Philosophy of Art brings philosophical inquiry to the experience of literature and the arts, without losing the pleasure that prompts the question. We read philosophical accounts of art alongside poems, paintings and buildings, asking what art discloses and how judgment can be both reasoned and alive. The department's work is speculative in the best sense: it keeps the question open while sharpening the terms in which we ask it.",
      ur: "حسن کیا ہے؟ فن ہمیں متاثر کیوں کرتا ہے؟ شعبۂ جمالیات و فلسفۂ فن ادب اور فنون کے تجربے میں فلسفیانہ تحقیق لاتا ہے، اور اس لطف کو کھونے نہیں دیتا جو سوال پیدا کرتا ہے۔ ہم فن کے فلسفی تصورات کو شاعری، مصوری اور عمارت کے ساتھ پڑھتے ہیں، اور پوچھتے ہیں کہ فن کیا آشکار کرتا ہے اور فیصلہ کیسے عقلی بھی ہو اور زندہ بھی۔ شعبے کا کام بہترین معنوں میں تحقیقی ہے: سوال کو کھلا رکھنا، مگر اسے پوچھنے کی اصطلاحات کو تیز کرنا۔",
    },
    areas: {
      en: [
        "Beauty and form",
        "The sublime",
        "Art and truth",
        "Taste and judgment",
      ],
      ur: [
        "حسن اور ہیئت",
        "رفعت",
        "فن اور حقیقت",
        "ذوق اور فیصلہ",
      ],
    },
    topics: {
      en: [
        "What makes a poem beautiful?",
        "The sublime in nature and art",
        "Formalism and expression",
        "The reader's pleasure",
        "Beauty and the sacred",
        "Philosophy and the literary work",
      ],
      ur: [
        "نظم خوبصورت کیوں ہوتی ہے؟",
        "فطرت اور فن میں رفعت",
        "ہیئت پرستی اور اظہار",
        "قاری کا لطف",
        "حسن اور تقدس",
        "فلسفہ اور ادبی فن پارہ",
      ],
    },
    image: "/images/department-aesthetics.webp",
    imageAlt: {
      en: "A marble bust of the Greek historian Herodotus against a dark background.",
      ur: "سیاہ پس منظر میں یونانی مورخ ہیروڈوٹس کا سنگِ مرمر کا مجسمہ۔",
    },
    imagePosition: "50% 35%",
    courseSlugs: ["introduction-to-aesthetics", "philosophy-of-art-and-beauty"],
  },
];

export function getDepartment(id: string): Department | undefined {
  return departments.find((department) => department.id === id);
}
