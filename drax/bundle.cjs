const fs=require('fs'),es=require('esbuild')
const files=fs.readdirSync('public')
function embed(s){
 for(const f of files){
 if(!s.includes('/'+f))continue
 const mime={woff2:'font/woff2',webp:'image/webp',jpg:'image/jpeg',pdf:'application/pdf',svg:'image/svg+xml'}[f.split('.').pop()]
 if(mime)s=s.replaceAll('/'+f,'data:'+mime+';base64,'+fs.readFileSync('public/'+f).toString('base64'))
 }return s
}
const d='out/_next/static/css/',css=embed(fs.readdirSync(d).filter(n=>n.endsWith('css')).map(f=>fs.readFileSync(d+f,'utf8')).join(''))
const js=embed(es.buildSync({stdin:{contents:"import {createRoot} from 'react-dom/client';import Page from './app/page.tsx';createRoot(document.querySelector('#root')).render(<Page/>)",loader:'tsx',resolveDir:process.cwd()},bundle:true,jsx:'automatic',write:false,minify:true,define:{'process.env.NODE_ENV':'"production"'}}).outputFiles[0].text).replaceAll('</script','<\\/script')
fs.writeFileSync('../index.html','<!doctype html><html lang="en"><meta charset="utf-8"><title>Vepati Teja | DRaX</title><meta name="viewport" content="width=device-width, initial-scale=1">'+embed('<link rel="icon" href="/mark.svg">')+'<style>'+css+'</style><div id="root"></div><script>'+js+'</script></html>')
