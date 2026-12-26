import { FaceTense, LevelDef, PartOfSpeech, SlotDef, Tense } from '../types';
import { buildLevelVocab } from './vocab';

export interface TenseTheme {
  id: Tense;
  labelRu: string;
  shortRu: string;
  colorHex: string;
  glowRgba: string;
  softBg: string;
  borderHex: string;
  textClass: string;
  badgeBgClass: string;
  ringClass: string;
}

export const TENSE_THEMES: Record<Tense, TenseTheme> = {
  past: {
    id: 'past',
    labelRu: 'Прошедшее время',
    shortRu: 'Прошедшее',
    colorHex: '#38BDF8',
    glowRgba: 'rgba(56, 189, 248, 0.58)',
    softBg: 'rgba(37, 99, 235, 0.16)',
    borderHex: '#38BDF8',
    textClass: 'text-sky-300',
    badgeBgClass: 'bg-sky-500/20 border-sky-400/50 text-sky-200',
    ringClass: 'ring-sky-400/60',
  },
  present: {
    id: 'present',
    labelRu: 'Настоящее время',
    shortRu: 'Настоящее',
    colorHex: '#FACC15',
    glowRgba: 'rgba(250, 204, 21, 0.56)',
    softBg: 'rgba(234, 179, 8, 0.15)',
    borderHex: '#FACC15',
    textClass: 'text-amber-300',
    badgeBgClass: 'bg-amber-400/20 border-amber-400/50 text-amber-200',
    ringClass: 'ring-amber-400/60',
  },
  future: {
    id: 'future',
    labelRu: 'Будущее время',
    shortRu: 'Будущее',
    colorHex: '#FB7185',
    glowRgba: 'rgba(251, 113, 133, 0.58)',
    softBg: 'rgba(225, 29, 72, 0.16)',
    borderHex: '#FB7185',
    textClass: 'text-rose-300',
    badgeBgClass: 'bg-rose-500/20 border-rose-400/50 text-rose-200',
    ringClass: 'ring-rose-400/60',
  },
};

export interface FaceVisualStyle {
  border: string;
  glow: string;
  surface: string;
  text: string;
  tagBg: string;
  tagText: string;
  puddle: string;
}

export const FACE_VISUALS: Record<FaceTense, FaceVisualStyle> = {
  past: {
    border: 'rgba(56, 189, 248, 0.92)',
    glow: '0 0 22px rgba(56, 189, 248, 0.65), inset 0 0 16px rgba(56, 189, 248, 0.25)',
    surface: 'linear-gradient(160deg, rgba(14, 46, 86, 0.96) 0%, rgba(12, 27, 54, 0.98) 100%)',
    text: '#E0F2FE',
    tagBg: 'rgba(56, 189, 248, 0.25)',
    tagText: '#7DD3FC',
    puddle: 'rgba(56, 189, 248, 0.42)',
  },
  present: {
    border: 'rgba(250, 204, 21, 0.92)',
    glow: '0 0 22px rgba(250, 204, 21, 0.6), inset 0 0 16px rgba(250, 204, 21, 0.24)',
    surface: 'linear-gradient(160deg, rgba(74, 53, 12, 0.96) 0%, rgba(40, 29, 10, 0.98) 100%)',
    text: '#FEF9C3',
    tagBg: 'rgba(250, 204, 21, 0.24)',
    tagText: '#FDE047',
    puddle: 'rgba(250, 204, 21, 0.4)',
  },
  future: {
    border: 'rgba(251, 113, 133, 0.92)',
    glow: '0 0 22px rgba(251, 113, 133, 0.65), inset 0 0 16px rgba(251, 113, 133, 0.24)',
    surface: 'linear-gradient(160deg, rgba(84, 18, 36, 0.96) 0%, rgba(46, 11, 22, 0.98) 100%)',
    text: '#FFE4E6',
    tagBg: 'rgba(251, 113, 133, 0.25)',
    tagText: '#FDA4AF',
    puddle: 'rgba(251, 113, 133, 0.42)',
  },
  base: {
    border: 'rgba(148, 163, 184, 0.45)',
    glow: '0 6px 18px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
    surface: 'linear-gradient(160deg, rgba(35, 43, 62, 0.97) 0%, rgba(20, 25, 39, 0.99) 100%)',
    text: '#F8FAFC',
    tagBg: 'rgba(148, 163, 184, 0.18)',
    tagText: '#CBD5E1',
    puddle: 'rgba(148, 163, 184, 0.15)',
  },
  continuous: {
    border: 'rgba(167, 139, 250, 0.72)',
    glow: '0 0 18px rgba(167, 139, 250, 0.42), inset 0 0 12px rgba(167, 139, 250, 0.18)',
    surface: 'linear-gradient(160deg, rgba(46, 28, 76, 0.96) 0%, rgba(25, 17, 45, 0.98) 100%)',
    text: '#EDE9FE',
    tagBg: 'rgba(167, 139, 250, 0.22)',
    tagText: '#C4B5FD',
    puddle: 'rgba(167, 139, 250, 0.3)',
  },
  neutral: {
    border: 'rgba(148, 163, 184, 0.34)',
    glow: '0 6px 16px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
    surface: 'linear-gradient(160deg, rgba(30, 36, 52, 0.97) 0%, rgba(18, 22, 34, 0.99) 100%)',
    text: '#F1F5F9',
    tagBg: 'rgba(148, 163, 184, 0.14)',
    tagText: '#94A3B8',
    puddle: 'rgba(148, 163, 184, 0.1)',
  },
};

export interface PosMeta {
  id: PartOfSpeech;
  labelRu: string;
  shortRu: string;
  pluralRu: string;
  symbol: string;
  dotColor: string;
}

export const POS_META: Record<PartOfSpeech, PosMeta> = {
  aux: {
    id: 'aux',
    labelRu: 'Вспом. глагол',
    shortRu: 'Вспом.',
    pluralRu: 'Вспомогательные',
    symbol: '⚡',
    dotColor: '#38BDF8',
  },
  wh: {
    id: 'wh',
    labelRu: 'Вопрос / Наречие',
    shortRu: 'Вопрос',
    pluralRu: 'Вопросы',
    symbol: '?',
    dotColor: '#A78BFA',
  },
  subject: {
    id: 'subject',
    labelRu: 'Подлежащее',
    shortRu: 'Кто?',
    pluralRu: 'Подлежащее',
    symbol: '●',
    dotColor: '#34D399',
  },
  verb: {
    id: 'verb',
    labelRu: 'Основной глагол',
    shortRu: 'Глагол',
    pluralRu: 'Глаголы',
    symbol: '▶',
    dotColor: '#FBBF24',
  },
  preposition: {
    id: 'preposition',
    labelRu: 'Предлог',
    shortRu: 'Предлог',
    pluralRu: 'Предлоги',
    symbol: '↔',
    dotColor: '#F472B6',
  },
  determiner: {
    id: 'determiner',
    labelRu: 'Определитель',
    shortRu: 'Этот',
    pluralRu: 'Определители',
    symbol: '◆',
    dotColor: '#2DD4BF',
  },
  noun: {
    id: 'noun',
    labelRu: 'Существительное',
    shortRu: 'Предмет',
    pluralRu: 'Существит.',
    symbol: '■',
    dotColor: '#818CF8',
  },
  adverb: {
    id: 'adverb',
    labelRu: 'Наречие времени',
    shortRu: 'Когда',
    pluralRu: 'Наречия',
    symbol: '⏱',
    dotColor: '#FB923C',
  },
};

/** Auxiliary verb column is ALWAYS first! */
export const POS_ORDER: PartOfSpeech[] = [
  'aux',
  'wh',
  'subject',
  'verb',
  'preposition',
  'determiner',
  'noun',
  'adverb',
];

function sl(
  id: string,
  pos: PartOfSpeech,
  shortLabel: string,
  expectedCubeId: string,
  expectedFaceText: string,
  tenseCarrier = false
): SlotDef {
  return {
    id,
    pos,
    label: POS_META[pos].labelRu,
    shortLabel,
    expectedCubeId,
    expectedFaceText,
    ...(tenseCarrier ? { tenseCarrier: true } : {}),
  };
}

/**
 * 36 diverse real-life sentences — 3 examples for EVERY SINGLE ONE of the 12 English Tenses!
 */
export const LEVELS: LevelDef[] = [
  // ==============================================================
  // 1. PAST SIMPLE (3 sentences: Question, Statement, Negative)
  // ==============================================================
  {
    id: 'past-simple-1',
    number: 1,
    ruPhrase: 'Как вы услышали об этом месте?',
    targetTense: 'past',
    tenseId: 'past_simple',
    tenseNameEn: 'Past Simple',
    tenseNameRu: 'Прошедшее',
    sentenceType: 'question',
    punctuation: '?',
    explanation:
      'Нижняя грань куба — прошедшее время (тянем снизу вверх ↑). В вопросе синий свет Past забирает вспомогательный глагол did, а hear остаётся в базовой форме.',
    wordOrderFormula: 'Вопрос → did → Кто → Глагол (V1) → Детали?',
    wordOrderLogic: [
      {
        step: '1. Вопросительное слово всегда первым (How)',
        rule: 'В английском специальный вопрос начинается с вопросительного слова — оно сразу задаёт фокус («Как?»).',
      },
      {
        step: '2. Инверсия: помощник ПЕРЕД подлежащим (did you)',
        rule: 'Английский показывает вопрос не интонацией, а перестановкой: вспомогательный глагол «did» всегда выпрыгивает перед «you».',
      },
      {
        step: '3. Правило одного времени (did + hear, не heard)',
        rule: '«did» уже забрал на себя синий сигнал прошедшего времени, поэтому основной глагол «hear» остаётся в чистой базе V1.',
      },
      {
        step: '4. Хвост фразы: предлог → указатель → предмет',
        rule: 'Детали всегда идут после глагола в строгой связке: about → this → place.',
      },
    ],
    slots: [
      sl('s1', 'wh', 'Вопрос', 'wh_how', 'How'),
      sl('s2', 'aux', 'Вспом.', 'aux_do', 'did', true),
      sl('s3', 'subject', 'Кто?', 'subj_you', 'you'),
      sl('s4', 'verb', 'Глагол', 'verb_hear', 'hear'),
      sl('s5', 'preposition', 'Предлог', 'prep_about', 'about'),
      sl('s6', 'determiner', 'Этот', 'det_this', 'this'),
      sl('s7', 'noun', 'Предмет', 'noun_place', 'place'),
    ],
    cubes: buildLevelVocab(1),
  },
  {
    id: 'past-simple-2',
    number: 2,
    ruPhrase: 'Я услышал об этом месте вчера',
    targetTense: 'past',
    tenseId: 'past_simple',
    tenseNameEn: 'Past Simple',
    tenseNameRu: 'Прошедшее',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'В утверждении нет вспомогательного did — поэтому синюю грань прошедшего открываем на самом глаголе hear (снизу вверх ↑ → heard).',
    wordOrderFormula: 'Кто → Глагол (V2) → О чём → Когда',
    wordOrderLogic: [
      {
        step: '1. Прямой порядок SVO: Кто + Действие (I heard)',
        rule: 'В утверждении сначала идёт «Кто» (I), а сразу за ним действие в прошедшей форме V2 (heard).',
      },
      {
        step: '2. Слово времени «yesterday» уходит в конец',
        rule: 'В английском нельзя вклинивать «yesterday» между «I» и «heard» — время ставится в финале.',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_i', 'I'),
      sl('s2', 'verb', 'Глагол', 'verb_hear', 'heard', true),
      sl('s3', 'preposition', 'Предлог', 'prep_about', 'about'),
      sl('s4', 'determiner', 'Этот', 'det_this', 'this'),
      sl('s5', 'noun', 'Предмет', 'noun_place', 'place'),
      sl('s6', 'adverb', 'Когда', 'adv_yesterday', 'yesterday'),
    ],
    cubes: buildLevelVocab(2),
  },
  {
    id: 'past-simple-3',
    number: 3,
    ruPhrase: 'Они не знали об этом городе',
    targetTense: 'past',
    tenseId: 'past_simple',
    tenseNameEn: 'Past Simple',
    tenseNameRu: 'Прошедшее',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'В отрицании в прошлом «не» сливается с помощником в didn’t 🔵 (снизу вверх ↑ → вбок →), а глагол know остаётся в базовой форме.',
    wordOrderFormula: "Кто → didn't → Глагол (V1) → О чём",
    wordOrderLogic: [
      {
        step: "1. Отрицание строится через помощник (They didn't)",
        rule: 'Нельзя сказать «They not knew». В английском отрицание всегда крепится к вспомогательному глаголу: did + not = didn’t.',
      },
      {
        step: '2. После didn’t глагол возвращается в базу (know, не knew)',
        rule: 'Как и в вопросе, «didn’t» уже забрал синий свет прошедшего времени — основной глагол остаётся в V1.',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_they', 'They'),
      sl('s2', 'aux', 'Вспом. −', 'aux_do', "didn't", true),
      sl('s3', 'verb', 'Глагол', 'verb_know', 'know'),
      sl('s4', 'preposition', 'Предлог', 'prep_about', 'about'),
      sl('s5', 'determiner', 'Этот', 'det_this', 'this'),
      sl('s6', 'noun', 'Предмет', 'noun_city', 'city'),
    ],
    cubes: buildLevelVocab(3),
  },

  // ==============================================================
  // 2. PRESENT SIMPLE (3 sentences: Question 3rd, Habit, Negative)
  // ==============================================================
  {
    id: 'present-simple-1',
    number: 4,
    ruPhrase: 'Почему ему нравится это место?',
    targetTense: 'present',
    tenseId: 'present_simple',
    tenseNameEn: 'Present Simple',
    tenseNameRu: 'Настоящее',
    sentenceType: 'question',
    punctuation: '?',
    explanation:
      'Внутри настоящего времени крутим кубик do влево-вправо ← → до жёлтой формы does (для he/she/it), а like остаётся в базе.',
    wordOrderFormula: 'Вопрос → does → Кто → Глагол (V1) → Объект?',
    wordOrderLogic: [
      {
        step: '1. «Ему нравится» → «он любит» (he like)',
        rule: 'В английском нет безличного «ему нравится» — тот, кто чувствует, всегда становится подлежащим («he»).',
      },
      {
        step: '2. «does» перед подлежащим и без -s у like',
        rule: 'Окончание -s для 3-го лица уходит в помощник «does», а основной глагол «like» остаётся чистым.',
      },
    ],
    slots: [
      sl('s1', 'wh', 'Вопрос', 'wh_why', 'Why'),
      sl('s2', 'aux', 'Вспом.', 'aux_do', 'does', true),
      sl('s3', 'subject', 'Кто?', 'subj_he', 'he'),
      sl('s4', 'verb', 'Глагол', 'verb_like', 'like'),
      sl('s5', 'determiner', 'Этот', 'det_this', 'this'),
      sl('s6', 'noun', 'Предмет', 'noun_place', 'place'),
    ],
    cubes: buildLevelVocab(4),
  },
  {
    id: 'present-simple-2',
    number: 5,
    ruPhrase: 'Она часто ходит в это кафе',
    targetTense: 'present',
    tenseId: 'present_simple',
    tenseNameEn: 'Present Simple',
    tenseNameRu: 'Настоящее',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Для She остаёмся в центре (настоящее) и крутим глагол go влево-вправо ← → до жёлтой формы goes. Наречие often стоит перед глаголом.',
    wordOrderFormula: 'Кто → Частота → Глагол (+s) → Куда',
    wordOrderLogic: [
      {
        step: '1. Слова частоты (often, always, never) стоят ПЕРЕД глаголом',
        rule: 'Регулярность всегда прижимается к действию слева: «She often goes».',
      },
      {
        step: '2. Жёлтая грань +s/+es для She (goes)',
        rule: 'В утверждении Present Simple с he/she/it сам глагол получает окончание -s/-es.',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_she', 'She'),
      sl('s2', 'adverb', 'Частота', 'adv_often', 'often'),
      sl('s3', 'verb', 'Глагол', 'verb_go', 'goes', true),
      sl('s4', 'preposition', 'Куда', 'prep_to', 'to'),
      sl('s5', 'determiner', 'Это', 'det_this', 'this'),
      sl('s6', 'noun', 'Предмет', 'noun_cafe', 'cafe'),
    ],
    cubes: buildLevelVocab(5),
  },
  {
    id: 'present-simple-3',
    number: 6,
    ruPhrase: 'Он не работает в этом городе',
    targetTense: 'present',
    tenseId: 'present_simple',
    tenseNameEn: 'Present Simple',
    tenseNameRu: 'Настоящее',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Для отрицания с He в настоящем крутим do влево-вправо ← → до doesn’t 🟡, а глагол work остаётся без -s.',
    wordOrderFormula: "Кто → doesn't → Глагол (V1) → Где",
    wordOrderLogic: [
      {
        step: "1. Отрицание для He/She/It — doesn't",
        rule: '«doesn’t» забирает и отрицание, и окончание -s для 3-го лица.',
      },
      {
        step: '2. Основной глагол work остаётся в базе',
        rule: 'Не говорим «doesn’t works» — после помощника всегда чистый глагол V1.',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_he', 'He'),
      sl('s2', 'aux', 'Вспом. −', 'aux_do', "doesn't", true),
      sl('s3', 'verb', 'Глагол', 'verb_work', 'work'),
      sl('s4', 'preposition', 'Где', 'prep_in', 'in'),
      sl('s5', 'determiner', 'Этом', 'det_this', 'this'),
      sl('s6', 'noun', 'Предмет', 'noun_city', 'city'),
    ],
    cubes: buildLevelVocab(6),
  },

  // ==============================================================
  // 3. FUTURE SIMPLE (3 sentences: Question, Statement, Negative)
  // ==============================================================
  {
    id: 'future-simple-1',
    number: 7,
    ruPhrase: 'Когда ты посетишь это место?',
    targetTense: 'future',
    tenseId: 'future_simple',
    tenseNameEn: 'Future Simple',
    tenseNameRu: 'Будущее',
    sentenceType: 'question',
    punctuation: '?',
    explanation:
      'Верхняя грань куба — будущее время (тянем сверху вниз ↓). Прокручиваем do до красной грани will 🔴, а visit остаётся в базе.',
    wordOrderFormula: 'Вопрос → will → Кто → Глагол (V1) → Объект?',
    wordOrderLogic: [
      {
        step: '1. Тот же каркас вопроса: Вопрос → Вспом. → Кто → Глагол',
        rule: 'В Future Simple роль 2-го слота занимает «will» — он одинаков для всех лиц.',
      },
      {
        step: '2. После will всегда чистая форма V1 (visit)',
        rule: '«will» уже дал красный сигнал будущего времени.',
      },
    ],
    slots: [
      sl('s1', 'wh', 'Вопрос', 'wh_when', 'When'),
      sl('s2', 'aux', 'Вспом.', 'aux_do', 'will', true),
      sl('s3', 'subject', 'Кто?', 'subj_you', 'you'),
      sl('s4', 'verb', 'Глагол', 'verb_visit', 'visit'),
      sl('s5', 'determiner', 'Этот', 'det_this', 'this'),
      sl('s6', 'noun', 'Предмет', 'noun_place', 'place'),
    ],
    cubes: buildLevelVocab(7),
  },
  {
    id: 'future-simple-2',
    number: 8,
    ruPhrase: 'Мы увидим этот город завтра',
    targetTense: 'future',
    tenseId: 'future_simple',
    tenseNameEn: 'Future Simple',
    tenseNameRu: 'Будущее',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'В утверждении will 🔴 стоит ПОСЛЕ подлежащего (We will), а основной глагол see остаётся в базовой форме.',
    wordOrderFormula: 'Кто → will → Глагол (V1) → Объект → Когда',
    wordOrderLogic: [
      {
        step: '1. В утверждении прямой порядок: We will (не will we)',
        rule: 'Перестановка «We will» ↔ «Will we» — главный переключатель между утверждением и вопросом.',
      },
      {
        step: '2. «tomorrow» ставится в конец фразы',
        rule: 'Сначала ядро (We will see this city), затем время (tomorrow).',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_we', 'We'),
      sl('s2', 'aux', 'Вспом.', 'aux_do', 'will', true),
      sl('s3', 'verb', 'Глагол', 'verb_see', 'see'),
      sl('s4', 'determiner', 'Этот', 'det_this', 'this'),
      sl('s5', 'noun', 'Предмет', 'noun_city', 'city'),
      sl('s6', 'adverb', 'Когда', 'adv_tomorrow', 'tomorrow'),
    ],
    cubes: buildLevelVocab(8),
  },
  {
    id: 'future-simple-3',
    number: 9,
    ruPhrase: 'Они не купят этот дом завтра',
    targetTense: 'future',
    tenseId: 'future_simple',
    tenseNameEn: 'Future Simple',
    tenseNameRu: 'Будущее',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Отрицание в будущем — won’t 🔴 (will + not): открой верхнюю красную грань на do (сверху вниз ↓) и сдвинь вбок → до won’t.',
    wordOrderFormula: "Кто → won't → Глагол (V1) → Объект → Когда",
    wordOrderLogic: [
      {
        step: "1. Будущее отрицание: will + not = won't",
        rule: '«won’t» стоит сразу после подлежащего и забирает на себя красный свет будущего.',
      },
      {
        step: '2. Основной глагол buy остаётся в базе',
        rule: 'Вся конструкция симметрична утверждению: We will see / They won’t buy.',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_they', 'They'),
      sl('s2', 'aux', 'Вспом. −', 'aux_do', "won't", true),
      sl('s3', 'verb', 'Глагол', 'verb_buy', 'buy'),
      sl('s4', 'determiner', 'Этот', 'det_this', 'this'),
      sl('s5', 'noun', 'Предмет', 'noun_house', 'house'),
      sl('s6', 'adverb', 'Когда', 'adv_tomorrow', 'tomorrow'),
    ],
    cubes: buildLevelVocab(9),
  },

  // ==============================================================
  // 4. PRESENT CONTINUOUS (3 sentences: Now, Question, Temporary)
  // ==============================================================
  {
    id: 'present-cont-1',
    number: 10,
    ruPhrase: 'Она сейчас читает эту книгу',
    targetTense: 'present',
    tenseId: 'present_continuous',
    tenseNameEn: 'Present Cont.',
    tenseNameRu: 'Наст. · Процесс',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Процесс прямо сейчас = жёлтый be (is 🟡) + глагол-ing (reading). Слово now уходит в конец фразы.',
    wordOrderFormula: 'Кто → am/is/are → Глагол-ing → Объект → Когда',
    wordOrderLogic: [
      {
        step: '1. Continuous = «быть в процессе» (She is reading)',
        rule: 'Англичане буквально говорят «Она ЕСТЬ читающая». Помощник «be» обязателен, и для She это «is».',
      },
      {
        step: '2. «now» стоит в самом конце, не разрывая глагол',
        rule: 'В русском «Она сейчас читает», а в английском связка «She is reading» неделима — «now» идёт в конец.',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_she', 'She'),
      sl('s2', 'aux', 'Глагол be', 'aux_be', 'is', true),
      sl('s3', 'verb', 'Глагол-ing', 'verb_read', 'reading'),
      sl('s4', 'determiner', 'Эту', 'det_this', 'this'),
      sl('s5', 'noun', 'Предмет', 'noun_book', 'book'),
      sl('s6', 'adverb', 'Когда', 'adv_now', 'now'),
    ],
    cubes: buildLevelVocab(10),
  },
  {
    id: 'present-cont-2',
    number: 11,
    ruPhrase: 'Что ты сейчас смотришь?',
    targetTense: 'present',
    tenseId: 'present_continuous',
    tenseNameEn: 'Present Cont.',
    tenseNameRu: 'Наст. · Процесс',
    sentenceType: 'question',
    punctuation: '?',
    explanation:
      'В вопросе в Continuous глагол be (are 🟡) сам выпрыгивает перед подлежащим you (What are you watching now?).',
    wordOrderFormula: 'Вопрос → am/is/are → Кто → Глагол-ing → Когда?',
    wordOrderLogic: [
      {
        step: '1. «be» сам делает вопрос — «do» здесь не нужен!',
        rule: 'Когда в предложении уже есть «am/is/are», он сам перескакивает перед подлежащим: What are you...',
      },
      {
        step: '2. Форма -ing остаётся на месте после «you»',
        rule: 'Выпрыгивает только «are», а «watching» остаётся после подлежащего.',
      },
    ],
    slots: [
      sl('s1', 'wh', 'Вопрос', 'wh_what', 'What'),
      sl('s2', 'aux', 'Глагол be', 'aux_be', 'are', true),
      sl('s3', 'subject', 'Кто?', 'subj_you', 'you'),
      sl('s4', 'verb', 'Глагол-ing', 'verb_watch', 'watching'),
      sl('s5', 'adverb', 'Когда', 'adv_now', 'now'),
    ],
    cubes: buildLevelVocab(11),
  },
  {
    id: 'present-cont-3',
    number: 12,
    ruPhrase: 'Мы сейчас живём в этом городе',
    targetTense: 'present',
    tenseId: 'present_continuous',
    tenseNameEn: 'Present Cont.',
    tenseNameRu: 'Наст. · Процесс',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Временная ситуация вокруг настоящего момента тоже передаётся через Present Continuous: We are living in this city now.',
    wordOrderFormula: 'Кто → are → Глагол-ing → Где → Когда',
    wordOrderLogic: [
      {
        step: '1. Для «We» берём «are» 🟡 + «living»',
        rule: 'Present Continuous описывает не только секунду речи, но и временный период («пока живём здесь»).',
      },
      {
        step: '2. Место (in this city) идёт перед временем (now)',
        rule: 'Строгий хвост английской фразы: сначала Где, потом Когда.',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_we', 'We'),
      sl('s2', 'aux', 'Глагол be', 'aux_be', 'are', true),
      sl('s3', 'verb', 'Глагол-ing', 'verb_live', 'living'),
      sl('s4', 'preposition', 'Где', 'prep_in', 'in'),
      sl('s5', 'determiner', 'Этом', 'det_this', 'this'),
      sl('s6', 'noun', 'Предмет', 'noun_city', 'city'),
      sl('s7', 'adverb', 'Когда', 'adv_now', 'now'),
    ],
    cubes: buildLevelVocab(12),
  },

  // ==============================================================
  // 5. PAST CONTINUOUS (3 sentences: Plural, Singular, Question)
  // ==============================================================
  {
    id: 'past-cont-1',
    number: 13,
    ruPhrase: 'Они работали в этом кафе вчера',
    targetTense: 'past',
    tenseId: 'past_continuous',
    tenseNameEn: 'Past Cont.',
    tenseNameRu: 'Прош. · Процесс',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Длительный процесс в прошлом: синий be (were 🔵, тянем снизу вверх ↑) + working. Место (in this cafe) идёт до времени (yesterday).',
    wordOrderFormula: 'Кто → was/were → Глагол-ing → Где → Когда',
    wordOrderLogic: [
      {
        step: '1. Прошлое держит «were» 🔵 (для They/We/You)',
        rule: 'Синий цвет прошедшего времени забирает «be», а смысловой глагол всегда остаётся с -ing.',
      },
      {
        step: '2. Порядок хвоста: ГДЕ (in this cafe) → КОГДА (yesterday)',
        rule: 'Место в английском всегда предшествует времени.',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_they', 'They'),
      sl('s2', 'aux', 'Глагол be', 'aux_be', 'were', true),
      sl('s3', 'verb', 'Глагол-ing', 'verb_work', 'working'),
      sl('s4', 'preposition', 'Где', 'prep_in', 'in'),
      sl('s5', 'determiner', 'Этом', 'det_this', 'this'),
      sl('s6', 'noun', 'Место', 'noun_cafe', 'cafe'),
      sl('s7', 'adverb', 'Когда', 'adv_yesterday', 'yesterday'),
    ],
    cubes: buildLevelVocab(13),
  },
  {
    id: 'past-cont-2',
    number: 14,
    ruPhrase: 'Я ждал моего друга вчера',
    targetTense: 'past',
    tenseId: 'past_continuous',
    tenseNameEn: 'Past Cont.',
    tenseNameRu: 'Прош. · Процесс',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Для «I» в Past Continuous крутим be снизу вверх ↑ (were) и вбок → до was 🔵. После wait в английском обязательно идёт предлог for!',
    wordOrderFormula: 'Кто → was → waiting → for → Кого → Когда',
    wordOrderLogic: [
      {
        step: '1. Для единственного числа (I/he/she) — «was» 🔵',
        rule: 'Внутри синего прошедшего на кубике «be» сдвигаем вбок: were ↔ was.',
      },
      {
        step: '2. Глагол «wait» требует предлог «for»',
        rule: 'По-русски «ждать друга» без предлога, но в английском всегда «wait FOR someone».',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_i', 'I'),
      sl('s2', 'aux', 'Глагол be', 'aux_be', 'was', true),
      sl('s3', 'verb', 'Глагол-ing', 'verb_wait', 'waiting'),
      sl('s4', 'preposition', 'Предлог', 'prep_for', 'for'),
      sl('s5', 'determiner', 'Моего', 'det_my', 'my'),
      sl('s6', 'noun', 'Кого', 'noun_friend', 'friend'),
      sl('s7', 'adverb', 'Когда', 'adv_yesterday', 'yesterday'),
    ],
    cubes: buildLevelVocab(14),
  },
  {
    id: 'past-cont-3',
    number: 15,
    ruPhrase: 'Что он смотрел вчера?',
    targetTense: 'past',
    tenseId: 'past_continuous',
    tenseNameEn: 'Past Cont.',
    tenseNameRu: 'Прош. · Процесс',
    sentenceType: 'question',
    punctuation: '?',
    explanation:
      'Вопрос о процессе в прошлом: синий was 🔵 встаёт сразу после What перед подлежащим he (What was he watching yesterday?).',
    wordOrderFormula: 'Вопрос → was/were → Кто → Глагол-ing → Когда?',
    wordOrderLogic: [
      {
        step: '1. Инверсия с «was» перед «he» (What was he...)',
        rule: 'Как и в Present Continuous, глагол «be» сам формирует вопрос, прыгая перед подлежащим.',
      },
      {
        step: '2. «watching» передаёт именно процесс просмотра',
        rule: 'Мы спрашиваем, что было на экране в тот момент вчера.',
      },
    ],
    slots: [
      sl('s1', 'wh', 'Вопрос', 'wh_what', 'What'),
      sl('s2', 'aux', 'Глагол be', 'aux_be', 'was', true),
      sl('s3', 'subject', 'Кто?', 'subj_he', 'he'),
      sl('s4', 'verb', 'Глагол-ing', 'verb_watch', 'watching'),
      sl('s5', 'adverb', 'Когда', 'adv_yesterday', 'yesterday'),
    ],
    cubes: buildLevelVocab(15),
  },

  // ==============================================================
  // 6. FUTURE CONTINUOUS (3 sentences)
  // ==============================================================
  {
    id: 'future-cont-1',
    number: 16,
    ruPhrase: 'Мы будем работать здесь завтра',
    targetTense: 'future',
    tenseId: 'future_continuous',
    tenseNameEn: 'Future Cont.',
    tenseNameRu: 'Буд. · Процесс',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Процесс в будущем: у кубика «be» открываем верхнюю красную грань «will be» 🔴 (сверху вниз ↓) + working. Место (here) перед временем (tomorrow).',
    wordOrderFormula: 'Кто → will be → Глагол-ing → Где → Когда',
    wordOrderLogic: [
      {
        step: '1. Связка будущего процесса: will be 🔴 + working',
        rule: '«will be» одинаково для всех лиц — не нужно менять на is/are!',
      },
      {
        step: '2. Строгий порядок: ГДЕ (here) → КОГДА (tomorrow)',
        rule: 'В английском «here tomorrow» естественно, а «tomorrow here» — ошибка порядка слов.',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_we', 'We'),
      sl('s2', 'aux', 'Глагол be', 'aux_be', 'will be', true),
      sl('s3', 'verb', 'Глагол-ing', 'verb_work', 'working'),
      sl('s4', 'adverb', 'Где', 'adv_here', 'here'),
      sl('s5', 'adverb', 'Когда', 'adv_tomorrow', 'tomorrow'),
    ],
    cubes: buildLevelVocab(16),
  },
  {
    id: 'future-cont-2',
    number: 17,
    ruPhrase: 'Она будет читать эту книгу позже',
    targetTense: 'future',
    tenseId: 'future_continuous',
    tenseNameEn: 'Future Cont.',
    tenseNameRu: 'Буд. · Процесс',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Для любого лица (I, She, They) Future Continuous строится одинаково: will be 🔴 + глагол-ing (reading).',
    wordOrderFormula: 'Кто → will be → Глагол-ing → Объект → Когда',
    wordOrderLogic: [
      {
        step: '1. «She will be» — никаких изменений для 3-го лица',
        rule: 'В будущем времени форма «will be» универсальна для всех подлежащих.',
      },
      {
        step: '2. Объект (this book) перед временем (later)',
        rule: 'Сначала «что читает» (this book), и в конце «когда» (later).',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_she', 'She'),
      sl('s2', 'aux', 'Глагол be', 'aux_be', 'will be', true),
      sl('s3', 'verb', 'Глагол-ing', 'verb_read', 'reading'),
      sl('s4', 'determiner', 'Эту', 'det_this', 'this'),
      sl('s5', 'noun', 'Предмет', 'noun_book', 'book'),
      sl('s6', 'adverb', 'Когда', 'adv_later', 'later'),
    ],
    cubes: buildLevelVocab(17),
  },
  {
    id: 'future-cont-3',
    number: 18,
    ruPhrase: 'Ты будешь работать здесь завтра?',
    targetTense: 'future',
    tenseId: 'future_continuous',
    tenseNameEn: 'Future Cont.',
    tenseNameRu: 'Буд. · Вопрос',
    sentenceType: 'question',
    punctuation: '?',
    explanation:
      'В вопросе Future Continuous связка «will be» разрывается подлежащим: «Will» 🔴 прыгает на 1-е место перед «you», а «be» (база на кубике be) остаётся ПОСЛЕ «you»!',
    wordOrderFormula: 'Will → Кто → be → Глагол-ing → Где → Когда?',
    wordOrderLogic: [
      {
        step: '1. Главный секрет сложных вопросов: прыгает ТОЛЬКО «Will»',
        rule: 'Сравни: «You will be working» (утверждение) ↔ «Will you be working?» (вопрос). Подлежащее «you» вклинивается прямо между «Will» и «be»!',
      },
      {
        step: '2. На кубике «be» выбираем базовую грань «be»',
        rule: '«Will» уже забрал красный свет будущего, поэтому после «you» ставим чистую форму «be» (прокрути «are» вбок ← → до «be»).',
      },
    ],
    slots: [
      sl('s1', 'aux', 'Will', 'aux_do', 'will', true),
      sl('s2', 'subject', 'Кто?', 'subj_you', 'you'),
      sl('s3', 'aux', 'be', 'aux_be', 'be'),
      sl('s4', 'verb', 'Глагол-ing', 'verb_work', 'working'),
      sl('s5', 'adverb', 'Где', 'adv_here', 'here'),
      sl('s6', 'adverb', 'Когда', 'adv_tomorrow', 'tomorrow'),
    ],
    cubes: buildLevelVocab(18),
  },

  // ==============================================================
  // 7. PRESENT PERFECT (3 sentences: Experience, Already 3rd, Question)
  // ==============================================================
  {
    id: 'present-perf-1',
    number: 19,
    ruPhrase: 'Мы видели этот фильм',
    targetTense: 'present',
    tenseId: 'present_perfect',
    tenseNameEn: 'Present Perfect',
    tenseNameRu: 'Наст. · Опыт',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Опыт к настоящему моменту: жёлтый have 🟡 + 3-я форма глагола V3 (у «see» открой прошлое снизу вверх ↑ → сдвинь вбок до seen).',
    wordOrderFormula: 'Кто → have/has → Глагол (V3) → Объект',
    wordOrderLogic: [
      {
        step: '1. Логика: «Мы ИМЕЕМ увиденным этот фильм» (We have seen)',
        rule: 'Когда важен сам жизненный опыт СЕЙЧАС (без точной даты), используется жёлтый «have» + V3.',
      },
      {
        step: '2. Именно 3-я форма V3 (seen, не saw)',
        rule: 'У неправильных глаголов после have/has всегда стоит 3-я форма причастия.',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_we', 'We'),
      sl('s2', 'aux', 'Глагол have', 'aux_have', 'have', true),
      sl('s3', 'verb', 'Глагол V3', 'verb_see', 'seen'),
      sl('s4', 'determiner', 'Этот', 'det_this', 'this'),
      sl('s5', 'noun', 'Предмет', 'noun_movie', 'movie'),
    ],
    cubes: buildLevelVocab(19),
  },
  {
    id: 'present-perf-2',
    number: 20,
    ruPhrase: 'Она уже закончила этот проект',
    targetTense: 'present',
    tenseId: 'present_perfect',
    tenseNameEn: 'Present Perfect',
    tenseNameRu: 'Наст. · Результат',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Для She крутим have вбок → has 🟡. Слово «already» (уже) всегда вклинивается МЕЖДУ has и главным глаголом (finished)!',
    wordOrderFormula: 'Кто → has → already → Глагол (V3) → Объект',
    wordOrderLogic: [
      {
        step: '1. «already» стоит МЕЖДУ помощником и глаголом',
        rule: 'В Perfect слова «already», «just», «never», «ever» вставляются прямо внутрь связки: She has ALREADY finished.',
      },
      {
        step: '2. Для She форма помощника — has 🟡',
        rule: 'has + finished подчёркивает готовый результат прямо сейчас.',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_she', 'She'),
      sl('s2', 'aux', 'Глагол have', 'aux_have', 'has', true),
      sl('s3', 'adverb', 'Уже', 'adv_already', 'already'),
      sl('s4', 'verb', 'Глагол V3', 'verb_finish', 'finished'),
      sl('s5', 'determiner', 'Этот', 'det_this', 'this'),
      sl('s6', 'noun', 'Предмет', 'noun_project', 'project'),
    ],
    cubes: buildLevelVocab(20),
  },
  {
    id: 'present-perf-3',
    number: 21,
    ruPhrase: 'Ты когда-нибудь посещал этот музей?',
    targetTense: 'present',
    tenseId: 'present_perfect',
    tenseNameEn: 'Present Perfect',
    tenseNameRu: 'Наст. · Вопрос',
    sentenceType: 'question',
    punctuation: '?',
    explanation:
      'В вопросе об опыте «Have» 🟡 сам выпрыгивает на самое 1-е место перед «you», а «ever» (когда-либо) стоит прямо перед V3 (visited)!',
    wordOrderFormula: 'Have/Has → Кто → ever → Глагол (V3) → Объект?',
    wordOrderLogic: [
      {
        step: '1. Общий вопрос (Да/Нет) начинается прямо с «Have»',
        rule: 'Когда нет слова «Как/Где/Почему», вспомогательный «Have» сам открывает предложение.',
      },
      {
        step: '2. «ever» стоит перед основным глаголом (you ever visited)',
        rule: 'Классическая формула вопроса о жизненном опыте: Have you ever + V3?',
      },
    ],
    slots: [
      sl('s1', 'aux', 'Глагол have', 'aux_have', 'have', true),
      sl('s2', 'subject', 'Кто?', 'subj_you', 'you'),
      sl('s3', 'adverb', 'Когда-либо', 'adv_ever', 'ever'),
      sl('s4', 'verb', 'Глагол V3', 'verb_visit', 'visited'),
      sl('s5', 'determiner', 'Этот', 'det_this', 'this'),
      sl('s6', 'noun', 'Предмет', 'noun_museum', 'museum'),
    ],
    cubes: buildLevelVocab(21),
  },

  // ==============================================================
  // 8. PAST PERFECT (3 sentences: Earlier past had + V3)
  // ==============================================================
  {
    id: 'past-perf-1',
    number: 22,
    ruPhrase: 'Они уже ушли раньше',
    targetTense: 'past',
    tenseId: 'past_perfect',
    tenseNameEn: 'Past Perfect',
    tenseNameRu: 'Предпрошедшее',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      '«Прошлое до прошлого»: у кубика have открываем нижнюю синюю грань had 🔵 (снизу вверх ↑) + already + left (V3).',
    wordOrderFormula: 'Кто → had → already → Глагол (V3) → Когда',
    wordOrderLogic: [
      {
        step: '1. Синий «had» 🔵 показывает предпрошедшее время',
        rule: '«had» одинаков для всех лиц (I, you, he, they) и сигналит, что действие успело завершиться РАНЬШЕ другого момента в прошлом.',
      },
      {
        step: '2. «already» между had и left, а «before» — в конце',
        rule: 'Внутренний маркер «already» сидит внутри глагольной связки, а временная точка «before» закрывает фразу.',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_they', 'They'),
      sl('s2', 'aux', 'Глагол have', 'aux_have', 'had', true),
      sl('s3', 'adverb', 'Уже', 'adv_already', 'already'),
      sl('s4', 'verb', 'Глагол V3', 'verb_leave', 'left'),
      sl('s5', 'adverb', 'Раньше', 'adv_before', 'before'),
    ],
    cubes: buildLevelVocab(22),
  },
  {
    id: 'past-perf-2',
    number: 23,
    ruPhrase: 'Я видел этот фильм раньше',
    targetTense: 'past',
    tenseId: 'past_perfect',
    tenseNameEn: 'Past Perfect',
    tenseNameRu: 'Предпрошедшее',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'had 🔵 + seen (V3 от see: вниз ↑ в прошлое, затем вбок → до seen) + this movie + before.',
    wordOrderFormula: 'Кто → had → Глагол (V3) → Объект → Раньше',
    wordOrderLogic: [
      {
        step: '1. Сравни: We have seen (к сейчас) vs I had seen (к моменту в прошлом)',
        rule: 'Смена жёлтого «have» на синий «had» переносит всю точку отсчёта в прошлое!',
      },
      {
        step: '2. Третья форма V3 (seen) сохраняется',
        rule: 'Любой Perfect всегда требует V3 после have/has/had.',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_i', 'I'),
      sl('s2', 'aux', 'Глагол have', 'aux_have', 'had', true),
      sl('s3', 'verb', 'Глагол V3', 'verb_see', 'seen'),
      sl('s4', 'determiner', 'Этот', 'det_this', 'this'),
      sl('s5', 'noun', 'Предмет', 'noun_movie', 'movie'),
      sl('s6', 'adverb', 'Раньше', 'adv_before', 'before'),
    ],
    cubes: buildLevelVocab(23),
  },
  {
    id: 'past-perf-3',
    number: 24,
    ruPhrase: 'Она уже закончила эту книгу раньше?',
    targetTense: 'past',
    tenseId: 'past_perfect',
    tenseNameEn: 'Past Perfect',
    tenseNameRu: 'Предпрош. · Вопрос',
    sentenceType: 'question',
    punctuation: '?',
    explanation:
      'В вопросе Past Perfect синий «Had» 🔵 просто перепрыгивает на 1-е место перед «she» (She had → Had she), а already и finished остаются на местах!',
    wordOrderFormula: 'Had → Кто → already → finished → Объект → Раньше?',
    wordOrderLogic: [
      {
        step: '1. Прямая инверсия: «She had» → «Had she»',
        rule: 'Никакого «did» не нужно — помощник «Had» сам открывает вопрос и держит синий цвет предпрошедшего времени.',
      },
      {
        step: '2. «already» стоит перед V3 (finished)',
        rule: 'В вопросе «already» сохраняет свою позицию сразу перед смысловым глаголом.',
      },
    ],
    slots: [
      sl('s1', 'aux', 'Had', 'aux_have', 'had', true),
      sl('s2', 'subject', 'Кто?', 'subj_she', 'she'),
      sl('s3', 'adverb', 'Уже', 'adv_already', 'already'),
      sl('s4', 'verb', 'Глагол V3', 'verb_finish', 'finished'),
      sl('s5', 'determiner', 'Эту', 'det_this', 'this'),
      sl('s6', 'noun', 'Предмет', 'noun_book', 'book'),
      sl('s7', 'adverb', 'Раньше', 'adv_before', 'before'),
    ],
    cubes: buildLevelVocab(24),
  },

  // ==============================================================
  // 9. FUTURE PERFECT (3 sentences: will have + V3 by deadline)
  // ==============================================================
  {
    id: 'future-perf-1',
    number: 25,
    ruPhrase: 'Мы закончим этот проект к завтрашнему дню',
    targetTense: 'future',
    tenseId: 'future_perfect',
    tenseNameEn: 'Future Perfect',
    tenseNameRu: 'Буд. · К сроку',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Результат к будущему дедлайну: у «have» открываем верхнюю красную грань «will have» 🔴 (сверху вниз ↓) + finished (V3) + by tomorrow.',
    wordOrderFormula: 'Кто → will have → Глагол (V3) → Объект → by Срок',
    wordOrderLogic: [
      {
        step: '1. «will have» 🔴 = результат, который уже будет готов в будущем',
        rule: 'В кубике «have» потяни сверху вниз ↓ — откроется красная грань «will have».',
      },
      {
        step: '2. Предлог дедлайна — «by» (к завтрашнему дню = by tomorrow)',
        rule: '«by» — главный маркер Future Perfect: показывает крайний срок, к которому всё будет готово.',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_we', 'We'),
      sl('s2', 'aux', 'Глагол have', 'aux_have', 'will have', true),
      sl('s3', 'verb', 'Глагол V3', 'verb_finish', 'finished'),
      sl('s4', 'determiner', 'Этот', 'det_this', 'this'),
      sl('s5', 'noun', 'Предмет', 'noun_project', 'project'),
      sl('s6', 'preposition', 'К сроку', 'prep_by', 'by'),
      sl('s7', 'adverb', 'Когда', 'adv_tomorrow', 'tomorrow'),
    ],
    cubes: buildLevelVocab(25),
  },
  {
    id: 'future-perf-2',
    number: 26,
    ruPhrase: 'Я прочитаю эту книгу к завтрашнему дню',
    targetTense: 'future',
    tenseId: 'future_perfect',
    tenseNameEn: 'Future Perfect',
    tenseNameRu: 'Буд. · К сроку',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Красный will have 🔴 + read (V3 — пишется так же, читается как «ред», открываем в прошедшем ↓) + this book + by tomorrow.',
    wordOrderFormula: 'Кто → will have → read (V3) → Объект → by Срок',
    wordOrderLogic: [
      {
        step: '1. «I will have read» — книга уже будет дочитана к сроку',
        rule: 'У глагола «read» 3-я форма пишется «read», но находится в прошлом слое (произносится [red]).',
      },
      {
        step: '2. Связка дедлайна «by tomorrow» всегда в конце',
        rule: 'Сначала действие и объект, в конце — крайний срок.',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_i', 'I'),
      sl('s2', 'aux', 'Глагол have', 'aux_have', 'will have', true),
      sl('s3', 'verb', 'Глагол V3', 'verb_read', 'read'),
      sl('s4', 'determiner', 'Эту', 'det_this', 'this'),
      sl('s5', 'noun', 'Предмет', 'noun_book', 'book'),
      sl('s6', 'preposition', 'К сроку', 'prep_by', 'by'),
      sl('s7', 'adverb', 'Когда', 'adv_tomorrow', 'tomorrow'),
    ],
    cubes: buildLevelVocab(26),
  },
  {
    id: 'future-perf-3',
    number: 27,
    ruPhrase: 'Она закончит работу к завтрашнему дню?',
    targetTense: 'future',
    tenseId: 'future_perfect',
    tenseNameEn: 'Future Perfect',
    tenseNameRu: 'Буд. · Вопрос',
    sentenceType: 'question',
    punctuation: '?',
    explanation:
      'В вопросе Future Perfect вперёд прыгает ТОЛЬКО «Will» 🔴, а «have» остаётся ПОСЛЕ «she» (Will she have finished work by tomorrow?).',
    wordOrderFormula: 'Will → Кто → have → Глагол (V3) → Объект → by Срок?',
    wordOrderLogic: [
      {
        step: '1. Разрыв связки: «She will have» → «Will she have»',
        rule: 'Перед подлежащим всегда выносится только первое вспомогательное слово («Will»), а «have» остаётся после «she» (и не меняется на «has»!).',
      },
      {
        step: '2. «finished» (V3) + дедлайн «by tomorrow»',
        rule: '3-я форма глагола и крайний срок в конце остаются точно как в повествовательной фразе.',
      },
    ],
    slots: [
      sl('s1', 'aux', 'Will', 'aux_do', 'will', true),
      sl('s2', 'subject', 'Кто?', 'subj_she', 'she'),
      sl('s3', 'aux', 'have', 'aux_have', 'have'),
      sl('s4', 'verb', 'Глагол V3', 'verb_finish', 'finished'),
      sl('s5', 'noun', 'Предмет', 'noun_work', 'work'),
      sl('s6', 'preposition', 'К сроку', 'prep_by', 'by'),
      sl('s7', 'adverb', 'Когда', 'adv_tomorrow', 'tomorrow'),
    ],
    cubes: buildLevelVocab(27),
  },

  // ==============================================================
  // 10. PRESENT PERFECT CONTINUOUS (3 sentences: for / since)
  // ==============================================================
  {
    id: 'present-perf-cont-1',
    number: 28,
    ruPhrase: 'Я живу здесь два года',
    targetTense: 'present',
    tenseId: 'present_perfect_continuous',
    tenseNameEn: 'Pres. Perf. Cont.',
    tenseNameRu: 'Наст. · Длит.',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Началось в прошлом и длится до сих пор: в кубике have крутим вбок ← → до жёлтого «have been» 🟡 + living + here + for two years.',
    wordOrderFormula: 'Кто → have been → Глагол-ing → Где → for Сколько',
    wordOrderLogic: [
      {
        step: '1. Почему не Present Simple? Потому что указана длительность («два года»)',
        rule: 'В русском «Я живу здесь два года» — настоящее, а в английском для процесса «началось и всё ещё идёт» используется have been + V-ing.',
      },
      {
        step: '2. Предлог периода — «for» (в течение двух лет = for two years)',
        rule: 'Перед отрезком времени (two years, two hours) всегда ставится «for».',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_i', 'I'),
      sl('s2', 'aux', 'have been', 'aux_have', 'have been', true),
      sl('s3', 'verb', 'Глагол-ing', 'verb_live', 'living'),
      sl('s4', 'adverb', 'Где', 'adv_here', 'here'),
      sl('s5', 'preposition', 'Сколько', 'prep_for', 'for'),
      sl('s6', 'determiner', 'Число', 'det_num', 'two'),
      sl('s7', 'noun', 'Период', 'noun_years', 'years'),
    ],
    cubes: buildLevelVocab(28),
  },
  {
    id: 'present-perf-cont-2',
    number: 29,
    ruPhrase: 'Она работает здесь с утра',
    targetTense: 'present',
    tenseId: 'present_perfect_continuous',
    tenseNameEn: 'Pres. Perf. Cont.',
    tenseNameRu: 'Наст. · Длит.',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Для She крутим have вбок → has been 🟡 + working. Для точки старта («с утра») вместо for используем предлог since!',
    wordOrderFormula: 'Кто → has been → Глагол-ing → Где → since Старт',
    wordOrderLogic: [
      {
        step: '1. Для She: «has been» 🟡 + «working»',
        rule: 'Связка показывает: начала работать утром и продолжает прямо сейчас.',
      },
      {
        step: '2. «since» vs «for»: точка старта против отрезка',
        rule: '«for two hours» (сколько времени), но «since morning» (с какого момента).',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_she', 'She'),
      sl('s2', 'aux', 'has been', 'aux_have', 'has been', true),
      sl('s3', 'verb', 'Глагол-ing', 'verb_work', 'working'),
      sl('s4', 'adverb', 'Где', 'adv_here', 'here'),
      sl('s5', 'preposition', 'С момента', 'prep_since', 'since'),
      sl('s6', 'noun', 'Старт', 'noun_morning', 'morning'),
    ],
    cubes: buildLevelVocab(29),
  },
  {
    id: 'present-perf-cont-3',
    number: 30,
    ruPhrase: 'Вы давно здесь ждёте?',
    targetTense: 'present',
    tenseId: 'present_perfect_continuous',
    tenseNameEn: 'Pres. Perf. Cont.',
    tenseNameRu: 'Наст. · Вопрос',
    sentenceType: 'question',
    punctuation: '?',
    explanation:
      'В вопросе связка «have been» делится подлежащим: жёлтый «Have» 🟡 встаёт первым перед «you», а «been» (на кубике be) — после «you»!',
    wordOrderFormula: 'Have → Кто → been → Глагол-ing → Где → Долго?',
    wordOrderLogic: [
      {
        step: '1. Связка «have been» разрывается: Have you been waiting?',
        rule: 'Сравни: «You have been waiting» ↔ «Have you been waiting?». Вперёд перепрыгивает только «Have», а «been» остаётся после «you».',
      },
      {
        step: '2. «here» (где) перед «long» (как долго)',
        rule: 'Как всегда в английском: место «here» идёт перед длительностью «long».',
      },
    ],
    slots: [
      sl('s1', 'aux', 'Have', 'aux_have', 'have', true),
      sl('s2', 'subject', 'Кто?', 'subj_you', 'you'),
      sl('s3', 'aux', 'been', 'aux_be', 'been'),
      sl('s4', 'verb', 'Глагол-ing', 'verb_wait', 'waiting'),
      sl('s5', 'adverb', 'Где', 'adv_here', 'here'),
      sl('s6', 'adverb', 'Долго', 'adv_long', 'long'),
    ],
    cubes: buildLevelVocab(30),
  },

  // ==============================================================
  // 11. PAST PERFECT CONTINUOUS (3 sentences: had been + V-ing)
  // ==============================================================
  {
    id: 'past-perf-cont-1',
    number: 31,
    ruPhrase: 'Я ждал здесь два часа (до того момента)',
    targetTense: 'past',
    tenseId: 'past_perfect_continuous',
    tenseNameEn: 'Past Perf. Cont.',
    tenseNameRu: 'Прош. · Длит.',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Длительность до события в прошлом: у «have» открываем прошлое (снизу вверх ↑) и крутим вбок → до синего «had been» 🔵 + waiting.',
    wordOrderFormula: 'Кто → had been → Глагол-ing → Где → for Сколько',
    wordOrderLogic: [
      {
        step: '1. Синий «had been» 🔵 = длилось до какого-то момента в прошлом',
        rule: 'Заметь единство системы: заменили жёлтый «have been» на синий «had been» — и весь процесс ушёл в предпрошедшее!',
      },
      {
        step: '2. Порядок хвоста неизменен: here → for two hours',
        rule: 'Сначала Где (here), затем Сколько (for two hours).',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_i', 'I'),
      sl('s2', 'aux', 'had been', 'aux_have', 'had been', true),
      sl('s3', 'verb', 'Глагол-ing', 'verb_wait', 'waiting'),
      sl('s4', 'adverb', 'Где', 'adv_here', 'here'),
      sl('s5', 'preposition', 'Сколько', 'prep_for', 'for'),
      sl('s6', 'determiner', 'Число', 'det_num', 'two'),
      sl('s7', 'noun', 'Период', 'noun_hours', 'hours'),
    ],
    cubes: buildLevelVocab(31),
  },
  {
    id: 'past-perf-cont-2',
    number: 32,
    ruPhrase: 'Она работала здесь два года (до этого)',
    targetTense: 'past',
    tenseId: 'past_perfect_continuous',
    tenseNameEn: 'Past Perf. Cont.',
    tenseNameRu: 'Прош. · Длит.',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Синий had been 🔵 (одинаковый для всех лиц, включая She!) + working + here + for two years.',
    wordOrderFormula: 'Кто → had been → working → Где → for Сколько',
    wordOrderLogic: [
      {
        step: '1. «She had been» — в прошлом не нужно менять на has',
        rule: '«had been» универсально для I, she, we, they.',
      },
      {
        step: '2. Связка «for two years» подчёркивает накопленный стаж до прошлого события',
        rule: 'Идеально, чтобы объяснить, почему она хорошо знала это место.',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_she', 'She'),
      sl('s2', 'aux', 'had been', 'aux_have', 'had been', true),
      sl('s3', 'verb', 'Глагол-ing', 'verb_work', 'working'),
      sl('s4', 'adverb', 'Где', 'adv_here', 'here'),
      sl('s5', 'preposition', 'Сколько', 'prep_for', 'for'),
      sl('s6', 'determiner', 'Число', 'det_num', 'two'),
      sl('s7', 'noun', 'Период', 'noun_years', 'years'),
    ],
    cubes: buildLevelVocab(32),
  },
  {
    id: 'past-perf-cont-3',
    number: 33,
    ruPhrase: 'Они долго ждали здесь (до этого)?',
    targetTense: 'past',
    tenseId: 'past_perfect_continuous',
    tenseNameEn: 'Past Perf. Cont.',
    tenseNameRu: 'Прош. · Вопрос',
    sentenceType: 'question',
    punctuation: '?',
    explanation:
      'В вопросе Past Perfect Continuous синий «Had» 🔵 прыгает перед «they», а «been» (на кубике be) остаётся после «they»!',
    wordOrderFormula: 'Had → Кто → been → Глагол-ing → Где → Долго?',
    wordOrderLogic: [
      {
        step: '1. Сравни: «Have you been...» 🟡 vs «Had they been...» 🔵',
        rule: 'Абсолютно тот же каркас вопроса — меняется только цвет первого кубика «have → had»!',
      },
      {
        step: '2. «been» на кубике «be» после подлежащего',
        rule: 'На кубике «be» сдвинь вбок ← → до грани «been», а у «wait» — до «waiting».',
      },
    ],
    slots: [
      sl('s1', 'aux', 'Had', 'aux_have', 'had', true),
      sl('s2', 'subject', 'Кто?', 'subj_they', 'they'),
      sl('s3', 'aux', 'been', 'aux_be', 'been'),
      sl('s4', 'verb', 'Глагол-ing', 'verb_wait', 'waiting'),
      sl('s5', 'adverb', 'Где', 'adv_here', 'here'),
      sl('s6', 'adverb', 'Долго', 'adv_long', 'long'),
    ],
    cubes: buildLevelVocab(33),
  },

  // ==============================================================
  // 12. FUTURE PERFECT CONTINUOUS (3 sentences: will have been + V-ing)
  // ==============================================================
  {
    id: 'future-perf-cont-1',
    number: 34,
    ruPhrase: 'Я буду жить здесь уже два года (к сроку)',
    targetTense: 'future',
    tenseId: 'future_perfect_continuous',
    tenseNameEn: 'Fut. Perf. Cont.',
    tenseNameRu: 'Буд. · Длит.',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Длительность к будущей дате: у «have» открываем верхнюю красную грань (сверху вниз ↓) и крутим вбок → до «will have been» 🔴 + living!',
    wordOrderFormula: 'Кто → will have been → Глагол-ing → Где → for Сколько',
    wordOrderLogic: [
      {
        step: '1. Красный «will have been» 🔴 = стаж к будущему моменту',
        rule: 'Посмотри на всю вертикаль кубика «have»: снизу had been 🔵 → центр have been 🟡 → сверху will have been 🔴! Один каркас для всех 3 времён!',
      },
      {
        step: '2. Глагол всегда в форме -ing (living)',
        rule: 'Подчёркивает, что процесс тянется непрерывно вплоть до будущей даты.',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_i', 'I'),
      sl('s2', 'aux', 'will have been', 'aux_have', 'will have been', true),
      sl('s3', 'verb', 'Глагол-ing', 'verb_live', 'living'),
      sl('s4', 'adverb', 'Где', 'adv_here', 'here'),
      sl('s5', 'preposition', 'Сколько', 'prep_for', 'for'),
      sl('s6', 'determiner', 'Число', 'det_num', 'two'),
      sl('s7', 'noun', 'Период', 'noun_years', 'years'),
    ],
    cubes: buildLevelVocab(34),
  },
  {
    id: 'future-perf-cont-2',
    number: 35,
    ruPhrase: 'Она будет работать здесь уже пять лет (к сроку)',
    targetTense: 'future',
    tenseId: 'future_perfect_continuous',
    tenseNameEn: 'Fut. Perf. Cont.',
    tenseNameRu: 'Буд. · Длит.',
    sentenceType: 'statement',
    punctuation: '.',
    explanation:
      'Красный will have been 🔴 (универсально даже для She!) + working + here + for five years.',
    wordOrderFormula: 'Кто → will have been → working → Где → for Сколько',
    wordOrderLogic: [
      {
        step: '1. «She will have been» — без изменений для 3-го лица',
        rule: '«will» всегда берёт на себя будущее время, поэтому «have» не меняется на «has».',
      },
      {
        step: '2. Стаж в конце: here → for five years',
        rule: 'Сначала Где (here), затем Как долго (for five years).',
      },
    ],
    slots: [
      sl('s1', 'subject', 'Кто?', 'subj_she', 'She'),
      sl('s2', 'aux', 'will have been', 'aux_have', 'will have been', true),
      sl('s3', 'verb', 'Глагол-ing', 'verb_work', 'working'),
      sl('s4', 'adverb', 'Где', 'adv_here', 'here'),
      sl('s5', 'preposition', 'Сколько', 'prep_for', 'for'),
      sl('s6', 'determiner', 'Число', 'det_num', 'five'),
      sl('s7', 'noun', 'Период', 'noun_years', 'years'),
    ],
    cubes: buildLevelVocab(35),
  },
  {
    id: 'future-perf-cont-3',
    number: 36,
    ruPhrase: 'Ты будешь работать здесь долго (к тому моменту)?',
    targetTense: 'future',
    tenseId: 'future_perfect_continuous',
    tenseNameEn: 'Fut. Perf. Cont.',
    tenseNameRu: 'Буд. · Вопрос',
    sentenceType: 'question',
    punctuation: '?',
    explanation:
      'Даже в самой длинной форме правило одно: вперёд перед «you» прыгает ТОЛЬКО красный «Will» 🔴, а «have been» (на кубике have) остаётся после «you»!',
    wordOrderFormula: 'Will → Кто → have been → working → Где → Долго?',
    wordOrderLogic: [
      {
        step: '1. «You will have been» → «Will you have been»',
        rule: 'Универсальный закон английских вопросов: перед подлежащим ВСЕГДА выносится ровно ОДНО первое вспомогательное слово («Will»).',
      },
      {
        step: '2. «have been» остаётся на кубике «have» после «you»',
        rule: 'Сдвинь кубик «have» вбок ← → до «have been», а «work» — до «working».',
      },
    ],
    slots: [
      sl('s1', 'aux', 'Will', 'aux_do', 'will', true),
      sl('s2', 'subject', 'Кто?', 'subj_you', 'you'),
      sl('s3', 'aux', 'have been', 'aux_have', 'have been'),
      sl('s4', 'verb', 'Глагол-ing', 'verb_work', 'working'),
      sl('s5', 'adverb', 'Где', 'adv_here', 'here'),
      sl('s6', 'adverb', 'Долго', 'adv_long', 'long'),
    ],
    cubes: buildLevelVocab(36),
  },
];
