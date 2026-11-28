import React, { useState } from 'react';
import { CheckCircle2, Award, Microscope, Info, X } from 'lucide-react';
import { ScienceStatus } from '../types';

interface StatusBadgeProps {
  status: ScienceStatus;
  showTooltip?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, showTooltip = true }) => {
  const [open, setOpen] = useState(false);

  const config = {
    established: {
      labelEn: 'Established Fact',
      labelUr: 'مسلّمہ سائنسی حقیقت',
      labelAr: 'حقيقة علمية ثابتة',
      descEn: 'Empirically proven physical law or directly observed natural phenomenon verified by universal scientific consensus.',
      descUr: 'تجرباتی طور پر ثابت شدہ قانونِ فطرت یا براہِ راست مشاہدہ جس پر عالمگیر سائنسی اتفاقِ رائے قائم ہے۔',
      badgeClass: 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800/60',
      icon: <CheckCircle2 className="w-3.5 h-3.5" />,
    },
    'accepted-theory': {
      labelEn: 'Accepted Theory',
      labelUr: 'مقبول سائنسی نظریہ',
      labelAr: 'نظرية علمية مقبولة',
      descEn: 'Prevailing cosmological or physical theoretical model strongly supported by vast observational evidence (e.g. Lambda-CDM).',
      descUr: 'موجودہ دور کا غالب فلکیاتی یا طبیعیاتی ماڈل جو ٹھوس مشاہداتی شواہد سے تائید یافتہ ہے لیکن حتمی مطلق قانون نہیں۔',
      badgeClass: 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800/60',
      icon: <Award className="w-3.5 h-3.5" />,
    },
    'active-research': {
      labelEn: 'Active Research',
      labelUr: 'زیرِ تحقیق سائنسی موضوع',
      labelAr: 'بحث علمي نشط',
      descEn: 'Ongoing scientific exploration with active hypothesis testing, evolving data, and multiple academic perspectives.',
      descUr: 'ایک ایسا موضوع جس پر سائنسدان فی الوقت تحقیق کر رہے ہیں اور نئے شواہد سامنے آ رہے ہیں۔',
      badgeClass: 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700',
      icon: <Microscope className="w-3.5 h-3.5" />,
    },
  }[status];

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border transition-all hover:scale-105 ${config.badgeClass}`}
        title="Click to view scientific status definition"
        aria-label={`Scientific Status: ${config.labelEn}`}
      >
        {config.icon}
        <span>{config.labelEn}</span>
        {showTooltip && <Info className="w-3 h-3 opacity-60 ml-0.5" />}
      </button>

      {/* Offline Explainer Popover */}
      {open && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute left-0 sm:left-auto top-full mt-2 z-50 w-72 sm:w-80 p-4 rounded-2xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-xl space-y-2.5 text-xs animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-1.5 border-b border-border-light dark:border-border-dark">
              <div className="flex items-center gap-1.5 font-bold text-text-light dark:text-text-dark">
                {config.icon}
                <span>{config.labelEn}</span>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="p-1 rounded-md text-text-mutedLight dark:text-text-mutedDark hover:text-text-light"
                aria-label="Close explainer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="text-text-light dark:text-text-dark leading-relaxed font-sans">
              {config.descEn}
            </p>

            <div className="pt-1.5 border-t border-border-light dark:border-border-dark" dir="rtl">
              <span className="font-urdu text-[11px] font-bold text-brand-green dark:text-emerald-400 block pb-0.5">
                {config.labelUr}
              </span>
              <p className="font-urdu text-text-mutedLight dark:text-text-mutedDark text-[11px]">
                {config.descUr}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
