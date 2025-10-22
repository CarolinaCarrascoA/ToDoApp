# TodoApp Fullstack - Guía de Instalación

## 🚀 Inicio Rápido

### 1. Clonar el repositorio
```bash
git clone <tu-repositorio>
cd TodoApp
```

### 2. Configurar Backend (.NET Core)
```bash
cd backend
dotnet restore
dotnet build
dotnet run
```
El backend estará disponible en: `https://localhost:7075`

### 3. Configurar Frontend (Angular)
```bash
cd frontend
npm install
ng serve
```
El frontend estará disponible en: `http://localhost:4200`

## 📋 Checklist de Desarrollo

### Backend API
- [ ] Crear proyecto .NET Core Web API
- [ ] Configurar Entity Framework Core con SQLite
- [ ] Crear modelo Task
- [ ] Implementar DbContext
- [ ] Crear TasksController con CRUD
- [ ] Configurar CORS para Angular
- [ ] Probar endpoints con Swagger

### Frontend Angular
- [ ] Crear proyecto Angular
- [ ] Crear modelos TypeScript
- [ ] Crear servicio TaskService
- [ ] Crear componente TaskList
- [ ] Crear componente TaskForm
- [ ] Implementar routing
- [ ] Conectar con Backend API

## 🔗 URLs de Desarrollo

- **Frontend**: http://localhost:4200
- **Backend API**: https://localhost:7075
- **Swagger UI**: https://localhost:7075/swagger

## 📚 Próximos Pasos

1. Ejecutar ambos servidores (backend y frontend)
2. Probar la creación de tareas desde Angular
3. Verificar persistencia en SQLite
4. Implementar filtros y edición
5. Añadir validaciones