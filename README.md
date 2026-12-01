# Portafolio profesional - Paula Andrea Builes Loaiza

Portafolio personal construido con React, TypeScript y CSS moderno. Está pensado como carta de presentación para oportunidades backend / software developer, con contenido editable desde archivos de datos.

## Ejecutar localmente

```bash
npm install
npm run dev
```

Para crear una versión de producción:

```bash
npm run build
npm run preview
```

## Estructura principal

```text
src/
  components/   Componentes reutilizables de cada sección
  data/         Proyectos, experiencia, tecnologías y logros editables
  hooks/        Hooks reutilizables
  styles/       Estilos globales
  types/        Tipos TypeScript compartidos
```

## Lugares para personalizar

- Datos personales y enlaces: `src/data/profile.ts`
- Experiencia: `src/data/experience.ts`
- Proyectos: `src/data/projects.ts`
- Tecnologías: `src/data/technologies.ts`
- Logros: `src/data/achievements.ts`
- Imágenes y videos placeholder: carpeta `public/placeholders/`
- Videos de proyectos: carpeta `public/videos/`

Reemplaza los enlaces de ejemplo por tus URLs reales de GitHub, LinkedIn, correo, hoja de vida, imágenes y videos.

## Videos de proyectos

Para los proyectos con video, coloca los archivos en `public/videos/` con estos nombres:

- `spring-angular.mp4`
- `nest-flutter.mp4`

Después de agregar los archivos, configura `videoUrl` en las fichas correspondientes de `src/data/projects.ts` con `/videos/spring-angular.mp4` y `/videos/nest-flutter.mp4`.

## Static deployment

Run `npm ci`, `npm run lint`, `npm run build`, and `npm run preview` to check the production build locally.

Netlify can build the portfolio from a Git repository with the included `netlify.toml`. You can also upload the built `dist/` folder directly. The application needs no server or environment variables.

### GitHub Pages

Create an empty public repository named `paulabuiles.github.io` and push this project to its `main` branch. That repository name keeps the site and its assets at the domain root.

In the repository, open **Settings > Pages** and select **GitHub Actions** under **Build and deployment > Source**. Open **Actions > Deploy portfolio to GitHub Pages > Run workflow** for the first deployment. Further pushes to `main` deploy automatically.

Once the workflow succeeds, the public address is `https://paulabuiles.github.io/`. Verify the profile photo, project details and CV download on that URL.

Vercel also supports the Vite preset.

The download uses `public/paula-builes-cv-en.pdf`. Paula confirmed that this version can include her phone number.
