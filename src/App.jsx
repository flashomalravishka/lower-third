import React, { useState, useEffect } from 'react';
import {
  Play,
  Square,
  ExternalLink,
  Upload,
  RotateCcw,
  Tv,
  Sparkles,
} from 'lucide-react';
import LowerThirdGraphic from './components/LowerThirdGraphic';
import GreenScreenView from './components/GreenScreenView';
import MdPlaylistQueue from './components/MdPlaylistQueue';

const STORAGE_KEY = 'mahinda_lower_third_state';
const PLAYLIST_STORAGE_KEY = 'mahinda_lower_third_md_playlist';

const DEFAULT_STATE = {
  isVisible: true,
  mainTitle: 'Dr. Ravishka Omal',
  subTitle: 'Chief Guest',
  yearText: '2022/23',
  eventText: 'Mahinda College Prize Distribution',
  customLogo: null,
  accentColor: '#FBB017',
};

export default function App() {
  const isGreenScreenMode =
    new URLSearchParams(window.location.search).get('mode') === 'greenscreen';

  const [state, setState] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return { ...DEFAULT_STATE, ...JSON.parse(saved) };
      } catch {
        return DEFAULT_STATE;
      }
    }
    return DEFAULT_STATE;
  });

  // Extra state for .md playlist queue (does not affect existing controller)
  const [playlist, setPlaylist] = useState(() => {
    try {
      const saved = localStorage.getItem(PLAYLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [currentIndex, setCurrentIndex] = useState(-1);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    localStorage.setItem(PLAYLIST_STORAGE_KEY, JSON.stringify(playlist));
  }, [playlist]);

  if (isGreenScreenMode) {
    return <GreenScreenView initialData={state} />;
  }

  const updateField = (field, value) => {
    setState((prev) => ({ ...prev, [field]: value }));
  };

  const openGreenScreenWindow = () => {
    const url = `${window.location.origin}${window.location.pathname}?mode=greenscreen`;
    window.open(url, 'MahindaGreenScreen', 'width=1280,height=720');
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      updateField('customLogo', reader.result);
    };
    reader.readAsDataURL(file);
  };

  // .md handlers (updates only the name with animation while keeping lower third on screen)
  const handlePlaylistLoaded = (parsedItems) => {
    setPlaylist(parsedItems);
    setCurrentIndex(-1);
  };

  const handleSelectAndPlay = (index) => {
    const entry = playlist[index];
    if (!entry) return;
    setCurrentIndex(index);
    setState((prev) => ({
      ...prev,
      mainTitle: entry.mainTitle,
      isVisible: true,
    }));
  };

  const handleClearPlaylist = () => {
    setPlaylist([]);
    setCurrentIndex(-1);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-500/15 text-amber-400 rounded-xl">
              <Tv className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">
                Broadcast Lower-Third Controller
              </h1>
              <p className="text-sm text-slate-400">
                Mahinda College Live Production Overlay
              </p>
            </div>
          </div>

          <button
            onClick={openGreenScreenWindow}
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-5 py-3 rounded-xl transition shadow-lg shadow-emerald-500/20 cursor-pointer"
          >
            <ExternalLink className="w-5 h-5" />
            Open Full-Page Green Screen
          </button>
        </div>

        {/* Live Preview Canvas */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="px-5 py-3 border-b border-slate-800 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Live Green Screen Preview
            </span>
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                state.isVisible
                  ? 'bg-emerald-500/20 text-emerald-400'
                  : 'bg-rose-500/20 text-rose-400'
              }`}
            >
              {state.isVisible ? 'ON AIR (VISIBLE)' : 'OFF AIR (HIDDEN)'}
            </span>
          </div>

          <div
            className="w-full h-[300px] flex items-end justify-start p-10 overflow-x-auto"
            style={{ backgroundColor: '#00FF00' }}
          >
            <LowerThirdGraphic
              isVisible={state.isVisible}
              mainTitle={state.mainTitle}
              subTitle={state.subTitle}
              yearText={state.yearText}
              eventText={state.eventText}
              customLogo={state.customLogo}
              accentColor={state.accentColor}
            />
          </div>
        </div>

        {/* Controls Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Animation Trigger Card */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
            <h2 className="text-base font-bold text-white">
              Animation Controls
            </h2>
            <p className="text-xs text-slate-400">
              Click below to trigger smooth broadcast entrance and exit
              animations on both preview and green screen window.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => updateField('isVisible', true)}
                className="flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-3.5 px-4 rounded-xl transition cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                Animate IN
              </button>

              <button
                onClick={() => updateField('isVisible', false)}
                className="flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-500 text-white font-bold py-3.5 px-4 rounded-xl transition cursor-pointer"
              >
                <Square className="w-4 h-4 fill-current" />
                Animate OUT
              </button>
            </div>

            {/* Logo Override Option */}
            <div className="pt-4 border-t border-slate-800 space-y-3">
              <label className="block text-xs font-semibold text-slate-300">
                Logo Source (Default: src/assets/mahinda-logo.png)
              </label>
              <div className="flex items-center gap-2">
                <label className="flex-1 flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold py-2.5 px-3 rounded-lg cursor-pointer transition">
                  <Upload className="w-4 h-4" />
                  Override Logo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                </label>

                {state.customLogo && (
                  <button
                    onClick={() => updateField('customLogo', null)}
                    className="p-2.5 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded-lg cursor-pointer"
                    title="Reset to assets/mahinda-logo.png"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Text Editor Card */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
            <h2 className="text-base font-bold text-white">
              Live Text Content
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Main Name / Title (White Bar)
                </label>
                <input
                  type="text"
                  value={state.mainTitle}
                  onChange={(e) => updateField('mainTitle', e.target.value)}
                  placeholder="Enter speaker name or title..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Designation / Subtitle (Optional)
                </label>
                <input
                  type="text"
                  value={state.subTitle}
                  onChange={(e) => updateField('subTitle', e.target.value)}
                  placeholder="Enter designation..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Year Badge (Bottom Left)
                </label>
                <input
                  type="text"
                  value={state.yearText}
                  onChange={(e) => updateField('yearText', e.target.value)}
                  placeholder="2022/23"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Event Name (Bottom Gold Bar)
                </label>
                <input
                  type="text"
                  value={state.eventText}
                  onChange={(e) => updateField('eventText', e.target.value)}
                  placeholder="Mahinda College Prize Distribution"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Additional .MD Playlist Feature */}
        <MdPlaylistQueue
          playlist={playlist}
          currentIndex={currentIndex}
          fallbackDefaults={{
            yearText: state.yearText,
            eventText: state.eventText,
          }}
          onPlaylistLoaded={handlePlaylistLoaded}
          onSelectAndPlay={handleSelectAndPlay}
          onClearPlaylist={handleClearPlaylist}
        />
      </div>
    </div>
  );
}