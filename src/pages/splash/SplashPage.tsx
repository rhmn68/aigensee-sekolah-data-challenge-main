import React from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import { playSynthesizerNote } from '@/src/utils/audio';
import { useAudio } from '@/src/hooks/useAudio';
import { AudioToggle } from '@/src/components/AudioToggle';
import { CloseSimulationButton } from '@/src/components/CloseSimulationButton';
import logoPusbuk from '@/assets/logo-jenama.webp';
import studentSplashBg from '@/assets/bg-absensiswa.webp';

interface SplashPageProps {
  onStartGame: () => void;
}

export const SplashPage: React.FC<SplashPageProps> = ({ onStartGame }) => {
  const { isMuted, toggle } = useAudio();

  return (
    <motion.div
      key="start-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative w-screen h-screen flex items-center justify-end p-6 md:p-16 lg:p-24 select-none overflow-hidden bg-slate-900"
      id="splash-page"
    >
      {/* Background Image - Full screen */}
      <div id="splash-bg-container" className="absolute inset-0 z-0">
        <img
          id="splash-bg-image"
          src={studentSplashBg}
          alt="Latar Belakang Ruang Kelas"
          className="w-full h-full object-cover opacity-90"
        />
      </div>

      {/* Logo Pojok Kiri Atas - Responsive sizing (matching detektif digital) */}
      <div id="splash-logo-container" className="absolute top-3 left-3 sm:top-5 sm:left-5 z-50 shrink-0">
        <img id="splash-logo-image" src={logoPusbuk} alt="Logo Pusbuk" className="h-7 sm:h-10 md:h-14 lg:h-16 2xl:h-28 w-auto object-contain drop-shadow-[0_8px_16px_rgba(56,69,91,0.55)]" />
      </div>

      {/* Button Mute/Unmute dan Tutup Simulasi Pojok Kanan Atas */}
      <div id="splash-audio-container" className="absolute top-4 right-4 md:top-6 md:right-6 2xl:top-8 2xl:right-8 z-50 flex items-center gap-2 md:gap-3 2xl:gap-4">
        <AudioToggle isMuted={isMuted} onToggle={toggle} />
        <CloseSimulationButton />
      </div>

      {/* Card di Sisi Kanan: Judul dan Tombol saja (over empty space) */}
      <div id="splash-card" className="relative z-10 w-[85%] max-w-[240px] sm:max-w-[240px] md:max-w-xs lg:max-w-sm 2xl:max-w-2xl bg-white p-2 sm:p-4 md:p-6 2xl:p-12 rounded-xl md:rounded-3xl 2xl:rounded-[32px] border-2 md:border-4 2xl:border-[6px] border-[#19315A] shadow-[4px_4px_0px_#19315A] md:shadow-[8px_8px_0px_#19315A] 2xl:shadow-[14px_14px_0px_#19315A] flex flex-col items-stretch space-y-4 md:space-y-6 2xl:space-y-8">
        
        {/* Title */}
        <h1 id="splash-title" className="text-[22px] sm:text-[20px] md:text-[28px] lg:text-[34px] xl:text-[34px] 2xl:text-[56px] 2xl:leading-[1.1] text-justify font-black text-slate-900 font-display tracking-tight leading-none">
          Grafik Kehadiran <br className="hidden sm:inline" /> Siswa di Sekolah
        </h1>

        {/* Navigation Action Button */}
        <div id="splash-action-wrap" className="w-full">
          <button
            id="btn-play-adventure"
            type="button"
            onClick={() => {
              playSynthesizerNote('success');
              onStartGame();
            }}
            className="w-full bg-[#FDE047] hover:bg-[#FACC15] text-black font-black text-[10px] sm:text-[10px] md:text-sm lg:text-base 2xl:text-2xl px-2 py-1.5 sm:px-2.5 sm:py-2 md:px-6 md:py-3 lg:px-8 lg:py-3.5 2xl:px-10 2xl:py-5 rounded-lg md:rounded-xl 2xl:rounded-2xl border-2 md:border-4 2xl:border-[5px] border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_rgba(0,0,0,1)] 2xl:shadow-[10px_10px_0px_rgba(0,0,0,1)] transition-all hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_rgba(0,0,0,1)] md:hover:shadow-[10px_10px_0px_rgba(0,0,0,1)] 2xl:hover:shadow-[14px_14px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-1 sm:gap-2 2xl:gap-3.5 cursor-pointer font-display tracking-wide whitespace-nowrap"
          >
            <Play id="splash-play-icon" className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-5 md:h-5 2xl:w-8 2xl:h-8 text-black fill-black" />
            <span id="splash-play-label">Mulai Pengelolaan</span>
          </button>
        </div>

      </div>
    </motion.div>
  );
};
