import React from 'react';
import type { AgeGroupContent } from '../types';
import ContentCard from './ContentCard';
import { DownloadIcon } from './icons/DownloadIcon';

interface ResultsDisplayProps {
  content: AgeGroupContent[];
  onGenerateImages: (ageGroup: string) => void;
  generatingImageFor: string | null;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ content, onGenerateImages, generatingImageFor }) => {

  const handleDownloadAllText = () => {
    let fullText = "Viral Video Shorts Content\n============================\n\n";
    const platforms = ['youtube', 'tiktok', 'instagram', 'facebook', 'pinterest'] as const;

    content.forEach(item => {
      fullText += `---------- AGE GROUP: ${item.ageGroup} ----------\n\n`;
      fullText += `Title: ${item.title}\n\n`;
      fullText += `Script:\nScene 1: ${item.script[0]}\nScene 2: ${item.script[1]}\n\n`;
      fullText += `Sound FX:\nScene 1: ${item.soundFx[0]}\nScene 2: ${item.soundFx[1]}\n\n`;
      fullText += `Keywords: ${item.keywords.join(', ')}\n`;
      
      const formattedHashtags = item.hashtags.map(h => h.startsWith('#') ? h : `#${h}`).join(' ');
      fullText += `Hashtags: ${formattedHashtags}\n\n`;

      platforms.forEach(platform => {
        fullText += `${platform.charAt(0).toUpperCase() + platform.slice(1)} Description: ${item.platformDescriptions[platform]}\n`;
      });
      fullText += `\n`;
      
      fullText += `--- Engagement Comments ---\n`;
       platforms.forEach(platform => {
        const comments = item.engagementComments?.[platform];
        if (comments) {
            fullText += `[${platform.toUpperCase()}]\n`;
            fullText += `Pinned Comment: ${comments.pinnedComment}\n`;
            fullText += `Viral Comment 1: ${comments.viralComments[0]}\n`;
            fullText += `Viral Comment 2: ${comments.viralComments[1]}\n\n`;
        }
      });

      fullText += `Image Prompt 1: ${item.imagePrompts[0]}\n`;
      fullText += `Image Prompt 2: ${item.imagePrompts[1]}\n\n`;
      fullText += `============================\n\n`;
    });

    const blob = new Blob([fullText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'generated-video-content.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="animate-fadeIn">
      <div className="flex justify-center mb-8">
        <button
          onClick={handleDownloadAllText}
          className="flex items-center gap-2 px-6 py-3 font-bold text-lg bg-green-600 rounded-lg hover:bg-green-700 transition-all duration-300 transform hover:scale-105"
        >
          <DownloadIcon />
          Download All Text Content
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {content.map((item) => (
          <ContentCard 
            key={item.ageGroup} 
            content={item}
            onGenerateImages={onGenerateImages}
            isGenerating={generatingImageFor === item.ageGroup}
            isAnyGenerating={!!generatingImageFor}
          />
        ))}
      </div>
    </div>
  );
};

export default ResultsDisplay;