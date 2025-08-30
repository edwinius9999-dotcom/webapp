import React from 'react';

interface VideoPreviewProps {
  title: string;
  images: [string, string];
}

const VideoPreview: React.FC<VideoPreviewProps> = ({ title, images }) => {
  return (
    <div className="relative w-full max-w-sm mx-auto aspect-[9/16] bg-black rounded-2xl overflow-hidden ring-2 ring-gray-700 select-none flex flex-col">
      {/* Title is always visible at the top */}
      <div className="absolute top-0 left-0 right-0 p-4 text-center z-10 bg-gradient-to-b from-black/60 via-black/30 to-transparent">
        <h3 className="font-bold text-white text-lg sm:text-xl shadow-lg" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.8)'}}>
          {title}
        </h3>
      </div>
      
      {/* Container for two images */}
      <div className="flex-1 flex flex-col">
        {images.map((image, index) => (
          <div key={index} className="flex-1 relative w-full overflow-hidden">
            {image && image !== 'error' ? (
              <img
                src={image}
                alt={`Scene ${index + 1}`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gray-700 flex items-center justify-center text-red-400">
                Image Failed
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoPreview;