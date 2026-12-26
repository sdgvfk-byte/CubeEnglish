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
  /** Side-by-side transformation of the same sentence to show word-order mechanics */
  comparison: {
    statementEn: string;
    statementRu: string;
    questionEn: string;
    questionRu: string;
    negativeEn: string;
    keyDifference: string;
  };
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
    markers: ['tomorrow', 'soon', 'next week', 'later'],
    formulas: {
      positive: 'Кто + will + Глагол (V1)',
      question: '(Вопрос) + will + Кто + Глагол (V1)?',
      negative: "Кто + won't + Глагол (V1)",
    },
    comparison: {
      statementEn: 'You will visit this place.',
      statementRu: 'Ты посетишь это место.',
      questionEn: 'When will you visit this place?',
      questionRu: 'Когда ты посетишь это место?',
      negativeEn: "You won't visit this place.",
      keyDifference:
        'Никаких новых слов не появляется: в повествовании «You will», а в вопросе первые два кубика просто меняются местами → «Will you» (после вопросительного слова).',
    },
    cubeTip:
      'Прокрути «do» сверху вниз ↓ до красной грани «will» (или вбок до won’t), а основной глагол оставь в базе V1.',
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
      'Процесс в точный момент будущего («Завтра мы будем работать здесь»)',
      'Вежливый вопрос о чьих-то планах («Ты будешь работать здесь завтра?»)',
      'Длительное фоновое действие в будущем',
    ],
    markers: ['tomorrow', 'later', 'soon', 'at 5 pm tomorrow'],
    formulas: {
      positive: 'Кто + will be + Глагол-ing',
      question: 'Will + Кто + be + Глагол-ing?',
      negative: "Кто + won't be + Глагол-ing",
    },
    comparison: {
      statementEn: 'You will be working here tomorrow.',
      statementRu: 'Ты будешь работать здесь завтра.',
      questionEn: 'Will you be working here tomorrow?',
      questionRu: 'Ты будешь работать здесь завтра?',
      negativeEn: "You won't be working here tomorrow.",
      keyDifference:
        'Принципиальный момент! В вопросе перед подлежащим выпрыгивает ТОЛЬКО «Will», а «be» остаётся ПОСЛЕ «you»: «You will be» → «Will you be» (связка разрывается подлежащим!).',
    },
    cubeTip:
      'В повествовании ставь «will be» 🔴 одним кубиком «be»; в вопросе «will» 🔴 прыгает на 1-е место, а «be» стоит после подлежащего.',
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
      'Завершение к конкретному сроку («Мы закончим проект к завтрашнему дню»)',
      'Взгляд назад из точки в будущем',
      'Вопрос о готовности к дедлайну («Она закончит работу к завтрашнему дню?»)',
    ],
    markers: ['by tomorrow', 'by 6 pm', 'by next year', 'before'],
    formulas: {
      positive: 'Кто + will have + V3',
      question: 'Will + Кто + have + V3?',
      negative: "Кто + won't have + V3",
    },
    comparison: {
      statementEn: 'She will have finished work by tomorrow.',
      statementRu: 'Она закончит работу к завтрашнему дню.',
      questionEn: 'Will she have finished work by tomorrow?',
      questionRu: 'Она закончит работу к завтрашнему дню?',
      negativeEn: "She won't have finished work by tomorrow.",
      keyDifference:
        'Как и во всех сложных временах: в вопросе перед «she» переносится ТОЛЬКО первое слово «Will», а «have finished» остаётся позади подлежащего!',
    },
    cubeTip:
      'В утверждении на «have» открой верхнюю красную грань «will have» 🔴; в вопросе «will» 🔴 стоит впереди, а «have» — после подлежащего.',
  },

  future_perfect_continuous: {
    id: 'future_perfect_continuous',
    tense: 'future',
    aspect: 'perfect_continuous',
    nameEn: 'Future Perfect Continuous',
    shortEn: 'Perf. C.',
    nameRu: 'Будущее соверш.-длит.',
    essence:
      'Показывает, как долго действие будет длиться вплоть до определённого момента в будущем.',
    whenUsed: [
      'Стаж или длительность к будущей дате («Я буду жить здесь уже два года»)',
      'Вопрос о длительности к будущему моменту («Ты будешь работать здесь долго?»)',
    ],
    markers: ['for two years', 'for five years', 'by next year', 'long'],
    formulas: {
      positive: 'Кто + will have been + Глагол-ing',
      question: 'Will + Кто + have been + Глагол-ing?',
      negative: "Кто + won't have been + Глагол-ing",
    },
    comparison: {
      statementEn: 'You will have been working here long.',
      statementRu: 'Ты будешь работать здесь уже долго.',
      questionEn: 'Will you have been working here long?',
      questionRu: 'Ты будешь работать здесь долго?',
      negativeEn: "You won't have been working here long.",
      keyDifference:
        'Даже в самой длинной 3-словной связке «will have been» правило одно: в вопросе вперёд перед «you» прыгает ТОЛЬКО первое слово «Will», а «have been» остаётся после подлежащего!',
    },
    cubeTip:
      'В утверждении на «have» открой «will have been» 🔴; в вопросе «will» 🔴 впереди, а «have been» на кубике «have» после подлежащего.',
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
      'Регулярные привычки, постоянные факты, расписания и то, что верно вообще.',
    whenUsed: [
      'Привычки и повторения («Она часто ходит в это кафе»)',
      'Постоянные чувства и факты («Почему ему нравится это место?»)',
      'Отрицание регулярного факта («Он не работает в этом городе»)',
    ],
    markers: ['often', 'always', 'usually', 'every day', 'never'],
    formulas: {
      positive: 'Кто + V1 (для he/she/it: +s / +es)',
      question: '(Вопрос) + do / does + Кто + V1?',
      negative: "Кто + don't / doesn't + V1",
    },
    comparison: {
      statementEn: 'He likes this place.',
      statementRu: 'Ему нравится это место.',
      questionEn: 'Why does he like this place?',
      questionRu: 'Почему ему нравится это место?',
      negativeEn: "He doesn't like this place.",
      keyDifference:
        'В повествовании помощника нет, а для he/she/it окончание -s сидит на глаголе («likes»). В вопросе ПОЯВЛЯЕТСЯ помощник «does» перед «he» и забирает -s себе — глагол сбрасывается в базу «like»!',
    },
    cubeTip:
      'Остаёмся в центре (жёлтое настоящее) и крутим влево-вправо ← →: do ↔ does ↔ don’t ↔ doesn’t; go ↔ goes.',
  },

  present_continuous: {
    id: 'present_continuous',
    tense: 'present',
    aspect: 'continuous',
    nameEn: 'Present Continuous',
    shortEn: 'Cont.',
    nameRu: 'Настоящее длительное',
    essence:
      'Живой процесс прямо сейчас, в эту секунду, или временная ситуация вокруг текущего момента.',
    whenUsed: [
      'Действие прямо сейчас («Она сейчас читает эту книгу»)',
      'Вопрос о процессе сейчас («Что ты сейчас смотришь?»)',
      'Временный период («Мы сейчас живём в этом городе»)',
    ],
    markers: ['now', 'right now', 'at the moment', 'currently'],
    formulas: {
      positive: 'Кто + am / is / are + Глагол-ing',
      question: '(Вопрос) + am / is / are + Кто + Глагол-ing?',
      negative: "Кто + am not / isn't / aren't + Глагол-ing",
    },
    comparison: {
      statementEn: 'You are watching this movie now.',
      statementRu: 'Ты сейчас смотришь этот фильм.',
      questionEn: 'What are you watching now?',
      questionRu: 'Что ты сейчас смотришь?',
      negativeEn: "You aren't watching this movie now.",
      keyDifference:
        '«do/does» здесь НЕ нужен! Глагол «be» (am/is/are) сам работает помощником: в утверждении «You are», в вопросе просто перепрыгивает вперёд → «Are you», а «watching» остаётся на месте.',
    },
    cubeTip:
      'Берём помощник «be» → крутим вбок до am/is/are 🟡, а у глагола крутим вбок до формы -ing.',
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
      'Свежий результат («Она уже закончила этот проект»)',
      'Вопрос об опыте («Ты когда-нибудь посещал этот музей?»)',
    ],
    markers: ['already', 'ever', 'never', 'just', 'yet'],
    formulas: {
      positive: 'Кто + have / has + V3',
      question: 'Have / Has + Кто + (ever) + V3?',
      negative: "Кто + haven't / hasn't + V3",
    },
    comparison: {
      statementEn: 'You have visited this museum.',
      statementRu: 'Ты посещал этот музей (есть опыт).',
      questionEn: 'Have you ever visited this museum?',
      questionRu: 'Ты когда-нибудь посещал этот музей?',
      negativeEn: "You haven't visited this museum.",
      keyDifference:
        'Помощник «have/has» сам делает вопрос — просто перепрыгивает перед подлежащим («You have» → «Have you»). 3-я форма глагола V3 («visited») не меняется!',
    },
    cubeTip:
      'Помощник «have» держит жёлтое настоящее (have/has 🟡), а глагол крутим в прошлое снизу вверх ↑ (и вбок → до V3).',
  },

  present_perfect_continuous: {
    id: 'present_perfect_continuous',
    tense: 'present',
    aspect: 'perfect_continuous',
    nameEn: 'Present Perfect Continuous',
    shortEn: 'Perf. C.',
    nameRu: 'Настоящее соверш.-длит.',
    essence:
      'Действие началось в прошлом и всё ещё продолжается прямо сейчас — важна длительность.',
    whenUsed: [
      'Как долго вы уже что-то делаете («Я живу здесь два года»)',
      'С момента старта («Она работает здесь с утра»)',
      'Вопрос о длительности («Вы давно здесь ждёте?»)',
    ],
    markers: ['for two years', 'since morning', 'all day', 'long'],
    formulas: {
      positive: 'Кто + have / has been + Глагол-ing',
      question: 'Have / Has + Кто + been + Глагол-ing?',
      negative: "Кто + haven't / hasn't been + Глагол-ing",
    },
    comparison: {
      statementEn: 'You have been waiting here long.',
      statementRu: 'Вы ждёте здесь уже долго.',
      questionEn: 'Have you been waiting here long?',
      questionRu: 'Вы давно здесь ждёте?',
      negativeEn: "You haven't been waiting here long.",
      keyDifference:
        'Связка «have been» в вопросе делится подлежащим: вперёд перед «you» выпрыгивает ТОЛЬКО «Have», а «been waiting» остаётся после «you»!',
    },
    cubeTip:
      'В утверждении на «have» крути вбок до «have been / has been» 🟡; в вопросе «have» 🟡 впереди, а «been» на кубике «be» после подлежащего.',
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
      'Завершённый факт в прошлом: ситуация уже случилась и закрыта (вчера, тогда, в прошлом году).',
    whenUsed: [
      'Вопрос о событии в прошлом («Как вы услышали об этом месте?»)',
      'Факт в прошлом («Я услышал об этом месте вчера»)',
      'Отрицание в прошлом («Они не знали об этом городе»)',
    ],
    markers: ['yesterday', 'ago', 'last week', 'when'],
    formulas: {
      positive: 'Кто + V2 (heard / went)',
      question: '(Вопрос) + did + Кто + V1 (hear)?',
      negative: "Кто + didn't + V1 (hear)",
    },
    comparison: {
      statementEn: 'You heard about this place.',
      statementRu: 'Вы услышали об этом месте.',
      questionEn: 'How did you hear about this place?',
      questionRu: 'Как вы услышали об этом месте?',
      negativeEn: "You didn't hear about this place.",
      keyDifference:
        'Главное правило Past Simple! В повествовании помощника нет — время берёт сам глагол («heard» 🔵). В вопросе ПОЯВЛЯЕТСЯ «did» 🔵 перед «you» и забирает прошедшее время себе, а глагол возвращается в базу «hear»!',
    },
    cubeTip:
      'В вопросе/отрицании синий свет берёт «did / didn’t» (снизу вверх ↑), а глагол — база V1. В утверждении синий свет берёт сам глагол (heard).',
  },

  past_continuous: {
    id: 'past_continuous',
    tense: 'past',
    aspect: 'continuous',
    nameEn: 'Past Continuous',
    shortEn: 'Cont.',
    nameRu: 'Прошедшее длительное',
    essence:
      'Процесс, который длился в конкретный момент прошлого (как «стоп-кадр» из фильма).',
    whenUsed: [
      'Длительное действие вчера («Они работали в этом кафе вчера»)',
      'Вопрос о процессе в прошлом («Что он смотрел вчера?»)',
      'Фоновый процесс в прошлом («Я ждал моего друга вчера»)',
    ],
    markers: ['yesterday', 'while', 'when', 'at 7 pm'],
    formulas: {
      positive: 'Кто + was / were + Глагол-ing',
      question: '(Вопрос) + was / were + Кто + Глагол-ing?',
      negative: "Кто + wasn't / weren't + Глагол-ing",
    },
    comparison: {
      statementEn: 'He was watching this movie yesterday.',
      statementRu: 'Он смотрел этот фильм вчера.',
      questionEn: 'What was he watching yesterday?',
      questionRu: 'Что он смотрел вчера?',
      negativeEn: "He wasn't watching this movie yesterday.",
      keyDifference:
        '«did» здесь НЕ используется! Синий «was/were» сам перепрыгивает перед подлежащим («He was» → «Was he»), а «watching» остаётся позади.',
    },
    cubeTip:
      'Помощник «be» крутим снизу вверх ↑ до синего was/were 🔵, а глагол — вбок до -ing.',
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
      'Завершилось до события в прошлом («Они уже ушли раньше»)',
      'Прошлый опыт до момента («Я видел этот фильм раньше»)',
      'Вопрос о предпрошедшем («Она уже закончила эту книгу раньше?»)',
    ],
    markers: ['before', 'already', 'by that time', 'after'],
    formulas: {
      positive: 'Кто + had + V3',
      question: 'Had + Кто + (already) + V3?',
      negative: "Кто + hadn't + V3",
    },
    comparison: {
      statementEn: 'She had already finished this book before.',
      statementRu: 'Она уже закончила эту книгу раньше.',
      questionEn: 'Had she already finished this book before?',
      questionRu: 'Она уже закончила эту книгу раньше?',
      negativeEn: "She hadn't finished this book before.",
      keyDifference:
        'Простейшая инверсия: синий «Had» 🔵 просто переходит на 1-е место перед подлежащим («She had» → «Had she»), а V3 («finished») остаётся без изменений!',
    },
    cubeTip:
      'Помощник «have» крутим снизу вверх ↑ до синего «had» 🔵 + 3-я форма глагола V3.',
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
      'Длительность до события в прошлом («Я ждал здесь два часа»)',
      'Стаж до переезда («Она работала здесь два года»)',
      'Вопрос о длительности в прошлом («Они долго ждали здесь?»)',
    ],
    markers: ['for two hours', 'for five years', 'long', 'before'],
    formulas: {
      positive: 'Кто + had been + Глагол-ing',
      question: 'Had + Кто + been + Глагол-ing?',
      negative: "Кто + hadn't been + Глагол-ing",
    },
    comparison: {
      statementEn: 'They had been waiting here long.',
      statementRu: 'Они ждали здесь уже долго.',
      questionEn: 'Had they been waiting here long?',
      questionRu: 'Они долго ждали здесь?',
      negativeEn: "They hadn't been waiting here long.",
      keyDifference:
        'Как и в Present Perfect Continuous: в вопросе вперёд перед «they» выпрыгивает ТОЛЬКО «Had» 🔵, а «been waiting» остаётся после подлежащего!',
    },
    cubeTip:
      'В утверждении на «have» открой синий «had been» 🔵; в вопросе «had» 🔵 стоит первым, а «been» (на кубике «be») — после подлежащего.',
  },
};
