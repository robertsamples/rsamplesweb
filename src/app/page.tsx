import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <div className="space-y-6 leading-relaxed">
      <p>
        I run the Center for Mass Spectrometry at Smith College, which supports metabolomics,
        proteomics, and small-molecule work across the sciences. Day to day that means method
        development and instrument operation on a Thermo Q Exactive HF-X coupled to nano- and
        micro-flow LC, consultation on experimental design and sample preparation, and data
        analysis for faculty and student projects.
      </p>
      <p>
        Alongside the service work, I build open-source software and hardware for mass
        spectrometry. I wrote <a href="https://mpactms.org/">MPACT</a>, free web software for
        filtering, analyzing and dereplicating untargeted LC-MS/MS metabolomics data (
        <a href="https://doi.org/10.1021/acs.analchem.2c04632">
          <i>Analytical Chemistry</i>, 2023
        </a>
        ), and <a href="https://doi.org/10.1016/j.ohx.2023.e00490">OpenASAP</a>, a 3D-printed
        atmospheric solids analysis probe that puts direct-analysis capability on instruments
        that would not otherwise have it.
      </p>

      <section className="space-y-3">
        <h2 className="text-lg">Background</h2>
        <p>
          BA in Chemical Biology, Wesleyan University. PhD in Chemistry, University of
          Connecticut, where my dissertation work developed computational approaches to
          small-molecule mass spectrometry for microbial natural products discovery. I came to
          Smith in 2022.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg">Interests</h2>
        <ul className="list-disc space-y-1 pl-5 marker:text-muted">
          <li>Untargeted metabolomics and data analysis workflows</li>
          <li>Microbial natural products and chemical ecology</li>
          <li>Open-source instrumentation and low-cost MS hardware</li>
          <li>Microbiology of extreme environments</li>
        </ul>
      </section>
    </div>
  );
}
