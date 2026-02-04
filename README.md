# PLV Platform - Monorepo de Capacidades Core 🚀

Este monorepo gestiona las librerías compartidas de **PlanVital**, diseñadas para ser consumidas de forma agnóstica por cualquier aplicación (Angular, React o Node.js).

---

## 🛠️ Stack Tecnológico
- **Gestor:** [NX Monorepo](https://nx.dev)
- **Paquetización:** [tsup](https://tsup.egoist.dev/) / tsc
- **Lenguaje:** TypeScript puro para lógica de negocio
- **Componentes:** Angular Standalone (UI Kit)

---

## 📦 Librerías Disponibles
1. **@plv/ui-kit**: Sistema de diseño basado en los estándares de la AFP.
2. **@plv/core**: Lógica de negocio crítica (Validador de RUT, utilidades de fecha).
3. **@plv/pubsub**: Motor de mensajería para desacoplamiento de componentes.

---

## 🚀 Comandos de Desarrollo

### Crear nuevas librerías o componentes
Para mantener el estándar de la plataforma, usa los scripts preconfigurados:
- **Nueva Lib de Lógica:** `npm run new:lib -- --name=nombre-lib --importPath=@plv/nombre-lib`
- **Nuevo Componente UI:** `nx generate @nx/angular:component --name=nombre --project=ui-kit --export`

### Empaquetado para consumo Externo (A posteriori)
Si necesitas usar estas librerías en un proyecto fuera de este monorepo (ej: portal de afiliados externo), genera el paquete físico:

```bash
# Generar paquete de lógica core
npm run pack:core

# Generar paquete de mensajería
npm run pack:pubsub