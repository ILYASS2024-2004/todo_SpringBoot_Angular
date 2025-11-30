export interface Todo {
  id?: number;
  title: string;
  completed: boolean;
  // Ajout du champ importance (doit correspondre aux valeurs exactes du backend)
  importance?: 'IMPORTANTE' | 'INTERMEDIAIRE' | 'AUTRE';
}