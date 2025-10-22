import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div class="container mt-4">
      <div class="row">
        <div class="col-md-8 offset-md-2">
          <h1 class="text-center mb-4">
            <i class="bi bi-check-square"></i>
            TodoApp - Gestor de Tareas
          </h1>
          
          <!-- Componente para agregar tareas -->
          <app-task-form (taskCreated)="onTaskCreated()"></app-task-form>
          
          <!-- Filtros -->
          <div class="row mb-3">
            <div class="col-12">
              <div class="btn-group w-100" role="group">
                <button 
                  type="button" 
                  class="btn" 
                  [class.btn-primary]="currentFilter === 'all'" 
                  [class.btn-outline-primary]="currentFilter !== 'all'"
                  (click)="setFilter('all')">
                  Todas ({{totalTasks}})
                </button>
                <button 
                  type="button" 
                  class="btn" 
                  [class.btn-warning]="currentFilter === 'pending'" 
                  [class.btn-outline-warning]="currentFilter !== 'pending'"
                  (click)="setFilter('pending')">
                  Pendientes ({{pendingTasks}})
                </button>
                <button 
                  type="button" 
                  class="btn" 
                  [class.btn-success]="currentFilter === 'completed'" 
                  [class.btn-outline-success]="currentFilter !== 'completed'"
                  (click)="setFilter('completed')">
                  Completadas ({{completedTasks}})
                </button>
              </div>
            </div>
          </div>
          
          <!-- Lista de tareas -->
          <app-task-list 
            [filter]="currentFilter"
            (taskUpdated)="onTaskUpdated()"
            (taskDeleted)="onTaskDeleted()">
          </app-task-list>
        </div>
      </div>
    </div>
  `,
  styles: [`
    h1 {
      color: #495057;
      font-weight: 300;
    }
    .bi {
      margin-right: 8px;
    }
  `]
})
export class AppComponent {
  currentFilter: 'all' | 'pending' | 'completed' = 'all';
  totalTasks = 0;
  pendingTasks = 0;
  completedTasks = 0;

  setFilter(filter: 'all' | 'pending' | 'completed') {
    this.currentFilter = filter;
  }

  onTaskCreated() {
    this.updateCounts();
  }

  onTaskUpdated() {
    this.updateCounts();
  }

  onTaskDeleted() {
    this.updateCounts();
  }

  private updateCounts() {
    // Los contadores se actualizarán desde el componente task-list
    // Este método puede expandirse para llamar al servicio si es necesario
  }
}