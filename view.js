import {design} from './design.js'
const modes=['Text','Image','Video','History']
const sections=['Detection','Heatmap','History & privacy','Reports','Appearance','Account']
export const initial={mode:'Text',menu:'',sample:false,dark:false,section:'Appearance',history:[],save:true,heat:true}
const tree=(tag,props,...children)=>({tag,props,children})
const screens=[0,1,2,3,4].map(i=>design(tree,i))
let draft='', media=null
export function view(h,s,update){
  const {mode,menu,sample}=s
  const video=mode==='Video', text=mode==='Text'
  const id=text?(sample?0:1):sample?4:3
  const close=()=>update({menu:''})
  const go=(mode,sample=false)=>{
    if(media){URL.revokeObjectURL(media.url);media=null}
    update({mode,menu:'',sample,history:sample&&s.save?[mode,...s.history]:s.history})
  }
  const button=(name,fn)=>h('button',{onClick:fn},name)
  const open=name=>update({menu:name})
  const pick=file=>{
    if(!file)return
    if(!(video?'video/mp4 video/webm video/quicktime':'image/png image/jpeg image/webp').split(' ').includes(file.type))return open('Unsupported file')
    if(media)URL.revokeObjectURL(media.url)
    media={name:file.name,url:URL.createObjectURL(file)}
    update({menu:'',sample:false})
  }
  const action=fn=>({role:'button',tabIndex:0,onClick:fn,onKeyDown:e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();fn()}}})
  const count=()=> (draft.trim()?draft.trim().split(/\s+/).length:0)+' words · '+draft.length+' characters'
  function render(n,path='',account=false){
    if(typeof n==='string'){
      if(account)return n
      if(path==='20400'&&id===1)return count()
      if(path==='200100'&&id===4&&!s.heat)return 'HEATMAP OFF'
      if(video&&path.startsWith('2'))return n.replaceAll('Image','Video').replaceAll('an image','a video').replaceAll('image','video').replace('JPG, PNG, WebP','MP4, WebM, MOV').replace('Texture and detail','Frame consistency').replace('Unusual textures or inconsistent fine details.','Details that shift between consecutive frames.')
      return n
    }
    const {tag,props,children}=n
    const p={...props,style:{...props.style}}
    if(account){
      const name={'010':'Add account','011':'Switch account','020':'Settings','021':'Help','022':'About us','030':'Log out'}[path]
      if(name)Object.assign(p,action(()=>open(name)))
    }else{
      if(!path)p.className='page'
      if(path==='001')Object.assign(p,action(()=>open('My account')))
      if(path==='11')Object.assign(p,action(()=>open('Menu')),{'aria-label':'Menu'})
      if(/^10\d$/.test(path)){
        const name=modes[+path[2]]
        p.style.backgroundColor=name===mode?'#C6F456':'#FFFEFC'
        Object.assign(p,action(()=>go(name)))
      }
      if(path==='2'&&mode==='History')return h('section',{},h('h1',{},'History'),s.history.length?null:'No examples viewed in this session.',...s.history.map((m,i)=>button((i+1)+'. '+m+' · Example result',()=>go(m,true))),button('Clear history',()=>update({history:[]})))
      if(path==='202'&&id===1)return h('div',{...p,className:'editor'},h('span',{},'01'),h('textarea',{'aria-label':'Text canvas',defaultValue:draft,placeholder:'Paste or type your text here…',onInput:e=>{draft=e.target.value;document.getElementById('count').textContent=count()}}))
      if(path==='2040'&&id===1)p.id='count'
      if(path==='2041'&&text)Object.assign(p,action(()=>open('Text analysis')))
      if(path==='20011'&&id===0)Object.assign(p,action(()=>go('Text')))
      if(path==='202'&&id===3){
        p.onDragOver=e=>e.preventDefault()
        p.onDrop=e=>{e.preventDefault();pick(e.dataTransfer.files[0])}
        if(media)return h('div',{...p,className:'preview'},h(video?'video':'img',{src:media.url,controls:video,alt:media.name}),media.name,button('Remove',()=>go(mode)))
      }
      if(path==='20202'&&id===3)Object.assign(p,action(()=>document.getElementById('file').click()))
      if(id===4&&path==='2001')Object.assign(p,action(()=>update({heat:!s.heat})))
      if(id===4&&path.startsWith('2020')&&path.length===5&&path!=='20200'&&!s.heat)return null
      if(tag==='img'){p.src=p.style.backgroundImage.slice(4,-1);p.alt='Paper sample · mountain lake';delete p.style.backgroundImage}
    }
    return h(tag,p,...children.map((child,i)=>render(child,path+i,account)))
  }
  const settings={
    Appearance:()=>button(s.dark?'Use light mode':'Use dark mode',()=>update({dark:!s.dark})),
    Detection:()=> 'Example results only. No detection service is connected.',
    Heatmap:()=>button('Image heatmap · '+(s.heat?'On':'Off'),()=>update({heat:!s.heat})),
    'History & privacy':()=>button('Remember examples this session · '+(s.save?'On':'Off'),()=>update({save:!s.save,history:s.save?[]:s.history})),
    Reports:()=>button('Print current page / Save PDF',()=>{close();setTimeout(()=>window.print(),100)}),
    Account:()=> 'User · Demo account'
  }
  function dialog(){
    if(menu==='My account')return render(screens[2],'',true)
    if(menu==='Menu')return h('nav',{},...modes.map(m=>button(m,()=>go(m))),...['Settings','Help','About us'].map(m=>button(m,()=>open(m))))
    if(menu==='Settings')return h('div',{},...sections.map(m=>button(m,()=>update({section:m}))),h('h3',{},s.section),settings[s.section]())
    return {'About us':'Truthlens · A workspace for reviewing possible signs of AI-generated content.',Help:'Paste text or browse for a local file. Example scores refer only to the supplied samples.','Text analysis':h('div',{},'No detector is connected. Your text stays on this device.',button('View sample result',()=>go('Text',true))),'Unsupported file':'Choose a supported file type for this mode.'}[menu]||'This is a demo account. Authentication is not connected.'
  }
  return h('main',{className:s.dark?'dark':'',onKeyDown:e=>{if(e.key==='Escape')close()}},
    render(screens[id]),h('input',{hidden:true,type:'file',id:'file',accept:video?'video/mp4,video/webm,video/quicktime':'image/jpeg,image/png,image/webp',onChange:e=>{pick(e.target.files[0]);e.target.value=''}}),
    h('aside',{className:'flex flex-wrap gap-3'},button(s.dark?'Light mode':'Dark mode',()=>update({dark:!s.dark})),mode==='History'||video?null:button(sample?'Back to input':'View example result',()=>go(mode,!sample))),
    menu?h('div',{className:'shade',onClick:e=>{if(e.target===e.currentTarget)close()}},h('article',{role:'dialog','aria-label':menu},button('Close ×',close),h('h2',{},menu),dialog())):null)
}
