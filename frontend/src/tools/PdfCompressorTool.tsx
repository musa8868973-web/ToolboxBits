import React, { useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { PDFDocument } from 'pdf-lib';
import { CheckCircle2, Download, FileText, Loader2, UploadCloud } from 'lucide-react';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

type Level = 'low' | 'medium' | 'high';

const LEVEL_CONFIG: Record<Level, { label: string; desc: string; scale: number; quality: number }> = {
  low: { label: 'Low', desc: 'Best visual clarity', scale: 1.5, quality: 0.82 },
  medium: { label: 'Medium', desc: 'Recommended balance', scale: 1.2, quality: 0.62 },
  high: { label: 'High', desc: 'Smallest file size', scale: 0.95, quality: 0.42 },
};

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const PdfCompressorTool: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [level, setLevel] = useState<Level>('medium');
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState<{ current: number; total: number }>({ current: 0, total: 0 });
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultSize, setResultSize] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFileSelect = (selected: File | null) => {
    if (!selected || selected.type !== 'application/pdf') {
      setError('Please select a valid PDF file.');
      return;
    }
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    setFile(selected);
    setResultUrl(null);
    setResultSize(0);
    setError(null);
    setProgress({ current: 0, total: 0 });
  };

  const compressPdf = async () => {
    if (!file) return;
    setProcessing(true);
    setError(null);
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    setResultUrl(null);

    try {
      const cfg = LEVEL_CONFIG[level];
      const buffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
      const total = pdf.numPages;
      setProgress({ current: 0, total });

      const outDoc = await PDFDocument.create();

      for (let i = 1; i <= total; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: cfg.scale });
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.floor(viewport.width));
        canvas.height = Math.max(1, Math.floor(viewport.height));
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas 2D context unavailable');

        await page.render({ canvasContext: ctx, viewport }).promise;

        const dataUrl = canvas.toDataURL('image/jpeg', cfg.quality);
        const jpgBytes = await fetch(dataUrl).then((r) => r.arrayBuffer());
        const jpgImage = await outDoc.embedJpg(jpgBytes);

        const origViewport = page.getViewport({ scale: 1 });
        const outPage = outDoc.addPage([origViewport.width, origViewport.height]);
        outPage.drawImage(jpgImage, {
          x: 0,
          y: 0,
          width: origViewport.width,
          height: origViewport.height,
        });

        setProgress({ current: i, total });
      }

      const compressedBytes = await outDoc.save({ useObjectStreams: true });
      const blob = new Blob([compressedBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      setResultUrl(url);
      setResultSize(blob.size);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to compress PDF.');
    } finally {
      setProcessing(false);
    }
  };

  const savedPct =
    file && resultSize > 0
      ? Math.round(((file.size - resultSize) / file.size) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* Compression Level Selector */}
      <div>
        <span className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2.5">
          Compression Level
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {(Object.keys(LEVEL_CONFIG) as Level[]).map((k) => {
            const active = level === k;
            return (
              <button
                key={k}
                type="button"
                onClick={() => setLevel(k)}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  active
                    ? 'border-orange-500/60 bg-orange-500/10 shadow-[0_0_20px_rgba(249,115,22,0.12)]'
                    : 'border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-[#0B111A] hover:border-slate-300 dark:hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">
                    {LEVEL_CONFIG[k].label}
                  </span>
                  {active && <span className="w-2 h-2 rounded-full bg-orange-400" />}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {LEVEL_CONFIG[k].desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dropzone */}
      <label
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          handleFileSelect(e.dataTransfer.files?.[0] || null);
        }}
        className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 sm:p-12 text-center cursor-pointer transition-all ${
          dragActive
            ? 'border-orange-400 bg-orange-500/10'
            : 'border-slate-300 dark:border-white/15 hover:border-orange-500/50 bg-slate-50/50 dark:bg-[#0B111A]/60'
        }`}
      >
        <input
          type="file"
          accept="application/pdf"
          className="hidden"
          onChange={(e) => handleFileSelect(e.target.files?.[0] || null)}
        />
        <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-400 border border-orange-500/20 flex items-center justify-center mb-3">
          <UploadCloud className="w-6 h-6" />
        </div>
        <p className="text-sm font-semibold text-slate-900 dark:text-white">
          {file ? file.name : 'Drop your PDF file here, or click to browse'}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          {file ? `Original size: ${formatBytes(file.size)}` : '100% private • Never leaves your browser'}
        </p>
      </label>

      {error && (
        <div className="p-3.5 rounded-xl border border-red-500/30 bg-red-500/10 text-xs text-red-400">
          {error}
        </div>
      )}

      {/* Action Button & Progress */}
      {file && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-[#0B111A]">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-orange-400 shrink-0" />
            <div>
              <p className="text-sm font-medium text-slate-900 dark:text-white truncate max-w-xs sm:max-w-md">
                {file.name}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Original: {formatBytes(file.size)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={compressPdf}
            disabled={processing}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#FF5A36] hover:bg-[#F97316] text-white text-xs font-semibold transition-all disabled:opacity-50"
          >
            {processing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>
                  Compressing {progress.total ? `(${progress.current}/${progress.total})` : '...'}
                </span>
              </>
            ) : (
              <span>Compress PDF</span>
            )}
          </button>
        </div>
      )}

      {/* Progress Bar */}
      {processing && progress.total > 0 && (
        <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-200"
            style={{ width: `${Math.round((progress.current / progress.total) * 100)}%` }}
          />
        </div>
      )}

      {/* Result */}
      {resultUrl && file && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl border border-emerald-500/30 bg-emerald-500/[0.07] animate-fade-in">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                PDF Compressed Successfully
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                {formatBytes(file.size)} →{' '}
                <strong className="text-emerald-400">{formatBytes(resultSize)}</strong>{' '}
                <span className="ml-1 px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-semibold">
                  {savedPct >= 0 ? `-${savedPct}%` : `+${Math.abs(savedPct)}%`}
                </span>
              </p>
            </div>
          </div>

          <a
            href={resultUrl}
            download={file.name.replace(/\.pdf$/i, '') + '-compressed.pdf'}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#34D399] hover:bg-[#10B981] text-[#052E16] text-xs font-semibold transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
          </a>
        </div>
      )}
    </div>
  );
};
