import React, { useRef } from 'react';
import {
  FileText,
  SkipForward,
  SkipBack,
  Play,
  Trash2,
  ListOrdered,
} from 'lucide-react';
import { parseMarkdownPlaylist } from '../utils/mdPlaylistParser';

const MdPlaylistQueue = ({
  playlist,
  currentIndex,
  fallbackDefaults,
  onPlaylistLoaded,
  onSelectAndPlay,
  onClearPlaylist,
}) => {
  const fileInputRef = useRef(null);

  const handleMdUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result || '');
      const parsed = parseMarkdownPlaylist(content, fallbackDefaults);
      onPlaylistLoaded(parsed, file.name);
    };
    reader.readAsText(file);

    // Allow re-uploading the same file later if edited
    e.target.value = '';
  };

  const handlePlayNext = () => {
    if (!playlist.length) return;
    const nextIdx =
      currentIndex < 0
        ? 0
        : (currentIndex + 1) % playlist.length;
    onSelectAndPlay(nextIdx);
  };

  const handlePlayPrev = () => {
    if (!playlist.length) return;
    const prevIdx =
      currentIndex <= 0 ? playlist.length - 1 : currentIndex - 1;
    onSelectAndPlay(prevIdx);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
      {/* Header & Upload Button */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-amber-500/15 text-amber-400 rounded-lg">
            <ListOrdered className="w-5 h-5"/>
          </div>
          <div>
            <h2 className="text-base font-bold text-white">
              .MD Name Queue (Event Playlist)
            </h2>
            <p className="text-xs text-slate-400">
              Upload a <code className="text-amber-300">.md</code> file with names in order, then click Play Next during the event.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept=".md,text/markdown,text/plain"
            onChange={handleMdUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 text-xs font-bold px-4 py-2.5 rounded-xl transition cursor-pointer"
          >
            <FileText className="w-4 h-4"/>
            Upload .md File
          </button>

          {playlist.length > 0 && (
            <button
              type="button"
              onClick={onClearPlaylist}
              className="p-2.5 bg-slate-800 hover:bg-rose-950/60 text-slate-400 hover:text-rose-400 border border-slate-700 rounded-xl transition cursor-pointer"
              title="Clear Queue"
            >
              <Trash2 className="w-4 h-4"/>
            </button>
          )}
        </div>
      </div>

      {/* Playback Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950/80 border border-slate-800/90 p-3.5 rounded-xl">
        <div className="text-xs text-slate-300">
          {playlist.length > 0 ? (
            <span>
              Loaded <strong className="text-white">{playlist.length}</strong> names •{' '}
              <span className="text-amber-400 font-semibold">
                {currentIndex >= 0
                  ? `Active: #${currentIndex + 1} (${playlist[currentIndex]?.mainTitle})`
                  : 'Ready to start from #1'}
              </span>
            </span>
          ) : (
            <span className="text-slate-500">
              No .md file uploaded yet. Example line:{' '}
              <code className="text-slate-300">
                Dr. Kavinda Jayasuriya | Chief Guest | 2026 | Prize Distribution
              </code>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!playlist.length}
            onClick={handlePlayPrev}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold px-3.5 py-2.5 rounded-lg transition cursor-pointer"
          >
            <SkipBack className="w-4 h-4"/>
            Prev
          </button>

          <button
            type="button"
            disabled={!playlist.length}
            onClick={handlePlayNext}
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 text-xs font-extrabold px-4 py-2.5 rounded-lg transition cursor-pointer"
          >
            <SkipForward className="w-4 h-4 fill-current"/>
            {currentIndex < 0 ? 'Start & Play #1' : 'Play Next Name'}
          </button>
        </div>
      </div>

      {/* Ordered List of Loaded Names */}
      {playlist.length > 0 && (
        <div className="max-h-56 overflow-y-auto divide-y divide-slate-800/80 border border-slate-800 rounded-xl bg-slate-950/50">
          {playlist.map((item, idx) => {
            const isActive = idx === currentIndex;
            return (
              <div
                key={`${idx}-${item.mainTitle}`}
                className={`flex items-center justify-between gap-3 px-4 py-2.5 text-sm transition ${
                  isActive ? 'bg-amber-500/15' : 'hover:bg-slate-900/80'
                }`}
              >
                <div className="min-w-0 flex items-center gap-3">
                  <span
                    className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                      isActive
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="truncate">
                    <span className="font-bold text-white">{item.mainTitle}</span>
                    {item.subTitle && (
                      <span className="text-xs text-slate-400 ml-2">
                        — {item.subTitle}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectAndPlay(idx)}
                  className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg shrink-0 transition cursor-pointer ${
                    isActive
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                  }`}
                >
                  <Play className="w-3.5 h-3.5 fill-current"/>
                  {isActive ? 'Playing' : 'Play'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MdPlaylistQueue;