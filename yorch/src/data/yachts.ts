export interface QuickSpec {
  label: string
  value: string
}

export interface SpecItem {
  label: string
  value: string
}

export interface SpecCategory {
  category: string
  specs: SpecItem[]
}

export interface Yacht {
  id: string
  name: string
  tagline: string
  tag: string
  quickSpecs: QuickSpec[]
  fullSpecs: SpecCategory[]
}

export const yachts: Yacht[] = [
  {
    id: 'ocean-eclipse',
    name: 'OCEAN ECLIPSE',
    tagline: 'REFINED CRUISING FOR THE DISCERNING FEW',
    tag: 'FLAGSHIP',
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
          { label: 'LENGTH OVERALL', value: '28M' },
          { label: 'BEAM', value: '6.8M' },
          { label: 'DRAFT', value: '2.1M' },
          { label: 'DISPLACEMENT', value: '92 TONNES' },
        ],
      },
      {
        category: 'PERFORMANCE',
        specs: [
          { label: 'CRUISING SPEED', value: '22 KNOTS' },
          { label: 'TOP SPEED', value: '26 KNOTS' },
          { label: 'RANGE', value: '3,200 NM' },
          { label: 'FUEL CAPACITY', value: '18,000 L' },
        ],
      },
      {
        category: 'CONSTRUCTION',
        specs: [
          { label: 'HULL', value: 'GRP COMPOSITE' },
          { label: 'SUPERSTRUCTURE', value: 'CARBON FIBRE' },
          { label: 'NAVAL ARCHITECT', value: 'STUDIO MARINO' },
          { label: 'BUILD YEAR', value: '2022' },
        ],
      },
      {
        category: 'ONBOARD COMFORT',
        specs: [
          { label: 'GUESTS', value: 'UP TO 12' },
          { label: 'CABINS', value: '4 EN-SUITE' },
          { label: 'CREW', value: '5' },
          { label: 'CLIMATE CONTROL', value: 'FULL ZONE' },
          { label: 'STABILISERS', value: 'ZERO-SPEED' },
        ],
      },
      {
        category: 'NAVIGATION & SAFETY',
        specs: [
          { label: 'RADAR', value: 'DUAL-BAND' },
          { label: 'AUTOPILOT', value: 'INTEGRATED' },
          { label: 'TENDERS', value: '2 + JET' },
          { label: 'SAFETY RATING', value: 'MCA COMPLIANT' },
        ],
      },
    ],
  },
  {
    id: 'black-sovereign',
    name: 'BLACK SOVEREIGN',
    tagline: 'POWER AND PRECISION REDEFINED',
    tag: 'PERFORMANCE',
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
          { label: 'LENGTH OVERALL', value: '32M' },
          { label: 'BEAM', value: '7.4M' },
          { label: 'DRAFT', value: '2.4M' },
          { label: 'DISPLACEMENT', value: '128 TONNES' },
        ],
      },
      {
        category: 'PERFORMANCE',
        specs: [
          { label: 'CRUISING SPEED', value: '24 KNOTS' },
          { label: 'TOP SPEED', value: '28 KNOTS' },
          { label: 'RANGE', value: '3,800 NM' },
          { label: 'ENGINES', value: '2 × MTU 12V 4000' },
        ],
      },
      {
        category: 'CONSTRUCTION',
        specs: [
          { label: 'HULL', value: 'STEEL & ALUMINIUM' },
          { label: 'SUPERSTRUCTURE', value: 'ALUMINIUM' },
          { label: 'NAVAL ARCHITECT', value: 'ATELIER NORD' },
          { label: 'BUILD YEAR', value: '2023' },
        ],
      },
      {
        category: 'ONBOARD COMFORT',
        specs: [
          { label: 'GUESTS', value: 'UP TO 10' },
          { label: 'CABINS', value: '5 EN-SUITE' },
          { label: 'CREW', value: '6' },
          { label: 'CLIMATE CONTROL', value: 'FULL ZONE' },
          { label: 'STABILISERS', value: 'GYROSCOPIC' },
        ],
      },
      {
        category: 'NAVIGATION & SAFETY',
        specs: [
          { label: 'RADAR', value: 'DUAL-BAND' },
          { label: 'AUTOPILOT', value: 'INTEGRATED' },
          { label: 'TENDERS', value: '2 + JET' },
          { label: 'SAFETY RATING', value: 'MCA COMPLIANT' },
        ],
      },
    ],
  },
  {
    id: 'azure-horizon',
    name: 'AZURE HORIZON',
    tagline: 'WHERE THE SEA MEETS THE SKY',
    tag: 'EXPLORER',
    quickSpecs: [
      { label: 'LENGTH', value: '25M' },
      { label: 'BEAM', value: '6.2M' },
      { label: 'RANGE', value: '4100NM' },
      { label: 'GUESTS', value: '8 + 12 CREW' },
      { label: 'DECK', value: 'SUN DECK + JACUZZI' },
      { label: 'BUILD', value: '2021' },
    ],
    fullSpecs: [
      {
        category: 'DIMENSIONS',
        specs: [
          { label: 'LENGTH OVERALL', value: '25M' },
          { label: 'BEAM', value: '6.2M' },
          { label: 'DRAFT', value: '1.9M' },
          { label: 'DISPLACEMENT', value: '78 TONNES' },
        ],
      },
      {
        category: 'PERFORMANCE',
        specs: [
          { label: 'CRUISING SPEED', value: '18 KNOTS' },
          { label: 'TOP SPEED', value: '21 KNOTS' },
          { label: 'RANGE', value: '4,100 NM' },
          { label: 'FUEL CAPACITY', value: '22,000 L' },
        ],
      },
      {
        category: 'CONSTRUCTION',
        specs: [
          { label: 'HULL', value: 'GRP COMPOSITE' },
          { label: 'SUPERSTRUCTURE', value: 'COMPOSITE' },
          { label: 'NAVAL ARCHITECT', value: 'STUDIO MARINO' },
          { label: 'BUILD YEAR', value: '2021' },
        ],
      },
      {
        category: 'ONBOARD COMFORT',
        specs: [
          { label: 'GUESTS', value: '8' },
          { label: 'CABINS', value: '4 EN-SUITE' },
          { label: 'CREW', value: '12' },
          { label: 'SUN DECK', value: 'WITH JACUZZI' },
          { label: 'STABILISERS', value: 'ZERO-SPEED' },
        ],
      },
      {
        category: 'NAVIGATION & SAFETY',
        specs: [
          { label: 'RADAR', value: 'DUAL-BAND' },
          { label: 'AUTOPILOT', value: 'INTEGRATED' },
          { label: 'TENDERS', value: '2 + JET' },
          { label: 'SAFETY RATING', value: 'MCA COMPLIANT' },
        ],
      },
    ],
  },
]
