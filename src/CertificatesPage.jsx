import { Award, Bot, Code2, Database, ExternalLink, Search, Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { certificates } from "./data/certificates";
import { thumbFor } from "./thumbnail";

const categoryIcons = {
  "AI & Technology": Bot,
  "Development": Code2,
  "Data & Analytics": Database,
  "Design": Sparkles,
  "Leadership & Recognition": Award,
};
const certificateCategories = ["All", ...Object.keys(categoryIcons)];

export default function CertificatesPage({ certificateFilter, setCertificateFilter, certificateQuery, setCertificateQuery }) {
  const query = certificateQuery.trim().toLowerCase();
  const visibleCertificates = certificates.filter((certificate) => {
    const matchesCategory = certificateFilter === "All" || certificate.category === certificateFilter;
    const searchText = `${certificate.title} ${certificate.issuer} ${certificate.category} ${certificate.credentialId || ""}`.toLowerCase();
    return matchesCategory && searchText.includes(query);
  });

  return (
    <section id="certificates" className="section-wrap">
      <SectionHeading number="08" title="CERTIFICATIONS">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div><h2 className="section-title">Courses and certificates.</h2><p className="mt-5 max-w-2xl text-sm leading-6 text-portfolio-copy">Here’s what I’ve been learning outside class, from web development and data to design and AI.</p></div>
          <div className="certificate-total"><Award size={18}/><span><strong>{certificates.length}</strong> certificates</span></div>
        </div>
      </SectionHeading>
      <div className="certificate-overview" aria-label="Certificate category totals">
        {Object.keys(categoryIcons).map((category) => {
          const CategoryIcon = categoryIcons[category];
          const count = certificates.filter((certificate) => certificate.category === category).length;
          return <div className="certificate-overview-item" key={category}><span className="certificate-overview-icon"><CategoryIcon size={16}/></span><span className="certificate-overview-count">{String(count).padStart(2, "0")}</span><span className="certificate-overview-label">{category}</span></div>;
        })}
      </div>
      <div className="certificate-controls">
        <div className="certificate-filters" aria-label="Filter certificates by category">
          {certificateCategories.map((category) => <button key={category} type="button" onClick={() => setCertificateFilter(category)} aria-pressed={certificateFilter === category} className={`creative-filter rounded-full border px-4 py-2 text-xs transition ${certificateFilter === category ? "is-active" : ""}`}>{category}</button>)}
        </div>
        <label className="certificate-search"><Search size={15} aria-hidden="true"/><span className="sr-only">Search certificates</span><input value={certificateQuery} onChange={(event) => setCertificateQuery(event.target.value)} placeholder="Search certificates"/></label>
      </div>
      <div className="certificate-grid">
        {visibleCertificates.map((certificate, index) => {
          const CategoryIcon = categoryIcons[certificate.category];
          return <article className="certificate-card" key={certificate.credentialId || certificate.title}>
            <div className="certificate-card-top"><span className="certificate-card-icon"><CategoryIcon size={19}/></span><span className="certificate-card-number">{String(index + 1).padStart(2, "0")} / {String(visibleCertificates.length).padStart(2, "0")}</span></div>
            {certificate.preview ? <a className="certificate-preview" href={certificate.pdfUrl || certificate.preview} target="_blank" rel="noreferrer" aria-label={certificate.pdfUrl ? `Open the full ${certificate.title} PDF` : `Open the ${certificate.title} image`}><img src={thumbFor(certificate.preview)} alt={`${certificate.title} certificate`} loading="lazy" decoding="async"/><span className="certificate-preview-label">{certificate.pdfUrl ? "PDF" : "IMAGE"} <ExternalLink size={12}/></span></a> : <a className="certificate-preview certificate-preview-fallback" href={certificate.pdfUrl || certificate.credentialUrl || "#"} target={certificate.pdfUrl || certificate.credentialUrl ? "_blank" : undefined} rel={certificate.pdfUrl || certificate.credentialUrl ? "noreferrer" : undefined} aria-label={certificate.pdfUrl ? `Open the full ${certificate.title} PDF` : certificate.credentialUrl ? `Open the ${certificate.title} credential` : `${certificate.title} credential details`}><CategoryIcon size={34}/><span>{certificate.pdfUrl ? "CERTIFICATE PDF" : certificate.credentialUrl ? "ONLINE CREDENTIAL" : "CREDENTIAL DETAILS"} <ExternalLink size={12}/></span></a>}
            <div className="certificate-card-meta"><span>{certificate.category}</span><span>{certificate.issued}</span></div>
            <h3>{certificate.title}</h3>
            <p className="certificate-issuer">{certificate.issuer}</p>
            {certificate.credentialId && <div className="certificate-id"><span>ID</span><code title={certificate.credentialId}>{certificate.credentialId}</code></div>}
            {(certificate.pdfUrl || certificate.credentialUrl) && <div className="certificate-actions">
              {certificate.pdfUrl && <a className="certificate-pdf-action" href={certificate.pdfUrl} target="_blank" rel="noreferrer">Open certificate <ExternalLink size={13}/></a>}
              {certificate.credentialUrl && <a className="certificate-link" href={certificate.credentialUrl} target="_blank" rel="noreferrer">{certificate.pdfUrl ? "Verify online" : certificate.linkLabel}<ExternalLink size={13}/></a>}
            </div>}
          </article>;
        })}
        {!visibleCertificates.length && <div className="certificate-empty"><Award size={23}/><p>Nothing matches that search.</p><button type="button" onClick={() => { setCertificateQuery(""); setCertificateFilter("All"); }}>Clear filters</button></div>}
      </div>
      <p className="certificate-source-note">You can also find all of these on my <a href="https://www.linkedin.com/in/mueid16" target="_blank" rel="noreferrer">LinkedIn profile <ExternalLink size={12}/></a>.</p>
    </section>
  );
}
