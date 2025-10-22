import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { TodoTask, UpdateTodoTaskDto } from '../../models/todo-task.model';

@Component({
  selector: 'app-task-list',
  template: `
    <div class="card">
      <div class="card-header d-flex justify-content-between align-items-center">
        <h5 class="mb-0">
          <i class="bi bi-list-task"></i>
          {{ getFilterTitle() }}
        </h5>
        <span class="badge bg-secondary">{{ filteredTasks.length }} tareas</span>
      </div>
      <div class="card-body p-0">
        <div *ngIf="isLoading" class="text-center p-4">
          <div class="spinner-border" role="status">
            <span class="visually-hidden">Cargando...</span>
          </div>
        </div>
        
        <div *ngIf="!isLoading && filteredTasks.length === 0" class="text-center p-4 text-muted">
          <i class="bi bi-inbox display-4 d-block mb-3"></i>
          <p>{{ getEmptyMessage() }}</p>
        </div>
        
        <div class="list-group list-group-flush" *ngIf="!isLoading && filteredTasks.length > 0">
          <div 
            *ngFor="let task of filteredTasks; trackBy: trackByTaskId" 
            class="list-group-item d-flex justify-content-between align-items-start">
            
            <div class="d-flex align-items-start flex-grow-1">
              <div class="form-check me-3 mt-1">
                <input 
                  class="form-check-input" 
                  type="checkbox" 
                  [id]="'task-' + task.id"
                  [checked]="task.isCompleted"
                  (change)="toggleTask(task)">
              </div>
              
              <div class="flex-grow-1" [class.text-decoration-line-through]="task.isCompleted">
                <h6 class="mb-1" [class.text-muted]="task.isCompleted">
                  {{ task.title }}
                </h6>
                <p class="mb-1 small text-muted" *ngIf="task.description">
                  {{ task.description }}
                </p>
                <small class="text-muted">
                  Creado: {{ formatDate(task.createdAt) }}
                  <span *ngIf="task.completedAt"> • Completado: {{ formatDate(task.completedAt) }}</span>
                </small>
              </div>
            </div>
            
            <div class="dropdown">
              <button 
                class="btn btn-sm btn-outline-secondary dropdown-toggle" 
                type="button" 
                [id]="'dropdown-' + task.id"
                data-bs-toggle="dropdown">
                <i class="bi bi-three-dots"></i>
              </button>
              <ul class="dropdown-menu">
                <li>
                  <button 
                    class="dropdown-item" 
                    (click)="editTask(task)">
                    <i class="bi bi-pencil"></i> Editar
                  </button>
                </li>
                <li><hr class="dropdown-divider"></li>
                <li>
                  <button 
                    class="dropdown-item text-danger" 
                    (click)="deleteTask(task)">
                    <i class="bi bi-trash"></i> Eliminar
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .form-check-input:checked {
      background-color: #198754;
      border-color: #198754;
    }
    .dropdown-toggle::after {
      display: none;
    }
    .bi {
      margin-right: 4px;
    }
  `]
})
export class TaskListComponent implements OnInit {
  @Input() filter: 'all' | 'pending' | 'completed' = 'all';
  @Output() taskUpdated = new EventEmitter<void>();
  @Output() taskDeleted = new EventEmitter<void>();

  tasks: TodoTask[] = [];
  filteredTasks: TodoTask[] = [];
  isLoading = false;

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.loadTasks();
  }

  ngOnChanges() {
    this.filterTasks();
  }

  loadTasks() {
    this.isLoading = true;
    
    const serviceCall = this.filter === 'completed' 
      ? this.taskService.getCompletedTasks()
      : this.filter === 'pending'
      ? this.taskService.getPendingTasks()
      : this.taskService.getTasks();

    serviceCall.subscribe({
      next: (tasks) => {
        this.tasks = tasks;
        this.filterTasks();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading tasks:', error);
        this.isLoading = false;
      }
    });
  }

  filterTasks() {
    switch (this.filter) {
      case 'completed':
        this.filteredTasks = this.tasks.filter(task => task.isCompleted);
        break;
      case 'pending':
        this.filteredTasks = this.tasks.filter(task => !task.isCompleted);
        break;
      default:
        this.filteredTasks = [...this.tasks];
    }
  }

  toggleTask(task: TodoTask) {
    const updateDto: UpdateTodoTaskDto = {
      title: task.title,
      description: task.description,
      isCompleted: !task.isCompleted
    };

    this.taskService.updateTask(task.id, updateDto).subscribe({
      next: () => {
        task.isCompleted = !task.isCompleted;
        if (task.isCompleted) {
          task.completedAt = new Date().toISOString();
        } else {
          task.completedAt = undefined;
        }
        this.taskUpdated.emit();
      },
      error: (error) => {
        console.error('Error updating task:', error);
      }
    });
  }

  editTask(task: TodoTask) {
    const newTitle = prompt('Nuevo título:', task.title);
    if (newTitle && newTitle.trim()) {
      const updateDto: UpdateTodoTaskDto = {
        title: newTitle.trim(),
        description: task.description,
        isCompleted: task.isCompleted
      };

      this.taskService.updateTask(task.id, updateDto).subscribe({
        next: () => {
          task.title = newTitle.trim();
          this.taskUpdated.emit();
        },
        error: (error) => {
          console.error('Error updating task:', error);
        }
      });
    }
  }

  deleteTask(task: TodoTask) {
    if (confirm(`¿Estás seguro de eliminar la tarea "${task.title}"?`)) {
      this.taskService.deleteTask(task.id).subscribe({
        next: () => {
          this.tasks = this.tasks.filter(t => t.id !== task.id);
          this.filterTasks();
          this.taskDeleted.emit();
        },
        error: (error) => {
          console.error('Error deleting task:', error);
        }
      });
    }
  }

  trackByTaskId(index: number, task: TodoTask): number {
    return task.id;
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }

  getFilterTitle(): string {
    switch (this.filter) {
      case 'completed': return 'Tareas Completadas';
      case 'pending': return 'Tareas Pendientes';
      default: return 'Todas las Tareas';
    }
  }

  getEmptyMessage(): string {
    switch (this.filter) {
      case 'completed': return 'No hay tareas completadas';
      case 'pending': return 'No hay tareas pendientes';
      default: return 'No hay tareas creadas';
    }
  }
}