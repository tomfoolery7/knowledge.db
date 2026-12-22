import { ArousalModel } from '../../components/models/psychology/ArousalModel';
import { BigFiveModel } from '../../components/models/psychology/BigFiveModel';
import { BrainMapModel } from '../../components/models/psychology/BrainMapModel';
import { ClinicalSpectrumModel } from '../../components/models/psychology/ClinicalSpectrumModel';
import { ConditioningModel } from '../../components/models/psychology/ConditioningModel';
import { DualProcessModel } from '../../components/models/psychology/DualProcessModel';
import { GestaltModel } from '../../components/models/psychology/GestaltModel';
import { MemoryModel } from '../../components/models/psychology/MemoryModel';
import { PowerModel } from '../../components/models/psychology/PowerModel';
import { SignalDetectionModel } from '../../components/models/psychology/SignalDetectionModel';
import { CHAPTERS, CHAPTER_PARTS } from '../psychology/chapters';
import {
  BIAS_ENTRIES,
  CLINICAL_CONDITIONS,
  DRUG_CLASSES,
  GLOSSARY_ENTRIES,
  HISTORICAL_TIMELINE,
  QUIZ_QUESTIONS,
  SCHOOLS_OF_THOUGHT,
} from '../psychology/reference';
import type { DisciplineModuleContent } from '../types';

export const PSYCHOLOGY_MODULE: DisciplineModuleContent = {
  disciplineId: 'psychology',
  chapters: CHAPTERS,
  parts: CHAPTER_PARTS,
  models: [
    { id: 'memory', label: 'Memory Pipeline', chapterRef: 'Ch. 06', render: () => <MemoryModel /> },
    { id: 'conditioning', label: 'Conditioning', chapterRef: 'Ch. 05', render: () => <ConditioningModel /> },
    { id: 'arousal', label: 'Arousal Curve', chapterRef: 'Ch. 08', render: () => <ArousalModel /> },
    { id: 'signal-detection', label: 'Signal Detection', chapterRef: 'Ch. 03', render: () => <SignalDetectionModel /> },
    { id: 'power', label: 'Statistical Power', chapterRef: 'Ch. 13', render: () => <PowerModel /> },
    { id: 'brain-map', label: 'Brain Networks', chapterRef: 'Ch. 15', render: () => <BrainMapModel /> },
    { id: 'clinical-spectrum', label: 'HiTOP Spectra', chapterRef: 'Ch. 16', render: () => <ClinicalSpectrumModel /> },
    { id: 'big-five', label: 'Big Five Traits', chapterRef: 'Ch. 10', render: () => <BigFiveModel /> },
    { id: 'dual-process', label: 'Dual-Process', chapterRef: 'Ch. 07', render: () => <DualProcessModel /> },
    { id: 'gestalt', label: 'Gestalt Laws', chapterRef: 'Ch. 03', render: () => <GestaltModel /> },
  ],
  catalogs: [
    {
      id: 'biases',
      label: 'Biases & Defenses',
      layout: 'accordion',
      groups: ['Judgment', 'Memory', 'Social', 'Reasoning', 'Perceptual', 'Defense Mechanism'],
      entries: BIAS_ENTRIES.map((b) => ({
        id: b.id,
        name: b.name,
        group: b.category,
        summary: b.summary,
        relatedChapter: b.relatedChapter,
        fields: [
          { label: 'Mechanism', value: b.mechanism },
          { label: 'Example', value: b.example },
          { label: 'Countermeasure', value: b.countermeasure },
        ],
      })),
    },
    {
      id: 'conditions',
      label: 'Clinical Conditions',
      layout: 'accordion',
      groups: [
        'Internalizing',
        'Externalizing',
        'Thought Disorder',
        'Neurodevelopmental',
        'Trauma & Dissociation',
        'Somatic & Eating',
        'Neurocognitive',
      ],
      entries: CLINICAL_CONDITIONS.map((c) => ({
        id: c.id,
        name: c.name,
        group: c.spectrum,
        summary: c.coreFeatures,
        relatedChapter: c.relatedChapter,
        fields: [
          { label: 'Neurobiology', value: c.neurobiology },
          { label: 'Maintenance Loop', value: c.maintenanceLoop },
          { label: 'Evidence-Based Care', value: c.treatments },
        ],
      })),
    },
    {
      id: 'pharmacology',
      label: 'Drug Classes',
      layout: 'grid',
      entries: DRUG_CLASSES.map((d) => ({
        id: d.id,
        name: d.name,
        group: d.category,
        summary: d.mechanism,
        relatedChapter: d.relatedChapter,
        fields: [
          { label: 'Primary Uses', value: d.primaryUses },
          { label: 'Trade-Offs', value: d.tradeoffs },
        ],
      })),
    },
  ],
  catalogDisclaimer: 'Educational reference only.',
  timeline: HISTORICAL_TIMELINE,
  schools: SCHOOLS_OF_THOUGHT,
  glossary: GLOSSARY_ENTRIES,
  quiz: QUIZ_QUESTIONS,
};
