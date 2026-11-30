import test from 'node:test'
import assert from 'node:assert/strict'
import { courseById, courses, DEFAULT_COURSE, isLessonUnlocked, unitById, unitQuestions } from '../src/data/index.js'
import { correctAnswerText, isAnswered, isCorrect } from '../src/lib/question.js'

test('IELTS course integrates without changing the existing default', () => {
  const course = courseById.ielts
  assert.equal(DEFAULT_COURSE, 'swift')
  assert.deepEqual(course.units.map((unit) => unit.id), [
    'ielts-b2-present', 'ielts-b2-past', 'ielts-b2-perfect', 'ielts-b2-future',
    'ielts-b2-conditionals', 'ielts-b2-conditionals-advanced', 'ielts-b2-modals',
    'ielts-b2-passive', 'ielts-b2-reported', 'ielts-b2-clauses', 'ielts-b2-verb-patterns',
    'ielts-b2-nouns', 'ielts-b2-linking', 'ielts-b2-vocabulary', 'ielts-b2-phrasal', 'ielts-b2-advanced',
  ])
  assert.equal(course.lessons.length, 32)
  assert.equal(course.questions.length, 128)
  assert.equal(new Set(courses.flatMap((c) => c.units.map((u) => u.id))).size, courses.flatMap((c) => c.units).length)
  assert.equal(new Set(courses.flatMap((c) => c.questions.map((q) => q.id))).size, courses.flatMap((c) => c.questions).length)
  assert.equal(isLessonUnlocked(course.lessons[0].id, {}), true)
  assert.equal(isLessonUnlocked(course.lessons[1].id, {}), false)
  assert.equal(isLessonUnlocked(course.lessons[1].id, { [course.lessons[0].id]: {} }), true)
  assert.equal(unitQuestions(course.units[0].id).length, 8)
  assert.equal(course.finalExamId, 'ielts-b2-final')
  assert.equal(isLessonUnlocked(course.lessons[0].id, { 'ielts-speaking-L2': {} }), true)
  for (const oldId of ['ielts-listening', 'ielts-reading', 'ielts-writing1', 'ielts-writing2', 'ielts-speaking']) {
    assert.equal(unitById[oldId], undefined)
  }
})

test('each IELTS reading and explanation is available in both languages', () => {
  for (const unit of courseById.ielts.units) {
    assert.ok(unit.intro && unit.translations.en.intro)
    assert.equal(unit.reading.length, unit.translations.en.reading.length)
    assert.ok(unit.reading.length >= 5)
    for (const reading of [unit.reading, unit.translations.en.reading]) {
      const extended = reading.slice(-2)
      assert.ok(extended.every((section) => section.diagram && section.example && section.warn), unit.id)
    }
    for (const section of [...unit.reading, ...unit.translations.en.reading]) {
      assert.ok(section.h && section.p)
      if (section.diagram?.kind === 'compare') assert.ok(section.diagram.rows.length)
      else if (section.diagram) assert.ok(section.diagram.steps.every((step) => step.t))
    }
    assert.ok(unit.summary.length && unit.translations.en.summary.length)
    assert.ok(unit.sources.length)
    for (const lesson of unit.lessons) {
      assert.ok(lesson.questions.length > 0)
      for (const q of lesson.questions) {
        assert.ok(q.ex && q.exEn && q.q)
        if (q.t === 'mc') assert.ok(q.a >= 0 && q.a < q.opts.length)
        if (q.t === 'fill') assert.ok(q.code.includes('___') && q.opts.includes(q.a))
        if (q.t === 'order') assert.ok(q.lines.length > 1)
        if (q.t === 'text') assert.ok(q.a && Array.isArray(q.answers))
        const correct = q.t === 'order' ? q.lines.map((_, i) => i) : q.a
        assert.equal(isAnswered(q, correct), true, q.id)
        assert.equal(isCorrect(q, correct), true, q.id)
        if (q.t === 'text') for (const alternative of q.answers) assert.equal(isCorrect(q, alternative), true, q.id)
      }
    }
  }
  assert.ok(courseById.ielts.interview.every((card) => card.a && card.aEs))
})

test('short answers and existing exercise types grade correctly', () => {
  const q = { t: 'text', a: 'She has worked here', answers: ['She has worked here for years'] }
  assert.equal(isAnswered(q, '   '), false)
  assert.equal(isAnswered(q, 'answer'), true)
  assert.equal(isCorrect(q, '  SHE  has worked here. '), true)
  assert.equal(isCorrect(q, 'She has worked here for years!'), true)
  assert.equal(isCorrect(q, 'She has not worked here'), false)
  assert.equal(isCorrect(q, undefined), false)
  assert.equal(correctAnswerText(q), q.a)
  assert.equal(isCorrect({ t: 'mc', a: 1 }, 1), true)
  assert.equal(isCorrect({ t: 'tf', a: false }, false), true)
  assert.equal(isCorrect({ t: 'fill', a: 'has' }, 'has'), true)
  assert.equal(isCorrect({ t: 'order', lines: ['A', 'B'] }, [0, 1]), true)
  assert.equal(isCorrect({ t: 'order', lines: ['A', 'B'] }, [1, 0]), false)
})
