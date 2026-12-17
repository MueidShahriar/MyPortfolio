function PageArtwork({ number }) {
  const artwork = {
    "01": <><rect className="art-panel" x="34" y="22" width="112" height="136" rx="15"/><path d="M49 43h30M49 52h22M49 137h25"/><circle className="art-soft-fill" cx="108" cy="70" r="20"/><path className="art-soft-fill" d="M72 130c3-22 16-34 36-34s33 12 36 34"/><path d="M100 68c4-5 11-5 16 0M104 77h8"/><path d="m30 35-8 8 8 8M150 125l8 8-8 8"/></>,
    "02": <><path className="art-soft-fill" d="m31 53 63-31 54 23-63 32z"/><path d="m31 53 54 24v62l-54-25zM85 77l63-32v61l-63 33z"/><path d="m43 59 42 19 49-25M49 76l26 12M49 87l26 12M98 88l38-19M98 101l38-19M98 114l25-13"/><path d="m124 128 18 9-20 8"/></>,
    "03": <><path className="art-soft-fill" d="M91 26c-35 0-63 25-63 57 0 30 22 53 48 53h10c7 0 11-8 7-14-5-7-2-14 7-14h14c21 0 37-15 37-36 0-25-27-46-60-46Z"/><circle className="art-cutout" cx="63" cy="64" r="7"/><circle className="art-cutout" cx="89" cy="51" r="7"/><circle className="art-cutout" cx="114" cy="62" r="7"/><circle className="art-cutout" cx="68" cy="91" r="7"/><path d="m111 126 30-48 10 7-30 48-16 8z"/><path d="m111 126 10 7"/></>,
    "04": <><path d="M28 145h126M35 145V93h17v52M63 145V69h17v76M91 145V84h17v61M119 145V46h17v99"/><path className="art-soft-fill" d="m34 76 33-27 30 12 35-35 16 9-46 43-32-12-29 24z"/><path d="m34 76 33-27 30 12 35-35 16 9-46 43-32-12-29 24z"/><circle className="art-node" cx="132" cy="26" r="4"/></>,
    "05": <><path d="M28 136h124M43 137V48M89 137V76M137 137V35"/><path className="art-route" d="M43 101c19 0 20-34 42-34s18 39 39 39 20-47 36-47"/><circle className="art-node" cx="43" cy="101" r="5"/><circle className="art-node" cx="85" cy="67" r="5"/><circle className="art-node" cx="124" cy="106" r="5"/><circle className="art-node" cx="160" cy="59" r="5"/><path d="M34 35h24v20H34zM80 62h18v18H80zM128 21h18v18h-18z"/></>,
    "06": <><path d="m90 80-45-36M90 80l48-41M90 80l-54 40M90 80l54 43M90 80V25"/><path className="art-soft-fill" d="M68 78c0-13 10-23 22-23s22 10 22 23-10 23-22 23-22-10-22-23Z"/><circle className="art-node" cx="45" cy="42" r="8"/><circle className="art-node" cx="140" cy="38" r="8"/><circle className="art-node" cx="33" cy="123" r="8"/><circle className="art-node" cx="151" cy="128" r="8"/><circle className="art-node" cx="90" cy="22" r="8"/><path d="M70 133h40M77 143h26"/></>,
    "07": <><path className="art-soft-fill" d="m22 56 66-26 69 26-67 28z"/><path d="m22 56 68 28v12L22 68zM157 56 90 84v12l67-28z"/><path d="m45 70 1 31c25 18 53 18 88 0V70M90 84v13"/><path d="M48 111c26 15 51 15 86 0M77 119l13 7 13-7"/><path d="M155 57v39M151 96h8"/></>,
    "08": <><path className="art-soft-fill" d="M54 24h55l28 28v98H54z"/><path d="M109 24v30h28M68 73h53M68 86h45M68 99h40"/><path className="art-panel" d="m117 119 9 9 17-20 9 8-25 29-18-18z"/><circle cx="76" cy="126" r="5"/><path d="m36 39-9 9 9 9M153 45l9 9-9 9"/></>
  }[number];

  return <svg viewBox="0 0 180 180" fill="none" aria-hidden="true">{artwork}</svg>;
}

export default function SectionHeading({number, title, children}) {
  return <div className="page-heading mb-12">
    <div className="page-heading-copy"><p className="section-kicker mb-4 font-medium tracking-[0.2em] text-portfolio-purple">{number} - {title}</p>{children}</div>
    <div className={`page-heading-art page-heading-art-${number}`} aria-hidden="true">
      <PageArtwork number={number}/>
    </div>
  </div>
}
