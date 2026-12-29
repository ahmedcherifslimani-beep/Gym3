import { BookOpen, ExternalLink, FlaskConical } from 'lucide-react';
import { REFERENCES } from '../data/references.js';

export default function ScienceReferences() {
  return (
    <section className="page-section">
      <div className="page-heading"><div><p className="eyebrow">WHY THE APP RECOMMENDS IT</p><h1>Science & sources</h1><p className="muted">Evidence labels distinguish Stanford research from broader exercise-science consensus.</p></div><div className="heading-icon"><BookOpen size={22} /></div></div>

      <div className="panel evidence-principles">
        <div className="section-title"><FlaskConical size={17} /><h2>How evidence is used</h2></div>
        <div className="evidence-levels">
          <div><span className="evidence-dot strong"></span><strong>Consensus / systematic reviews</strong><p>Used for general set, rep, loading and progression guidance when supported by broad evidence.</p></div>
          <div><span className="evidence-dot biomech"></span><strong>Stanford biomechanics</strong><p>Used to explain movement, muscle function and joint mechanics. It does not automatically establish a training prescription.</p></div>
          <div><span className="evidence-dot emerging"></span><strong>Emerging / programme research</strong><p>Used as context where findings are preliminary or an intervention is still being evaluated—not as settled guidance.</p></div>
        </div>
      </div>

      <div className="science-principle-grid">
        <article className="panel principle-card"><span className="principle-number">01</span><h3>Progressive overload</h3><p>As performance improves, increase reps, resistance, range or difficulty gradually. Keep technique and recovery ahead of load increases.</p><span className="evidence-tag">Broad resistance-training consensus</span></article>
        <article className="panel principle-card"><span className="principle-number">02</span><h3>Volume and hypertrophy</h3><p>Weekly hard-set volume is related to muscle growth, but the response has diminishing returns. A 10-set weekly target is a useful reference—not a universal minimum.</p><span className="evidence-tag">Meta-regression + ACSM 2026</span></article>
        <article className="panel principle-card"><span className="principle-number">03</span><h3>Load and strength</h3><p>Heavier loads (around 80% 1RM or more) are especially useful for maximal strength. A wider range of loads can stimulate muscle growth when effort and volume are adequate.</p><span className="evidence-tag">ACSM 2026 + systematic reviews</span></article>
        <article className="panel principle-card"><span className="principle-number">04</span><h3>Range of motion</h3><p>The ACSM review identified complete range of motion as a strength-enhancing variable. Use a controlled, comfortable range; do not force painful joint positions.</p><span className="evidence-tag">ACSM 2026 evidence review</span></article>
        <article className="panel principle-card"><span className="principle-number">05</span><h3>Movement mechanics</h3><p>Muscles create joint moments and coordinate across multi-joint tasks. A movement's muscle contribution depends on joint position, external load and technique.</p><span className="evidence-tag">Stanford OpenSim / biomechanics context</span></article>
      </div>

      <div className="references-list">
        <div className="section-heading-row"><div><p className="eyebrow">REFERENCE LIBRARY</p><h2>Sources used in this version</h2></div><span className="count-pill">{REFERENCES.length} references</span></div>
        {REFERENCES.map((reference, index) => (
          <article className="panel reference-card" key={reference.id}>
            <span className="reference-index">{String(index + 1).padStart(2, '0')}</span>
            <div className="reference-content"><h3>{reference.title}</h3><span>{reference.source} · {reference.type}</span><p>{reference.relevance}</p><a href={reference.url} target="_blank" rel="noreferrer">Open source <ExternalLink size={13} /></a></div>
          </article>
        ))}
      </div>
      <div className="panel honesty-note"><strong>Evidence integrity note</strong><p>This application does not claim that Stanford has validated every exercise, set range or workout split shown here. Stanford's Delp/OpenSim work informs the movement-biomechanics context. A small Stanford-affiliated 1994 resistance-training trial in healthy older adults is included as historical, population-specific evidence; the Alliance's Strength Snacks project is labeled emerging research rather than settled guidance. Stanford's Prevention Research Center contributes broader physical-activity and health research. General training prescriptions are attributed to the relevant consensus reviews and meta-analyses.</p></div>
    </section>
  );
}
