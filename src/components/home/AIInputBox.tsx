import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useUserJourney } from '../../context/UserJourneyContext';
import { Mic, ArrowRight, Sparkles, Volume2, CornerDownLeft } from 'lucide-react';

export const AIInputBox: React.FC = () => {
  const { t } = useLanguage();
  const { profile, updateProfile, triggerAIAnalysisAndNavigate } = useUserJourney();
  const [inputText, setInputText] = useState(
    profile.purposeDescription || 'I need ₹1.2 lakh to start a tailoring business in Nashik.'
  );
  const [isListening, setIsListening] = useState(false);

  const samplePrompts = [
    { label: 'Tailoring Shop (₹1.2L)', text: 'I need ₹1.2 lakh to start a tailoring business in Nashik.' },
    { label: 'Dairy Farm (₹18L)', text: 'I need ₹18 lakh to set up a commercial dairy and milk chilling center.' },
    { label: 'B.Tech Education (₹4L)', text: 'I need ₹4 lakh education loan for B.Tech engineering course fees.' },
    { label: 'Artisan Loom Modernization', text: 'I need ₹80,000 for loom modernization and raw materials for weaving.' },
    { label: 'Car Repair Workshop (₹3.5L)', text: 'I need ₹3.5 lakh to purchase diagnostic equipment for my car garage.' },
  ];

  const handleMicClick = () => {
    setIsListening(true);
    // Simulate natural speech recognition
    setTimeout(() => {
      setInputText('I need ₹1.2 lakh to start a tailoring business in Nashik.');
      setIsListening(false);
    }, 1800);
  };

  const handlePromptSelect = (text: string) => {
    setInputText(text);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    // Parse input text to update profile intelligently
    const textLower = inputText.toLowerCase();
    let newFunding = profile.fundingNeeded;
    if (textLower.includes('1.2') || textLower.includes('1,20,000') || textLower.includes('1.2 lakh')) newFunding = 120000;
    else if (textLower.includes('18') || textLower.includes('18 lakh')) newFunding = 1800000;
    else if (textLower.includes('4') || textLower.includes('4 lakh')) newFunding = 400000;
    else if (textLower.includes('80,000') || textLower.includes('80k')) newFunding = 80000;
    else if (textLower.includes('3.5') || textLower.includes('3.5 lakh')) newFunding = 350000;

    let purpose = profile.purpose;
    if (textLower.includes('education') || textLower.includes('degree') || textLower.includes('b.tech')) purpose = 'education';
    else if (textLower.includes('tailor') || textLower.includes('start')) purpose = 'start_business';
    else if (textLower.includes('expand') || textLower.includes('workshop')) purpose = 'expand_business';
    else if (textLower.includes('loom') || textLower.includes('equipment') || textLower.includes('tool')) purpose = 'buy_equipment';

    updateProfile({
      purposeDescription: inputText,
      fundingNeeded: newFunding,
      purpose,
      businessType: textLower.includes('tailor') ? 'Tailoring & Garment Manufacturing' :
                   textLower.includes('dairy') ? 'Commercial Dairy Farm' :
                   textLower.includes('education') ? 'Higher Technical Education' :
                   textLower.includes('loom') ? 'Handloom Weaving & Textiles' : profile.businessType
    });

    triggerAIAnalysisAndNavigate();
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-3">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-center bg-white rounded-2xl shadow-elevated border-2 border-blue-600/20 hover:border-blue-600/40 focus-within:border-blue-600 transition-all p-2">
          
          {/* Sparkles Icon */}
          <div className="pl-3 pr-2 text-blue-600">
            <Sparkles className="w-6 h-6 animate-pulse-subtle" />
          </div>

          {/* Text Input */}
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={t.hero.aiInputPlaceholder}
            className="w-full bg-transparent px-2 py-3 text-slate-800 placeholder-slate-400 focus:outline-hidden text-base sm:text-lg font-medium"
          />

          {/* Voice Mic Button */}
          <button
            type="button"
            onClick={handleMicClick}
            className={`p-3 rounded-xl transition-all relative mr-2 ${
              isListening
                ? 'bg-rose-500 text-white animate-bounce shadow-md'
                : 'text-slate-500 hover:text-blue-600 hover:bg-blue-50'
            }`}
            title={t.hero.micTooltip}
          >
            <Mic className="w-5 h-5" />
            {isListening && (
              <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-rose-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
                Listening...
              </span>
            )}
          </button>

          {/* Submit Action Button */}
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2 shadow-md transition-all active:scale-95 shrink-0"
          >
            <span className="hidden sm:inline">Evaluate</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </form>

      {/* Suggested Quick Prompt Chips */}
      <div className="flex items-center gap-2 overflow-x-auto py-1 text-xs">
        <span className="text-slate-500 font-semibold shrink-0">Try Asking:</span>
        <div className="flex items-center gap-1.5 flex-nowrap">
          {samplePrompts.map((p, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handlePromptSelect(p.text)}
              className="bg-slate-100/90 hover:bg-blue-50 text-slate-700 hover:text-blue-700 font-medium px-3 py-1.5 rounded-full border border-slate-200 hover:border-blue-300 transition-colors whitespace-nowrap text-xs shadow-2xs"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
