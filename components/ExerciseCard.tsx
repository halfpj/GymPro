
import React from 'react';
import { Exercise } from '../types';

interface ExerciseCardProps {
  exercise: Exercise;
  onSelect: (exercise: Exercise) => void;
}

const ExerciseCard: React.FC<ExerciseCardProps> = ({ exercise, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(exercise)}
      className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-cyan-500/20 transform hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
    >
      <div className="relative h-40 w-full">
        <img src={exercise.image} alt={exercise.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black opacity-40 group-hover:opacity-20 transition-opacity duration-300"></div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-md text-white group-hover:text-cyan-400 transition-colors duration-300">
          {exercise.name}
        </h3>
      </div>
    </div>
  );
};

export default ExerciseCard;
