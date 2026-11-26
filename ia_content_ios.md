# Temario: IA para iOS — desde cero hasta Apple Intelligence

Curso pensado para **dos tipos de persona**:

- **Sin conocimientos técnicos**: empieza en el Módulo 0, sin programación ni matemáticas, con ejemplos de la vida diaria. Al terminar los Módulos 0 y 1 tendrás una base sólida para entender y conversar sobre IA.
- **Con perfil técnico (desarrollo iOS)**: puedes leer rápido el Módulo 0 y profundizar desde el Módulo 1 con los apartados técnicos.

## Cómo está construida cada lectura

| Elemento | Para quién | Qué aporta |
|---|---|---|
| 📌 Introducción | Todos | Qué vas a aprender y por qué importa |
| 📖 Palabras clave | Todos | Glosario de cada término de la lectura, en palabras simples y con ejemplo |
| 🟢 En palabras simples | No técnicos | La idea de cada sección antes del texto técnico (Módulos 2–5) |
| 🌎 Ejemplo de la vida real | Todos | Situaciones cotidianas o de apps reales |
| 🔬 Para profundizar | Técnicos | Fórmulas, detalles internos y decisiones de ingeniería (desplegable) |
| Resumen | Todos | Lo esencial en 4–5 líneas |
| 🧒 Explicado fácil | Todos | Analogía, gráfico y código comentado paso a paso |

La progresión siempre va de **lo simple → el ejemplo → el término técnico → el detalle avanzado**. Ningún término se usa sin explicarlo antes (en el texto o en el glosario).

---

## Módulo 0 · IA desde cero (sin tecnicismos)

_No necesitas saber programar._

- **0.1 La IA en tu día a día**: dónde ya la usas (Face ID, teclado, recomendaciones, mapas, spam, Fotos); qué es y qué no es; programa con reglas vs programa que aprende; por qué la IA explotó ahora.
- **0.2 ¿Cómo aprende una máquina?**: aprender como un niño; datos y etiquetas; qué es un modelo; entrenar (estudiar) vs predecir (contestar el examen); las respuestas son probabilidades; memorizar vs aprender y sesgos; tres formas de aprender.
- **0.3 ¿Cómo funciona un chatbot?**: el “autocompletado gigante” (LLM); tokens; el prompt (rol + tarea + contexto + formato); alucinaciones; fecha de corte, memoria y herramientas; IA generativa y multimodal.
- **0.4 Usar la IA bien y con responsabilidad**: privacidad, nube vs dispositivo, sesgos, la IA como copiloto, cómo llega la IA a una app (API o modelo en el teléfono) y mapa del curso.

## Módulo 1 · Fundamentos de IA y Machine Learning

_De la intuición a los conceptos técnicos, con apartados “para profundizar”._

- **1.1 IA, Machine Learning y Deep Learning**: cómo se relacionan; programación tradicional vs ML; regresión, clasificación y clustering; supervisado, no supervisado, refuerzo y generativo; entrenamiento vs inferencia.
- **1.2 Cómo aprende un modelo**: predecir → medir el error → ajustar; features, labels y parámetros; pérdida, descenso de gradiente y tasa de aprendizaje; precisión, recall y umbrales; generalización y sobreajuste. _(Técnico: MSE, gradiente, SGD/Adam, matriz de confusión, F1, ROC/AUC, regularización, data leakage.)_
- **1.3 Redes neuronales, tokens y embeddings**: capas que van de bordes a objetos; transformers y atención; tokens y ventana de contexto; embeddings, búsqueda semántica y RAG; tamaño, fine-tuning (LoRA) y cuantización. _(Técnico: backpropagation, Q/K/V, BPE, KV cache, similitud coseno, bases vectoriales.)_
- **1.4 IA en la nube vs en el dispositivo**: ventajas de cada enfoque; RAM, batería, temperatura y compatibilidad; enfoque híbrido y Private Cloud Compute.

## Módulo 2 · Ecosistema nativo de Apple

- **2.1 Core ML y Core AI**: ejecutar modelos en CPU, GPU y Neural Engine; formatos; convertir con coremltools; Core AI para modelos generativos (iOS 27).
- **2.2 Create ML**: entrenar en la Mac con plantillas; transfer learning; entrenar desde código; evaluar antes de publicar.
- **2.3 Vision, Natural Language y Speech**: OCR y análisis de imágenes; idioma, sentimiento y embeddings; SpeechAnalyzer.

## Módulo 3 · LLMs en iOS

- **3.1 LLMs y prompt engineering**: temperatura y memoria; roles system/user/assistant; técnicas oficiales; salida estructurada (JSON + Codable); contexto, tokens e inyección de prompts.
- **3.2 APIs de LLM con Swift**: arquitectura segura (app → backend → proveedor); async/await; streaming con SSE; exponer el stream a SwiftUI.
- **3.3 Modelos pequeños en el dispositivo**: SLMs; Foundation Models, Core AI y MLX Swift; cálculo de memoria; distribución y pruebas.

## Módulo 4 · Apple Intelligence

- **4.1 Foundation Models**: disponibilidad; sesiones e instrucciones; @Generable y @Guide; streaming y herramientas; límites.
- **4.2 PCC, Dynamic Profiles y Evaluations**: Private Cloud Compute; prompts multimodales; Dynamic Profiles; protocolo LanguageModel; Evaluations framework.

## Módulo 5 · Arquitectura y buenas prácticas

- **5.1 Arquitectura y rendimiento**: protocolos e inyección de dependencias; @Observable; no bloquear el hilo principal; memoria, energía y temperatura.
- **5.2 Privacidad, seguridad y ética**: guía 5.1.2(i); declarar y proteger datos; seguridad de funciones con IA; diseño responsable; NIST AI RMF.

---

**Fuentes principales**: Elements of AI (Universidad de Helsinki), Google Machine Learning Crash Course, Hugging Face LLM Course, documentación y sesiones WWDC de Apple, guías de prompting de Anthropic, OpenAI y Google, y NIST AI RMF.
