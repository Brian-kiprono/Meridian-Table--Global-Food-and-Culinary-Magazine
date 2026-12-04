import { Pause, Play, RotateCcw, Timer, X } from 'lucide-react';
import { useMagazine } from '../../app/providers/MagazineProvider';

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function FloatingTimerBar() {
  const { timers, toggleTimerRunning, resetTimer, dismissTimer } = useMagazine();

  if (timers.length === 0) return null;

  return (
    <aside
      aria-label="Active Cooking Timers"
      className="no-print fixed bottom-4 right-4 z-40 flex flex-col gap-2 max-w-xs w-full sm:w-80"
    >
      {timers.map((timer) => (
        <div
          key={timer.id}
          role="status"
          aria-live="polite"
          className={`border px-4 py-3 shadow-lg flex items-center justify-between gap-3 ${
            timer.completed
              ? 'bg-[#244032] text-[#faf8f4] border-[#244032]'
              : 'bg-[#171614] text-[#faf8f4] border-[#33302b]'
          }`}
        >
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs text-[#d6cebe]">
              <Timer className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{timer.label}</span>
            </div>
            <p className="font-mono-num text-xl font-medium tracking-tight mt-0.5">
              {timer.completed ? 'Ready' : formatClock(timer.remainingSeconds)}
            </p>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {!timer.completed && (
              <button
                type="button"
                onClick={() => toggleTimerRunning(timer.id)}
                className="p-2 hover:bg-white/10 transition-colors cursor-pointer"
                aria-label={timer.running ? `Pause ${timer.label}` : `Resume ${timer.label}`}
              >
                {timer.running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
            )}
            <button
              type="button"
              onClick={() => resetTimer(timer.id)}
              className="p-2 hover:bg-white/10 transition-colors cursor-pointer"
              aria-label={`Reset ${timer.label}`}
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => dismissTimer(timer.id)}
              className="p-2 hover:bg-white/10 transition-colors cursor-pointer"
              aria-label={`Dismiss ${timer.label}`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </aside>
  );
}
