// =========================================================================
// PYTHON LAB v8.6 — SELF-LEARNING MASTERY LEVEL CALCULATOR
// (3D card overlay disabled; OEI & Crystal celebration assets preserved)
// =========================================================================
(function () {
  'use strict';

  const SL_TOPIC_PASS_RATIO = 0.80;

  function getLevel(doneMap) {
    const map = (doneMap && typeof doneMap === 'object')
      ? doneMap
      : ((typeof practiceState !== 'undefined' && practiceState && practiceState.done) ? practiceState.done : {});
    if (typeof PRACTICE_TAXONOMY === 'undefined' || typeof PRACTICE_BANK === 'undefined') return 0;
    let cleared = 0;
    for (let i = 0; i < PRACTICE_TAXONOMY.length; i++) {
      const catKey = PRACTICE_TAXONOMY[i].catKey;
      let tot = 0, done = 0;
      for (let j = 0; j < PRACTICE_BANK.length; j++) {
        if (PRACTICE_BANK[j].cat === catKey) {
          tot++;
          if (map[PRACTICE_BANK[j].id]) done++;
        }
      }
      if (tot > 0 && (done / tot) >= SL_TOPIC_PASS_RATIO) cleared++;
    }
    return Math.min(6, cleared);
  }

  window.SelfLearningCardEngine = {
    getLevel,
    TOPIC_PASS_RATIO: SL_TOPIC_PASS_RATIO
  };
})();
