import React, { useState, useCallback } from 'react';
import { generateAllContent, generateImages } from './services/geminiService';
import type { AgeGroupContent } from './types';
import Hero from './components/Hero';
import Loader from './components/Loader';
import ResultsDisplay from './components/ResultsDisplay';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [generatedContent, setGeneratedContent] = useState<AgeGroupContent[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [generatingImageFor, setGeneratingImageFor] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    setIsLoading(true);
    setGeneratedContent(null);
    setError(null);

    try {
      setLoadingMessage('Generating scripts and creative concepts...');
      // This master topic is derived from the user's detailed prompt, asking the AI to internally select a winning idea.
      const masterPromptTopic = "From your pool of 40+ genius ideas, select the single best one. The concept must be a hyper-relatable, humorous, and shareable short video for American women (especially 35-44), indirectly touching on weight loss themes. It should be based on everyday life, potentially using brand names for realism, and designed to provoke comments and massive engagement. The idea must be novel and not a recycled trope.";
      const textContent = await generateAllContent(masterPromptTopic);
      
      const initialContent = textContent.map(content => ({
        ...content,
        images: undefined, // Images will be generated on demand
      }));

      setGeneratedContent(initialContent);
    } catch (err) {
      console.error(err);
      setError('An error occurred while generating content. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  }, []);

  const handleGenerateOrRegenerateImages = useCallback(async (ageGroup: string) => {
    if (generatingImageFor) return; // Prevent multiple requests

    setGeneratingImageFor(ageGroup);
    setError(null);

    try {
        const contentToUpdate = generatedContent?.find(c => c.ageGroup === ageGroup);
        if (!contentToUpdate) {
            throw new Error("Content for the specified age group not found.");
        }

        const newImages = await generateImages(contentToUpdate.imagePrompts);

        setGeneratedContent(prevContent => {
            if (!prevContent) return null;
            return prevContent.map(c => 
                c.ageGroup === ageGroup ? { ...c, images: newImages } : c
            );
        });

    } catch (err) {
        console.error(err);
        setGeneratedContent(prevContent => {
            if (!prevContent) return null;
            return prevContent.map(c => 
                c.ageGroup === ageGroup ? { ...c, images: ['error', 'error'] } : c
            );
        });
        setError(`Failed to generate images for ${ageGroup}. The API might be busy. Please wait a moment and try again.`);
    } finally {
        setGeneratingImageFor(null);
    }
  }, [generatedContent, generatingImageFor]);


  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-6 lg:p-8 flex flex-col">
      <header className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          PinchDot
        </h1>
        <p className="text-gray-400 mt-2 max-w-2xl mx-auto">
          Your AI partner for creating hyper-engaging, viral short-form video content. One click to generate everything you need.
        </p>
      </header>
      <main className="max-w-7xl mx-auto flex-grow w-full flex flex-col justify-center">
        {!isLoading && !generatedContent && <Hero onGenerate={handleGenerate} />}
        {isLoading && <Loader message={loadingMessage} />}
        {error && <div className="text-center text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</div>}
        {generatedContent && <ResultsDisplay content={generatedContent} onGenerateImages={handleGenerateOrRegenerateImages} generatingImageFor={generatingImageFor} />}
      </main>
      <footer className="text-center mt-12 text-gray-500 text-sm">
        <p>Powered by Google Gemini. Designed for creative inspiration.</p>
      </footer>
    </div>
  );
};

export default App;