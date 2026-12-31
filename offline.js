// Lightweight DOM adapter for the dependency-free local preview only.
function dom(tag,props,...children){
  const svg=['svg','g','path'].includes(tag)
  const el=svg?document.createElementNS('http://www.w3.org/2000/svg',tag):document.createElement(tag)
  for(const [key,value] of Object.entries(props)){
    if(key==='style')Object.assign(el.style,value)
    else if(key.startsWith('on'))el.addEventListener(key.slice(2).toLowerCase(),value)
    else if(svg)el.setAttribute(key==='viewBox'||key==='preserveAspectRatio'?key:key.replace(/[A-Z]/g,x=>'-'+x.toLowerCase()),value)
    else if(key.startsWith('aria-'))el.setAttribute(key,value)
    else el[key]=value
  }
  el.append(...children.filter(x=>x!=null))
  return el
}
let state=initial
function refresh(changes){
  state={...state,...changes}
  document.getElementById('root').replaceChildren(view(dom,state,refresh))
}
refresh({})
