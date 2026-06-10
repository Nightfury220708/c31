export interface Spec {
  label: string
  value: string
}

export interface SpecCategory {
  category: string
  specs: Spec[]
}

export interface Yacht {
  id: string
  name: string
  tagline: string
  quickSpecs: Spec[]
  fullSpecs: SpecCategory[]
}

export const yachts: Yacht[] = [
  {
    id: 'ocean-eclipse',
    name: 'OCEAN ECLIPSE',
    tagline: 'REFINED CRUISING FOR THE DISCERNING FEW',
    quickSpecs: [
      { label: 'LENGTH', value: '28M' },
      { label: 'BEAM', value: '6.8M' },
      { label: 'CRUISING SPEED', value: '22 KNOTS' },
      { label: 'GUESTS', value: 'UP TO 12' },
      { label: 'CABINS', value: '4 EN-SUITE' },
      { label: 'CREW', value: '5' },
    ],
    fullSpecs: [
      {
        category: 'DIMENSIONS',
        specs: [
          { label: 'LENGTH OVERALL', value: '28 M' },
          { label: 'BEAM', value: '6.8 M' },
          { label: 'DRAFT', value: '1.9 M' },
          { label: 'DISPLACEMENT', value: '92 TONNES' },
        ],
      },
      {
        category: 'PERFORMANCE',
        specs: [
          { label: 'CRUISING SPEED', value: '22 KNOTS' },
          { label: 'TOP SPEED', value: '26 KNOTS' },
          { label: 'RANGE', value: '3,200 NM' },
          { label: 'FUEL CAPACITY', value: '14,000 L' },
        ],
      },
      {
        category: 'CONSTRUCTION',
        specs: [
          { label: 'HULL', value: 'GRP COMPOSITE' },
          { label: 'SUPERSTRUCTURE', value: 'CARBON FIBRE' },
          { label: 'NAVAL ARCHITECT', value: 'STUDIO MARÉE' },
          { label: 'BUILD YEAR', value: '2022' },
        ],
      },
      {
        category: 'ONBOARD COMFORT',
        specs: [
          { label: 'GUEST CABINS', value: '4 EN-SUITE' },
          { label: 'GUESTS', value: 'UP TO 12' },
          { label: 'CREW', value: '5' },
          { label: 'SALON', value: 'PANORAMIC' },
          { label: 'CLIMATE', value: 'FULL AIR-CON' },
        ],
      },
      {
        category: 'NAVIGATION & SAFETY',
        specs: [
          { label: 'STABILISERS', value: 'ZERO-SPEED' },
          { label: 'NAVIGATION', value: 'INTEGRATED BRIDGE' },
          { label: 'TENDERS', value: '2 RIBS' },
          { label: 'CERTIFICATION', value: 'MCA COMPLIANT' },
        ],
      },
    ],
  },
  {
    id: 'black-sovereign',
    name: 'BLACK SOVEREIGN',
    tagline: 'POWER AND PRECISION REDEFINED',
    quickSpecs: [
      { label: 'LENGTH', value: '32M' },
      { label: 'BEAM', value: '7.4M' },
      { label: 'TOP SPEED', value: '28 KNOTS' },
      { label: 'GUESTS', value: 'UP TO 10' },
      { label: 'CABINS', value: '5 EN-SUITE' },
      { label: 'CREW', value: '6' },
    ],
    fullSpecs: [
      {
        category: 'DIMENSIONS',
        specs: [
          { label: 'LENGTH OVERALL', value: '32 M' },
          { label: 'BEAM', value: '7.4 M' },
          { label: 'DRAFT', value: '2.2 M' },
          { label: 'DISPLACEMENT', value: '128 TONNES' },
        ],
      },
      {
        category: 'PERFORMANCE',
        specs: [
          { label: 'CRUISING SPEED', value: '24 KNOTS' },
          { label: 'TOP SPEED', value: '28 KNOTS' },
          { label: 'RANGE', value: '3,600 NM' },
          { label: 'ENGINES', value: '2 × MTU 12V 4000' },
        ],
      },
      {
        category: 'CONSTRUCTION',
        specs: [
          { label: 'HULL', value: 'STEEL & ALUMINIUM' },
          { label: 'SUPERSTRUCTURE', value: 'ALUMINIUM' },
          { label: 'NAVAL ARCHITECT', value: 'STUDIO MARÉE' },
          { label: 'BUILD YEAR', value: '2023' },
        ],
      },
      {
        category: 'ONBOARD COMFORT',
        specs: [
          { label: 'GUEST CABINS', value: '5 EN-SUITE' },
          { label: 'GUESTS', value: 'UP TO 10' },
          { label: 'CREW', value: '6' },
          { label: 'OWNER SUITE', value: 'FULL-BEAM' },
          { label: 'CLIMATE', value: 'FULL AIR-CON' },
        ],
      },
      {
        category: 'NAVIGATION & SAFETY',
        specs: [
          { label: 'STABILISERS', value: 'ZERO-SPEED GYRO' },
          { label: 'NAVIGATION', value: 'DUAL RADAR' },
          { label: 'TENDERS', value: '2 RIBS + JET' },
          { label: 'CERTIFICATION', value: 'MCA COMPLIANT' },
        ],
      },
    ],
  },
  {
    id: 'azure-horizon',
    name: 'AZURE HORIZON',
    tagline: 'WHERE THE SEA MEETS THE SKY',
    quickSpecs: [
      { label: 'LENGTH', value: '25M' },
      { label: 'BEAM', value: '6.2M' },
      { label: 'RANGE', value: '4100NM' },
      { label: 'GUESTS', value: '8 + 12 CREW' },
      { label: 'DECK', value: 'SUN DECK WITH JACUZZI' },
      { label: 'BUILD', value: '2021' },
    ],
    fullSpecs: [
      {
        category: 'DIMENSIONS',
        specs: [
          { label: 'LENGTH OVERALL', value: '25 M' },
          { label: 'BEAM', value: '6.2 M' },
          { label: 'DRAFT', value: '1.7 M' },
          { label: 'DISPLACEMENT', value: '78 TONNES' },
        ],
      },
      {
        category: 'PERFORMANCE',
        specs: [
          { label: 'CRUISING SPEED', value: '18 KNOTS' },
          { label: 'TOP SPEED', value: '23 KNOTS' },
          { label: 'RANGE', value: '4,100 NM' },
          { label: 'FUEL CAPACITY', value: '18,000 L' },
        ],
      },
      {
        category: 'CONSTRUCTION',
        specs: [
          { label: 'HULL', value: 'GRP COMPOSITE' },
          { label: 'SUPERSTRUCTURE', value: 'COMPOSITE' },
          { label: 'NAVAL ARCHITECT', value: 'STUDIO MARÉE' },
          { label: 'BUILD YEAR', value: '2021' },
        ],
      },
      {
        category: 'ONBOARD COMFORT',
        specs: [
          { label: 'GUEST CABINS', value: '4 EN-SUITE' },
          { label: 'GUESTS', value: 'UP TO 8' },
          { label: 'CREW', value: '12' },
          { label: 'SUN DECK', value: 'JACUZZI & BAR' },
          { label: 'CLIMATE', value: 'FULL AIR-CON' },
        ],
      },
      {
        category: 'NAVIGATION & SAFETY',
        specs: [
          { label: 'STABILISERS', value: 'FIN STABILISERS' },
          { label: 'NAVIGATION', value: 'INTEGRATED BRIDGE' },
          { label: 'TENDERS', value: '1 RIB + KAYAKS' },
          { label: 'CERTIFICATION', value: 'MCA COMPLIANT' },
        ],
      },
    ],
  },
]
