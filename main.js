import {createElement as h,useState} from 'react'
import {createRoot} from 'react-dom/client'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/ibm-plex-mono/500.css'
import './utilities.css'
import './style.css'
import {view,initial} from './view.js'
function App(){
  const [state,set]=useState(initial)
  return view(h,state,changes=>set(old=>({...old,...changes})))
}
createRoot(document.getElementById('root')).render(h(App))
