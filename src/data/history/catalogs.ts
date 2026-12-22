import type { ReferenceCatalog } from '../types';

export const HISTORY_CATALOGS: ReferenceCatalog[] = [
  {
    id: 'turning-points',
    label: 'Global Turning Points',
    layout: 'accordion',
    groups: ['Pre-Modern', 'Modern'],
    entries: [
      { id: 'ht-neo', name: 'Neolithic Transition (~10,000 BCE)', group: 'Pre-Modern', summary: 'Shift from foraging to farming across multiple global hubs.', fields: [{ label: 'Driver', value: 'Crop & livestock domestication.' }, { label: 'Payoff', value: 'Surplus, towns, writing.' }], relatedChapter: '02' },
      { id: 'ht-1177', name: 'Bronze Age Collapse (~1177 BCE)', group: 'Pre-Modern', summary: 'Interlocking drought, rebellion, and trade collapse across Eastern Mediterranean.', fields: [{ label: 'Lesson', value: 'Network fragility compounds local shocks.' }], relatedChapter: '03' },
      { id: 'ht-1347', name: 'Black Death (1347–1353)', group: 'Pre-Modern', summary: 'Plague pandemic killing up to half of Europe and destabilizing feudalism.', fields: [{ label: 'Effect', value: 'Labor shortage raised peasant wages.' }], relatedChapter: '06' },
      { id: 'ht-1492', name: 'Columbian Exchange (1492+)', group: 'Modern', summary: 'Biological, demographic, and monetary fusion of Eastern & Western hemispheres.', fields: [{ label: 'Impact', value: 'Global silver trade & crop booms.' }], relatedChapter: '09' },
      { id: 'ht-1760', name: 'Industrial Takeoff (1760s+)', group: 'Modern', summary: 'Coal & steam mechanization breaking millennia of Malthusian stagnation.', fields: [{ label: 'Impact', value: 'Urbanization & Great Divergence.' }], relatedChapter: '11' },
      { id: 'ht-1945', name: 'Post-1945 Order & Decolonization', group: 'Modern', summary: 'UN charter, Bretton Woods, nuclear deterrence, and end of European empires.', fields: [{ label: 'Shift', value: 'Sovereign nation-state ubiquity.' }], relatedChapter: '13' },
    ],
  },
  {
    id: 'empires',
    label: 'Comparative Polities',
    layout: 'grid',
    groups: ['Ancient & Medieval', 'Early Modern'],
    entries: [
      { id: 'he-rome', name: 'Roman Empire', group: 'Ancient & Medieval', summary: 'Mediterranean legal, road, and citizenship integration machine.', fields: [{ label: 'Peak', value: '1st–2nd c. CE.' }, { label: 'Legacy', value: 'Civil law & engineering.' }], relatedChapter: '04' },
      { id: 'he-song', name: 'Song Dynasty China', group: 'Ancient & Medieval', summary: 'Paper currency, movable print, compass, and meritocratic exams.', fields: [{ label: 'Peak', value: '960–1279 CE.' }, { label: 'Edge', value: 'Pre-modern commerce.' }], relatedChapter: '05' },
      { id: 'he-abbasid', name: 'Abbasid Caliphate', group: 'Ancient & Medieval', summary: 'Baghdad scholarly synthesis linking Greek, Persian, and Indian science.', fields: [{ label: 'Peak', value: '8th–10th c. CE.' }, { label: 'Hub', value: 'House of Wisdom.' }], relatedChapter: '06' },
      { id: 'he-mongol', name: 'Mongol Empire', group: 'Ancient & Medieval', summary: 'Largest contiguous land empire unifying Eurasian trade corridors.', fields: [{ label: 'Peak', value: '13th–14th c. CE.' }, { label: 'Legacy', value: 'Pax Mongolica.' }], relatedChapter: '06' },
      { id: 'he-mali', name: 'Mali Empire', group: 'Early Modern', summary: 'West African gold-and-salt empire sponsoring Timbuktu scholarship.', fields: [{ label: 'Peak', value: '14th c. CE.' }, { label: 'Figure', value: 'Mansa Musa.' }], relatedChapter: '06' },
      { id: 'he-ottoman', name: 'Ottoman Empire', group: 'Early Modern', summary: 'Cross-continental gunpowder empire bridging Europe, Asia, and North Africa.', fields: [{ label: 'Span', value: '1299–1922.' }, { label: 'System', value: 'Plural millet rule.' }], relatedChapter: '09' },
    ],
  },
  {
    id: 'methods',
    label: 'Historical Lenses',
    layout: 'grid',
    groups: ['Evidence', 'Interpretation'],
    entries: [
      { id: 'hm-src', name: 'Source Criticism', group: 'Evidence', summary: 'Checking date, authorship, audience, and bias in primary records.', fields: [{ label: 'Rule', value: 'Cross-check independent accounts.' }], relatedChapter: '01' },
      { id: 'hm-mat', name: 'Archaeology & Bio-Data', group: 'Evidence', summary: 'Carbon dating, pollen cores, and aDNA illuminate silent eras.', fields: [{ label: 'Edge', value: 'Recovers non-literate lives.' }], relatedChapter: '02' },
      { id: 'hm-long', name: 'Longue Durée', group: 'Interpretation', summary: 'Tracking climate, soil, and institutions across centuries.', fields: [{ label: 'School', value: 'Annales (Braudel).' }], relatedChapter: '01' },
      { id: 'hm-micro', name: 'Microhistory', group: 'Interpretation', summary: 'Deep dive into one village or trial to uncover lived worldviews.', fields: [{ label: 'Pioneer', value: 'Carlo Ginzburg.' }], relatedChapter: '14' },
      { id: 'hm-clio', name: 'Cliometrics', group: 'Interpretation', summary: 'Statistical wage, trade, and demographic series testing hypotheses.', fields: [{ label: 'Use', value: 'Great Divergence debates.' }], relatedChapter: '14' },
      { id: 'hm-comp', name: 'Comparative History', group: 'Interpretation', summary: 'Contrasting parallel states to separate structure from chance.', fields: [{ label: 'Payoff', value: 'Avoids narrow myth.' }], relatedChapter: '14' },
    ],
  },
];
