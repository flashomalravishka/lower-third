import React, { useEffect, useState } from 'react';
import LowerThirdGraphic from './LowerThirdGraphic';

const STORAGE_KEY = 'mahinda_lower_third_state';

const GreenScreenView = ({ initialData }) => {
  const [data, setData] = useState(initialData);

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
      style={{ backgroundColor: '#00FF00' }}
    >
      <LowerThirdGraphic
        isVisible={data.isVisible}
        mainTitle={data.mainTitle}
        subTitle={data.subTitle}
        yearText={data.yearText}
        eventText={data.eventText}
        customLogo={data.customLogo}
        accentColor={data.accentColor}
        updateVersion={data.updateVersion || 0}
      />
    </div>
  );
};

export default GreenScreenView;