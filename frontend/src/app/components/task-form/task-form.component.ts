import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { CreateTodoTaskDto } from '../../models/todo-task.model';

@Component({
  selector: 'app-task-form',
  template: `
    <div class="card mb-4">
      <div class="card-header">
        <h5 class="mb-0">
          <i class="bi bi-plus-circle"></i>
          Agregar Nueva Tarea
        </h5>
      </div>
      <div class="card-body">
        <form [formGroup]="taskForm" (ngSubmit)="onSubmit()">
          <div class="mb-3">
            <label for="title" class="form-label">Título *</label>
            <input 
              type="text" 
              class="form-control" 
              id="title"
              formControlName="title"
              [class.is-invalid]="taskForm.get('title')?.invalid && taskForm.get('title')?.touched"
              placeholder="Ej: Aprender Angular">
            <div class="invalid-feedback" *ngIf="taskForm.get('title')?.invalid && taskForm.get('title')?.touched">
              El título es requerido y debe tener al menos 3 caracteres.
            </div>
          </div>
          
          <div class="mb-3">
            <label for="description" class="form-label">Descripción</label>
            <textarea 
              class="form-control" 
              id="description"
              formControlName="description"
              rows="3"
              placeholder="Descripción opcional de la tarea...">
            </textarea>
          </div>
          
          <div class="d-grid">
            <button 
              type="submit" 
              class="btn btn-primary"
              [disabled]="taskForm.invalid || isSubmitting">
              <span *ngIf="isSubmitting" class="spinner-border spinner-border-sm me-2" role="status"></span>
              <i class="bi bi-plus" *ngIf="!isSubmitting"></i>
              {{ isSubmitting ? 'Creando...' : 'Crear Tarea' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .card-header {
      background-color: #f8f9fa;
      border-bottom: 1px solid #dee2e6;
    }
    .bi {
      margin-right: 8px;
    }
  `]
})
export class TaskFormComponent {
  @Output() taskCreated = new EventEmitter<void>();
  
  taskForm: FormGroup;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService
  ) {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['']
    });
  }

  onSubmit() {
    if (this.taskForm.valid) {
      this.isSubmitting = true;
      
      const newTask: CreateTodoTaskDto = {
        title: this.taskForm.get('title')?.value,
        description: this.taskForm.get('description')?.value || undefined
      };

      this.taskService.createTask(newTask).subscribe({
        next: () => {
          this.taskForm.reset();
          this.taskCreated.emit();
          this.isSubmitting = false;
        },
        error: (error) => {
          console.error('Error creating task:', error);
          this.isSubmitting = false;
          // Aquí podrías mostrar un mensaje de error al usuario
        }
      });
    }
  }
}