// Curso de IA · Módulo 1: Fundamentos de IA y Machine Learning para desarrolladores móviles
// Estructura de cada lectura: idea simple → ejemplo → término técnico explicado → "🔬 Para profundizar"
// (campo `deep`) con fórmulas y detalle para perfiles técnicos. Cada unidad trae `glossary`.
// Basado en ia_content_ios.md y en: Google Machine Learning Crash Course, Hugging Face LLM Course,
// Apple Machine Learning y documentación de Apple Intelligence.
import { mlcc, apple, link } from '../sources.js'

const M1 = 'Módulo 1 · Fundamentos de IA y ML'

export const module1 = [
  /* ===================== 1. ¿QUÉ ES LA IA? ===================== */
  {
    id: 'ai-intro',
    module: M1,
    title: 'IA, Machine Learning y Deep Learning',
    subtitle: 'Las cuatro palabras que todos confunden',
    icon: '💡',
    color: '#7C5CFF',
    intro: 'En el Módulo 0 viste la idea general. Ahora ponemos orden en el vocabulario: qué es exactamente IA, Machine Learning, Deep Learning e IA generativa, cómo se relacionan y qué tipos de problemas resuelve cada uno. Si ya eres técnico, revisa los apartados “🔬 Para profundizar”.',
    glossary: [
      { term: 'Inteligencia artificial (IA)', def: 'El campo general: sistemas que hacen tareas que normalmente requieren inteligencia humana.' },
      { term: 'Machine Learning (ML)', def: 'Una forma de hacer IA: el sistema aprende patrones a partir de ejemplos en vez de seguir reglas escritas a mano.' },
      { term: 'Deep Learning (aprendizaje profundo)', def: 'ML que usa **redes neuronales** con muchas capas. “Profundo” significa “con muchas capas”. Es lo que mejor funciona con imágenes, audio y texto.' },
      { term: 'Red neuronal', def: 'Un tipo de modelo formado por muchas unidades de cálculo conectadas en capas, inspirado (muy vagamente) en las neuronas del cerebro.' },
      { term: 'IA generativa', def: 'Modelos que crean contenido nuevo: texto, imágenes, audio o código.' },
      { term: 'Regresión', def: 'Tipo de problema donde la respuesta es un **número**.', ex: 'Predecir el precio de una casa.' },
      { term: 'Clasificación', def: 'Tipo de problema donde la respuesta es una **categoría**.', ex: '¿Este correo es spam o no spam?' },
      { term: 'Clustering (agrupamiento)', def: 'Encontrar grupos de elementos parecidos sin saber de antemano cuáles grupos existen.' },
      { term: 'Inferencia', def: 'Usar un modelo ya entrenado para obtener una respuesta. Sinónimo de “predicción”.' },
    ],
    reading: [
      {
        h: 'Cuatro términos, uno dentro del otro',
        p: 'Piensa en muñecas rusas, una dentro de otra:\n\n1. **Inteligencia artificial (IA)** es la más grande: cualquier sistema que realiza tareas que normalmente requieren inteligencia humana. Incluye desde reglas escritas a mano hasta ChatGPT.\n2. Dentro está el **Machine Learning (ML)**, o aprendizaje automático: en lugar de programar reglas, entrenas un **modelo** con datos para que aprenda patrones.\n3. Dentro está el **Deep Learning**: ML con **redes neuronales** de muchas capas (“deep” = profundo = muchas capas). Destaca con imágenes, audio y texto.\n4. Y dentro, la **IA generativa**: modelos de Deep Learning que **crean** contenido nuevo (texto, imágenes, audio o código).',
        diagram: {
          kind: 'tree',
          root: { t: 'Inteligencia artificial', d: 'tareas “inteligentes”', c: '#7C5CFF', children: [{ t: 'Machine Learning', d: 'aprende de ejemplos', c: '#0A84FF', children: [{ t: 'Deep Learning', d: 'redes con muchas capas', c: '#00A884', children: [{ t: 'IA generativa', d: 'crea contenido nuevo', c: '#F05138' }] }] }] },
          caption: 'Cada término está contenido en el anterior.',
        },
        example: 'Un termostato con la regla “si hace más de 30 °C, enciende el aire” es IA muy simple (reglas). El filtro de spam que aprendió de millones de correos es **ML**. Face ID usa una red neuronal profunda: **Deep Learning**. ChatGPT escribiendo un poema es **IA generativa**.',
      },
      {
        h: 'Programación tradicional vs Machine Learning',
        p: 'En la **programación tradicional** tú escribes las reglas y la computadora las aplica a los datos para producir respuestas.\n\nEn **Machine Learning** es al revés: le das **datos y las respuestas correctas**, y un algoritmo de entrenamiento **descubre las reglas** por sí mismo. El resultado de ese entrenamiento es el **modelo**.\n\nML conviene cuando las reglas son demasiado complejas para escribirlas: reconocer un rostro, entender el sentimiento de una reseña o transcribir voz. Si las reglas son claras y exactas (calcular un IVA, validar un correo), la programación tradicional es mejor: más simple, predecible y barata.',
        diagram: {
          kind: 'compare',
          left: '📏 Tradicional',
          right: '🧠 Machine Learning',
          rows: [
            ['Reglas + datos → respuestas', 'Datos + respuestas → reglas (modelo)'],
            ['Resultado exacto y repetible', 'Resultado probable (con % de confianza)'],
            ['Ej.: calcular el total del carrito', 'Ej.: reconocer qué producto hay en una foto'],
          ],
        },
        code: '// Tradicional: tú escribes la regla\nfunc clasificar(temperatura: Double) -> String {\n    temperatura > 30 ? "calor" : "templado"\n}\n\n// ML: el modelo aprendió la regla de ejemplos\nlet prediccion = try modelo.prediction(input: datos)\nprint(prediccion.label) // "gato"',
      },
      {
        h: 'Tipos de problemas y de aprendizaje',
        p: 'Según el tipo de **respuesta** que buscas:\n\n• **Regresión**: la respuesta es un **número**. Ej.: precio de una casa, minutos que tardará un pedido.\n• **Clasificación**: la respuesta es una **categoría**. Ej.: spam / no spam, perro / gato / ave.\n\nSegún **cómo se aprende**:\n\n• **Supervisado**: cada ejemplo trae su respuesta correcta (**etiqueta**). Es el más común y donde caen la regresión y la clasificación.\n• **No supervisado**: no hay etiquetas; el modelo busca estructura por sí mismo. El caso típico es el **clustering** (agrupar usuarios con hábitos parecidos).\n• **Por refuerzo**: un **agente** (el programa que toma decisiones) actúa en un entorno y recibe **recompensas** o **penalizaciones**. Así aprenden a jugar ajedrez o videojuegos.\n• **Generativo**: aprende la estructura de los datos para producir ejemplos nuevos parecidos.',
        example: 'Una app de delivery puede usar los cuatro: **regresión** para estimar el tiempo de entrega, **clasificación** para detectar pedidos fraudulentos, **clustering** para agrupar clientes y enviar promociones, y **IA generativa** para escribir descripciones de platillos.',
      },
      {
        h: 'Entrenamiento vs inferencia',
        p: '**Entrenar** es ajustar el modelo con datos para que aprenda; es costoso (tiempo, energía, hardware) y normalmente se hace en servidores o en una Mac. **Inferencia** es usar el modelo ya entrenado para obtener una respuesta; es rápida y se repite cada vez que alguien usa tu app.\n\nComo desarrollador iOS, casi siempre harás **inferencia**: tu app carga un modelo y le pide predicciones, en el dispositivo o a través de una API en la nube.',
        code: '// Inferencia en una app: el modelo ya viene entrenado\nlet prediccion = try modelo.prediction(input: datos)\nprint(prediccion.label) // "gato"',
        deep: 'Existe un punto intermedio: el **fine-tuning** (ajuste fino), que re-entrena un poco un modelo ya entrenado con tus datos. Y algunos sistemas hacen **aprendizaje en el dispositivo** (por ejemplo, Face ID se adapta a cambios en tu cara, o `MLUpdateTask` de Core ML actualiza modelos “actualizables”). Lo verás más adelante.',
      },
    ],
    summary: [
      'IA ⊃ Machine Learning ⊃ Deep Learning ⊃ IA generativa.',
      'Tradicional: tú escribes las reglas. ML: el modelo aprende las reglas de ejemplos.',
      '**Regresión** predice números; **clasificación**, categorías; **clustering** agrupa sin etiquetas.',
      'Supervisado (con etiquetas), no supervisado (sin etiquetas), por refuerzo (premios) y generativo.',
      'Entrenar es caro y poco frecuente; la **inferencia** es lo que tu app hace todo el tiempo.',
    ],
    sources: [mlcc('intro-to-ml', 'Introduction to Machine Learning'), mlcc('crash-course', 'Machine Learning Crash Course')],
    lessons: [
      {
        title: 'IA, ML y DL',
        questions: [
          { t: 'mc', q: '¿Qué describe mejor al Machine Learning?', opts: ['Entrenar modelos con datos para que aprendan patrones', 'Escribir a mano todas las reglas del programa', 'Un tipo de base de datos', 'Una red social para robots'], a: 0, ex: 'En ML el sistema aprende la relación entre entradas y salidas a partir de ejemplos.' },
          { t: 'mc', q: '¿Cuál es la relación correcta?', opts: ['Deep Learning ⊂ Machine Learning ⊂ Inteligencia Artificial', 'IA ⊂ Machine Learning ⊂ Deep Learning', 'Son sinónimos', 'Machine Learning ⊂ Deep Learning ⊂ IA'], a: 0, ex: 'El Deep Learning es un tipo de ML, y el ML es una forma de lograr IA.' },
          { t: 'tf', q: 'El “deep” de Deep Learning se refiere a que la red neuronal tiene muchas capas.', a: true, ex: 'Profundo = muchas capas.' },
          { t: 'mc', q: '¿Qué hace la IA generativa?', opts: ['Crea contenido nuevo: texto, imágenes, audio o código', 'Solo clasifica imágenes', 'Solo guarda datos', 'Solo ordena listas'], a: 0, ex: 'Los modelos generativos producen ejemplos nuevos parecidos a los datos con los que aprendieron.' },
          { t: 'mc', q: '¿Cuándo conviene ML en lugar de reglas programadas?', opts: ['Cuando las reglas son demasiado complejas para escribirlas a mano', 'Siempre, para cualquier problema', 'Cuando no hay datos', 'Cuando el resultado debe ser 100% exacto y repetible'], a: 0, ex: 'Reconocer rostros o entender lenguaje es casi imposible con reglas.' },
          { t: 'mc', q: 'Calcular el IVA de una compra, ¿necesita ML?', opts: ['No: es una regla exacta y conviene programarla', 'Sí, siempre', 'Solo en iPhone', 'Solo con internet'], a: 0, ex: 'Si las reglas son claras, la programación tradicional es más simple y confiable.' },
          { t: 'tf', q: 'Un LLM como los que usan los chatbots es un ejemplo de IA generativa.', a: true, ex: 'Genera texto nuevo token por token.' },
        ],
      },
      {
        title: 'Tipos de aprendizaje',
        questions: [
          { t: 'mc', q: 'Predecir el precio de una casa a partir de sus metros cuadrados es…', opts: ['Regresión (supervisado)', 'Clasificación', 'Clustering', 'Aprendizaje por refuerzo'], a: 0, ex: 'La regresión predice un valor numérico.' },
          { t: 'mc', q: 'Detectar si un correo es spam o no es…', opts: ['Clasificación', 'Regresión', 'Clustering', 'Generación'], a: 0, ex: 'La salida es una categoría (spam / no spam).' },
          { t: 'mc', q: 'Agrupar usuarios con hábitos similares sin etiquetas previas es…', opts: ['Aprendizaje no supervisado (clustering)', 'Regresión', 'Clasificación supervisada', 'Inferencia'], a: 0, ex: 'Sin etiquetas, el modelo busca estructura por sí mismo.' },
          { t: 'mc', q: '¿Qué caracteriza al aprendizaje por refuerzo?', opts: ['Un agente aprende con recompensas y penalizaciones', 'Usa solo datos etiquetados', 'No usa datos', 'Solo funciona con imágenes'], a: 0, ex: 'El agente prueba acciones en un entorno y aprende qué maximiza la recompensa.' },
          { t: 'mc', q: 'Tu app carga un modelo y pide una predicción para una foto. Eso es…', opts: ['Inferencia', 'Entrenamiento', 'Etiquetado', 'Fine-tuning'], a: 0, ex: 'Usar un modelo ya entrenado para predecir es inferencia.' },
          { t: 'tf', q: 'Entrenar un modelo grande normalmente es más costoso que hacer inferencia con él.', a: true, ex: 'El entrenamiento procesa enormes cantidades de datos muchas veces; la inferencia es una sola pasada.' },
          { t: 'mc', q: 'Estimar cuántos minutos tardará un pedido de comida es…', opts: ['Regresión', 'Clasificación', 'Clustering', 'Refuerzo'], a: 0, ex: 'La respuesta es un número.' },
        ],
      },
    ],
  },

  /* ===================== 2. CÓMO APRENDE UN MODELO ===================== */
  {
    id: 'ai-learning',
    module: M1,
    title: 'Cómo aprende un modelo',
    subtitle: 'Datos, error y ajustes, paso a paso',
    icon: '📈',
    color: '#00B8D9',
    intro: 'Aquí abrimos la “caja negra” del entrenamiento. Primero con una analogía (aprender a lanzar dardos), luego con los nombres técnicos y, para quien quiera, con las fórmulas. Al final sabrás cómo se mide si un modelo es bueno de verdad.',
    glossary: [
      { term: 'Feature (característica)', def: 'Un dato de entrada que el modelo usa como pista.', ex: 'Metros cuadrados y número de recámaras de una casa.' },
      { term: 'Label (etiqueta)', def: 'La respuesta correcta que queremos que el modelo aprenda a predecir.', ex: 'El precio real de la casa.' },
      { term: 'Parámetros (pesos y sesgo)', def: 'Los números internos que el modelo ajusta al aprender. Son “las perillas” del modelo. Un LLM tiene miles de millones.' },
      { term: 'Pérdida (loss)', def: 'Un número que mide qué tan equivocado está el modelo. Entrenar = hacer que la pérdida baje.' },
      { term: 'Descenso de gradiente', def: 'El método para ajustar los parámetros poco a poco en la dirección que reduce el error.' },
      { term: 'Tasa de aprendizaje (learning rate)', def: 'El tamaño de cada ajuste. Muy grande: se pasa de largo; muy pequeña: tarda muchísimo.' },
      { term: 'Época (epoch)', def: 'Una pasada completa por todos los ejemplos de entrenamiento.' },
      { term: 'Hiperparámetros', def: 'Los valores que eliges tú antes de entrenar (tasa de aprendizaje, número de épocas…). No los aprende el modelo.' },
      { term: 'Sobreajuste (overfitting)', def: 'Cuando el modelo memoriza los ejemplos de entrenamiento y falla con datos nuevos.' },
      { term: 'Precisión y recall', def: 'Dos métricas de clasificación: la precisión dice cuántos de tus “sí” eran correctos; el recall, cuántos de los “sí” reales encontraste.' },
    ],
    reading: [
      {
        h: 'La idea: probar, medir el error y corregir',
        p: 'Imagina que aprendes a lanzar dardos. Lanzas, ves **qué tan lejos** quedaste del centro, ajustas un poco el brazo y vuelves a lanzar. Después de cientos de lanzamientos, aciertas casi siempre.\n\nEntrenar un modelo es exactamente eso, repetido miles o millones de veces:\n\n1. El modelo hace una **predicción**.\n2. Se compara con la **respuesta real** y se mide el **error**.\n3. Se **ajustan** un poco sus números internos para equivocarse menos.\n4. Se repite.',
        diagram: {
          kind: 'flow',
          steps: [
            { icon: '🎯', t: 'Predice', d: '“esta casa vale $2M”' },
            { icon: '📏', t: 'Mide el error', d: 'la real vale $3M' },
            { icon: '🔧', t: 'Ajusta', d: 'un pasito para errar menos' },
          ],
          arrows: ['compara', 'corrige'],
          loop: 'Se repite miles de veces hasta que el error es pequeño',
          caption: 'El ciclo de entrenamiento.',
        },
      },
      {
        h: 'Features, labels y parámetros',
        p: 'Cada ejemplo de entrenamiento tiene:\n\n• **Features** (características): las **pistas** o entradas. Ej.: metros cuadrados, recámaras, colonia.\n• **Label** (etiqueta): la **respuesta correcta**. Ej.: el precio real de venta.\n\nEl modelo tiene unos números internos llamados **parámetros**, como perillas que se pueden girar. Al entrenar, se giran las perillas hasta que las predicciones se parecen a las etiquetas. Un modelo simple puede tener 2 parámetros; un LLM moderno, **miles de millones**.',
        example: 'Un modelo de precios muy simple podría ser: **precio = 20,000 × metros + 300,000**. El “20,000” y el “300,000” son los parámetros que el modelo descubrió solo a partir de muchas casas vendidas.',
        deep: 'Un modelo lineal aprende `y\' = b + w₁x₁ + w₂x₂ + …`, donde cada `wᵢ` es un **peso** (cuánto influye cada feature) y `b` es el **sesgo** o *bias* (el valor base). Los pesos y el sesgo son los **parámetros**. En una red neuronal hay pesos y sesgos en cada neurona de cada capa.',
      },
      {
        h: 'La pérdida y el descenso de gradiente',
        p: 'La **pérdida** (*loss*) es un número que dice **qué tan mal** lo está haciendo el modelo: 0 sería perfecto. Entrenar es buscar los parámetros que hacen la pérdida lo más baja posible.\n\n¿Cómo se buscan? Con el **descenso de gradiente**. Imagina que estás en una montaña con niebla y quieres llegar al valle: no ves el camino, pero sientes con los pies hacia dónde baja el suelo y das un paso en esa dirección. Repites hasta llegar abajo. La **altura** es la pérdida y cada **paso** es un ajuste de los parámetros.\n\nEl tamaño del paso se llama **tasa de aprendizaje** (*learning rate*): si es muy grande, te pasas de largo y rebotas de un lado a otro; si es muy pequeña, tardas una eternidad.',
        tip: 'Otros términos que verás: una **época** (*epoch*) es una pasada completa por todos los ejemplos, y el **batch** es el grupo de ejemplos que se usa en cada paso. Los valores que eliges tú (tasa de aprendizaje, épocas, tamaño del batch) se llaman **hiperparámetros**; los que aprende el modelo, **parámetros**.',
        deep: 'Una pérdida común en regresión es el **error cuadrático medio (MSE)**: `MSE = (1/n) Σ (y − y\')²`. Elevar al cuadrado castiga mucho más los errores grandes. El **gradiente** es el vector de derivadas parciales de la pérdida respecto a cada parámetro: indica en qué dirección sube la pérdida, así que se avanza en la dirección contraria: `w ← w − η · ∂L/∂w`, donde `η` es la tasa de aprendizaje. Con mini-batches se llama **descenso de gradiente estocástico (SGD)**; optimizadores como **Adam** adaptan el paso por parámetro.',
      },
      {
        h: '¿Cómo sé si un clasificador es bueno?',
        p: 'Para clasificación, “acertó el 95%” puede engañar. Imagina un detector de fraude donde solo 1 de cada 100 compras es fraude: un modelo que **siempre** dice “no es fraude” acierta el 99%… y no detecta ningún fraude. Por eso se miran varias métricas:\n\n• **Exactitud** (*accuracy*): de todas las respuestas, cuántas fueron correctas.\n• **Precisión** (*precision*): de lo que marqué como positivo, **cuánto lo era de verdad**. Importa cuando un falso positivo es caro (bloquear la tarjeta de un cliente honesto).\n• **Recall** (sensibilidad): de todos los positivos reales, **cuántos encontré**. Importa cuando dejar pasar uno es grave (no detectar una enfermedad).\n\nEl modelo suele dar una **probabilidad** y tú eliges un **umbral** (ej.: “si es mayor a 0.8, es spam”). Subir el umbral suele aumentar la precisión y bajar el recall.',
        example: 'Un filtro de spam marca 10 correos como spam y 8 lo eran: **precisión = 8/10 = 80%**. Si en total había 16 spams y encontró 8: **recall = 8/16 = 50%**.',
        deep: 'La **matriz de confusión** cuenta verdaderos positivos (TP), falsos positivos (FP), verdaderos negativos (TN) y falsos negativos (FN). **Precision = TP / (TP + FP)**, **Recall = TP / (TP + FN)**, **Accuracy = (TP + TN) / total**. El **F1** es la media armónica de precisión y recall. La **regresión logística** produce probabilidades entre 0 y 1 con la función sigmoide; la curva **ROC** y su área (**AUC**) resumen el comportamiento del modelo en todos los umbrales posibles.',
      },
      {
        h: 'El objetivo real: generalizar',
        p: 'Un buen modelo funciona con **datos que nunca vio**. A eso se le llama **generalizar**. Para comprobarlo, los datos se dividen en tres grupos:\n\n• **Entrenamiento** (~70–80%): para aprender.\n• **Validación** (~10–15%): para ajustar hiperparámetros y decidir cuándo parar.\n• **Prueba** (*test*, ~10–15%): para la evaluación final, con datos que el modelo nunca tocó.\n\nEl gran enemigo es el **sobreajuste** (*overfitting*): el modelo **memoriza** el entrenamiento —como un alumno que se aprende las respuestas del examen de práctica— y falla con datos nuevos. Se nota cuando la exactitud en entrenamiento es muy alta y en validación es mucho más baja. Se combate con **más datos y más variados**, modelos más simples, **regularización** o deteniendo el entrenamiento a tiempo (*early stopping*).',
        warn: 'La calidad de los datos importa más que la cantidad. Datos mal etiquetados, duplicados o que no representan a tus usuarios reales producen modelos malos, sin importar qué tan sofisticado sea el algoritmo.',
        deep: 'Lo contrario es el **subajuste** (*underfitting*): el modelo es demasiado simple y falla incluso en entrenamiento. La **regularización** L1/L2 penaliza pesos grandes en la pérdida; el **dropout** apaga neuronas al azar durante el entrenamiento. El *early stopping* detiene cuando la pérdida de validación deja de bajar. Cuida la **fuga de datos** (*data leakage*): que información del conjunto de prueba se cuele al entrenamiento infla las métricas artificialmente.',
      },
    ],
    summary: [
      'Entrenar = predecir → medir el error → ajustar → repetir.',
      '**Features** son las pistas; **label**, la respuesta; **parámetros**, las perillas que se ajustan.',
      'La **pérdida** mide el error; el **descenso de gradiente** la reduce paso a paso; la **tasa de aprendizaje** es el tamaño del paso.',
      'En clasificación mira **precisión** y **recall**, no solo la exactitud.',
      'El objetivo es **generalizar**; el **sobreajuste** es memorizar sin entender.',
    ],
    sources: [
      mlcc('crash-course/linear-regression', 'Linear regression'),
      mlcc('crash-course/classification', 'Classification'),
      mlcc('crash-course/overfitting', 'Datasets, generalization and overfitting'),
    ],
    lessons: [
      {
        title: 'Datos y pérdida',
        questions: [
          { t: 'order', q: 'Ordena el ciclo de entrenamiento.', lines: ['El modelo hace una predicción', 'Se compara con la respuesta real', 'Se ajustan los parámetros', 'Se repite muchas veces'], ex: 'Probar, medir, corregir, repetir.' },
          { t: 'mc', q: 'En un modelo que predice el rendimiento de un auto a partir de su peso, el peso del auto es…', opts: ['Una feature', 'La label', 'El sesgo', 'La pérdida'], a: 0, ex: 'Las features son las entradas; la label es la respuesta que queremos predecir.' },
          { t: 'mc', q: '¿Qué mide la función de pérdida?', opts: ['Qué tan lejos están las predicciones de los valores reales', 'La velocidad del modelo', 'Cuántos datos hay', 'El tamaño del archivo del modelo'], a: 0, ex: 'Entrenar = minimizar la pérdida.' },
          { t: 'mc', q: '¿Qué aprende el modelo durante el entrenamiento?', opts: ['Los parámetros (pesos y sesgo)', 'Los hiperparámetros', 'Las labels', 'El learning rate'], a: 0, ex: 'Los hiperparámetros los eliges tú; los parámetros los ajusta el entrenamiento.' },
          { t: 'tf', q: 'El MSE eleva los errores al cuadrado, así que castiga más los errores grandes.', a: true, ex: 'Un error de 10 aporta 100; uno de 1 aporta 1.' },
          { t: 'mc', q: '¿Qué pasa si la tasa de aprendizaje es demasiado alta?', opts: ['El entrenamiento puede oscilar o divergir', 'Siempre converge más rápido sin problemas', 'El modelo deja de usar datos', 'No tiene ningún efecto'], a: 0, ex: 'Pasos demasiado grandes “saltan” por encima del mínimo de la pérdida.' },
          { t: 'mc', q: '¿Qué es una época (epoch)?', opts: ['Una pasada completa por todos los datos de entrenamiento', 'Un solo ejemplo', 'Un tipo de red neuronal', 'El tiempo de inferencia'], a: 0, ex: 'Entrenar suele tomar varias épocas.' },
        ],
      },
      {
        title: 'Clasificación y generalización',
        questions: [
          { t: 'mc', q: 'Un detector de spam marca 10 correos como spam y 8 lo son. ¿Cuál es su precisión?', opts: ['80%', '8%', '10%', '125%'], a: 0, ex: 'Precisión = TP / (TP + FP) = 8 / 10.' },
          { t: 'mc', q: '¿Qué mide el recall?', opts: ['De todos los positivos reales, cuántos encontró el modelo', 'Qué tan rápido responde', 'El porcentaje de negativos', 'La pérdida promedio'], a: 0, ex: 'Recall = TP / (TP + FN).' },
          { t: 'tf', q: 'Si el 99% de los correos no son spam, un modelo que siempre responde “no spam” tiene 99% de exactitud y aun así es inútil.', a: true, ex: 'Por eso en datos desbalanceados se miran precision y recall.' },
          { t: 'mc', q: 'En un detector de enfermedades, ¿qué métrica suele importar más?', opts: ['Recall: no dejar pasar casos reales', 'Ninguna', 'El tamaño del modelo', 'La velocidad de descarga'], a: 0, ex: 'Un falso negativo (no detectar a un enfermo) es muy grave.' },
          { t: 'mc', q: '¿Qué es el sobreajuste (overfitting)?', opts: ['Memorizar el entrenamiento y fallar con datos nuevos', 'Entrenar muy poco', 'Usar demasiada memoria', 'Tener pocas features'], a: 0, ex: 'El modelo no generaliza.' },
          { t: 'mc', q: '¿Para qué sirve el conjunto de prueba (test)?', opts: ['Evaluar al final con datos que el modelo nunca vio', 'Entrenar más rápido', 'Elegir el learning rate', 'Etiquetar datos'], a: 0, ex: 'El conjunto de validación se usa para ajustar; el de prueba, para la evaluación final.' },
          { t: 'mc', q: '¿Cuál de estas técnicas ayuda a reducir el sobreajuste?', opts: ['Early stopping o regularización', 'Entrenar más épocas siempre', 'Quitar el conjunto de validación', 'Subir el learning rate al máximo'], a: 0, ex: 'Detenerse cuando la pérdida de validación empieza a subir evita memorizar.' },
        ],
      },
    ],
  },

  /* ===================== 3. REDES NEURONALES Y TERMINOLOGÍA ===================== */
  {
    id: 'ai-terms',
    module: M1,
    title: 'Redes neuronales, tokens y embeddings',
    subtitle: 'El vocabulario de los modelos modernos',
    icon: '🧠',
    color: '#FF6B9A',
    intro: 'Esta lectura traduce las palabras que más escucharás en IA: red neuronal, transformer, token, ventana de contexto, embedding, parámetros, fine-tuning y cuantización. Cada una empieza con una idea simple y termina con el detalle técnico.',
    glossary: [
      { term: 'Neurona (artificial)', def: 'Una pequeña operación matemática: recibe números, los combina con unos pesos y produce otro número.' },
      { term: 'Capa', def: 'Un grupo de neuronas que trabajan al mismo nivel. La salida de una capa es la entrada de la siguiente.' },
      { term: 'Función de activación', def: 'Una regla que decide cuánto “se activa” cada neurona. Permite que la red aprenda relaciones complejas (no solo líneas rectas).', ex: 'ReLU: si el número es negativo, devuelve 0.' },
      { term: 'Transformer', def: 'El tipo de red neuronal detrás de ChatGPT, Claude, Gemini y casi todos los LLM actuales (inventado en 2017).' },
      { term: 'Atención (attention)', def: 'El mecanismo del transformer para decidir en qué otras palabras fijarse al procesar cada palabra.' },
      { term: 'Token', def: 'Un pedacito de texto (palabra o parte de palabra) con el que trabaja un LLM.' },
      { term: 'Ventana de contexto', def: 'El máximo de tokens que un modelo puede considerar a la vez: tu mensaje, el historial y su respuesta.' },
      { term: 'Vector', def: 'Una lista de números, por ejemplo `[0.2, -1.3, 0.8]`. Sirve como “coordenadas” de algo.' },
      { term: 'Embedding', def: 'La representación de una palabra, frase o imagen como un vector, de modo que cosas con significado parecido quedan cerca.' },
      { term: 'Fine-tuning (ajuste fino)', def: 'Re-entrenar un poco un modelo ya entrenado con tus datos para especializarlo.' },
      { term: 'Cuantización', def: 'Guardar los números del modelo con menos precisión para que ocupe menos memoria y corra más rápido.' },
      { term: 'RAG', def: 'Retrieval-Augmented Generation: buscar documentos relevantes y dárselos al LLM para que responda con esa información.' },
    ],
    reading: [
      {
        h: 'Redes neuronales: capas de filtros',
        p: 'Una **red neuronal** es un modelo formado por muchas **neuronas artificiales** organizadas en **capas**. Cada neurona es una operación muy simple: recibe números, los multiplica por unos **pesos** (los parámetros que aprende), los suma y decide cuánto “activarse”.\n\nLa magia está en apilar capas. En una red que reconoce imágenes:\n\n• Las **primeras capas** detectan cosas simples: bordes y colores.\n• Las **intermedias** combinan eso en formas: círculos, ojos, orejas.\n• Las **últimas** reconocen objetos completos: “esto es un gato”.\n\nNadie programa qué detecta cada capa: lo aprenden durante el entrenamiento.',
        diagram: {
          kind: 'flow',
          steps: [
            { icon: '🖼️', t: 'Entrada', d: 'píxeles de la foto' },
            { icon: '📐', t: 'Capas iniciales', d: 'bordes y colores' },
            { icon: '👁️', t: 'Capas medias', d: 'ojos, orejas, formas' },
            { icon: '🐱', t: 'Salida', d: '“gato” 94%' },
          ],
          caption: 'Cada capa construye sobre lo que detectó la anterior.',
        },
        deep: 'Cada neurona calcula `a = f(Σ wᵢxᵢ + b)`, donde `f` es una **función de activación** no lineal como **ReLU** (`max(0, x)`). Sin esa no linealidad, por muchas capas que tuviera, la red seguiría siendo equivalente a un modelo lineal. Los gradientes para entrenarla se calculan con **backpropagation** (retropropagación), que aplica la regla de la cadena desde la salida hacia atrás. Para imágenes se usaron tradicionalmente **redes convolucionales (CNN)**; hoy también se usan *Vision Transformers*.',
      },
      {
        h: 'Transformers y atención',
        p: 'Los **transformers** son el tipo de red neuronal que hizo posibles los chatbots modernos. Se presentaron en 2017 en el artículo *“Attention Is All You Need”*.\n\nSu pieza clave es la **atención**: al procesar cada palabra, el modelo decide **en qué otras palabras fijarse**. En la frase “El perro no cruzó la calle porque **estaba** cansado”, la atención ayuda a entender que “estaba” se refiere al **perro**, no a la calle. Es como una linterna que ilumina las palabras relevantes para entender cada una.',
        example: 'En “Puse el pastel en el horno y **lo** saqué a los 30 minutos”, para entender “lo”, la atención apunta con fuerza a “pastel”.',
        deep: 'La **autoatención** calcula, para cada token, vectores *query*, *key* y *value*; la relevancia entre tokens es `softmax(QKᵀ/√d)·V`. Varias “cabezas” de atención en paralelo (*multi-head*) capturan distintos tipos de relación. A diferencia de las redes recurrentes (RNN/LSTM), procesa todos los tokens a la vez, lo que permite **entrenar en paralelo** en GPUs y capturar relaciones a larga distancia. Los LLM actuales son transformers **solo-decodificador** que generan de forma **autorregresiva** (un token a la vez, condicionado en los anteriores).',
      },
      {
        h: 'Tokens y ventana de contexto',
        p: 'Los LLM no leen palabras sino **tokens**: fragmentos de texto (una palabra, parte de una palabra o un signo). La palabra “desafortunadamente” podría dividirse en “des”, “afortunada” y “mente”.\n\nLa **ventana de contexto** es el máximo de tokens que el modelo puede considerar **a la vez**: tu prompt, el historial de la conversación, los documentos que le pases **y** su respuesta. Piensa en ella como su “memoria de trabajo”: si la conversación la rebasa, hay que recortar o resumir.\n\nPara apps importa porque las APIs en la nube **cobran por token** (de entrada y de salida) y porque más tokens = respuesta más lenta.',
        tip: 'Regla práctica: en inglés 1 token ≈ ¾ de palabra; en español suele haber algunos tokens más por palabra. Cada proveedor ofrece herramientas para contar tokens con exactitud.',
        deep: 'La tokenización usa algoritmos de subpalabras como **BPE** (*Byte-Pair Encoding*) o **SentencePiece**; cada modelo tiene su propio vocabulario (de decenas a cientos de miles de tokens). El costo de la atención crece con el cuadrado de la longitud de la secuencia en la versión básica, por eso las ventanas grandes son caras; técnicas como el **KV cache** evitan recalcular tokens anteriores al generar.',
      },
      {
        h: 'Embeddings: un mapa de significados',
        p: 'Un **embedding** representa algo (una palabra, una frase, una imagen) como un **vector**: una lista de números que funciona como sus **coordenadas en un mapa de significados**. Lo importante es que las cosas con significado parecido quedan **cerca**: “perro” cerca de “gato”, y lejos de “avión”.\n\nCon embeddings puedes:\n\n• **Búsqueda semántica**: buscar por significado, no por palabras exactas. Buscar “cómo cancelar” encuentra el artículo “Dar de baja tu suscripción”.\n• **Recomendaciones**: “productos parecidos a este”.\n• **RAG** (*Retrieval-Augmented Generation*, generación aumentada con recuperación): buscar los fragmentos más relevantes de tus documentos y dárselos al LLM para que responda con información real y actual.',
        code: 'import NaturalLanguage\n\nlet embedding = NLEmbedding.wordEmbedding(for: .spanish)!\nlet cerca = embedding.distance(between: "perro", and: "gato")\nlet lejos = embedding.distance(between: "perro", and: "avión")\nprint(cerca < lejos) // true',
        deep: 'Los embeddings suelen tener cientos o miles de dimensiones. La similitud se mide normalmente con la **similitud coseno** (el ángulo entre vectores). Para buscar entre millones de vectores se usan índices de **vecinos más cercanos aproximados** (ANN) en **bases de datos vectoriales**. En RAG el flujo es: dividir documentos en fragmentos (*chunking*) → calcular embeddings → guardarlos → al preguntar, calcular el embedding de la pregunta → recuperar los *k* más cercanos → incluirlos en el prompt.',
      },
      {
        h: 'Tamaño, fine-tuning y cuantización',
        p: 'El “tamaño” de un modelo se mide en **parámetros**: un modelo de **3B** tiene 3 mil millones (*billion* en inglés). Más parámetros suele significar más capacidad, pero también más memoria, más batería y respuestas más lentas. En un iPhone esto es crítico.\n\nDos técnicas clave para apps:\n\n• **Fine-tuning** (ajuste fino): tomar un modelo ya entrenado y re-entrenarlo un poco con **tus** datos para especializarlo (por ejemplo, que responda con el tono de tu marca). Es mucho más barato que entrenar desde cero. **LoRA** es una técnica popular que solo entrena una pequeña pieza extra llamada **adaptador**.\n• **Cuantización**: guardar cada parámetro con **menos bits** (menos decimales de precisión), como bajar la calidad de una foto para que pese menos. El modelo ocupa mucho menos y corre más rápido, perdiendo un poco de calidad.',
        code: '// Regla rápida: memoria de los pesos ≈ parámetros × bits ÷ 8\n// 3 mil millones de parámetros:\n// fp16 (16 bits): 3e9 × 2 bytes   ≈ 6 GB\n// int4 (4 bits):  3e9 × 0.5 bytes ≈ 1.5 GB',
        example: 'Un modelo de 3B en 16 bits (≈6 GB) no cabe cómodamente en la memoria de un iPhone; cuantizado a 4 bits (≈1.5 GB) sí puede correr. Por eso casi todos los modelos en el dispositivo están cuantizados.',
        deep: '**LoRA** (*Low-Rank Adaptation*) congela los pesos originales y entrena matrices de bajo rango `A·B` que se suman a las capas, reduciendo los parámetros entrenables a menos del 1%. Apple usa adaptadores de este tipo sobre su modelo base de Apple Intelligence. Además de la cuantización existen la **paletización** (agrupar pesos en una tabla de pocos valores) y la **poda** (*pruning*, eliminar pesos poco importantes). La memoria real en inferencia también incluye el **KV cache** y las activaciones, no solo los pesos.',
      },
    ],
    summary: [
      'Una **red neuronal** apila capas de neuronas: de lo simple (bordes) a lo complejo (objetos).',
      'Los **transformers** usan **atención** para fijarse en las palabras relevantes; son la base de los LLM.',
      'Los LLM leen **tokens**; la **ventana de contexto** es su memoria de trabajo y se paga por token.',
      'Un **embedding** es la posición de algo en un mapa de significados: base de la búsqueda semántica y de **RAG**.',
      '**Fine-tuning** especializa un modelo; **cuantización** lo encoge para que quepa en un teléfono.',
    ],
    sources: [
      mlcc('crash-course/neural-networks', 'Neural networks'),
      mlcc('crash-course/embeddings', 'Embeddings'),
      mlcc('crash-course/llm', 'Large language models'),
      link('Hugging Face · LLM Course', 'https://huggingface.co/learn/llm-course/chapter1/1'),
      link('Paper · Attention Is All You Need (2017)', 'https://arxiv.org/abs/1706.03762'),
    ],
    lessons: [
      {
        title: 'Redes neuronales',
        questions: [
          { t: 'mc', q: 'En una red que reconoce imágenes, ¿qué suelen detectar las primeras capas?', opts: ['Cosas simples como bordes y colores', 'El nombre del objeto', 'El precio de la foto', 'La ubicación GPS'], a: 0, ex: 'Las capas posteriores combinan eso en formas y objetos.' },
          { t: 'mc', q: '¿Para qué sirve la función de activación en una neurona?', opts: ['Añadir no linealidad para aprender relaciones complejas', 'Guardar los datos', 'Acelerar la descarga', 'Contar tokens'], a: 0, ex: 'Sin activaciones no lineales, la red se reduce a un modelo lineal.' },
          { t: 'mc', q: '¿Cuál es una función de activación muy usada?', opts: ['ReLU', 'JSON', 'SHA-256', 'TCP'], a: 0, ex: 'ReLU devuelve max(0, x).' },
          { t: 'mc', q: '¿Qué algoritmo calcula los gradientes para entrenar una red neuronal?', opts: ['Backpropagation', 'Bubble sort', 'Dijkstra', 'K-means'], a: 0, ex: 'Propaga el error desde la salida hacia atrás, capa por capa.' },
          { t: 'mc', q: '¿Cuál es la pieza clave de la arquitectura Transformer?', opts: ['El mecanismo de atención', 'Los árboles de decisión', 'Las tablas hash', 'La recursión de cola'], a: 0, ex: 'La atención permite ponderar la relevancia de cada token respecto a los demás.' },
          { t: 'tf', q: 'Los transformers se presentaron en el artículo “Attention Is All You Need” (2017).', a: true, ex: 'Es la base de los LLM actuales.' },
        ],
      },
      {
        title: 'Tokens, embeddings y cuantización',
        questions: [
          { t: 'mc', q: '¿Qué es un token para un LLM?', opts: ['Un fragmento de texto: una palabra, parte de ella o un signo', 'Siempre una oración completa', 'Una contraseña', 'Un píxel'], a: 0, ex: 'El texto se divide en tokens antes de entrar al modelo.' },
          { t: 'mc', q: '¿Qué es la ventana de contexto?', opts: ['El máximo de tokens que el modelo considera a la vez', 'El tamaño de la pantalla', 'El tiempo de respuesta', 'La cantidad de usuarios'], a: 0, ex: 'Incluye tu prompt, el historial y la respuesta.' },
          { t: 'mc', q: '¿Qué propiedad tienen los embeddings?', opts: ['Elementos con significado parecido quedan cerca en el espacio vectorial', 'Siempre ocupan 1 byte', 'Solo funcionan con números', 'No se pueden comparar'], a: 0, ex: 'Por eso sirven para búsqueda semántica y similitud.' },
          { t: 'mc', q: 'Buscas “cómo cancelar” y la app encuentra “Dar de baja tu suscripción”. ¿Qué técnica usa?', opts: ['Búsqueda semántica con embeddings', 'Búsqueda por palabra exacta', 'Ordenamiento alfabético', 'Cuantización'], a: 0, ex: 'Busca por significado, no por coincidencia de palabras.' },
          { t: 'mc', q: '¿Qué hace el fine-tuning?', opts: ['Ajusta un modelo preentrenado con datos propios para una tarea', 'Entrena un modelo desde cero', 'Comprime el modelo', 'Borra parámetros'], a: 0, ex: 'Aprovecha lo que el modelo ya sabe y lo especializa.' },
          { t: 'mc', q: 'Aproximadamente, ¿cuánta memoria ocupan los pesos de un modelo de 3 mil millones de parámetros cuantizado a 4 bits?', opts: ['≈1.5 GB', '≈6 GB', '≈12 GB', '≈150 MB'], a: 0, ex: '3e9 × 4 bits ÷ 8 = 1.5e9 bytes.' },
          { t: 'tf', q: 'Cuantizar un modelo reduce su tamaño y suele hacerlo más rápido, a cambio de algo de calidad.', a: true, ex: 'Es un compromiso clave para correr modelos en móviles.' },
          { t: 'mc', q: '¿Qué es LoRA?', opts: ['Una técnica de fine-tuning que entrena pocos parámetros extra (adaptador)', 'Un formato de imagen', 'Un protocolo de red', 'Un tipo de token'], a: 0, ex: 'Low-Rank Adaptation: ajusta el modelo de forma barata.' },
        ],
      },
    ],
  },

  /* ===================== 4. NUBE VS DISPOSITIVO ===================== */
  {
    id: 'ai-mobile',
    module: M1,
    title: 'IA en la nube vs en el dispositivo',
    subtitle: 'Dónde corre la IA de tu app y por qué importa',
    icon: '📲',
    color: '#34C759',
    intro: 'Antes de escribir código hay que decidir **dónde** va a correr la IA: en servidores en internet o dentro del iPhone. Esta decisión afecta la privacidad, el costo, la velocidad y qué tan potente puede ser tu función.',
    glossary: [
      { term: 'Nube / servidor', def: 'Computadoras de una empresa, accesibles por internet, que ejecutan el modelo y devuelven la respuesta.' },
      { term: 'API', def: 'La “ventanilla” por la que tu app envía una solicitud a un servicio y recibe la respuesta.' },
      { term: 'On-device (en el dispositivo)', def: 'El modelo corre dentro del iPhone; los datos no salen.' },
      { term: 'CPU, GPU y Neural Engine', def: 'Los tres tipos de procesador del iPhone. La **CPU** es el cerebro general; la **GPU**, especialista en gráficos y cálculos en paralelo; el **Neural Engine**, un chip dedicado a redes neuronales que es muy rápido y ahorra batería.' },
      { term: 'Latencia', def: 'El tiempo que pasa entre pedir algo y recibir la respuesta.' },
      { term: 'RAM (memoria)', def: 'La memoria de trabajo del teléfono. Un modelo debe caber en ella para poder usarse.' },
      { term: 'Thermal throttling', def: 'Cuando el teléfono se calienta y el sistema baja su velocidad para protegerse.' },
      { term: 'Private Cloud Compute (PCC)', def: 'Servidores de Apple diseñados para ejecutar modelos más grandes sin guardar ni ver tus datos.' },
    ],
    reading: [
      {
        h: 'Dos formas de agregar IA a una app',
        p: '1. **En la nube**: la app envía los datos por internet a un servidor (OpenAI, Anthropic, Google y otros) mediante una **API**. El servidor ejecuta un modelo enorme y devuelve la respuesta.\n2. **En el dispositivo** (*on-device*): el modelo vive dentro de la app o del sistema y corre en el iPhone usando su **CPU**, **GPU** y **Neural Engine** (un chip especializado en redes neuronales).\n\nMuchas apps combinan ambas.',
        example: 'Llamar a la nube es como **llamar a un experto por teléfono**: sabe muchísimo, pero necesitas señal, tarda en contestar y le cuentas tus datos. Usar IA en el dispositivo es como **tener una enciclopedia en casa**: más pequeña, pero inmediata, privada y funciona sin internet.',
      },
      {
        h: 'Ventajas y desventajas de cada enfoque',
        p: 'La **nube** ofrece los modelos más capaces y no depende del hardware del usuario, pero requiere conexión, **cuesta por cada uso** (por token), añade **latencia** (el viaje de ida y vuelta por internet) y los datos **salen del dispositivo**, lo que exige el consentimiento del usuario.\n\nEn el **dispositivo** obtienes **privacidad** (los datos no salen), **funcionamiento sin conexión**, **latencia baja y predecible** y **costo cero por uso** de servidor. A cambio, los modelos son más pequeños y dependes de que el teléfono del usuario sea compatible.',
        diagram: {
          kind: 'compare',
          left: '☁️ En la nube',
          right: '📱 En el dispositivo',
          rows: [
            ['Modelos enormes y potentes', 'Modelos pequeños y eficientes'],
            ['Necesita internet 📶', 'Funciona sin conexión ✈️'],
            ['Los datos salen del teléfono', 'Los datos se quedan ahí 🔒'],
            ['Cuesta por uso 💸', 'Sin costo de servidor'],
            ['Latencia de red ⏳', 'Respuesta rápida ⚡'],
          ],
          caption: 'Cada opción tiene ventajas; muchas apps combinan las dos.',
        },
      },
      {
        h: 'Restricciones del hardware móvil',
        p: 'Correr IA en un teléfono tiene límites reales:\n\n• **Memoria (RAM)**: el modelo tiene que caber en la memoria de trabajo junto con tu app y el sistema. Si no cabe, iOS puede cerrar tu app.\n• **Batería**: la inferencia pesada consume energía.\n• **Temperatura**: si el teléfono se calienta, el sistema reduce su velocidad (*thermal throttling*) y todo se vuelve más lento.\n• **Tamaño de descarga**: un modelo de 2 GB dentro de la app hace que muchos usuarios no la descarguen; suele bajarse bajo demanda.\n• **Compatibilidad**: no todos los iPhone tienen las mismas capacidades. Apple Intelligence, por ejemplo, solo está disponible en dispositivos compatibles y con la función activada, así que tu app debe **comprobar la disponibilidad** y ofrecer una alternativa.',
        deep: 'Usa Instruments (plantillas *Core ML*, *Allocations* y *Thermal State*) para medir. `ProcessInfo.processInfo.thermalState` te avisa del estado térmico para degradar la función (menos fotogramas, modelo más pequeño). Con Core ML puedes elegir `computeUnits` para priorizar el Neural Engine, que suele ser el más eficiente en energía.',
      },
      {
        h: 'Enfoques híbridos y Private Cloud Compute',
        p: 'Un patrón común es **híbrido**: tareas ligeras en el dispositivo (clasificar, extraer datos, resumir textos cortos) y tareas complejas en la nube (razonar sobre documentos largos, generar contenido extenso).\n\nApple añade un punto intermedio: **Private Cloud Compute (PCC)**, servidores de Apple que ejecutan modelos más grandes con garantías de privacidad: los datos se usan solo para atender la solicitud, no se almacenan y ni Apple puede verlos.',
        example: 'Una app de notas: el **resumen** de una nota corta se hace en el dispositivo (instantáneo y privado); “**crea un plan de estudio** a partir de mis 50 notas del semestre” se envía a un modelo más grande.',
        deep: 'Decide con una matriz: **sensibilidad de los datos** (¿salud, finanzas?), **complejidad** de la tarea, **frecuencia** de uso (costo acumulado por token), necesidad de **funcionar offline** y **dispositivos mínimos** que soportas. Diseña una interfaz de servicio (`protocol`) para poder cambiar entre proveedor local y remoto sin tocar la UI; lo verás en el Módulo 5.',
      },
    ],
    summary: [
      '**Nube**: modelos más potentes, pero con costo, latencia, dependencia de la red y datos que salen.',
      '**Dispositivo**: privacidad, offline, rápido y gratis por uso, con modelos más pequeños.',
      'En el teléfono mandan la **RAM**, la **batería**, la **temperatura** y la **compatibilidad**.',
      'Lo común es un enfoque **híbrido**; Apple ofrece **Private Cloud Compute** como punto intermedio.',
    ],
    sources: [
      link('Apple · Machine Learning', 'https://developer.apple.com/machine-learning/'),
      link('Apple · Apple Intelligence (developer)', 'https://developer.apple.com/apple-intelligence/'),
      link('Apple Security · Private Cloud Compute', 'https://security.apple.com/blog/private-cloud-compute/'),
      apple('foundationmodels', 'Foundation Models'),
    ],
    lessons: [
      {
        title: 'Nube vs local',
        questions: [
          { t: 'mc', q: '¿Cuál es una ventaja clave de la IA en el dispositivo?', opts: ['Los datos del usuario no salen del iPhone', 'Siempre usa modelos más grandes que la nube', 'No consume batería', 'No necesita memoria'], a: 0, ex: 'La privacidad es uno de los mayores beneficios del procesamiento local.' },
          { t: 'mc', q: '¿Qué chip de Apple silicon está especializado en operaciones de redes neuronales?', opts: ['Neural Engine', 'Secure Enclave', 'Modem', 'Taptic Engine'], a: 0, ex: 'Core ML y Core AI pueden distribuir el trabajo entre CPU, GPU y Neural Engine.' },
          { t: 'mc', q: '¿Qué es la **latencia**?', opts: ['El tiempo entre pedir algo y recibir la respuesta', 'El tamaño del modelo', 'El precio por token', 'La batería restante'], a: 0, ex: 'En la nube se suma el viaje por internet.' },
          { t: 'tf', q: 'Una función de IA que corre en el dispositivo puede funcionar sin conexión a internet.', a: true, ex: 'No depende de un servidor.' },
          { t: 'mc', q: '¿Cuál es una desventaja típica de las APIs de LLM en la nube?', opts: ['Costo por token y dependencia de la red', 'No pueden generar texto', 'Solo funcionan en Android', 'No admiten JSON'], a: 0, ex: 'Cada llamada cuesta y requiere conexión.' },
          { t: 'mc', q: 'Tu app usa un modelo pesado durante varios minutos y el iPhone se calienta. ¿Qué puede pasar?', opts: ['El sistema reduce el rendimiento (thermal throttling)', 'El modelo se vuelve más preciso', 'La batería se carga', 'Nada'], a: 0, ex: 'La temperatura es una restricción real en móviles.' },
          { t: 'tf', q: 'La IA en el dispositivo tiene latencia literalmente cero.', a: false, ex: 'Evita el viaje por red, pero la inferencia toma tiempo; la latencia es baja y predecible, no cero.' },
        ],
      },
      {
        title: 'Estrategia híbrida',
        questions: [
          { t: 'mc', q: '¿Qué debe hacer tu app si Apple Intelligence no está disponible en el dispositivo?', opts: ['Comprobar la disponibilidad y ofrecer una alternativa', 'Fallar', 'Pedir al usuario cambiar de iPhone', 'Ignorarlo'], a: 0, ex: 'La disponibilidad depende del dispositivo, de la configuración y de si el modelo está listo.' },
          { t: 'mc', q: '¿Qué es Private Cloud Compute?', opts: ['Servidores de Apple que ejecutan modelos más grandes con garantías de privacidad', 'Un disco en iCloud', 'Una API de OpenAI', 'Un simulador de Xcode'], a: 0, ex: 'Extiende Apple Intelligence a la nube manteniendo la privacidad.' },
          { t: 'mc', q: '¿Qué tarea es buena candidata para hacerse en el dispositivo?', opts: ['Clasificar el sentimiento de una reseña corta', 'Entrenar un LLM de 70 mil millones de parámetros', 'Analizar millones de documentos a la vez', 'Generar un video largo en alta resolución'], a: 0, ex: 'Las tareas ligeras y frecuentes encajan bien en el dispositivo.' },
          { t: 'tf', q: 'Enviar datos personales a una IA de terceros puede requerir consentimiento explícito del usuario en la App Store.', a: true, ex: 'La guía 5.1.2(i) lo exige; lo verás en el Módulo 5.' },
          { t: 'mc', q: '¿Qué conviene considerar sobre el tamaño del modelo en una app?', opts: ['Afecta la descarga, la memoria y el tiempo de carga', 'No importa', 'Solo importa en Mac', 'Solo afecta el ícono'], a: 0, ex: 'Modelos grandes suelen descargarse bajo demanda en lugar de incluirse en la app.' },
        ],
      },
    ],
  },
]
