import {view,initial} from './view.js'
import assert from 'node:assert/strict'
const h=(tag,p,...c)=>({tag,p,c})
function find(n,fn){if(!n||typeof n==='string')return;return fn(n)?n:n.c.map(x=>find(x,fn)).find(Boolean)}
let s=initial
const run=()=>view(h,s,x=>s={...s,...x})
for(const mode of ['Text','Image','Video','History']){
  s={...initial,mode}
  const screen=run()
  assert(find(screen,n=>n.p['aria-label']==='Menu'))
  if(mode==='Text')assert(find(screen,n=>n.tag==='textarea'))
  if(mode==='Image'||mode==='Video')assert(find(screen,n=>n.c.includes('Browse files')))
  if(mode==='Image'||mode==='Text'){
    find(screen,n=>n.c.includes('View example result')).p.onClick()
    assert(find(run(),n=>n.c.includes('82%')))
  }
  find(run(),n=>n.p['aria-label']==='Menu').p.onClick()
  find(run(),n=>n.tag==='button'&&n.c.includes('Settings')).p.onClick()
  assert(find(run(),n=>n.c.includes('Use dark mode')))
}
console.log('All view tests passed')
