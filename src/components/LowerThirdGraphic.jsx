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
  updateVersion = 0,
}) => {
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
          className="lt-element lt-accent-bar h-[86px] w-[165px] z-10 -mr-[42px]"
          style={{ backgroundColor: accentColor }}
        />

        {/* White Main Bar */}
        <div className="lt-element lt-main-bar bg-white h-[86px] min-w-[700px] max-w-[5000px] -ml-[20px] pl-[76px] pr-[68px] flex items-center gap-5 z-20">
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
              <div
                key={`title-wrap-${updateVersion}-${mainTitle}`}
                className="lt-anim-title overflow-hidden"
              >
                <h1 className="text-[28px] font-extrabold text-slate-900 leading-tight tracking-tight truncate">
                  {mainTitle}
                </h1>
              </div>
            )}
            {subTitle && (
              <div
                key={`sub-wrap-${updateVersion}-${subTitle}`}
                className="lt-anim-subtitle overflow-hidden"
              >
                <p className="text-[15px] font-semibold text-slate-600 leading-snug truncate">
                  {subTitle}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Row: Year Box + Gold Event Bar */}
      <div className="relative flex items-center mt-[5px] ml-[-20px]">
        <div className="lt-element lt-year-bar bg-white h-[35px] min-w-[122px] px-7 flex items-center justify-center z-20 -mr-[20px]">
          <span
            key={`year-${updateVersion}-${yearText}`}
            className="lt-anim-year text-[17px] font-extrabold text-slate-900 tracking-wide"
          >
            {yearText}
          </span>
        </div>

        <div
          className="lt-element lt-event-bar h-[35px] min-w-[350px] px-8 flex items-center z-10"
          style={{ backgroundColor: accentColor }}
        >
          <span
            key={`event-${updateVersion}-${eventText}`}
            className="lt-anim-event text-[16px] font-bold text-slate-900 tracking-tight whitespace-nowrap"
          >
            {eventText}
          </span>
        </div>
      </div>
    </div>
  );
};

export default LowerThirdGraphic;