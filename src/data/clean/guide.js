// Clean Architecture · Guía de lectura para las unidades existentes.
// Añade, sin cambiar el contenido técnico: intro, glosario (palabras clave), resumen y, por sección,
// "En palabras simples" (plain) y un ejemplo de la vida real (example).

export const CLEAN_GUIDE = {
  'ca-why': {
    intro: 'Antes de aprender capas y principios, conviene entender **qué problema resuelven**. Aquí verás para qué sirve la arquitectura, dos palabras que usarás todo el curso (acoplamiento y cohesión) y cómo reconocer una app mal organizada.',
    glossary: [
      { term: 'Arquitectura de software', def: 'Cómo se divide un sistema en partes y cómo se comunican.' },
      { term: 'Costo de cambio', def: 'Cuánto esfuerzo (y riesgo) cuesta modificar la app. La arquitectura busca que sea bajo.' },
      { term: 'Acoplamiento', def: 'Cuánto depende una pieza de otra. Si cambiar A obliga a cambiar B, están muy acopladas.', ex: 'Dos engranes pegados con soldadura.' },
      { term: 'Cohesión', def: 'Qué tan relacionado está todo lo que hay dentro de una pieza.', ex: 'Un cajón solo de cubiertos tiene alta cohesión; un “cajón de todo”, baja.' },
      { term: 'ViewController / View', def: 'La clase que controla una pantalla (UIKit) o que la dibuja (SwiftUI/Compose).' },
      { term: 'Framework', def: 'Un conjunto de herramientas ya hechas: SwiftUI, Compose, Core Data, Retrofit…' },
      { term: 'Testeable', def: 'Que se puede probar automáticamente con facilidad.' },
      { term: 'Agente externo', def: 'Cualquier sistema fuera de tu app: un servidor, un servicio de pagos, un SDK de terceros.' },
    ],
    summary: [
      'La arquitectura existe para **reducir el costo de cambiar** el software.',
      'Busca **bajo acoplamiento** (piezas independientes) y **alta cohesión** (piezas enfocadas).',
      'Síntomas de mala arquitectura: archivos gigantes que hacen de todo, reglas imposibles de probar, miedo a tocar el código.',
      'Clean Architecture promete independencia de frameworks, UI, base de datos y servicios externos.',
    ],
    sections: {
      'El objetivo de la arquitectura': {
        plain: 'No se trata de que el código “se vea bonito”, sino de que **cambiarlo sea barato**. Una buena arquitectura permite agregar funciones o cambiar de proveedor sin tener que tocar media app.',
        example: 'Cambiar el foco de una lámpara es fácil porque tiene rosca estándar. Si el foco estuviera soldado, tendrías que cambiar la lámpara completa.',
      },
      'Acoplamiento y cohesión': {
        plain: '**Acoplamiento** = qué tan “pegadas” están las piezas entre sí (queremos poco). **Cohesión** = qué tan enfocada está cada pieza en una sola cosa (queremos mucha).',
        example: 'Un equipo de fútbol con posiciones claras tiene alta cohesión; si todos dependen de que un solo jugador haga todo, hay mucho acoplamiento.',
      },
      'Señales de una mala arquitectura': {
        plain: 'Si una sola pantalla descarga datos, decide reglas del negocio y guarda en el teléfono, todo está mezclado. Cualquier cambio da miedo porque “todo está conectado con todo”.',
      },
      'Lo que promete Clean Architecture': {
        plain: 'Que las **reglas del negocio** (lo más valioso) no dependan de nada técnico: ni de la pantalla, ni de la base de datos, ni del servidor. Así puedes cambiar cualquiera de esos detalles sin reescribir las reglas, y probarlas sin la app.',
      },
    },
  },

  'ca-components': {
    intro: 'SOLID organiza clases y funciones. Esta lectura sube un nivel: cómo organizar **paquetes y módulos** completos (los “componentes”), qué debe ir junto y en qué dirección deben apuntar las dependencias entre ellos.',
    glossary: [
      { term: 'Componente', def: 'Un bloque de código que se compila, versiona o distribuye junto: un módulo, un paquete, una librería.' },
      { term: 'Módulo / paquete (SPM, Gradle)', def: 'Una carpeta de código con su propia configuración de compilación. En Swift: Swift Package Manager; en Android: módulos de Gradle.' },
      { term: 'Target', def: 'Una unidad que se compila dentro de un paquete o proyecto.' },
      { term: 'Grafo de dependencias', def: 'El dibujo de quién depende de quién entre componentes.' },
      { term: 'Ciclo de dependencias', def: 'Cuando A depende de B y B depende de A (directa o indirectamente). Impide cambiar o probar uno sin el otro.' },
      { term: 'Estabilidad', def: 'Qué tan difícil es cambiar un componente. Uno del que dependen muchos es estable (cambiarlo afecta a todos).' },
      { term: 'REP, CCP, CRP', def: 'Principios de **cohesión** de componentes: qué poner junto.' },
      { term: 'ADP, SDP, SAP', def: 'Principios de **acoplamiento** de componentes: cómo deben depender entre sí.' },
    ],
    summary: [
      'Un **componente** es una unidad que se compila o publica junta (módulo, paquete).',
      'Cohesión: junta lo que se reutiliza junto (REP), lo que cambia junto (CCP) y no obligues a depender de lo que no se usa (CRP).',
      'Acoplamiento: **sin ciclos** (ADP) y dependiendo hacia lo **estable** (SDP).',
      'Un ciclo se rompe con inversión de dependencias (un protocolo en medio) o extrayendo lo común.',
    ],
    sections: {
      'Qué es un componente': {
        plain: 'Un componente es como un **mueble armado**: un cajón completo que puedes mover de lugar, no tornillos sueltos. En apps son los módulos o paquetes de código.',
      },
      'Principios de cohesión de componentes': {
        plain: 'Pon en el mismo paquete las piezas que **se usan juntas** y **cambian juntas**. Y no metas en un paquete cosas que la mayoría de quienes lo usan no necesitan.',
        example: 'En una caja de herramientas, los desarmadores van juntos; la manguera del jardín no va en esa caja aunque también sea “herramienta”.',
      },
      'Principios de acoplamiento': {
        plain: 'Las dependencias entre paquetes **no deben formar círculos**, y deben apuntar hacia lo que **casi no cambia**. Así un cambio en algo volátil no tumba todo lo demás.',
        example: 'Los pisos de un edificio se apoyan en los cimientos, nunca al revés.',
      },
      'Romper un ciclo': {
        plain: 'Si dos paquetes se necesitan mutuamente, uno de ellos define un **contrato** y el otro lo cumple. Así la dependencia va en una sola dirección.',
      },
    },
  },

  'ca-rule': {
    intro: 'Esta es **la regla más importante** de Clean Architecture. Verás el famoso diagrama de círculos, qué significa que “las dependencias apuntan hacia adentro” y cómo puede el dominio llamar a la red sin depender de ella.',
    glossary: [
      { term: 'Círculos concéntricos', def: 'El diagrama de Clean Architecture: círculos uno dentro de otro, con las reglas del negocio al centro.' },
      { term: 'Entidades', def: 'El círculo central: reglas del negocio de la empresa, las más estables.' },
      { term: 'Casos de uso', def: 'Las acciones que la app permite hacer (“Hacer pedido”).' },
      { term: 'Adaptadores de interfaz', def: 'Traductores entre el centro y el exterior: ViewModels, presenters, repositorios, mappers.' },
      { term: 'Frameworks y drivers', def: 'El círculo exterior: UI, base de datos, red, SDKs. Los detalles.' },
      { term: 'Regla de dependencia', def: 'El código solo puede depender de círculos **más internos**, nunca de los externos.' },
      { term: 'Flujo de control', def: 'El orden en que se ejecuta el código en el tiempo (quién llama a quién al correr).' },
      { term: 'Dependencia de código fuente', def: 'Qué archivo menciona o importa a cuál. Es lo que la regla controla.' },
      { term: 'import', def: 'La instrucción que hace que un archivo pueda usar código de otro módulo o framework.' },
      { term: 'Límite (boundary)', def: 'La frontera entre dos círculos o capas.' },
    ],
    summary: [
      'Cuatro círculos: Entidades → Casos de uso → Adaptadores → Frameworks y drivers.',
      'Regla de dependencia: el código **solo apunta hacia adentro**.',
      'El flujo de control puede ir hacia afuera; la inversión de dependencias lo resuelve.',
      'Cruzan los límites **estructuras simples** en el formato del círculo interior.',
      'El número de círculos puede variar; la regla no.',
    ],
    sections: {
      'Los círculos': {
        plain: 'Imagina una **cebolla**: en el centro, las reglas del negocio; alrededor, las acciones de la app; luego los traductores; y en la capa de afuera, la tecnología (pantallas, internet, base de datos).',
      },
      'La regla de dependencia': {
        plain: 'Lo de afuera puede conocer lo de adentro, **pero nunca al revés**. Las reglas del negocio no saben que existe SwiftUI, Compose, internet ni la base de datos.',
        example: 'La receta del pastel no dice “hornear en horno marca X”: dice “hornear a 180 °C”. Cualquier horno que cumpla sirve.',
      },
      'Flujo de control vs dependencias': {
        plain: 'Al ejecutarse, el caso de uso **sí termina llamando** a internet. Pero en el código, no menciona a internet: llama a un **contrato** que él mismo definió, y la capa de afuera lo cumple.',
        example: 'El gerente pide “10 kg de tomate” (contrato). El proveedor los entrega. El gerente “llama” al proveedor, pero no depende de cuál proveedor sea.',
      },
      'Qué datos cruzan los límites': {
        plain: 'Entre capas solo viajan **datos simples** en el formato que entiende la capa de adentro. Lo técnico (JSON, objetos de la base de datos, imágenes de UIKit) se traduce antes de entrar.',
      },
      '¿Siempre cuatro círculos?': {
        plain: 'No. Puedes tener más o menos capas según tu app. Lo único que no se negocia es que las dependencias apunten **hacia adentro**.',
      },
    },
  },

  'ca-usecases': {
    intro: 'Abrimos los dos círculos del centro: las **entidades** (las reglas del negocio) y los **casos de uso** (lo que la app sabe hacer). Son la parte más valiosa y estable del código.',
    glossary: [
      { term: 'Entidad', def: 'Un objeto del negocio con sus datos **y sus reglas**: un Pedido que no permite cantidades negativas.' },
      { term: 'Regla de negocio crítica', def: 'Una regla que existiría aunque no hubiera software.' },
      { term: 'Invariante', def: 'Algo que siempre debe ser cierto en un objeto.' },
      { term: 'Modelo anémico', def: 'Objetos que solo tienen datos, sin comportamiento; las reglas quedan dispersas en otros lados.' },
      { term: 'Caso de uso / interactor', def: 'Una acción concreta que el usuario quiere lograr, que coordina entidades y puertos.' },
      { term: 'Modelo de solicitud / respuesta', def: 'Estructuras simples de entrada y salida del caso de uso, independientes de UI y red.' },
      { term: 'App Intent / widget', def: 'Otras formas de usar tu app (Siri, Atajos, widgets) que pueden reutilizar los mismos casos de uso.' },
      { term: 'Screaming Architecture', def: '“Arquitectura que grita”: la estructura del proyecto revela de qué trata la app, no qué framework usa.' },
    ],
    summary: [
      'Las **entidades** guardan las reglas críticas del negocio junto a sus datos.',
      'Evita el **modelo anémico**: pon las invariantes dentro de la entidad.',
      'Un **caso de uso** = una acción del usuario; coordina entidades y usa puertos.',
      'Entrada y salida con **estructuras simples**; nombres con **verbos del negocio**.',
    ],
    sections: {
      Entidades: {
        plain: 'Las entidades son los **objetos del negocio** con sus reglas: un préstamo que no puede superar cierto porcentaje del ingreso, un pedido que no acepta cantidades negativas. Son lo más estable de la app.',
      },
      'Evita el modelo anémico': {
        plain: 'Un objeto que solo guarda datos y deja que “otros” apliquen sus reglas es frágil: alguien olvidará aplicarlas. Mejor que el propio objeto **proteja sus reglas**.',
        example: 'Una cuenta bancaria que no deja retirar más de lo que tiene, en lugar de confiar en que cada cajero lo revise.',
      },
      'Casos de uso (interactors)': {
        plain: 'Cada caso de uso es **una acción** que la persona quiere hacer: “Realizar pedido”, “Iniciar sesión”. Coordina las reglas y pide datos a través de contratos, sin saber quién lo llama ni de dónde vienen los datos.',
      },
      'Modelos de entrada y salida': {
        plain: 'El caso de uso recibe y devuelve **datos sencillos**, no objetos de pantalla ni respuestas del servidor. Así lo puede usar una pantalla, un widget o una prueba por igual.',
      },
      'Nombres que gritan': {
        plain: 'Al ver las carpetas y los nombres debería notarse **de qué trata la app** (“HacerPedido”, “TransferirDinero”), no qué tecnología usa.',
      },
    },
  },

  'ca-ports': {
    intro: 'Clean Architecture se apoya en ideas anteriores. Aquí verás **Ports & Adapters** (arquitectura hexagonal) y **Onion**, la diferencia entre puertos de entrada y de salida, y por qué hay que **traducir** datos en cada frontera.',
    glossary: [
      { term: 'Puerto', def: 'Un contrato (protocolo/interface) por el que el núcleo de la app se comunica con el exterior.' },
      { term: 'Adaptador', def: 'Código que conecta un puerto con una tecnología concreta (una vista, un cliente HTTP, una base de datos).' },
      { term: 'Arquitectura hexagonal', def: 'Otro nombre de Ports & Adapters (Alistair Cockburn, 2005). El hexágono solo es un dibujo.' },
      { term: 'Puerto de entrada (driving)', def: 'Lo que el exterior le pide a la app: los casos de uso.' },
      { term: 'Puerto de salida (driven)', def: 'Lo que la app necesita del exterior: repositorios, pagos, notificaciones.' },
      { term: 'Onion Architecture', def: 'Arquitectura de Jeffrey Palermo (2008) con el dominio al centro, muy parecida a Clean.' },
      { term: 'DTO', def: 'Data Transfer Object: un tipo que copia el formato de datos externo (por ejemplo, el JSON).' },
      { term: 'Mapear', def: 'Convertir datos de un formato a otro (DTO → entidad, error HTTP → error del negocio).' },
    ],
    summary: [
      'Ports & Adapters: el núcleo habla con el exterior solo por **puertos**; los **adaptadores** conectan tecnologías.',
      'Puertos de **entrada** = casos de uso; de **salida** = repositorios y servicios.',
      'Onion y las capas clásicas comparten la idea: dominio al centro.',
      'En cada frontera se **mapean** datos y errores; el dominio nunca ve detalles de transporte.',
    ],
    sections: {
      'Ports & Adapters (Hexagonal)': {
        plain: 'Tu app es como una consola de videojuegos con **puertos**: no importa qué control conectes, mientras encaje en el puerto. Los **adaptadores** son esos controles: la pantalla, una prueba, internet.',
      },
      'Puertos de entrada y de salida': {
        plain: '**Entrada**: por donde le piden cosas a tu app (la pantalla pide “iniciar sesión”). **Salida**: por donde tu app pide cosas al mundo (“guarda esto”, “consulta el servidor”).',
        example: 'En un restaurante: la ventanilla de pedidos es un puerto de entrada; el teléfono para pedir ingredientes al proveedor es un puerto de salida.',
      },
      'Onion y capas tradicionales': {
        plain: 'Existen varias arquitecturas con nombres distintos, pero todas dicen lo mismo: **el negocio en el centro** y la tecnología alrededor.',
      },
      'Mapear en los límites': {
        plain: 'En cada frontera hay un **traductor**: convierte el JSON del servidor en objetos del negocio y los errores técnicos (“HTTP 404”) en errores con significado (“producto no encontrado”).',
      },
    },
  },

  'ca-domain': {
    intro: 'Ahora sí, a código real. La **capa de dominio** es el corazón de la app: entidades, puertos y casos de uso, escritos en Swift (o Kotlin) puro. Verás cómo escribirla para que sea segura, clara y fácil de probar.',
    glossary: [
      { term: 'Swift puro', def: 'Código que solo usa el lenguaje y Foundation básica, sin frameworks de UI ni de persistencia.' },
      { term: 'struct / tipo de valor', def: 'Un tipo que se copia al asignarlo. Evita que dos partes de la app modifiquen el mismo dato sin querer.' },
      { term: 'Inmutable', def: 'Que no cambia después de crearse.' },
      { term: 'Sendable', def: 'Marca de Swift para tipos seguros de compartir entre tareas concurrentes.' },
      { term: 'async throws', def: 'Funciones que pueden tardar (async) y fallar (throws).' },
      { term: 'Errores tipados', def: '`throws(MiError)`: el compilador sabe exactamente qué errores puede lanzar una función.' },
      { term: 'Control de acceso', def: 'Palabras como `public`, `internal`, `private` que deciden qué código es visible desde otros módulos.' },
      { term: 'Swift 6 language mode', def: 'El modo del compilador que verifica en compilación la seguridad de la concurrencia.' },
    ],
    summary: [
      'El dominio es **Swift/Kotlin puro**: sin SwiftUI, UIKit, Compose, Core Data ni Room.',
      'Entidades como **tipos de valor** inmutables y `Sendable`.',
      'Puertos `async throws` que esconden de dónde vienen los datos.',
      'Errores con **significado de negocio**; el control de acceso por módulo hace cumplir la arquitectura.',
    ],
    sections: {
      'Swift puro, sin frameworks de UI': {
        plain: 'El código del dominio no importa nada de pantallas ni de bases de datos. Si lo pones en su propio módulo, el compilador **te impide** romper la regla por accidente.',
      },
      'Tipos de valor y Sendable': {
        plain: 'Las entidades se hacen como “fotocopias” (tipos de valor): cada quien tiene su copia, así nadie modifica los datos de otro por accidente, incluso cuando varias tareas trabajan al mismo tiempo.',
      },
      'Puertos asíncronos': {
        plain: 'El dominio solo sabe que pedir datos **puede tardar y puede fallar**. No sabe si vienen de internet, del disco o de la memoria.',
      },
      'Errores de dominio': {
        plain: 'Los errores se nombran como los entendería el negocio (“fondos insuficientes”, “lección bloqueada”), no como los entiende la computadora (“error 500”).',
        example: 'El cajero te dice “saldo insuficiente”, no “excepción de base de datos en la tabla cuentas”.',
      },
      'Control de acceso': {
        plain: 'Si el dominio es un módulo aparte, decides qué se ve desde afuera (`public`) y qué queda escondido. Así las reglas de arquitectura las hace cumplir el compilador.',
      },
    },
  },

  'ca-data': {
    intro: 'La **capa de datos** sabe de dónde salen y a dónde van los datos: servidor, base de datos, caché. Su trabajo es **cumplir los puertos** del dominio y **traducir** todo lo técnico a su idioma.',
    glossary: [
      { term: 'Repositorio', def: 'Una pieza que se presenta al dominio como “una colección” de objetos, escondiendo de dónde vienen.' },
      { term: 'Fuente de datos (data source)', def: 'Un origen concreto: la API remota, la base de datos local, una caché en memoria.' },
      { term: 'Caché', def: 'Una copia guardada de datos para responder más rápido o sin internet.' },
      { term: 'Endpoint', def: 'Una dirección del servidor que hace una tarea.' },
      { term: 'DTO', def: 'Un tipo que copia el formato externo (por ejemplo, los nombres del JSON).' },
      { term: 'Codable', def: 'Herramienta de Swift para convertir entre JSON y tipos. En Kotlin: kotlinx.serialization o Moshi.' },
      { term: 'Mapper', def: 'Una función que convierte DTOs en entidades y viceversa.' },
      { term: 'SwiftData / Core Data / Room', def: 'Frameworks para guardar datos en el dispositivo (iOS / Android).' },
      { term: '@Model / NSManagedObject / @Entity', def: 'Las clases que esos frameworks usan para representar los datos guardados.' },
    ],
    summary: [
      'El **repositorio** cumple un puerto del dominio y esconde de dónde vienen los datos.',
      'Puede combinar **fuentes**: remota, local y caché, con la estrategia que convenga.',
      '**DTOs y mappers** aíslan el formato del servidor; si cambia, solo cambian ellos.',
      'Los modelos de persistencia tampoco deben llegar al dominio (salvo decisión consciente en apps pequeñas).',
    ],
    sections: {
      'El patrón Repository': {
        plain: 'El dominio pide “dame las lecciones de este curso” y el repositorio se encarga de **cómo** conseguirlas. Es como un bibliotecario: tú pides el libro, él sabe en qué estante o bodega está.',
      },
      'Fuentes de datos': {
        plain: 'Detrás del repositorio puede haber varias fuentes: internet, la base de datos del teléfono y una memoria rápida. El repositorio decide de cuál leer primero.',
        example: 'Una app de noticias muestra lo guardado al instante y, cuando llega la respuesta de internet, actualiza.',
      },
      'DTOs y mappers': {
        plain: 'El servidor “habla” su propio formato. El DTO lo copia tal cual y el **mapper** lo traduce al idioma del dominio. Si el servidor cambia un nombre, solo se ajusta el traductor.',
      },
      'Modelos de persistencia': {
        plain: 'Los objetos de la base de datos del teléfono están atados a su framework. Se convierten en entidades antes de llegar al dominio, para que cambiar de base de datos no afecte las reglas.',
      },
    },
  },

  'ca-presentation': {
    intro: 'La **capa de presentación** es lo que la persona ve y toca. Aquí verás cómo mantener las vistas simples con un **ViewModel**, cómo modelar los estados de una pantalla y cómo manejar la navegación.',
    glossary: [
      { term: 'Presentación', def: 'La capa que convierte datos del dominio en algo que se puede mostrar y recibe las acciones del usuario.' },
      { term: 'ViewModel', def: 'Guarda el estado de una pantalla y su lógica, separado de cómo se dibuja.' },
      { term: 'MVVM', def: 'Model-View-ViewModel: patrón que separa datos (Model), dibujo (View) y lógica de pantalla (ViewModel).' },
      { term: 'Presenter', def: 'En Clean Architecture original, el adaptador que prepara los datos para la vista. El ViewModel cumple ese papel.' },
      { term: '@Observable / @MainActor', def: 'Hacen que la vista se actualice sola al cambiar el estado, y que esos cambios ocurran en el hilo de la pantalla.' },
      { term: 'Estado de vista', def: 'Los posibles “momentos” de una pantalla: cargando, con datos, vacía, con error.' },
      { term: 'enum', def: 'Un tipo con un conjunto fijo de casos; ideal para estados de pantalla.' },
      { term: 'Modelo de presentación', def: 'Datos ya formateados para mostrarse (“$1,250.00”, “hace 2 días”).' },
      { term: 'Router / coordinator', def: 'Una pieza encargada de la navegación entre pantallas.' },
    ],
    summary: [
      'Presentación es un **adaptador**: traduce resultados en pantalla y toques en casos de uso.',
      'El **ViewModel** observable recibe casos de uso por inyección; la vista queda “tonta”.',
      'Modela los estados con un **enum** para evitar combinaciones imposibles.',
      '**Modelos de presentación** con texto listo; navegación como datos en un router.',
    ],
    sections: {
      'La capa de presentación': {
        plain: 'Es el “mesero” de la app: lleva los pedidos del usuario a la cocina (casos de uso) y le trae el resultado bien servido (pantalla).',
      },
      'ViewModel con @Observable': {
        plain: 'El ViewModel guarda lo que la pantalla muestra y decide qué hacer cuando el usuario toca algo. La vista solo dibuja. Así la lógica se prueba sin abrir la pantalla.',
      },
      'Estado de vista explícito': {
        plain: 'Una pantalla puede estar **cargando**, **mostrando datos**, **vacía** o **con error**, pero nunca dos a la vez. Un `enum` con esos casos lo garantiza.',
        example: 'Un semáforo está en rojo, amarillo o verde; nunca en rojo y verde al mismo tiempo.',
      },
      'Modelos de presentación': {
        plain: 'La vista recibe los textos **ya listos** (“$1,250.00”, “Hace 2 días”) en lugar de formatearlos ella. Así, si cambias de pantalla o agregas un widget, reutilizas todo.',
      },
      Navegación: {
        plain: 'Ir de una pantalla a otra también es una responsabilidad. Se representa como **datos** (una lista de destinos) en una pieza aparte, para que el ViewModel pida “ve al detalle” sin conocer las pantallas.',
      },
    },
  },

  'ca-di': {
    intro: 'Si nadie crea sus propias dependencias, **¿quién las crea?** Aquí verás la inyección de dependencias, el composition root, el Environment de SwiftUI y cómo separar capas en módulos para que el compilador haga cumplir la arquitectura.',
    glossary: [
      { term: 'Inyección de dependencias', def: 'Dar a un objeto lo que necesita desde afuera, en lugar de que lo cree él.' },
      { term: 'Inyección por constructor / inicializador', def: 'Pasar las dependencias al crear el objeto. La forma preferida.' },
      { term: 'Composition root', def: 'El único lugar donde se crean las piezas concretas y se conectan (normalmente al arrancar la app).' },
      { term: 'Contenedor de dependencias', def: 'Un objeto o librería que organiza la creación de dependencias (AppContainer, Hilt, Koin).' },
      { term: 'Singleton', def: 'Un objeto único global (`.shared`). Usado directamente, oculta dependencias.' },
      { term: 'Environment (SwiftUI)', def: 'Mecanismo para pasar valores a toda una jerarquía de vistas sin hacerlo una por una.' },
      { term: 'Preview', def: 'La vista previa de una pantalla en Xcode / Android Studio, que puede usar datos falsos.' },
      { term: 'Swift Package Manager (SPM)', def: 'La herramienta de Apple para crear y usar paquetes de código. En Android, los módulos de Gradle.' },
    ],
    summary: [
      'Inyectar = **dar desde afuera**; en Swift/Kotlin, preferentemente por el inicializador/constructor.',
      'El **composition root** es el único lugar que conoce las implementaciones concretas.',
      'El **Environment** sirve para dependencias transversales y previews; úsalo con moderación.',
      'Separar capas en **módulos** convierte la regla de dependencia en una regla del compilador.',
    ],
    sections: {
      'Inyección de dependencias': {
        plain: 'En lugar de que cada pieza fabrique lo que necesita, **se lo das al crearla**. Así puedes darle una versión real en la app y una falsa en las pruebas.',
        example: 'Una licuadora no fabrica su propia electricidad: la conectas al enchufe que quieras.',
      },
      'Composition root': {
        plain: 'Hay **un solo lugar**, al arrancar la app, donde se arma todo: qué servidor, qué base de datos, qué casos de uso. Como el gerente que contrata y asigna los puestos del restaurante.',
      },
      'Environment de SwiftUI': {
        plain: 'SwiftUI puede “repartir” un valor a todas las pantallas de una rama sin pasarlo a mano. Es cómodo, pero esconde de qué depende cada vista; úsalo para cosas que comparte toda la app.',
      },
      'Modularizar con Swift Package Manager': {
        plain: 'Si cada capa es un paquete separado, el compilador **no te deja** usar algo que no debes: el dominio literalmente no puede ver la capa de datos.',
      },
    },
  },

  'ca-testing': {
    intro: 'La gran recompensa de Clean Architecture: **probar las reglas sin red, sin base de datos y sin pantalla**. Verás los tipos de dobles de prueba, Swift Testing y qué probar en cada capa.',
    glossary: [
      { term: 'Prueba unitaria', def: 'Prueba automática de una pieza pequeña y aislada.' },
      { term: 'Determinista', def: 'Que siempre da el mismo resultado con los mismos datos (sin depender de internet, la hora o el azar).' },
      { term: 'Doble de prueba (test double)', def: 'Una implementación falsa que sustituye a una dependencia real en pruebas.' },
      { term: 'Dummy, stub, spy, mock, fake', def: 'Tipos de dobles: se pasa sin usarse; devuelve respuestas fijas; registra llamadas; verifica llamadas esperadas; implementación funcional simplificada.' },
      { term: 'Swift Testing', def: 'El framework moderno de pruebas de Apple (`@Test`, `#expect`). En Kotlin: JUnit/kotlin.test con `runTest`.' },
      { term: '#expect / #require', def: 'Comprobaciones de Swift Testing: la primera sigue si falla; la segunda detiene la prueba.' },
      { term: 'Pirámide de pruebas', def: 'Muchas pruebas pequeñas y rápidas abajo, pocas pruebas grandes y lentas arriba.' },
      { term: 'Prueba de integración / end-to-end', def: 'Pruebas de varias piezas juntas / de la app completa como la usaría una persona.' },
    ],
    summary: [
      'Con la regla de dependencia, las reglas se prueban **sin red, BD ni UI**: rápido y determinista.',
      'Dobles de prueba: **dummy, stub, spy, mock y fake**.',
      'Swift Testing: `@Test`, `#expect`, `#require`, `@Suite` y pruebas parametrizadas.',
      'Pirámide: muchas de dominio, varias de ViewModel, algunas de integración, pocas de UI.',
    ],
    sections: {
      'La recompensa de la arquitectura': {
        plain: 'Como las reglas no dependen de internet ni de pantallas, puedes comprobarlas **miles de veces en segundos**. Si es fácil probar, la arquitectura está sana.',
      },
      'Dobles de prueba': {
        plain: 'Son **actores de reparto**: sustituyen a la base de datos o al servidor en las pruebas. Algunos solo dan respuestas fijas; otros además anotan cómo los llamaron.',
        example: 'Un simulador de vuelo: el piloto practica sin un avión real, pero el simulador se comporta como uno.',
      },
      'Swift Testing': {
        plain: 'Es la herramienta moderna de Apple para escribir pruebas: marcas una función con `@Test` y compruebas resultados con `#expect`. Kotlin tiene equivalentes con JUnit y `runTest`.',
      },
      'Qué probar en cada capa': {
        plain: 'Prueba **mucho** las reglas y casos de uso (son rápidos y valiosos), **bastante** los ViewModels, **algo** la integración con datos y **poco** la app completa (es lento).',
      },
    },
  },

  'ca-tradeoffs': {
    intro: 'Toda arquitectura tiene **costo**. Esta lectura te ayuda a decidir cuánta usar: cuándo es exceso, qué prácticas valen la pena siempre y cómo evolucionar una app hacia Clean Architecture paso a paso.',
    glossary: [
      { term: 'Sobreingeniería', def: 'Construir más complejidad de la que el problema necesita.' },
      { term: 'YAGNI', def: '“You Aren’t Gonna Need It”: no construyas algo hasta que realmente lo necesites.' },
      { term: 'Ceremonia', def: 'Código repetitivo que hay que escribir solo por seguir una estructura, sin aportar valor.' },
      { term: 'Refactorizar', def: 'Reorganizar el código sin cambiar lo que hace.' },
      { term: 'ADR (Architecture Decision Record)', def: 'Un documento corto que registra una decisión de arquitectura, su contexto y por qué se tomó.' },
      { term: 'Code review', def: 'Revisión del código de una persona por otra antes de integrarlo.' },
      { term: 'Prototipo', def: 'Una versión rápida para probar una idea, que quizá se tire.' },
    ],
    summary: [
      'Cada capa y protocolo tiene **costo**; aplica **YAGNI**.',
      'Señales de exceso: protocolos con una sola implementación sin motivo, casos de uso que solo pasan la llamada, mucha ceremonia.',
      'Siempre vale la pena: reglas fuera de las vistas, DTOs fuera de la UI, inyección y servicios externos detrás de contratos.',
      '**Evoluciona** hacia la arquitectura cuando aparezca el dolor; documenta decisiones en equipo.',
    ],
    sections: {
      'La arquitectura tiene costo': {
        plain: 'Más capas significan más archivos que escribir y entender. Para una app pequeña o una prueba de concepto, tanta estructura puede costar más de lo que ahorra.',
        example: 'No construyes cimientos de rascacielos para una casa de una planta.',
      },
      'Señales de sobreingeniería': {
        plain: 'Si para agregar un campo tienes que tocar ocho archivos, o tienes piezas que solo pasan datos de un lado a otro sin hacer nada, probablemente exageraste.',
      },
      'Lo que sí vale la pena siempre': {
        plain: 'Algunas prácticas son baratas y casi siempre convienen: no meter reglas del negocio en las pantallas, no mostrar directamente los datos del servidor y esconder servicios externos detrás de contratos.',
      },
      'Evolucionar en lugar de adivinar': {
        plain: 'Empieza simple y **agrega capas cuando duela**: cuando una pantalla crece demasiado, cuando necesitas probar una regla o cuando otra parte de la app necesita la misma lógica.',
      },
      'Arquitectura en equipo': {
        plain: 'La mejor arquitectura es la que **todo el equipo entiende y sigue**. Escribe las decisiones importantes y revísalas en los code reviews.',
      },
    },
  },

  // Unidades que ya traen intro y resumen: solo se añade el glosario.
  'ca-layers': {
    glossary: [
      { term: 'Capa', def: 'Un grupo de código con una misma responsabilidad.' },
      { term: 'Dominio', def: 'Entidades + casos de uso: las reglas del negocio. No depende de nada.' },
      { term: 'Datos', def: 'Repositorios, APIs, base de datos y mappers: de dónde vienen los datos.' },
      { term: 'Presentación', def: 'ViewModels y vistas: lo que la persona ve y toca.' },
      { term: 'Adaptador de interfaz', def: 'Código que traduce entre el dominio y el exterior (ViewModel, repositorio, mapper).' },
      { term: 'Repositorio', def: 'Implementa un puerto del dominio y esconde de dónde vienen los datos.' },
      { term: 'ViewModel', def: 'Guarda el estado de la pantalla y llama a los casos de uso.' },
      { term: 'Composition root', def: 'El lugar donde se crean y conectan las piezas concretas.' },
      { term: 'Retrofit / Room / StateFlow', def: 'Herramientas de Android para red, base de datos y estado observable.' },
      { term: 'URLSession / SwiftData / @Observable', def: 'Sus equivalentes en iOS.' },
    ],
  },
  'ca-flow': {
    glossary: [
      { term: 'Frontera', def: 'El punto donde los datos pasan de una capa a otra.' },
      { term: 'DTO → Entidad → Modelo de UI', def: 'Las tres formas que toma un dato al subir de Datos a Dominio y a Presentación.' },
      { term: 'Mapper', def: 'Función que convierte un dato de una forma a otra en cada frontera.' },
      { term: 'Inversión de dependencias', def: 'El código de datos depende del contrato del dominio, aunque el dominio sea quien lo llama.' },
      { term: 'Traducción de errores', def: 'Convertir errores técnicos (HTTP, decodificación) en errores del negocio y luego en mensajes.' },
      { term: 'Flujo (Flow / AsyncSequence)', def: 'Una secuencia de valores que llegan con el tiempo; permite **observar** datos que cambian.' },
      { term: 'Hilo principal / dispatcher', def: 'El carril de la pantalla y los carriles de trabajo en segundo plano.' },
      { term: 'Pull to refresh', def: 'El gesto de jalar hacia abajo para recargar.' },
    ],
  },
  'ca-feature': {
    glossary: [
      { term: 'Feature', def: 'Una funcionalidad completa de la app.' },
      { term: 'Entidad / regla', def: 'El objeto del negocio con sus reglas (descuento máximo del 50%).' },
      { term: 'Puerto', def: 'El contrato que el dominio necesita (ProductsRepository).' },
      { term: 'Caso de uso', def: 'La acción (“obtener catálogo”) que coordina reglas y puertos.' },
      { term: 'DTO y mapper', def: 'El formato del servidor y su traducción a entidad.' },
      { term: 'Caché sin conexión', def: 'Datos guardados para mostrarse cuando no hay internet.' },
      { term: 'Estado de pantalla', def: 'Cargando, con datos, vacío o error.' },
      { term: 'Composition root', def: 'Donde se conecta todo al arrancar.' },
    ],
  },
}

/** Aplica la guía a una unidad: añade intro, glosario, resumen y las notas por sección. */
export function withCleanGuide(unit) {
  const g = CLEAN_GUIDE[unit.id]
  if (!g) return unit
  return {
    ...unit,
    intro: unit.intro ?? g.intro,
    glossary: unit.glossary ?? g.glossary,
    summary: unit.summary ?? g.summary,
    reading: unit.reading.map((s) => ({ ...(g.sections?.[s.h] || {}), ...s })),
  }
}
