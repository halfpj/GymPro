import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import MuscleGroupSelector from './components/MuscleGroupSelector';
import ExerciseList from './components/ExerciseList';
import ExerciseDetailView from './components/ExerciseDetailView';
import { EXERCISES } from './data/exercises';
import { MuscleGroup, Exercise } from './types';

const App: React.FC = () => {
  const [selectedGroup, setSelectedGroup] = useState<MuscleGroup>(MuscleGroup.Peito);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

  const filteredExercises = useMemo(() => {
    return EXERCISES.filter(exercise => exercise.muscleGroup === selectedGroup);
  }, [selectedGroup]);

  const handleSelectGroup = (group: MuscleGroup) => {
    setSelectedGroup(group);
    setSelectedExercise(null); // Reset exercise when group changes
  };

  const handleSelectExercise = (exercise: Exercise) => {
    setSelectedExercise(exercise);
  };

  const handleBack = () => {
    setSelectedExercise(null);
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {selectedExercise ? (
          <ExerciseDetailView exercise={selectedExercise} onBack={handleBack} />
        ) : (
          <>
            <MuscleGroupSelector
              selectedGroup={selectedGroup}
              onSelectGroup={handleSelectGroup}
            />
            <ExerciseList
              exercises={filteredExercises}
              onSelectExercise={handleSelectExercise}
            />
          </>
        )}
      </main>
    </div>
  );
};

export default App;
