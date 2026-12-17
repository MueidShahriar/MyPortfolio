import { ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { creativeWorks } from "./data/creativeWorks";
import { thumbFor } from "./thumbnail";

const categories = ["All", ...new Set(creativeWorks.map((work) => work.category))];

export default function CreativePage({ filter, setFilter }) {
  const filtered = filter === "All" ? creativeWorks : creativeWorks.filter((work) => work.category === filter);

  return (
    <section id="creative" className="section-wrap">
      <SectionHeading number="03" title="CREATIVE WORKS"><h2 className="section-title">Design work for clubs, events and causes.</h2><p className="mt-5 max-w-2xl text-sm leading-6 text-portfolio-copy">Here are {creativeWorks.length} pieces I’ve designed, including logos, event posters, social media posts and frames. Click or tap any of them to see the full version.</p></SectionHeading>
      <div className="mb-7 flex flex-wrap gap-2" aria-label="Filter creative work">{categories.map(category=><button key={category} type="button" onClick={() => setFilter(category)} aria-pressed={filter===category} className={`creative-filter rounded-full border px-4 py-2 text-xs transition ${filter===category?"is-active":""}`}>{category}</button>)}</div>
      <div className="creative-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((work,index)=><article key={work.driveId || work.title} className="creative-card group overflow-hidden rounded-2xl border border-portfolio-line bg-portfolio-tint"><a className="creative-preview-link" href={work.source} target="_blank" rel="noreferrer" aria-label={work.driveId ? `Open ${work.title} in Google Drive` : `Open original artwork: ${work.title}`}><div className="creative-preview"><img src={thumbFor(work.image)} alt={`${work.title} preview`} loading="lazy" decoding="async"/><span className="creative-format">{work.format}</span></div></a><div className="creative-card-body"><div className="creative-card-meta"><span>{work.category}</span><span>{String(index+1).padStart(2,"0")}</span></div><h3>{work.title}</h3><p>{work.description}</p><a className="creative-original-link" href={work.source} target="_blank" rel="noreferrer">{work.driveId ? "View full" : work.format.startsWith("PDF") ? "Open PDF" : "View full"} <ExternalLink size={14}/></a></div></article>)}</div>
    </section>
  );
}
