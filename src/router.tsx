import { useCallback, useEffect, useState, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react';

export type AppRoute =
  | '/'
  | '/history'
  | '/heritage'
  | '/experience'
  | '/quiz'
  | '/studio'
  | '/challenge'
  | '/gallery'
  | '/sources';

export interface RouteMeta {
  path: AppRoute;
  title: string;
  description: string;
}

export const SITE_ORIGIN = 'https://fds421885-debug.github.io/yom-al-tases';

export const ROUTES_META: Record<AppRoute, RouteMeta> = {
  '/': {
    path: '/',
    title: 'يوم التأسيس السعودي — 1139هـ / 1727م | يوم بدينا',
    description:
      'منصة تفاعلية موثقة ليوم التأسيس السعودي تستعرض الركائز الست، حكاية التأسيس، خريطة تراث المملكة، تجربة الحياة القديمة، الاختبار، واستوديو البطاقات.',
  },
  '/history': {
    path: '/history',
    title: 'حكاية التأسيس عبر أربع محطات | يوم التأسيس السعودي',
    description:
      'تتبّع مسيرة الدولة السعودية عبر أربع محطات تاريخية موثقة: 1727م في الدرعية، 1824م في الرياض، 1902م استرداد الرياض، و1932م توحيد المملكة.',
  },
  '/heritage': {
    path: '/heritage',
    title: 'اكتشف تراث مناطق المملكة | يوم التأسيس السعودي',
    description:
      'خريطة تفاعلية للتراث الثقافي في المملكة وفق خمسة نطاقات جغرافية (الوسطى، الغربية، الشرقية، الجنوبية، والشمالية) مع الأزياء والمأكولات والحرف والعمارة والفنون الشعبية.',
  },
  '/experience': {
    path: '/experience',
    title: 'عِش يومًا من الماضي السعودي | يوم التأسيس السعودي',
    description:
      'مشهد تفاعلي ثنائي الأبعاد للقرية النجدية القديمة: استكشف السوق القديم، المجلس، البيت النجدي، الحرف اليدوية، أدوات الحياة، والقهوة السعودية.',
  },
  '/quiz': {
    path: '/quiz',
    title: 'الاختبار الثقافي ليوم التأسيس | يوم التأسيس السعودي',
    description:
      'اختبر معرفتك بتاريخ التأسيس والهوية السعودية والأزياء التقليدية واحصل على شهادة إنجاز قابلة للتنزيل والمشاركة.',
  },
  '/studio': {
    path: '/studio',
    title: 'استوديو تصميم بطاقة التأسيس | يوم التأسيس السعودي',
    description:
      'صمّم بطاقة تهنئة ليوم التأسيس باسمك وبألوان الهوية السعودية والزخارف النجدية وحمّلها مباشرة بصيغة PNG عالية الدقة.',
  },
  '/challenge': {
    path: '/challenge',
    title: 'تحدي الأصدقاء في يوم التأسيس | يوم التأسيس السعودي',
    description:
      'اختر مسار التحدي، أنشئ رابط تحدٍ خاصًا بك، وشاركه مع أصدقائك لمقارنة النتائج في تاريخ وتراث المملكة.',
  },
  '/gallery': {
    path: '/gallery',
    title: 'مكتبة التراث السعودي | يوم التأسيس السعودي',
    description:
      'أرشيف بصري منظم للعمارة النجدية والحجازية، الأزياء التقليدية، نسيج السدو، وفن القط العسيري مع مصادر موثقة.',
  },
  '/sources': {
    path: '/sources',
    title: 'المصادر والمراجع المعتمدة | يوم التأسيس السعودي',
    description:
      'قائمة المراجع الرسمية والتاريخية المعتمدة من جريدة أم القرى والموسوعة السعودية (سعوديبيديا) وقائمة التراث العالمي لليونسكو.',
  },
};

const VALID_ROUTES = new Set<string>(Object.keys(ROUTES_META));
const REPO_PREFIX = '/yom-al-tases';

export function getBasePath(): string {
  if (typeof window !== 'undefined' && window.location.pathname.startsWith(REPO_PREFIX)) {
    return REPO_PREFIX;
  }
  const viteBase = import.meta.env.BASE_URL;
  if (viteBase && viteBase !== './' && viteBase !== '/') {
    return viteBase.replace(/\/+$/, '');
  }
  return '';
}

export function assetUrl(relPath: string): string {
  const clean = relPath.replace(/^\/+/, '');
  const base = getBasePath();
  return base ? `${base}/${clean}` : `/${clean}`;
}

export function normalizeRoute(pathname: string): AppRoute {
  let path = pathname || '/';
  const base = getBasePath();
  if (base && path.startsWith(base)) {
    path = path.slice(base.length) || '/';
  }
  if (!path.startsWith('/')) {
    path = `/${path}`;
  }
  if (path.length > 1) {
    path = path.replace(/\/+$/, '');
  }
  if (VALID_ROUTES.has(path)) {
    return path as AppRoute;
  }
  return '/';
}

export function buildHref(to: AppRoute | string): string {
  const [rawPath, rawSearch] = to.split('?');
  const route = normalizeRoute(rawPath);
  const base = getBasePath();
  const fullPath = route === '/' ? `${base}/` : `${base}${route}`;
  return rawSearch ? `${fullPath}?${rawSearch}` : fullPath;
}

const ROUTE_EVENT = 'yom:routechange';

export function navigate(
  to: string,
  options?: { replace?: boolean; hash?: string; scroll?: boolean }
) {
  if (typeof window === 'undefined') return;
  const [pathAndSearch, inlineHash] = to.split('#');
  const href = buildHref(pathAndSearch);
  const hash = options?.hash ?? (inlineHash ? `#${inlineHash}` : '');
  const nextUrl = `${href}${hash}`;

  if (options?.replace) {
    window.history.replaceState(null, '', nextUrl);
  } else {
    window.history.pushState(null, '', nextUrl);
  }

  window.dispatchEvent(new Event(ROUTE_EVENT));

  if (hash) {
    window.requestAnimationFrame(() => {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  } else if (options?.scroll !== false) {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

export function useRouter() {
  const [loc, setLoc] = useState<{ route: AppRoute; search: string }>(() => {
    if (typeof window === 'undefined') {
      return { route: '/', search: '' };
    }
    return {
      route: normalizeRoute(window.location.pathname),
      search: window.location.search,
    };
  });

  useEffect(() => {
    const sync = () => {
      setLoc({
        route: normalizeRoute(window.location.pathname),
        search: window.location.search,
      });
    };
    window.addEventListener('popstate', sync);
    window.addEventListener(ROUTE_EVENT, sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener(ROUTE_EVENT, sync);
    };
  }, []);

  useEffect(() => {
    const meta = ROUTES_META[loc.route];
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);

    const canonicalUrl =
      loc.route === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${loc.route}`;
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('href', canonicalUrl);
  }, [loc.route]);

  const go = useCallback(
    (to: string, options?: { replace?: boolean; hash?: string; scroll?: boolean }) => {
      navigate(to, options);
    },
    []
  );

  return {
    route: loc.route,
    search: loc.search,
    navigate: go,
  };
}

interface AppLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: AppRoute | string;
  children: ReactNode;
  onAfterNavigate?: () => void;
}

export function AppLink({
  to,
  children,
  onClick,
  onAfterNavigate,
  ...rest
}: AppLinkProps) {
  const [pathAndSearch, inlineHash] = to.split('#');
  const href = buildHref(pathAndSearch) + (inlineHash ? `#${inlineHash}` : '');

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      rest.target === '_blank'
    ) {
      return;
    }
    e.preventDefault();
    navigate(to);
    if (onAfterNavigate) onAfterNavigate();
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
