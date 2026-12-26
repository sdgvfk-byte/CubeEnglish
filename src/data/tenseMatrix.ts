import { Tense } from '../types';

export type Aspect = 'simple' | 'continuous' | 'perfect' | 'perfect_continuous';

export type TenseId = `${Tense}_${Aspect}`;

export interface TenseDetail {
  id: TenseId;
  tense: Tense;
  aspect: Aspect;
  nameEn: string;
  shortEn: string;
  nameRu: string;
  essence: string;
  whenUsed: string[];
  markers: string[];
  formulas: {
    positive: string;
    question: string;
    negative: string;
  };
  exampleEn: string;
  exampleRu: string;
  cubeTip: string;
}

export const ASPECT_COLUMNS: { id: Aspect; label: string; shortRu: string }[] = [
  { id: 'simple', label: 'Simple', shortRu: 'Факт' },
  { id: 'continuous', label: 'Continuous', shortRu: 'Процесс' },
  { id: 'perfect', label: 'Perfect', shortRu: 'Результат' },
  { id: 'perfect_continuous', label: 'Perf. Cont.', shortRu: 'Длительность' },
];

/** Vertical order matches the 3D cube: Top = Future (Red), Middle = Present (Yellow), Bottom = Past (Blue) */
export const TENSE_ROWS: { id: Tense; labelRu: string; shortRu: string }[] = [
  { id: 'future', labelRu: 'Будущее', shortRu: 'Буд.' },
  { id: 'present', labelRu: 'Настоящее', shortRu: 'Наст.' },
  { id: 'past', labelRu: 'Прошедшее', shortRu: 'Прош.' },
];

export const TENSE_MATRIX: Record<TenseId, TenseDetail> = {
  // ================= FUTURE (TOP ROW — RED) =================
  future_simple: {
    id: 'future_simple',
    tense: 'future',
    aspect: 'simple',
    nameEn: 'Future Simple',
    shortEn: 'Simple',
    nameRu: 'Будущее простое',
    essence:
      'Факт, обещание, прогноз или спонтанное решение о том, что произойдёт в будущем.',
    whenUsed: [
      'Спонтанное решение в момент речи («Ладно, я позвоню»)',
      'Прогноз, ожидание или обещание («Мы увидим этот город завтра»)',
      'Обычный вопрос о будущем («Когда ты посетишь это место?»)',
    ],
    markers: ['tomorrow', 'soon', 'next week', 'later', 'in 2030'],
    formulas: {
      positive: 'Кто + will + Глагол (V1)',
      question: '(Вопрос) + will + Кто + Глагол (V1)?',
      negative: 'Кто + will not (won’t) + Глагол (V1)',
    },
    exampleEn: 'When will you visit this place?',
    exampleRu: 'Когда ты посетишь это место?',
    cubeTip: 'Прокрути «do» сверху вниз ↓ до красной грани «will», а основной глагол оставь в базе V1.',
  },

  future_continuous: {
    id: 'future_continuous',
    tense: 'future',
    aspect: 'continuous',
    nameEn: 'Future Continuous',
    shortEn: 'Cont.',
    nameRu: 'Будущее длительное',
    essence:
      'Действие будет находиться в самом разгаре в конкретный момент в будущем.',
    whenUsed: [
      'Процесс в точный момент будущего («Завтра в 5 я буду работать здесь»)',
      'Вежливый вопрос о чьих-то планах («Ты будешь идти мимо кафе?»)',
      'Длительное фоновое действие в будущем',
    ],
    markers: ['at 5 pm tomorrow', 'this time next week', 'all day tomorrow'],
    formulas: {
      positive: 'Кто + will be + Глагол-ing',
      question: '(Вопрос) + will + Кто + be + Глагол-ing?',
      negative: 'Кто + will not be + Глагол-ing',
    },
    exampleEn: 'We will be working here tomorrow.',
    exampleRu: 'Мы будем работать здесь завтра.',
    cubeTip: 'У «do» прокрути сверху вниз ↓ в будущее и сдвинь вбок → «will be», а у глагола выбери форму с -ing.',
  },

  future_perfect: {
    id: 'future_perfect',
    tense: 'future',
    aspect: 'perfect',
    nameEn: 'Future Perfect',
    shortEn: 'Perfect',
    nameRu: 'Будущее совершённое',
    essence:
      'Результат, который УЖЕ будет завершён к определённому дедлайну в будущем.',
    whenUsed: [
      'Завершение к конкретному сроку («К пятнице я уже прочитаю эту книгу»)',
      'Взгляд назад из точки в будущем',
      'Подведение итога к будущему моменту',
    ],
    markers: ['by tomorrow', 'by 6 pm', 'by next year', 'before'],
    formulas: {
      positive: 'Кто + will have + V3',
      question: '(Вопрос) + will + Кто + have + V3?',
      negative: 'Кто + will not have + V3',
    },
    exampleEn: 'I will have read this book by tomorrow.',
    exampleRu: 'Я уже прочитаю эту книгу к завтрашнему дню.',
    cubeTip: 'У «have» открой верхнюю красную грань «will have», а основной глагол поставь в 3-ю форму (V3).',
  },

  future_perfect_continuous: {
    id: 'future_perfect_continuous',
    tense: 'future',
    aspect: 'perfect_continuous',
    nameEn: 'Future Perfect Continuous',
    shortEn: 'Perf. C.',
    nameRu: 'Будущее соверш.-длит.',
    essence:
      'Подчёркивает, как долго действие будет длиться вплоть до определённого момента в будущем.',
    whenUsed: [
      'Стаж или длительность к будущей дате («К июлю я буду жить здесь уже 5 лет»)',
      'Акцент на продолжительности процесса до будущего дедлайна',
    ],
    markers: ['by next year ... for 5 years', 'by the time'],
    formulas: {
      positive: 'Кто + will have been + Глагол-ing',
      question: 'Will + Кто + have been + Глагол-ing?',
      negative: 'Кто + will not have been + Глагол-ing',
    },
    exampleEn: 'By May, she will have been working here for two years.',
    exampleRu: 'К маю она будет работать здесь уже два года.',
    cubeTip: 'Редкое время: соединяет «will have» (будущий итог) + «been» + процесс (-ing).',
  },

  // ================= PRESENT (MIDDLE ROW — YELLOW) =================
  present_simple: {
    id: 'present_simple',
    tense: 'present',
    aspect: 'simple',
    nameEn: 'Present Simple',
    shortEn: 'Simple',
    nameRu: 'Настоящее простое',
    essence:
      'Регулярные привычки, постоянные факты, расписания и то, что верно вообще (не только прямо в эту секунду).',
    whenUsed: [
      'Привычки и повторения («Она часто ходит в это кафе»)',
      'Постоянные чувства, вкусы и факты («Почему ему нравится это место?»)',
      'Законы природы и расписания («Поезд уходит в 8»)',
    ],
    markers: ['often', 'always', 'usually', 'every day', 'never'],
    formulas: {
      positive: 'Кто + V1 (для he/she/it: +s / +es)',
      question: '(Вопрос) + do / does + Кто + V1?',
      negative: 'Кто + do not / does not + V1',
    },
    exampleEn: 'She often goes to this cafe.',
    exampleRu: 'Она часто ходит в это кафе.',
    cubeTip: 'Остаёмся в центре (жёлтое настоящее) и крутим влево-вправо ← → для he/she/it: do ↔ does, go ↔ goes.',
  },

  present_continuous: {
    id: 'present_continuous',
    tense: 'present',
    aspect: 'continuous',
    nameEn: 'Present Continuous',
    shortEn: 'Cont.',
    nameRu: 'Настоящее длительное',
    essence:
      'Живой процесс, который происходит прямо сейчас, в эту секунду, или временная ситуация вокруг текущего момента.',
    whenUsed: [
      'Действие прямо сейчас («Она сейчас читает эту книгу»)',
      'Временный период («На этой неделе я живу в другом городе»)',
      'Твёрдый личный план на ближайшее будущее',
    ],
    markers: ['now', 'right now', 'at the moment', 'currently'],
    formulas: {
      positive: 'Кто + am / is / are + Глагол-ing',
      question: '(Вопрос) + am / is / are + Кто + Глагол-ing?',
      negative: 'Кто + am / is / are + not + Глагол-ing',
    },
    exampleEn: 'She is reading this book now.',
    exampleRu: 'Она сейчас читает эту книгу.',
    cubeTip: 'Берём помощник «be» → крутим вбок до am/is/are 🟡, а у глагола крутим вбок до формы -ing.',
  },

  present_perfect: {
    id: 'present_perfect',
    tense: 'present',
    aspect: 'perfect',
    nameEn: 'Present Perfect',
    shortEn: 'Perfect',
    nameRu: 'Настоящее совершённое',
    essence:
      'Мост между прошлым и настоящим: действие произошло раньше, но важен его результат или опыт СЕЙЧАС.',
    whenUsed: [
      'Жизненный опыт без точной даты («Мы видели этот фильм»)',
      'Свежий результат, влияющий на «сейчас» («Я нашёл это место!»)',
      'Незаконченный период времени (today, this week, ever)',
    ],
    markers: ['already', 'ever', 'never', 'just', 'yet', 'today'],
    formulas: {
      positive: 'Кто + have / has + V3',
      question: '(Вопрос) + have / has + Кто + V3?',
      negative: 'Кто + have not / has not + V3',
    },
    exampleEn: 'We have seen this movie.',
    exampleRu: 'Мы уже видели этот фильм (есть опыт).',
    cubeTip: 'Помощник «have» держит жёлтое настоящее (have/has 🟡), а глагол крутим в прошлое ↓ и вбок → до V3 (seen).',
  },

  present_perfect_continuous: {
    id: 'present_perfect_continuous',
    tense: 'present',
    aspect: 'perfect_continuous',
    nameEn: 'Present Perfect Continuous',
    shortEn: 'Perf. C.',
    nameRu: 'Настоящее соверш.-длит.',
    essence:
      'Действие началось в прошлом и всё ещё продолжается прямо сейчас — важна именно длительность.',
    whenUsed: [
      'Как долго вы уже что-то делаете («Я работаю здесь уже 3 года»)',
      'Процесс только что закончился, и видны следы («Ты устал, потому что долго бежал»)',
    ],
    markers: ['for 2 hours', 'since morning', 'all day', 'how long'],
    formulas: {
      positive: 'Кто + have / has + been + Глагол-ing',
      question: 'How long + have / has + Кто + been + Глагол-ing?',
      negative: 'Кто + have / has + not been + Глагол-ing',
    },
    exampleEn: 'I have been living in this city for three years.',
    exampleRu: 'Я живу в этом городе уже три года (и продолжаю).',
    cubeTip: 'Сочетает жёлтый «have/has» + «been» + процесс (-ing).',
  },

  // ================= PAST (BOTTOM ROW — BLUE) =================
  past_simple: {
    id: 'past_simple',
    tense: 'past',
    aspect: 'simple',
    nameEn: 'Past Simple',
    shortEn: 'Simple',
    nameRu: 'Прошедшее простое',
    essence:
      'Завершённый факт в прошлом: мы знаем или подразумеваем, когда это случилось, и ситуация уже закрыта.',
    whenUsed: [
      'Конкретное событие в прошлом («Я услышал об этом месте вчера»)',
      'Вопрос о событии в прошлом («Как вы услышали об этом месте?»)',
      'Цепочка последовательных действий в рассказе',
    ],
    markers: ['yesterday', 'ago', 'last week', 'in 2022', 'when'],
    formulas: {
      positive: 'Кто + V2 (heard / went)',
      question: '(Вопрос) + did + Кто + V1 (hear)?',
      negative: 'Кто + did not (didn’t) + V1 (hear)',
    },
    exampleEn: 'How did you hear about this place?',
    exampleRu: 'Как вы услышали об этом месте?',
    cubeTip: 'В вопросе синий свет берёт «did» (снизу вверх ↑), а глагол остаётся в V1. В утверждении синий свет берёт сам глагол (heard).',
  },

  past_continuous: {
    id: 'past_continuous',
    tense: 'past',
    aspect: 'continuous',
    nameEn: 'Past Continuous',
    shortEn: 'Cont.',
    nameRu: 'Прошедшее длительное',
    essence:
      'Процесс, который длился в конкретный момент прошлого (как «кадр из фильма» в прошлом).',
    whenUsed: [
      'Длительное действие в определённый момент прошлого («Вчера они работали в этом кафе»)',
      'Фоновый процесс, который прервало другое событие («Я читал, когда ты позвонил»)',
      'Два параллельных процесса в прошлом',
    ],
    markers: ['at 7 pm yesterday', 'while', 'when', 'all evening'],
    formulas: {
      positive: 'Кто + was / were + Глагол-ing',
      question: '(Вопрос) + was / were + Кто + Глагол-ing?',
      negative: 'Кто + was / were + not + Глагол-ing',
    },
    exampleEn: 'They were working in this cafe yesterday.',
    exampleRu: 'Они работали в этом кафе вчера (процесс).',
    cubeTip: 'Помощник «be» крутим снизу вверх ↑ до синего was/were 🔵, а глагол — вбок до -ing.',
  },

  past_perfect: {
    id: 'past_perfect',
    tense: 'past',
    aspect: 'perfect',
    nameEn: 'Past Perfect',
    shortEn: 'Perfect',
    nameRu: 'Предпрошедшее',
    essence:
      '«Прошлое до прошлого»: действие, которое успело завершиться РАНЬШЕ другого момента в прошлом.',
    whenUsed: [
      'Показать, что случилось раньше («К тому времени они уже ушли»)',
      'Причина события в прошлом («Я не пошёл в кино, потому что уже видел этот фильм»)',
    ],
    markers: ['before', 'by that time', 'already (в прошлом)', 'after'],
    formulas: {
      positive: 'Кто + had + V3',
      question: 'Had + Кто + V3?',
      negative: 'Кто + had not (hadn’t) + V3',
    },
    exampleEn: 'I had already seen this movie before.',
    exampleRu: 'Я уже видел этот фильм до того момента.',
    cubeTip: 'Помощник «have» крутим снизу вверх ↑ до синего «had» 🔵 + третья форма глагола V3.',
  },

  past_perfect_continuous: {
    id: 'past_perfect_continuous',
    tense: 'past',
    aspect: 'perfect_continuous',
    nameEn: 'Past Perfect Continuous',
    shortEn: 'Perf. C.',
    nameRu: 'Предпрошедшее длит.',
    essence:
      'Показывает, как долго длился процесс до определённого момента в прошлом.',
    whenUsed: [
      'Длительность до события в прошлом («Я ждал час, прежде чем он пришёл»)',
      'Объяснение состояния в прошлом («Она устала, потому что весь день работала»)',
    ],
    markers: ['for ... before', 'since ... when', 'all day before'],
    formulas: {
      positive: 'Кто + had been + Глагол-ing',
      question: 'Had + Кто + been + Глагол-ing?',
      negative: 'Кто + had not been + Глагол-ing',
    },
    exampleEn: 'They had been working for hours before they left.',
    exampleRu: 'Они работали несколько часов, прежде чем ушли.',
    cubeTip: 'Синий «had» + «been» + процесс (-ing) для длительности до события в прошлом.',
  },
};
