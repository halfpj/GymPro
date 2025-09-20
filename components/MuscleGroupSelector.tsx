
import React from 'react';
import { MuscleGroup } from '../types';

interface MuscleGroupSelectorProps {
  selectedGroup: MuscleGroup;
  onSelectGroup: (group: MuscleGroup) => void;
}

const MuscleGroupSelector: React.FC<MuscleGroupSelectorProps> = ({ selectedGroup, onSelectGroup }) => {
  const muscleGroups = Object.values(MuscleGroup);

  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-4 text-cyan-300">Selecione um Grupo Muscular</h2>
      <div className="flex flex-wrap gap-2">
        {muscleGroups.map((group) => (
          <button
            key={group}
            onClick={() => onSelectGroup(group)}
            className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500 ${
              selectedGroup === group
                ? 'bg-cyan-500 text-white shadow-md'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {group}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MuscleGroupSelector;
