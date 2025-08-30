import React, { useState } from 'react';
import type { AgeGroupContent } from '../types';
import VideoPreview from './VideoPreview';
import CopyButton from './CopyButton';
import { DownloadIcon } from './icons/DownloadIcon';
import { RegenerateIcon } from './icons/RegenerateIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface ContentCardProps {
  content: AgeGroupContent;
  onGenerateImages: (ageGroup: string) => void;
  isGenerating: boolean;
  isAnyGenerating: boolean;
}

type Platform = 'youtube' | 'tiktok' | 'instagram' | 'facebook' | 'pinterest';

const ContentCard: React.FC<ContentCardProps> = ({ content, onGenerateImages, isGenerating, isAnyGenerating }) => {
  const [activeTab, setActiveTab] = useState<Platform>('youtube');

  const handleImageDownload = (imageUrl: string, index: number) => {
    const a = document.createElement('a');
    a.href = imageUrl;
    a.download = `image_${content.ageGroup}_${index + 1}.jpeg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const hasError = content.images?.includes('error');
  const hasImages = content.images && !hasError;
  
  const formattedHashtags = content.hashtags.map(h => h.startsWith('#') ? h : `#${h}`).join(' ');
  const soundFxString = `Scene 1: ${content.soundFx[0]} | Scene 2: ${content.soundFx[1]}`;

  return (
    <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden flex flex-col">
      <div className="p-4 bg-gray-800/50">
        <h2 className="text-2xl font-bold text-center text-purple-400">
          Age Group: {content.ageGroup}
        </h2>
      </div>

      <div className="p-4">
        {isGenerating ? (
           <div className="relative w-full max-w-sm mx-auto aspect-[9/16] bg-gray-700/50 rounded-2xl flex flex-col items-center justify-center">
             <div className="w-12 h-12 border-4 border-t-purple-500 border-gray-600 rounded-full animate-spin"></div>
             <p className="mt-4 text-gray-300">Generating Images...</p>
           </div>
        ) : hasImages ? (
          <VideoPreview
            title={content.title}
            images={content.images as [string, string]}
          />
        ) : (
          <div className="relative w-full max-w-sm mx-auto aspect-[9/16] bg-gray-800 border-2 border-dashed border-gray-600 rounded-2xl flex flex-col items-center justify-center p-4 text-center">
            <h3 className="text-lg font-semibold text-gray-300">Images Ready to Generate</h3>
            <p className="text-gray-500 text-sm mt-2 mb-4">Click the button below to create visuals for this concept.</p>
            <button
              onClick={() => onGenerateImages(content.ageGroup)}
              disabled={isAnyGenerating}
              className={`flex items-center gap-2 px-4 py-2 text-base font-semibold text-white rounded-lg transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed ${
                hasError && !isAnyGenerating ? 'bg-red-600 hover:bg-red-700 animate-pulse' : 'bg-purple-600 hover:bg-purple-700'
              }`}
            >
              {hasError ? <RegenerateIcon /> : <SparklesIcon />}
              {hasError ? 'Retry Generation' : 'Generate Images'}
            </button>
            {hasError && <p className="text-red-400 text-xs mt-3">Image generation failed. Please try again.</p>}
          </div>
        )}
        
        {hasImages && (
          <div className="flex justify-between mt-4 items-center">
              <div className="flex gap-4">
                {content.images?.map((img, i) => (
                  <button key={i} onClick={() => handleImageDownload(img, i)} className="flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300 disabled:opacity-50 disabled:cursor-not-allowed" disabled={isAnyGenerating}>
                      <DownloadIcon /> Image {i + 1}
                  </button>
                ))}
              </div>
              <button
                  onClick={() => onGenerateImages(content.ageGroup)}
                  disabled={isAnyGenerating}
                  className={`flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-white rounded-lg transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed bg-blue-600 hover:bg-blue-700`}
              >
                  <RegenerateIcon />
                  Regenerate
              </button>
          </div>
        )}
      </div>
      
      <div className="p-4 flex-grow flex flex-col gap-4">
        <div>
          <h3 className="font-semibold mb-1">Title:</h3>
          <div className="flex items-center gap-2">
            <p className="flex-grow bg-gray-900 p-2 rounded text-sm">{content.title}</p>
            <CopyButton textToCopy={content.title} />
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-1">Script (Subtitles):</h3>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <p className="flex-grow bg-gray-900 p-2 rounded text-sm">1: {content.script[0]}</p>
              <CopyButton textToCopy={content.script[0]} />
            </div>
            <div className="flex items-center gap-2">
              <p className="flex-grow bg-gray-900 p-2 rounded text-sm">2: {content.script[1]}</p>
              <CopyButton textToCopy={content.script[1]} />
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-1">Sound FX:</h3>
           <div className="flex items-center gap-2">
            <p className="flex-grow bg-gray-900 p-2 rounded text-sm">{soundFxString}</p>
            <CopyButton textToCopy={soundFxString} />
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Platform Content:</h3>
          <div className="flex border-b border-gray-700 overflow-x-auto">
            {(['youtube', 'tiktok', 'instagram', 'facebook', 'pinterest'] as Platform[]).map(platform => (
              <button
                key={platform}
                onClick={() => setActiveTab(platform)}
                className={`capitalize px-3 py-2 text-sm font-medium transition-colors duration-200 flex-shrink-0 ${
                  activeTab === platform
                    ? 'border-b-2 border-purple-500 text-white'
                    : 'text-gray-400 hover:bg-gray-700'
                }`}
              >
                {platform}
              </button>
            ))}
          </div>
          <div className="mt-2 flex items-start gap-2">
            <p className="flex-grow bg-gray-900 p-2 rounded text-sm min-h-[60px]">
              {content.platformDescriptions[activeTab]}
            </p>
            <CopyButton textToCopy={content.platformDescriptions[activeTab]} />
          </div>
        </div>
        
        <div className="space-y-2">
            <h3 className="font-semibold">Engagement Comments ({activeTab}):</h3>
            <div className="bg-gray-900 p-3 rounded space-y-3">
                {content.engagementComments && content.engagementComments[activeTab] ? (
                <>
                    <div>
                        <h4 className="text-xs font-semibold text-gray-400 mb-1 uppercase tracking-wider">Pinned Comment</h4>
                        <div className="flex items-start gap-2">
                            <p className="flex-grow text-sm">{content.engagementComments[activeTab].pinnedComment}</p>
                            <CopyButton textToCopy={content.engagementComments[activeTab].pinnedComment} />
                        </div>
                    </div>
                    <div>
                        <h4 className="text-xs font-semibold text-gray-400 mb-1 uppercase tracking-wider">Viral Starter Comments</h4>
                        <div className="space-y-2">
                            {content.engagementComments[activeTab].viralComments.map((comment, index) => (
                            <div key={index} className="flex items-start gap-2">
                                <p className="flex-grow text-sm">{comment}</p>
                                <CopyButton textToCopy={comment} />
                            </div>
                            ))}
                        </div>
                    </div>
                </>
                ) : (
                <p className="text-sm text-gray-500">No engagement comments available for this platform.</p>
                )}
            </div>
        </div>

        <div>
          <h3 className="font-semibold mb-1">Hashtags:</h3>
          <div className="flex items-center gap-2">
            <p className="flex-grow bg-gray-900 p-2 rounded text-sm">{formattedHashtags}</p>
            <CopyButton textToCopy={formattedHashtags} />
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-1">Keywords:</h3>
          <div className="flex items-center gap-2">
            <p className="flex-grow bg-gray-900 p-2 rounded text-sm">{content.keywords.join(', ')}</p>
            <CopyButton textToCopy={content.keywords.join(', ')} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentCard;