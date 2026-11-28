import React from 'react';
import { AlertTriangle, Stethoscope } from 'lucide-react';
import { useSettings } from '../hooks/useSettings';

interface HealthDisclaimerProps {
  className?: string;
}

export const HealthDisclaimer: React.FC<HealthDisclaimerProps> = ({ className = '' }) => {
  const { language } = useSettings();

  const disclaimerText = {
    en: {
      title: 'Health & Medical Educational Disclaimer',
      body: 'Educational information only. This is not medical advice. Consult a qualified doctor or healthcare specialist for any medical condition, diagnosis, treatment, or health decision.',
    },
    ur: {
      title: 'طبی و صحتی معلوماتی انتباہ',
      body: 'یہ معلومات محض تعلیمی اور معلوماتی تحقیق کے لیے ہیں۔ یہ کوئی طبی مشورہ نہیں ہے۔ کسی بھی بیماری، تشخیص یا علاج کے لیے ہمیشہ کسی مستند ڈاکٹر سے رجوع کریں۔',
    },
    ar: {
      title: 'إخلاء مسؤولية طبي وتعليمي',
      body: 'معلومات تعليمية وتوثيقية فقط. هذه ليست نصيحة طبية. استشر طبيباً أو أخصائياً مؤهلاً لأي قرار صحي أو علاج طبي.',
    },
  };

  const current =
    language === 'ur'
      ? disclaimerText.ur
      : language === 'ar'
      ? disclaimerText.ar
      : disclaimerText.en;

  const isRtl = language === 'ur' || language === 'ar';

  return (
    <div
      role="alert"
      className={`rounded-2xl border border-rose-500/30 bg-rose-500/10 dark:bg-rose-950/30 p-4 text-rose-900 dark:text-rose-200 transition-colors shadow-xs ${className}`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-xl bg-rose-500/20 text-rose-700 dark:text-rose-300 shrink-0">
          <Stethoscope className="w-5 h-5" />
        </div>
        <div className="space-y-1 min-w-0 flex-1">
          <div className="flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider text-rose-800 dark:text-rose-300">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span>{current.title}</span>
          </div>
          <p
            className={`text-xs sm:text-sm text-rose-800/90 dark:text-rose-200/90 leading-relaxed ${
              language === 'ur' ? 'font-urdu text-sm leading-loose' : ''
            }`}
          >
            {current.body}
          </p>
        </div>
      </div>
    </div>
  );
};
