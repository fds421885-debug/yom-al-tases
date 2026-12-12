export type PillarId =
  | 'generosity'
  | 'benevolence'
  | 'vision'
  | 'chivalry'
  | 'authenticity'
  | 'ambition';

export interface CulturalPillar {
  id: PillarId;
  title: string;
  shortTag: string;
  summary: string;
  story: string;
  heritageSymbol: string;
  historicalContext: string;
  reflection: string;
  referenceIds: string[];
  bgClass: string;
  textClass: string;
  badgeBgClass: string;
  badgeTextClass: string;
  accentHex: string;
  patternType: 'diamonds' | 'chevrons' | 'sunburst' | 'arches' | 'palms' | 'peaks';
  iconName: 'coffee' | 'heart' | 'compass' | 'shield' | 'tree' | 'mountain';
}

export interface TimelineMilestone {
  id: string;
  yearHijri: string;
  yearGregorian: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface TimelineEra {
  id: 'first-state' | 'second-state' | 'kingdom';
  tabLabel: string;
  mobileTabLabel: string;
  yearHijri: string;
  yearGregorian: string;
  location: string;
  leader: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  highlights: string[];
  milestones: TimelineMilestone[];
  referenceIds: string[];
}

export interface QuizQuestion {
  id: number;
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  referenceIds: string[];
}

export const HERO_STAGE_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrCkgarGD67lrE2GVTYSxlMZ-CEZ96DAIJUATInEn74QM3FYVbvrmMAu1S7MKoieUjTdeJ5nwJH0g2Y0GPYyegBDeuWkG81lay2ZHwacToX_oEPgUdOk16Ur9qloJwWf8jlx7fTVlEq8NtDFUBQcdCWKGi8qJr9rCNExlWGQfZ2cqdmkVlzXcD_M40mMe-bBUBKvJJPGhg3X8PWRgTilfL1MmhvAGn1PHtyajnIIWb38S3AkFj2nPmUwwn8Bag';

export const CULTURAL_PILLARS: CulturalPillar[] = [
  {
    id: 'generosity',
    title: 'عزّنا بكرمنا',
    shortTag: 'المجلس والقهوة السعودية',
    summary: 'القهوة السعودية والمجلس عنوانا الضيافة والحفاوة المتوارثة عبر الأجيال.',
    story:
      'شكّل المجلس والقهوة السعودية على مر القرون رمزاً للألفة وحسن الاستقبال. وتُحضّر القهوة بالبن المحمّص والهيل والزعفران، وتُقدّم في الدلة والفنجال مع التمر بوصفها تقليداً أصيلاً يعكس الحفاوة والكرم في المجتمع السعودي.',
    heritageSymbol: 'الدلة والفنجال وأدوات إعداد القهوة السعودية في المجالس',
    historicalContext:
      'تمثل القهوة السعودية عنصراً راسخاً في الضيافة الرسمية والشعبية عبر مناطق المملكة، وقد أُدرجت «القهوة العربية» في قائمة التراث الثقافي غير المادي لليونسكو عام 2015م، ثم أُقرت تسميتها «القهوة السعودية» رسمياً عام 2022م.',
    reflection:
      'القهوة السعودية ليست مشروباً فحسب، بل تقليدُ ترحيبٍ متوارث يعكس دفء الضيافة في المجتمع السعودي.',
    referenceIds: ['saudipedia-coffee', 'saudipedia-unesco-ich'],
    bgClass: 'bg-light-turquoise',
    textClass: 'text-light-on-turquoise',
    badgeBgClass: 'bg-light-turquoise-container',
    badgeTextClass: 'text-light-on-turquoise-container',
    accentHex: '#6FF6FA',
    patternType: 'diamonds',
    iconName: 'coffee',
  },
  {
    id: 'benevolence',
    title: 'عزّنا بجودنا',
    shortTag: 'العطاء والتكافل',
    summary: 'العطاء السخي والتكافل الاجتماعي الذي يجمع أبناء الوطن في كل الظروف.',
    story:
      'يرتبط الجود في الثقافة السعودية بالبذل الطوعي والتكافل بين أفراد المجتمع، سواء في إكرام الضيف وعابر السبيل أو في المبادرات الاجتماعية والإنسانية التي تعزز الترابط والتراحم.',
    heritageSymbol: 'حياكة السدو والتكافل المجتمعي في البادية والحاضرة',
    historicalContext:
      'أرسى قيام الدولة السعودية الأولى عام 1139هـ (1727م) دعائم الأمن والاستقرار في الجزيرة العربية بعد قرون من التشتت والفرقة، مما هيّأ بيئةً آمنة لازدهار التبادل والتكافل الاجتماعي.',
    reflection:
      'الجود خيطٌ أصيل يشدّ نسيج المجتمع السعودي، كما تترابط خيوط السدو في تماسكها ومتانتها.',
    referenceIds: ['uqn-royal-order', 'saudipedia-sadu'],
    bgClass: 'bg-light-lavender',
    textClass: 'text-light-on-lavender',
    badgeBgClass: 'bg-light-lavender-container',
    badgeTextClass: 'text-light-on-lavender-container',
    accentHex: '#E8DEFF',
    patternType: 'chevrons',
    iconName: 'heart',
  },
  {
    id: 'vision',
    title: 'عزّنا برؤيتنا',
    shortTag: 'استشراف المستقبل',
    summary: 'بصيرة القادة واستشراف المستقبل لبناء دولة متماسكة مزدهرة.',
    story:
      'انطلقت الدولة السعودية من رؤية واضحة تهدف إلى تحقيق الوحدة والأمن والاستقرار وبناء كيان راسخ يمتد أثره عبر الأجيال، وتتواصل هذه المسيرة في العصر الحاضر بالبناء والتنمية واستثمار إرث ثلاثة قرون.',
    heritageSymbol: 'المخطوطات التاريخية ومعالم حي الطريف في الدرعية',
    historicalContext:
      'مثّل تولّي الإمام محمد بن سعود الحكم في الدرعية في 30 جمادى الآخرة 1139هـ (22 فبراير 1727م) بداية تأسيس الدولة السعودية الأولى، التي أرست الوحدة والأمن والاستقرار، لتتوالى بعدها الدولة السعودية الثانية ثم المملكة العربية السعودية.',
    reflection:
      'الرؤية الواضحة تبدأ بأساسٍ متين في الحاضر، وتصنع مسيرةً ممتدة عبر القرون.',
    referenceIds: ['uqn-royal-order', 'saudipedia-founding-day', 'saudipedia-turaif'],
    bgClass: 'bg-light-mustard',
    textClass: 'text-light-on-mustard',
    badgeBgClass: 'bg-light-mustard-container',
    badgeTextClass: 'text-light-on-mustard-container',
    accentHex: '#FFDF97',
    patternType: 'sunburst',
    iconName: 'compass',
  },
  {
    id: 'chivalry',
    title: 'عزّنا بفزعتنا',
    shortTag: 'الشهامة والتلاحم',
    summary: 'التلاحم والمبادرة والشهامة التي توحّد الصف عند الشدائد والمواقف.',
    story:
      'تعبّر «الفزعة» في الموروث السعودي عن النخوة وسرعة المبادرة لنصرة الجار والمحتاج والوقوف صفاً واحداً في المواقف المصيرية، وتتجلى معانيها في التلاحم الوطني وفي الفنون التراثية كالعرضة السعودية.',
    heritageSymbol: 'الراية السعودية والعرضة السعودية والسيف العربي',
    historicalContext:
      'شهدت مسيرة الدول السعودية الثلاث تلاحماً وثيقاً بين القيادة والمجتمع، من صمود الدولة السعودية الأولى وقيام الدولة الثانية عام 1240هـ (1824م) إلى ملحمة توحيد المملكة التي قادها الملك عبدالعزيز عام 1319هـ (1902م).',
    reflection:
      'حين يجتمع العزم والتلاحم، تتوحّد الجهود لحماية الوطن وصون استقراره.',
    referenceIds: ['uqn-royal-order', 'saudipedia-ardah', 'saudipedia-logo'],
    bgClass: 'bg-light-terracotta',
    textClass: 'text-light-on-terracotta',
    badgeBgClass: 'bg-light-terracotta-container',
    badgeTextClass: 'text-light-on-terracotta-container',
    accentHex: '#FFDAD2',
    patternType: 'arches',
    iconName: 'shield',
  },
  {
    id: 'authenticity',
    title: 'عزّنا بأصالتنا',
    shortTag: 'الجذور وتنوع التراث السعودي',
    summary: 'اعتزازنا بجذورنا وتنوع تراثنا العمراني والشعبي في مختلف مناطق المملكة.',
    story:
      'تتجلى الأصالة السعودية في تنوع التراث الثقافي عبر مناطق المملكة: من العمارة النجدية الطينية في حي الطريف، وفن القط العسيري في جنوب المملكة، وحياكة السدو، إلى الأزياء التقليدية الموثقة كالمرودن والدقلة والمقطع في منطقة الرياض والمحوثل والشرش في منطقة الجوف.',
    heritageSymbol: 'حي الطريف بالدرعية، حياكة السدو، القط العسيري، والأزياء التراثية السعودية',
    historicalContext:
      'سُجّل حي الطريف في الدرعية ضمن قائمة التراث العالمي لليونسكو عام 2010م بوصفه نموذجاً بارزاً للعمارة النجدية، كما أُدرجت فنون سعودية في التراث الثقافي غير المادي لليونسكو كالعرضة النجدية (2015م)، والقط العسيري (2017م)، وحياكة السدو (2020م).',
    reflection:
      'جذورٌ تاريخية تتكامل فيها العمارة والحرف والأزياء عبر مناطق المملكة كافة.',
    referenceIds: [
      'unesco-turaif',
      'saudipedia-unesco-ich',
      'saudipedia-riyadh-attire',
      'saudipedia-aljouf-attire',
    ],
    bgClass: 'bg-light-lime',
    textClass: 'text-light-on-lime',
    badgeBgClass: 'bg-light-lime-container',
    badgeTextClass: 'text-light-on-lime-container',
    accentHex: '#B5F480',
    patternType: 'palms',
    iconName: 'tree',
  },
  {
    id: 'ambition',
    title: 'عزّنا بطموحنا',
    shortTag: 'همة متجددة نحو المستقبل',
    summary: 'همة متجددة لمواصلة البناء وصناعة مستقبل مزدهر يستند إلى إرث عريق.',
    story:
      'يستلهم الطموح السعودي عزيمته من مسيرة التأسيس والبناء عبر ثلاثة قرون، ليواصل الإنسان السعودي إسهامه في الحضارة والتنمية والعلوم والثقافة انطلاقاً من جذور تاريخية راسخة.',
    heritageSymbol: 'أفق النهضة العمرانية والتنموية في المملكة العربية السعودية',
    historicalContext:
      'تواصلت مسيرة البناء منذ تأسيس الدولة السعودية الأولى عام 1727م، مروراً بالدولة الثانية عام 1824م، ثم تأسيس الدولة السعودية الثالثة عام 1902م وتوحيد المملكة العربية السعودية عام 1932م وصولاً إلى النهضة المعاصرة.',
    reflection: 'طموحٌ يستند إلى ثلاثة قرون من التاريخ، ويمضي بثقة نحو آفاق الغد.',
    referenceIds: ['uqn-royal-order', 'saudipedia-history'],
    bgClass: 'bg-light-burgundy',
    textClass: 'text-light-on-burgundy',
    badgeBgClass: 'bg-light-burgundy-container',
    badgeTextClass: 'text-light-on-burgundy-container',
    accentHex: '#FFD9DF',
    patternType: 'peaks',
    iconName: 'mountain',
  },
];

export const TIMELINE_ERAS: TimelineEra[] = [
  {
    id: 'first-state',
    tabLabel: 'الدولة الأولى (1727م – 1818م)',
    mobileTabLabel: '1727م',
    yearHijri: '1139هـ – 1233هـ',
    yearGregorian: '1727م – 1818م',
    location: 'الدرعية',
    leader: 'الإمام محمد بن سعود (المؤسس)',
    title: 'الدولة السعودية الأولى',
    description:
      'بدأت الدولة السعودية الأولى في 30 جمادى الآخرة 1139هـ (22 فبراير 1727م) بتولّي الإمام محمد بن سعود الحكم في الدرعية، فأرست الوحدة والأمن والاستقرار في الجزيرة العربية بعد قرون من التشتت والفرقة، واستمرت حتى عام 1233هـ (1818م).',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/shutterstock_1885642039_54f7d9ca.jpg`,
    imageAlt: 'عمارة الدرعية التاريخية في حي الطريف',
    highlights: [
      'تأسيس الدولة في الدرعية في 30 جمادى الآخرة 1139هـ (22 فبراير 1727م)',
      'نشر الأمن والاستقرار وتوحيد أجزاء واسعة من الجزيرة العربية',
      'تأسيس قصر سلوى واتخاذ حي الطريف مقراً للحكم في عهد الإمام عبدالعزيز بن محمد',
    ],
    milestones: [
      {
        id: 'm1-1',
        yearHijri: '1139هـ',
        yearGregorian: '1727م',
        title: 'تأسيس الدولة السعودية الأولى',
        subtitle: '30 جمادى الآخرة 1139هـ — 22 فبراير 1727م',
        description:
          'تولّى الإمام محمد بن سعود الحكم في الدرعية وأسس الدولة السعودية الأولى، وهو الحدث الذي يُحتفى به في يوم التأسيس، واستمر حكمه حتى عام 1179هـ (1765م).',
      },
      {
        id: 'm1-2',
        yearHijri: '1157هـ',
        yearGregorian: '1744م',
        title: 'ميثاق الدرعية التاريخي',
        subtitle: 'لقاء الإمام محمد بن سعود والشيخ محمد بن عبدالوهاب',
        description:
          'بعد سبعة عشر عاماً من تأسيس الدولة، استقبل الإمام محمد بن سعود الشيخ محمد بن عبدالوهاب في الدرعية وأُبرم بينهما ميثاق الدرعية لدعم الدعوة الإصلاحية وترسيخ دعائم الدولة.',
      },
      {
        id: 'm1-3',
        yearHijri: '1179هـ',
        yearGregorian: '1765م',
        title: 'عهد الإمام عبدالعزيز بن محمد وتأسيس قصر سلوى',
        subtitle: '1179هـ – 1218هـ / 1765م – 1803م',
        description:
          'تولّى الإمام عبدالعزيز بن محمد بن سعود الحكم بعد والده، ونقل مقر الإمارة إلى حي الطريف وأسّس قصر سلوى عام 1179هـ (1765م)، وتلاه الإمام سعود الكبير ثم الإمام عبدالله بن سعود حتى نهاية الدولة عام 1233هـ (1818م).',
      },
    ],
    referenceIds: [
      'uqn-royal-order',
      'saudipedia-founding-day',
      'saudipedia-first-state',
      'saudipedia-first-rulers',
      'saudipedia-salwa',
      'saudipedia-turaif',
    ],
  },
  {
    id: 'second-state',
    tabLabel: 'الدولة الثانية (1824م – 1891م)',
    mobileTabLabel: '1824م',
    yearHijri: '1240هـ – 1309هـ',
    yearGregorian: '1824م – 1891م',
    location: 'الرياض',
    leader: 'الإمام تركي بن عبدالله (المؤسس)',
    title: 'الدولة السعودية الثانية',
    description:
      'وفق ما نص عليه الأمر الملكي، لم يمضِ سوى سبع سنوات على نهاية الدولة السعودية الأولى حتى تمكّن الإمام تركي بن عبدالله بن محمد بن سعود عام 1240هـ (1824م) من استعادتها وتأسيس الدولة السعودية الثانية وعاصمتها الرياض، واستمرت إلى عام 1309هـ (1891م).',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/3375201411_aa1817b8.JPG`,
    imageAlt: 'العمارة النجدية التراثية والمباني الطينية الأصيلة',
    highlights: [
      'قيام الدولة الثانية عام 1240هـ (1824م) بعد سبع سنوات من نهاية الدولة الأولى',
      'اتخاذ الرياض عاصمةً وإعادة بناء قصر الحكم وإنشاء الجامع الكبير',
      'استمرار مسيرة الدولة حتى عام 1309هـ (1891م)',
    ],
    milestones: [
      {
        id: 'm2-1',
        yearHijri: '1240هـ',
        yearGregorian: '1824م',
        title: 'تأسيس الدولة السعودية الثانية',
        subtitle: 'استعادة الدولة واتخاذ الرياض عاصمة',
        description:
          'تمكّن الإمام تركي بن عبدالله بن محمد بن سعود من استعادة الحكم وتأسيس الدولة السعودية الثانية، واتخذ من مدينة الرياض عاصمةً لها.',
      },
      {
        id: 'm2-2',
        yearHijri: '1240هـ – 1249هـ',
        yearGregorian: '1824م – 1834م',
        title: 'قصر الحكم وجامع الإمام تركي بن عبدالله',
        subtitle: 'إنجازات عهد الإمام تركي بن عبدالله',
        description:
          'خلال فترة حكمه، أعاد الإمام تركي بن عبدالله بناء قصر الحكم ليكون مقراً لإدارة الدولة، ووجّه بإنشاء الجامع الكبير (جامع الإمام تركي بن عبدالله) على أرض النقعة وسط الرياض.',
      },
      {
        id: 'm2-3',
        yearHijri: '1259هـ',
        yearGregorian: '1843م',
        title: 'عودة الإمام فيصل بن تركي وتوسعة الجامع',
        subtitle: 'الفترة الثانية لحكمه (1259هـ – 1282هـ)',
        description:
          'عاد الإمام فيصل بن تركي إلى الحكم في فترته الثانية عام 1259هـ (1843م) وثبّت نفوذ الدولة حتى وفاته عام 1282هـ (1865م)، وأعاد بناء الجامع الكبير ووسّعه عام 1259هـ (1844م) مع ربطه بقصر الحكم.',
      },
    ],
    referenceIds: [
      'uqn-royal-order',
      'saudipedia-second-state',
      'saudipedia-second-rulers',
      'saudipedia-qasr-alhukm',
      'saudipedia-imam-turki-mosque',
    ],
  },
  {
    id: 'kingdom',
    tabLabel: 'الدولة الثالثة وتوحيد المملكة (1902م – 1932م)',
    mobileTabLabel: '1902–1932م',
    yearHijri: '1319هـ – 1351هـ',
    yearGregorian: '1902م – 1932م',
    location: 'الرياض — كافة المناطق',
    leader: 'الملك عبدالعزيز بن عبدالرحمن آل سعود',
    title: 'الدولة السعودية الثالثة وتوحيد المملكة',
    description:
      'بعد انتهاء الدولة الثانية بعشر سنوات، أسّس الملك عبدالعزيز بن عبدالرحمن آل سعود الدولة السعودية الثالثة باسترداد الرياض عام 1319هـ (1902م)، ثم قاد مسيرة التوحيد حتى صدور الأمر الملكي في 19 سبتمبر 1932م وإعلان توحيد المملكة العربية السعودية في 23 سبتمبر 1932م.',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/riyadh_f64ad4fc.jpg`,
    imageAlt: 'أفق مدينة الرياض الحديثة ونهضة المملكة العربية السعودية',
    highlights: [
      'بداية الدولة السعودية الثالثة باسترداد الرياض عام 1319هـ (1902م)',
      'صدور الأمر الملكي بالتوحيد في 19 سبتمبر 1932م وإعلانه في 23 سبتمبر 1932م',
      'اعتماد 22 فبراير يوماً للتأسيس بأمر ملكي صدر في 27 يناير 2022م',
    ],
    milestones: [
      {
        id: 'm3-1',
        yearHijri: '1319هـ',
        yearGregorian: '1902م',
        title: 'بداية الدولة السعودية الثالثة (استرداد الرياض)',
        subtitle: 'انطلاقة مسيرة التوحيد',
        description:
          'استرد الملك عبدالعزيز الرياض عام 1319هـ (1902م) مؤسساً الدولة السعودية الثالثة، لتبدأ مرحلة توحيد مناطق البلاد عبر ثلاثين عاماً.',
      },
      {
        id: 'm3-2',
        yearHijri: '1351هـ',
        yearGregorian: '1932م',
        title: 'توحيد المملكة العربية السعودية',
        subtitle: '19 سبتمبر (الأمر الملكي) و23 سبتمبر (إعلان التوحيد)',
        description:
          'صدر الأمر الملكي في 17 جمادى الأولى 1351هـ (19 سبتمبر 1932م) بتوحيد البلاد وتسميتها «المملكة العربية السعودية»، وأُعلن التوحيد رسمياً في 21 جمادى الأولى 1351هـ (23 سبتمبر 1932م) الذي يُحتفى به بوصفه اليوم الوطني.',
      },
      {
        id: 'm3-3',
        yearHijri: '1443هـ',
        yearGregorian: '2022م',
        title: 'الأمر الملكي باعتماد يوم التأسيس',
        subtitle: '24 جمادى الآخرة 1443هـ — 27 يناير 2022م',
        description:
          'صدر الأمر الملكي رقم (أ/371) في 27 يناير 2022م بأن يكون يوم 22 فبراير من كل عام يوماً لذكرى تأسيس الدولة السعودية الأولى عام 1727م باسم «يوم التأسيس»، وهو مناسبة مستقلة عن اليوم الوطني.',
      },
    ],
    referenceIds: ['uqn-royal-order', 'saudipedia-history', 'saudipedia-founding-day'],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    category: 'التاريخ والجذور',
    question: 'في أي عام هجري وميلادي تأسست الدولة السعودية الأولى على يد الإمام محمد بن سعود؟',
    options: [
      '1139هـ / 1727م في الدرعية',
      '1240هـ / 1824م في الرياض',
      '1319هـ / 1902م في الرياض',
      '1351هـ / 1932م في الرياض',
    ],
    correctIndex: 0,
    explanation:
      'تأسست الدولة السعودية الأولى في 30 جمادى الآخرة 1139هـ الموافق 22 فبراير 1727م في الدرعية على يد الإمام محمد بن سعود، واستمرت حتى عام 1233هـ (1818م).',
    referenceIds: ['uqn-royal-order', 'saudipedia-founding-day'],
  },
  {
    id: 2,
    category: 'الشعار والهوية',
    question: 'ما العناصر الخمسة المكوّنة لأيقونة شعار «يوم التأسيس السعودي»؟',
    options: [
      'السيف، الدلة، الخيمة، الجمل، المئذنة',
      'العلم السعودي، النخلة، الصقر، الخيل العربي، السوق',
      'شجرة الحياة، الدرعية، التمر، السدو، البشت',
      'البوصلة، السفينة، القصر، القهوة، السيف',
    ],
    correctIndex: 1,
    explanation:
      'يتكون شعار يوم التأسيس من خمسة عناصر جوهرية هي: العلم السعودي (رمز الوحدة والانتماء)، والنخلة (النماء والكرم)، والصقر (الصقارة وتراث الجزيرة العربية)، والخيل العربي (الأصالة والفروسية)، والسوق (الحراك الاقتصادي والتجارة)، مع خط مستلهم من المخطوطات التاريخية.',
    referenceIds: ['saudipedia-logo'],
  },
  {
    id: 3,
    category: 'العمارة النجدية',
    question: 'ما الحي التاريخي في الدرعية الذي مثّل مركز الحكم في الدولة السعودية الأولى وأُدرج في التراث العالمي لليونسكو عام 2010م؟',
    options: ['حي البجيري', 'حي الطريف', 'حي المربع', 'حي سمحان'],
    correctIndex: 1,
    explanation:
      'أُدرج حي الطريف في الدرعية ضمن قائمة التراث العالمي لليونسكو عام 2010م، ويضم قصر سلوى الذي تأسس عام 1179هـ (1765م) في عهد الإمام عبدالعزيز بن محمد بن سعود ليكون مقراً رئيساً للحكم.',
    referenceIds: ['saudipedia-turaif', 'saudipedia-salwa', 'unesco-turaif'],
  },
  {
    id: 4,
    category: 'الأزياء التقليدية',
    question: 'ما اسم الثوب الرجالي السعودي التقليدي الذي يتميز بأردانه (أكمامه) الطويلة الواسعة، ويُلبس في المناسبات والاحتفالات مثل العرضة السعودية؟',
    options: ['المرودن', 'السديري', 'الدقلة', 'المشلح (البشت)'],
    correctIndex: 0,
    explanation:
      '«المرودن» (أو أبو ردون) ثوبٌ رجالي تقليدي يتميز بأردانه الطويلة الواسعة الفضفاضة ويُلبس فوق الثوب في المناسبات والاحتفالات مثل العرضة السعودية، أما السديري فهو سترة بلا أكمام، والدقلة معطف طويل مطرز، والمشلح عباءة رجالية.',
    referenceIds: ['saudipedia-riyadh-attire', 'saudipedia-ardah'],
  },
  {
    id: 5,
    category: 'التراث والحرف اليدوية',
    question: 'ما النسيج التراثي السعودي المصنوع من صوف الأغنام ووبر الإبل وشعر الماعز، وأُدرج في قائمة اليونسكو للتراث الثقافي غير المادي عام 2020م؟',
    options: ['القط العسيري', 'السدو', 'الروشن', 'الجص النجدي'],
    correctIndex: 1,
    explanation:
      'تُعد حياكة «السدو» من أعرق الحرف التقليدية في المملكة العربية السعودية، وتعتمد على صوف الأغنام ووبر الإبل وشعر الماعز لإنتاج منسوجات ذات أشكال هندسية متقنة وبيوت الشعر، وقد أُدرجت في قائمة اليونسكو عام 2020م.',
    referenceIds: ['saudipedia-sadu', 'saudipedia-unesco-ich'],
  },
  {
    id: 6,
    category: 'يوم التأسيس والمناسبات الوطنية',
    question: 'في أي تاريخ ميلادي يحتفي السعوديون سنوياً بذكرى يوم التأسيس السعودي بموجب الأمر الملكي رقم (أ/371)؟',
    options: ['23 سبتمبر', '27 يناير', '22 فبراير', '19 سبتمبر'],
    correctIndex: 2,
    explanation:
      'صدر الأمر الملكي رقم (أ/371) في 24 جمادى الآخرة 1443هـ (27 يناير 2022م) بأن يكون يوم 22 فبراير من كل عام يوماً لذكرى تأسيس الدولة السعودية الأولى عام 1727م باسم «يوم التأسيس»، بينما يوافق 23 سبتمبر اليوم الوطني لذكرى إعلان توحيد المملكة عام 1932م.',
    referenceIds: ['uqn-royal-order', 'saudipedia-founding-day', 'saudipedia-history'],
  },
];
