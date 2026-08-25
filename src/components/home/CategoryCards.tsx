import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useUserJourney } from '../../context/UserJourneyContext';
import { SchemePurpose } from '../../types/scheme';
import { Store, TrendingUp, GraduationCap, Wrench, Coins, ArrowUpRight } from 'lucide-react';

export const CategoryCards: React.FC = () => {
  const { t } = useLanguage();
  const { updateProfile, setActiveView } = useUserJourney();

  const categories: {
    purpose: SchemePurpose;
    icon: React.ReactNode;
    title: string;
    description: string;
    schemesCount: number;
    colorClasses: {
      bg: string;
      iconBg: string;
      text: string;
      border: string;
    };
  }[] = [
    {
      purpose: 'start_business',
      icon: <Store className="w-6 h-6 text-blue-600" />,
      title: t.categories.startBusiness,
      description: 'Concessional seed capital and term loans for new ventures.',
      schemesCount: 5,
      colorClasses: {
        bg: 'hover:bg-blue-50/50',
        iconBg: 'bg-blue-100',
        text: 'text-blue-900',
        border: 'hover:border-blue-300',
      }
    },
    {
      purpose: 'expand_business',
      icon: <TrendingUp className="w-6 h-6 text-emerald-600" />,
      title: t.categories.expandBusiness,
      description: 'Scale-up finance, working capital, and enterprise expansion.',
      schemesCount: 4,
      colorClasses: {
        bg: 'hover:bg-emerald-50/50',
        iconBg: 'bg-emerald-100',
        text: 'text-emerald-900',
        border: 'hover:border-emerald-300',
      }
    },
    {
      purpose: 'education',
      icon: <GraduationCap className="w-6 h-6 text-indigo-600" />,
      title: t.categories.education,
      description: 'Concessional higher education & professional skill funding.',
      schemesCount: 2,
      colorClasses: {
        bg: 'hover:bg-indigo-50/50',
        iconBg: 'bg-indigo-100',
        text: 'text-indigo-900',
        border: 'hover:border-indigo-300',
      }
    },
    {
      purpose: 'buy_equipment',
      icon: <Wrench className="w-6 h-6 text-amber-600" />,
      title: t.categories.equipment,
      description: 'Machinery grants, toolkit vouchers & tool upgrades.',
      schemesCount: 4,
      colorClasses: {
        bg: 'hover:bg-amber-50/50',
        iconBg: 'bg-amber-100',
        text: 'text-amber-900',
        border: 'hover:border-amber-300',
      }
    },
    {
      purpose: 'working_capital',
      icon: <Coins className="w-6 h-6 text-purple-600" />,
      title: t.categories.financialAssistance,
      description: 'Micro-credit facilities and interest subventions.',
      schemesCount: 6,
      colorClasses: {
        bg: 'hover:bg-purple-50/50',
        iconBg: 'bg-purple-100',
        text: 'text-purple-900',
        border: 'hover:border-purple-300',
      }
    },
  ];

  const handleCategoryClick = (purpose: SchemePurpose) => {
    updateProfile({ purpose });
    setActiveView('finder');
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-1">
        <h3 className="text-xl sm:text-2xl font-black text-navy-900">
          {t.hero.categoryHelpTitle}
        </h3>
        <p className="text-sm text-slate-500">
          Select a category to pre-filter matching welfare programs and guidelines
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {categories.map((cat, idx) => (
          <div
            key={idx}
            onClick={() => handleCategoryClick(cat.purpose)}
            className={`group bg-white p-5 rounded-2xl border border-slate-200 shadow-card hover:shadow-card-hover transition-all duration-200 cursor-pointer flex flex-col justify-between ${cat.colorClasses.bg} ${cat.colorClasses.border}`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${cat.colorClasses.iconBg} group-hover:scale-110 transition-transform`}>
                  {cat.icon}
                </div>
                <ArrowUpRight className="w-5 h-5 text-slate-300 group-hover:text-blue-600 transition-colors" />
              </div>

              <div>
                <h4 className="font-bold text-base text-navy-900 group-hover:text-blue-600 transition-colors">
                  {cat.title}
                </h4>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                  {cat.description}
                </p>
              </div>
            </div>

            <div className="pt-4 mt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-400">
              <span>{cat.schemesCount} Active Schemes</span>
              <span className="text-blue-600 group-hover:underline">Explore →</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
