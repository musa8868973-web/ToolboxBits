import React, { useMemo, useState } from 'react';
import { Cake, Calendar, Clock } from 'lucide-react';

function toInputDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function parseLocalDate(str: string): Date | null {
  if (!str) return null;
  const [y, m, d] = str.split('-').map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d);
}

export const AgeCalculatorTool: React.FC = () => {
  const todayStr = useMemo(() => toInputDate(new Date()), []);
  const [dob, setDob] = useState('2000-01-15');
  const [targetDate, setTargetDate] = useState(todayStr);

  const result = useMemo(() => {
    const birth = parseLocalDate(dob);
    const target = parseLocalDate(targetDate);
    if (!birth || !target) return { error: 'Please enter valid dates.' };
    if (birth > target) return { error: 'Date of birth cannot be after the target date.' };

    let years = target.getFullYear() - birth.getFullYear();
    let months = target.getMonth() - birth.getMonth();
    let days = target.getDate() - birth.getDate();

    if (days < 0) {
      const prevMonthLastDay = new Date(target.getFullYear(), target.getMonth(), 0).getDate();
      days += prevMonthLastDay;
      months -= 1;
    }
    if (months < 0) {
      months += 12;
      years -= 1;
    }

    const msDiff = target.getTime() - birth.getTime();
    const totalDays = Math.floor(msDiff / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;

    // Next birthday relative to target date
    let nextBday = new Date(target.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBday <= target) {
      nextBday = new Date(target.getFullYear() + 1, birth.getMonth(), birth.getDate());
    }
    const daysUntilBday = Math.ceil((nextBday.getTime() - target.getTime()) / (1000 * 60 * 60 * 24));
    const nextBdayWeekday = nextBday.toLocaleDateString('en-US', { weekday: 'long' });

    return {
      error: null,
      years,
      months,
      days,
      totalMonths,
      totalWeeks,
      totalDays,
      totalHours,
      totalMinutes,
      daysUntilBday,
      nextBdayWeekday,
      isBirthdayToday: target.getMonth() === birth.getMonth() && target.getDate() === birth.getDate(),
    };
  }, [dob, targetDate]);

  return (
    <div className="space-y-6">
      {/* Date Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-slate-200 dark:border-white/[0.06] bg-slate-50 dark:bg-[#0B111A]">
        <div>
          <label htmlFor="dob-input" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Date of Birth
          </label>
          <input
            id="dob-input"
            type="date"
            value={dob}
            max={targetDate}
            onChange={(e) => setDob(e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111824] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-amber-400"
          />
        </div>

        <div>
          <label htmlFor="target-input" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Age at Date
          </label>
          <input
            id="target-input"
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111824] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-amber-400"
          />
        </div>
      </div>

      {result.error ? (
        <div className="p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-xs text-red-400">
          {result.error}
        </div>
      ) : (
        <>
          {/* Primary Result + Next Birthday */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-7 rounded-2xl border border-amber-500/30 bg-amber-500/[0.06] p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-3">
                <Calendar className="w-4 h-4" />
                <span>Exact Age</span>
              </div>
              <div className="flex flex-wrap items-baseline gap-4 sm:gap-6">
                <div>
                  <span className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white">
                    {result.years}
                  </span>
                  <span className="ml-1.5 text-sm font-medium text-slate-500 dark:text-slate-400">Years</span>
                </div>
                <div>
                  <span className="text-3xl sm:text-4xl font-bold text-amber-400">
                    {result.months}
                  </span>
                  <span className="ml-1.5 text-sm font-medium text-slate-500 dark:text-slate-400">Months</span>
                </div>
                <div>
                  <span className="text-3xl sm:text-4xl font-bold text-amber-400">
                    {result.days}
                  </span>
                  <span className="ml-1.5 text-sm font-medium text-slate-500 dark:text-slate-400">Days</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-[#0B111A] p-6 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-2">
                <Cake className="w-4 h-4" />
                <span>Next Birthday</span>
              </div>
              {result.isBirthdayToday ? (
                <p className="text-lg font-bold text-emerald-400">Happy Birthday! 🎉</p>
              ) : (
                <>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {result.daysUntilBday} days left
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Falls on a <strong className="text-slate-700 dark:text-slate-200">{result.nextBdayWeekday}</strong>
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Lifetime Breakdown */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              { label: 'Total Months', value: (result.totalMonths ?? 0).toLocaleString() },
              { label: 'Total Weeks', value: (result.totalWeeks ?? 0).toLocaleString() },
              { label: 'Total Days', value: (result.totalDays ?? 0).toLocaleString() },
              { label: 'Total Hours', value: (result.totalHours ?? 0).toLocaleString() },
              { label: 'Total Minutes', value: (result.totalMinutes ?? 0).toLocaleString() },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-[#0B111A] p-4"
              >
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  <Clock className="w-3 h-3 text-amber-400" />
                  <span>{stat.label}</span>
                </div>
                <div className="mt-1.5 text-lg font-bold text-slate-900 dark:text-white">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
