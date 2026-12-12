import { assetUrl } from '../router';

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

export type EraId = 'first-state' | 'second-state' | 'third-state' | 'kingdom';

export interface TimelineEra {
  id: EraId;
  tabLabel: string;
  shortTabTitle: string;
  mobileTabLabel: string;
  yearHijri: string;
  yearGregorian: string;
  location: string;
  leader: string;
  badgeClass: string;
  title: string;
  description: string;
  detailNote: string;
  imageUrl?: string;
  artworkKind?: 'masmak-1902';
  imageAlt: string;
  imageCaption: string;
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

export type ChallengeTrackId = 'diriyah' | 'attire-crafts' | 'regions';

export interface ChallengeTrack {
  id: ChallengeTrackId;
  title: string;
  subtitle: string;
  badgeTitle: string;
  bgClass: string;
  textClass: string;
  questions: QuizQuestion[];
}

export function getHeroStageImage(): string {
  return assetUrl('assets/aistudio/shutterstock_1885642039_54f7d9ca.jpg');
}

export const CULTURAL_PILLARS: CulturalPillar[] = [
  {
    id: 'generosity',
    title: 'عزّنا بكرمنا',
    shortTag: 'المجلس والقهوة السعودية',
    summary: 'القهوة السعودية والمجلس عنوانا الضيافة والحفاوة المتوارثة عبر الأجيال.',
    story:
      'شكّل المجلس والقهوة السعودية على مر القرون رمزاً للألفة وحسن الاستقبال. وتُحضّر القهوة بالبن المحمّص والهيل، وتُقدّم في الدلة والفنجال مع التمر بوصفها تقليداً أصيلاً يعكس الحفاوة والكرم في المجتمع السعودي.',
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
    accentHex: '#7CE8E1',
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
    accentHex: '#DCD5FA',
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
    heritageSymbol: 'الخط التاريخي المستلهم من المخطوطات ومعالم حي الطريف في الدرعية',
    historicalContext:
      'مثّل تولّي الإمام محمد بن سعود الحكم في الدرعية في 30 جمادى الآخرة 1139هـ (22 فبراير 1727م) بداية تأسيس الدولة السعودية الأولى، التي أرست الوحدة والأمن والاستقرار، لتتوالى بعدها الدولة السعودية الثانية ثم المملكة العربية السعودية.',
    reflection:
      'الرؤية الواضحة تبدأ بأساسٍ متين في الحاضر، وتصنع مسيرةً ممتدة عبر القرون.',
    referenceIds: ['uqn-royal-order', 'saudipedia-founding-day', 'saudipedia-turaif'],
    bgClass: 'bg-light-mustard',
    textClass: 'text-light-on-mustard',
    badgeBgClass: 'bg-light-mustard-container',
    badgeTextClass: 'text-light-on-mustard-container',
    accentHex: '#EBCE7B',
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
    heritageSymbol: 'الراية السعودية والعرضة السعودية وشعار يوم التأسيس «يوم بدينا»',
    historicalContext:
      'شهدت مسيرة الدول السعودية الثلاث تلاحماً وثيقاً بين القيادة والمجتمع، من تأسيس الدولة السعودية الأولى وقيام الدولة الثانية عام 1240هـ (1824م) إلى استرداد الرياض وبداية الدولة الثالثة عام 1319هـ (1902م). ويجسّد شعار يوم التأسيس رجلاً يحمل الراية في المركز تحيط به النخلة والخيل العربي والصقر والسوق.',
    reflection:
      'حين يجتمع العزم والتلاحم، تتوحّد الجهود لحماية الوطن وصون استقراره.',
    referenceIds: ['uqn-royal-order', 'saudipedia-ardah', 'ich-ardah', 'saudipedia-logo'],
    bgClass: 'bg-light-terracotta',
    textClass: 'text-light-on-terracotta',
    badgeBgClass: 'bg-light-terracotta-container',
    badgeTextClass: 'text-light-on-terracotta-container',
    accentHex: '#F6A593',
    patternType: 'arches',
    iconName: 'shield',
  },
  {
    id: 'authenticity',
    title: 'عزّنا بأصالتنا',
    shortTag: 'الجذور وتنوع التراث السعودي',
    summary: 'اعتزازنا بجذورنا وتنوع تراثنا العمراني والشعبي في مختلف مناطق المملكة.',
    story:
      'تتجلى الأصالة السعودية في تنوع التراث الثقافي عبر مناطق المملكة: من العمارة النجدية الطينية في حي الطريف بالدرعية، وجدة التاريخية، وواحة الأحساء، ومنطقة حمى الثقافية، وفن القط العسيري، وحياكة السدو، إلى الأزياء التقليدية في كل منطقة.',
    heritageSymbol: 'حي الطريف بالدرعية، حياكة السدو، القط العسيري، والأزياء التراثية السعودية',
    historicalContext:
      'سُجّل حي الطريف في الدرعية ضمن قائمة التراث العالمي لليونسكو عام 2010م، كما أُدرجت فنون سعودية في التراث الثقافي غير المادي لليونسكو كالعرضة النجدية (2015م)، ورقصة المزمار (2016م)، والقط العسيري (2017م)، وحياكة السدو (2020م).',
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
    accentHex: '#B9E87C',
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
      'تواصلت مسيرة البناء منذ تأسيس الدولة السعودية الأولى عام 1727م، مروراً بالدولة الثانية عام 1824م، ثم تأسيس الدولة السعودية الثالثة عام 1902م، وصدور الأمر الملكي بتوحيد المملكة وتسميتها في 19 سبتمبر 1932م وإعلان التوحيد في 23 سبتمبر 1932م.',
    reflection: 'طموحٌ يستند إلى ثلاثة قرون من التاريخ، ويمضي بثقة نحو آفاق الغد.',
    referenceIds: ['uqn-royal-order', 'saudipedia-history'],
    bgClass: 'bg-light-burgundy',
    textClass: 'text-light-on-burgundy',
    badgeBgClass: 'bg-light-burgundy-container',
    badgeTextClass: 'text-light-on-burgundy-container',
    accentHex: '#F48FB1',
    patternType: 'peaks',
    iconName: 'mountain',
  },
];

export const TIMELINE_ERAS: TimelineEra[] = [
  {
    id: 'first-state',
    tabLabel: 'الدولة السعودية الأولى (1727م)',
    shortTabTitle: 'الدولة السعودية الأولى',
    mobileTabLabel: '1727م',
    yearHijri: '1139هـ – 1233هـ',
    yearGregorian: '1727م – 1818م',
    location: 'الدرعية',
    leader: 'الإمام محمد بن سعود (المؤسس)',
    badgeClass: 'bg-light-turquoise text-light-on-turquoise',
    title: 'تأسيس الدولة السعودية الأولى في الدرعية',
    description:
      'في 30 جمادى الآخرة 1139هـ (22 فبراير 1727م) تولّى الإمام محمد بن سعود الحكم في الدرعية، فأرسى الوحدة والأمن والاستقرار في الجزيرة العربية بعد قرون من الفرقة. وفي مراحل لاحقة، ولا سيما منذ تولّي الإمام عبدالعزيز بن محمد بن سعود الحكم عام 1179هـ (1765م)، ارتبط حي الطريف وقصر سلوى بمقر الحكم والإدارة، واستمرت الدولة حتى عام 1233هـ (1818م).',
    detailNote:
      'اتخذت الدولة من الدرعية عاصمةً لها، وبُني حي الطريف وقصر سلوى في عهد الإمام عبدالعزيز بن محمد بن سعود (الذي تولى الحكم عام 1179هـ / 1765م)، وقد أُدرج حي الطريف في قائمة التراث العالمي لليونسكو عام 2010م بوصفه شاهداً على الطراز المعماري النجدي الأصيل.',
    imageUrl: assetUrl('assets/aistudio/shutterstock_1885642039_54f7d9ca.jpg'),
    imageAlt: 'عمارة الدرعية التاريخية في حي الطريف',
    imageCaption: 'حي الطريف في الدرعية — مقر الحكم في مراحل ازدهار الدولة السعودية الأولى',
    highlights: [
      'تأسيس الدولة في الدرعية في 30 جمادى الآخرة 1139هـ (22 فبراير 1727م) على يد الإمام محمد بن سعود',
      'إرساء الأمن والاستقرار وتوحيد أجزاء واسعة من الجزيرة العربية',
      'تولي الإمام عبدالعزيز بن محمد الحكم عام 1179هـ (1765م) وارتباط حي الطريف وقصر سلوى بعهده',
    ],
    milestones: [
      {
        id: 'm1-1',
        yearHijri: '1139هـ',
        yearGregorian: '1727م',
        title: 'تأسيس الدولة السعودية الأولى',
        subtitle: '30 جمادى الآخرة 1139هـ — 22 فبراير 1727م',
        description:
          'تولّى الإمام محمد بن سعود الحكم في الدرعية وأسس الدولة السعودية الأولى، وهو الحدث الذي يُحتفى به في يوم التأسيس، واستمر حكمه أربعين عاماً حتى وفاته عام 1179هـ (1765م).',
      },
      {
        id: 'm1-2',
        yearHijri: '1157هـ',
        yearGregorian: '1744م',
        title: 'اتفاق الدرعية التاريخي',
        subtitle: 'لقاء الإمام محمد بن سعود والشيخ محمد بن عبدالوهاب',
        description:
          'بعد سبعة عشر عاماً من تأسيس الدولة، استقبل الإمام محمد بن سعود الشيخ محمد بن عبدالوهاب في الدرعية، واتفقا في لقاءٍ تاريخي على مناصرة الدعوة الإصلاحية وترسيخ ركائز الدولة وأمنها.',
      },
      {
        id: 'm1-3',
        yearHijri: '1179هـ',
        yearGregorian: '1765م',
        title: 'تولي الإمام عبدالعزيز بن محمد وبناء حي الطريف وقصر سلوى',
        subtitle: '1179هـ – 1218هـ / 1765م – 1803م',
        description:
          'تولّى الإمام عبدالعزيز بن محمد بن سعود الحكم عام 1179هـ (1765م) بعد والده، وارتبط بعهده بناء حي الطريف وتأسيس قصر سلوى ليكونا مركزاً لإدارة شؤون الدولة، وتلاه الإمام سعود بن عبدالعزيز ثم الإمام عبدالله بن سعود حتى عام 1233هـ (1818م).',
      },
    ],
    referenceIds: [
      'uqn-royal-order',
      'saudipedia-founding-day',
      'saudipedia-first-state',
      'saudipedia-first-rulers',
      'saudipedia-salwa',
      'saudipedia-turaif',
      'unesco-turaif',
    ],
  },
  {
    id: 'second-state',
    tabLabel: 'الدولة السعودية الثانية (1824م)',
    shortTabTitle: 'الدولة السعودية الثانية',
    mobileTabLabel: '1824م',
    yearHijri: '1240هـ – 1309هـ',
    yearGregorian: '1824م – 1891م',
    location: 'الرياض',
    leader: 'الإمام تركي بن عبدالله (المؤسس)',
    badgeClass: 'bg-light-lavender text-light-on-lavender',
    title: 'قيام الدولة السعودية الثانية',
    description:
      'وفق ما نص عليه الأمر الملكي، لم يمضِ سوى سبع سنوات على نهاية الدولة السعودية الأولى حتى تمكّن الإمام تركي بن عبدالله بن محمد بن سعود عام 1240هـ (1824م) من تأسيس الدولة السعودية الثانية واستعادة الحكم، متخذاً من الرياض عاصمةً لها حتى عام 1309هـ (1891م).',
    detailNote:
      'شهدت الدولة الثانية استمرار النهج الإداري والعمراني الأصيل، وإعادة بناء قصر الحكم، وإنشاء جامع الإمام تركي بن عبدالله وسط الرياض.',
    imageUrl: assetUrl('assets/aistudio/3375201411_aa1817b8.JPG'),
    imageAlt: 'العمارة النجدية التراثية والمباني الطينية الأصيلة',
    imageCaption: 'العمارة النجدية الطينية — ملامح العمران في عهد الدولة السعودية الثانية',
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
        subtitle: 'استعادة الحكم واتخاذ الرياض عاصمة',
        description:
          'تمكّن الإمام تركي بن عبدالله بن محمد بن سعود من استعادة الحكم وتأسيس الدولة السعودية الثانية، واتخذ من مدينة الرياض عاصمةً لها.',
      },
      {
        id: 'm2-2',
        yearHijri: '1240هـ – 1249هـ',
        yearGregorian: '1824م – 1834م',
        title: 'قصر الحكم وجامع الإمام تركي بن عبدالله',
        subtitle: 'أبرز المعالم في عهد الإمام تركي بن عبدالله',
        description:
          'أعاد الإمام تركي بن عبدالله بناء قصر الحكم ليكون مقراً لإدارة الدولة، ووجّه بإنشاء الجامع الكبير (جامع الإمام تركي بن عبدالله) وسط الرياض.',
      },
      {
        id: 'm2-3',
        yearHijri: '1259هـ',
        yearGregorian: '1843م',
        title: 'عودة الإمام فيصل بن تركي وتوسعة الجامع',
        subtitle: 'الفترة الثانية لحكمه (1259هـ – 1282هـ)',
        description:
          'عاد الإمام فيصل بن تركي إلى الحكم في فترته الثانية عام 1259هـ (1843م) وثبّت نفوذ الدولة حتى وفاته عام 1282هـ (1865م)، وأعاد بناء الجامع الكبير ووسّعه مع ربطه بقصر الحكم.',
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
    id: 'third-state',
    tabLabel: 'الدولة السعودية الثالثة (1902م)',
    shortTabTitle: 'الدولة السعودية الثالثة',
    mobileTabLabel: '1902م',
    yearHijri: '1319هـ',
    yearGregorian: '1902م',
    location: 'الرياض',
    leader: 'الملك عبدالعزيز بن عبدالرحمن آل سعود',
    badgeClass: 'bg-light-terracotta text-light-on-terracotta',
    title: 'تأسيس الدولة السعودية الثالثة واسترداد الرياض',
    description:
      'بعد نحو عشرة أعوام من نهاية الدولة السعودية الثانية، أسّس الملك عبدالعزيز بن عبدالرحمن آل سعود الدولة السعودية الثالثة باسترداد الرياض عام 1319هـ (1902م)، ليبدأ مسيرة تاريخية امتدت ثلاثين عاماً نحو توحيد أرجاء البلاد.',
    detailNote:
      'شكّل استرداد الرياض نقطة التحول الكبرى التي توالت بعدها مراحل توحيد المناطق على مدى ثلاثين عاماً حتى صدور الأمر الملكي بتوحيد البلاد وتسميتها «المملكة العربية السعودية» في 19 سبتمبر 1932م وإعلان التوحيد في 23 سبتمبر 1932م.',
    imageUrl: assetUrl('assets/aistudio/a002aa95db00-73041_f4feb5fa.jpeg'),
    artworkKind: 'masmak-1902',
    imageAlt: 'قصر المصمك التاريخي في الرياض — رمز استرداد الرياض وتأسيس الدولة السعودية الثالثة عام 1902م',
    imageCaption: 'قصر المصمك في الرياض — شاهد على استرداد الرياض عام 1319هـ / 1902م',
    highlights: [
      'استرداد الرياض في شوال 1319هـ (يناير 1902م) وتأسيس الدولة السعودية الثالثة',
      'تثبيت الأمن والاستقرار في نجد والانطلاق نحو توحيد المناطق',
      'استمرار مسيرة التوحيد ثلاثين عاماً حتى إعلان المملكة العربية السعودية عام 1932م',
    ],
    milestones: [
      {
        id: 'm3-a',
        yearHijri: '1319هـ',
        yearGregorian: '1902م',
        title: 'استرداد الرياض وبداية الدولة الثالثة',
        subtitle: 'شوال 1319هـ — يناير 1902م',
        description:
          'بعد نحو عشرة أعوام من نهاية الدولة الثانية، دخل الملك عبدالعزيز بن عبدالرحمن آل سعود الرياض واستعادها عبر قصر المصمك، لتقوم الدولة السعودية الثالثة وتنطلق مسيرة الوحدة والبناء.',
      },
      {
        id: 'm3-b',
        yearHijri: '1319هـ – 1351هـ',
        yearGregorian: '1902م – 1932م',
        title: 'مراحل توحيد مناطق المملكة',
        subtitle: 'ثلاثون عاماً من توحيد البلاد',
        description:
          'تتابعت خطوات توحيد المناطق والأقاليم عبر ثلاثين عاماً، ترسّخت خلالها أركان الدولة ومؤسساتها الأمنية والإدارية قبل صدور أمر التوحيد عام 1932م.',
      },
    ],
    referenceIds: [
      'uqn-royal-order',
      'saudipedia-history',
      'saudipedia-qasr-masmak',
      'saudipedia-qasr-alhukm',
    ],
  },
  {
    id: 'kingdom',
    tabLabel: 'توحيد المملكة (1932م)',
    shortTabTitle: 'توحيد المملكة',
    mobileTabLabel: '1932م',
    yearHijri: '1351هـ — الحاضر',
    yearGregorian: '1932م — الحاضر',
    location: 'المملكة العربية السعودية',
    leader: 'الملك عبدالعزيز بن عبدالرحمن آل سعود',
    badgeClass: 'bg-light-burgundy text-light-on-burgundy',
    title: 'إعلان توحيد المملكة العربية السعودية',
    description:
      'تُوّجت مسيرة التأسيس والتوحيد بصدور الأمر الملكي في 17 جمادى الأولى 1351هـ (19 سبتمبر 1932م) بتسمية البلاد «المملكة العربية السعودية»، وإعلان توحيدها رسمياً في 21 جمادى الأولى 1351هـ (23 سبتمبر 1932م)، لتنطلق مسيرة النهضة والتنمية المستمرة حتى يومنا الحاضر.',
    detailNote:
      'في 24 جمادى الآخرة 1443هـ (27 يناير 2022م)، صدر الأمر الملكي رقم (أ/371) باعتماد يوم 22 فبراير من كل عام يوماً للتأسيس احتفاءً بالعمق التاريخي الممتد منذ عام 1727م.',
    imageUrl: assetUrl('assets/aistudio/riyadh_f64ad4fc.jpg'),
    imageAlt: 'أفق مدينة الرياض الحديثة ونهضة المملكة العربية السعودية',
    imageCaption: 'أفق الرياض الحديثة — استمرار مسيرة النهضة من التأسيس إلى الحاضر',
    highlights: [
      'صدور الأمر الملكي بالتوحيد في 19 سبتمبر 1932م وإعلانه رسمياً في 23 سبتمبر 1932م',
      'انطلاق النهضة العمرانية والتنموية الشاملة في مختلف المناطق',
      'اعتماد 22 فبراير يوماً للتأسيس بأمر ملكي صدر في 27 يناير 2022م',
    ],
    milestones: [
      {
        id: 'm4-1',
        yearHijri: '1351هـ',
        yearGregorian: '1932م',
        title: 'توحيد المملكة العربية السعودية',
        subtitle: '19 سبتمبر (الأمر الملكي) و23 سبتمبر (إعلان التوحيد)',
        description:
          'صدر الأمر الملكي في 17 جمادى الأولى 1351هـ (19 سبتمبر 1932م) بتوحيد البلاد وتسميتها «المملكة العربية السعودية»، وأُعلن التوحيد رسمياً في 21 جمادى الأولى 1351هـ (23 سبتمبر 1932م) الذي يُحتفى به بوصفه اليوم الوطني.',
      },
      {
        id: 'm4-2',
        yearHijri: '1443هـ',
        yearGregorian: '2022م',
        title: 'الأمر الملكي باعتماد يوم التأسيس',
        subtitle: '24 جمادى الآخرة 1443هـ — 27 يناير 2022م',
        description:
          'صدر الأمر الملكي رقم (أ/371) بأن يكون يوم 22 فبراير من كل عام يوماً لذكرى تأسيس الدولة السعودية الأولى عام 1727م باسم «يوم التأسيس»، وهو مناسبة مستقلة عن اليوم الوطني.',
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
      'تأسست الدولة السعودية الأولى في 30 جمادى الآخرة 1139هـ الموافق 22 فبراير 1727م في الدرعية على يد الإمام محمد بن سعود، واستمر حكمه حتى عام 1179هـ (1765م)، فيما امتدت الدولة حتى عام 1233هـ (1818م).',
    referenceIds: ['uqn-royal-order', 'saudipedia-founding-day', 'saudipedia-first-rulers'],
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
      'يتألف رمز شعار يوم التأسيس السعودي من رجلٍ في المركز يرتدي الشماغ والعقال ويحمل الراية (العلم السعودي)، وتحيط به أربعة رموز تراثية هي: النخلة، والخيل العربي، والصقر، والسوق، إلى جانب خط مستلهم من المخطوطات التاريخية. أما زخرفة «شجرة الحياة» المعروضة في الموقع فهي عنصر فني جمالي وليست من مكونات الشعار الرسمي.',
    referenceIds: ['saudipedia-logo'],
  },
  {
    id: 3,
    category: 'العمارة النجدية',
    question: 'ما الحي التاريخي في الدرعية الذي مثّل مركز الحكم في مراحل ازدهار الدولة السعودية الأولى وأُدرج في اليونسكو عام 2010م؟',
    options: ['حي البجيري', 'حي الطريف', 'حي المربع', 'حي سمحان'],
    correctIndex: 1,
    explanation:
      'أُدرج حي الطريف في الدرعية ضمن قائمة التراث العالمي لليونسكو عام 2010م، ويرتبط بناؤه وتأسيس قصر سلوى فيه بعهد الإمام عبدالعزيز بن محمد بن سعود الذي تولى الحكم عام 1179هـ (1765م).',
    referenceIds: ['saudipedia-turaif', 'saudipedia-salwa', 'unesco-turaif'],
  },
  {
    id: 4,
    category: 'الأزياء التقليدية',
    question: 'ما اسم الثوب الرجالي السعودي التقليدي الذي يتميز بأردانه (أكمامه) الطويلة الواسعة، ويُلبس في المناسبات والاحتفالات مثل العرضة السعودية؟',
    options: ['المرودن', 'السديري', 'الدقلة', 'المشلح (البشت)'],
    correctIndex: 0,
    explanation:
      '«المرودن» ثوبٌ رجالي تقليدي يتميز بأردانه الطويلة الواسعة ويُلبس في المناسبات والاحتفالات مثل العرضة السعودية.',
    referenceIds: ['saudipedia-riyadh-attire', 'saudipedia-ardah'],
  },
  {
    id: 5,
    category: 'التراث والحرف اليدوية',
    question: 'ما النسيج التراثي السعودي المصنوع من صوف الأغنام ووبر الإبل وشعر الماعز، وأُدرج في قائمة اليونسكو للتراث الثقافي غير المادي عام 2020م؟',
    options: ['القط العسيري', 'السدو', 'الروشن', 'الجص النجدي'],
    correctIndex: 1,
    explanation:
      'تُعد حياكة «السدو» من أعرق الحرف التقليدية في المملكة، وتعتمد على صوف الأغنام ووبر الإبل وشعر الماعز لإنتاج منسوجات هندسية متقنة أُدرجت في اليونسكو عام 2020م.',
    referenceIds: ['saudipedia-sadu', 'saudipedia-unesco-ich'],
  },
  {
    id: 6,
    category: 'يوم التأسيس والمناسبات الوطنية',
    question: 'في أي تاريخ ميلادي يحتفي السعوديون سنوياً بذكرى يوم التأسيس السعودي بموجب الأمر الملكي رقم (أ/371)؟',
    options: ['23 سبتمبر', '27 يناير', '22 فبراير', '19 سبتمبر'],
    correctIndex: 2,
    explanation:
      'صدر الأمر الملكي رقم (أ/371) في 27 يناير 2022م بأن يكون يوم 22 فبراير من كل عام يوماً لذكرى تأسيس الدولة السعودية الأولى عام 1727م باسم «يوم التأسيس»، وهو مناسبة مستقلة عن اليوم الوطني في 23 سبتمبر.',
    referenceIds: ['uqn-royal-order', 'saudipedia-founding-day', 'saudipedia-history'],
  },
];

export const CHALLENGE_TRACKS: Record<ChallengeTrackId, ChallengeTrack> = {
  diriyah: {
    id: 'diriyah',
    title: 'تحدي رموز الدرعية والتأسيس',
    subtitle: '5 أسئلة مركّزة حول قيام الدولة السعودية الأولى والثانية والثالثة وشعار يوم بدينا.',
    badgeTitle: 'فارس الدرعية والتأسيس',
    bgClass: 'bg-light-turquoise',
    textClass: 'text-light-on-turquoise',
    questions: [
      QUIZ_QUESTIONS[0],
      QUIZ_QUESTIONS[1],
      QUIZ_QUESTIONS[2],
      {
        id: 104,
        category: 'الدولة السعودية الثانية',
        question: 'من الذي أسّس الدولة السعودية الثانية عام 1240هـ (1824م) واتخذ الرياض عاصمة لها؟',
        options: [
          'الإمام تركي بن عبدالله',
          'الإمام سعود بن عبدالعزيز',
          'الإمام عبدالله بن سعود',
          'الإمام عبدالعزيز بن محمد',
        ],
        correctIndex: 0,
        explanation:
          'أسس الإمام تركي بن عبدالله بن محمد بن سعود الدولة السعودية الثانية عام 1240هـ (1824م) بعد سبع سنوات من نهاية الدولة الأولى، واتخذ الرياض عاصمة لها.',
        referenceIds: ['uqn-royal-order', 'saudipedia-second-state'],
      },
      QUIZ_QUESTIONS[5],
    ],
  },
  'attire-crafts': {
    id: 'attire-crafts',
    title: 'تحدي الأزياء والحرف السعودية',
    subtitle: 'اختبر معرفتك بالمرودن، السدو، البشت الحساوي، وفن القط العسيري.',
    badgeTitle: 'حافظ التراث والحرف',
    bgClass: 'bg-light-lavender',
    textClass: 'text-light-on-lavender',
    questions: [
      QUIZ_QUESTIONS[3],
      QUIZ_QUESTIONS[4],
      {
        id: 203,
        category: 'فنون التراث غير المادي',
        question: 'ما الفن الزخرفي الجداري التقليدي في منطقة عسير الذي تُبدعه النساء وأُدرج في اليونسكو عام 2017م؟',
        options: ['الرواشين', 'القط العسيري', 'المرودن', 'الدحة'],
        correctIndex: 1,
        explanation:
          'فن «القط العسيري» هو فن تزيين جدران المنازل الداخلي بأشكال هندسية وألوان زاهية في منطقة عسير، وقد أُدرج في قائمة اليونسكو للتراث الثقافي غير المادي عام 2017م.',
        referenceIds: ['saudipedia-qatt', 'saudipedia-unesco-ich'],
      },
      {
        id: 204,
        category: 'الأزياء في المناطق',
        question: 'أيٌّ من الأزياء التالية موثّق ضمن الأزياء الشعبية التقليدية النسائية في منطقة الجوف؟',
        options: [
          'المحوثل والشرش',
          'ثوب المسرح في المنطقة الشرقية',
          'ثوب المذيل العسيري',
          'الدرابزون في حواضر مكة المكرمة',
        ],
        correctIndex: 0,
        explanation:
          'توثق الموسوعة السعودية «سعوديبيديا» أزياء منطقة الجوف التقليدية ومنها المحوثل والشرش للنساء، بينما يرتبط ثوب المسرح بالمنطقة الشرقية والمذيل بمنطقة عسير والدرابزون بحواضر مكة المكرمة.',
        referenceIds: [
          'saudipedia-aljouf-attire',
          'saudipedia-east-attire',
          'saudipedia-asir-attire',
          'saudipedia-makkah-attire',
        ],
      },
      {
        id: 205,
        category: 'الأصالة والضيافة',
        question: 'في أي عام أُقرت التسمية الرسمية للقهوة السعودية احتفاءً بمكانتها الثقافية في المملكة؟',
        options: ['2010م', '2015م', '2022م', '2018م'],
        correctIndex: 2,
        explanation:
          'أُقرت تسميتها الرسمية بـ«القهوة السعودية» عام 2022م خلال مبادرة عام القهوة السعودية، بعد إدراج القهوة العربية في اليونسكو عام 2015م.',
        referenceIds: ['saudipedia-coffee', 'saudipedia-unesco-ich'],
      },
    ],
  },
  regions: {
    id: 'regions',
    title: 'تحدي مناطق المملكة',
    subtitle: 'من يعرف المعالم والمأكولات والفنون الشعبية المميزة في كل منطقة سعودية؟',
    badgeTitle: 'خبير تراث المناطق',
    bgClass: 'bg-light-lime',
    textClass: 'text-light-on-lime',
    questions: [
      {
        id: 301,
        category: 'المنطقة الغربية',
        question: 'بماذا تتميز واجهات البيوت التراثية في جدة التاريخية المدرجة في قائمة التراث العالمي لليونسكو عام 2014م؟',
        options: [
          'الأبراج الطينية النجدية والشرفات المسننة',
          'الحجر المنقبي والرواشين الخشبية المنحوتة',
          'الحصون الحجرية الجبلية ذات الرقاع',
          'بيوت الشعر الصوفية فقط',
        ],
        correctIndex: 1,
        explanation:
          'تتميز جدة التاريخية (جدة البلد) بعمارتها الساحلية المبنية بالحجر المنقبي والرواشين الخشبية المنحوتة التي تتيح التهوية والخصوصية.',
        referenceIds: ['saudipedia-jeddah', 'whc-jeddah'],
      },
      {
        id: 302,
        category: 'المنطقة الشرقية',
        question: 'ما المعلم الزراعي والتاريخي في المنطقة الشرقية الذي أُدرج في قائمة التراث العالمي لليونسكو عام 2018م؟',
        options: ['حي الطريف', 'واحة الأحساء', 'منطقة حمى الثقافية', 'جدة البلد'],
        correctIndex: 1,
        explanation:
          'أُدرجت واحة الأحساء في المنطقة الشرقية في قائمة التراث العالمي لليونسكو عام 2018م بوصفها أكبر واحة نخيل في العالم، وتشتهر بالأرز الحساوي وعيون المياه.',
        referenceIds: ['saudipedia-ahsa', 'whc-ahsa'],
      },
      {
        id: 303,
        category: 'الفنون الوطنية',
        question: 'ما أول عنصر ثقافي منفرد تسجله المملكة العربية السعودية في قائمة اليونسكو للتراث الثقافي غير المادي عام 2015م؟',
        options: ['العرضة السعودية', 'القط العسيري', 'حياكة السدو', 'حي الطريف'],
        correctIndex: 0,
        explanation:
          'سُجّلت العرضة النجدية (العرضة السعودية) عام 2015م بوصفها أول عنصر ثقافي منفرد تسجله المملكة في قائمة التراث الثقافي غير المادي لليونسكو.',
        referenceIds: ['saudipedia-ardah', 'ich-ardah', 'saudipedia-unesco-ich'],
      },
      {
        id: 304,
        category: 'المنطقة الوسطى',
        question: 'أيّ قصر تاريخي تأسس في حي الطريف بالدرعية عام 1179هـ (1765م) في عهد الإمام عبدالعزيز بن محمد؟',
        options: ['قصر سلوى', 'قصر إبراهيم', 'بيت نصيف', 'قصر المربع'],
        correctIndex: 0,
        explanation:
          'تأسس قصر سلوى في حي الطريف بالدرعية عام 1179هـ (1765م) في عهد الإمام عبدالعزيز بن محمد بن سعود، ليكون مقراً رئيساً للحكم ومجالس الاستقبال.',
        referenceIds: ['saudipedia-salwa', 'saudipedia-turaif'],
      },
      {
        id: 305,
        category: 'المنطقة الجنوبية',
        question: 'في أي منطقة تقع «منطقة حمى الثقافية» المدرجة في التراث العالمي لليونسكو عام 2021م بنقوشها الصخرية العريقة؟',
        options: ['نجران جنوب غرب المملكة', 'تبوك في الشمال', 'الجبيل في الشرق', 'بريدة في القصيم'],
        correctIndex: 0,
        explanation:
          'تقع منطقة حمى الثقافية في منطقة نجران جنوب غربي المملكة على أحد أهم طرق القوافل القديمة، وتضم آلاف النقوش والرسوم الصخرية العريقة.',
        referenceIds: ['saudipedia-hima'],
      },
    ],
  },
};
