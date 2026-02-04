const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '../../');
const distDir = path.join(rootDir, 'dist/libs');
const releaseDir = path.join(rootDir, 'releases');


if (fs.existsSync(releaseDir)) {
  fs.rmSync(releaseDir, { recursive: true, force: true });
}
fs.mkdirSync(releaseDir);

try {
  console.log('Compilando librerías con NX...');
  execSync('npx nx run-many -t build --all', { stdio: 'inherit', cwd: rootDir });

  const libs = fs.readdirSync(distDir);
  
  libs.forEach(lib => {
    const libPath = path.join(distDir, lib);
    if (fs.lstatSync(libPath).isDirectory()) {
      console.log(` Empaquetando ${lib}...`);
      
      execSync('npm pack', { cwd: libPath, stdio: 'inherit' });
      
      const files = fs.readdirSync(libPath);
      const tarball = files.find(f => f.endsWith('.tgz'));
      
      if (tarball) {
        fs.renameSync(path.join(libPath, tarball), path.join(releaseDir, tarball));
        console.log(`✅ Artefacto listo: ${tarball}`);
      }
    }
  });

  console.log('Proceso completado. Todos los paquetes están en /releases');
} catch (error) {
  console.error('Error durante el build:', error);
  process.exit(1);
}