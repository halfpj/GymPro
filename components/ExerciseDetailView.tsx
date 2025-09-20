import React, { useState, useEffect } from 'react';
import { Exercise } from '../types';
import { ChevronLeftIcon, SparklesIcon, LoadingSpinnerIcon } from './icons';
import WorkoutTracker from './WorkoutTracker';
import { GoogleGenAI } from '@google/genai';

interface ExerciseDetailViewProps {
  exercise: Exercise;
  onBack: () => void;
}

const ExerciseDetailView: React.FC<ExerciseDetailViewProps> = ({ exercise, onBack }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const generateImage = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Fotografia profissional de uma pessoa a realizar o exercício de ginásio: ${exercise.name}, num ginásio moderno. Foco na forma e movimento corretos, imagem realista e de alta qualidade.`;
      
      const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '4:3',
        },
      });

      const base64ImageBytes = response.generatedImages[0].image.imageBytes;
      const generatedUrl = `data:image/jpeg;base64,${base64ImageBytes}`;
      setImageUrl(generatedUrl);
    } catch (e) {
      console.error(e);
      setError('Falha ao gerar a imagem. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    generateImage();
  }, [exercise.id]);

  return (
    <div>
      <button
        onClick={onBack}
        className="flex items-center mb-6 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
      >
        <ChevronLeftIcon className="h-5 w-5 mr-1" />
        Voltar à lista
      </button>

      <div className="bg-gray-800 rounded-lg overflow-hidden shadow-xl">
        <div className="md:flex">
          <div className="md:flex-shrink-0 md:w-80 h-64 bg-gray-700 flex items-center justify-center">
            {isLoading ? (
              <LoadingSpinnerIcon className="h-12 w-12 text-cyan-400" />
            ) : error ? (
              <div className="text-center text-red-400 p-4">
                <p>{error}</p>
              </div>
            ) : (
              <img 
                className="h-full w-full object-cover" 
                src={imageUrl || ''} 
                alt={`Imagem gerada por IA para ${exercise.name}`} 
              />
            )}
          </div>
          <div className="p-8 flex flex-col justify-between">
            <div>
              <div className="uppercase tracking-wide text-sm text-cyan-400 font-semibold">{exercise.muscleGroup}</div>
              <h1 className="mt-2 text-3xl leading-tight font-extrabold text-white">{exercise.name}</h1>
            
              <div className="mt-6">
                <h2 className="text-xl font-semibold text-white mb-3">Instruções</h2>
                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  {exercise.instructions.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-6">
                <button
                    onClick={generateImage}
                    disabled={isLoading}
                    className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-500 bg-cyan-500 text-white shadow-md hover:bg-cyan-600 disabled:bg-gray-600 disabled:cursor-not-allowed"
                >
                    <SparklesIcon className="h-5 w-5" />
                    {isLoading ? 'A Gerar...' : 'Gerar Nova Imagem com IA'}
                </button>
            </div>
          </div>
        </div>
      </div>
      
      <WorkoutTracker exerciseId={exercise.id} />
    </div>
  );
};

export default ExerciseDetailView;