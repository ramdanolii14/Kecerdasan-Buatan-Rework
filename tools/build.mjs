import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync, copyFileSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist')
for (const file of readdirSync('src').filter(n=>n.endsWith('.ts'))) {
  const js=stripTypeScriptTypes(readFileSync('src/'+file,'utf8'),{mode:'transform'})
  writeFileSync('dist/'+file.replace('.ts','.js'),js.replaceAll(/(from ['"]\.\/[\w-]+)\.ts(['"])/g,'$1.js$2'))
}
const html=readFileSync('src/index.html','utf8').replace('<!--icons-->',readFileSync('assets/icons.svg','utf8'))
writeFileSync('dist/index.html',html)
copyFileSync('src/app.css','dist/app.css')
copyFileSync('assets/database.svg','dist/database.svg')
copyFileSync('assets/LICENSE-Lucide.txt','dist/LICENSE-Lucide.txt')
