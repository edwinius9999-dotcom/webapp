
import React from 'react';

interface HeroProps {
  onGenerate: () => void;
}

const Hero: React.FC<HeroProps> = ({ onGenerate }) => {
  return (
    <div className="text-center max-w-xl mx-auto animate-fadeIn">
      <button
        onClick={onGenerate}
        className="px-10 py-5 font-bold text-2xl bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 animate-pulseShadow"
        aria-label="Generate viral video content"
      >
        영상 만들기
      </button>
      <p className="text-gray-500 mt-6 text-sm">
        Click the button to generate viral video ideas based on pre-defined creative strategies.
      </p>
    </div>
  );
};

export default Hero;
