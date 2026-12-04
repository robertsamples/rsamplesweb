import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tools',
  alternates: { canonical: '/tools' },
};

export default function Tools() {
  return (
    <div className="leading-relaxed">
      <h1 className="text-2xl">Tools</h1>

      <section className="mt-8 space-y-4">
        <h2 className="text-lg">MPACT Web</h2>
        <p>
          A webserver port of MPACT that runs in the browser with nothing to install. It
          reads untargeted LC-MS peak tables from Progenesis QI, MZmine, MS-DIAL or
          Metaboscape, filters them, runs the statistics and database searches, and plots
          the results. It adds improved filters and visualizations over the desktop version.
        </p>
        <p>
          <a href="https://mpactms.org/">Open MPACT Web</a> ·{' '}
          <a href="https://docs.mpactms.org/">Documentation</a> ·{' '}
          <a href="https://github.com/robertsamples/mpactweb">Source</a>
        </p>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-lg">MPACT</h2>
        <p>
          Metabolomics Peak Analysis Computational Tool, the original desktop application
          for filtering and visualizing LC-MS metabolomics data, described in{' '}
          <a href="https://doi.org/10.1021/acs.analchem.2c04632">
            <i>Analytical Chemistry</i> (2023)
          </a>
          . The repository now holds the analysis core used by MPACT Web, with the desktop
          version kept on the <code>legacy-desktop</code> branch.
        </p>
        <p>
          <a href="https://github.com/robertsamples/mpact">Source</a>
        </p>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-lg">antiSMASH Table Generator</h2>
        <p>
          antiSMASH reports the biosynthetic gene clusters it finds as a browsable HTML
          report, which is awkward to compare across genomes. Give this tool the URL of an
          antiSMASH job and it returns an <code>.xlsx</code> table of the detected regions:
          record, coordinates, cluster class, the most similar known cluster, and its
          similarity score.
        </p>
        <p>
          <a href="/antismashtableconverter/">Open the tool</a> ·{' '}
          <a href="https://github.com/robertsamples/antismashtablewrite">Source and CLI</a>
        </p>
      </section>
    </div>
  );
}
