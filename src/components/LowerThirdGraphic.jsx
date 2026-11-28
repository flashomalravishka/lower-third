import React from 'react';
import mahindaLogo from '../assets/mahinda-logo.png';
import '../styles/lowerThird.css';

const LowerThirdGraphic = ({
  isVisible,
  mainTitle,
  subTitle,
  yearText,
  eventText,
  customLogo,
  accentColor = '#FBB017',
}) => {
  // Custom logo ekak upload karala nathnam assets folder eke thiyena Mahinda logo eka gannawa
  const activeLogo = customLogo || mahindaLogo;

  return (
    <div
      className={`select-none inline-block ${isVisible ? 'lt-in' : 'lt-out'}`}
      style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif" }}
    >
      {/* Top Row: Gold Accent Bar + White Main Bar */}
      <div className="relative flex items-center">
        {/* Left Gold Accent Slash */}
        <div
          className="lt-element lt-accent-bar h-[84px] w-[115px] shadow-md z-10 -mr-[42px]"
          style={{ backgroundColor: accentColor }}
        />

        {/* White Main Bar */}
        <div className="lt-element lt-main-bar bg-white h-[84px] min-w-[680px] max-w-[920px] pl-[58px] pr-[64px] flex items-center gap-5 shadow-lg z-20">
          {/* Logo Container */}
          <div className="lt-element lt-logo-wrap w-[90px] h-[90px] shrink-0 flex items-center justify-center rounded-full bg-white p-1">
            <img
              src={activeLogo}
              alt="Mahinda College Logo"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Main Name & Subtitle */}
          <div className="lt-element lt-main-text flex flex-col justify-center overflow-hidden">
            {mainTitle && (
              <h1 className="text-[28px] font-extrabold text-slate-900 leading-tight tracking-tight truncate">
                {mainTitle}
              </h1>
            )}
            {subTitle && (
              <p className="text-[15px] font-semibold text-slate-600 leading-snug truncate">
                {subTitle}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Row: Year Badge + Gold Event Title Bar */}
      <div className="relative flex items-center mt-[5px] ml-[64px]">
        {/* White Year Box */}
        <div className="lt-element lt-year-bar bg-white h-[34px] min-w-[115px] px-7 flex items-center justify-center shadow-md z-20 -mr-[18px]">
          <span className="text-[17px] font-extrabold text-slate-900 tracking-wide">
            {yearText}
          </span>
        </div>

        {/* Gold Event Title Bar */}
        <div
          className="lt-element lt-event-bar h-[34px] min-w-[330px] px-8 flex items-center shadow-md z-10"
          style={{ backgroundColor: accentColor }}
        >
          <span className="text-[16px] font-bold text-slate-900 tracking-tight whitespace-nowrap">
            {eventText}
          </span>
        </div>
      </div>
    </div>
  );
};

export default LowerThirdGraphic;