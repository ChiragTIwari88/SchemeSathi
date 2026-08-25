import React, { useState } from 'react';
import { useUserJourney } from '../../context/UserJourneyContext';
import { SchemePurpose, BeneficiaryCategory } from '../../types/scheme';
import { ProgressBar } from '../common/ProgressBar';
import { AIAnalysisLoading } from './AIAnalysisLoading';
import { 
  Store, 
  TrendingUp, 
  GraduationCap, 
  Wrench, 
  HelpCircle, 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  Sparkles,
  IndianRupee,
  MapPin,
  UserCheck,
  Briefcase
} from 'lucide-react';

export const StepWizard: React.FC = () => {
  const { profile, updateProfile, isAnalyzing, triggerAIAnalysisAndNavigate, setActiveView } = useUserJourney();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 7;

  if (isAnalyzing) {
    return <AIAnalysisLoading />;
  }

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 100, behavior: 'smooth' });
    } else {
      triggerAIAnalysisAndNavigate();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 100, behavior: 'smooth' });
    } else {
      setActiveView('home');
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-4 sm:px-6">
      
      {/* Wizard Container */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-elevated space-y-8">
        
        {/* Progress Header */}
        <div className="space-y-3 pb-6 border-b border-slate-100">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Scheme Finder Questionnaire
            </span>
            <span className="text-xs font-semibold text-slate-500">
              Step {currentStep} of {totalSteps}
            </span>
          </div>
          <ProgressBar currentStep={currentStep} totalSteps={totalSteps} showPercent={false} />
        </div>

        {/* Step 1: Purpose */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-1">
              <h2 className="text-2xl font-black text-navy-900">
                What do you need financial assistance for?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Select your primary requirement so we can match targeted welfare programs.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                { id: 'start_business', title: 'Start a business', icon: <Store className="w-5 h-5 text-blue-600" />, desc: 'Setting up a new enterprise, tailoring shop, dairy or store' },
                { id: 'expand_business', title: 'Expand a business', icon: <TrendingUp className="w-5 h-5 text-emerald-600" />, desc: 'Expanding production capacity, inventory or hiring staff' },
                { id: 'education', title: 'Education', icon: <GraduationCap className="w-5 h-5 text-indigo-600" />, desc: 'Concessional loans for higher technical & professional degrees' },
                { id: 'buy_equipment', title: 'Buy equipment / tools', icon: <Wrench className="w-5 h-5 text-amber-600" />, desc: 'Modern tools, electric machinery or artisan toolkit' },
                { id: 'other', title: 'Other assistance', icon: <HelpCircle className="w-5 h-5 text-purple-600" />, desc: 'Working capital, general self-employment support' },
              ].map((item) => {
                const isSelected = profile.purpose === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => updateProfile({ purpose: item.id as SchemePurpose })}
                    className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-start gap-3.5 ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/70 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="p-2.5 rounded-xl bg-white shadow-xs shrink-0 mt-0.5">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-navy-900 text-sm">{item.title}</h4>
                        {isSelected && <Check className="w-4 h-4 text-blue-600" />}
                      </div>
                      <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 2: Funding Amount */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-1">
              <h2 className="text-2xl font-black text-navy-900">
                How much funding do you need?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Choose a pre-set amount card or specify a custom loan requirement.
              </p>
            </div>

            {/* Selectable Amount Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {[
                { label: '₹50,000', value: 50000 },
                { label: '₹1 Lakh', value: 100000 },
                { label: '₹1.2 Lakh', value: 120000, sub: 'Popular (Rahul)' },
                { label: '₹2 Lakh', value: 200000 },
                { label: '₹5 Lakh', value: 500000 },
              ].map((card) => {
                const isSelected = profile.fundingNeeded === card.value;
                return (
                  <button
                    key={card.value}
                    type="button"
                    onClick={() => updateProfile({ fundingNeeded: card.value })}
                    className={`p-4 rounded-xl border-2 text-center transition-all ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/80 text-blue-900 font-bold shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    <span className="text-base font-black block">{card.label}</span>
                    {card.sub && <span className="text-[10px] text-blue-600 font-medium block mt-0.5">{card.sub}</span>}
                  </button>
                );
              })}
            </div>

            {/* Custom Amount Input & Slider */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 uppercase">
                  Custom Required Amount:
                </label>
                <span className="text-xl font-black text-navy-900 bg-white px-4 py-1.5 rounded-lg border border-slate-200">
                  ₹{(profile.fundingNeeded).toLocaleString('en-IN')}
                </span>
              </div>

              <input
                type="range"
                min="20000"
                max="5000000"
                step="10000"
                value={profile.fundingNeeded}
                onChange={(e) => updateProfile({ fundingNeeded: Number(e.target.value) })}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-semibold">
                <span>₹20,000 (Micro Credit)</span>
                <span>₹10 Lakh (MUDRA/SCA)</span>
                <span>₹50 Lakh (PMEGP)</span>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Annual Family Income */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-1">
              <h2 className="text-2xl font-black text-navy-900">
                Annual family income?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Government concessional corporations (NSFDC, NBCFDC) have statutory ceilings (e.g. up to ₹3.00 Lakh p.a.).
              </p>
            </div>

            {/* Slab Guidance Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { label: 'Below ₹1.5 Lakh', value: 140000, desc: 'Priority Concessional Tier (Full Subsidies)' },
                { label: '₹1.5L - ₹3.0 Lakh', value: 280000, desc: 'Standard SCA Threshold (NSFDC Eligible)', popular: true },
                { label: 'Above ₹3.0 Lakh', value: 450000, desc: 'Eligible for PMEGP, Stand-Up India & MUDRA' },
              ].map((slab) => {
                const isSelected = profile.annualFamilyIncome === slab.value;
                return (
                  <button
                    key={slab.value}
                    type="button"
                    onClick={() => updateProfile({ annualFamilyIncome: slab.value })}
                    className={`p-4 rounded-xl border-2 text-left transition-all relative ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/80 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    {slab.popular && (
                      <span className="absolute -top-2.5 right-3 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Rahul Profile
                      </span>
                    )}
                    <span className="text-sm font-black text-navy-900 block">{slab.label}</span>
                    <span className="text-xs text-slate-500 mt-1 block">{slab.desc}</span>
                  </button>
                );
              })}
            </div>

            {/* Precise Income Input */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
              <label className="text-xs font-bold text-slate-700 uppercase block">
                Exact Annual Household Income (₹):
              </label>
              <div className="relative">
                <IndianRupee className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="number"
                  value={profile.annualFamilyIncome}
                  onChange={(e) => updateProfile({ annualFamilyIncome: Number(e.target.value) })}
                  className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-xl font-bold text-slate-800 text-base focus:border-blue-600 focus:outline-hidden"
                />
              </div>
              <p className="text-[11px] text-slate-500">
                Tip: As certified by your local Tehsildar or Revenue Officer in the Income Certificate.
              </p>
            </div>
          </div>
        )}

        {/* Step 4: Beneficiary Category */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-1">
              <h2 className="text-2xl font-black text-navy-900">
                Beneficiary category?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Select your recognized social community for dedicated statutory development corporation schemes.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { id: 'SC', label: 'Scheduled Caste (SC)', desc: 'NSFDC & MPBCDC Corp' },
                { id: 'ST', label: 'Scheduled Tribe (ST)', desc: 'NSTFDC & Tribal Corp' },
                { id: 'OBC', label: 'Other Backward Class', desc: 'NBCFDC Corp Schemes' },
                { id: 'Traditional Artisan', label: 'Traditional Artisan', desc: 'PM Vishwakarma Scheme' },
                { id: 'Women', label: 'Women Entrepreneur', desc: 'Special 35% Subsidies' },
                { id: 'Divyangjan', label: 'Divyangjan (PWD)', desc: 'NHFDC Special Credit' },
                { id: 'Minority', label: 'Minority Community', desc: 'NMDFC Concessional loans' },
                { id: 'Safai Karamchari', label: 'Safai Karamchari', desc: 'NSKFDC Rehabilitation' },
                { id: 'General/EWS', label: 'General / EWS', desc: 'PMEGP & PMMY MUDRA' },
              ].map((cat) => {
                const isSelected = profile.category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => updateProfile({ category: cat.id as BeneficiaryCategory })}
                    className={`p-3.5 rounded-xl border-2 text-left transition-all ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/80 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-navy-900">{cat.label}</span>
                      {isSelected && <Check className="w-4 h-4 text-blue-600" />}
                    </div>
                    <span className="text-[11px] text-slate-500 block mt-0.5">{cat.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 5: State & District */}
        {currentStep === 5 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-1">
              <h2 className="text-2xl font-black text-navy-900">
                Location (State & District)
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Helps locate authorized State Channelising Agency (SCA) district offices and lead bank branches.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase">State</label>
                <select
                  value={profile.state}
                  onChange={(e) => updateProfile({ state: e.target.value })}
                  className="w-full p-3 bg-white border border-slate-300 rounded-xl font-semibold text-slate-800 text-sm focus:border-blue-600 focus:outline-hidden"
                >
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Gujarat">Gujarat</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Madhya Pradesh">Madhya Pradesh</option>
                  <option value="Uttar Pradesh">Uttar Pradesh</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase">District</label>
                <select
                  value={profile.district}
                  onChange={(e) => updateProfile({ district: e.target.value })}
                  className="w-full p-3 bg-white border border-slate-300 rounded-xl font-semibold text-slate-800 text-sm focus:border-blue-600 focus:outline-hidden"
                >
                  <option value="Nashik">Nashik (Primary Demo Center)</option>
                  <option value="Pune">Pune</option>
                  <option value="Mumbai">Mumbai Suburban</option>
                  <option value="Nagpur">Nagpur</option>
                  <option value="Chhatrapati Sambhajinagar">Chhatrapati Sambhajinagar</option>
                </select>
              </div>
            </div>

            <div className="bg-blue-50/70 p-4 rounded-xl border border-blue-200 text-xs text-blue-900 flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <span>
                Selected location: <strong>{profile.district}, {profile.state}</strong>. Authorized partners include MPBCDC District Office (CBS Nashik) and Bank of Maharashtra Lead Bank.
              </span>
            </div>
          </div>
        )}

        {/* Step 6: Age, Gender & Social Demographics */}
        {currentStep === 6 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-1">
              <h2 className="text-2xl font-black text-navy-900">
                Personal & Demographic Profile
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Age and special categories unlock extra interest rebates and female entrepreneur incentives.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase">Gender</label>
                <select
                  value={profile.gender}
                  onChange={(e) => updateProfile({ gender: e.target.value as any })}
                  className="w-full p-3 bg-white border border-slate-300 rounded-xl font-semibold text-slate-800 text-sm focus:border-blue-600 focus:outline-hidden"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female (Eligible for Mahila Samriddhi)</option>
                  <option value="Other">Other / Transgender</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase">Age (Years)</label>
                <input
                  type="number"
                  value={profile.age}
                  onChange={(e) => updateProfile({ age: Number(e.target.value) })}
                  className="w-full p-3 bg-white border border-slate-300 rounded-xl font-semibold text-slate-800 text-sm focus:border-blue-600 focus:outline-hidden"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase">Education Level</label>
                <select
                  value={profile.educationLevel}
                  onChange={(e) => updateProfile({ educationLevel: e.target.value as any })}
                  className="w-full p-3 bg-white border border-slate-300 rounded-xl font-semibold text-slate-800 text-sm focus:border-blue-600 focus:outline-hidden"
                >
                  <option value="Below 8th">Below 8th Standard</option>
                  <option value="10th Pass">10th Standard Pass</option>
                  <option value="12th Pass">12th Standard Pass</option>
                  <option value="Graduate/Diploma">Graduate / ITI Diploma</option>
                  <option value="Post Graduate">Post Graduate</option>
                </select>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={profile.hasPriorExperience || true}
                  onChange={(e) => updateProfile({ hasPriorExperience: e.target.checked })}
                  className="w-4 h-4 rounded text-blue-600"
                />
                <span>I have prior work experience or vocational training in my proposed trade</span>
              </label>
            </div>
          </div>
        )}

        {/* Step 7: Trade / Sector Details */}
        {currentStep === 7 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-1">
              <h2 className="text-2xl font-black text-navy-900">
                Proposed Business / Trade Specifics
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Final step: What trade or business activity will you pursue with this loan?
              </p>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-700 uppercase block">
                Trade Name / Business Type
              </label>
              <input
                type="text"
                value={profile.businessType || 'Tailoring & Garment Manufacturing'}
                onChange={(e) => updateProfile({ businessType: e.target.value })}
                placeholder="e.g. Tailoring Shop, Dairy Unit, Mobile Repair, Grocery"
                className="w-full p-3.5 bg-white border border-slate-300 rounded-xl font-semibold text-slate-800 text-sm focus:border-blue-600 focus:outline-hidden"
              />
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-700 uppercase block">
                Brief requirement description (Optional)
              </label>
              <textarea
                rows={2}
                value={profile.purposeDescription || 'I need ₹1.2 lakh to start a tailoring business in Nashik.'}
                onChange={(e) => updateProfile({ purposeDescription: e.target.value })}
                className="w-full p-3 bg-white border border-slate-300 rounded-xl text-slate-800 text-xs focus:border-blue-600 focus:outline-hidden"
              />
            </div>

            <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl text-xs text-emerald-900 flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                All 7 questions complete! Click <strong>"Evaluate My Eligibility"</strong> to run the AI matching engine across government welfare guidelines.
              </span>
            </div>
          </div>
        )}

        {/* Wizard Footer Navigation Buttons */}
        <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
          <button
            type="button"
            onClick={handleBack}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:text-navy-900 hover:bg-slate-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{currentStep === 1 ? 'Cancel' : 'Previous Step'}</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-md hover:shadow-lg transition-all active:scale-95"
          >
            <span>{currentStep === totalSteps ? 'Evaluate My Eligibility' : 'Continue'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
