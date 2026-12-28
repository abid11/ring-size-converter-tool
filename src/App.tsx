import { useEffect, useState } from 'react';
import { CookieBanner } from './components/CookieBanner';
import { Layout } from './components/Layout';
import { getBlogPostBySlug } from './data/blogPosts';
import { HOME_FAQS } from './data/ringContent';
import {
  DEFAULT_HOME_DESCRIPTION,
  DEFAULT_HOME_TITLE,
  SITE_NAME,
  SITE_URL,
  applySeoMeta,
} from './lib/seo';
import { AboutPage } from './pages/AboutPage';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPage } from './pages/PrivacyPage';

const CONSENT_STORAGE_KEY = 'rsc_cookie_consent_v1';
type ConsentValue = 'accepted' | 'declined' | null;

function normalizePathname(raw: string): string {
  const cleaned = raw.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

function readStoredConsent(): ConsentValue {
  if (typeof window === 'undefined') return null;
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return val === 'accepted' || val === 'declined' ? val : null;
  } catch {
    return null;
  }
}

export default function App({ initialPath }: { initialPath?: string } = {}) {
  const [pathname, setPathname] = useState<string>(() =>
    initialPath ? normalizePathname(initialPath) : typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : '/'
  );
  const [consent, setConsent] = useState<ConsentValue>(() =>
    typeof window !== 'undefined' ? readStoredConsent() : null
  );
  const [bannerOpen, setBannerOpen] = useState<boolean>(false);

  useEffect(() => {
    if (consent === null) {
      setBannerOpen(true);
    }
  }, [consent]);

  useEffect(() => {
    const handlePopState = () => {
      const nextPath = normalizePathname(window.location.pathname);
      setPathname(nextPath);
      if (window.location.hash) {
        const targetId = window.location.hash.slice(1);
        window.setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Scroll to initial hash on direct load (e.g., /#printable-sizer)
  useEffect(() => {
    if (window.location.hash) {
      const targetId = window.location.hash.slice(1);
      window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'auto' });
      }, 100);
    }
  }, []);

  const handleAcceptCookies = () => {
    setConsent('accepted');
    setBannerOpen(false);
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, 'accepted');
    } catch {
      // Ignore storage restrictions
    }
  };

  const handleDeclineCookies = () => {
    setConsent('declined');
    setBannerOpen(false);
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, 'declined');
    } catch {
      // Ignore storage restrictions
    }
  };

  const handleOpenCookieSettings = () => {
    setBannerOpen(true);
  };

  // Resolve route & update SEO metadata + JSON-LD
  const blogSlug = pathname.startsWith('/blog/') ? pathname.slice('/blog/'.length) : null;
  const matchedPost = blogSlug ? getBlogPostBySlug(blogSlug) : undefined;

  useEffect(() => {
    if (pathname === '/') {
      applySeoMeta({
        title: DEFAULT_HOME_TITLE,
        description: DEFAULT_HOME_DESCRIPTION,
        path: '/',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: SITE_NAME,
            url: `${SITE_URL}/`,
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'All',
            description: DEFAULT_HOME_DESCRIPTION,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: HOME_FAQS.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer,
              },
            })),
          },
        ],
      });
      return;
    }

    if (pathname === '/blog') {
      applySeoMeta({
        title: 'Ring Sizing Guides & Conversion Articles | Ring Size Converter',
        description:
          'Ten in-depth ring sizing guides covering US, UK, EU, and JP conversions, inches and millimeters, printable sizer accuracy, wide bands, and surprise sizing.',
        path: '/blog',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Ring Sizing Guides',
            url: `${SITE_URL}/blog`,
          },
        ],
      });
      return;
    }

    if (matchedPost) {
      applySeoMeta({
        title: matchedPost.metaTitle,
        description: matchedPost.metaDescription,
        path: `/blog/${matchedPost.slug}`,
        type: 'article',
        publishedTime: matchedPost.publishedDate,
        modifiedTime: matchedPost.updatedDate,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: matchedPost.title,
            description: matchedPost.metaDescription,
            datePublished: matchedPost.publishedDate,
            dateModified: matchedPost.updatedDate,
            mainEntityOfPage: `${SITE_URL}/blog/${matchedPost.slug}`,
            author: { '@type': 'Organization', name: SITE_NAME },
            publisher: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/blog` },
              {
                '@type': 'ListItem',
                position: 3,
                name: matchedPost.title,
                item: `${SITE_URL}/blog/${matchedPost.slug}`,
              },
            ],
          },
        ],
      });
      return;
    }

    if (pathname === '/about') {
      applySeoMeta({
        title: 'About & Conversion Methodology | Ring Size Converter',
        description:
          'Learn how Ring Size Converter translates millimeters and inches into US, UK, EU (ISO 8653), and JP ring sizes accurately inside your browser.',
        path: '/about',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: `About ${SITE_NAME}`,
            url: `${SITE_URL}/about`,
          },
        ],
      });
      return;
    }

    if (pathname === '/privacy') {
      applySeoMeta({
        title: 'Privacy Policy | Ring Size Converter',
        description:
          'Client-side privacy policy explaining local ring size calculation, localStorage cookie preferences, and future advertising disclosure.',
        path: '/privacy',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Privacy Policy',
            url: `${SITE_URL}/privacy`,
          },
        ],
      });
      return;
    }

    if (pathname === '/contact') {
      applySeoMeta({
        title: 'Contact | Ring Size Converter',
        description:
          'Contact Ring Size Converter for sizing questions, conversion feedback, or printable sizer suggestions.',
        path: '/contact',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: `Contact ${SITE_NAME}`,
            url: `${SITE_URL}/contact`,
          },
        ],
      });
      return;
    }

    applySeoMeta({
      title: 'Page Not Found | Ring Size Converter',
      description: 'The requested page could not be found on Ring Size Converter.',
      path: pathname,
      robots: 'noindex, follow',
    });
  }, [pathname, matchedPost]);

  let pageContent;
  if (pathname === '/') {
    pageContent = <HomePage />;
  } else if (pathname === '/blog') {
    pageContent = <BlogIndexPage />;
  } else if (matchedPost) {
    pageContent = <BlogPostPage post={matchedPost} />;
  } else if (pathname === '/about') {
    pageContent = <AboutPage />;
  } else if (pathname === '/privacy') {
    pageContent = <PrivacyPage onOpenCookieSettings={handleOpenCookieSettings} />;
  } else if (pathname === '/contact') {
    pageContent = <ContactPage />;
  } else {
    pageContent = <NotFoundPage />;
  }

  return (
    <Layout currentPath={pathname} onOpenCookieSettings={handleOpenCookieSettings}>
      {pageContent}
      <CookieBanner
        visible={bannerOpen}
        onAccept={handleAcceptCookies}
        onDecline={handleDeclineCookies}
      />
    </Layout>
  );
}
