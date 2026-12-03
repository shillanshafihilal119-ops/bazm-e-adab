import type { Course, CourseCategory } from "@/content/types";

export const courseCategories: CourseCategory[] = [
  {
    id: "poetry",
    name: {
      en: "Poetry and Poetic Craft",
      ur: "شاعری اور فنِ شاعری",
    },
    description: {
      en: "The ghazal, the nazm and the poet's tools — read closely, historically and with an eye to craft.",
      ur: "غزل، نظم اور شاعر کے اوزار — قریبی، تاریخی اور فن کی نظر سے۔",
    },
  },
  {
    id: "psychology",
    name: {
      en: "Literary Psychology",
      ur: "نفسیاتِ ادب",
    },
    description: {
      en: "Character, motive, memory and estrangement, and the mind of the reader.",
      ur: "کردار، محرک، یادداشت اور بےگانگی، اور قاری کا ذہن۔",
    },
  },
  {
    id: "criticism",
    name: {
      en: "Literary Criticism",
      ur: "تنقید و تفہیمِ ادب",
    },
    description: {
      en: "Close reading, interpretation and the discipline of reasoned judgment.",
      ur: "قریبی قرأت، تعبیر اور مدلل فیصلے کا نظم۔",
    },
  },
  {
    id: "aesthetics",
    name: {
      en: "Aesthetics and Philosophy",
      ur: "جمالیات و فلسفۂ فن",
    },
    description: {
      en: "Beauty, form, expression and the philosophical life of art.",
      ur: "حسن، ہیئت، اظہار اور فن کی فلسفیانہ زندگی۔",
    },
  },
  {
    id: "creative-writing",
    name: {
      en: "Creative Writing",
      ur: "فنِ تحریر",
    },
    description: {
      en: "The making of poems, stories and essays through practice and revision.",
      ur: "مشق اور نظرِ ثانی کے ذریعے نظم، افسانے اور مضمون کی تخلیق۔",
    },
  },
];

export const courses: Course[] = [
  {
    slug: "understanding-the-urdu-ghazal",
    category: "poetry",
    title: {
      en: "Understanding the Urdu Ghazal",
      ur: "اردو غزل کی تفہیم",
    },
    tagline: {
      en: "Enter the ghazal as a living form — its conventions, its music, and the world held inside a single couplet.",
      ur: "غزل میں ایک زندہ روایت کے طور پر داخل ہوں — اس کی روایات، اس کی موسیقی، اور ایک شعر میں سمٹی ہوئی دنیا۔",
    },
    description: {
      en: "A guided reading of the Urdu ghazal as a living form: its conventions, its music, and the ways a single couplet can hold a world. The course moves from the classical tradition to modern experiments, always returning to the poem on the page.",
      ur: "اردو غزل کو ایک زندہ روایت کے طور پر پڑھنے کا ہدایت یافتہ سفر: اس کی روایات، اس کی موسیقی، اور وہ طریقے جن میں ایک شعر پوری دنیا سمیٹ لیتا ہے۔ کورس کلاسیکی روایت سے جدید تجربات تک جاتا ہے، مگر ہر بار شعر کے متن ہی کی طرف لوٹتا ہے۔",
    },
    objectives: {
      en: [
        "Recognise the formal architecture of a ghazal.",
        "Read a couplet with attention to image, tone and implication.",
        "Place poems within the tradition without reducing them to biography.",
        "Develop a personal vocabulary for discussing poetry.",
      ],
      ur: [
        "غزل کی ظاہری ساخت اور فنی بناوٹ کو پہچاننا۔",
        "شعر کو تصویر، لہجے اور اشارے کے ساتھ پڑھنا۔",
        "شاعری کو حالاتِ زندگی میں گھٹائے بغیر روایت کے اندر رکھ کر دیکھنا۔",
        "شاعری پر گفتگو کے لیے اپنی اصطلاحات پیدا کرنا۔",
      ],
    },
    audience: {
      en: "Curious readers, students of Urdu literature, and anyone who has loved a ghazal without quite knowing why.",
      ur: "متجسس قارئین، اردو ادب کے طلبہ، اور وہ سب جو غزل سے محبت تو رکھتے ہیں مگر اس کی وجہِ محبت بیان نہیں کر پاتے۔",
    },
    topics: {
      en: [
        "Matla, maqta and the architecture of the ghazal",
        "Radif, qafia and the returning sound",
        "The couplet as an independent world",
        "Love, loss and the poetics of restraint",
        "Mir, Ghalib and the modern ghazal",
        "Reading across translations",
      ],
      ur: [
        "مطلع، مقطع اور غزل کی ساخت",
        "ردیف، قافیہ اور لوٹتی ہوئی آواز",
        "شعر بطور ایک مکمل جہان",
        "عشق، فراق اور لہجے کی اعتدال پسندی",
        "میر، غالب اور جدید غزل",
        "ترجموں کے ساتھ پڑھنے کے مسائل",
      ],
    },
    status: "planned",
  },
  {
    slug: "from-thought-to-ghazal",
    category: "poetry",
    title: {
      en: "From Thought to Ghazal",
      ur: "خیال سے غزل تک",
    },
    tagline: {
      en: "A beginner-friendly journey from the first line to a finished ghazal.",
      ur: "پہلے مصرع سے مکمل غزل تک، مبتدیوں کے لیے ایک دوست سفر۔",
    },
    description: {
      en: "A beginner-friendly introduction to the Urdu ghazal, poetic expression, literary devices, rhyme, rhythm, and the process of writing poetry. The course begins with a feeling, a question or a single line, and follows it through the discipline of form into a finished ghazal.",
      ur: "اردو غزل، شعری اظہار، ادبی صنائع، قافیہ، بحر اور شاعری لکھنے کے عمل کا مبتدی دوست تعارف۔ کورس ایک احساس، ایک سوال یا ایک مصرع سے شروع ہوتا ہے اور شکل کے نظم کے ذریعے ایک مکمل غزل تک پہنچتا ہے۔",
    },
    objectives: {
      en: [
        "Understand the basic architecture of a ghazal.",
        "Work with radif, qafia and behr.",
        "Recognise and use literary devices with intention.",
        "Draft, revise and present an original ghazal.",
      ],
      ur: [
        "غزل کی بنیادی ساخت کو سمجھنا۔",
        "ردیف، قافیہ اور بحر کے ساتھ کام کرنا۔",
        "ادبی صنائع کو سمجھ کر استعمال کرنا۔",
        "اپنی غزل کا مسودہ تیار، نظرِ ثانی اور پیش کرنا۔",
      ],
    },
    audience: {
      en: "Beginning poets and readers who want to move from appreciation to practice. No prior training in prosody is assumed.",
      ur: "نئے شاعروں اور ان قارئین کے لیے جو ذوق سے عمل کی طرف بڑھنا چاہتے ہیں۔ عروض کی پیشگی تعلیم ضروری نہیں۔",
    },
    topics: {
      en: [
        "Finding the opening line",
        "The couplet as a room",
        "Radif, refrain and return",
        "Metre without fear",
        "Image, metaphor and suggestion",
        "Revision as an act of listening",
        "Sharing and responding to work",
      ],
      ur: [
        "پہلا مصرع تلاش کرنا",
        "شعر بطور ایک کمرہ",
        "ردیف، تکرار اور واپسی",
        "بحر سے بغیر خوف",
        "تصویر، استعارہ اور اشارہ",
        "نظرِ ثانی بطور سماعت",
        "اپنی تحریر سننا اور سنانا",
      ],
    },
    status: "enrolling",
    featured: true,
  },
  {
    slug: "the-craft-of-writing-a-ghazal",
    category: "poetry",
    title: {
      en: "The Craft of Writing a Ghazal",
      ur: "غزل لکھنے کا فن",
    },
    tagline: {
      en: "For writers who have begun: the choices that give a ghazal its pressure and poise.",
      ur: "ان لکھنے والوں کے لیے جنھوں نے آغاز کر لیا ہے: وہ انتخاب جو غزل کو توانائی اور توازن بخشتے ہیں۔",
    },
    description: {
      en: "For writers who have already begun: a workshop in the making of a ghazal. We study the choices that give a poem its pressure and poise, and put those choices to work in your own drafts.",
      ur: "ان لکھنے والوں کے لیے جنھوں نے آغاز کر لیا ہے: غزل کی تخلیق کی کارگاہ۔ ہم وہ انتخاب پڑھتے ہیں جو شعر کو اس کی توانائی اور توازن بخشتے ہیں، اور پھر اپنے مسودوں پر انھیں آزمانے کی کوشش کرتے ہیں۔",
    },
    objectives: {
      en: [
        "Refine a ghazal draft with editorial precision.",
        "Use metre deliberately rather than defensively.",
        "Build coherence and surprise across couplets.",
        "Give and receive useful editorial feedback.",
      ],
      ur: [
        "ادارتی باریک بینی کے ساتھ غزل کے مسودے کو نکھارنا۔",
        "بحر کو دفاعی انداز میں نہیں، سمجھ کر برتنا۔",
        "اشعار کے درمیان ربط اور حیرت پیدا کرنا۔",
        "کارآمد ادارتی رائے دینا اور لینا۔",
      ],
    },
    audience: {
      en: "Writers with a draft or some experience of writing poetry. The workshop assumes familiarity with the basic conventions of the ghazal.",
      ur: "وہ لکھنے والے جن کے پاس ایک مسودہ یا شاعری کا کچھ تجربہ موجود ہے۔ کارگاہ غزل کی بنیادی روایات سے واقفیت فرض کرتی ہے۔",
    },
    topics: {
      en: [
        "The sher as a complete thought",
        "Transitions between couplets",
        "The use of the refrain",
        "Diction and tone",
        "The ghazal's ending",
        "Workshop and revision",
      ],
      ur: [
        "شعر بطور مکمل فکر",
        "اشعار کے درمیان انتقال",
        "ردیف کا استعمال",
        "لفظوں کا انتخاب اور لہجہ",
        "غزل کا اختتام",
        "کارگاہ اور نظرِ ثانی",
      ],
    },
    status: "planned",
  },
  {
    slug: "introduction-to-urdu-prosody",
    category: "poetry",
    title: {
      en: "Introduction to Urdu Prosody (Aruz)",
      ur: "اردو عروض کا تعارف",
    },
    tagline: {
      en: "A clear, patient introduction to the science of Urdu metre.",
      ur: "اردو بحر کے علم کا ایک صاف اور صبر آزما تعارف۔",
    },
    description: {
      en: "A clear, patient introduction to the science of Urdu metre. Beginning with the syllable and the foot, the course builds toward reading and composing in the common metres of the ghazal.",
      ur: "اردو بحر کے علم کا ایک صاف اور صبر آزما تعارف۔ ہجے اور رکن سے آغاز کرتے ہوئے کورس غزل کی عام بحروں میں پڑھنے اور لکھنے کی طرف بڑھتا ہے۔",
    },
    objectives: {
      en: [
        "Identify the bahr of a given line.",
        "Scan lines using the principles of taqti.",
        "Recognise the common metres of the ghazal.",
        "Treat aruz as a tool rather than a gatekeeper.",
      ],
      ur: [
        "کسی مصرع کی بحر پہچاننا۔",
        "تقطیع کے اصولوں کے ذریعے مصرعوں کی تقطیع کرنا۔",
        "غزل کی عام بحروں کو پہچاننا۔",
        "عروض کو دروازہ بند کرنے والا پہرہ دار نہیں بلکہ اوزار سمجھنا۔",
      ],
    },
    audience: {
      en: "Readers, poets and teachers who want a grounded understanding of how Urdu metre works.",
      ur: "قارئین، شاعر اور اساتذہ جو اردو بحر کے عمل کی ٹھوس تفہیم چاہتے ہیں۔",
    },
    topics: {
      en: [
        "Syllables and quantity",
        "Feet and bahr",
        "The common metres of the ghazal",
        "Scansion exercises",
        "The relationship of metre and meaning",
        "Composing within a metre",
      ],
      ur: [
        "ہجے اور مقدار",
        "ارکان اور بحر",
        "غزل کی عام بحریں",
        "تقطیع کی مشقیں",
        "بحر اور معنی کا رشتہ",
        "بحر میں کہنا",
      ],
    },
    status: "planned",
  },
  {
    slug: "the-psychology-of-dostoevsky",
    category: "psychology",
    title: {
      en: "The Psychology of Dostoevsky",
      ur: "دوستوفسکی کی نفسیات",
    },
    tagline: {
      en: "Guilt, freedom and the divided self in the great novels of interiority.",
      ur: "باطن کے بڑے ناولوں میں جرم، آزادی اور منقسم ذات۔",
    },
    description: {
      en: "Dostoevsky's novels are laboratories of the inner life. This course reads his major fiction through questions of guilt, freedom, self-justification, faith and the divided self, with attention to the literary techniques that make those questions dramatic.",
      ur: "دوستوفسکی کے ناول باطن کی تجربہ گاہیں ہیں۔ یہ کورس ان کے بڑے افسانوں کو جرم، آزادی، اپنے آپ کو جائز ٹھہرانے، ایمان اور منقسم ذات کے سوالوں کے ذریعے پڑھتا ہے، اور ان تکنیکوں پر بھی توجہ دیتا ہے جو ان سوالوں کو ڈرامائی بنا دیتی ہیں۔",
    },
    objectives: {
      en: [
        "Analyse how Dostoevsky represents interiority.",
        "Understand the polyphonic quality of his fiction.",
        "Relate psychological questions to narrative form.",
        "Write a sustained critical response.",
      ],
      ur: [
        "دوستوفسکی کے باطن کی عکاسی کا تجزیہ کرنا۔",
        "ان کے افسانے کی کثیرالآواز کیفیت کو سمجھنا۔",
        "نفسیاتی سوالات کو بیانیے کی ہیئت سے جوڑنا۔",
        "ایک مستند تنقیدی جواب لکھنا۔",
      ],
    },
    audience: {
      en: "Readers of Dostoevsky, students of literature and psychology, and general readers drawn to the novel of ideas.",
      ur: "دوستوفسکی کے قارئین، ادب و نفسیات کے طلبہ، اور افکار کے ناول کی طرف کھنچے ہوئے عام قارئین۔",
    },
    topics: {
      en: [
        "Crime and Punishment and the logic of justification",
        "The Brothers Karamazov and the divided self",
        "Confession and narrative",
        "The underground voice",
        "Faith, doubt and freedom",
        "The limits of psychological reading",
      ],
      ur: [
        "جرم و سزا اور جواز کی منطق",
        "برادران کارامازوف اور منقسم ذات",
        "اعتراف اور بیانیہ",
        "زیرِ زمین آواز",
        "ایمان، شک اور آزادی",
        "نفسیاتی قرأت کی حدود",
      ],
    },
    status: "planned",
  },
  {
    slug: "understanding-kafka",
    category: "psychology",
    title: {
      en: "Understanding Kafka: Alienation and Absurdity",
      ur: "کافکا کی تفہیم: اجنبیت اور عبثیت",
    },
    tagline: {
      en: "Bureaucratic power, estrangement, and the strange comedy of the absurd.",
      ur: "دفتری طاقت، بےگانگی اور عبث کا عجیب مزاح۔",
    },
    description: {
      en: "An introduction to Kafka's fictional worlds: bureaucratic power, estrangement, guilt without a crime, and the strange comedy of the absurd. We read the stories and the novels as literature first, resisting the easy paraphrase.",
      ur: "کافکا کی کہانیوں کی دنیا کا تعارف: دفتری طاقت، بےگانگی، بےجرم جرم، اور عبث کا عجیب مزاح۔ ہم کہانیوں اور ناولوں کو پہلے ادب کے طور پر پڑھتے ہیں اور آسان خلاصوں سے بچتے ہیں۔",
    },
    objectives: {
      en: [
        "Close-read Kafka's prose with attention to tone.",
        "Distinguish allegory from literalism.",
        "Discuss alienation and absurdity with precision.",
        "Write about literary uncertainty without resolving it prematurely.",
      ],
      ur: [
        "کافکا کے اسلوب کی قریبی قرأت، لہجے پر توجہ کے ساتھ۔",
        "تمثیل اور لفظی معنی میں فرق کرنا۔",
        "اجنبیت اور عبثیت پر درست گفتگو کرنا۔",
        "ادبی غیر یقینی کے بارے میں لکھنا، بغیر اسے قبل از وقت حل کرنے کے۔",
      ],
    },
    audience: {
      en: "General readers and students encountering Kafka for the first time, as well as readers returning to his work.",
      ur: "عام قارئین اور وہ طلبہ جو پہلی بار کافکا سے مل رہے ہیں، اور ساتھ ہی وہ قارئین جو ان کے کام کی طرف لوٹتے ہیں۔",
    },
    topics: {
      en: [
        "The Metamorphosis",
        "The Trial",
        "The Castle",
        "The parable and the unfinished",
        "Humour and the absurd",
        "Translation and interpretation",
      ],
      ur: [
        "دی میٹامورفوسس",
        "محاکمہ",
        "قلعہ",
        "تمثیل اور نامکمل",
        "مزاح اور عبث",
        "ترجمہ اور تعبیر",
      ],
    },
    status: "planned",
  },
  {
    slug: "psychology-of-literary-characters",
    category: "psychology",
    title: {
      en: "Psychology of Literary Characters",
      ur: "ادبی کرداروں کی نفسیات",
    },
    tagline: {
      en: "How fictional characters come to feel real — and how we understand them.",
      ur: "افسانوی کردار حقیقی کیوں محسوس ہوتے ہیں — اور ہم انھیں کیسے سمجھتے ہیں۔",
    },
    description: {
      en: "How do fictional characters come to feel real? This course examines the techniques that create interiority, and the psychological frameworks readers use to understand motive, memory and change.",
      ur: "افسانوی کردار حقیقی کیوں محسوس ہوتے ہیں؟ یہ کورس ان تکنیکوں کا جائزہ لیتا ہے جو باطن تخلیق کرتی ہیں، اور ان نفسیاتی تصورات کا جن سے قاری محرک، یادداشت اور تبدیلی کو سمجھتا ہے۔",
    },
    objectives: {
      en: [
        "Analyse the techniques that construct a character.",
        "Distinguish a character from a person.",
        "Apply psychological concepts with critical care.",
        "Write a character study grounded in the text.",
      ],
      ur: [
        "کردار کی تعمیر کرنے والی تکنیکوں کا تجزیہ کرنا۔",
        "کردار اور حقیقی انسان میں فرق کرنا۔",
        "نفسیاتی تصورات کو تنقیدی احتیاط سے استعمال کرنا۔",
        "متن کی بنیاد پر کردار کا مطالعہ لکھنا۔",
      ],
    },
    audience: {
      en: "Readers, writers and students interested in how character is made and understood.",
      ur: "قارئین، لکھنے والے اور وہ طلبہ جو کردار کی تشکیل اور تفہیم میں دلچسپی رکھتے ہیں۔",
    },
    topics: {
      en: [
        "Flat and round characters",
        "Free indirect discourse",
        "Motive and contradiction",
        "Trauma and narrative",
        "The character's world",
        "Writing a character study",
      ],
      ur: [
        "سطحی اور گہرے کردار",
        "آزاد بالواسطہ بیانیہ",
        "محرک اور تضاد",
        "صدمہ اور بیانیہ",
        "کردار کی دنیا",
        "کردار کا مطالعہ لکھنا",
      ],
    },
    status: "planned",
  },
  {
    slug: "introduction-to-literary-criticism",
    category: "criticism",
    title: {
      en: "Introduction to Literary Criticism",
      ur: "ادبی تنقید کا تعارف",
    },
    tagline: {
      en: "What it means to interpret a text, support a reading, and judge without closing it down.",
      ur: "متن کی تعبیر، قرأت کی دلیل، اور فیصلہ کرتے ہوئے اسے بند نہ کر دینا۔",
    },
    description: {
      en: "A grounding in the practice and history of criticism: what it means to interpret a text, to support a reading, and to judge a work without closing it down. The course is practical, built around short exercises in reading and writing.",
      ur: "تنقید کے عمل اور تاریخ کی بنیادی تعلیم: متن کی تعبیر، قرأت کی دلیل، اور کسی فن پارے پر فیصلہ کرتے ہوئے اسے بند نہ کر دینا۔ کورس عملی ہے اور مختصر قرأت و تحریر کی مشقوں پر مبنی ہے۔",
    },
    objectives: {
      en: [
        "Produce a defensible interpretation of a text.",
        "Use textual evidence purposefully.",
        "Recognise major critical approaches and their assumptions.",
        "Write clear, persuasive critical prose.",
      ],
      ur: [
        "متن کی قابلِ دفاع تعبیر پیش کرنا۔",
        "متن کی شہادت کو مقصد کے ساتھ استعمال کرنا۔",
        "بڑے تنقیدی رجحانات اور ان کے مفروضوں کو پہچاننا۔",
        "واضح اور قائل کرنے والی تنقیدی نثر لکھنا۔",
      ],
    },
    audience: {
      en: "Students and serious readers who want a more disciplined way of talking and writing about literature.",
      ur: "طلبہ اور سنجیدہ قارئین جو ادب کے بارے میں بات اور تحریر کو زیادہ منظم بنانا چاہتے ہیں۔",
    },
    topics: {
      en: [
        "What criticism is for",
        "Close reading and evidence",
        "Form and context",
        "Author, reader, text",
        "Evaluation and taste",
        "Writing the critical essay",
      ],
      ur: [
        "تنقید کس لیے",
        "قریبی قرأت اور شہادت",
        "ہیئت اور سیاق",
        "مصنف، قاری، متن",
        "قدر اور ذوق",
        "تنقیدی مضمون لکھنا",
      ],
    },
    status: "planned",
  },
  {
    slug: "how-to-read-and-analyse-a-novel",
    category: "criticism",
    title: {
      en: "How to Read and Analyse a Novel",
      ur: "ناول کیسے پڑھیں اور سمجھیں",
    },
    tagline: {
      en: "A companion for the serious reader: structure, narrative choice and the art of sustained attention.",
      ur: "سنجیدہ قاری کے لیے رہنما: ساخت، بیانیہ انتخاب اور مسلسل توجہ کا فن۔",
    },
    description: {
      en: "A companion for the serious reader: how to hold a novel's structure in mind, follow its narrative choices, and turn attention into interpretation. We work with a small set of novels and a great deal of close reading.",
      ur: "سنجیدہ قاری کے لیے رہنما: ناول کی ساخت کو ذہن میں رکھنا، اس کے بیانیہ انتخاب کو سمجھنا، اور توجہ کو تعبیر میں بدلنا۔ ہم چند ناولوں اور بہت سی قریبی قرأت کے ساتھ کام کرتے ہیں۔",
    },
    objectives: {
      en: [
        "Map the structure of a novel.",
        "Analyse point of view, time and voice.",
        "Connect formal choices to meaning.",
        "Write a sustained analysis of a novel.",
      ],
      ur: [
        "ناول کی ساخت کا نقشہ بنانا۔",
        "نقطۂ نظر، وقت اور آواز کا تجزیہ کرنا۔",
        "ہیئت کے انتخاب کو معنی سے جوڑنا۔",
        "ناول کا ایک مستند تجزیہ لکھنا۔",
      ],
    },
    audience: {
      en: "Readers who want more from their reading, students of literature, and book-club members ready for a deeper conversation.",
      ur: "وہ قارئین جو اپنی قرأت سے زیادہ حاصل کرنا چاہتے ہیں، ادب کے طلبہ، اور کتابی حلقوں کے ارکان جو گہری گفتگو کے لیے تیار ہیں۔",
    },
    topics: {
      en: [
        "Beginnings and the contract of the novel",
        "Narrative time",
        "Point of view and voice",
        "Character, scene and summary",
        "Symbolism and structure",
        "Endings and the reading journal",
      ],
      ur: [
        "آغاز اور ناول کا عہد",
        "بیانیے کا وقت",
        "نقطۂ نظر اور آواز",
        "کردار، منظر اور خلاصہ",
        "علامت اور ساخت",
        "اختتام اور مطالعہ کی ڈائری",
      ],
    },
    status: "planned",
  },
  {
    slug: "reading-ghalib",
    category: "criticism",
    title: {
      en: "Reading Ghalib: Meaning, Metaphor and Philosophy",
      ur: "غالب کی قرأت: معنی، استعارہ اور فلسفہ",
    },
    tagline: {
      en: "A close reading of Ghalib's ghazals, their wit, ambiguity and metaphysical reach.",
      ur: "غالب کی غزلوں کی قریبی قرأت: ان کی ظرافت، ابہام اور مابعدالطبیعیاتی وسعت۔",
    },
    description: {
      en: "Ghalib's poetry rewards patience. This course reads a selection of his ghazals closely, attending to metaphor, ambiguity, metaphysical wit and the historical world in which he wrote. No knowledge of Persian is required.",
      ur: "غالب کی شاعری صبر کا صلہ دیتی ہے۔ یہ کورس ان کی منتخب غزلوں کی قریبی قرأت کرتا ہے، استعارے، ابہام، فلسفیانہ ظرافت اور ان کے تاریخی عالم پر توجہ دیتا ہے۔ فارسی کی جانکاری ضروری نہیں۔",
    },
    objectives: {
      en: [
        "Read Ghalib's couplets with close attention.",
        "Understand the work of his central metaphors.",
        "Situate his poetry in the late Mughal world.",
        "Write an interpretive essay on a ghazal.",
      ],
      ur: [
        "غالب کے اشعار کی قریبی توجہ سے قرأت کرنا۔",
        "ان کے مرکزی استعاروں کا کام سمجھنا۔",
        "ان کی شاعری کو اواخرِ مغلیہ دور میں رکھ کر دیکھنا۔",
        "کسی غزل پر تشریحی مضمون لکھنا۔",
      ],
    },
    audience: {
      en: "Poetry readers, students of Urdu, and anyone curious about why Ghalib remains so demanding and so alive.",
      ur: "شاعری کے قارئین، اردو کے طلبہ، اور وہ سب جو یہ جاننا چاہتے ہیں کہ غالب آج بھی اتنا مشکل اور اتنا زندہ کیوں ہے۔",
    },
    topics: {
      en: [
        "The ghazal before Ghalib",
        "Ambiguity and metaphysical wit",
        "Love, doubt and the self",
        "The uses of Persian",
        "The late Mughal context",
        "Translation and its limits",
      ],
      ur: [
        "غالب سے پہلے غزل",
        "ابہام اور فلسفیانہ ظرافت",
        "عشق، شک اور ذات",
        "فارسی کے استعمال",
        "اواخرِ مغلیہ سیاق",
        "ترجمہ اور اس کی حدود",
      ],
    },
    status: "planned",
  },
  {
    slug: "introduction-to-aesthetics",
    category: "aesthetics",
    title: {
      en: "Introduction to Aesthetics",
      ur: "جمالیات کا تعارف",
    },
    tagline: {
      en: "Beauty, form, expression and taste: the philosophical questions art invites.",
      ur: "حسن، ہیئت، اظہار اور ذوق: وہ فلسفیانہ سوالات جن کی دعوت فن دیتا ہے۔",
    },
    description: {
      en: "What do we mean when we call something beautiful? This course introduces central questions in aesthetics — beauty, form, expression, taste and the sublime — through literature and the visual arts.",
      ur: "جب ہم کسی چیز کو خوبصورت کہتے ہیں تو ہمارا مطلب کیا ہوتا ہے؟ یہ کورس جمالیات کے بنیادی سوالات — حسن، ہیئت، اظہار، ذوق اور رفعت — کو ادب اور بصری فنون کے ذریعے متعارف کراتا ہے۔",
    },
    objectives: {
      en: [
        "Understand key concepts in aesthetics.",
        "Analyse the formal qualities of a work of art.",
        "Distinguish description from judgment.",
        "Write a philosophical response to a work.",
      ],
      ur: [
        "جمالیات کے کلیدی تصورات کو سمجھنا۔",
        "فن پارے کی ہیئت کا تجزیہ کرنا۔",
        "توصیف اور فیصلے میں فرق کرنا۔",
        "کسی فن پارے پر فلسفیانہ جواب لکھنا۔",
      ],
    },
    audience: {
      en: "Curious readers, artists and students who want to think more carefully about beauty and artistic experience.",
      ur: "متجسس قارئین، فن کار اور طلبہ جو حسن اور فن کے تجربے پر زیادہ غور سے سوچنا چاہتے ہیں۔",
    },
    topics: {
      en: [
        "Beauty and form",
        "Taste and judgment",
        "Expression and emotion",
        "The sublime",
        "Art and truth",
        "The aesthetics of literature",
      ],
      ur: [
        "حسن اور ہیئت",
        "ذوق اور فیصلہ",
        "اظہار اور جذبات",
        "رفعت",
        "فن اور حقیقت",
        "ادب کی جمالیات",
      ],
    },
    status: "planned",
  },
  {
    slug: "philosophy-of-art-and-beauty",
    category: "aesthetics",
    title: {
      en: "Philosophy of Art and Beauty",
      ur: "فن اور حسن کا فلسفہ",
    },
    tagline: {
      en: "A deeper inquiry into art's relationship to beauty, meaning and truth.",
      ur: "حسن، معنی اور حقیقت سے فن کے تعلق کی گہری تحقیق۔",
    },
    description: {
      en: "A deeper inquiry into art's relationship to beauty, meaning and truth. The course pairs philosophical texts with poems, paintings and buildings, asking what art does that other forms of knowledge do not.",
      ur: "فن کے حسن، معنی اور حقیقت سے تعلق کی گہری تحقیق۔ کورس فلسفی متون کو شاعری، مصوری اور عمارت کے ساتھ ملاتا ہے اور پوچھتا ہے کہ فن وہ کیا کرتا ہے جو علم کی دیگر صورتیں نہیں کرتیں۔",
    },
    objectives: {
      en: [
        "Compare philosophical accounts of art.",
        "Apply them to specific literary and visual works.",
        "Articulate a reasoned position of your own.",
        "Write philosophical prose with clarity.",
      ],
      ur: [
        "فن کے بارے میں فلسفیانہ تصورات کا موازنہ کرنا۔",
        "انھیں مخصوص ادبی اور بصری فن پاروں پر لاگو کرنا۔",
        "اپنا مدلل موقف بیان کرنا۔",
        "وضاحت کے ساتھ فلسفیانہ نثر لکھنا۔",
      ],
    },
    audience: {
      en: "Readers with some prior exposure to philosophy or aesthetics, and anyone willing to think slowly about difficult questions.",
      ur: "وہ قارئین جنھیں فلسفہ یا جمالیات سے کچھ واقفیت ہے، اور ہر وہ شخص جو مشکل سوالات پر آہستہ سوچنے کو تیار ہے۔",
    },
    topics: {
      en: [
        "Imitation and representation",
        "Art and emotion",
        "Beauty and the good",
        "The classical and the modern",
        "Interpretation and truth",
        "The ends of art",
      ],
      ur: [
        "نقل اور نمائندگی",
        "فن اور جذبات",
        "حسن اور خیر",
        "کلاسیکی اور جدید",
        "تعبیر اور حقیقت",
        "فن کے مقاصد",
      ],
    },
    status: "planned",
  },
  {
    slug: "short-story-writing-workshop",
    category: "creative-writing",
    title: {
      en: "Short Story Writing Workshop",
      ur: "افسانہ نگاری کی کارگاہ",
    },
    tagline: {
      en: "Finding a situation, shaping a scene, and revising toward clarity and pressure.",
      ur: "صورتِ حال کی تلاش، منظر کی تشکیل، اور وضاحت و شدت کی طرف نظرِ ثانی۔",
    },
    description: {
      en: "A practical workshop in the short story: finding a situation, shaping a scene, and revising toward clarity and pressure. Participants will draft one story and respond to the work of others.",
      ur: "مختصر افسانے کی عملی کارگاہ: صورتِ حال کی تلاش، منظر کی تشکیل، اور وضاحت و شدت کی طرف نظرِ ثانی۔ شرکا ایک افسانہ لکھیں گے اور دوسروں کے کام پر رائے دیں گے۔",
    },
    objectives: {
      en: [
        "Draft a complete short story.",
        "Use scene and summary with purpose.",
        "Revise structurally, not only at the level of the sentence.",
        "Give and receive useful workshop feedback.",
      ],
      ur: [
        "ایک مکمل مختصر افسانہ لکھنا۔",
        "منظر اور خلاصے کو مقصد کے ساتھ استعمال کرنا۔",
        "صرف جملوں کی سطح پر نہیں، ساخت کی سطح پر نظرِ ثانی کرنا۔",
        "کارگاہ میں کارآمد رائے دینا اور لینا۔",
      ],
    },
    audience: {
      en: "Writers with a story in mind, and beginners ready to write their first complete draft.",
      ur: "وہ لکھنے والے جن کے ذہن میں ایک کہانی ہے، اور وہ مبتدی جو اپنا پہلا مکمل مسودہ لکھنے کے لیے تیار ہیں۔",
    },
    topics: {
      en: [
        "The situation and the story",
        "Character in action",
        "Scene and summary",
        "Point of view",
        "Endings that earn their place",
        "Workshop and revision",
      ],
      ur: [
        "صورتِ حال اور کہانی",
        "عمل میں کردار",
        "منظر اور خلاصہ",
        "نقطۂ نظر",
        "وہ اختتام جو اپنی جگہ بناتا ہے",
        "کارگاہ اور نظرِ ثانی",
      ],
    },
    status: "planned",
  },
  {
    slug: "introduction-to-literary-essays",
    category: "creative-writing",
    title: {
      en: "Introduction to Literary Essays",
      ur: "ادبی مضمون کا تعارف",
    },
    tagline: {
      en: "The essay as an act of thinking on the page — voice, structure and the pleasure of enquiry.",
      ur: "مضمون بطور صفحے پر سوچنے کا عمل — آواز، ساخت اور سوال کا لطف۔",
    },
    description: {
      en: "The literary essay is an act of thinking on the page. This course explores its forms — from the personal essay to the critical argument — and helps participants write with clarity, texture and a point of view.",
      ur: "ادبی مضمون صفحے پر سوچنے کا عمل ہے۔ یہ کورس اس کی صورتوں — ذاتی مضمون سے تنقیدی دلیل تک — کا جائزہ لیتا ہے اور شرکا کو وضاحت، بناوٹ اور اپنے نقطۂ نظر کے ساتھ لکھنے میں مدد دیتا ہے۔",
    },
    objectives: {
      en: [
        "Understand the range of the literary essay.",
        "Build an argument without losing voice.",
        "Use evidence and texture together.",
        "Revise an essay toward its true subject.",
      ],
      ur: [
        "ادبی مضمون کی وسعت کو سمجھنا۔",
        "آواز کھوئے بغیر دلیل تعمیر کرنا۔",
        "شہادت اور بناوٹ کو ساتھ استعمال کرنا۔",
        "مضمون کی نظرِ ثانی، اس کے اصل موضوع کی طرف۔",
      ],
    },
    audience: {
      en: "Writers, students and readers who want to turn thought into a considered piece of prose.",
      ur: "لکھنے والے، طلبہ اور قارئین جو سوچ کو ایک سنجیدہ نثر پارے میں بدلنا چاہتے ہیں۔",
    },
    topics: {
      en: [
        "The essay as enquiry",
        "Voice and persona",
        "Structure and movement",
        "Evidence and example",
        "The personal and the critical",
        "Revision",
      ],
      ur: [
        "مضمون بطور سوال",
        "آواز اور شخصیت",
        "ساخت اور حرکت",
        "شہادت اور مثال",
        "ذاتی اور تنقیدی",
        "نظرِ ثانی",
      ],
    },
    status: "planned",
  },
  {
    slug: "creative-poetry-writing",
    category: "creative-writing",
    title: {
      en: "Creative Poetry Writing",
      ur: "تخلیقی شاعری",
    },
    tagline: {
      en: "A workshop in image, line, rhythm and the making of a poem that earns its ending.",
      ur: "تصویر، مصرع، آہنگ اور ایسی نظم کی تخلیق کی کارگاہ جو اپنے اختتام کا حق ادا کرے۔",
    },
    description: {
      en: "A workshop for poets working in Urdu or English. Through prompts, close reading and feedback, participants explore image, line, rhythm and the making of a poem that earns its ending.",
      ur: "اردو یا انگریزی میں شاعری کرنے والوں کے لیے کارگاہ۔ اشاروں، قریبی قرأت اور رائے کے ذریعے شرکا تصویر، مصرع، آہنگ اور ایسی نظم کی تخلیق کا جائزہ لیتے ہیں جو اپنے اختتام کا حق ادا کرے۔",
    },
    objectives: {
      en: [
        "Generate new poetic work.",
        "Use image and line with deliberation.",
        "Read as a writer, alert to technique.",
        "Revise a poem beyond its first impulse.",
      ],
      ur: [
        "نئی شعری تحریر پیدا کرنا۔",
        "تصویر اور مصرع کو سمجھ بوجھ سے استعمال کرنا۔",
        "بطور شاعر قرأت کرنا، تکنیک پر نظر کے ساتھ۔",
        "نظم کی نظرِ ثانی، اس کے پہلے جذبے سے آگے۔",
      ],
    },
    audience: {
      en: "Poets at any stage, writing in Urdu or English, who want a disciplined space for new work.",
      ur: "ہر مرحلے کے شاعر، اردو یا انگریزی میں لکھنے والے، جو نئی تحریر کے لیے ایک منظم جگہ چاہتے ہیں۔",
    },
    topics: {
      en: [
        "Image and the concrete world",
        "Line and breath",
        "Rhythm without regularity",
        "Metaphor and risk",
        "The short poem",
        "Revision and reading aloud",
      ],
      ur: [
        "تصویر اور ٹھوس دنیا",
        "مصرع اور سانس",
        "بغیر یکسانی کے آہنگ",
        "استعارہ اور خطرہ",
        "مختصر نظم",
        "نظرِ ثانی اور بلند آواز میں قرأت",
      ],
    },
    status: "planned",
  },
];

export function getCourse(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}

export function getCoursesByCategory(category: string): Course[] {
  return courses.filter((course) => course.category === category);
}

export function getCategory(id: string): CourseCategory | undefined {
  return courseCategories.find((category) => category.id === id);
}

export function getRelatedCourses(course: Course, limit = 3): Course[] {
  const sameDepartment = courses.filter(
    (item) => item.slug !== course.slug && item.category === course.category,
  );
  const elsewhere = courses.filter(
    (item) => item.slug !== course.slug && item.category !== course.category,
  );

  return [...sameDepartment, ...elsewhere].slice(0, limit);
}
