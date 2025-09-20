
export enum MuscleGroup {
  Peito = "Peito",
  Costas = "Costas",
  Pernas = "Pernas",
  Ombros = "Ombros",
  Bracos = "Braços",
  Core = "Core / Abdómen",
  Cardio = "Cardio / Funcionais",
}

export interface Exercise {
  id: number;
  name: string;
  muscleGroup: MuscleGroup;
  image: string;
  instructions: string[];
}

export interface WorkoutSet {
  reps: number;
  weight: number;
}
