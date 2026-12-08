import { useEffect, useRef, useState } from 'react';
import ResumeSheet from './ResumeSheet';
import { emailLink, emptyEntry, httpsUrl, parseResume, sections } from '../data/resume-model';
import type { Entry, Field, Resume, Section } from '../data/resume-model';

const labels: Record<Section,{ heading:string; item:string }> = {
  experience:{heading:'Experience',item:'role'},projects:{heading:'Projects',item:'project'},education:{heading:'Education & training',item:'entry'}
};
const identity: {field:Field; label:string; type:string; cap:number}[] = [
  {field:'name',label:'Name',type:'text',cap:160},{field:'title',label:'Professional title',type:'text',cap:160},
  {field:'email',label:'Public email',type:'email',cap:240},{field:'linkedin',label:'LinkedIn URL',type:'url',cap:1200},{field:'github',label:'GitHub URL',type:'url',cap:1200}
];
const DRAFT='deepak-resume-draft-v1';
const repoEditor='https://github.com/x9code/portfolio/edit/professional-redesign/src/data/resume.json';

export default function ResumeEditor({initial}:{initial:Resume}) {
  const [data,setData]=useState<Resume>(initial);
  const [ready,setReady]=useState(false);
  const [notice,setNotice]=useState('');
  const [persisted,setPersisted]=useState(false);
  const importInput=useRef<HTMLInputElement>(null);
  useEffect(()=>{
    try {
      const prior=localStorage.getItem(DRAFT);
      if(prior) setData(parseResume(JSON.parse(prior)));
    } catch { setNotice('The previous browser draft could not be loaded. You can import a JSON backup.'); }
    setReady(true);
  },[]);
  useEffect(()=>{
    if(!ready) return;
    try { localStorage.setItem(DRAFT,JSON.stringify(data)); setPersisted(true); }
    catch { setPersisted(false); }
  },[data,ready]);

  function setField(field:Field,value:string){setData(old=>({...old,[field]:value}));}
  function update(section:Section, index:number, field:keyof Entry, value:string){
    setData(old=>({...old,[section]:old[section].map((entry,i)=>i===index?{...entry,[field]:value}:entry)}));
  }
  function move(section:Section,index:number,delta:number){
    setData(old=>{
      const next=[...old[section]],to=index+delta;
      if(to<0||to>=next.length) return old;
      [next[index],next[to]]=[next[to],next[index]];
      return {...old,[section]:next};
    });
  }
  function json(){
    const prepared=parseResume(data);
    if(!prepared.name.trim()||!prepared.title.trim()) throw new Error('Add your name and professional title before exporting.');
    if(prepared.email.trim()&&!emailLink(prepared.email)) throw new Error('Enter a valid email address or leave it blank.');
    for(const link of [prepared.linkedin,prepared.github,...sections.flatMap(x=>prepared[x].map(y=>y.url))]){
      if(link.trim()&&!httpsUrl(link)) throw new Error('Use an https:// URL for links, or leave the field blank.');
    }
    return JSON.stringify(prepared,null,2)+'\n';
  }
  function download(){
    try{
      const href=URL.createObjectURL(new Blob([json()],{type:'application/json'}));
      const a=document.createElement('a'); a.href=href; a.download='resume.json'; a.click();
      setTimeout(()=>URL.revokeObjectURL(href),1500);
      setNotice('Downloaded resume.json. This did not publish anything.');
    }catch(e){setNotice(e instanceof Error?e.message:'Download failed.');}
  }
  async function copy(){
    try{await navigator.clipboard.writeText(json());setNotice('Copied résumé JSON. Open GitHub to choose whether to commit it.');}
    catch(e){setNotice(e instanceof Error && e.name!=='NotAllowedError'?e.message:'Clipboard unavailable. Download the JSON instead.');}
  }
  async function restore(file:File|undefined){
    if(!file) return;
    try{
      if(file.size>512000) throw new Error('Choose a résumé JSON file smaller than 500 KB.');
      setData(parseResume(JSON.parse(await file.text())));
      setNotice('Backup loaded into this browser. Nothing was published.');
    }catch{setNotice('Could not import this file. Choose a valid résumé JSON backup under 500 KB.');}
    finally{if(importInput.current) importInput.current.value='';}
  }

  return <div className="editor">
    <div className="editor-toolbar">
      <div><strong>{!ready?'Loading draft…':persisted?'Draft saved in this browser':'Browser saving unavailable'}</strong><p>Changes here are not visible on the public site.</p></div>
      <div className="actions">
        <button className="button primary" type="button" disabled={!ready} onClick={()=>window.print()}>Print draft / save PDF</button>
        <button className="button secondary" type="button" disabled={!ready} onClick={download}>Download JSON</button>
        <button className="button secondary" type="button" disabled={!ready} onClick={()=>importInput.current?.click()}>Import JSON</button>
        <input ref={importInput} aria-label="Import résumé JSON backup" type="file" accept=".json,application/json" hidden onChange={e=>void restore(e.currentTarget.files?.[0])}/>
      </div>
    </div>
    <p className="editor-notice" role="status">{notice}</p>
    <div className="editor-grid">
      <div className="editor-form">
        <details open>
          <summary>Profile & contact</summary>
          <div className="fields">
            {identity.map(({field,label,type,cap})=><label key={field}>{label}<input type={type} value={data[field]} maxLength={cap} onChange={e=>setField(field,e.target.value)}/></label>)}
            <label>Summary<textarea rows={4} maxLength={3000} value={data.summary} onChange={e=>setField('summary',e.target.value)}/></label>
            <label>Skills <span>One group per line.</span><textarea rows={4} maxLength={5000} value={data.skills} onChange={e=>setField('skills',e.target.value)}/></label>
          </div>
        </details>
        {sections.map(section=><details key={section}>
          <summary>{labels[section].heading} <span>{data[section].length}</span></summary>
          <div className="fields">
            {data[section].map((entry,i)=><fieldset className="entry-editor" key={i}>
              <legend>{labels[section].item} {i+1}</legend>
              <label>Title<input value={entry.title} maxLength={240} onChange={e=>update(section,i,'title',e.target.value)}/></label>
              <label>Organization, dates, or tools<input value={entry.detail} maxLength={400} onChange={e=>update(section,i,'detail',e.target.value)}/></label>
              <label>Details <span>Use one line per bullet.</span><textarea rows={3} value={entry.description} maxLength={4000} onChange={e=>update(section,i,'description',e.target.value)}/></label>
              <label>Optional link<input type="url" value={entry.url} maxLength={1200} onChange={e=>update(section,i,'url',e.target.value)}/></label>
              <div className="entry-actions">
                <button type="button" aria-label={'Move '+labels[section].item+' '+(i+1)+' up'} disabled={i===0} onClick={()=>move(section,i,-1)}>Move up</button>
                <button type="button" aria-label={'Move '+labels[section].item+' '+(i+1)+' down'} disabled={i===data[section].length-1} onClick={()=>move(section,i,1)}>Move down</button>
                <button type="button" aria-label={'Remove '+labels[section].item+' '+(i+1)} onClick={()=>setData(old=>({...old,[section]:old[section].filter((_,j)=>j!==i)}))}>Remove</button>
              </div>
            </fieldset>)}
            <button className="button secondary" type="button" disabled={data[section].length>=40} onClick={()=>setData(old=>({...old,[section]:[...old[section],emptyEntry()]}))}>Add {labels[section].item}</button>
          </div>
        </details>)}
        <aside className="publish-panel">
          <h2>Publish a version</h2>
          <p>Copy the JSON into the GitHub file and commit it while signed in as <strong>x9code</strong>. This updates the redesign branch only. Keep personal details out of any version you publish.</p>
          <div className="actions"><button className="button secondary" type="button" disabled={!ready} onClick={()=>void copy()}>Copy résumé JSON</button><a className="button secondary" href={repoEditor}>Edit on GitHub</a></div>
          <button className="reset-draft" type="button" onClick={()=>{if(confirm('Replace your browser draft with the last version packaged with this editor?')){setData(initial);setNotice('Draft reset. Nothing was published.');}}}>Reset draft to preview version</button>
        </aside>
      </div>
      <section className="editor-preview" aria-label="Live résumé preview">
        <p className="kicker preview-label">Live preview</p>
        <ResumeSheet data={data}/>
      </section>
    </div>
  </div>;
}
