import type { ReferenceCatalog } from '../types';

export const GEOGRAPHY_CATALOGS: ReferenceCatalog[] = [
  {
    id: 'projections',
    label: 'Map Projections',
    layout: 'accordion',
    groups: ['Property-Preserving', 'Compromise'],
    entries: [
      { id: 'gp-merc', name: 'Mercator', group: 'Property-Preserving', summary: 'Conformal cylindrical projection preserving constant compass bearings.', fields: [{ label: 'Distortion', value: 'Severe polar area inflation.' }], relatedChapter: '04' },
      { id: 'gp-ee', name: 'Equal Earth', group: 'Property-Preserving', summary: 'Pseudocylindrical equal-area world map with curved meridians.', fields: [{ label: 'Use', value: 'Fair global thematic maps.' }], relatedChapter: '04' },
      { id: 'gp-az', name: 'Azimuthal Equidistant', group: 'Property-Preserving', summary: 'True distance and direction outward from one center point.', fields: [{ label: 'Use', value: 'Air routes & radio reach.' }], relatedChapter: '04' },
      { id: 'gp-rob', name: 'Robinson', group: 'Compromise', summary: 'Balanced world projection minimizing visual distortion overall.', fields: [{ label: 'Status', value: 'Classic atlas standard.' }], relatedChapter: '04' },
      { id: 'gp-winkel', name: 'Winkel Tripel', group: 'Compromise', summary: 'Averages equirectangular and Aitoff to lower area and angle error.', fields: [{ label: 'Metric', value: 'Low total distortion score.' }], relatedChapter: '04' },
    ],
  },
  {
    id: 'models',
    label: 'Spatial Models',
    layout: 'grid',
    groups: ['Location & Flows', 'Urban Form'],
    entries: [
      { id: 'gm-thunen', name: 'Von Thünen Rings', group: 'Location & Flows', summary: 'Concentric crop belts sorted by freight cost and perishability.', fields: [{ label: 'Logic', value: 'Agricultural bid-rent.' }], relatedChapter: '09' },
      { id: 'gm-christaller', name: 'Central Place Theory', group: 'Location & Flows', summary: 'Nested hexagonal service hierarchy across threshold and range.', fields: [{ label: 'Ratios', value: 'K = 3, 4, 7 systems.' }], relatedChapter: '09' },
      { id: 'gm-gravity', name: 'Gravity Model', group: 'Location & Flows', summary: 'Predicts trade or migration scaling with mass over distance.', fields: [{ label: 'Driver', value: 'Distance decay.' }], relatedChapter: '07' },
      { id: 'gm-dtm', name: 'Demographic Transition', group: 'Location & Flows', summary: 'Five-stage arc from high vital rates to low aging stability.', fields: [{ label: 'Lag', value: 'Deaths drop before births.' }], relatedChapter: '06' },
      { id: 'gm-clark', name: 'Clark Density Curve', group: 'Urban Form', summary: 'Exponential decline in density outward from city center.', fields: [{ label: 'Policy', value: 'Flattens with car sprawl.' }], relatedChapter: '10' },
      { id: 'gm-zipf', name: 'Rank-Size Rule', group: 'Urban Form', summary: 'City population roughly equals largest city divided by rank.', fields: [{ label: 'Contrast', value: 'Primate city dominance.' }], relatedChapter: '10' },
    ],
  },
  {
    id: 'geotools',
    label: 'Geospatial Tools',
    layout: 'grid',
    groups: ['Sensors', 'Analysis'],
    entries: [
      { id: 'gt-ndvi', name: 'NDVI Index', group: 'Sensors', summary: 'Near-infrared minus red ratio tracking live chlorophyll.', fields: [{ label: 'Range', value: '−1 to +1.' }], relatedChapter: '05' },
      { id: 'gt-lidar', name: 'LiDAR', group: 'Sensors', summary: 'Airborne laser pulses mapping bare-earth terrain under canopy.', fields: [{ label: 'Detail', value: 'Centimeter point clouds.' }], relatedChapter: '05' },
      { id: 'gt-moran', name: 'Moran’s I', group: 'Analysis', summary: 'Tests whether spatial values cluster, scatter, or look random.', fields: [{ label: 'Range', value: '−1 (disperse) to +1 (cluster).' }], relatedChapter: '01' },
      { id: 'gt-crs', name: 'WGS84 / UTM', group: 'Analysis', summary: 'Global datum paired with low-distortion metric map zones.', fields: [{ label: 'Role', value: 'Layer alignment.' }], relatedChapter: '05' },
      { id: 'gt-tod', name: 'TOD Corridor', group: 'Analysis', summary: 'High-density mixed uses clustered inside rail walk-sheds.', fields: [{ label: 'Radius', value: '400–800 m station ring.' }], relatedChapter: '11' },
      { id: 'gt-eez', name: '200-nm EEZ', group: 'Analysis', summary: 'Coastal state ocean resource boundary under UNCLOS.', fields: [{ label: 'Scope', value: 'Fisheries & seabed.' }], relatedChapter: '12' },
    ],
  },
];
