import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, CheckCircle2, ChevronRight, Lock } from 'lucide-react';
import { api } from '../lib/api';
import { TOOL_THEMES } from '../lib/toolsMeta';
import { ToolIcon } from './ToolIcon';
import { ToolCard } from './ToolCard';
import { FaqAccordion } from './FaqAccordion';
import { AdSlot } from './AdSlot';

interface ToolLayoutProps {
  slug: string;
  children: React.ReactNode;
}

export const ToolLayout: React.FC<ToolLayoutProps> = ({ slug, children }) => {
  const theme = TOOL_THEMES[slug] || TOOL_THEMES['image-compressor'];

  const { data } = useQuery({
    queryKey: ['tool', slug],
    queryFn: () => api.getTool(slug),
    staleTime: 5 * 60_000,
    retry: 1,
  });

  useEffect(() => {
    api.hitStat(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  const tool = data?.tool;
  const related = data?.related || [];
  const seo = data?.seo;

  return (
    <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-8 sm:py-10 animate-fade-in">
      {seo && (
        <Helmet>
          <title>{seo.title}</title>
          <meta name="description" content={seo.description} />
          <link rel="canonical" href={seo.canonical} />
          {seo.jsonLd?.map((schema, i) => (
            <script key={i} type="application/ld+json">
              {JSON.stringify(schema)}
            </script>
          ))}
        </Helmet>
      )}

      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <Link to="/" className="hover:text-emerald-400 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          <span className="text-slate-700 dark:text-slate-200 font-medium">
            {tool?.title || slug}
          </span>
        </nav>

        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Tools</span>
        </Link>
      </div>

      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border ${theme.iconBg} ${theme.iconColor}`}>
            <ToolIcon slug={slug} className="w-5 h-5" />
          </span>
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${theme.badgeClass}`}>
            {theme.badge}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-emerald-500 dark:text-emerald-400">
            <Lock className="w-3.5 h-3.5" />
            <span>100% Client-Side Privacy</span>
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {tool?.h1 || tool?.title || 'Loading tool...'}
        </h1>
        {tool?.intro && (
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            {tool.intro}
          </p>
        )}
      </div>

      {/* Interactive Tool Surface */}
      <div className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#111824] p-5 sm:p-7 shadow-xl">
        {children}
      </div>

      {/* Ad Slot */}
      <AdSlot className="mt-8" />

      {/* How To + SEO Content + FAQs */}
      {tool && (
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#111824] p-6">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-4">
                How to use {tool.title}
              </h2>
              <ol className="space-y-3">
                {tool.howTo.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 border border-emerald-500/20 flex items-center justify-center text-xs font-semibold">
                      {idx + 1}
                    </span>
                    <span className="pt-0.5 leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {tool.seoText?.length > 0 && (
              <div className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#111824] p-6 space-y-3">
                <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                  Why use ToolboxBits {tool.title}?
                </h2>
                {tool.seoText.map((para, i) => (
                  <p key={i} className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {para}
                  </p>
                ))}
                <div className="pt-2 flex items-center gap-2 text-xs text-emerald-500 font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Free forever • No watermarks • No account needed</span>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                Frequently Asked Questions
              </h2>
              <FaqAccordion faqs={tool.faqs} />
            </div>
          </div>
        </div>
      )}

      {/* Related Tools */}
      {related.length > 0 && (
        <div className="mt-14">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-5">
            Related Tools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {related.map((rel, i) => (
              <ToolCard key={rel.slug} tool={rel} index={i} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
