import { unitsA } from './units-a.js'
import { unitsB } from './units-b.js'
import { unitsC } from './units-c.js'
import { unitsD } from './units-d.js'
import { unitsE } from './units-e.js'
import { interview as swiftInterview, INTERVIEW_CATEGORIES as SWIFT_CATEGORIES } from './interview.js'
import { module0 } from './ai/module0.js'
import { module1 } from './ai/module1.js'
import { module2 } from './ai/module2.js'
import { module3 } from './ai/module3.js'
import { module4 } from './ai/module4.js'
import { module5 } from './ai/module5.js'
import { aiInterview, AI_INTERVIEW_CATEGORIES } from './ai/interview.js'
import { withGuide } from './ai/guide.js'
import { cleanModule1, cleanModule2 } from './clean/module1.js'
import { cleanModule3, cleanModule4 } from './clean/module2.js'
import { cleanInterview, CLEAN_INTERVIEW_CATEGORIES } from './clean/interview.js'
import { caLayers, caFlow, caFeature } from './clean/layers.js'
import { cleanKotlin } from './clean/kotlin.js'
import { cleanZero } from './clean/zero.js'
import { cleanSolid } from './clean/solid.js'
import { cleanLogin } from './clean/login.js'
import { withCleanGuide } from './clean/guide.js'
import { pyModule1 } from './python/module1.js'
import { pyModule2, pyModule3 } from './python/module2.js'
import { pyModule4 } from './python/ai.js'
import { pythonInterview, PYTHON_INTERVIEW_CATEGORIES } from './python/interview.js'
import { algoModule1, algoModule2 } from './algo/module1.js'
import { algoModule3 } from './algo/module2.js'
import { algoInterview, ALGO_INTERVIEW_CATEGORIES } from './algo/interview.js'
import { kotlinModule1 } from './kotlin/module1.js'
import { swiftuiModule1 } from './swiftui/module1.js'
import { swiftuiModule2 } from './swiftui/module2.js'
import { swiftuiModule3 } from './swiftui/module3.js'
import { swiftuiModule4 } from './swiftui/module4.js'
import { swiftuiInterview, SWIFTUI_INTERVIEW_CATEGORIES } from './swiftui/interview.js'
import { kotlinModule2 } from './kotlin/module2.js'
import { kotlinModule3 } from './kotlin/module3.js'
import { kotlinInterview, KOTLIN_INTERVIEW_CATEGORIES } from './kotlin/interview.js'
import { hexBasics } from './hex/basics.js'
import { hexCore } from './hex/core.js'
import { hexBeyond } from './hex/beyond.js'
import { hexProject } from './hex/project.js'
import { hexInterview, HEX_INTERVIEW_CATEGORIES } from './hex/interview.js'
import { SIMPLE } from './simple/index.js'
import { ieltsUnits, ieltsSpeakingCards } from './ielts/course.js'
import { ehsMxModule1 } from './ehs-mx/module1.js'

/**
 * Catálogo de cursos. Cada curso tiene sus unidades (lecciones + lectura),
 * su banco de preguntas de entrevista y su examen final.
 * Los ids de unidades, lecciones, preguntas y entrevista son únicos entre cursos.
 */
const RAW_COURSES = [
  {
    id: 'swift',
    title: 'Swift',
    tagline: 'El lenguaje de iOS desde cero',
    description: 'Fundamentos del lenguaje, opcionales, colecciones, funciones, closures, tipos, protocolos, genéricos, concurrencia, SwiftUI, testing (unitarias, integración, UI y rendimiento) y Swift avanzado (genéricos, memoria, concurrencia, macros y diseño de APIs).',
    icon: '🐦',
    color: '#F05138',
    level: 'Principiante → Intermedio',
    sourcesNote: 'The Swift Programming Language (Swift 6.4) y Apple Developer',
    units: [
      ...[...unitsA, ...unitsB, ...unitsC].map((u) => ({ module: 'Lenguaje y SwiftUI', ...u })),
      ...unitsD,
      ...unitsE,
    ],
    interview: swiftInterview,
    interviewCategories: SWIFT_CATEGORIES,
    finalExamId: 'final',
  },
  {
    id: 'ai',
    title: 'IA para iOS',
    tagline: 'Desde cero, sin tecnicismos, hasta Apple Intelligence',
    description: 'Empieza sin saber nada: qué es la IA, cómo aprende una máquina y cómo funciona un chatbot, con ejemplos de la vida diaria. Luego avanza a fundamentos de ML, Core ML / Core AI, Create ML, Vision, Speech, LLMs y prompting, Foundation Models, arquitectura y privacidad. Cada lectura trae glosario, explicación en palabras simples y un apartado técnico para profundizar.',
    icon: '🤖',
    color: '#7C5CFF',
    level: 'Cero → Avanzado',
    sourcesNote: 'Elements of AI, Google ML Crash Course, Apple Developer, WWDC, Hugging Face, Anthropic, OpenAI, Google y NIST',
    // Módulo 0 sin tecnicismos → fundamentos → herramientas de Apple → LLMs → Apple Intelligence → buenas prácticas.
    // withGuide añade glosario, intro, resumen y “en palabras simples” a las lecturas de los Módulos 2–5.
    units: [...module0, ...module1, ...module2, ...module3, ...module4, ...module5].map(withGuide),
    interview: aiInterview,
    interviewCategories: AI_INTERVIEW_CATEGORIES,
    finalExamId: 'ai-final',
  },
  {
    id: 'clean',
    title: 'Clean Architecture',
    tagline: 'Desde cero hasta un login completo en Swift y Kotlin',
    description: 'Empieza sin tecnicismos: qué es la arquitectura y el vocabulario básico de programación. Luego SOLID a fondo (un principio por lectura, con código malo y bueno), la regla de dependencia, capas, casos de uso, puertos y adaptadores, y su aplicación en Swift/SwiftUI y Kotlin/Compose: dominio, datos, presentación, inyección de dependencias, módulos y pruebas. Cierra con un proyecto final: un login completo construido paso a paso. Cada lectura trae glosario, explicación en palabras simples y apartados técnicos.',
    icon: '🏛️',
    color: '#0EA5A4',
    level: 'Cero → Avanzado',
    sourcesNote: 'Robert C. Martin, Alistair Cockburn, Jeffrey Palermo, Martin Fowler, Apple Developer y Swift.org',
    // Orden: principios → regla → capas → entidades/casos de uso → puertos → comunicación entre capas
    //        → capas en iOS/Android → feature completa → calidad
    // + Módulo 0 sin tecnicismos, SOLID a fondo (panorama + una lectura por principio) y proyecto final (login).
    // withCleanGuide añade glosario, intro, resumen y “en palabras simples” a las lecturas existentes.
    units: [
      ...cleanZero,
      ...cleanModule1.filter((u) => u.id !== 'ca-components' && u.id !== 'ca-solid'),
      ...cleanSolid,
      ...cleanModule1.filter((u) => u.id === 'ca-components'),
      cleanModule2[0], caLayers, ...cleanModule2.slice(1), caFlow,
      ...cleanModule3, caFeature,
      ...cleanModule4,
      ...cleanLogin,
    ].map(withCleanGuide),
    // Versión Kotlin de los bloques de código (pestañas Swift / Kotlin)
    kotlinCode: cleanKotlin,
    interview: cleanInterview,
    interviewCategories: CLEAN_INTERVIEW_CATEGORIES,
    finalExamId: 'clean-final',
  },
  {
    id: 'hex',
    title: 'Arquitectura hexagonal',
    tagline: 'Puertos y adaptadores, desde cero hasta una app completa en Swift y Kotlin',
    description: 'Empieza sin tecnicismos (una consola, sus puertos y sus controles) y avanza paso a paso: el problema que resuelve, puertos de entrada y salida, adaptadores primarios y secundarios, la frontera y la dirección de las dependencias, el núcleo por dentro, el viaje de una petición, configuración por entorno y pruebas (incluidas pruebas de contrato). Luego, el mundo real: comparación con capas, Onion y Clean, DDD, apps móviles, antipatrones y cómo migrar una app existente. Cierra con un proyecto final: una app de cafetería con pantalla, deep link, pagos idempotentes y almacenamiento, en Swift/SwiftUI y Kotlin/Compose.',
    icon: '⬡',
    color: '#F59E0B',
    level: 'Cero → Avanzado',
    sourcesNote: 'Alistair Cockburn, Netflix Tech Blog, Martin Fowler, Jeffrey Palermo, Robert C. Martin, Herberto Graça, Apple Developer y Android Developers',
    // Módulo 0 sin tecnicismos → fundamentos → núcleo y configuración → pruebas → mundo real → proyecto final
    units: [...hexBasics, ...hexCore, ...hexBeyond, ...hexProject],
    interview: hexInterview,
    interviewCategories: HEX_INTERVIEW_CATEGORIES,
    finalExamId: 'hex-final',
  },
  {
    id: 'algo',
    title: 'Algoritmos y estructuras',
    tagline: 'Pensamiento algorítmico con Swift',
    description: 'Complejidad y Big O, arrays, hashing, pilas y colas, listas enlazadas, árboles, heaps, grafos, ordenamiento, recursión, programación dinámica y técnicas para entrevistas técnicas, con ejemplos en Swift.',
    icon: '🧮',
    color: '#6366F1',
    level: 'Principiante → Avanzado',
    sourcesNote: 'MIT OpenCourseWare 6.006, documentación de Swift, apple/swift-collections y Swift Algorithm Club',
    units: [...algoModule1, ...algoModule2, ...algoModule3],
    interview: algoInterview,
    interviewCategories: ALGO_INTERVIEW_CATEGORIES,
    finalExamId: 'algo-final',
  },
  {
    id: 'kotlin',
    title: 'Kotlin',
    tagline: 'El lenguaje de Android desde cero',
    description: 'Fundamentos, null safety, colecciones, funciones, lambdas, clases, data y sealed classes, genéricos, excepciones, coroutines, Flow, Jetpack Compose y testing.',
    icon: '🟣',
    color: '#7F52FF',
    level: 'Principiante → Intermedio',
    sourcesNote: 'Documentación oficial de Kotlin (kotlinlang.org) y Android Developers',
    units: [...kotlinModule1, ...kotlinModule2, ...kotlinModule3],
    interview: kotlinInterview,
    interviewCategories: KOTLIN_INTERVIEW_CATEGORIES,
    finalExamId: 'kotlin-final',
  },
  {
    id: 'swiftui',
    title: 'SwiftUI',
    tagline: 'Interfaces declarativas para todas las plataformas de Apple',
    description: 'De lo básico a lo avanzado: vistas, layout, modificadores, controles, estado, @Observable, environment, ciclo de vida, listas, navegación, presentaciones, animaciones, gestos, gráficos, arquitectura con SwiftData, rendimiento, accesibilidad e integración con UIKit.',
    icon: '🎨',
    color: '#0A84FF',
    level: 'Principiante → Avanzado',
    sourcesNote: 'Documentación de SwiftUI, tutoriales y sesiones de WWDC de Apple',
    units: [...swiftuiModule1, ...swiftuiModule2, ...swiftuiModule3, ...swiftuiModule4],
    interview: swiftuiInterview,
    interviewCategories: SWIFTUI_INTERVIEW_CATEGORIES,
    finalExamId: 'swiftui-final',
  },
  {
    id: 'python',
    title: 'Python',
    tagline: 'De cero a avanzado, con un módulo de IA',
    description: 'Python 3.15 desde cero: tipos, textos, colecciones, funciones, errores y archivos; luego módulos y uv, POO, tipado, generadores, pytest, asyncio, concurrencia sin GIL y Python profesional. Cierra con IA con Python: NumPy y pandas, scikit-learn, PyTorch, LLMs, RAG y agentes, y servir tu IA con FastAPI.',
    icon: '🐍',
    color: '#3776AB',
    level: 'Cero → Avanzado',
    sourcesNote: 'Documentación oficial de Python 3.15, NumPy, pandas 3, scikit-learn, PyTorch, la API de Claude y FastAPI',
    units: [...pyModule1, ...pyModule2, ...pyModule3, ...pyModule4],
    interview: pythonInterview,
    interviewCategories: PYTHON_INTERVIEW_CATEGORIES,
    finalExamId: 'python-final',
  },
  {
    id: 'ielts',
    title: 'Inglés B2 · B2 avanzado',
    tagline: 'Gramática, vocabulario y estructuras para comunicarte',
    description: 'Aprende tiempos verbales, condicionales, modales, voz pasiva, estilo indirecto, subordinadas y vocabulario con explicaciones en español e inglés, analogías, diagramas y ejercicios. Practica estructuras útiles también para contextos académicos.',
    icon: '🌍',
    color: '#2563EB',
    level: 'B2 → B2 avanzado',
    sourcesNote: 'British Council · gramática B1-B2 y condicionales',
    units: ieltsUnits,
    interview: ieltsSpeakingCards,
    interviewCategories: ['Experiencias', 'Hipótesis', 'Opiniones'],
    finalExamId: 'ielts-b2-final',
  },
  {
    id: 'ehs-mx',
    title: 'EHS México',
    tagline: 'Seguridad y salud en el trabajo bajo la normativa mexicana',
    description: 'Arquitectura legal de la SST en México (Constitución, LFT, RFSST y NOM-STPS), gestión preventiva con la NOM-030-STPS-2009 y la NOM-019-STPS-2011, ISO 45001:2018 y la matriz IPERC con jerarquía de controles.',
    icon: '🦺',
    color: '#0F766E',
    level: 'Principiante',
    sourcesNote: 'Ley Federal del Trabajo, RFSST, NOM-030-STPS-2009, NOM-019-STPS-2011 e ISO 45001:2018',
    units: [...ehsMxModule1],
    interview: [],
    interviewCategories: [],
    finalExamId: 'ehs-mx-final',
  },
]

function normalize(course) {
  const units = course.units.map((u, ui) => ({
    ...u,
    courseId: course.id,
    index: ui,
    simple: SIMPLE[u.id] || null, // resumen “Explicado fácil” (src/data/simple)
    // Si el curso trae versión Kotlin de una sección, el código se muestra con pestañas Swift / Kotlin
    reading: u.reading.map((s) => {
      const kotlin = course.kotlinCode?.[u.id]?.[s.h]
      return kotlin && typeof s.code === 'string' ? { ...s, code: { swift: s.code, kotlin } } : s
    }),
    lessons: u.lessons.map((l, li) => {
      const lessonId = `${u.id}-L${li + 1}`
      return {
        ...l,
        id: lessonId,
        unitId: u.id,
        courseId: course.id,
        index: li,
        questions: l.questions.map((q, qi) => ({ ...q, id: `${lessonId}-Q${qi + 1}`, unitId: u.id, lessonId, courseId: course.id })),
      }
    }),
  }))
  const lessons = units.flatMap((u) => u.lessons)
  return {
    ...course,
    units,
    lessons,
    questions: lessons.flatMap((l) => l.questions),
    interview: course.interview.map((i) => ({ ...i, courseId: course.id })),
  }
}

export const courses = RAW_COURSES.map(normalize)
export const courseById = Object.fromEntries(courses.map((c) => [c.id, c]))
export const DEFAULT_COURSE = courses[0].id

export const units = courses.flatMap((c) => c.units)
export const allLessons = courses.flatMap((c) => c.lessons)
export const allQuestions = courses.flatMap((c) => c.questions)
export const interview = courses.flatMap((c) => c.interview)
export const questionById = Object.fromEntries(allQuestions.map((q) => [q.id, q]))
export const unitById = Object.fromEntries(units.map((u) => [u.id, u]))
export const lessonById = Object.fromEntries(allLessons.map((l) => [l.id, l]))
export const unitQuestions = (unitId) => unitById[unitId]?.lessons.flatMap((l) => l.questions) ?? []

export const courseForExam = (examId) => courses.find((c) => c.finalExamId === examId) || courseById[unitById[examId]?.courseId]
export const isFinalExam = (examId) => courses.some((c) => c.finalExamId === examId)

// Una lección está desbloqueada si la anterior de su mismo curso está completada
export function isLessonUnlocked(lessonId, lessonsProgress) {
  const lesson = lessonById[lessonId]
  if (!lesson) return false
  const list = courseById[lesson.courseId].lessons
  const i = list.findIndex((l) => l.id === lessonId)
  return i === 0 || Boolean(lessonsProgress[list[i - 1].id])
}
// La lectura de la unidad es requisito para hacer sus lecciones
export const isReadingDone = (unitId, readings) => Boolean(readings?.[unitId])
// Se puede hacer una lección si está desbloqueada en el camino y ya se leyó su unidad
export const canStartLesson = (lessonId, progress) =>
  isLessonUnlocked(lessonId, progress.lessons) && isReadingDone(lessonById[lessonId]?.unitId, progress.readings)
export const isUnitComplete = (unit, lessonsProgress) => unit.lessons.every((l) => lessonsProgress[l.id])

export const EXAM_PASS = 0.7
// Compatibilidad: id del examen final del curso de Swift
export const FINAL_EXAM_ID = 'final'
