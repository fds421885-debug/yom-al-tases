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
      'مركز التبادل التجاري في البلدة القديمة، حيث تُعرض التمور والتوابل والمنسوجات والأواني الفخارية والمنتجات الزراعية من الواحات المجاورة.',
    didYouKnow:
      'يمثل «السوق» أحد العناصر الخمسة الرئيسة في شعار يوم التأسيس السعودي دلالةً على الحيوية الاقتصادية والحركة التجارية منذ الدرعية.',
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
      'قلب البيت النجدي ومكان اجتماع الأهل والضيوف، يُفرش بسجاد السدو المنسوج وتُدار فيه القهوة السعودية في الدلة والفنجال.',
    didYouKnow:
      'كان للقهوة في المجلس آداب دقيقة؛ حيث تُمسك الدلة باليد اليسرى والفنجال باليد اليمنى إكراماً للضيف وتقديراً لحضوره.',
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
      'مبني من الطين واللبن وجذوع الأثل وسعف النخيل، ويتميز بفنائه الداخلي (الحوش) والفرجات المثلثية التي تتيح الإضاءة والتهوية الطبيعية.',
    didYouKnow:
      'تمنح الجدران الطينية السميكة عزلاً حرارياً طبيعياً يبقي داخل البيت النجدي لطيفاً صيفاً ودافئاً شتاءً.',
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
      'تشمل حياكة السدو من صوف الأغنام ووبر الإبل، وصناعة الخوصيات من سعف النخيل، ونقش الأبواب الخشبية بالأشكال الهندسية التراثية.',
    didYouKnow:
      'أُدرجت حياكة السدو التقليدية في القائمة التمثيلية للتراث الثقافي غير المادي في اليونسكو عام 2020م.',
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
      'من الرحى الحجرية لطحن الحبوب، والقربة الجلدية لحفظ الماء، إلى الفانوس والمحماس لتحميص حبوب البن والنجر النحاسي أو الخشبي.',
    didYouKnow:
      'صُممت كل أداة من خامات البيئة المحلية لتكون متينة وسهلة الصيانة وتلبي احتياجات الأسرة اليومية.',
    badgeClass: 'bg-light-lime text-light-on-lime',
    desktopPos: { top: '41%', right: '72%' },
    mobileSceneVisible: false,
    toneHz: 329.63,
    referenceIds: ['saudipedia-coffee'],
  },
  hospitality: {
    id: 'hospitality',
    shortLabel: 'الضيافة',
    tag: 'عزّنا بكرمنا',
    title: 'القهوة السعودية والضيافة',
    description:
      'تُحمّص حبوب البن على الجمر وتُدق في النجر، ثم تُغلى مع الهيل والزعفران وتُقدّم ساخنة مع التمر والقدوع عنواناً للترحيب.',
    didYouKnow:
      'صوت دق النجر في المجالس قديماً كان بمنزلة دعوة مفتوحة للضيوف والجيران أن القهوة جاهزة وأن المجلس عامر بأهله.',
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
