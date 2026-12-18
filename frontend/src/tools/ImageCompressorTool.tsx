import React, { useCallback, useState } from 'react';
import imageCompression from 'browser-image-compression';
import JSZip from 'jszip';
import { Archive, Download, Image as ImageIcon, Loader2, Trash2, UploadCloud } from 'lucide-react';

interface CompressedItem {
  id: string;
  file: File;
  originalUrl: string;
  compressedBlob: Blob | null;
  compressedUrl: string | null;
  status: 'processing' | 'done' | 'error';
  error?: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const ImageCompressorTool: React.FC = () => {
  const [items, setItems] = useState<CompressedItem[]>([]);
  const [quality, setQuality] = useState<number>(80);
  const [outputFormat, setOutputFormat] = useState<'original' | 'image/webp' | 'image/jpeg' | 'image/png'>('original');
  const [dragActive, setDragActive] = useState(false);
  const [zipping, setZipping] = useState(false);

  const compressOne = useCallback(
    async (item: CompressedItem, q: number, fmt: typeof outputFormat) => {
      try {
        const targetType = fmt === 'original' ? item.file.type || 'image/jpeg' : fmt;
        const compressed = await imageCompression(item.file, {
          maxSizeMB: 25,
          useWebWorker: true,
          initialQuality: q / 100,
          fileType: targetType,
        });
        const compressedUrl = URL.createObjectURL(compressed);
        setItems((prev) =>
          prev.map((x) =>
            x.id === item.id
              ? { ...x, compressedBlob: compressed, compressedUrl, status: 'done' }
              : x
          )
        );
      } catch (err) {
        setItems((prev) =>
          prev.map((x) =>
            x.id === item.id
              ? { ...x, status: 'error', error: err instanceof Error ? err.message : 'Compression failed' }
              : x
          )
        );
      }
    },
    []
  );

  const handleFiles = useCallback(
    (fileList: FileList | null) => {
      if (!fileList) return;
      const accepted = Array.from(fileList).filter((f) =>
        ['image/jpeg', 'image/png', 'image/webp'].includes(f.type)
      );
      if (!accepted.length) return;

      const newItems: CompressedItem[] = accepted.map((file) => ({
        id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2)}`,
        file,
        originalUrl: URL.createObjectURL(file),
        compressedBlob: null,
        compressedUrl: null,
        status: 'processing',
      }));

      setItems((prev) => [...prev, ...newItems]);
      newItems.forEach((item) => compressOne(item, quality, outputFormat));
    },
    [compressOne, outputFormat, quality]
  );

  const recompressAll = (newQ: number, newFmt: typeof outputFormat) => {
    setItems((prev) =>
      prev.map((item) => ({ ...item, status: 'processing' as const }))
    );
    items.forEach((item) => compressOne(item, newQ, newFmt));
  };

  const getDownloadName = (item: CompressedItem) => {
    const base = item.file.name.replace(/\.[^.]+$/, '');
    const mime = item.compressedBlob?.type || item.file.type;
    const ext = mime === 'image/webp' ? 'webp' : mime === 'image/png' ? 'png' : 'jpg';
    return `${base}-compressed.${ext}`;
  };

  const downloadZip = async () => {
    const ready = items.filter((i) => i.status === 'done' && i.compressedBlob);
    if (!ready.length) return;
    setZipping(true);
    try {
      const zip = new JSZip();
      ready.forEach((item) => {
        if (item.compressedBlob) {
          zip.file(getDownloadName(item), item.compressedBlob);
        }
      });
      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'toolboxbits-compressed-images.zip';
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setZipping(false);
    }
  };

  const clearAll = () => {
    items.forEach((i) => {
      URL.revokeObjectURL(i.originalUrl);
      if (i.compressedUrl) URL.revokeObjectURL(i.compressedUrl);
    });
    setItems([]);
  };

  const doneCount = items.filter((i) => i.status === 'done').length;

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-4 rounded-xl bg-slate-50 dark:bg-[#0B111A] border border-slate-200 dark:border-white/[0.06]">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="img-quality" className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Compression Quality
            </label>
            <span className="text-xs font-bold text-emerald-500">{quality}%</span>
          </div>
          <input
            id="img-quality"
            type="range"
            min={10}
            max={100}
            value={quality}
            onChange={(e) => {
              const v = Number(e.target.value);
              setQuality(v);
              if (items.length) recompressAll(v, outputFormat);
            }}
            className="w-full tb-slider"
          />
          <div className="flex justify-between text-[11px] text-slate-400 mt-1">
            <span>Smallest Size</span>
            <span>Balanced (80%)</span>
            <span>Best Quality</span>
          </div>
        </div>

        <div>
          <label htmlFor="img-format" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
            Output Format
          </label>
          <select
            id="img-format"
            value={outputFormat}
            onChange={(e) => {
              const v = e.target.value as typeof outputFormat;
              setOutputFormat(v);
              if (items.length) recompressAll(quality, v);
            }}
            className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111824] px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
          >
            <option value="original">Keep Original Format</option>
            <option value="image/webp">Convert to WebP (Smallest)</option>
            <option value="image/jpeg">Convert to JPG</option>
            <option value="image/png">Convert to PNG</option>
          </select>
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
          handleFiles(e.dataTransfer.files);
        }}
        className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 sm:p-12 text-center cursor-pointer transition-all ${
          dragActive
            ? 'border-emerald-400 bg-emerald-500/10'
            : 'border-slate-300 dark:border-white/15 hover:border-emerald-500/50 bg-slate-50/50 dark:bg-[#0B111A]/60'
        }`}
      >
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mb-3">
          <UploadCloud className="w-6 h-6" />
        </div>
        <p className="text-sm font-semibold text-slate-900 dark:text-white">
          Drop JPG, PNG, or WebP images here, or click to browse
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Batch upload supported • Processed 100% locally in your browser
        </p>
      </label>

      {/* Results List */}
      {items.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {doneCount} of {items.length} image{items.length > 1 ? 's' : ''} compressed
            </p>
            <div className="flex items-center gap-2">
              {doneCount > 1 && (
                <button
                  type="button"
                  onClick={downloadZip}
                  disabled={zipping}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#34D399] hover:bg-[#10B981] text-[#052E16] text-xs font-semibold transition-colors disabled:opacity-50"
                >
                  {zipping ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Archive className="w-3.5 h-3.5" />}
                  <span>Download All (ZIP)</span>
                </button>
              )}
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.05]"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            {items.map((item) => {
              const savedPct =
                item.compressedBlob && item.file.size > 0
                  ? Math.round(((item.file.size - item.compressedBlob.size) / item.file.size) * 100)
                  : 0;

              return (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-3.5 rounded-xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-[#0B111A]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={item.compressedUrl || item.originalUrl}
                      alt={item.file.name}
                      className="w-12 h-12 rounded-lg object-cover border border-slate-200 dark:border-white/10 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                        {item.file.name}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        <span>{formatBytes(item.file.size)}</span>
                        {item.compressedBlob && (
                          <>
                            <span>→</span>
                            <span className="font-semibold text-emerald-400">
                              {formatBytes(item.compressedBlob.size)}
                            </span>
                            <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[11px] font-semibold">
                              {savedPct >= 0 ? `-${savedPct}%` : `+${Math.abs(savedPct)}%`}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {item.status === 'processing' && (
                      <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
                        <Loader2 className="w-4 h-4 animate-spin" /> Compressing...
                      </span>
                    )}
                    {item.status === 'error' && (
                      <span className="text-xs text-red-400">{item.error || 'Error'}</span>
                    )}
                    {item.status === 'done' && item.compressedUrl && (
                      <a
                        href={item.compressedUrl}
                        download={getDownloadName(item)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#34D399] hover:bg-[#10B981] text-[#052E16] text-xs font-semibold transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {items.length === 0 && (
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <ImageIcon className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Supports JPG, PNG, and WebP. Adjust the slider anytime to re-compress.</span>
        </div>
      )}
    </div>
  );
};
