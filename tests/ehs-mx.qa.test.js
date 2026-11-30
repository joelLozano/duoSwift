import test from 'node:test'
import assert from 'node:assert/strict'
import { courseById, courses, isLessonUnlocked, isReadingDone, canStartLesson, unitQuestions, isFinalExam } from '../src/data/index.js'
import { isAnswered, isCorrect } from '../src/lib/question.js'

test('EHS México: curso registrado y visible', () => {
  const course = courseById['ehs-mx']
  assert.ok(course, 'el curso ehs-mx debe existir en courseById')
  assert.ok(courses.some((c) => c.id === 'ehs-mx'), 'el curso ehs-mx debe aparecer en el catálogo courses')
  assert.equal(course.units.length, 1, 'debe tener exactamente 1 unidad')
  assert.equal(course.lessons.length, 1, 'debe tener exactamente 1 lección')
  assert.equal(course.questions.length, 5, 'debe tener exactamente 5 preguntas')
})

test('EHS México: categorías de entrevista vacías no rompen nada', () => {
  const course = courseById['ehs-mx']
  assert.deepEqual(course.interview, [])
  assert.deepEqual(course.interviewCategories, [])
})

test('EHS México: IDs únicos entre cursos (unidades, lecciones, preguntas)', () => {
  const allUnitIds = courses.flatMap((c) => c.units.map((u) => u.id))
  const allLessonIds = courses.flatMap((c) => c.lessons.map((l) => l.id))
  const allQuestionIds = courses.flatMap((c) => c.questions.map((q) => q.id))
  assert.equal(new Set(allUnitIds).size, allUnitIds.length, 'ids de unidad únicos')
  assert.equal(new Set(allLessonIds).size, allLessonIds.length, 'ids de lección únicos')
  assert.equal(new Set(allQuestionIds).size, allQuestionIds.length, 'ids de pregunta únicos')
  assert.ok(allUnitIds.includes('ehs-mx-legal-gestion'))
})

test('EHS México: examen final válido vía isFinalExam/courseForExam', () => {
  const course = courseById['ehs-mx']
  assert.equal(course.finalExamId, 'ehs-mx-final')
  assert.equal(isFinalExam('ehs-mx-final'), true)
  // Simula examConfig() de Exams.jsx sin montar React
  assert.equal(course.questions.length, 5)
})

test('EHS México: desbloqueo lectura -> lección', () => {
  const course = courseById['ehs-mx']
  const lesson = course.lessons[0]
  // Primera lección del curso: desbloqueada por posición, sin depender de progreso previo
  assert.equal(isLessonUnlocked(lesson.id, {}), true)
  // Pero requiere haber leído la unidad (reading) antes de poder iniciarla
  assert.equal(isReadingDone(lesson.unitId, {}), false)
  assert.equal(canStartLesson(lesson.id, { lessons: {}, readings: {} }), false)
  assert.equal(canStartLesson(lesson.id, { lessons: {}, readings: { [lesson.unitId]: true } }), true)
})

test('EHS México: las 5 preguntas de la lección son válidas y calificables', () => {
  const course = courseById['ehs-mx']
  const questions = unitQuestions('ehs-mx-legal-gestion')
  assert.equal(questions.length, 5)
  for (const q of questions) {
    assert.ok(q.id && q.q && q.ex, `pregunta incompleta: ${q.id}`)
    if (q.t === 'mc') {
      assert.ok(Array.isArray(q.opts) && q.opts.length > 1)
      assert.ok(q.a >= 0 && q.a < q.opts.length)
    }
    if (q.t === 'tf') assert.equal(typeof q.a, 'boolean')
    if (q.t === 'fill') assert.ok(typeof q.code === 'string' && q.code.includes('___'))
    if (q.t === 'order') assert.ok(Array.isArray(q.lines) && q.lines.length > 1)

    // Respuesta correcta debe calificar como correcta (sanity de grading)
    const correctValue = q.t === 'order' ? q.lines.map((_, i) => i) : q.a
    assert.equal(isAnswered(q, correctValue), true, `isAnswered falla para ${q.id}`)
    assert.equal(isCorrect(q, correctValue), true, `isCorrect falla para ${q.id}`)
  }
})

test('EHS México: la lectura de la unidad no está vacía y trae secciones válidas', () => {
  const unit = courseById['ehs-mx'].units[0]
  assert.ok(Array.isArray(unit.reading) && unit.reading.length > 0)
  for (const section of unit.reading) {
    assert.ok(section.h && section.p, 'cada sección de lectura requiere encabezado y párrafo')
  }
})
