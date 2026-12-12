export type PastLifeSpotId =
  | 'souq'
  | 'majlis'
  | 'house'
  | 'crafts'
  | 'tools'
  | 'hospitality';

export interface PastLifeSpot {
  id: PastLifeSpotId;
  shortLabel: string;
  tag: string;
  title: string;
  description: string;
  didYouKnow: string;
  badgeClass: string;
  desktopPos: { top: string; right: string };
  mobileSceneVisible: boolean;
  toneHz: number;
  referenceIds: string[];
}

export const PAST_LIFE_SPOTS: Record<PastLifeSpotId, PastLifeSpot> = {
  souq: {
    id: 'souq',
    shortLabel: 'السوق القديم',
    tag: 'التجارة والحياة اليومية',
    title: 'السوق القديم',
    description:
      'مركز التبادل التجاري في البلدة القديمة، حيث تُعرض التمور والمحاصيل والمنسوجات والأواني التقليدية ومنتجات الحرفيين.',
    didYouKnow:
      'يمثل «السوق» أحد الرموز الأربعة المحيطة بحامل الراية في شعار يوم التأسيس السعودي دلالةً على الحيوية الاقتصادية والحركة التجارية منذ الدرعية.',
    badgeClass: 'bg-light-turquoise text-light-on-turquoise',
    desktopPos: { top: '58%', right: '18%' },
    mobileSceneVisible: true,
    toneHz: 392,
    referenceIds: ['saudipedia-logo'],
  },
  majlis: {
    id: 'majlis',
    shortLabel: 'المجلس',
    tag: 'الضيافة والاجتماع',
    title: 'المجلس السعودي',
    description:
      'مساحة الاستقبال والاجتماع في البيت التقليدي، يُفرش بمنسوجات السدو ووسائده وتُقدّم فيه القهوة السعودية في الدلة والفنجال.',
    didYouKnow:
      'من آداب تقديم القهوة السعودية في المجالس إمساك الدلة باليد اليسرى والفناجين باليد اليمنى إكراماً للضيف، مع الوقوف والتقدّم بخطوات معتدلة عند الصب.',
    badgeClass: 'bg-light-burgundy text-light-on-burgundy',
    desktopPos: { top: '63%', right: '52%' },
    mobileSceneVisible: true,
    toneHz: 440,
    referenceIds: ['saudipedia-coffee', 'saudipedia-sadu'],
  },
  house: {
    id: 'house',
    shortLabel: 'البيت النجدي',
    tag: 'العمارة النجدية',
    title: 'البيت النجدي',
    description:
      'مبني من الطين واللبن وجذوع الأثل وسعف النخيل، ويتميز بفنائه الداخلي وفتحات التهوية والإضاءة الطبيعية التي تتكيف مع المناخ المحلي.',
    didYouKnow:
      'سُجّل حي الطريف في الدرعية في قائمة التراث العالمي لليونسكو عام 2010م بوصفه نموذجاً بارزاً للعمارة النجدية الطينية.',
    badgeClass: 'bg-light-mustard text-light-on-mustard',
    desktopPos: { top: '26%', right: '36%' },
    mobileSceneVisible: true,
    toneHz: 349.23,
    referenceIds: ['saudipedia-turaif', 'unesco-turaif'],
  },
  crafts: {
    id: 'crafts',
    shortLabel: 'الحرف اليدوية',
    tag: 'الإبداع اليدوي',
    title: 'الحرف اليدوية والسدو',
    description:
      'تشمل حياكة السدو من صوف الأغنام ووبر الإبل وشعر الماعز على النول الأرضي، إلى جانب صناعة الخوصيات من سعف النخيل وجريده.',
    didYouKnow:
      'أُدرجت حياكة السدو التقليدية في القائمة التمثيلية للتراث الثقافي غير المادي في اليونسكو عام 2020م، كما استُلهمت نقوشه في شعار قمة العشرين بالرياض.',
    badgeClass: 'bg-light-lavender text-light-on-lavender',
    desktopPos: { top: '71%', right: '75%' },
    mobileSceneVisible: false,
    toneHz: 493.88,
    referenceIds: ['saudipedia-sadu', 'saudipedia-unesco-ich'],
  },
  tools: {
    id: 'tools',
    shortLabel: 'أدوات الحياة',
    tag: 'أدوات الحياة اليومية',
    title: 'أدوات الحياة القديمة',
    description:
      'تشمل الأدوات التراثية المستخدمة في المعيشة وإعداد الطعام والقهوة، مثل الرحى الحجرية لطحن الحبوب، وأدوات تحميص البن والنجر لدقّه مع الهيل.',
    didYouKnow:
      'استفاد السكان من سعف النخلة وجريدها وجذوعها في صناعة مستلزمات المعيشة اليومية كالمناسف والحصر والمهفّات والسلال.',
    badgeClass: 'bg-light-lime text-light-on-lime',
    desktopPos: { top: '41%', right: '72%' },
    mobileSceneVisible: false,
    toneHz: 329.63,
    referenceIds: ['saudipedia-coffee', 'saudipedia-logo'],
  },
  hospitality: {
    id: 'hospitality',
    shortLabel: 'الضيافة',
    tag: 'عزّنا بكرمنا',
    title: 'القهوة السعودية والضيافة',
    description:
      'تُحمّص حبوب البن وتُدق في النجر، ثم تُعدّ مع الهيل وتُقدّم ساخنة في الفنجال مع التمر بوصفها أولى خطوات استقبال الضيوف.',
    didYouKnow:
      'أُدرجت عادات القهوة العربية في قائمة اليونسكو للتراث الثقافي غير المادي عام 2015م، وأُقرت تسميتها الرسمية بـ«القهوة السعودية» عام 2022م.',
    badgeClass: 'bg-light-primary text-light-on-primary',
    desktopPos: { top: '78%', right: '39%' },
    mobileSceneVisible: false,
    toneHz: 523.25,
    referenceIds: ['saudipedia-coffee', 'saudipedia-unesco-ich'],
  },
};

export const PAST_LIFE_ORDER: PastLifeSpotId[] = [
  'souq',
  'majlis',
  'house',
  'crafts',
  'tools',
  'hospitality',
];
