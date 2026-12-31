import {readFileSync,writeFileSync} from 'node:fs'
const read=file=>readFileSync(file,'utf8')
const script=read('design.js').replace('export function','function')+read('view.js').replace(/^import .*$/m,'').replaceAll('export ','')
writeFileSync('Preview.html',read('index.html').split('<script')[0]+'<style>'+read('style.css')+'</style><script>'+script+read('offline.js')+'</script></body></html>')
