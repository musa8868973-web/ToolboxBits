import React, { useMemo, useState } from 'react';
import { Check, Copy, FileText, Trash2 } from 'lucide-react';

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'that', 'this', 'with', 'you', 'are', 'was', 'were',
  'from', 'have', 'has', 'had', 'not', 'but', 'all', 'can', 'will', 'your',
  'about', 'into', 'more', 'they', 'their', 'what', 'when', 'which', 'out',
  'also', 'just', 'than', 'then', 'some', 'such', 'only', 'over', 'very',
  'how', 'our', 'use', 'used', 'using', 'its', 'it', 'in', 'on', 'at', 'to',
  'of', 'a', 'an', 'is', 'as', 'by', 'or', 'be', 'we', 'do', 'if', 'so',
]);

const SAMPLE_TEXT = `ToolboxBits gives you fast, private, browser-based utilities with zero signups. Whether you are compressing images, shrinking a PDF for an email attachment, generating a custom QR code, or checking your exact word count and keyword density, everything runs smoothly right in your browser.`;

export const WordCounterTool: React.FC = () => {
  const [text, setText] = useState('');
  const [ignoreStopWords, setIgnoreStopWords] = useState(true);
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const wordsList = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
    const words = wordsList.length;
    const charsWithSpaces = text.length;
    const charsNoSpaces = text.replace(/\s/g, '').length;
    const sentences = trimmed ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0).length : 0;
    const paragraphs = trimmed ? trimmed.split(/\n+/).filter((p) => p.trim().length > 0).length : 0;

    const readingMinutes = words / 220;
    const speakingMinutes = words / 130;

    const formatTime = (mins: number) => {
      if (mins === 0) return '0 sec';
      const totalSec = Math.max(1, Math.round(mins * 60));
      if (totalSec < 60) return `${totalSec} sec`;
      const m = Math.floor(totalSec / 60);
      const s = totalSec % 60;
      return s > 0 ? `${m}m ${s}s` : `${m} min`;
    };

    const freq = new Map<string, number>();
    for (const raw of wordsList) {
      const clean = raw.toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9]+$/gi, '');
      if (!clean || clean.length < 2) continue;
      if (ignoreStopWords && STOP_WORDS.has(clean)) continue;
      freq.set(clean, (freq.get(clean) || 0) + 1);
    }

    const keywords = Array.from(freq.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([word, count]) => ({
        word,
        count,
        density: words > 0 ? ((count / words) * 100).toFixed(1) : '0.0',
      }));

    return {
      words,
      charsWithSpaces,
      charsNoSpaces,
      sentences,
      paragraphs,
      readingTime: formatTime(readingMinutes),
      speakingTime: formatTime(speakingMinutes),
      keywords,
    };
  }, [text, ignoreStopWords]);

  const copyText = async () => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const statCards = [
    { label: 'Words', value: stats.words, accent: 'text-sky-400' },
    { label: 'Characters', value: stats.charsWithSpaces, accent: 'text-white' },
    { label: 'No Spaces', value: stats.charsNoSpaces, accent: 'text-slate-300' },
    { label: 'Sentences', value: stats.sentences, accent: 'text-slate-300' },
    { label: 'Paragraphs', value: stats.paragraphs, accent: 'text-slate-300' },
    { label: 'Reading Time', value: stats.readingTime, accent: 'text-emerald-400' },
    { label: 'Speaking Time', value: stats.speakingTime, accent: 'text-amber-400' },
  ];

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-[#0B111A] p-3.5 text-center"
          >
            <div className={`text-xl sm:text-2xl font-bold tracking-tight ${card.accent} dark:${card.accent}`}>
              {card.value}
            </div>
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-1">
              {card.label}
            </div>
          </div>
        ))}
      </div>

      {/* Textarea + Actions */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Your Text
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setText(SAMPLE_TEXT)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-sky-500/40 transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-sky-400" />
              <span>Sample Text</span>
            </button>
            <button
              type="button"
              onClick={copyText}
              disabled={!text}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-sky-500/40 disabled:opacity-40 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              type="button"
              onClick={() => setText('')}
              disabled={!text}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-red-500/40 disabled:opacity-40 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        <textarea
          rows={9}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start typing or paste your article, essay, or social post here..."
          className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B111A] p-4 text-sm leading-relaxed text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-sky-500 transition-colors"
        />
      </div>

      {/* Keyword Density */}
      <div className="rounded-xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-[#0B111A] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
            Top Keywords &amp; Density
          </h3>
          <label className="inline-flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 cursor-pointer">
            <input
              type="checkbox"
              checked={ignoreStopWords}
              onChange={(e) => setIgnoreStopWords(e.target.checked)}
              className="rounded border-slate-400 text-sky-500 focus:ring-sky-500"
            />
            <span>Ignore common stop words</span>
          </label>
        </div>

        {stats.keywords.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Type or paste text above to analyze keyword frequency.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {stats.keywords.map((kw) => (
              <div
                key={kw.word}
                className="flex items-center justify-between px-3 py-2 rounded-lg border border-slate-200 dark:border-white/[0.06] bg-white dark:bg-[#111824]"
              >
                <span className="text-xs font-medium text-slate-800 dark:text-slate-200 truncate">
                  {kw.word}
                </span>
                <span className="text-[11px] font-semibold text-sky-400 shrink-0 ml-2">
                  {kw.count} ({kw.density}%)
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
