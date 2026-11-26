// Curso de IA · Módulo 0: IA desde cero (sin tecnicismos)
// Pensado para cualquier persona, sepa o no programar. Cada término nuevo se explica
// con palabras simples y un ejemplo de la vida diaria antes de usarlo.
// Fuentes: Google Machine Learning Crash Course, Elements of AI (Universidad de Helsinki),
// Apple Intelligence y guías de uso responsable de IA de Anthropic, OpenAI y NIST.
import { mlcc, link } from '../sources.js'

const M0 = 'Módulo 0 · IA desde cero (sin tecnicismos)'

const elementsOfAI = link('Elements of AI · Curso gratuito (Universidad de Helsinki)', 'https://www.elementsofai.com/es/')

export const module0 = [
  /* ===================== 0.1 LA IA EN TU DÍA A DÍA ===================== */
  {
    id: 'ai-zero-everyday',
    module: M0,
    title: 'La IA en tu día a día',
    subtitle: 'Qué es (y qué no es) la inteligencia artificial',
    icon: '🌱',
    color: '#22C55E',
    intro: 'No necesitas saber programar ni matemáticas para este módulo. Aquí vas a entender, con ejemplos de todos los días, qué es la inteligencia artificial, dónde ya la usas sin darte cuenta y qué cosas puede y no puede hacer. Cada palabra nueva viene explicada.',
    glossary: [
      { term: 'Inteligencia artificial (IA)', def: 'Programas que hacen tareas que normalmente requieren inteligencia humana: reconocer una cara, entender una frase, recomendar una canción.', ex: 'Face ID reconoce tu cara para desbloquear el iPhone.' },
      { term: 'Programa / software', def: 'Una lista de instrucciones que sigue una computadora o un teléfono. Una app es un programa.', ex: 'La app de Calculadora sigue instrucciones para sumar.' },
      { term: 'Algoritmo', def: 'Una receta paso a paso para resolver un problema. Las computadoras siguen algoritmos al pie de la letra.', ex: 'Una receta de pastel: “mezcla, hornea 30 minutos, deja enfriar”.' },
      { term: 'Datos', def: 'Información que la computadora puede guardar y usar: fotos, textos, números, audios, clics.', ex: 'Tus canciones escuchadas en Spotify son datos.' },
      { term: 'Patrón', def: 'Algo que se repite y permite adivinar lo que viene.', ex: 'Si cada viernes pides pizza, el patrón es “viernes = pizza”.' },
      { term: 'Asistente de IA / chatbot', def: 'Un programa con el que conversas escribiendo o hablando, como ChatGPT, Claude, Gemini o Siri.' },
    ],
    reading: [
      {
        h: 'Ya usas IA todos los días',
        p: 'Aunque no lo notes, la inteligencia artificial está en muchas cosas que usas a diario:\n\n• **Face ID** reconoce tu cara aunque tengas lentes, barba o poca luz.\n• El **teclado** del teléfono corrige tus errores y sugiere la siguiente palabra.\n• **Spotify, Netflix o YouTube** te recomiendan lo que probablemente te gustará.\n• **Google Maps** calcula cuánto tráfico habrá y cuánto tardarás.\n• Tu **correo** manda el spam (correo basura) a una carpeta aparte.\n• La app de **Fotos** te deja buscar “perro” o “playa” y encuentra esas fotos sin que las hayas etiquetado.',
        diagram: {
          kind: 'compare',
          left: '📱 Lo que usas',
          right: '🤖 Lo que hace la IA',
          rows: [
            ['Face ID', 'Reconoce tu cara'],
            ['Teclado', 'Adivina la siguiente palabra'],
            ['Netflix / Spotify', 'Adivina qué te va a gustar'],
            ['Google Maps', 'Predice el tráfico'],
            ['Fotos', 'Reconoce qué hay en cada imagen'],
          ],
          caption: 'La IA casi siempre hace lo mismo: reconocer algo o adivinar lo que sigue.',
        },
      },
      {
        h: '¿Qué es, entonces, la inteligencia artificial?',
        p: 'La **inteligencia artificial (IA)** es el nombre general para programas que hacen tareas que, hasta hace poco, solo podía hacer una persona: **reconocer** (una cara, una voz, un objeto), **entender** (qué quiere decir una frase), **decidir** (qué te recomiendo) o **crear** (escribir un texto, dibujar una imagen).\n\nLa palabra “inteligencia” puede confundir. La IA **no piensa ni siente** como una persona: es un programa muy bueno para encontrar **patrones** en enormes cantidades de **datos** y usarlos para adivinar con mucha precisión.',
        example: 'Si ves mil fotos de gatos, aprendes que tienen orejas puntiagudas, bigotes y ojos grandes. La IA hace algo parecido, pero con millones de fotos y usando números en lugar de “intuición”.',
      },
      {
        h: 'Programa normal vs programa con IA',
        p: 'Un **programa normal** sigue reglas que una persona escribió una por una. Por ejemplo, una calculadora: “si presionan +, suma los dos números”. Funciona perfecto cuando las reglas son claras.\n\nPero hay problemas donde es casi imposible escribir las reglas. ¿Cómo describirías, regla por regla, cómo reconocer la cara de tu mamá? ¿Distancia entre ojos? ¿Forma de la nariz? ¿Y si está de perfil o con sombrero? Para esto se usa IA: en lugar de escribir las reglas, se le dan **muchos ejemplos** y el programa **descubre las reglas solo**.',
        diagram: {
          kind: 'compare',
          left: '📏 Programa normal',
          right: '🧠 Programa con IA',
          rows: [
            ['Una persona escribe las reglas', 'El programa aprende las reglas con ejemplos'],
            ['Siempre da la misma respuesta', 'Da la respuesta más probable'],
            ['Ideal para cosas exactas (sumar, cobrar)', 'Ideal para cosas difusas (caras, voz, idioma)'],
            ['Si no hay regla, falla', 'Puede manejar casos que nunca vio… y a veces se equivoca'],
          ],
          caption: 'Ninguno es mejor: cada uno sirve para un tipo de problema.',
        },
      },
      {
        h: 'Lo que la IA NO es',
        p: 'Hay muchas ideas de películas que no son reales. La IA de hoy:\n\n• **No tiene conciencia** ni sentimientos, aunque escriba “me alegra ayudarte”.\n• **No sabe todo**: solo sabe lo que aprendió de sus datos, y esos datos pueden estar incompletos o ser viejos.\n• **No siempre tiene la razón**: da la respuesta más probable, no necesariamente la correcta.\n• **No es una sola cosa**: el programa que reconoce tu cara no sabe escribir poemas, y el que escribe poemas no sabe manejar un auto.',
        warn: 'Que una IA hable con seguridad no significa que esté en lo correcto. Más adelante verás por qué a veces “inventa” cosas.',
      },
      {
        h: '¿Por qué ahora todos hablan de IA?',
        p: 'La idea de la IA existe desde los años 50, pero en los últimos años se juntaron tres cosas:\n\n1. **Muchísimos datos**: internet tiene miles de millones de textos, fotos y videos para aprender.\n2. **Computadoras mucho más potentes**: chips especiales que hacen millones de cálculos a la vez (tu iPhone tiene uno, el **Neural Engine**).\n3. **Mejores técnicas**: en 2017 se inventó una forma de construir modelos de lenguaje (llamada *Transformer*) que hizo posible ChatGPT y similares.\n\nPor eso hoy existen asistentes que conversan, resumen documentos, traducen y escriben código.',
        tip: 'No te preocupes por la palabra *Transformer*: la verás explicada con calma en el Módulo 1. Por ahora basta saber que fue el invento que hizo posible los chatbots modernos.',
      },
    ],
    summary: [
      'La **IA** son programas que reconocen, entienden, deciden o crean cosas que antes solo hacía una persona.',
      'Ya la usas: Face ID, teclado, recomendaciones, mapas, spam, búsqueda en Fotos.',
      'Un programa normal sigue **reglas escritas**; un programa con IA **aprende de ejemplos**.',
      'La IA **no piensa ni siente**: encuentra patrones y adivina la respuesta más probable, y puede equivocarse.',
    ],
    sources: [elementsOfAI, mlcc('intro-to-ml', 'Introduction to Machine Learning'), link('Apple · Apple Intelligence', 'https://www.apple.com/apple-intelligence/')],
    lessons: [
      {
        title: 'IA a tu alrededor',
        questions: [
          { t: 'mc', q: '¿Cuál de estos es un ejemplo de IA que usas a diario?', opts: ['Face ID reconociendo tu cara', 'Una linterna', 'El botón de volumen', 'Un reloj de pared'], a: 0, ex: 'Face ID aprendió a reconocer tu cara aunque cambie la luz o lleves lentes.' },
          { t: 'mc', q: 'Netflix te recomienda una serie. ¿Qué está haciendo la IA?', opts: ['Adivinar qué te gustará según lo que ya viste', 'Leer tu mente', 'Elegir al azar', 'Preguntarle a un empleado'], a: 0, ex: 'Busca patrones en lo que viste tú y personas con gustos parecidos.' },
          { t: 'tf', q: 'La IA siente emociones cuando te responde con amabilidad.', a: false, ex: 'Escribe frases amables porque aprendió que así se habla, pero no siente nada.' },
          { t: 'mc', q: '¿Qué es un **patrón**?', opts: ['Algo que se repite y ayuda a adivinar lo que sigue', 'Un tipo de computadora', 'Un error del programa', 'Una contraseña'], a: 0, ex: 'Ejemplo: “cada viernes pido pizza” es un patrón.' },
          { t: 'mc', q: 'En palabras simples, ¿qué es un **algoritmo**?', opts: ['Una receta paso a paso para resolver un problema', 'Un robot', 'Un virus', 'Una red social'], a: 0, ex: 'Como una receta de cocina: pasos claros que se siguen en orden.' },
          { t: 'tf', q: 'La app de Fotos puede encontrar tus fotos de “playa” aunque nunca las hayas etiquetado.', a: true, ex: 'Usa IA para reconocer qué hay en cada imagen.' },
        ],
      },
      {
        title: 'Reglas vs aprendizaje',
        questions: [
          { t: 'mc', q: '¿Cuál es la gran diferencia entre un programa normal y uno con IA?', opts: ['El normal sigue reglas escritas; el de IA aprende de ejemplos', 'El de IA no usa electricidad', 'El normal es siempre peor', 'No hay ninguna diferencia'], a: 0, ex: 'Con IA no escribes las reglas: el programa las descubre viendo ejemplos.' },
          { t: 'mc', q: '¿Para qué tarea conviene más un programa normal (con reglas)?', opts: ['Calcular el total de una compra', 'Reconocer la voz de una persona', 'Saber si una foto tiene un perro', 'Traducir una conversación'], a: 0, ex: 'Sumar precios tiene reglas exactas; no necesita IA.' },
          { t: 'mc', q: '¿Por qué es difícil reconocer caras con reglas escritas a mano?', opts: ['Hay demasiadas variaciones: luz, ángulo, lentes, edad', 'Porque las caras no tienen forma', 'Porque es ilegal', 'Porque las cámaras no ven caras'], a: 0, ex: 'Por eso se le dan muchos ejemplos y el programa aprende solo.' },
          { t: 'tf', q: 'Una IA siempre da la respuesta correcta.', a: false, ex: 'Da la respuesta más probable según lo que aprendió; puede equivocarse.' },
          { t: 'mc', q: '¿Cuál de estas NO es una razón del auge actual de la IA?', opts: ['Las computadoras dejaron de usar internet', 'Hay muchísimos datos', 'Hay chips mucho más potentes', 'Se inventaron mejores técnicas'], a: 0, ex: 'Datos + potencia de cálculo + mejores técnicas explican el auge.' },
          { t: 'order', q: 'Ordena de lo más simple a lo más “inteligente”.', lines: ['Una calculadora (solo reglas)', 'El corrector del teclado (adivina palabras)', 'Un asistente que conversa y resume textos'], ex: 'Mientras más difusa es la tarea, más se apoya en IA.' },
        ],
      },
    ],
  },

  /* ===================== 0.2 ¿CÓMO APRENDE UNA MÁQUINA? ===================== */
  {
    id: 'ai-zero-learn',
    module: M0,
    title: '¿Cómo aprende una máquina?',
    subtitle: 'Ejemplos, modelos y predicciones',
    icon: '🧒',
    color: '#0EA5E9',
    intro: 'La pregunta clave de este curso: ¿cómo puede “aprender” un programa? Lo vas a entender comparándolo con cómo aprende un niño. Al final sabrás qué significan **datos**, **modelo**, **entrenamiento** y **predicción**, las cuatro palabras que más vas a escuchar.',
    glossary: [
      { term: 'Machine Learning (aprendizaje automático)', def: 'La forma más común de hacer IA: en lugar de escribir reglas, se le muestran ejemplos al programa para que aprenda solo.', ex: 'Mostrarle 10,000 fotos de perros y gatos para que aprenda a distinguirlos.' },
      { term: 'Ejemplo (dato de entrenamiento)', def: 'Un caso con su respuesta correcta que se usa para enseñar.', ex: 'Una foto de un gato con la etiqueta “gato”.' },
      { term: 'Etiqueta', def: 'La respuesta correcta de un ejemplo.', ex: '“spam” o “no spam” para un correo.' },
      { term: 'Modelo', def: 'El resultado del aprendizaje: un archivo con todo lo que el programa aprendió. Es lo que después se usa para responder.', ex: 'Como el “cerebro entrenado” que reconoce gatos.' },
      { term: 'Entrenamiento', def: 'El proceso de aprender a partir de los ejemplos. Es lento y se hace una vez (o pocas veces).', ex: 'Estudiar para un examen.' },
      { term: 'Predicción (o inferencia)', def: 'Usar el modelo ya entrenado para responder sobre algo nuevo.', ex: 'Contestar el examen: “esta foto nueva es un gato”.' },
      { term: 'Probabilidad / confianza', def: 'Qué tan seguro está el modelo de su respuesta, normalmente en porcentaje.', ex: '“Es un gato (92%)”.' },
    ],
    reading: [
      {
        h: 'Aprender como un niño',
        p: 'Piensa cómo aprende un niño qué es un perro. Nadie le da una definición (“mamífero de cuatro patas de la familia de los cánidos…”). Simplemente ve muchos perros y alguien le dice: “mira, un perro”. Después de ver suficientes, reconoce perros que **nunca había visto**, aunque sean de otra raza o color.\n\nEl **Machine Learning** (en español, *aprendizaje automático*) funciona igual: se le muestran al programa **muchos ejemplos con su respuesta** y él encuentra lo que tienen en común.',
        diagram: {
          kind: 'flow',
          steps: [
            { icon: '🖼️', t: 'Muchos ejemplos', d: 'fotos con su etiqueta: “perro”, “gato”' },
            { icon: '🧠', t: 'Aprende', d: 'encuentra lo que tienen en común' },
            { icon: '❓', t: 'Foto nueva', d: 'que nunca vio' },
            { icon: '✅', t: 'Responde', d: '“es un perro (95%)”' },
          ],
          arrows: ['entrenamiento', 'listo', 'predicción'],
          caption: 'El ciclo completo del aprendizaje automático.',
        },
      },
      {
        h: 'Los ingredientes: datos y etiquetas',
        p: 'Para enseñar se necesitan **datos**: los ejemplos. Cuando cada ejemplo trae su respuesta correcta, esa respuesta se llama **etiqueta**.\n\n• Para un detector de spam: miles de correos, cada uno etiquetado “spam” o “no spam”.\n• Para estimar el precio de una casa: muchas casas con sus metros, recámaras, colonia… y la etiqueta es el **precio real** al que se vendieron.\n• Para reconocer frutas: fotos de manzanas, plátanos y naranjas, cada una con el nombre de la fruta.\n\nMientras **más y mejores** ejemplos, mejor aprende. Si los ejemplos están mal etiquetados o son muy pocos, el modelo aprende mal.',
        example: 'Si a un niño le enseñas solo perros chihuahua, puede que no reconozca a un gran danés como perro. Con la IA pasa lo mismo: necesita ejemplos **variados**.',
      },
      {
        h: 'El modelo: lo que queda después de aprender',
        p: 'Cuando el programa termina de aprender, el resultado se guarda en un archivo llamado **modelo**. Piensa en él como el **“cerebro entrenado”**: ya no necesita ver los ejemplos originales, porque guardó lo importante que aprendió de ellos.\n\nEse modelo es lo que una app usa. Por ejemplo, una app para identificar plantas trae dentro un modelo que aprendió de miles de fotos de plantas. Cuando tomas una foto, la app se la pasa al modelo y él responde.',
        tip: 'En el resto del curso, cuando leas “modelo”, piensa en “el archivo que aprendió algo y ahora sabe responder”.',
      },
      {
        h: 'Entrenar vs usar: estudiar vs contestar el examen',
        p: 'Hay dos momentos muy distintos:\n\n• **Entrenamiento** = **estudiar**. Es lento, se hace pocas veces y requiere computadoras potentes (a veces semanas en miles de computadoras).\n• **Predicción**, también llamada **inferencia** = **contestar el examen**. Es rápido (fracciones de segundo) y se hace cada vez que alguien usa la app.\n\nCuando usas Face ID, tu iPhone no está “estudiando” tu cara cada vez: ya la aprendió al configurarlo. Al desbloquear, solo **predice**: “¿esta cara es la del dueño?”.',
        diagram: {
          kind: 'compare',
          left: '📚 Entrenamiento (estudiar)',
          right: '📝 Predicción / inferencia (examen)',
          rows: [
            ['Lento: minutos, días o semanas', 'Rápido: milisegundos'],
            ['Pocas veces', 'Millones de veces'],
            ['Necesita muchos datos', 'Necesita un solo caso nuevo'],
            ['Normalmente en computadoras grandes', 'Puede ser en tu teléfono'],
          ],
          caption: 'Como desarrollador de apps, casi siempre harás la parte de la derecha.',
        },
      },
      {
        h: 'Las respuestas de la IA son probabilidades',
        p: 'Un modelo casi nunca responde “sí” o “no” con certeza total. Responde con una **probabilidad** (qué tan seguro está): “es un gato, con 92% de confianza”. Por eso puede equivocarse, sobre todo con casos raros o diferentes a los que vio al aprender.\n\nAlgunas formas comunes de equivocarse:\n\n• **Memorizar en vez de aprender**: como el alumno que se aprende las respuestas del examen de práctica pero no entiende el tema. Funciona con lo que ya vio y falla con lo nuevo (en lenguaje técnico se llama *sobreajuste*).\n• **Sesgo**: si los ejemplos no representan a todos, el modelo funciona peor con quienes faltaron. Un reconocedor de voz entrenado casi solo con voces de un país puede entender peor otros acentos.',
        warn: 'Una app responsable no trata la respuesta de la IA como verdad absoluta: muestra la confianza, permite corregir o pide confirmación cuando importa.',
      },
      {
        h: 'Tres formas de aprender (sin tecnicismos)',
        p: '1. **Con respuestas** (aprendizaje *supervisado*): cada ejemplo trae su etiqueta. Es el más común. Ejemplo: fotos etiquetadas “perro” o “gato”.\n2. **Sin respuestas** (aprendizaje *no supervisado*): el programa busca grupos parecidos por sí mismo. Ejemplo: una tienda agrupa a sus clientes por hábitos de compra sin decirle cuáles grupos existen.\n3. **Por premios y castigos** (aprendizaje *por refuerzo*): prueba, recibe un “premio” si lo hace bien y un “castigo” si no. Ejemplo: así aprenden las IA a jugar videojuegos, igual que entrenas a un perro con premios.',
      },
    ],
    summary: [
      '**Machine Learning** = aprender de ejemplos en lugar de escribir reglas.',
      'Los **datos** son los ejemplos; la **etiqueta** es la respuesta correcta de cada uno.',
      'El **modelo** es el archivo con lo aprendido: el “cerebro entrenado” que usa la app.',
      '**Entrenar** es estudiar (lento, pocas veces); **predecir o inferir** es contestar (rápido, muchas veces).',
      'La IA responde con **probabilidades**: puede equivocarse, memorizar o tener sesgos.',
    ],
    sources: [elementsOfAI, mlcc('intro-to-ml/what-is-ml', 'What is Machine Learning?'), mlcc('crash-course/overfitting', 'Overfitting')],
    lessons: [
      {
        title: 'Ejemplos y modelos',
        questions: [
          { t: 'mc', q: '¿Cómo aprende un programa con Machine Learning?', opts: ['Viendo muchos ejemplos con su respuesta', 'Leyendo un diccionario', 'Copiando a otro programa', 'Adivinando sin datos'], a: 0, ex: 'Igual que un niño que ve muchos perros y aprende qué es un perro.' },
          { t: 'mc', q: 'En un detector de spam, “spam” y “no spam” son…', opts: ['Las etiquetas', 'Los modelos', 'Los chips', 'Las apps'], a: 0, ex: 'La etiqueta es la respuesta correcta de cada ejemplo.' },
          { t: 'mc', q: '¿Qué es un **modelo**?', opts: ['El archivo con lo que el programa aprendió', 'Una persona que posa para fotos', 'Una marca de teléfono', 'La pantalla del iPhone'], a: 0, ex: 'Es el “cerebro entrenado” que la app usa para responder.' },
          { t: 'tf', q: 'Si los ejemplos están mal etiquetados, el modelo aprende mal.', a: true, ex: 'La calidad de los datos es lo más importante.' },
          { t: 'mc', q: 'Un niño solo ha visto chihuahuas. ¿Qué podría pasar con un gran danés?', opts: ['No reconocerlo como perro', 'Reconocerlo siempre', 'Confundirlo con un auto', 'Nada, el tamaño no importa'], a: 0, ex: 'Sin ejemplos variados, se aprende mal. A la IA le pasa igual.' },
        ],
      },
      {
        title: 'Entrenar y predecir',
        questions: [
          { t: 'mc', q: 'Desbloqueas tu iPhone con Face ID. ¿Qué está haciendo?', opts: ['Una predicción (inferencia) con un modelo ya entrenado', 'Entrenando desde cero', 'Descargando internet', 'Borrando tu cara'], a: 0, ex: 'Ya aprendió tu cara al configurarlo; ahora solo responde.' },
          { t: 'mc', q: '¿Qué parte es como “estudiar para el examen”?', opts: ['El entrenamiento', 'La predicción', 'La pantalla', 'La batería'], a: 0, ex: 'Entrenar es lento y se hace pocas veces.' },
          { t: 'mc', q: 'Una app dice: “Es un gato (92%)”. ¿Qué significa el 92%?', opts: ['Qué tan seguro está el modelo', 'Que el gato pesa 92 gramos', 'La batería restante', 'Que acertó 92 veces'], a: 0, ex: 'La IA responde con probabilidades, no con certezas.' },
          { t: 'mc', q: 'Un modelo acierta todo con las fotos con las que aprendió, pero falla con fotos nuevas. ¿Qué pasó?', opts: ['Memorizó en lugar de aprender (sobreajuste)', 'Aprendió perfecto', 'Se quedó sin batería', 'Tenía demasiadas fotos variadas'], a: 0, ex: 'Como el alumno que memoriza el examen de práctica sin entender.' },
          { t: 'mc', q: 'Entrenar a un perro con premios se parece a…', opts: ['Aprendizaje por refuerzo', 'Aprendizaje sin respuestas', 'Una calculadora', 'Un algoritmo de ordenamiento'], a: 0, ex: 'Prueba, recibe premio o castigo y mejora.' },
          { t: 'order', q: 'Ordena los pasos para crear una IA que reconoce frutas.', lines: ['Juntar muchas fotos de frutas', 'Etiquetar cada foto con su fruta', 'Entrenar el modelo', 'Usar el modelo con una foto nueva'], ex: 'Datos → etiquetas → entrenamiento → predicción.' },
        ],
      },
    ],
  },

  /* ===================== 0.3 ¿CÓMO FUNCIONA UN CHATBOT? ===================== */
  {
    id: 'ai-zero-chat',
    module: M0,
    title: '¿Cómo funciona un chatbot?',
    subtitle: 'ChatGPT, Claude, Gemini y Siri explicados fácil',
    icon: '💬',
    color: '#A855F7',
    intro: 'Los asistentes que conversan contigo (ChatGPT, Claude, Gemini, Apple Intelligence) parecen magia. En realidad se basan en una idea muy simple: **adivinar la siguiente palabra**. Entenderlo te ayuda a usarlos mejor y a saber cuándo desconfiar.',
    glossary: [
      { term: 'IA generativa', def: 'IA que **crea** contenido nuevo: texto, imágenes, audio, video o código.', ex: 'Pedirle a un asistente que escriba un correo o que dibuje un gato astronauta.' },
      { term: 'LLM (Large Language Model, modelo de lenguaje grande)', def: 'Un modelo que aprendió de enormes cantidades de texto y sabe continuar textos. Es el “motor” de los chatbots.', ex: 'GPT, Claude, Gemini y Llama son LLMs.' },
      { term: 'Prompt', def: 'Lo que le escribes o dices a la IA: tu pregunta o tus instrucciones.', ex: '“Resume este texto en 3 puntos”.' },
      { term: 'Token', def: 'Un pedacito de texto (una palabra corta o parte de una palabra). Los LLM leen y escriben token por token.', ex: '“increíble” se puede dividir en “incre” + “íble”.' },
      { term: 'Alucinación', def: 'Cuando la IA inventa información falsa pero la dice con total seguridad.', ex: 'Citar un libro que no existe.' },
      { term: 'Fecha de corte', def: 'Hasta cuándo llegan los datos con los que aprendió el modelo. No sabe lo que pasó después, salvo que pueda buscar en internet.' },
      { term: 'Contexto', def: 'Todo lo que el modelo “tiene enfrente” al responder: tus mensajes, la conversación previa y documentos que le pases.' },
    ],
    reading: [
      {
        h: 'Un autocompletado gigante',
        p: 'Cuando escribes en el teclado del teléfono “Nos vemos”, te sugiere “mañana” o “luego”. Eso es **predecir la siguiente palabra**.\n\nUn **LLM** (siglas en inglés de *Large Language Model*, “modelo de lenguaje grande”) hace exactamente lo mismo, pero muchísimo mejor: aprendió leyendo una cantidad enorme de texto (libros, páginas web, código) y se volvió tan bueno adivinando la siguiente palabra que puede escribir párrafos enteros que tienen sentido. Escribe una palabra, luego la siguiente, luego la siguiente… muy rápido.',
        diagram: {
          kind: 'flow',
          steps: [
            { icon: '✍️', t: '“El cielo es”', d: 'tu texto' },
            { icon: '🤔', t: 'Adivina', d: 'azul 70% · gris 15% · …' },
            { icon: '➕', t: '“El cielo es azul”', d: 'agrega la palabra' },
          ],
          arrows: ['predice', 'elige'],
          loop: 'Se repite palabra por palabra hasta terminar la respuesta',
          caption: 'Así “escribe” un chatbot.',
        },
      },
      {
        h: 'Tokens: los pedacitos de texto',
        p: 'En realidad el modelo no trabaja con palabras completas sino con **tokens**: pedacitos de texto. Una palabra corta suele ser un token; una larga se divide en varios. Como referencia, **100 palabras en español suelen ser entre 130 y 200 tokens**, según el modelo.\n\n¿Por qué te importa? Porque:\n\n• Los servicios de IA **cobran por token** (los que envías y los que recibes).\n• Cada modelo tiene un **límite de tokens** que puede “tener en mente” a la vez. Si la conversación es demasiado larga, olvida lo del principio.',
        example: '“Hola, ¿cómo estás?” son unos 6 tokens. Un libro de 300 páginas puede ser unos 150,000 tokens.',
      },
      {
        h: 'El prompt: cómo le hablas a la IA',
        p: 'Lo que le escribes al chatbot se llama **prompt** (en inglés, “indicación”). La calidad de la respuesta depende mucho de la calidad del prompt. Compara:\n\n❌ “Escribe un correo.”\n✅ “Escribe un correo corto y amable para mi jefe, pidiendo el viernes libre porque tengo cita médica. Tono formal, máximo 5 líneas.”\n\nEl segundo dice **qué** quieres, **para quién**, **por qué**, el **tono** y el **largo**. Es como pedirle algo a un asistente nuevo: entre más claro, mejor.',
        tip: 'Fórmula fácil para un buen prompt: **rol + tarea + contexto + formato**. “Eres un nutriólogo (rol). Propón una cena (tarea) para alguien que no come carne y tiene 20 minutos (contexto). Dámela como lista de ingredientes y pasos (formato).”',
      },
      {
        h: '¿Por qué a veces inventa cosas? (alucinaciones)',
        p: 'Como el modelo está entrenado para producir la **siguiente palabra más probable**, no para decir la verdad, a veces genera algo que **suena correcto pero es falso**: una fecha equivocada, una cita que nadie dijo, un libro que no existe. A esto se le llama **alucinación**.\n\nNo lo hace “a propósito”: simplemente no tiene una forma interna perfecta de distinguir lo verdadero de lo que suena bien. Por eso:\n\n• **Verifica** datos importantes (salud, dinero, leyes, fechas).\n• Pídele sus **fuentes** y revísalas.\n• Desconfía cuando da números o nombres muy específicos sin respaldo.',
        warn: 'Una respuesta escrita con mucha seguridad y buena ortografía no es más confiable. El tono no indica si es verdad.',
      },
      {
        h: 'Qué sabe y qué no sabe',
        p: '• **Fecha de corte**: el modelo aprendió con datos hasta cierta fecha. Si le preguntas por algo posterior, puede no saberlo o inventarlo… a menos que el asistente tenga la herramienta de **buscar en internet**.\n• **Memoria**: por sí mismo, un LLM **no recuerda** conversaciones anteriores. Lo que “recuerda” es lo que la app le vuelve a enviar en cada mensaje (el **contexto**). Algunas apps guardan notas tuyas para dárselas al modelo después.\n• **Herramientas**: los asistentes modernos pueden usar herramientas —buscar en la web, leer un archivo, hacer cálculos o consultar tu calendario— y así responder con información real y actual.',
      },
      {
        h: 'Más allá del texto: IA generativa',
        p: 'Los chatbots son parte de la **IA generativa**: IA que **crea** cosas nuevas. Además de texto, hay modelos que generan **imágenes** (a partir de una descripción), **voz** (que lee un texto con voz natural), **música**, **video** y **código**. Los modelos que entienden varios tipos de información a la vez (por ejemplo, una foto y una pregunta sobre ella) se llaman **multimodales**.',
        example: 'Le tomas foto a tu refrigerador y preguntas “¿qué puedo cocinar?”. Un modelo multimodal **ve** los ingredientes y **escribe** una receta.',
      },
    ],
    summary: [
      'Un **LLM** es un “autocompletado gigante”: predice la siguiente palabra una y otra vez.',
      'Lee y escribe en **tokens** (pedacitos de texto); se cobra y se limita por tokens.',
      'Un buen **prompt** dice rol, tarea, contexto y formato.',
      'Puede **alucinar**: inventar cosas con seguridad. Verifica lo importante.',
      'No recuerda por sí mismo y tiene **fecha de corte**, salvo que use herramientas como buscar en internet.',
    ],
    sources: [
      mlcc('crash-course/llm', 'Large language models'),
      link('Anthropic · Prompt engineering overview', 'https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview'),
      link('OpenAI · ¿Qué son los tokens?', 'https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them'),
    ],
    lessons: [
      {
        title: 'Cómo escribe un chatbot',
        questions: [
          { t: 'mc', q: '¿Qué hace un LLM, en el fondo?', opts: ['Predice la siguiente palabra una y otra vez', 'Busca la respuesta en una enciclopedia exacta', 'Le pregunta a una persona', 'Copia textos al azar'], a: 0, ex: 'Es como el autocompletado del teclado, pero mucho más avanzado.' },
          { t: 'mc', q: '¿Qué significa LLM?', opts: ['Modelo de lenguaje grande (Large Language Model)', 'Lista de lenguajes modernos', 'Licencia de libre mercado', 'Lenguaje de la luz móvil'], a: 0, ex: 'Es el motor detrás de ChatGPT, Claude o Gemini.' },
          { t: 'mc', q: '¿Qué es un token?', opts: ['Un pedacito de texto que el modelo lee o escribe', 'Una moneda digital', 'Una contraseña', 'Una foto'], a: 0, ex: 'Una palabra corta suele ser un token; una larga, varios.' },
          { t: 'tf', q: 'Los servicios de IA suelen cobrar según la cantidad de tokens.', a: true, ex: 'Se cobran los tokens que envías y los que recibes.' },
          { t: 'mc', q: '¿Qué es un **prompt**?', opts: ['Lo que le escribes o dices a la IA', 'La respuesta de la IA', 'El chip del teléfono', 'Un error'], a: 0, ex: 'Tu pregunta o tus instrucciones.' },
          { t: 'mc', q: '¿Cuál es el mejor prompt?', opts: ['“Escribe un correo corto y formal a mi jefe pidiendo el viernes libre por una cita médica”', '“Correo”', '“Escribe algo”', '“Ayuda”'], a: 0, ex: 'Dice qué, para quién, por qué, tono y largo.' },
        ],
      },
      {
        title: 'Límites de los chatbots',
        questions: [
          { t: 'mc', q: '¿Qué es una **alucinación** de la IA?', opts: ['Inventar información falsa con total seguridad', 'Ver imágenes', 'Apagarse sola', 'Responder muy lento'], a: 0, ex: 'Suena correcto pero es falso: hay que verificar.' },
          { t: 'tf', q: 'Si la IA responde con mucha seguridad, seguro es verdad.', a: false, ex: 'El tono no indica si es verdad.' },
          { t: 'mc', q: 'Preguntas por una noticia de ayer y el asistente no la conoce. ¿Por qué puede ser?', opts: ['Su fecha de corte es anterior y no puede buscar en internet', 'Está enojado', 'Tu teléfono es viejo', 'Las noticias no se pueden leer'], a: 0, ex: 'Solo sabe lo que aprendió, salvo que tenga una herramienta de búsqueda.' },
          { t: 'mc', q: 'Un modelo que entiende una foto y una pregunta a la vez se llama…', opts: ['Multimodal', 'Monótono', 'Manual', 'Analógico'], a: 0, ex: 'Combina varios tipos de información: texto, imagen, audio.' },
          { t: 'tf', q: 'Un LLM recuerda por sí mismo todas tus conversaciones anteriores.', a: false, ex: 'La app le reenvía el contexto; el modelo por sí solo no guarda memoria.' },
          { t: 'mc', q: '¿Qué conviene hacer con un dato de salud que te dio un chatbot?', opts: ['Verificarlo con una fuente confiable o un profesional', 'Creerlo sin dudar', 'Compartirlo de inmediato', 'Ignorar a los médicos'], a: 0, ex: 'Para temas importantes, verifica siempre.' },
        ],
      },
    ],
  },

  /* ===================== 0.4 USAR LA IA BIEN ===================== */
  {
    id: 'ai-zero-use',
    module: M0,
    title: 'Usar la IA bien y con responsabilidad',
    subtitle: 'Privacidad, sesgos y el mapa del curso',
    icon: '🧭',
    color: '#F59E0B',
    intro: 'Ya sabes qué es la IA, cómo aprende y cómo funciona un chatbot. Antes de entrar a lo técnico, cierra este módulo con lo que cualquier persona debe saber para usar (y construir) IA de forma segura, y con un mapa de lo que viene en el curso.',
    glossary: [
      { term: 'Privacidad', def: 'Tu derecho a decidir quién ve tu información personal.', ex: 'No querer que una empresa lea tus fotos o mensajes.' },
      { term: 'Nube', def: 'Computadoras de una empresa, en otro lugar, a las que tu teléfono se conecta por internet.', ex: 'Cuando usas ChatGPT, tu mensaje viaja a la nube y la respuesta regresa.' },
      { term: 'En el dispositivo (on-device)', def: 'Cuando la IA funciona dentro de tu propio teléfono, sin mandar tus datos por internet.', ex: 'Face ID funciona sin internet.' },
      { term: 'Sesgo', def: 'Cuando la IA trata peor o de forma injusta a un grupo porque sus datos de aprendizaje no eran equilibrados.' },
      { term: 'App / desarrollador', def: 'Una app es un programa para el teléfono; el desarrollador es la persona que la construye.' },
      { term: 'API', def: 'Una “ventanilla” por la que una app le pide algo a otro servicio y recibe una respuesta.', ex: 'Una app de clima pide el pronóstico a la API de un servicio meteorológico.' },
    ],
    reading: [
      {
        h: 'Cuida tu información',
        p: 'Cuando usas un asistente en la **nube** (las computadoras de una empresa a las que te conectas por internet), lo que escribes viaja a sus servidores. Antes de pegar algo, pregúntate: ¿me importaría que otra persona lo leyera?\n\n• No compartas **contraseñas**, números de tarjeta ni documentos de identidad.\n• Ten cuidado con información de **otras personas** (datos de clientes, pacientes o compañeros).\n• Revisa la configuración: muchos servicios permiten pedir que tus conversaciones **no se usen** para entrenar.\n\nEn cambio, la IA que funciona **en el dispositivo** (dentro de tu teléfono) procesa todo ahí mismo: tus datos no salen. Apple prioriza este enfoque y lo verás en detalle en el curso.',
        diagram: {
          kind: 'compare',
          left: '☁️ En la nube',
          right: '📱 En el dispositivo',
          rows: [
            ['Tus datos viajan por internet', 'Tus datos no salen del teléfono'],
            ['Modelos más grandes y potentes', 'Modelos más pequeños'],
            ['Necesita conexión', 'Funciona sin internet'],
          ],
          caption: 'Dos lugares donde puede “vivir” la IA.',
        },
      },
      {
        h: 'Sesgos: cuando la IA no es justa',
        p: 'Un modelo aprende de los datos que le dieron. Si esos datos reflejan desigualdades o dejan fuera a algunos grupos, el modelo puede repetirlas: un filtro de currículums que prefiere a un género porque aprendió de contrataciones pasadas, o una cámara que detecta peor ciertos tonos de piel.\n\nQuienes construyen IA deben **probarla con personas diversas**, medir si funciona igual de bien para todos y corregir. Quienes la usan deben recordar que **no es neutral por ser una máquina**.',
      },
      {
        h: 'Usa la IA como copiloto, no como piloto',
        p: 'La IA es excelente para: hacer **borradores**, **resumir**, **explicar** un tema de varias formas, **traducir**, generar **ideas** y ayudarte con **código**. Pero la decisión final y la responsabilidad son tuyas.\n\nBuenas prácticas:\n\n1. Da **contexto claro** (rol, tarea, contexto, formato).\n2. **Revisa** siempre la respuesta antes de usarla.\n3. **Verifica** datos importantes en fuentes confiables.\n4. **Itera**: si no te gustó, dile qué cambiar (“más corto”, “más formal”, “con un ejemplo”).',
        example: 'Pídele: “Explícame qué es la inflación como si tuviera 12 años, con un ejemplo de tortillas”. Si algo no queda claro, pregunta: “¿Puedes darme otro ejemplo?”. Usarla como maestro paciente es uno de sus mejores usos.',
      },
      {
        h: '¿Cómo llega la IA a una app?',
        p: 'Este curso enseña a **construir** apps de iPhone con IA. A grandes rasgos hay dos caminos:\n\n1. **Llamar a un servicio en la nube** mediante una **API** (una “ventanilla” por la que tu app pide algo y recibe la respuesta). Ejemplo: tu app manda una pregunta a Claude o a GPT y muestra lo que responden.\n2. **Llevar el modelo dentro del teléfono**. Apple da herramientas para esto: reconocer texto en fotos, entender voz, clasificar imágenes, e incluso usar el modelo de **Apple Intelligence** directamente desde tu app.\n\nMuchas apps combinan ambos: lo sencillo y privado en el teléfono; lo complejo en la nube.',
      },
      {
        h: 'El mapa del curso',
        p: 'A partir de aquí el curso avanza de forma gradual. Cada lectura tiene **palabras clave explicadas**, ejemplos y un apartado **“🔬 Para profundizar”** con el detalle técnico para quien lo quiera.\n\n• **Módulo 1 · Fundamentos**: cómo aprende un modelo por dentro, redes neuronales, tokens y embeddings, nube vs dispositivo.\n• **Módulo 2 · Herramientas de Apple**: Core ML, Create ML, Vision, Natural Language y Speech.\n• **Módulo 3 · LLMs en apps**: prompts profesionales, conectar APIs con Swift y modelos pequeños en el teléfono.\n• **Módulo 4 · Apple Intelligence**: el framework Foundation Models y lo más nuevo de Apple.\n• **Módulo 5 · Buenas prácticas**: arquitectura, rendimiento, privacidad y ética.',
        tip: 'Si no programas, los Módulos 0 y 1 te dan una base sólida para entender y conversar sobre IA. Del Módulo 2 en adelante lee siempre la sección “En palabras simples” de cada tema y el “🧒 Explicado fácil” al final de cada lectura.',
      },
    ],
    summary: [
      'No compartas contraseñas, tarjetas ni datos de otras personas con asistentes en la nube.',
      'La IA **en el dispositivo** protege más tu privacidad porque los datos no salen del teléfono.',
      'La IA puede tener **sesgos**: no es neutral solo por ser una máquina.',
      'Úsala como **copiloto**: revisa, verifica e itera.',
      'Una app usa IA llamando a una **API en la nube** o con un **modelo dentro del teléfono** (o ambos).',
    ],
    sources: [
      link('NIST · AI Risk Management Framework', 'https://www.nist.gov/itl/ai-risk-management-framework'),
      link('Apple · Apple Intelligence (developer)', 'https://developer.apple.com/apple-intelligence/'),
      elementsOfAI,
    ],
    lessons: [
      {
        title: 'Privacidad y sesgos',
        questions: [
          { t: 'mc', q: '¿Qué NO deberías pegar en un chatbot en la nube?', opts: ['Tu contraseña o número de tarjeta', 'Una receta de cocina', 'Una pregunta de historia', 'Un poema que escribiste'], a: 0, ex: 'Lo que escribes viaja a servidores de una empresa.' },
          { t: 'mc', q: '¿Qué significa que la IA funcione “en el dispositivo”?', opts: ['Funciona dentro de tu teléfono sin mandar tus datos por internet', 'Necesita un cable', 'Funciona solo en computadoras', 'Que la descargas cada vez'], a: 0, ex: 'Por eso es más privada y funciona sin conexión.' },
          { t: 'mc', q: '¿Qué es un **sesgo** en IA?', opts: ['Tratar peor a un grupo porque los datos no eran equilibrados', 'Un error de ortografía', 'Que la app sea lenta', 'Un tipo de batería'], a: 0, ex: 'La IA repite las desigualdades de sus datos.' },
          { t: 'tf', q: 'Como la IA es una máquina, siempre es neutral y justa.', a: false, ex: 'Aprende de datos hechos por personas, con sus desigualdades.' },
          { t: 'mc', q: 'En la nube, ¿dónde se procesa tu mensaje?', opts: ['En computadoras de una empresa a las que te conectas por internet', 'Dentro de tu teléfono', 'En el cielo', 'En tu router'], a: 0, ex: '“La nube” son servidores remotos.' },
        ],
      },
      {
        title: 'Buen uso y siguiente paso',
        questions: [
          { t: 'mc', q: '¿Cuál es la mejor forma de usar la IA?', opts: ['Como copiloto: revisar, verificar y ajustar', 'Copiar y pegar sin leer', 'Creer todo lo que dice', 'Nunca usarla'], a: 0, ex: 'La decisión final y la responsabilidad son tuyas.' },
          { t: 'mc', q: 'En palabras simples, ¿qué es una **API**?', opts: ['Una ventanilla por la que una app pide algo a otro servicio', 'Un tipo de pantalla', 'Una abeja digital', 'Un virus'], a: 0, ex: 'La app pregunta por la API y recibe la respuesta.' },
          { t: 'mc', q: '¿Cuáles son los dos caminos para llevar IA a una app?', opts: ['Llamar a un servicio en la nube o usar un modelo dentro del teléfono', 'Imprimirla o dibujarla', 'Solo con Bluetooth', 'No se puede'], a: 0, ex: 'Muchas apps combinan ambos.' },
          { t: 'tf', q: 'Si una respuesta no te gusta, puedes pedirle a la IA que la ajuste (“más corto”, “con un ejemplo”).', a: true, ex: 'Iterar es parte de usarla bien.' },
          { t: 'order', q: 'Ordena las buenas prácticas al usar un asistente.', lines: ['Dar contexto claro', 'Revisar la respuesta', 'Verificar datos importantes', 'Pedir ajustes si hace falta'], ex: 'Contexto → revisión → verificación → iteración.' },
        ],
      },
    ],
  },
]
