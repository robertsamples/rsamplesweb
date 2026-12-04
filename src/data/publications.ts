export type Publication = {
  authors: string[];
  /** Text between asterisks is italicised — used for species names. */
  title: string;
  venue: string;
  /** Volume, issue, pages or article number, already formatted. */
  detail?: string;
  /** Renders as "In <venue>" rather than a journal citation. */
  chapter?: boolean;
  year: number;
  doi: string;
  /** Extra links shown after the DOI, such as the software a paper describes. */
  links?: { label: string; href: string }[];
};

/** Ordered newest first. Author lists and identifiers taken from Crossref. */
export const publications: Publication[] = [
  {
    authors: ['Lin, M.', 'Luo, M.', 'Chen, Y.', 'Samples, R.', 'Xiao, H.'],
    title: 'Isolation and characterization of a resveratrol-metabolizing human gut bacterium',
    venue: 'Journal of Agricultural and Food Chemistry',
    detail: '74(46), 36313–36324',
    year: 2026,
    doi: '10.1021/acs.jafc.6c07112',
  },
  {
    authors: [
      'Guillen Matus, D. G.',
      'Koch, E. J.',
      'Vijayan, N.',
      'Good, H. J.',
      'Samples, R. M.',
      'Rinaldi-Ramos, C. M.',
      'Arnold, D. P.',
      'Nyholm, S. V.',
      'Balunas, M. J.',
      'Foster, J. S.',
    ],
    title: 'Using magnetic nanoparticles to explore symbiotic interactions',
    venue: 'Scientific Reports',
    detail: '16, 15377',
    year: 2026,
    doi: '10.1038/s41598-026-46489-8',
  },
  {
    authors: ['Dennison, P.', 'Samples, R.', 'Racicot, R.', 'Giddings, L.-A.'],
    title:
      'Siderophore production by a rhizosphere-associated *Streptomyces* from *Cyperus virens*',
    venue: 'American Journal of Undergraduate Research',
    detail: '22(4), 11–23',
    year: 2026,
    doi: '10.33697/ajur.2025.158',
  },
  {
    authors: [
      'Shaffer, J. M. C.',
      'Giddings, L.-A.',
      'Samples, R.',
      'Sklute, E. C.',
      'Jarratt, A.',
      'Mateos, K.',
      'Dyar, M. D.',
      'Lee, P. A.',
      'Mikucki, J. A.',
    ],
    title:
      'Disentangling metabolite dynamics in extreme environments: life detection strategies for extraterrestrial worlds',
    venue: 'Phytochemistry Letters',
    detail: '69, 103718',
    year: 2025,
    doi: '10.1016/j.phytol.2025.103718',
  },
  {
    authors: ['Giddings, L.-A.', 'Samples, R.', 'Baranger-Hartwig, P.'],
    title:
      'Copper-induced siderophore production and copper complex formation in vitamin-producing bacteria at a Vermont copper mine',
    venue: 'Phytochemistry Letters',
    detail: '69, 103717',
    year: 2025,
    doi: '10.1016/j.phytol.2025.103717',
  },
  {
    authors: [
      'Shaffer, J. M. C.',
      'Sklute, E. C.',
      'Samples, R. M.',
      'Giddings, L.-A.',
      'Jarratt, A.',
      'Mateos, K.',
      'Dyar, M. D.',
      'Lee, P. A.',
      'Livi, K. J. T.',
      'Mikucki, J. A.',
    ],
    title:
      'Multi-technique characterization of iron reduction by an Antarctic *Shewanella*: an analog system for putative Martian biosignature identification',
    venue: 'Applied and Environmental Microbiology',
    detail: '91(8), e02528-24',
    year: 2025,
    doi: '10.1128/aem.02528-24',
  },
  {
    authors: ['Dely, A.', 'Racicot, R.', 'Samples, R.', 'Giddings, L.-A.'],
    title:
      'Draft genome sequence and metabolomics data for *Streptomyces* sp. ADLamb9 isolated from the rhizosphere of *Lavandula dentata*',
    venue: 'Data in Brief',
    detail: '63, 112199',
    year: 2025,
    doi: '10.1016/j.dib.2025.112199',
  },
  {
    authors: [
      'Matos-Hernández, M. L.',
      'Samples, R.',
      'Dyer, G.',
      'Casimir Montán, V. M.',
      'Morales-Colón, C. A.',
      'Salvino, J. M.',
      'Montaner, L. J.',
      'Cassel, J. A.',
      'Messick, T. E.',
      'Tietjen, I.',
      'Caro-Diaz, E. J. E.',
    ],
    title:
      'Metabolomic analysis and antiviral screening of a marine algae library yield jobosic acid (2,5-dimethyltetradecanoic acid) as a selective inhibitor of SARS-CoV-2',
    venue: 'Journal of Natural Products',
    detail: '87(6), 1513–1520',
    year: 2024,
    doi: '10.1021/acs.jnatprod.3c01071',
  },
  {
    authors: [
      'Kyle, K. E.',
      'Puckett, S. P.',
      'Caraballo-Rodríguez, A. M.',
      'Rivera-Chávez, J.',
      'Samples, R. M.',
      'Earp, C. E.',
      'Raja, H. A.',
      'Pearce, C. J.',
      'Ernst, M.',
      'van der Hooft, J. J. J.',
      'Adams, M. E.',
      'Oberlies, N. H.',
      'Dorrestein, P. C.',
      'Klassen, J. L.',
      'Balunas, M. J.',
    ],
    title:
      '*Trachymyrmex septentrionalis* ants promote fungus garden hygiene using *Trichoderma*-derived metabolite cues',
    venue: 'Proceedings of the National Academy of Sciences',
    detail: '120(25), e2219373120',
    year: 2023,
    doi: '10.1073/pnas.2219373120',
  },
  {
    authors: ['Samples, R. M.', 'Puckett, S. P.', 'Balunas, M. J.'],
    title:
      'Metabolomics Peak Analysis Computational Tool (MPACT): an advanced informatics tool for metabolomics and data visualization of molecules from complex biological samples',
    venue: 'Analytical Chemistry',
    detail: '95(23), 8770–8779',
    year: 2023,
    doi: '10.1021/acs.analchem.2c04632',
    links: [
      { label: 'Software', href: 'https://mpactms.org/' },
      { label: 'Documentation', href: 'https://docs.mpactms.org/' },
    ],
  },
  {
    authors: ['Shaffer, J. M. C.', 'Giddings, L.-A.', 'Samples, R. M.', 'Mikucki, J. A.'],
    title:
      'Genomic and phenotypic characterization of a red-pigmented strain of *Massilia frigida* isolated from an Antarctic microbial mat',
    venue: 'Frontiers in Microbiology',
    detail: '14, 1156033',
    year: 2023,
    doi: '10.3389/fmicb.2023.1156033',
  },
  {
    authors: ['Samples, R.', 'Mukoyama, R.', 'Shaffer, J.', 'Mikucki, J.', 'Giddings, L.-A.'],
    title:
      'OpenASAP: an affordable 3D printed atmospheric solids analysis probe (ASAP) mass spectrometry system for direct analysis of solid and liquid samples',
    venue: 'HardwareX',
    detail: '16, e00490',
    year: 2023,
    doi: '10.1016/j.ohx.2023.e00490',
  },
  {
    authors: [
      'Maloney, K. N.',
      'Botts, R. T.',
      'Davis, T. S.',
      'Okada, B. K.',
      'Maloney, E. M.',
      'Leber, C. A.',
      'Alvarado, O.',
      'Brayton, C.',
      'Caraballo-Rodríguez, A. M.',
      'Chari, J. V.',
      'Chicoine, B.',
      'Crompton, J. C.',
      'Davis, S. R.',
      'Gromek, S. M.',
      'Kurnianda, V.',
      'Quach, K.',
      'Samples, R. M.',
      'Shieh, V.',
      'Sultana, C. M.',
      'Tanaka, J.',
      'Dorrestein, P. C.',
      'Balunas, M. J.',
      'McFadden, C. S.',
    ],
    title:
      'Cryptic species account for the seemingly idiosyncratic secondary metabolism of *Sarcophyton glaucum* specimens collected in Palau',
    venue: 'Journal of Natural Products',
    detail: '83(3), 693–705',
    year: 2020,
    doi: '10.1021/acs.jnatprod.9b01128',
  },
  {
    authors: ['Samples, R. M.', 'Balunas, M. J.'],
    title:
      'Bridging the gap: plant–endophyte interactions as a roadmap to understanding small-molecule communication in marine microbiomes',
    venue: 'ChemBioChem',
    detail: '21(19), 2708–2721',
    year: 2020,
    doi: '10.1002/cbic.202000064',
  },
  {
    authors: ['Puckett, S. P.', 'Samples, R. M.', 'Schloss, P. D.', 'Balunas, M. J.'],
    title:
      'Metabolomics and the microbiome: characterizing molecular diversity in complex microbial communities',
    venue: 'Comprehensive Natural Products III',
    detail: '502–518',
    year: 2020,
    doi: '10.1016/b978-0-12-409547-2.14802-4',
    chapter: true,
  },
  {
    authors: [
      'Kerwin, A. H.',
      'Gromek, S. M.',
      'Suria, A. M.',
      'Samples, R. M.',
      'Deoss, D. J.',
      'O’Donnell, K.',
      'Frasca, S.',
      'Sutton, D. A.',
      'Wiederhold, N. P.',
      'Balunas, M. J.',
      'Nyholm, S. V.',
    ],
    title:
      'Shielding the next generation: symbiotic bacteria from a reproductive organ protect bobtail squid eggs from fungal fouling',
    venue: 'mBio',
    detail: '10(5), e02376-19',
    year: 2019,
    doi: '10.1128/mbio.02376-19',
  },
];
