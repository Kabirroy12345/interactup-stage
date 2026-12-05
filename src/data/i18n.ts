export type Locale = 'en' | 'hi'

export const UI_STRINGS: Record<
  Locale,
  {
    nav: {
      home: string
      speak: string
      circles: string
      streak: string
      committee: string
      impact: string
      immersion: string
      explore: string
      join: string
    }
    hero: {
      badge: string
      tagline: string
      heroLine: string
      scrollCue: string
    }
    common: {
      freeBadge: string
      searchHint: string
      themeDark: string
      themeLight: string
    }
  }
> = {
  en: {
    nav: {
      home: 'The Stage',
      speak: 'Speak Booth',
      circles: 'Circles',
      streak: 'Streak Arena',
      committee: 'Committee',
      impact: 'Impact',
      immersion: 'Immersion',
      explore: 'Explore',
      join: 'Join Free',
    },
    hero: {
      badge: 'Registered National-Level NGO · 100% Free',
      tagline: 'Where Nervous Talkers Become National Leaders',
      heroLine: "You don't have to be great to start, but you have to start to be great.",
      scrollCue: 'Walk the stage',
    },
    common: {
      freeBadge: '100% Free for Students',
      searchHint: 'Jump anywhere',
      themeDark: 'Midnight Neon',
      themeLight: 'Daybreak',
    },
  },
  hi: {
    nav: {
      home: 'मंच (Stage)',
      speak: 'स्पीक बूथ',
      circles: 'सर्कल चुनें',
      streak: 'स्ट्रीक एरीना',
      committee: 'कोर कमेटी',
      impact: 'प्रभाव (Impact)',
      immersion: 'इमर्शन',
      explore: 'अन्वेषण',
      join: 'निःशुल्क जुड़ें',
    },
    hero: {
      badge: 'पंजीकृत राष्ट्रीय स्तर का एनजीओ · 100% निःशुल्क',
      tagline: 'जहाँ झिझकने वाले वक्ता बनते हैं राष्ट्रीय नेतृत्वकर्ता',
      heroLine: 'शुरू करने के लिए महान होना ज़रूरी नहीं, पर महान बनने के लिए शुरू करना ज़रूरी है।',
      scrollCue: 'मंच पर कदम रखें',
    },
    common: {
      freeBadge: 'विद्यार्थियों के लिए 100% निःशुल्क',
      searchHint: 'कहीं भी जाएँ',
      themeDark: 'मिडनाइट नियॉन',
      themeLight: 'डेब्रेक',
    },
  },
}
