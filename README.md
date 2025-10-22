# 🎯 TodoApp - Gestor de Tareas Fullstack

[![Angular](https://img.shields.io/badge/Angular-17+-DD0031?style=flat&logo=angular)](https://angular.io/)
[![.NET Core](https://img.shields.io/badge/.NET-8.0-512BD4?style=flat&logo=dotnet)](https://dotnet.microsoft.com/)
[![SQLite](https://img.shields.io/badge/SQLite-003B57?style=flat&logo=sqlite)](https://sqlite.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.9+-3178C6?style=flat&logo=typescript)](https://www.typescriptlang.org/)

> **Proyecto educativo completo** para aprender el stack Angular + .NET Core con operaciones CRUD, Entity Framework y comunicación HTTP.

## 📸 Screenshots

🚀 **API ejecutándose**: `http://localhost:5001`  
� **Frontend ejecutándose**: `http://localhost:4200`  
📊 **Swagger UI**: `http://localhost:5001/swagger`  

## �🎯 Objetivo de Aprendizaje

Dominar el flujo completo **frontend ↔ backend** y las bases de:
- ✅ **HttpClient** (Angular)
- ✅ **API Controllers** (.NET Core)  
- ✅ **Entity Framework Core**
- ✅ **Operaciones CRUD**
- ✅ **Inyección de dependencias**
- ✅ **Async/Await**

## 📁 Estructura del Proyecto

```
TodoApp/
├── 📁 backend/                    # 🎯 API .NET Core
│   ├── Controllers/              # 🎮 API Controllers (TasksController)
│   ├── Models/                   # 📋 Entidades y DTOs
│   ├── Data/                     # 🗄️ Entity Framework Context
│   ├── Properties/               # ⚙️ Configuración de launch
│   ├── Program.cs                # 🚀 Configuración de la aplicación
│   └── TodoApp.Backend.csproj    # 📦 Proyecto .NET
├── 📁 frontend/                   # 🎨 Aplicación Angular
│   ├── src/app/
│   │   ├── components/           # 🧩 Componentes (TaskList, TaskForm)
│   │   ├── services/             # 🔗 Servicios HTTP (TaskService)
│   │   ├── models/               # 📝 Interfaces TypeScript
│   │   └── app.module.ts         # 📦 Módulo principal
│   ├── angular.json              # ⚙️ Configuración Angular CLI
│   └── package.json              # 📦 Dependencias npm
├── 📁 .vscode/                    # 🛠️ Configuración VS Code
│   └── tasks.json                # ⚡ Tareas automatizadas
├── 📄 README.md                   # 📖 Este archivo
├── 📄 GETTING_STARTED.md          # 🚀 Guía de inicio rápido
└── 📄 LEARNING_GUIDE.md           # 🎓 Conceptos detallados
```

## 🚀 Tecnologías Utilizadas

### 🎨 Frontend (Angular)
| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **Angular** | 17+ | Framework SPA |
| **TypeScript** | 4.9+ | Tipado estático |
| **Bootstrap** | 5.3+ | UI responsive |
| **RxJS** | 7.8+ | Programación reactiva |
| **HttpClient** | - | Comunicación HTTP |

### 🎯 Backend (.NET Core)
| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **ASP.NET Core** | 8.0 | Framework web API |
| **Entity Framework Core** | 8.0 | ORM para base de datos |
| **SQLite** | - | Base de datos ligera |
| **Swagger** | - | Documentación API |

## �️ Instalación y Ejecución

### 📋 Prerrequisitos
- [Node.js 18+](https://nodejs.org/)
- [.NET 8.0 SDK](https://dotnet.microsoft.com/download)
- [Angular CLI](https://angular.io/cli): `npm install -g @angular/cli`

### 🚀 Opción 1: Ejecución Automática (VS Code)
```bash
# Abrir en VS Code
code .

# Ejecutar tarea: "Start Full Application"
# Ctrl+Shift+P → Tasks: Run Task → Start Full Application
```

### � Opción 2: Ejecución Manual

**Backend (.NET Core):**
```bash
cd backend
dotnet restore
dotnet run
# 🚀 API disponible en: http://localhost:5001
# 📊 Swagger UI en: http://localhost:5001/swagger
```

**Frontend (Angular):**
```bash
cd frontend
npm install
ng serve
# 🌐 App disponible en: http://localhost:4200
```

## 📝 Funcionalidades Implementadas

- ✅ **Crear** nuevas tareas
- ✅ **Listar** todas las tareas  
- ✅ **Marcar** tareas como completadas
- ✅ **Editar** título de tareas existentes
- ✅ **Eliminar** tareas
- ✅ **Filtrar** tareas (todas, pendientes, completadas)
- ✅ **Contadores** dinámicos por estado
- ✅ **Persistencia** en SQLite
- ✅ **Interfaz responsive** con Bootstrap

## 🎓 Conceptos de Aprendizaje

### 🎨 Angular Frontend
```typescript
// ✅ Componentes con binding
@Component({
  template: `<div *ngFor="let task of tasks">{{task.title}}</div>`
})

// ✅ Reactive Forms
this.taskForm = this.fb.group({
  title: ['', [Validators.required]]
});

// ✅ Servicios HTTP
getTasks(): Observable<TodoTask[]> {
  return this.http.get<TodoTask[]>(this.apiUrl);
}
```

### 🎯 .NET Core Backend
```csharp
// ✅ API Controller
[ApiController]
[Route("api/[controller]")]
public class TasksController : ControllerBase

// ✅ Entity Framework
await _context.Tasks.ToListAsync();

// ✅ Inyección de dependencias
public TasksController(TodoDbContext context)
```

## 🔗 Endpoints de la API

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/tasks` | Obtener todas las tareas |
| `GET` | `/api/tasks/{id}` | Obtener tarea por ID |
| `POST` | `/api/tasks` | Crear nueva tarea |
| `PUT` | `/api/tasks/{id}` | Actualizar tarea |
| `DELETE` | `/api/tasks/{id}` | Eliminar tarea |
| `GET` | `/api/tasks/completed` | Obtener tareas completadas |
| `GET` | `/api/tasks/pending` | Obtener tareas pendientes |

## 📚 Documentación Adicional

- 📖 **[GETTING_STARTED.md](GETTING_STARTED.md)** - Guía de instalación paso a paso
- 🎓 **[LEARNING_GUIDE.md](LEARNING_GUIDE.md)** - Conceptos técnicos detallados
- 📊 **Swagger UI** - `http://localhost:5001/swagger` (cuando el backend esté ejecutándose)

## 🤝 Contribuir

1. Fork el proyecto
2. Crea tu rama de feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 🎯 Próximos Pasos

- [ ] Autenticación JWT
- [ ] Paginación de resultados
- [ ] Validaciones avanzadas
- [ ] Unit Testing
- [ ] Docker deployment

---

⭐ **¡Dale una estrella si este proyecto te ayudó a aprender!** ⭐