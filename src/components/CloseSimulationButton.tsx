import React from 'react';
import { X } from 'lucide-react';
import { playSynthesizerNote } from '@/src/utils/audio';
import { requestCloseSimulation } from '@/src/utils/embed';

interface CloseSimulationButtonProps {
  className?: string;
  id?: string;
}

export function CloseSimulationButton({
  className = '',
  id = 'btn-close-simulation',
}: CloseSimulationButtonProps) {
  const handleClick = () => {
    playSynthesizerNote('click');
    void requestCloseSimulation();
  };

  return (
    <button
      id={id}
      type="button"
      onClick={handleClick}
      aria-label="Tutup Simulasi"
      title="Tutup Simulasi"
      className={`relative group rounded-xl md:rounded-2xl 2xl:rounded-3xl border-2 md:border-3 2xl:border-4 border-black flex items-center justify-center cursor-pointer transition-all duration-150 hover:-translate-y-0.5 active:translate-x-[1px] active:translate-y-[1px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047] focus-visible:ring-offset-2 w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 2xl:w-16 2xl:h-16 shadow-[3px_3px_0px_rgba(0,0,0,1)] 2xl:shadow-[5px_5px_0px_rgba(0,0,0,1)] active:shadow-[1px_1px_0px_rgba(0,0,0,1)] bg-white text-black hover:bg-[#F87171] ${className}`}
    >
      <X id={`${id}-icon`} className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 2xl:w-8 2xl:h-8 stroke-[3]" />
    </button>
  );
}
