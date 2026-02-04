const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '../../');
const distDir = path.join(rootDir, 'dist/libs');
const releaseDir = path.join(rootDir, 'releases');

if (fs.existsSync(releaseDir)) fs.rmSync(releaseDir, { recursive: true, force: true });
fs.mkdirSync(releaseDir);

const targets = fs.readdirSync(distDir);

targets.forEach(target => {
  const targetPath = path.join(distDir, target);
  
  if (fs.lstatSync(targetPath).isDirectory()) {
    console.log(`Generando paquete para: ${target}...`);
    
    try {
      execSync(`npm pack`, { cwd: targetPath, shell: true });
      
      const files = fs.readdirSync(targetPath);
      const tarball = files.find(f => f.endsWith('.tgz'));
      
      if (tarball) {
        fs.renameSync(path.join(targetPath, tarball), path.join(releaseDir, tarball));
        console.log(` Listo: releases/${tarball}`);
      }
    } catch (err) {
      console.error(` Error empaquetando ${target}:`, err.message);
    }
  }
});

console.log(' ¡Proceso completado!');