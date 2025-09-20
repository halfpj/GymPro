import React, { useState } from 'react';
import { WorkoutSet } from '../types';
import { PlusIcon, CheckIcon } from './icons';

interface WorkoutTrackerProps {
  exerciseId: number;
}

const WorkoutTracker: React.FC<WorkoutTrackerProps> = ({ exerciseId }) => {
  const [sets, setSets] = useState<WorkoutSet[]>([]);
  const [currentSet, setCurrentSet] = useState<WorkoutSet>({ reps: 8, weight: 0 });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCurrentSet(prev => ({ ...prev, [name]: parseInt(value, 10) || 0 }));
  };

  const addSet = () => {
    if (currentSet.reps > 0) {
      setSets(prev => [...prev, currentSet]);
      // Optional: Reset for next set
      // setCurrentSet({ reps: 8, weight: currentSet.weight });
    }
  };

  return (
    <div className="mt-8 bg-gray-800 p-6 rounded-lg">
      <h3 className="text-lg font-semibold mb-4 text-cyan-400">Registar Treino</h3>
      
      {/* Completed Sets */}
      <div className="space-y-2 mb-4">
        {sets.map((set, index) => (
          <div key={index} className="flex items-center justify-between bg-gray-700 p-3 rounded">
            <span className="font-medium">Série {index + 1}</span>
            <div className="text-gray-300">
              <span>{set.reps} reps</span>
              <span className="mx-2">x</span>
              <span>{set.weight} kg</span>
            </div>
            <CheckIcon className="h-5 w-5 text-green-400" />
          </div>
        ))}
        {sets.length === 0 && <p className="text-gray-500 text-sm">Nenhuma série registada ainda.</p>}
      </div>

      {/* Add Set Form */}
      <div className="flex items-center gap-4 mt-4">
        <div className="flex-1">
          <label htmlFor="reps" className="block text-xs font-medium text-gray-400 mb-1">Repetições</label>
          <input
            type="number"
            id="reps"
            name="reps"
            value={currentSet.reps}
            onChange={handleInputChange}
            className="w-full bg-gray-900 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
          />
        </div>
        <div className="flex-1">
          <label htmlFor="weight" className="block text-xs font-medium text-gray-400 mb-1">Peso (kg)</label>
          <input
            type="number"
            id="weight"
            name="weight"
            value={currentSet.weight}
            onChange={handleInputChange}
            className="w-full bg-gray-900 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
          />
        </div>
        <button
          onClick={addSet}
          className="self-end p-3 bg-cyan-500 hover:bg-cyan-600 rounded-md text-white transition-colors duration-200"
          aria-label="Adicionar série"
        >
          <PlusIcon className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};

export default WorkoutTracker;
