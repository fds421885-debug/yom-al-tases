import { assetUrl } from '../router';

export type GalleryCategory = 'all' | 'arch' | 'attire' | 'sadu';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  title: string;
  summary: string;
  attribution: string;
  imageUrl?: string;
  imageFit?: 'cover' | 'contain';
  imageBgClass?: string;
  artworkKind?: 'bisht-mirdon' | 'sadu-dallah' | 'hejaz-rawashin' | 'asir-alqatt';
  imageAlt: string;
  referenceIds: string[];
}

export const GALLERY_CATEGORIES: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'arch', label: 'العمارة' },
  { id: 'attire', label: 'الأزياء' },
  { id: 'sadu', label: 'السدو والضيافة' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'turaif-diriyah',
    category: 'arch',
    categoryLabel: 'العمارة النجدية',
    title: 'حي الطريف التاريخي — الدرعية',
    summary:
      'قصور طينية نجدية تاريخية في الدرعية، مثّلت مقر الحكم في عهد الإمام عبدالعزيز بن محمد ومن بعده في الدولة السعودية الأولى وأُدرجت في اليونسكو عام 2010م.',
    attribution: 'صورة أرشيفية مرفقة (توثيق المعلومات: سعوديبيديا واليونسكو)',
    imageUrl: assetUrl('assets/aistudio/shutterstock_1885642039_54f7d9ca.jpg'),
    imageAlt: 'عمارة حي الطريف الطينية في الدرعية',
    referenceIds: ['saudipedia-turaif', 'unesco-turaif'],
  },
  {
    id: 'masmak-riyadh',
    category: 'arch',
    categoryLabel: 'العمارة النجدية',
    title: 'قصر المصمك — الرياض',
    summary:
      'حصن تاريخي مشيد بالطين واللبن وسط الرياض، ارتبط باسترداد الملك عبدالعزيز للرياض عام 1319هـ (1902م) وتأسيس الدولة السعودية الثالثة.',
    attribution: 'صورة مرفقة (توثيق المعلومات: سعوديبيديا)',
    imageUrl: assetUrl('assets/aistudio/a002aa95db00-73041_f4feb5fa.jpeg'),
    imageAlt: 'قصر المصمك التاريخي في الرياض بأبراجه الطينية والعلم السعودي',
    referenceIds: ['saudipedia-qasr-masmak', 'uqn-royal-order', 'saudipedia-history'],
  },
  {
    id: 'najdi-mud-arch',
    category: 'arch',
    categoryLabel: 'العمارة النجدية',
    title: 'ملامح العمارة الطينية النجدية',
    summary:
      'جدران طينية متماسكة وشرفات مسننة تعكس التكيف مع مناخ الجزيرة العربية وإرث البناء في الدولة السعودية الأولى والثانية.',
    attribution: 'صورة مرفقة (توثيق المعلومات: سعوديبيديا)',
    imageUrl: assetUrl('assets/aistudio/3375201411_aa1817b8.JPG'),
    imageAlt: 'العمارة النجدية الطينية التاريخية',
    referenceIds: ['saudipedia-qasr-alhukm', 'saudipedia-imam-turki-mosque'],
  },
  {
    id: 'central-attire-guide',
    category: 'attire',
    categoryLabel: 'الأزياء التقليدية',
    title: 'زي المنطقة الوسطى (رجال ونساء)',
    summary:
      'دليل أزياء يوم التأسيس للمنطقة الوسطى: الدقلة والغترة والعقال للرجال، والمقطع والشيلة والبرقع والحزام للنساء.',
    attribution: 'دليل أزياء يوم التأسيس · توثيق: سعوديبيديا',
    imageUrl: assetUrl('assets/aistudio/1_2f766caf.jpeg'),
    imageFit: 'contain',
    imageBgClass: 'bg-[#F0ECE6]',
    artworkKind: 'bisht-mirdon',
    imageAlt: 'دليل زي المنطقة الوسطى التقليدي للرجال والنساء: الدقلة والغترة والعقال والمقطع والشيلة والبرقع',
    referenceIds: ['saudipedia-riyadh-attire', 'saudipedia-ardah'],
  },
  {
    id: 'sadu-weaving-photo',
    category: 'sadu',
    categoryLabel: 'السدو والحرف',
    title: 'حياكة السدو اليدوية الأصيلة',
    summary:
      'حرفة تقليدية عريقة تُنسج فيها خيوط الصوف والوبر بألوان وأنماط هندسية متوارثة، وقد أُدرجت في قائمة اليونسكو للتراث غير المادي عام 2020م.',
    attribution: 'صورة مرفقة (توثيق المعلومات: سعوديبيديا)',
    imageUrl: assetUrl('assets/aistudio/mg_29_1_df65f852.jpg'),
    imageBgClass: 'bg-white',
    artworkKind: 'sadu-dallah',
    imageAlt: 'حرفية سعودية تمارس حياكة السدو التقليدية على النول الأرضي',
    referenceIds: ['saudipedia-sadu', 'saudipedia-unesco-ich'],
  },
  {
    id: 'sadu-coffee-plate',
    category: 'sadu',
    categoryLabel: 'السدو والضيافة',
    title: 'الدلة والفنجال ونسيج السدو',
    summary:
      'حياكة السدو الهندسية تجتمع مع الدلة النحاسية والفنجال لتجسّد كرم الضيافة السعودية ومكانة القهوة السعودية في المجالس.',
    attribution: 'رسم تراثي مرفق (توثيق المعلومات: سعوديبيديا)',
    imageUrl: assetUrl('assets/aistudio/images__1__c7c82d76.jpeg'),
    artworkKind: 'sadu-dallah',
    imageAlt: 'الدلة السعودية والفنجال محاطة بزخارف السدو الهندسية التقليدية',
    referenceIds: ['saudipedia-sadu', 'saudipedia-coffee', 'saudipedia-unesco-ich'],
  },
  {
    id: 'hejaz-rawashin-plate',
    category: 'arch',
    categoryLabel: 'العمارة الحجازية',
    title: 'الرواشين في جدة التاريخية (البلد)',
    summary:
      'مشربيات خشبية منحوتة بدقة تزيّن واجهات البيوت الساحلية المبنية من الحجر المنقبي في جدة البلد المدرجة في اليونسكو عام 2014م.',
    attribution: 'صورة مرفقة (توثيق المعلومات: سعوديبيديا واليونسكو)',
    imageUrl: assetUrl('assets/aistudio/9bd8eb815d4ce4cae208_610a7ed0.jpg'),
    artworkKind: 'hejaz-rawashin',
    imageAlt: 'الرواشين الخشبية وواجهات بيوت الحجر المنقبي في جدة التاريخية',
    referenceIds: ['saudipedia-jeddah', 'whc-jeddah'],
  },
  {
    id: 'ahsa-oasis-gallery',
    category: 'arch',
    categoryLabel: 'واحات المنطقة الشرقية',
    title: 'واحة الأحساء التاريخية',
    summary:
      'أكبر واحة نخيل في العالم، أُدرجت في قائمة التراث العالمي لليونسكو عام 2018م بما تضمه من عيون مائية وبساتين ومبانٍ تاريخية.',
    attribution: 'صورة مرفقة (توثيق المعلومات: سعوديبيديا واليونسكو)',
    imageUrl: assetUrl('assets/aistudio/bdd7a09826ee-61609_dc07b42a.jpg'),
    imageAlt: 'منظر جوي لواحة الأحساء وبساتين النخيل في المنطقة الشرقية',
    referenceIds: ['saudipedia-ahsa', 'whc-ahsa'],
  },
  {
    id: 'rijal-almaa-asir',
    category: 'arch',
    categoryLabel: 'العمارة الجنوبية',
    title: 'قرية رجال ألمع التراثية — عسير',
    summary:
      'حصون حجرية متعددة الطوابق تعلو جبال السراة في عسير وتتميز بنوافذها المزينة وإرثها المرتبط بفن القط العسيري المدرج في اليونسكو 2017م.',
    attribution: 'صورة مرفقة (توثيق المعلومات: سعوديبيديا)',
    imageUrl: assetUrl(
      'assets/aistudio/Rijal-Almaa-Heritage-Village-____-____-____-________-scaled_14cb8d2f.jpg'
    ),
    artworkKind: 'asir-alqatt',
    imageAlt: 'قرية رجال ألمع التراثية بحصونها الحجرية فوق جبال عسير',
    referenceIds: ['saudipedia-qatt', 'saudipedia-unesco-ich'],
  },
  {
    id: 'zabal-castle-aljouf',
    category: 'arch',
    categoryLabel: 'العمارة الشمالية',
    title: 'قلعة زعبل التاريخية — الجوف',
    summary:
      'قلعة دفاعية أثرية شامخة على قمة صخرية في سكاكا بمنطقة الجوف، وتُعد من أبرز المعالم التاريخية في شمال المملكة.',
    attribution: 'صورة مرفقة (توثيق المعلومات: سعوديبيديا)',
    imageUrl: assetUrl('assets/aistudio/Zabalcastle1_5ced7721.jpg'),
    imageAlt: 'قلعة زعبل الأثرية فوق التل الصخري في سكاكا بمنطقة الجوف',
    referenceIds: ['saudipedia-aljouf-region', 'saudipedia-aljouf-attire'],
  },
  {
    id: 'riyadh-renaissance',
    category: 'arch',
    categoryLabel: 'من التأسيس إلى الحاضر',
    title: 'أفق الرياض الحديثة',
    summary:
      'امتداد ثلاثة قرون من العطاء والبناء من تأسيس الدرعية عام 1727م إلى النهضة العمرانية والحضارية المعاصرة في عاصمة المملكة.',
    attribution: 'صورة مرفقة (توثيق المعلومات: سعوديبيديا)',
    imageUrl: assetUrl('assets/aistudio/riyadh_f64ad4fc.jpg'),
    imageAlt: 'أفق مدينة الرياض الحديثة',
    referenceIds: ['saudipedia-history', 'uqn-royal-order'],
  },
];
