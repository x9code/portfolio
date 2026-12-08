import type { Resume, Entry } from '../data/resume-model';
import { emailLink, httpsUrl, lines } from '../data/resume-model';

function Entries({ id, name, items }: { id: string; name: string; items: Entry[] }) {
  const visible=items.filter(x=>x.title.trim());
  if (!visible.length) return null;
  return <section className="cv-group" aria-labelledby={id}>
    <h2 id={id}>{name}</h2>
    {visible.map((entry,i)=>{
      const url=httpsUrl(entry.url), notes=lines(entry.description);
      return <div className="cv-entry" key={i}>
        <h3>{url ? <a href={url}>{entry.title}</a> : entry.title}</h3>
        {entry.detail && <p className="cv-detail">{entry.detail}</p>}
        {notes.length===1 ? <p>{notes[0]}</p> : notes.length>1 && <ul>{notes.map((note,j)=><li key={j}>{note}</li>)}</ul>}
      </div>;
    })}
  </section>;
}
export default function ResumeSheet({ data }: { data: Resume }) {
  const mail=emailLink(data.email), linkedin=httpsUrl(data.linkedin), github=httpsUrl(data.github);
  const skills=lines(data.skills);
  return <article className="resume-sheet" id="resume" aria-labelledby="cv-name">
    <header className="cv-head">
      <div><p className="kicker">Résumé</p><h2 id="cv-name">{data.name.trim() || 'Your name'}</h2><p className="cv-role">{data.title}</p></div>
      {(mail || linkedin || github) && <ul className="cv-contact" aria-label="Contact links">
        {mail && <li><a href={mail}>{data.email.trim()}</a></li>}
        {linkedin && <li><a href={linkedin}>LinkedIn</a></li>}
        {github && <li><a href={github}>GitHub</a></li>}
      </ul>}
    </header>
    {data.summary.trim() && <section className="cv-group cv-summary" aria-labelledby="profile"><h2 id="profile">Profile</h2><p>{data.summary}</p></section>}
    <Entries id="experience" name="Experience" items={data.experience} />
    {skills.length>0 && <section className="cv-group" aria-labelledby="toolkit"><h2 id="toolkit">Skills</h2><ul className="cv-skills">{skills.map((skill,i)=><li key={i}>{skill}</li>)}</ul></section>}
    <Entries id="selected-projects" name="Selected projects" items={data.projects} />
    <Entries id="education" name="Education & training" items={data.education} />
  </article>;
}
