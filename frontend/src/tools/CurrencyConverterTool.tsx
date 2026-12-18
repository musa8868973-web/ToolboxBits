import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { AlertTriangle, ArrowLeftRight, Loader2, RefreshCw } from 'lucide-react';
import { api } from '../lib/api';

const PINNED_CODES = ['PKR', 'USD', 'EUR', 'GBP', 'AED', 'SAR', 'INR'];

export const CurrencyConverterTool: React.FC = () => {
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('PKR');
  const [amountStr, setAmountStr] = useState('100');

  const amount = Math.max(0, Number(amountStr) || 0);

  const { data: currenciesData, isLoading: loadingCurrencies } = useQuery({
    queryKey: ['currencies'],
    queryFn: () => api.getCurrencies(),
    staleTime: 30 * 60_000,
    retry: 1,
  });

  const {
    data: convertData,
    isFetching: converting,
    error: convertError,
    refetch,
  } = useQuery({
    queryKey: ['convert', from, to, amount],
    queryFn: () => api.convertCurrency(from, to, amount),
    staleTime: 60_000,
    retry: 1,
  });

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  const currencies = currenciesData?.currencies || PINNED_CODES.map((c) => ({ code: c, name: c, pinned: true }));

  const quickAmounts = [1, 10, 50, 100, 500, 1000];

  return (
    <div className="space-y-6">
      {/* Pinned Quick Currencies */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mr-1">Quick To:</span>
        {PINNED_CODES.map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => setTo(code)}
            className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
              to === code
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                : 'bg-slate-50 dark:bg-[#0B111A] border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-slate-300 hover:border-emerald-500/30'
            }`}
          >
            {code}
          </button>
        ))}
      </div>

      {/* Converter Controls */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end p-5 rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-[#0B111A]">
        <div className="md:col-span-3">
          <label htmlFor="curr-amount" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Amount
          </label>
          <input
            id="curr-amount"
            type="number"
            min="0"
            step="any"
            value={amountStr}
            onChange={(e) => setAmountStr(e.target.value)}
            className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111824] px-3.5 py-2.5 text-base font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-400"
          />
        </div>

        <div className="md:col-span-4">
          <label htmlFor="curr-from" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            From
          </label>
          <select
            id="curr-from"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            disabled={loadingCurrencies}
            className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111824] px-3.5 py-2.5 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:border-emerald-400"
          >
            {currencies.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code} — {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-1 flex justify-center">
          <button
            type="button"
            onClick={swap}
            aria-label="Swap currencies"
            className="w-10 h-10 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111824] flex items-center justify-center text-emerald-400 hover:border-emerald-400/50 transition-all active:scale-95"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>
        </div>

        <div className="md:col-span-4">
          <label htmlFor="curr-to" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            To
          </label>
          <select
            id="curr-to"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            disabled={loadingCurrencies}
            className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111824] px-3.5 py-2.5 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:border-emerald-400"
          >
            {currencies.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code} — {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Error State */}
      {convertError && (
        <div className="flex items-center justify-between gap-4 p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-xs text-red-400">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{convertError instanceof Error ? convertError.message : 'Unable to fetch exchange rates.'}</span>
          </div>
          <button
            type="button"
            onClick={() => refetch()}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500/20 text-red-300 font-semibold"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Retry
          </button>
        </div>
      )}

      {/* Result Card */}
      {convertData && (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.06] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {amount.toLocaleString()} {convertData.from} =
              </p>
              <div className="mt-1 flex items-baseline gap-2.5">
                <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
                  {convertData.result.toLocaleString(undefined, { maximumFractionDigits: 4 })}
                </span>
                <span className="text-lg font-bold text-emerald-400">{convertData.to}</span>
                {converting && <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />}
              </div>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                1 {convertData.from} = {convertData.rate.toFixed(6)} {convertData.to}
              </p>
            </div>

            <div className="text-right text-[11px] text-slate-500 dark:text-slate-400">
              <p>Mid-market reference rate</p>
              <p className="mt-0.5">
                Updated: {new Date(convertData.updatedAt).toLocaleString()}
              </p>
              {convertData.stale && (
                <p className="text-amber-400 font-medium mt-0.5">Cached fallback rate</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Quick Conversion Table */}
      {convertData && (
        <div className="rounded-xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-[#0B111A] p-4 sm:p-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Quick {from} to {to} Reference
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
            {quickAmounts.map((q) => (
              <div
                key={q}
                className="rounded-lg border border-slate-200 dark:border-white/[0.06] bg-white dark:bg-[#111824] p-3 text-center"
              >
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {q} {from}
                </div>
                <div className="text-sm font-bold text-emerald-400 mt-1">
                  {(q * convertData.rate).toLocaleString(undefined, { maximumFractionDigits: 2 })} {to}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
