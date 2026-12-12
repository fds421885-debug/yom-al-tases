import { assetUrl } from '../router';

export type RegionId = 'central' | 'west' | 'east' | 'south' | 'north';

export interface RegionHeritage {
  id: RegionId;
  shortName: string;
  name: string;
  tagline: string;
  description: string;
  badgeClass: string;
  bgClass: string;
  textClass: string;
  patternType: 'diamonds' | 'chevrons' | 'sunburst' | 'arches' | 'palms' | 'peaks';
  accentHex: string;
  pinHex: string;
  pinCoords: { cx: number; cy: number; r: number };
  imageUrl?: string;
  artworkKind?: 'hejaz-rawashin' | 'ahsa-oasis' | 'asir-alqatt' | 'north-sadu';
  imageAlt: string;
  attire: string;
  food: string;
  craft: string;
  architecture: string;
  folkArts: string;
  referenceIds: string[];
}

export const REGIONS_DATA: Record<RegionId, RegionHeritage> = {
  central: {
    id: 'central',
    shortName: 'الوسطى',
    name: 'المنطقة الوسطى (نجد)',
    tagline: 'قلب الجزيرة العربية ومهد التأسيس',
    description:
      'مهد التأسيس وعاصمة الدولة السعودية عبر قرون، تتميز بعمارتها الطينية في حي الطريف بالدرعية وقصر الحكم والمصمك بالرياض وفنون العرضة السعودية.',
    badgeClass: 'bg-light-secondary-container text-light-on-secondary-container',
    bgClass: 'bg-light-mustard',
    textClass: 'text-light-on-mustard',
    patternType: 'sunburst',
    accentHex: '#EBCE7B',
    pinHex: '#EBCE7B',
    pinCoords: { cx: 205, cy: 160, r: 22 },
    imageUrl: assetUrl('assets/aistudio/shutterstock_1885642039_54f7d9ca.jpg'),
    imageAlt: 'العمارة الطينية التاريخية في حي الطريف بالدرعية — المنطقة الوسطى',
    attire:
      'المرودن بأردانه الواسعة، الدقلة، المشلح (البشت)، وثوب المقطع والدراعة النسائية (الموثقة في منطقة الرياض).',
    food: 'الجريش (الطبق الوطني)، المقشوش (الحلوى الوطنية)، المرقوق، القرصان، المطازيز، والحنيني.',
    craft: 'حياكة السدو، صناعة الخوصيات من سعف النخيل، ونقش الأبواب الخشبية النجدية.',
    architecture:
      'العمارة الطينية النجدية وشرفاتها المسننة كما في قصور حي الطريف بالدرعية وقصر الحكم والمصمك بالرياض.',
    folkArts:
      'العرضة السعودية (العرضة النجدية المدرجة في اليونسكو عام 2015م)، وفن السامري في العارض والقصيم.',
    referenceIds: [
      'saudipedia-turaif',
      'saudipedia-qasr-masmak',
      'saudipedia-riyadh-attire',
      'saudipedia-riyadh-food',
      'saudipedia-ardah',
      'ich-ardah',
      'saudipedia-samri',
    ],
  },
  west: {
    id: 'west',
    shortName: 'الغربية',
    name: 'المنطقة الغربية (الحجاز)',
    tagline: 'بوابة الحرمين والساحل التاريخي',
    description:
      'تراث ساحلي وعمراني عريق يتجلى في جدة التاريخية (البلد) المدرجة في قائمة التراث العالمي لليونسكو عام 2014م بمبانيها من الحجر المنقبي والرواشين، مع تنوّع في الأزياء بين الحواضر والقرى.',
    badgeClass: 'bg-light-terracotta text-light-on-terracotta',
    bgClass: 'bg-light-terracotta',
    textClass: 'text-light-on-terracotta',
    patternType: 'arches',
    accentHex: '#F6A593',
    pinHex: '#AD3E2A',
    pinCoords: { cx: 110, cy: 175, r: 19 },
    imageUrl: assetUrl('assets/aistudio/9bd8eb815d4ce4cae208_610a7ed0.jpg'),
    artworkKind: 'hejaz-rawashin',
    imageAlt: 'واجهات جدة التاريخية (البلد) المبنية من الحجر المنقبي والرواشين الخشبية المنحوتة',
    attire:
      'في حواضر مكة وجدة: الصديري (الميتان) والعمامة للرجال، والدرابزون والمحرمة (الشمبر) والبرقع للنساء؛ وفي القرى الصحراوية والجبلية: المرودن وثوب الحربي والغدفة.',
    food: 'السليق (الطبق المناطقي المعتمد لمنطقة مكة المكرمة بنوعيه المكاوي والعربي)، المطبق، الدبيازة، والمعصوب.',
    craft: 'نجارة الرواشين والمشربيات الخشبية المنحوتة، وتطريز الأثواب بالخيوط والفضة والقصب.',
    architecture:
      'بيوت الحجر المنقبي ذات الرواشين الخشبية في جدة التاريخية (البلد) وحاراتها الأربع التاريخية.',
    folkArts:
      'رقصة المزمار الفلكلورية (المدرجة في اليونسكو عام 2016م)، وفنون الساحل والحواضر التراثية.',
    referenceIds: [
      'saudipedia-jeddah',
      'whc-jeddah',
      'saudipedia-makkah-attire',
      'saudipedia-makkah-food',
      'saudipedia-unesco-ich',
    ],
  },
  east: {
    id: 'east',
    shortName: 'الشرقية',
    name: 'المنطقة الشرقية',
    tagline: 'واحة الأحساء وساحل الخليج',
    description:
      'تاريخ زراعي وبحري وتجاري عريق يجمع بين واحة الأحساء — أكبر واحة نخيل في العالم والمدرجة في اليونسكو 2018م — وتراث الموانئ والغوص على اللؤلؤ.',
    badgeClass: 'bg-light-turquoise text-light-on-turquoise',
    bgClass: 'bg-light-turquoise',
    textClass: 'text-light-on-turquoise',
    patternType: 'diamonds',
    accentHex: '#7CE8E1',
    pinHex: '#007D7C',
    pinCoords: { cx: 295, cy: 155, r: 19 },
    imageUrl: assetUrl('assets/aistudio/bdd7a09826ee-61609_dc07b42a.jpg'),
    artworkKind: 'ahsa-oasis',
    imageAlt: 'واحة الأحساء وبساتين النخيل التاريخية في المنطقة الشرقية',
    attire:
      'البشت (المشلح)، الدشداشة، الدقلة، والإزار للرجال؛ والدرّاعة، الثوب الهاشمي، وثوب المسرح والمنثور والثريا للنساء.',
    food: 'المحمّر (البرنيوش)، الأرز الحساوي، المفلق الحساوي، المكبوس، الهريس، والحنيني والمفروكة.',
    craft: 'حياكة البشوت وتطريزها بالخيوط الذهبية والفضية، وحرف النخيل والخوصيات.',
    architecture: 'العمارة التقليدية في واحة الأحساء ومدن الساحل الخليجي والأسواق والقصور التراثية.',
    folkArts: 'فن الفجري البحري بألحانه الجماعية المرتبط بمجتمع الغوص والبحر في المنطقة الشرقية.',
    referenceIds: [
      'saudipedia-ahsa',
      'whc-ahsa',
      'saudipedia-east-attire',
      'saudipedia-east-food',
      'saudipedia-fjiri',
    ],
  },
  south: {
    id: 'south',
    shortName: 'الجنوبية',
    name: 'المنطقة الجنوبية (عسير)',
    tagline: 'قمم السراة وفن القط العسيري',
    description:
      'تشتهر بالحصون الحجرية المعمارية فوق مرتفعات السراة، وبفن «القط العسيري» الجداري الذي تبدعه نساء عسير والمدرج في اليونسكو عام 2017م، وبأكلاتها التراثية المتنوعة.',
    badgeClass: 'bg-light-lime text-light-on-lime',
    bgClass: 'bg-light-lime',
    textClass: 'text-light-on-lime',
    patternType: 'palms',
    accentHex: '#B9E87C',
    pinHex: '#387016',
    pinCoords: { cx: 155, cy: 260, r: 19 },
    imageUrl: assetUrl(
      'assets/aistudio/Rijal-Almaa-Heritage-Village-____-____-____-________-scaled_14cb8d2f.jpg'
    ),
    artworkKind: 'asir-alqatt',
    imageAlt: 'قرية رجال ألمع التراثية بحصونها الحجرية ونوافذها المزينة في منطقة عسير',
    attire:
      'ثوب المذيل والعباءة أو الشملة والإزار (المثلوث والمصنف) والصديرية (الكرتة) للرجال؛ والثوب العسيري المطرّز والمزند للنساء.',
    food: 'الحنيذ، العصيدة، العريكة، المشغوثة، الرضيفة، وخبز التنور (الميفا) مع السمن والعسل البلدي.',
    craft: 'فن القط العسيري للزخرفة الجدارية الهندسية، والتطريز اليدوي بالخيوط الذهبية والحرير.',
    architecture: 'الحصون والقرى الحجرية متعددة الطوابق فوق مرتفعات السراة كما في قرية رجال ألمع.',
    folkArts:
      'فن الخطوة العسيرية (الخطوة الجنوبية) المؤدى بالأهازيج الشعبية والإيقاع المنتظم بالأقدام والطبول.',
    referenceIds: [
      'saudipedia-qatt',
      'saudipedia-unesco-ich',
      'saudipedia-asir-attire',
      'saudipedia-asir-food',
      'saudipedia-khatwa',
    ],
  },
  north: {
    id: 'north',
    shortName: 'الشمالية',
    name: 'المناطق الشمالية (الجوف وحائل والحدود الشمالية وتبوك)',
    tagline: 'أصالة السدو والقلاع التاريخية',
    description:
      'تجمع بين حياكة السدو وبيوت الشعر والقلاع الأثرية كقلعة زعبل في سكاكا، مع تنوّع في الأزياء والأطباق المناطقية بين الجوف وحائل والحدود الشمالية وتبوك.',
    badgeClass: 'bg-light-lavender text-light-on-lavender',
    bgClass: 'bg-light-lavender',
    textClass: 'text-light-on-lavender',
    patternType: 'chevrons',
    accentHex: '#DCD5FA',
    pinHex: '#5B4CA0',
    pinCoords: { cx: 155, cy: 80, r: 18 },
    imageUrl: assetUrl('assets/aistudio/Zabalcastle1_5ced7721.jpg'),
    artworkKind: 'north-sadu',
    imageAlt: 'قلعة زعبل التاريخية في سكاكا بمنطقة الجوف شمال المملكة العربية السعودية',
    attire:
      'تتنوع بين المناطق: المحوثل والشرش للنساء في منطقة الجوف، والمرودن والفروة والدقلة في حائل، والبشت والكوت في الحدود الشمالية، والعمامة والصديرية في ساحل تبوك.',
    food: 'البكيلة (الطبق المناطقي للجوف)، المليحية (الطبق المناطقي للحدود الشمالية)، كبيبة حائل والتمن (حائل)، إلى جانب المرقوق والفتيتة.',
    craft: 'نسيج السدو التقليدي من صوف الأغنام ووبر الإبل وشعر الماعز (اليونسكو 2020م)، وصناعة بيوت الشعر.',
    architecture:
      'القلاع والقصور الحجرية والطينية التاريخية مثل قلعة زعبل في سكاكا وقلعة مارد وقصر كاف في منطقة الجوف.',
    folkArts: 'رقصة الدحة في شمال المملكة، وألوان من السامري الحائلي في منطقة حائل.',
    referenceIds: [
      'saudipedia-aljouf-region',
      'saudipedia-aljouf-attire',
      'saudipedia-hail-attire',
      'saudipedia-nb-attire',
      'saudipedia-tabuk-attire',
      'saudipedia-aljouf-food',
      'saudipedia-hail-food',
      'saudipedia-nb-food',
      'saudipedia-sadu',
      'saudipedia-dahha',
    ],
  },
};

export const REGION_ORDER: RegionId[] = ['central', 'west', 'east', 'south', 'north'];
