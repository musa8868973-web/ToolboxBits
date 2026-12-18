import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ToolSummary } from '../lib/api';
import { TOOL_THEMES } from '../lib/toolsMeta';
import { ToolIcon } from './ToolIcon';

interface ToolCardProps {
  tool: ToolSummary;
  index?: number;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool, index = 0 }) => {
  const theme = TOOL_THEMES[tool.slug] || TOOL_THEMES['image-compressor'];

  return (
    <div
      style={{ animationDelay: `${index * 55}ms` }}
      className={`group relative flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#0F1722]/95 p-6 transition-all duration-200 hover:-translate-y-0.5 ${theme.glowClass} animate-fade-in-up`}
    >
      <div>
        {/* Top Row: Icon + Title + Badge */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className={`shrink-0 flex items-center justify-center w-9 h-9 rounded-xl border ${theme.iconBg} ${theme.iconColor}`}>
              <ToolIcon slug={tool.slug} className="w-[18px] h-[18px]" />
            </span>
            <h2 className="text-[17px] font-semibold tracking-tight text-slate-900 dark:text-white truncate">
              {tool.title}
            </h2>
          </div>
          <span
            className={`shrink-0 inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium border whitespace-nowrap ${theme.badgeClass}`}
          >
            {theme.badge}
          </span>
        </div>

        {/* Middle: Description */}
        <p className="mt-3.5 text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">
          {theme.cardDescription || tool.shortDescription}
        </p>
      </div>

      {/* Bottom Row: Feature Tag + Open Tool CTA */}
      <div className="mt-6 flex items-center justify-between gap-3">
        <span className="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/[0.06] text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
          {theme.tags}
        </span>

        <Link
          to={`/tools/${tool.slug}`}
          className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all duration-150 active:scale-[0.97] ${theme.buttonClass}`}
        >
          <span>Open Tool</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
};
