import React, { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, QrCode } from 'lucide-react';

type QrMode = 'url' | 'text' | 'wifi' | 'phone' | 'email' | 'sms';

export const QrCodeGeneratorTool: React.FC = () => {
  const [mode, setMode] = useState<QrMode>('url');
  const [urlValue, setUrlValue] = useState('https://toolboxbits.com');
  const [textValue, setTextValue] = useState('Hello from ToolboxBits!');
  const [wifiSsid, setWifiSsid] = useState('MyNetwork');
  const [wifiPass, setWifiPass] = useState('');
  const [wifiEnc, setWifiEnc] = useState<'WPA' | 'WEP' | 'nopass'>('WPA');
  const [phoneValue, setPhoneValue] = useState('+1234567890');
  const [emailTo, setEmailTo] = useState('hello@example.com');
  const [emailSubject, setEmailSubject] = useState('');
  const [smsPhone, setSmsPhone] = useState('+1234567890');
  const [smsBody, setSmsBody] = useState('');

  const [fgColor, setFgColor] = useState('#0F172A');
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [size, setSize] = useState(280);
  const [ecc, setEcc] = useState<'L' | 'M' | 'Q' | 'H'>('M');

  const [pngUrl, setPngUrl] = useState('');
  const [svgMarkup, setSvgMarkup] = useState('');
  const [copiedSvg, setCopiedSvg] = useState(false);

  const payload = useMemo(() => {
    switch (mode) {
      case 'url':
        return urlValue.trim() || 'https://toolboxbits.com';
      case 'text':
        return textValue || ' ';
      case 'wifi':
        return `WIFI:T:${wifiEnc};S:${wifiSsid};P:${wifiPass};;`;
      case 'phone':
        return `tel:${phoneValue.trim()}`;
      case 'email':
        return `mailto:${emailTo.trim()}${emailSubject ? `?subject=${encodeURIComponent(emailSubject)}` : ''}`;
      case 'sms':
        return `SMSTO:${smsPhone.trim()}:${smsBody}`;
      default:
        return 'https://toolboxbits.com';
    }
  }, [mode, urlValue, textValue, wifiEnc, wifiSsid, wifiPass, phoneValue, emailTo, emailSubject, smsPhone, smsBody]);

  useEffect(() => {
    let active = true;
    const opts = {
      width: size,
      margin: 2,
      errorCorrectionLevel: ecc,
      color: { dark: fgColor, light: bgColor },
    };

    QRCode.toDataURL(payload, opts)
      .then((u) => {
        if (active) setPngUrl(u);
      })
      .catch(() => undefined);

    QRCode.toString(payload, { ...opts, type: 'svg' })
      .then((s) => {
        if (active) setSvgMarkup(s);
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, [payload, size, ecc, fgColor, bgColor]);

  const downloadSvg = () => {
    if (!svgMarkup) return;
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'toolboxbits-qrcode.svg';
    a.click();
    URL.revokeObjectURL(url);
  };

  const copySvg = async () => {
    if (!svgMarkup) return;
    await navigator.clipboard.writeText(svgMarkup);
    setCopiedSvg(true);
    setTimeout(() => setCopiedSvg(false), 2000);
  };

  const modes: { id: QrMode; label: string }[] = [
    { id: 'url', label: 'URL' },
    { id: 'wifi', label: 'WiFi' },
    { id: 'text', label: 'Text' },
    { id: 'phone', label: 'Phone' },
    { id: 'email', label: 'Email' },
    { id: 'sms', label: 'SMS' },
  ];

  const inputClass =
    'w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B111A] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-indigo-500';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Form & Customization */}
      <div className="lg:col-span-7 space-y-6">
        <div className="flex flex-wrap gap-2">
          {modes.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                mode === m.id
                  ? 'bg-indigo-500 text-white border-indigo-500 shadow-[0_0_16px_rgba(99,102,241,0.3)]'
                  : 'bg-slate-50 dark:bg-[#0B111A] border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-indigo-500/40'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Mode Inputs */}
        <div className="space-y-4">
          {mode === 'url' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Website URL
              </label>
              <input
                type="url"
                value={urlValue}
                onChange={(e) => setUrlValue(e.target.value)}
                placeholder="https://example.com"
                className={inputClass}
              />
            </div>
          )}

          {mode === 'text' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Plain Text
              </label>
              <textarea
                rows={4}
                value={textValue}
                onChange={(e) => setTextValue(e.target.value)}
                placeholder="Enter text..."
                className={inputClass}
              />
            </div>
          )}

          {mode === 'wifi' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Network Name (SSID)
                </label>
                <input
                  type="text"
                  value={wifiSsid}
                  onChange={(e) => setWifiSsid(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Password
                </label>
                <input
                  type="text"
                  value={wifiPass}
                  onChange={(e) => setWifiPass(e.target.value)}
                  placeholder="Optional"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Security
                </label>
                <select
                  value={wifiEnc}
                  onChange={(e) => setWifiEnc(e.target.value as typeof wifiEnc)}
                  className={inputClass}
                >
                  <option value="WPA">WPA / WPA2</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">None (Open)</option>
                </select>
              </div>
            </div>
          )}

          {mode === 'phone' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Phone Number
              </label>
              <input
                type="tel"
                value={phoneValue}
                onChange={(e) => setPhoneValue(e.target.value)}
                className={inputClass}
              />
            </div>
          )}

          {mode === 'email' && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={emailTo}
                  onChange={(e) => setEmailTo(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Subject (Optional)
                </label>
                <input
                  type="text"
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {mode === 'sms' && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={smsPhone}
                  onChange={(e) => setSmsPhone(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Message
                </label>
                <input
                  type="text"
                  value={smsBody}
                  onChange={(e) => setSmsBody(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          )}
        </div>

        {/* Customization */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl border border-slate-200 dark:border-white/[0.06] bg-slate-50 dark:bg-[#0B111A]">
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
              Foreground
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={fgColor}
                onChange={(e) => setFgColor(e.target.value)}
                className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent"
              />
              <span className="text-xs font-mono text-slate-600 dark:text-slate-300">{fgColor}</span>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
              Background
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent"
              />
              <span className="text-xs font-mono text-slate-600 dark:text-slate-300">{bgColor}</span>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
              Size ({size}px)
            </label>
            <input
              type="range"
              min={160}
              max={512}
              step={16}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-full tb-slider mt-2"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
              Error Correction
            </label>
            <select
              value={ecc}
              onChange={(e) => setEcc(e.target.value as typeof ecc)}
              className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111824] px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
            >
              <option value="L">L (7%)</option>
              <option value="M">M (15%)</option>
              <option value="Q">Q (25%)</option>
              <option value="H">H (30%)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Right: Preview & Download */}
      <div className="lg:col-span-5 flex flex-col items-center p-6 rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-[#0B111A]">
        <div className="p-4 rounded-2xl bg-white shadow-lg border border-slate-200">
          {pngUrl ? (
            <img src={pngUrl} alt="Generated QR Code" className="w-56 h-56 object-contain" />
          ) : (
            <div className="w-56 h-56 flex items-center justify-center text-slate-400">
              <QrCode className="w-12 h-12" />
            </div>
          )}
        </div>

        <div className="mt-6 w-full grid grid-cols-2 gap-2.5">
          <a
            href={pngUrl || '#'}
            download="toolboxbits-qrcode.png"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#6366F1] hover:bg-[#4F46E5] text-white text-xs font-semibold transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PNG</span>
          </a>

          <button
            type="button"
            onClick={downloadSvg}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-indigo-500/40 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 text-xs font-semibold transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download SVG</span>
          </button>
        </div>

        <button
          type="button"
          onClick={copySvg}
          className="mt-2.5 w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.05] transition-colors"
        >
          {copiedSvg ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copiedSvg ? 'SVG Copied!' : 'Copy SVG Code'}</span>
        </button>
      </div>
    </div>
  );
};
