# 📚 TodoApp - Guía de Aprendizaje Completa

## 🎯 ¿Qué has aprendido con este proyecto?

### 🏗️ **Arquitectura del Proyecto**
```
Frontend (Angular)     ←→     Backend (.NET Core)     ←→     Database (SQLite)
    Port: 4200                    Port: 7075                   todoapp.db
```

---

## 📋 **1. Backend: API REST con .NET Core**

### **🎯 Conceptos Aprendidos:**

#### **API Controllers**
```csharp
[ApiController]
[Route("api/[controller]")]
public class TasksController : ControllerBase
{
    // GET /api/tasks - Obtener todas las tareas
    // POST /api/tasks - Crear nueva tarea
    // PUT /api/tasks/{id} - Actualizar tarea
    // DELETE /api/tasks/{id} - Eliminar tarea
}
```

#### **Entity Framework Core**
```csharp
public class TodoDbContext : DbContext
{
    public DbSet<TodoTask> Tasks { get; set; }
    
    // Configuración de entidades
    // Seed data inicial
    // Relaciones entre tablas
}
```

#### **Modelos y DTOs**
```csharp
// Entidad principal
public class TodoTask { ... }

// DTOs para transferencia
public class CreateTodoTaskDto { ... }
public class UpdateTodoTaskDto { ... }
```

#### **Configuración CORS**
```csharp
services.AddCors(options =>
{
    options.AddPolicy("AllowAngular", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});
```

---

## 🎨 **2. Frontend: Angular con TypeScript**

### **🎯 Conceptos Aprendidos:**

#### **Servicios HTTP**
```typescript
@Injectable()
export class TaskService {
    constructor(private http: HttpClient) {}
    
    getTasks(): Observable<TodoTask[]> {
        return this.http.get<TodoTask[]>(this.apiUrl);
    }
}
```

#### **Componentes Angular**
```typescript
@Component({
    selector: 'app-task-list',
    template: `...`,
    styles: [`...`]
})
export class TaskListComponent {
    // Lógica del componente
}
```

#### **Reactive Forms**
```typescript
taskForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['']
});
```

#### **Directivas Estructurales**
```html
<!-- *ngFor para listas -->
<div *ngFor="let task of tasks">{{ task.title }}</div>

<!-- *ngIf para condiciones -->
<div *ngIf="task.isCompleted">Completada</div>
```

#### **Data Binding**
```html
<!-- Property Binding -->
[checked]="task.isCompleted"

<!-- Event Binding -->
(click)="toggleTask(task)"

<!-- Two-way Binding -->
[(ngModel)]="task.title"
```

---

## 🔄 **3. Comunicación Frontend ↔ Backend**

### **Flujo de Datos:**
```
1. Angular Component → llama a → TaskService
2. TaskService → hace HTTP request → .NET API
3. .NET Controller → usa → Entity Framework
4. Entity Framework → consulta → SQLite Database
5. Response: Database → EF → Controller → HTTP → Service → Component
```

### **Ejemplo Completo:**
```typescript
// Angular: Crear tarea
createTask() {
    const newTask = { title: 'Aprender Angular', description: '...' };
    this.taskService.createTask(newTask).subscribe(task => {
        console.log('Tarea creada:', task);
    });
}
```

```csharp
// .NET: Endpoint para crear
[HttpPost]
public async Task<ActionResult<TodoTask>> CreateTask(CreateTodoTaskDto dto)
{
    var task = new TodoTask { Title = dto.Title, ... };
    _context.Tasks.Add(task);
    await _context.SaveChangesAsync();
    return CreatedAtAction(nameof(GetTask), new { id = task.Id }, task);
}
```

---

## 🛠️ **4. Herramientas y Tecnologías**

### **Frontend:**
- ✅ **Angular 17** - Framework SPA
- ✅ **TypeScript** - Tipado estático
- ✅ **Bootstrap 5** - Estilos responsive
- ✅ **Bootstrap Icons** - Iconografía
- ✅ **RxJS** - Programación reactiva

### **Backend:**
- ✅ **.NET Core 8** - Framework backend
- ✅ **Entity Framework Core** - ORM
- ✅ **SQLite** - Base de datos
- ✅ **Swagger** - Documentación API
- ✅ **CORS** - Comunicación cross-origin

---

## 🚀 **5. Cómo Ejecutar el Proyecto**

### **Backend (.NET Core):**
```bash
cd backend
dotnet restore
dotnet run
```
📍 URL: `https://localhost:7075`
📍 Swagger: `https://localhost:7075/swagger`

### **Frontend (Angular):**
```bash
cd frontend  
npm install
ng serve
```
📍 URL: `http://localhost:4200`

---

## 📈 **6. Próximos Pasos de Aprendizaje**

### **Nivel 2: Conceptos Intermedios**
- [ ] **Autenticación JWT** - Login/registro
- [ ] **Validaciones avanzadas** - Client + Server side
- [ ] **Paginación** - Para listas grandes
- [ ] **Filtros y búsqueda** - Funcionalidad avanzada
- [ ] **Unit Testing** - Angular + .NET tests

### **Nivel 3: Conceptos Avanzados**
- [ ] **State Management** - NgRx para Angular
- [ ] **Microservicios** - Dividir backend
- [ ] **Docker** - Containerización
- [ ] **CI/CD** - Pipelines automáticos
- [ ] **Cloud Deployment** - Azure/AWS

---

## 🎓 **Resumen de Logros**

✅ **API REST completa** con operaciones CRUD  
✅ **Entity Framework** configurado con SQLite  
✅ **Angular SPA** con componentes modulares  
✅ **Reactive Forms** con validaciones  
✅ **HttpClient** para comunicación HTTP  
✅ **CORS** configurado correctamente  
✅ **Bootstrap** para UI responsive  
✅ **TypeScript** para tipado fuerte  

**¡Felicidades! Has completado tu primera aplicación fullstack Angular + .NET Core** 🎉