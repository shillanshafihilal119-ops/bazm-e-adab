export const site = {
  name: "Bazm-e-Adab",
  nameUr: "بزمِ ادب",
  descriptor: {
    en: "The Literary Academy",
    ur: "ادبی اکادمی",
  },
  tagline: {
    en: "Where Literature Finds Its Voice.",
    ur: "جہاں ادب اپنی آواز پاتا ہے۔",
  },
  motto: {
    en: "To understand literature, to learn the craft, to awaken thought.",
    ur: "ادب کو سمجھنا، فن کو سیکھنا، فکر کو بیدار کرنا",
  },
  address: {
    en: "To be announced",
    ur: "اعلان ہونا باقی ہے",
  },
  introduction: {
    en: "An academy devoted to the study, appreciation and creation of literature. Explore poetry, literary criticism, aesthetics, creative writing and the deeper psychology of literary works.",
    ur: "ایک ایسی اکادمی جو ادب کے مطالعے، ذوق اور تخلیق کے لیے وقف ہے۔ شاعری، ادبی تنقید، جمالیات، تخلیقی تحریر اور ادبی فن پاروں کی گہری نفسیات کا سفر کریں۔",
  },
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://bazmeadab.example",
  email: process.env.NEXT_PUBLIC_ACADEMY_EMAIL || "enquiries@bazmeadab.example",
  emailIsPlaceholder: !process.env.NEXT_PUBLIC_ACADEMY_EMAIL,
  socials: [
    {
      label: "YouTube",
      href: process.env.NEXT_PUBLIC_YOUTUBE_URL || "",
    },
    {
      label: "Instagram",
      href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    },
  ],
  copyrightYear: new Date().getFullYear(),
} as const;
