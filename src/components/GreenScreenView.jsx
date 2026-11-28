import React, { useEffect, useState } from 'react';
import LowerThirdGraphic from './LowerThirdGraphic';

const STORAGE_KEY = 'mahinda_lower_third_state';

const GreenScreenView = ({ initialData }) => {
  const [data, setData] = useState(initialData);

  // Main controller eke karana wenasakam real-time sync wenawa
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setData(JSON.parse(e.newValue));
        } catch (err) {
          console.error('Sync error:', err);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <div
      className="w-screen h-screen overflow-hidden relative flex items-end justify-start p-14"
      style={{ backgroundColor: '#00FF00' }} // Pure Chroma Key Green
    >
      <LowerThirdGraphic
        isVisible={data.isVisible}
        mainTitle={data.mainTitle}
        subTitle={data.subTitle}
        yearText={data.yearText}
        eventText={data.eventText}
        customLogo={data.customLogo}
        accentColor={data.accentColor}
      />
    </div>
  );
};

export default GreenScreenView;