import { Component, signal, effect, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Nécessaire pour le <select>
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { TodoService } from './services/todo.service';
import { Todo } from './models/todo.model';

@Component({
  selector: 'app-root',
  imports: [CommonModule, MatIconModule, MatButtonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  // --- ÉTATS ---
  todos = signal<Todo[]>([]);
  isLoading = signal(true);
  isDark = signal(window.matchMedia('(prefers-color-scheme: dark)').matches);
  
  // Stocke l'importance choisie dans le menu (par défaut 'AUTRE')
  selectedImportance = signal<'IMPORTANTE' | 'INTERMEDIAIRE' | 'AUTRE'>('AUTRE');

  // --- LOGIQUE DE TRI AUTOMATIQUE ---
  priorityMap: Record<string, number> = {
    'IMPORTANTE': 3,
    'INTERMEDIAIRE': 2,
    'AUTRE': 1
  };

  // Liste calculée automatiquement :
  // 1. Les tâches non terminées d'abord.
  // 2. Ensuite triées par importance.
  sortedTodos = computed(() => {
    return [...this.todos()].sort((a, b) => {
      // Règle 1 : Tâches terminées tout en bas
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1;
      }
      // Règle 2 : Par importance (Urgent en haut)
      const scoreA = this.priorityMap[a.importance || 'AUTRE'] || 0;
      const scoreB = this.priorityMap[b.importance || 'AUTRE'] || 0;
      return scoreB - scoreA;
    });
  });

  constructor(private todoService: TodoService) {
    this.loadTodos();

    // Dark mode auto
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    media.addEventListener('change', e => this.isDark.set(e.matches));
    effect(() => {
      document.documentElement.dataset['theme'] = this.isDark() ? 'dark' : 'light';
    });
  }

  loadTodos() {
    this.todoService.getTodos().subscribe({
      next: (data) => {
        this.todos.set(data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  addTodo(title: string) {
    if (!title.trim()) return;

    const newTodo: Todo = { 
      title, 
      completed: false, 
      importance: this.selectedImportance() 
    };

    this.todoService.addTodo(newTodo).subscribe(todo => {
      this.todos.update(t => [...t, todo]);
      this.selectedImportance.set('AUTRE'); // Reset à faible après ajout
    });
  }

  toggle(todo: Todo) {
    const updated = { ...todo, completed: !todo.completed };
    this.todoService.updateTodo(updated).subscribe(() => {
      this.todos.update(t => t.map(x => x.id === todo.id ? updated : x));
    });
  }

  // FIX DU DELETE (Plus besoin de refresh)
  delete(id?: number) {
    if (!id) return;
    this.todoService.deleteTodo(id).subscribe(() => {
      // Utilisation de != pour éviter les bugs de type (string vs number)
      this.todos.update(list => list.filter(t => t.id != id));
    });
  }

  toggleTheme() {
    this.isDark.set(!this.isDark());
  }
}