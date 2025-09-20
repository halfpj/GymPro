
import React from 'react';
import { Exercise } from '../types';
import ExerciseCard from './ExerciseCard';

interface ExerciseListProps {
  exercises: Exercise[];
  onSelectExercise: (exercise: Exercise) => void;
}

const ExerciseList: React.FC<ExerciseListProps> = ({ exercises, onSelectExercise }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4 text-cyan-300">Exercícios</h2>
      {exercises.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {exercises.map((exercise) => (
            <ExerciseCard
              key={exercise.id}
              exercise={exercise}
              onSelect={onSelectExercise}
            />
          ))}
        </div>
      ) : (
        <p className="text-gray-400">Nenhum exercício encontrado para este grupo muscular.</p>
      )}
    </div>
  );
};

export default ExerciseList;
