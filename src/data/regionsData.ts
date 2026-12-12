import { assetUrl } from '../router';

export type RegionId = 'central' | 'west' | 'east' | 'south' | 'north';

export interface RegionHeritage {
  id: RegionId;
  shortName: string;
  name: string;
  tagline: string;
  description: string;
  badgeClass: string;
  pinHex: string;
  pinCoords: { cx: number; cy: number; r: number };
  imageUrl?: string;
  artworkKind?: 'hejaz-rawashin' | 'ahsa-oasis' | 'asir-alqatt' | 'north-sadu';
  imageAlt: string;
  attire: string;
  food: string;
  craft: string;
  architecture: string;
  referenceIds: string[];
}

export const REGIONS_DATA: Record<RegionId, RegionHeritage> = {
  central: {
    id: 'central',
    shortName: 'الوسطى',
    name: 'المنطقة الوسطى (نجد)',
    tagline: 'قلب الجزيرة العربية ومهد التأسيس',
    description:
      'مهد التأسيس وعاصمة الدولة السعودية عبر قرون، تتميز بعمارتها الطينية في حي الطريف بالدرعية وقصر الحكم بالرياض وفنون العرضة السعودية.',
    badgeClass: 'bg-light-secondary-container text-light-on-secondary-container',
    pinHex: '#C8A45D',
    pinCoords: { cx: 205, cy: 160, r: 22 },
    imageUrl: assetUrl('assets/aistudio/shutterstock_1885642039_54f7d9ca.jpg'),
    imageAlt: 'العمارة الطينية التاريخية في حي الطريف بالدرعية — المنطقة الوسطى',
    attire: 'المرودن بأردانه الواسعة، الدقلة، المشلح (البشت)، وثوب المقطع النسائي.',
    food: 'الجريش، المرقوق، القرصان، والحنيني بالتمر والسمن البري.',
    craft: 'نقش الأبواب الخشبية النجدية، حياكة السدو، وصناعة الخوصيات.',
    architecture: 'العمارة الطينية ذات الفرجات المثلثية، وفن العرضة السعودية والسامري.',
    referenceIds: [
      'saudipedia-turaif',
      'unesco-turaif',
      'saudipedia-riyadh-attire',
      'saudipedia-ardah',
    ],
  },
  west: {
    id: 'west',
    shortName: 'الغربية',
    name: 'المنطقة الغربية (الحجاز)',
    tagline: 'بوابة الحرمين والساحل التاريخي',
    description:
      'تراث ساحلي وعمراني عريق يتجلى في جدة التاريخية (البلد) المدرجة في قائمة التراث العالمي لليونسكو عام 2014م بمبانيها من الحجر المنقبي والرواشين.',
    badgeClass: 'bg-light-terracotta text-light-on-terracotta',
    pinHex: '#A23E26',
    pinCoords: { cx: 110, cy: 175, r: 19 },
    imageUrl: assetUrl('assets/aistudio/9bd8eb815d4ce4cae208_610a7ed0.jpg'),
    artworkKind: 'hejaz-rawashin',
    imageAlt: 'واجهات جدة التاريخية (البلد) المبنية من الحجر المنقبي والرواشين الخشبية المنحوتة',
    attire: 'العمامة الحجازية، الصديرية، ثوب المسدح والمدورة النسائية.',
    food: 'السليق الطائفي، المطبّق، والفتّوت والمشبّك الحجازي.',
    craft: 'نجارة الرواشين والمشربيات الخشبية، وصناعة المسابح والفضيات.',
    architecture: 'بيوت الحجر المنقبي والرواشين في جدة البلد، وفن المجس والمزمار.',
    referenceIds: ['whc-jeddah', 'saudipedia-jeddah'],
  },
  east: {
    id: 'east',
    shortName: 'الشرقية',
    name: 'المنطقة الشرقية',
    tagline: 'واحة الأحساء وساحل الخليج',
    description:
      'تاريخ زراعي وبحري وتجاري عريق يجمع بين واحة الأحساء — أكبر واحة نخيل في العالم والمدرجة في اليونسكو 2018م — وتراث الموانئ والغوص على اللؤلؤ.',
    badgeClass: 'bg-light-turquoise text-light-on-turquoise',
    pinHex: '#00696C',
    pinCoords: { cx: 295, cy: 155, r: 19 },
    imageUrl: assetUrl('assets/aistudio/bdd7a09826ee-61609_dc07b42a.jpg'),
    artworkKind: 'ahsa-oasis',
    imageAlt: 'واحة الأحساء وبساتين النخيل التاريخية في المنطقة الشرقية',
    attire: 'البشت الحساوي المطرّز بالزري، الغترة، وثوب النشل النسائي المذهب.',
    food: 'المجبوس، الهريس، والأرز الحساوي الأحمر مع التمور.',
    craft: 'خياطة البشت الحساوي اليدوية، وصناعة الفخار والخوصيات.',
    architecture: 'الأقواس الجصية المزخرفة في قصور الأحساء، وفن الفجري البحري.',
    referenceIds: ['whc-ahsa', 'saudipedia-ahsa'],
  },
  south: {
    id: 'south',
    shortName: 'الجنوبية',
    name: 'المنطقة الجنوبية (عسير)',
    tagline: 'قمم السراة وفن القط العسيري',
    description:
      'تشتهر بالحصون الحجرية المعمارية فوق مرتفعات السراة وبفن «القط العسيري» الجداري الذي تبدعه نساء عسير والمدرج في اليونسكو عام 2017م.',
    badgeClass: 'bg-light-lime text-light-on-lime',
    pinHex: '#366B00',
    pinCoords: { cx: 155, cy: 260, r: 19 },
    imageUrl: assetUrl('assets/aistudio/Rijal-Almaa-Heritage-Village-____-____-____-________-scaled_14cb8d2f.jpg'),
    artworkKind: 'asir-alqatt',
    imageAlt: 'قرية رجال ألمع التراثية بحصونها الحجرية ونوافذها المزينة في منطقة عسير',
    attire: 'الثوب العسيري المطرّز، العصابة النباتية، والحزام التراثي (الجنبية).',
    food: 'العريكة، الحنيذ، المشغوثة، والعسل الجبلي الأصيل.',
    craft: 'فن القط العسيري الجداري، وصناعة الفخار والخلايا الخشبية للعسل.',
    architecture: 'الحصون الحجرية ذات الرقاع (الألواح الحجرية)، وفن الخطوة الجنوبية.',
    referenceIds: ['saudipedia-qatt', 'saudipedia-unesco-ich'],
  },
  north: {
    id: 'north',
    shortName: 'الشمالية',
    name: 'المنطقة الشمالية (الجوف وتبوك وحائل والحدود)',
    tagline: 'أصالة السدو وكرم المجالس المفتوحة',
    description:
      'موطن حياكة السدو الأصيل وبيوت الشعر والمجالس المفتوحة، ومرتبطة بأزياء موثقة في منطقة الجوف كالمحوثل والشرش وفنون الدحة والسامري.',
    badgeClass: 'bg-light-lavender text-light-on-lavender',
    pinHex: '#6450A5',
    pinCoords: { cx: 155, cy: 80, r: 18 },
    imageUrl: assetUrl('assets/aistudio/Zabalcastle1_5ced7721.jpg'),
    artworkKind: 'north-sadu',
    imageAlt: 'قلعة زعبل التاريخية في سكاكا بمنطقة الجوف شمال المملكة العربية السعودية',
    attire: 'الفروة الشتوية، الدقلة، والمحوثل والشرش الموثقان في منطقة الجوف.',
    food: 'المليحية، الجريش الشمالي، والفتّة بالسمن البري.',
    craft: 'نسيج السدو من الصوف والوبر، وصناعة بيوت الشعر والمفارش.',
    architecture: 'القلاع والقصور الحجرية الأثرية، وفن الدحة الشمالية.',
    referenceIds: ['saudipedia-aljouf-attire', 'saudipedia-sadu', 'saudipedia-unesco-ich'],
  },
};

export const REGION_ORDER: RegionId[] = ['central', 'west', 'east', 'south', 'north'];
