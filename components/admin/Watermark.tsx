import { useState } from 'react'
import type { Props } from './Library'
import type { Settings } from '@/lib/schema'
import { post } from './api'

type Mark=Settings['watermark']
type Options={mark:Mark,file:File|null,select:(file:File|null)=>void,change:(m:Mark)=>void}
export default function Watermark({photos,mode,run,mark:m,file,select,change,settings}:Props&Options){
  const [progress,set]=useState('')
  const eligible=photos.filter(p=>p.master_path&&p.watermark_enabled)
  async function apply(){
    const failed=[]
    for(const [i,p] of eligible.entries()){
      set('Processing '+(i+1)+' of '+eligible.length)
      try{await post('photo',{action:'reapply',id:p.id})}
      catch{failed.push(p.title)}
    }
    set('Updated '+(eligible.length-failed.length)+' photos.'+(failed.length?' Failed: '+failed.join(', '):''))
    if(failed.length)throw Error('Some photos could not be updated. Check the list below.')
  }
  const dirty=!!file||JSON.stringify(m)!==JSON.stringify(settings.watermark)
  return <fieldset><legend>Watermark</legend>
    <label>Text<input required value={m.text} maxLength={100}
      onChange={e=>change({...m,text:e.target.value})}/></label>
    <label>Replace lettering with a PNG logo (up to 2 MB)
      <input type="file" accept="image/png" key={file?.name||m.logo}
        onChange={e=>select(e.target.files?.[0]||null)}/>
    </label>
    {(m.logo||file)&&<div className="row">{file?.name||'PNG logo enabled'}
      <button type="button" onClick={()=>{select(null);change({...m,logo:''})}}>Use text instead</button>
    </div>}
    <label>Placement<select value={m.position}
      onChange={e=>change({...m,position:e.target.value as Mark['position']})}>
      <option value="bottom-right">Bottom right</option>
      <option value="center">Centre</option><option value="tiled">Tiled diagonal</option>
    </select></label>
    {(['opacity','size'] as const).map(key=><label key={key}>
      {key==='opacity'?'Opacity':'Width'} · {Math.round(m[key]*100)}%
      <input type="range" min={key==='opacity'?5:8} max={key==='opacity'?100:60}
        value={Math.round(m[key]*100)} onChange={e=>change({...m,[key]:Number(e.target.value)/100})}/>
    </label>)}
    <small>{mode==='none'?'Master storage disabled. Regeneration is unavailable.':
      'Save settings first. '+eligible.length+' eligible photos. Exempt photos and missing masters are skipped.'}</small>
    <button type="button" disabled={dirty||mode==='none'||!eligible.length}
      onClick={()=>{if(confirm('Replace public copies using saved settings?'))void run(apply,'Batch complete.')}}>
      Re-apply watermark to all photos</button>
    <p aria-live="polite">{progress}</p>
  </fieldset>
}
