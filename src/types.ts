export type Tense = 'past' | 'present' | 'future';

export type FaceTense = Tense | 'base' | 'continuous' | 'neutral';

export type PartOfSpeech =
  | 'wh'
  | 'aux'
  | 'subject'
  | 'verb'
  | 'preposition'
  | 'determiner'
  | 'noun'
  | 'adverb';

export interface CubeFace {
  text: string;
  tense: FaceTense;
  tag?: string;
  hint?: string;
}

export interface CubeDef {
  id: string;
  pos: PartOfSpeech;
  ruHint: string;
  faces: CubeFace[];
  initialFaceIndex?: number;
}

export interface SlotDef {
  id: string;
  pos: PartOfSpeech;
  label: string;
  shortLabel: string;
  expectedCubeId: string;
  expectedFaceText: string;
  tenseCarrier?: boolean;
}

export interface LevelDef {
  id: string;
  number: number;
  ruPhrase: string;
  targetTense: Tense;
  tenseNameEn: string;
  tenseNameRu: string;
  sentenceType: 'question' | 'statement';
  punctuation: '?' | '.';
  slots: SlotDef[];
  cubes: CubeDef[];
  explanation: string;
}

export interface PlacedCubeState {
  cubeId: string;
  /** Unbounded step count so vertical cube rotation never jumps across 360->0 */
  rotationSteps: number;
}

export type GrammarHintKind =
  | 'solved'
  | 'double-tense'
  | 'spin-tense'
  | 'agreement'
  | 'wrong-word'
  | 'tense-locked'
  | 'info';

export interface GrammarAnalysis {
  isSolved: boolean;
  tenseMatched: boolean;
  filledCount: number;
  totalSlots: number;
  englishPreview: string;
  hint: {
    kind: GrammarHintKind;
    title: string;
    message: string;
    linkedSlots?: [string, string];
    highlightSlotId?: string;
  } | null;
  slotFeedback: Record<
    string,
    {
      status: 'empty' | 'correct' | 'spin-needed' | 'double-tense' | 'wrong-word' | 'placed';
    }
  >;
}
