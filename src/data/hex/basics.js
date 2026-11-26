// Curso de Arquitectura hexagonal · Módulos 0 y 1
// Módulo 0: la idea sin tecnicismos. Módulo 1: fundamentos (problema, puertos, adaptadores, actores).
// Cada lectura: intro, glosario, secciones de lo simple a lo técnico (plain/example/deep) y resumen.
// Código en Swift (iOS) y Kotlin (Android) con pestañas.
import { link } from '../sources.js'

const M0 = 'Módulo 0 · La idea, sin tecnicismos'
const M1 = 'Módulo 1 · Fundamentos: puertos y adaptadores'

export const COCKBURN = link('Alistair Cockburn · Hexagonal Architecture (2005)', 'https://alistair.cockburn.us/hexagonal-architecture/')
export const NETFLIX = link('Netflix Tech Blog · Ready for changes with Hexagonal Architecture (2020)', 'https://netflixtechblog.com/ready-for-changes-with-hexagonal-architecture-b315ec967749')
export const FOWLER_LAYERS = link('Martin Fowler · Presentation Domain Data Layering', 'https://martinfowler.com/bliki/PresentationDomainDataLayering.html')
export const GRACA = link('Herberto Graça · DDD, Hexagonal, Onion, Clean, CQRS… how I put it all together (2017)', 'https://herbertograca.com/2017/11/16/explicit-architecture-01-ddd-hexagonal-onion-clean-cqrs-how-i-put-it-all-together/')

export const hexBasics = [
  /* ===================== 0.1 LA IDEA EN UNA IMAGEN ===================== */
  {
    id: 'hx-zero-idea',
    module: M0,
    title: 'La idea en una imagen',
    subtitle: 'Una consola de videojuegos, sus puertos y sus controles',
    icon: '🎮',
    color: '#F59E0B',
    intro: 'No necesitas saber programar para esta lectura. Vas a entender la idea completa de la **arquitectura hexagonal** con objetos que usas todos los días: una consola de videojuegos, una laptop con puertos USB y un enchufe de pared. Al final podrás explicársela a cualquiera en una frase.',
    glossary: [
      { term: 'Arquitectura de software', def: 'La forma en que se organiza una app en partes y cómo se comunican.' },
      { term: 'Arquitectura hexagonal', def: 'Una forma de organizar apps donde el **corazón** (las reglas) se comunica con el mundo exterior **solo a través de puertos**. También se llama **Puertos y Adaptadores** (*Ports & Adapters*).' },
      { term: 'Núcleo (la aplicación)', def: 'La parte central que contiene lo que la app **sabe hacer** y sus reglas. No sabe nada de pantallas ni de internet.' },
      { term: 'Puerto', def: 'Una “entrada” o “salida” del núcleo con una forma definida, como el puerto USB de una laptop.' },
      { term: 'Adaptador', def: 'La pieza que conecta algo del mundo exterior a un puerto, como un cable o un control que encaja en el puerto.' },
      { term: 'Mundo exterior', def: 'Todo lo que no es el núcleo: la pantalla, las personas, internet, la base de datos, otros sistemas.' },
    ],
    reading: [
      {
        h: 'Una consola de videojuegos',
        p: 'Piensa en una **consola de videojuegos**. Adentro está el juego y sus reglas: cuántas vidas tienes, qué pasa si saltas, cuándo ganas. Esa es la parte importante.\n\nLa consola tiene **puertos**: uno para controles, uno para la pantalla, uno para audífonos, uno para internet. Cada puerto tiene una **forma definida**.\n\nA esos puertos les conectas **cosas distintas**: un control con cable o inalámbrico, una tele o un monitor, unas bocinas o audífonos. A la consola **no le importa** qué marca de control conectaste: solo que encaje en el puerto y “hable” como un control.',
        diagram: {
          kind: 'compare',
          left: '🎮 En la consola',
          right: '⬡ En la arquitectura hexagonal',
          rows: [
            ['El juego y sus reglas', '**Núcleo**: lo que la app sabe hacer'],
            ['El puerto para controles', '**Puerto de entrada**: por donde le piden cosas'],
            ['El puerto para la pantalla', '**Puerto de salida**: por donde la app usa cosas de afuera'],
            ['El control, la tele, los audífonos', '**Adaptadores**: lo que se conecta a cada puerto'],
          ],
          caption: 'El juego no cambia si cambias de control o de tele.',
        },
      },
      {
        h: 'La frase que lo resume todo',
        p: 'La arquitectura hexagonal se resume así:\n\n**“La aplicación debe poder ser usada por personas, por programas o por pruebas automáticas por igual, y debe poder desarrollarse y probarse sin sus dispositivos reales ni sus bases de datos.”**\n\nEsa es (en esencia) la intención que escribió **Alistair Cockburn** en 2005, quien propuso esta arquitectura. En palabras más simples: **el corazón de tu app no debe depender de cómo se usa ni de dónde guarda las cosas**.',
        example: 'Un cajero automático, una app del banco y un empleado de ventanilla usan las **mismas reglas** para hacer una transferencia. Las reglas no cambian según quién las use: lo que cambia es el “adaptador” (la pantalla del cajero, la app, el empleado).',
      },
      {
        h: 'Dos tipos de puertos: los que te usan y los que usas',
        p: 'Hay dos direcciones:\n\n• **Puertos de entrada** (en inglés, *driving*, “que manejan”): por aquí **alguien le pide algo** a la app. Una persona tocando un botón, otra app, una prueba automática. Son como los **controles** de la consola.\n• **Puertos de salida** (*driven*, “manejados”): por aquí **la app pide algo** al exterior. Guardar datos, consultar un servidor, enviar una notificación. Son como la **pantalla o los audífonos**: la consola los usa.',
        diagram: {
          kind: 'flow',
          steps: [
            { icon: '🙋', t: 'Alguien pide algo', d: 'persona, prueba, otra app', c: '#16A34A' },
            { icon: '⬡', t: 'Núcleo', d: 'reglas de la app', c: '#F59E0B' },
            { icon: '🗄️', t: 'Algo que la app usa', d: 'internet, base de datos, avisos', c: '#2563EB' },
          ],
          arrows: ['puerto de entrada', 'puerto de salida'],
          caption: 'Los de la izquierda “manejan” la app; los de la derecha son “manejados” por ella.',
        },
      },
      {
        h: '¿Por qué “hexagonal”?',
        p: 'Mucha gente se confunde con el nombre. **El número seis no significa nada.** Cockburn dibujó la app como un **hexágono** solo porque:\n\n• Un rectángulo hacía pensar en “arriba” y “abajo” (capas), y él quería mostrar que **todo lo externo es igual**: la pantalla y la base de datos son “cosas de afuera”.\n• Un hexágono deja **varios lados** para dibujar puertos y adaptadores alrededor.\n\nPor eso el nombre que mejor describe la idea es **Puertos y Adaptadores**. Los dos nombres significan lo mismo.',
        tip: 'Si alguien te pregunta “¿por qué seis lados?”, la respuesta correcta es: “por nada; es solo un dibujo con espacio para los puertos”.',
      },
      {
        h: '¿Qué ganas con esto?',
        p: '• **Cambiar piezas sin miedo**: cambias de servidor, de base de datos o de diseño de pantalla sin tocar las reglas.\n• **Probar sin nada real**: compruebas que la app funciona con pruebas automáticas, sin internet, sin teléfono y sin pantalla.\n• **Varias formas de usar la misma app**: la app del teléfono, un widget, un asistente de voz o una prueba usan el mismo núcleo.\n• **Empezar antes**: puedes construir el núcleo aunque el servidor todavía no exista, usando un adaptador falso.',
        example: 'Netflix contó en 2020 que, gracias a esta arquitectura, pudieron cambiar la fuente de datos de una de sus aplicaciones (de un sistema a otro) cambiando solo un adaptador, sin tocar su lógica.',
      },
    ],
    summary: [
      'La arquitectura hexagonal = **Puertos y Adaptadores** (Alistair Cockburn, 2005).',
      'El **núcleo** tiene las reglas; se comunica con el exterior **solo por puertos**.',
      '**Puertos de entrada**: alguien le pide algo a la app. **Puertos de salida**: la app pide algo al exterior.',
      'Los **adaptadores** conectan cada cosa externa (pantalla, servidor, prueba) a un puerto.',
      'El hexágono es solo un dibujo: el número seis no importa.',
    ],
    sources: [COCKBURN, NETFLIX],
    lessons: [
      {
        title: 'La consola y sus puertos',
        questions: [
          { t: 'mc', q: '¿Qué otro nombre tiene la arquitectura hexagonal?', opts: ['Puertos y Adaptadores', 'Arquitectura de seis capas', 'Modelo Vista Controlador', 'Arquitectura de microservicios'], a: 0, ex: 'Ports & Adapters describe mejor la idea.' },
          { t: 'mc', q: 'En la analogía de la consola, ¿qué representa el juego y sus reglas?', opts: ['El núcleo de la aplicación', 'Un adaptador', 'Un puerto de salida', 'La base de datos'], a: 0, ex: 'Es la parte importante, que no cambia si cambias de control.' },
          { t: 'mc', q: 'El control de la consola representa…', opts: ['Un adaptador que se conecta a un puerto de entrada', 'El núcleo', 'Una regla del juego', 'Un puerto de salida'], a: 0, ex: 'El control “maneja” la consola.' },
          { t: 'tf', q: 'El número seis del hexágono tiene un significado importante.', a: false, ex: 'Es solo un dibujo con espacio para los puertos.' },
          { t: 'mc', q: '¿Quién propuso la arquitectura hexagonal?', opts: ['Alistair Cockburn', 'Steve Jobs', 'Robert C. Martin', 'Linus Torvalds'], a: 0, ex: 'La publicó en 2005.' },
        ],
      },
      {
        title: 'Entrada, salida y beneficios',
        questions: [
          { t: 'mc', q: 'Una persona toca “Pagar”. ¿Por qué tipo de puerto entra el pedido?', opts: ['Puerto de entrada (driving)', 'Puerto de salida (driven)', 'Ninguno', 'Por la base de datos'], a: 0, ex: 'Alguien le pide algo a la app.' },
          { t: 'mc', q: 'La app guarda un pedido en el servidor. ¿Qué tipo de puerto usa?', opts: ['Puerto de salida (driven)', 'Puerto de entrada (driving)', 'Ninguno', 'La pantalla'], a: 0, ex: 'La app pide algo al exterior.' },
          { t: 'tf', q: 'Con esta arquitectura puedes probar la app sin internet ni pantalla.', a: true, ex: 'Conectas adaptadores falsos a los puertos.' },
          { t: 'mc', q: 'Un cajero automático, una app y un empleado usan las mismas reglas de transferencia. ¿Qué cambia entre ellos?', opts: ['El adaptador', 'Las reglas', 'El núcleo', 'Nada'], a: 0, ex: 'El núcleo es el mismo; cambia cómo se usa.' },
          { t: 'mc', q: '¿Por qué Cockburn evitó dibujar la app como un rectángulo con capas?', opts: ['Para mostrar que todo lo externo (UI y base de datos) es igual: cosas de afuera', 'Porque el rectángulo era feo', 'Porque Swift no soporta rectángulos', 'Por accidente'], a: 0, ex: 'Quería quitar la idea de “arriba” y “abajo”.' },
        ],
      },
    ],
  },

  /* ===================== 0.2 VOCABULARIO ===================== */
  {
    id: 'hx-zero-vocab',
    module: M0,
    title: 'El vocabulario del hexágono',
    subtitle: 'Las palabras que usarás todo el curso, explicadas fácil',
    icon: '🔤',
    color: '#8B5CF6',
    intro: 'La arquitectura hexagonal tiene su propio vocabulario: actores, puertos, adaptadores, driving, driven, configurador… Aquí los explicamos uno por uno con ejemplos de la vida diaria y, al final, verás cómo se ven en un poquito de código **Swift** y **Kotlin**.',
    glossary: [
      { term: 'Actor', def: 'Cualquier cosa **fuera** de la app que interactúa con ella: una persona, otro sistema, una prueba, una base de datos.' },
      { term: 'Actor primario (driver)', def: 'El que **inicia** la conversación con la app: la persona que toca un botón, una prueba automática.' },
      { term: 'Actor secundario (driven)', def: 'El que la app **usa** para cumplir su trabajo: el servidor, la base de datos, el servicio de pagos.' },
      { term: 'Puerto', def: 'Un **contrato** del núcleo: describe qué conversación se puede tener, sin decir con quién ni con qué tecnología.' },
      { term: 'Adaptador', def: 'Código que **traduce** entre una tecnología concreta y un puerto.' },
      { term: 'Protocolo (Swift) / interface (Kotlin)', def: 'La forma de escribir un contrato en código.' },
      { term: 'Implementación', def: 'El código concreto que cumple un contrato.' },
      { term: 'Configurador / composition root', def: 'El lugar donde, al arrancar, se decide qué adaptador se conecta a cada puerto.' },
      { term: 'Adaptador falso (fake / test double)', def: 'Un adaptador de mentira para pruebas o demos, que cumple el mismo contrato.' },
    ],
    reading: [
      {
        h: 'Actores: quién está afuera',
        p: 'Un **actor** es cualquier cosa fuera de la app que interactúa con ella. Hay dos tipos:\n\n• **Actores primarios** (o *drivers*, “conductores”): **inician** la conversación. Quieren algo de la app. Ejemplos: una persona usando la app, un asistente de voz, una prueba automática, otro sistema que llama a tu API.\n• **Actores secundarios** (o *driven*, “conducidos”): la app los **usa** para cumplir su trabajo. Ejemplos: el servidor, la base de datos, el servicio de pagos, el sistema de notificaciones, el reloj.',
        example: 'En un restaurante, el **cliente** es un actor primario (pide la comida). El **proveedor de verduras** es un actor secundario (el restaurante le pide ingredientes para cumplir).',
      },
      {
        h: 'Puertos: la forma de la conversación',
        p: 'Un **puerto** describe **qué conversación** puede tener la app con un tipo de actor, sin decir **con quién** ni **con qué tecnología**.\n\n• Un puerto de entrada dice: “a esta app le puedes pedir *hacer un pedido* y *ver tus pedidos*”.\n• Un puerto de salida dice: “esta app necesita alguien que pueda *cobrar un monto* y *guardar pedidos*”.\n\nEn código, un puerto es un **contrato**: un `protocol` en Swift o una `interface` en Kotlin.',
        code: {
          swift: String.raw`// Puerto de ENTRADA: lo que el exterior le puede pedir a la app
protocol ForOrderingCoffee {
    func placeOrder(drink: String) async throws -> Order
}

// Puerto de SALIDA: lo que la app necesita del exterior
protocol ForPaying {
    func charge(amount: Decimal) async throws
}`,
          kotlin: String.raw`// Puerto de ENTRADA: lo que el exterior le puede pedir a la app
interface ForOrderingCoffee {
    suspend fun placeOrder(drink: String): Order
}

// Puerto de SALIDA: lo que la app necesita del exterior
interface ForPaying {
    suspend fun charge(amount: BigDecimal)
}`,
        },
        tip: 'Cockburn sugiere nombrar los puertos con **“For + verbo en gerundio”**: *ForOrderingCoffee* (“para pedir café”), *ForPaying* (“para pagar”). Así el nombre dice **para qué sirve** la conversación. No es obligatorio, pero ayuda mucho.',
      },
      {
        h: 'Adaptadores: los traductores',
        p: 'Un **adaptador** conecta una tecnología concreta con un puerto, **traduciendo** en ambas direcciones.\n\n• **Adaptadores primarios** (de entrada): convierten lo que hace un actor primario en una llamada al puerto. Ejemplo: la pantalla de SwiftUI o Compose convierte un toque en `placeOrder(...)`.\n• **Adaptadores secundarios** (de salida): cumplen un puerto de salida usando una tecnología. Ejemplo: un adaptador que cumple `ForPaying` llamando a la API de un banco.',
        code: {
          swift: String.raw`// Adaptador SECUNDARIO: cumple el puerto ForPaying con una tecnología real
struct BankAPIPayments: ForPaying {
    func charge(amount: Decimal) async throws {
        // aquí iría la llamada HTTP al banco
    }
}

// Adaptador FALSO: cumple el mismo puerto, para pruebas
struct AlwaysApprovesPayments: ForPaying {
    func charge(amount: Decimal) async throws { /* no hace nada: siempre aprueba */ }
}`,
          kotlin: String.raw`// Adaptador SECUNDARIO: cumple el puerto ForPaying con una tecnología real
class BankApiPayments : ForPaying {
    override suspend fun charge(amount: BigDecimal) {
        // aquí iría la llamada HTTP al banco
    }
}

// Adaptador FALSO: cumple el mismo puerto, para pruebas
class AlwaysApprovesPayments : ForPaying {
    override suspend fun charge(amount: BigDecimal) { /* siempre aprueba */ }
}`,
        },
      },
      {
        h: 'Driving y driven: quién empieza',
        p: 'Las palabras en inglés que más vas a leer son:\n\n• **Driving** (“que conduce”): el lado de los que **inician**. Actores primarios, puertos de entrada, adaptadores primarios.\n• **Driven** (“conducido”): el lado de lo que la app **usa**. Actores secundarios, puertos de salida, adaptadores secundarios.\n\nUna regla útil: **¿quién habla primero?** Si el actor habla primero (pide algo), es *driving*. Si la app habla primero (pide algo al actor), es *driven*.',
        diagram: {
          kind: 'compare',
          left: '🟢 Lado driving (izquierda)',
          right: '🔵 Lado driven (derecha)',
          rows: [
            ['Actor primario: persona, prueba, otra app', 'Actor secundario: servidor, base de datos, pagos'],
            ['Puerto de entrada: ForOrderingCoffee', 'Puerto de salida: ForPaying, ForStoringOrders'],
            ['Adaptador primario: pantalla, deep link, prueba', 'Adaptador secundario: API del banco, SQLite'],
            ['El actor habla primero', 'La app habla primero'],
          ],
          caption: 'Por costumbre, el lado driving se dibuja a la izquierda y el driven a la derecha.',
        },
      },
      {
        h: 'El configurador: quién conecta qué',
        p: 'Si el núcleo solo conoce puertos, **alguien** tiene que decidir qué adaptador se conecta a cada uno. Ese “alguien” es el **configurador** (Cockburn lo llama así; en otros cursos verás *composition root*). Se ejecuta al arrancar la app.\n\n• En la app real conecta: pantalla real, banco real, base de datos real.\n• En las pruebas conecta: prueba automática, banco falso, base de datos en memoria.\n• En una demo para un cliente: pantalla real, banco falso que siempre aprueba.',
        example: 'Es como un técnico de sonido en un concierto: el escenario (núcleo) es el mismo; él decide qué micrófonos y qué bocinas conecta a cada entrada de la consola de audio, según el evento.',
      },
    ],
    summary: [
      '**Actores primarios** inician (persona, prueba); **secundarios** son usados (servidor, base de datos).',
      '**Puerto** = contrato de una conversación; nómbralo “For + verbo” (*ForPaying*).',
      '**Adaptador** = traductor entre una tecnología y un puerto (primario o secundario).',
      '**Driving** = quien habla primero es el actor; **driven** = la app habla primero.',
      'El **configurador** decide qué adaptador va en cada puerto (real, falso o de demo).',
    ],
    sources: [COCKBURN],
    lessons: [
      {
        title: 'Actores y puertos',
        questions: [
          { t: 'mc', q: '¿Qué es un actor primario?', opts: ['El que inicia la conversación con la app', 'La base de datos', 'El núcleo', 'Un adaptador falso'], a: 0, ex: 'Una persona o una prueba que le pide algo a la app.' },
          { t: 'mc', q: '¿Cuál es un actor secundario?', opts: ['El servicio de pagos que la app usa', 'La persona que toca “Pagar”', 'Una prueba automática', 'El configurador'], a: 0, ex: 'La app lo usa para cumplir su trabajo.' },
          { t: 'mc', q: 'En código, un puerto es…', opts: ['Un contrato: protocol en Swift o interface en Kotlin', 'Un archivo de imagen', 'Una pantalla', 'Una tabla de base de datos'], a: 0, ex: 'Describe la conversación sin decir con qué tecnología.' },
          { t: 'mc', q: 'Según la convención de Cockburn, ¿cuál es un buen nombre de puerto?', opts: ['ForPaying', 'PaymentManagerImpl', 'Utils', 'BankAPI'], a: 0, ex: '“For + verbo” dice para qué sirve la conversación.' },
          { t: 'tf', q: 'Un puerto dice con qué tecnología se cumple (por ejemplo, “usa SQLite”).', a: false, ex: 'Eso lo decide el adaptador.' },
        ],
      },
      {
        title: 'Adaptadores y configurador',
        questions: [
          { t: 'mc', q: 'La pantalla de SwiftUI que convierte un toque en `placeOrder(...)` es…', opts: ['Un adaptador primario', 'Un adaptador secundario', 'Un puerto de salida', 'El núcleo'], a: 0, ex: 'Traduce lo que hace la persona a una llamada al puerto de entrada.' },
          { t: 'mc', q: '`BankAPIPayments`, que cumple `ForPaying` llamando al banco, es…', opts: ['Un adaptador secundario', 'Un adaptador primario', 'Un actor primario', 'El configurador'], a: 0, ex: 'Cumple un puerto de salida con una tecnología.' },
          { t: 'mc', q: 'Regla rápida: si la app habla primero, ese lado es…', opts: ['Driven', 'Driving', 'Ninguno', 'Ambos'], a: 0, ex: 'La app conduce al actor secundario.' },
          { t: 'mc', q: '¿Qué hace el configurador?', opts: ['Decide qué adaptador se conecta a cada puerto al arrancar', 'Dibuja la pantalla', 'Guarda los datos', 'Cobra los pagos'], a: 0, ex: 'Real en producción, falso en pruebas, etc.' },
          { t: 'tf', q: 'Un adaptador falso debe cumplir el mismo contrato que el real.', a: true, ex: 'Así el núcleo no nota la diferencia.' },
        ],
      },
    ],
  },

  /* ===================== 1.1 EL PROBLEMA ===================== */
  {
    id: 'hx-problem',
    module: M1,
    title: 'El problema que resuelve',
    subtitle: 'Lógica que se escapa a la pantalla y a la base de datos',
    icon: '🧨',
    color: '#DC2626',
    intro: 'Toda arquitectura nace para resolver un dolor. Aquí verás el dolor que vio Alistair Cockburn: la lógica de negocio que **se filtra** a la interfaz y a la base de datos, y por qué el clásico esquema de **capas** (presentación → negocio → datos) no siempre lo evita.',
    glossary: [
      { term: 'Lógica de negocio', def: 'Las reglas de la app: cuánto cuesta, quién puede hacer qué, qué pasa si algo falla.' },
      { term: 'Interfaz de usuario (UI)', def: 'La pantalla: lo que la persona ve y toca.' },
      { term: 'Arquitectura en capas', def: 'Organizar el código en niveles apilados: presentación arriba, negocio en medio, datos abajo; cada uno usa al de abajo.' },
      { term: 'Filtración (leak)', def: 'Cuando código de una parte termina viviendo en otra donde no debería (reglas dentro de una vista o de una consulta SQL).' },
      { term: 'Acoplamiento', def: 'Cuánto depende una pieza de otra; si cambiar A obliga a cambiar B, están acopladas.' },
      { term: 'Prueba automática', def: 'Código que verifica otro código sin intervención humana.' },
      { term: 'Asimetría', def: 'Tratar distinto a dos cosas que en realidad son del mismo tipo (por ejemplo, la UI “arriba” y la base de datos “abajo”).' },
    ],
    reading: [
      {
        h: 'El dolor: reglas en el lugar equivocado',
        p: 'En muchas apps, las reglas del negocio terminan **escondidas** donde no deberían:\n\n• En la **pantalla**: “si el carrito tiene más de 3 productos, aplica 10% de descuento” dentro del botón “Pagar”.\n• En la **base de datos o el servidor**: el cálculo del total dentro de una consulta o de un JSON que llega ya “cocinado”.\n\nConsecuencias: la misma regla aparece copiada en varios lugares, no puedes probarla sin abrir la app, y cambiar de base de datos o rediseñar una pantalla rompe el negocio.',
        code: {
          swift: String.raw`// ❌ La regla del descuento vive dentro de la vista
struct CartView: View {
    @State var items: [Item] = []
    var body: some View {
        Button("Pagar") {
            var total = items.map(\.price).reduce(0, +)
            if items.count > 3 { total *= 0.9 }          // regla del negocio en la UI
            Task {
                var req = URLRequest(url: URL(string: "https://api.cafe.com/pay")!)
                req.httpMethod = "POST"                    // detalle técnico en la UI
                req.httpBody = try? JSONEncoder().encode(["total": total])
                _ = try? await URLSession.shared.data(for: req)
            }
        }
    }
}`,
          kotlin: String.raw`// ❌ La regla del descuento vive dentro de la vista
@Composable
fun CartScreen(items: List<Item>) {
    val scope = rememberCoroutineScope()
    Button(onClick = {
        var total = items.sumOf { it.price }
        if (items.size > 3) total *= BigDecimal("0.9")     // regla del negocio en la UI
        scope.launch {
            httpClient.post("https://api.cafe.com/pay") {  // detalle técnico en la UI
                setBody(mapOf("total" to total))
            }
        }
    }) { Text("Pagar") }
}`,
        },
      },
      {
        h: 'Lo que intentan las capas (y dónde fallan)',
        p: 'La solución clásica es la **arquitectura en capas**: presentación arriba, negocio en medio, datos abajo. Cada capa solo usa a la de abajo. Es una gran mejora, pero tiene dos problemas sutiles:\n\n1. **El negocio depende de los datos**. Si la capa de negocio llama directo a la de datos, las reglas siguen “atadas” a la base de datos: no puedes probarlas sin ella.\n2. **La asimetría arriba/abajo** hace creer que la UI y la base de datos son cosas muy distintas, y la lógica tiende a escaparse hacia ambas (Cockburn observó que la lógica se filtraba tanto a la interfaz como a la base de datos).',
        diagram: {
          kind: 'compare',
          left: '📚 Capas clásicas',
          right: '⬡ Hexagonal',
          rows: [
            ['UI → Negocio → Datos (de arriba abajo)', 'Afuera ↔ Puertos ↔ Núcleo (de afuera hacia adentro)'],
            ['El negocio depende de la capa de datos', 'El núcleo no depende de nada externo'],
            ['UI “arriba”, base de datos “abajo”', 'UI y base de datos son igual de “externas”'],
            ['Probar negocio = tener base de datos', 'Probar núcleo = conectar adaptadores falsos'],
          ],
        },
        deep: 'Martin Fowler describe la separación **presentación–dominio–datos** como una de las más útiles, y aclara que la dependencia del dominio hacia los datos puede invertirse. Justo esa inversión es la que la arquitectura hexagonal hace **obligatoria y simétrica**: tanto la UI como la persistencia son adaptadores que dependen del núcleo.',
      },
      {
        h: 'La observación clave de Cockburn',
        p: 'Cockburn notó algo simple: desde el punto de vista de la aplicación, **una persona usando la pantalla y un programa de pruebas son lo mismo**: alguien que le pide cosas. Y **una base de datos y un servidor externo también son lo mismo**: algo que la app usa.\n\nSi la app no distingue “quién” la usa ni “con qué” guarda, puedes:\n\n• Manejarla con una **prueba automática** igual que con la pantalla.\n• Reemplazar la base de datos real por una **en memoria** para desarrollar y probar.\n• Agregar nuevas formas de uso (widget, voz, API) sin tocar las reglas.',
        example: 'Un control remoto universal: la tele no sabe si la orden “subir volumen” vino del control original, de una app del celular o de un asistente de voz. Solo recibe la orden por su “puerto”.',
      },
      {
        h: 'El objetivo, dicho en concreto',
        p: 'De esa observación salen tres objetivos medibles:\n\n1. **Probar el núcleo sin nada real**: ni pantalla, ni red, ni base de datos.\n2. **Cambiar tecnologías tocando solo adaptadores**: de REST a GraphQL, de Core Data a SwiftData, de Room a otra base.\n3. **Agregar formas de uso sin tocar el núcleo**: un widget, un atajo de Siri, un deep link o una prueba de extremo a extremo.\n\nCuando evalúes si tu app “es hexagonal”, pregúntate si cumples estos tres.',
        tip: 'Prueba rápida: ¿puedes ejecutar tu regla de negocio más importante desde una prueba unitaria **en menos de un segundo**, sin simulador? Si no, la lógica está atada a algo externo.',
      },
    ],
    summary: [
      'El dolor: reglas del negocio **filtradas** a la UI y a la base de datos.',
      'Las capas clásicas ayudan, pero el negocio suele **depender de los datos** y hay una falsa asimetría arriba/abajo.',
      'Cockburn: la UI y las pruebas son igual de “externas”; la base de datos y los servidores también.',
      'Objetivos: probar el núcleo sin nada real, cambiar tecnologías tocando solo adaptadores y agregar formas de uso sin tocar el núcleo.',
    ],
    sources: [COCKBURN, FOWLER_LAYERS],
    lessons: [
      {
        title: 'El dolor',
        questions: [
          { t: 'mc', q: '¿Qué problema principal vio Cockburn?', opts: ['La lógica de negocio se filtraba a la UI y a la base de datos', 'Las apps eran feas', 'Faltaban servidores', 'Los lenguajes eran lentos'], a: 0, ex: 'Reglas en el lugar equivocado.' },
          { t: 'mc', q: 'Un descuento calculado dentro del botón “Pagar” es…', opts: ['Una regla de negocio filtrada a la UI', 'Un buen diseño', 'Un adaptador secundario', 'Un puerto'], a: 0, ex: 'La regla debería vivir en el núcleo.' },
          { t: 'mc', q: '¿Qué consecuencia tiene una regla copiada en varias pantallas?', opts: ['Cambiarla obliga a tocar varios lugares y es fácil olvidar uno', 'La app es más rápida', 'Ninguna', 'Mejora la seguridad'], a: 0, ex: 'Duplicación y errores.' },
          { t: 'tf', q: 'En las capas clásicas, si el negocio llama directo a datos, no puedes probarlo sin la base de datos.', a: true, ex: 'El negocio queda atado a los datos.' },
          { t: 'mc', q: '¿Qué asimetría quiso eliminar Cockburn?', opts: ['La UI “arriba” y la base de datos “abajo”', 'Los colores claros y oscuros', 'iOS y Android', 'Swift y Kotlin'], a: 0, ex: 'Ambas son “cosas de afuera”.' },
        ],
      },
      {
        title: 'El objetivo',
        questions: [
          { t: 'mc', q: 'Desde el punto de vista de la app, una persona usando la pantalla y una prueba automática son…', opts: ['Lo mismo: alguien que le pide cosas', 'Totalmente distintos', 'Adaptadores secundarios', 'Bases de datos'], a: 0, ex: 'Ambos son actores primarios.' },
          { t: 'mc', q: '¿Cuál NO es un objetivo de la arquitectura hexagonal?', opts: ['Que las reglas dependan de la base de datos', 'Probar el núcleo sin nada real', 'Cambiar tecnologías tocando solo adaptadores', 'Agregar formas de uso sin tocar el núcleo'], a: 0, ex: 'Es justo lo contrario.' },
          { t: 'mc', q: 'Pasar de Core Data a SwiftData en una app hexagonal debería tocar…', opts: ['Solo el adaptador de persistencia', 'El núcleo completo', 'Todas las pantallas', 'Las reglas de descuento'], a: 0, ex: 'La tecnología vive en un adaptador.' },
          { t: 'tf', q: 'Si tu regla más importante solo se puede probar en el simulador, la lógica está atada a algo externo.', a: true, ex: 'En hexagonal se prueba con una prueba unitaria rápida.' },
          { t: 'mc', q: 'Según Fowler, ¿qué dependencia puede invertirse en presentación–dominio–datos?', opts: ['La del dominio hacia los datos', 'La de la pantalla hacia el usuario', 'La del usuario hacia la app', 'Ninguna'], a: 0, ex: 'Hexagonal la invierte y la hace simétrica.' },
        ],
      },
    ],
  },

  /* ===================== 1.2 PUERTOS ===================== */
  {
    id: 'hx-ports',
    module: M1,
    title: 'Puertos de entrada y de salida',
    subtitle: 'Diseñar los contratos del hexágono',
    icon: '🔌',
    color: '#2563EB',
    intro: 'Los **puertos** son el corazón de esta arquitectura: definen **todo** lo que entra y sale del núcleo. Diseñarlos bien es la diferencia entre un hexágono útil y uno que solo agrega archivos. Aquí verás los dos tipos, cómo nombrarlos, de qué tamaño hacerlos y quién es su dueño.',
    glossary: [
      { term: 'Puerto de entrada (driving / primary port)', def: 'Contrato con lo que el exterior le puede pedir a la app. Lo **implementa el núcleo**.' },
      { term: 'Puerto de salida (driven / secondary port)', def: 'Contrato con lo que la app necesita del exterior. Lo **usa el núcleo** y lo **implementa un adaptador**.' },
      { term: 'Granularidad', def: 'Qué tan grande o pequeño es un puerto (cuántas operaciones agrupa).' },
      { term: 'Propósito / intención', def: 'Para qué sirve la conversación (“para pagar”), no cómo se hace (“con la API del banco X”).' },
      { term: 'Tipos del núcleo', def: 'Los modelos que pertenecen al núcleo (`Order`, `Money`), no los de una tecnología (JSON, filas de BD).' },
      { term: 'Segregación de interfaces (ISP)', def: 'Principio SOLID: ningún cliente debe depender de operaciones que no usa.' },
      { term: 'async / suspend', def: 'Marcan operaciones que pueden tardar, como hablar con un servidor.' },
    ],
    reading: [
      {
        h: 'Dos tipos de puertos, dos direcciones',
        p: '• **Puerto de entrada (driving)**: describe lo que la app **ofrece**. Lo **implementa el núcleo** (un servicio de aplicación o caso de uso) y lo **llaman** los adaptadores primarios.\n• **Puerto de salida (driven)**: describe lo que la app **necesita**. Lo **llama el núcleo** y lo **implementan** los adaptadores secundarios.\n\nFíjate en la simetría: en ambos casos el **contrato le pertenece al núcleo**; lo que cambia es quién lo implementa.',
        diagram: {
          kind: 'compare',
          left: '🟢 Puerto de entrada',
          right: '🔵 Puerto de salida',
          rows: [
            ['“Esto puedes pedirme”', '“Esto necesito de ti”'],
            ['Lo implementa el núcleo', 'Lo implementa un adaptador'],
            ['Lo llama un adaptador primario (UI, prueba)', 'Lo llama el núcleo'],
            ['Ej.: ForOrderingCoffee', 'Ej.: ForPaying, ForStoringOrders'],
          ],
          caption: 'Los dos son contratos del núcleo.',
        },
      },
      {
        h: 'Puertos de entrada en código',
        p: 'Un puerto de entrada agrupa las operaciones que un tipo de actor puede pedir. El núcleo lo implementa con un **servicio de aplicación**. Los adaptadores primarios (la pantalla, una prueba) solo conocen el **protocolo/interface**, no la clase concreta.',
        code: {
          swift: String.raw`// Puerto de entrada: lo que un cliente de la cafetería puede pedir
public protocol ForOrderingCoffee: Sendable {
    func menu() async throws -> [Drink]
    func placeOrder(_ request: OrderRequest) async throws -> Order
    func myOrders() async throws -> [Order]
}

// Lo implementa el núcleo
public struct CoffeeShop: ForOrderingCoffee {
    // …usa puertos de salida para cumplir (lo verás en el Módulo 2)
}`,
          kotlin: String.raw`// Puerto de entrada: lo que un cliente de la cafetería puede pedir
interface ForOrderingCoffee {
    suspend fun menu(): List<Drink>
    suspend fun placeOrder(request: OrderRequest): Order
    suspend fun myOrders(): List<Order>
}

// Lo implementa el núcleo
class CoffeeShop( /* puertos de salida */ ) : ForOrderingCoffee {
    // …usa puertos de salida para cumplir (lo verás en el Módulo 2)
}`,
        },
        deep: 'Hay dos estilos válidos para los puertos de entrada: **un puerto por actor** con varias operaciones (como arriba, el estilo original de Cockburn) o **un puerto por caso de uso** (`PlaceOrderUseCase` con un solo método `invoke/execute`), muy común en Android y en Clean Architecture. El primero da menos archivos; el segundo, contratos mínimos y fáciles de inyectar. Elige uno y sé consistente.',
      },
      {
        h: 'Puertos de salida en código',
        p: 'Un puerto de salida expresa una **necesidad** del núcleo, con **sus propios tipos** y en **su propio lenguaje**. No dice “haz un POST a /payments” sino “cobra este monto”. No devuelve un `HTTPURLResponse` ni un `Response<T>` sino un resultado del negocio.',
        code: {
          swift: String.raw`// ✅ Hablan el idioma del núcleo
public protocol ForPaying: Sendable {
    func charge(_ amount: Money, for orderID: Order.ID) async throws(PaymentError) -> PaymentReceipt
}

public protocol ForStoringOrders: Sendable {
    func save(_ order: Order) async throws
    func all() async throws -> [Order]
}

// ❌ Un puerto que filtra la tecnología
protocol PaymentsPort {
    func post(_ request: URLRequest) async throws -> (Data, HTTPURLResponse)
}`,
          kotlin: String.raw`// ✅ Hablan el idioma del núcleo
interface ForPaying {
    /** @throws PaymentError */
    suspend fun charge(amount: Money, orderId: OrderId): PaymentReceipt
}

interface ForStoringOrders {
    suspend fun save(order: Order)
    suspend fun all(): List<Order>
}

// ❌ Un puerto que filtra la tecnología
interface PaymentsPort {
    suspend fun post(request: okhttp3.Request): okhttp3.Response
}`,
        },
        warn: 'Si un puerto menciona `URLRequest`, `Response`, `JSON`, `SQL`, `Cursor`, `NSManagedObject` o `@Entity`, no es un puerto: es la tecnología disfrazada de contrato. El núcleo quedó atado a ella.',
      },
      {
        h: 'Nombrar puertos por su propósito',
        p: 'El nombre de un puerto debe decir **para qué sirve la conversación**, no la tecnología:\n\n• ✅ `ForPaying`, `ForStoringOrders`, `ForNotifyingCustomers`, `ForGettingTheMenu`.\n• ❌ `StripeService`, `SQLiteDAO`, `FirebaseManager`, `RestClient`.\n\nLa convención **“For + gerundio”** de Cockburn obliga a pensar en el propósito. En equipos móviles también es común `PaymentGateway`, `OrderRepository` o `MenuProvider`: están bien mientras **no nombren una tecnología**.',
        tip: 'Pregunta de control: si mañana cambias de proveedor de pagos, ¿el nombre del puerto sigue siendo correcto? `ForPaying` sí; `StripeService` no.',
      },
      {
        h: '¿De qué tamaño hago un puerto?',
        p: 'No hay un número mágico, pero sí guías:\n\n• **Agrupa por propósito**: todo lo de “pagar” en un puerto; todo lo de “guardar pedidos” en otro.\n• **Piensa en quién lo usa** (Segregación de interfaces): si una parte del núcleo solo lee pedidos y otra solo escribe, separar lectura y escritura puede ayudar.\n• **Evita el puerto-Dios**: un `ForEverything` con 30 métodos acopla todo con todo.\n• **Evita el puerto-por-método** sin razón: 30 puertos de un método cada uno es ruido.\n\nEn la práctica, muchas aplicaciones tienen **pocos puertos** por lado; si tienes decenas, revisa si estás confundiendo puertos con adaptadores o con casos de uso.',
        deep: 'Una regla práctica: los puertos de salida se diseñan **desde el núcleo hacia afuera** (“¿qué necesito?”), nunca desde la API del proveedor hacia adentro (“¿qué ofrece Stripe?”). Si copias la API del proveedor en el puerto, cambiar de proveedor obligará a cambiar el puerto y, con él, el núcleo. Este es el error más común al aplicar hexagonal.',
      },
    ],
    summary: [
      '**Entrada**: lo que la app ofrece; lo implementa el núcleo. **Salida**: lo que la app necesita; lo implementa un adaptador.',
      'Ambos son **contratos del núcleo**, con **tipos del núcleo**.',
      'Un puerto **no menciona tecnologías** (URLRequest, SQL, JSON).',
      'Nómbralos por **propósito** (“For + verbo”), nunca por proveedor.',
      'Tamaño: agrupa por propósito, evita el puerto-Dios y el puerto-por-método; suelen ser pocos.',
    ],
    sources: [COCKBURN, NETFLIX],
    lessons: [
      {
        title: 'Entrada y salida',
        questions: [
          { t: 'mc', q: '¿Quién implementa un puerto de entrada?', opts: ['El núcleo (un servicio de aplicación)', 'Un adaptador secundario', 'La base de datos', 'El servidor'], a: 0, ex: 'Los adaptadores primarios lo llaman.' },
          { t: 'mc', q: '¿Quién implementa un puerto de salida?', opts: ['Un adaptador secundario', 'El núcleo', 'La pantalla', 'El usuario'], a: 0, ex: 'El núcleo lo llama.' },
          { t: 'mc', q: '¿A quién le pertenecen ambos tipos de puertos?', opts: ['Al núcleo', 'A los adaptadores', 'Al servidor', 'A la base de datos'], a: 0, ex: 'Son contratos del núcleo.' },
          { t: 'tf', q: 'Un puerto de salida que recibe un `URLRequest` es un buen diseño.', a: false, ex: 'Filtra la tecnología al núcleo.' },
          { t: 'mc', q: '¿Qué debe devolver `ForPaying.charge`?', opts: ['Un resultado del negocio, como PaymentReceipt', 'Un HTTPURLResponse', 'Un JSON en texto', 'Un Cursor de SQL'], a: 0, ex: 'Habla el idioma del núcleo.' },
        ],
      },
      {
        title: 'Nombres y tamaño',
        questions: [
          { t: 'mc', q: '¿Cuál es un buen nombre de puerto?', opts: ['ForStoringOrders', 'SQLiteDAO', 'FirebaseManager', 'StripeService'], a: 0, ex: 'Nombra el propósito, no la tecnología.' },
          { t: 'mc', q: 'Si cambias de proveedor de pagos, ¿qué nombre sigue siendo correcto?', opts: ['ForPaying', 'StripeService', 'PayPalClient', 'MercadoPagoAPI'], a: 0, ex: 'El propósito no cambia.' },
          { t: 'mc', q: '¿Desde dónde se diseña un puerto de salida?', opts: ['Desde lo que necesita el núcleo', 'Copiando la API del proveedor', 'Desde la base de datos', 'Desde la pantalla'], a: 0, ex: 'Si copias al proveedor, cambiarlo afecta al núcleo.' },
          { t: 'mc', q: '¿Cuál es un antipatrón de tamaño?', opts: ['Un puerto con 30 métodos de todo tipo', 'Un puerto por propósito', 'Separar lectura y escritura cuando ayuda', 'Pocos puertos por lado'], a: 0, ex: 'El puerto-Dios acopla todo.' },
          { t: 'mc', q: '`PlaceOrderUseCase` con un solo método es…', opts: ['Un estilo válido de puerto de entrada (uno por caso de uso)', 'Un adaptador secundario', 'Un error', 'Una base de datos'], a: 0, ex: 'Alternativa al puerto por actor; elige uno y sé consistente.' },
        ],
      },
    ],
  },

  /* ===================== 1.3 ADAPTADORES ===================== */
  {
    id: 'hx-adapters',
    module: M1,
    title: 'Adaptadores primarios y secundarios',
    subtitle: 'Traductores entre tecnologías y puertos',
    icon: '🔁',
    color: '#0EA5A4',
    intro: 'Si los puertos son los enchufes, los **adaptadores** son todo lo que se conecta a ellos. Verás qué hace cada tipo, ejemplos reales en iOS y Android, qué **traducen** exactamente y por qué un adaptador nunca debe contener reglas del negocio.',
    glossary: [
      { term: 'Adaptador primario (driving adapter)', def: 'Convierte una acción del exterior en una llamada a un puerto de entrada: pantalla, deep link, widget, prueba, notificación.' },
      { term: 'Adaptador secundario (driven adapter)', def: 'Implementa un puerto de salida con una tecnología: cliente HTTP, base de datos, Keychain, analítica, reloj.' },
      { term: 'Traducción', def: 'Convertir datos y errores entre el formato de una tecnología y los tipos del núcleo.' },
      { term: 'DTO', def: 'Data Transfer Object: tipo que copia el formato externo (JSON, fila de BD).' },
      { term: 'Mapper', def: 'Función que convierte un DTO en un tipo del núcleo y viceversa.' },
      { term: 'Deep link', def: 'Un enlace que abre una pantalla o acción concreta dentro de la app (`cafe://reorder`).' },
      { term: 'ViewModel', def: 'Pieza de la UI que guarda el estado de una pantalla. En hexagonal forma parte de un adaptador primario.' },
      { term: 'Adaptador falso', def: 'Implementación de prueba de un puerto (en memoria, que siempre aprueba, etc.).' },
    ],
    reading: [
      {
        h: 'Qué hace un adaptador',
        p: 'Un adaptador hace **una sola cosa**: **traducir**. Nunca decide reglas del negocio.\n\n• Un **adaptador primario** traduce “la persona tocó el botón con estos textos” en “llamar a `placeOrder(OrderRequest(...))`”, y traduce el resultado en algo que se puede mostrar.\n• Un **adaptador secundario** traduce “el núcleo quiere cobrar 85 pesos” en “POST /v1/charges con este JSON”, y traduce la respuesta (o el error HTTP) en tipos del núcleo.',
        example: 'Un intérprete en una reunión traduce entre dos idiomas, pero no cambia lo que se acordó. Si el intérprete empezara a negociar por su cuenta, sería un problema: igual que un adaptador con reglas del negocio.',
      },
      {
        h: 'Adaptadores primarios en apps móviles',
        p: 'En una app móvil hay **muchas** formas de “manejar” el núcleo, y todas pueden usar el **mismo puerto de entrada**:\n\n• La **pantalla** (SwiftUI / Compose + su ViewModel).\n• Un **deep link** o enlace universal (`cafe://reorder/last`).\n• Un **widget** o un **atajo** del sistema (App Intents en iOS, App Shortcuts/acciones en Android).\n• Una **notificación** con botón de acción (“Repetir pedido”).\n• Una **prueba automática**.\n\nSi cada uno tuviera sus propias reglas, se contradirían. Con hexagonal, todos llaman al mismo `ForOrderingCoffee`.',
        code: {
          swift: String.raw`// Adaptador primario 1: la pantalla (ViewModel)
@Observable @MainActor
final class MenuViewModel {
    private let shop: ForOrderingCoffee        // solo conoce el puerto
    var drinks: [DrinkRow] = []
    init(shop: ForOrderingCoffee) { self.shop = shop }

    func load() async {
        let menu = (try? await shop.menu()) ?? []
        drinks = menu.map { DrinkRow(name: $0.name, price: $0.price.formatted()) }  // traduce a UI
    }
}

// Adaptador primario 2: un deep link usa EL MISMO puerto
struct ReorderDeepLink {
    let shop: ForOrderingCoffee
    func handle(_ url: URL) async {
        guard url.host() == "reorder", let last = try? await shop.myOrders().first else { return }
        _ = try? await shop.placeOrder(OrderRequest(repeating: last))
    }
}`,
          kotlin: String.raw`// Adaptador primario 1: la pantalla (ViewModel)
class MenuViewModel(private val shop: ForOrderingCoffee) : ViewModel() {   // solo conoce el puerto
    private val _drinks = MutableStateFlow<List<DrinkRow>>(emptyList())
    val drinks: StateFlow<List<DrinkRow>> = _drinks.asStateFlow()

    fun load() = viewModelScope.launch {
        val menu = runCatching { shop.menu() }.getOrDefault(emptyList())
        _drinks.value = menu.map { DrinkRow(it.name, it.price.formatted()) }  // traduce a UI
    }
}

// Adaptador primario 2: un deep link usa EL MISMO puerto
class ReorderDeepLink(private val shop: ForOrderingCoffee) {
    suspend fun handle(uri: Uri) {
        if (uri.host != "reorder") return
        val last = runCatching { shop.myOrders().firstOrNull() }.getOrNull() ?: return
        runCatching { shop.placeOrder(OrderRequest.repeating(last)) }
    }
}`,
        },
      },
      {
        h: 'Adaptadores secundarios en apps móviles',
        p: 'Del lado driven, cada necesidad del núcleo tiene su adaptador:\n\n• **API remota**: URLSession / Ktor / Retrofit.\n• **Base de datos local**: SwiftData, Core Data, SQLite, Room.\n• **Secretos**: Keychain / Android Keystore.\n• **Notificaciones locales**, **analítica**, **ubicación**, **cámara**.\n• Incluso el **reloj** y los **números aleatorios**: también son “cosas de afuera” que conviene poder reemplazar en pruebas.',
        code: {
          swift: String.raw`// Adaptador secundario: cumple ForPaying con una API HTTP
struct HTTPPayments: ForPaying {
    let client: HTTPClient                       // detalle técnico encapsulado

    func charge(_ amount: Money, for orderID: Order.ID) async throws(PaymentError) -> PaymentReceipt {
        let body = ChargeDTO(amountInCents: amount.cents, currency: amount.currency, reference: orderID)
        do {
            let dto: ReceiptDTO = try await client.post("/v1/charges", body: body)
            return PaymentReceipt(id: dto.id, approvedAt: dto.createdAt)            // DTO → núcleo
        } catch let error as HTTPError where error.status == 402 {
            throw .declined                                                       // error técnico → núcleo
        } catch {
            throw .unavailable
        }
    }
}`,
          kotlin: String.raw`// Adaptador secundario: cumple ForPaying con una API HTTP
class HttpPayments(private val api: PaymentsApi) : ForPaying {   // detalle técnico encapsulado

    override suspend fun charge(amount: Money, orderId: OrderId): PaymentReceipt =
        try {
            val dto = api.charge(ChargeDto(amount.cents, amount.currency, orderId.value))
            PaymentReceipt(id = dto.id, approvedAt = Instant.parse(dto.createdAt))   // DTO → núcleo
        } catch (e: HttpException) {
            throw if (e.code() == 402) PaymentError.Declined else PaymentError.Unavailable  // técnico → núcleo
        } catch (e: IOException) {
            throw PaymentError.Unavailable
        }
}`,
        },
      },
      {
        h: 'Un puerto, muchos adaptadores',
        p: 'La gran ventaja: **un mismo puerto puede tener varios adaptadores** y el configurador elige cuál usar. Para `ForPaying` podrías tener:\n\n• `HTTPPayments` → producción.\n• `AlwaysApprovesPayments` → previews, demos y pruebas del camino feliz.\n• `AlwaysDeclinesPayments` → pruebas de errores.\n• `SlowPayments` → probar los estados de carga en la UI.\n\nNinguno cambia el núcleo.',
        code: {
          swift: String.raw`struct AlwaysApprovesPayments: ForPaying {
    func charge(_ amount: Money, for orderID: Order.ID) async throws(PaymentError) -> PaymentReceipt {
        PaymentReceipt(id: "fake-" + orderID, approvedAt: .now)
    }
}

struct AlwaysDeclinesPayments: ForPaying {
    func charge(_ amount: Money, for orderID: Order.ID) async throws(PaymentError) -> PaymentReceipt {
        throw .declined
    }
}`,
          kotlin: String.raw`class AlwaysApprovesPayments : ForPaying {
    override suspend fun charge(amount: Money, orderId: OrderId) =
        PaymentReceipt(id = "fake-" + orderId.value, approvedAt = Instant.now())
}

class AlwaysDeclinesPayments : ForPaying {
    override suspend fun charge(amount: Money, orderId: OrderId): PaymentReceipt =
        throw PaymentError.Declined
}`,
        },
      },
      {
        h: 'Errores comunes en adaptadores',
        p: '• **Reglas en el adaptador**: “si el monto es mayor a 1,000, pide confirmación” dentro de `HTTPPayments`. Esa regla es del núcleo.\n• **Dejar escapar tipos técnicos**: devolver el DTO o el `HTTPError` al núcleo en lugar de traducirlos.\n• **Adaptadores que se llaman entre sí**: la pantalla llamando directo al adaptador de base de datos, saltándose el núcleo.\n• **Un adaptador para dos puertos sin relación**: mezcla razones de cambio (SRP).',
        warn: 'Si para probar una regla necesitas instanciar un adaptador real (HTTP, base de datos), la regla está en el lugar equivocado.',
        deep: 'Un adaptador secundario puede ser complejo por dentro (caché, reintentos, paginación, varios endpoints); esa complejidad técnica es legítima mientras no sea **del negocio**. Un buen criterio: si la regla existiría aunque cambiaras de proveedor, pertenece al núcleo; si solo existe por cómo funciona este proveedor (su paginación, sus códigos de error), pertenece al adaptador. Los **reintentos** son un caso gris: una política de reintentos técnica vive en el adaptador; “si el pago falla, ofrecer otro método” es del núcleo.',
      },
    ],
    summary: [
      'Un adaptador **solo traduce**; nunca decide reglas del negocio.',
      '**Primarios**: pantalla, deep link, widget, atajo, notificación, prueba → todos usan el mismo puerto de entrada.',
      '**Secundarios**: API, base de datos, Keychain, analítica, reloj → implementan puertos de salida.',
      'Un puerto puede tener **muchos adaptadores** (real, falso, demo, lento) sin tocar el núcleo.',
      'Errores: reglas en adaptadores, tipos técnicos que escapan, adaptadores que se saltan el núcleo.',
    ],
    sources: [COCKBURN, NETFLIX],
    lessons: [
      {
        title: 'Tipos de adaptadores',
        questions: [
          { t: 'mc', q: '¿Qué hace un adaptador?', opts: ['Traduce entre una tecnología y un puerto', 'Decide las reglas del negocio', 'Define los puertos', 'Nada'], a: 0, ex: 'Solo traduce.' },
          { t: 'mc', q: '¿Cuál es un adaptador primario?', opts: ['Un deep link que llama a placeOrder', 'Un cliente HTTP de pagos', 'Room', 'El Keychain'], a: 0, ex: 'Maneja el núcleo desde afuera.' },
          { t: 'mc', q: '¿Cuál es un adaptador secundario?', opts: ['Un repositorio con SwiftData que guarda pedidos', 'La pantalla del menú', 'Una prueba automática', 'Un widget'], a: 0, ex: 'Implementa un puerto de salida.' },
          { t: 'tf', q: 'El reloj del sistema puede tratarse como un actor secundario con su propio puerto.', a: true, ex: 'Así puedes fijar la hora en pruebas.' },
          { t: 'mc', q: 'La pantalla y un deep link de “repetir pedido” deberían…', opts: ['Usar el mismo puerto de entrada', 'Tener cada uno sus propias reglas', 'Llamar directo a la base de datos', 'Ser el mismo archivo'], a: 0, ex: 'Así nunca se contradicen.' },
        ],
      },
      {
        title: 'Traducción y errores',
        questions: [
          { t: 'mc', q: 'Un HTTP 402 del proveedor de pagos debe salir del adaptador como…', opts: ['PaymentError.declined (error del núcleo)', 'El HTTPError original', 'Un JSON', 'Nada'], a: 0, ex: 'El adaptador traduce lo técnico.' },
          { t: 'mc', q: '“Si el monto es mayor a 1,000 pide confirmación” dentro de HTTPPayments es…', opts: ['Una regla del núcleo en el lugar equivocado', 'Correcto', 'Una traducción', 'Un puerto'], a: 0, ex: 'Las reglas viven en el núcleo.' },
          { t: 'mc', q: '¿Para qué sirve `SlowPayments`?', opts: ['Probar los estados de carga de la UI', 'Cobrar más caro', 'Producción', 'Nada'], a: 0, ex: 'Un adaptador más para el mismo puerto.' },
          { t: 'tf', q: 'La pantalla puede llamar directo al adaptador de base de datos para ahorrar tiempo.', a: false, ex: 'Se salta el núcleo y sus reglas.' },
          { t: 'mc', q: 'La paginación de la API de un proveedor pertenece…', opts: ['Al adaptador', 'Al núcleo', 'Al puerto de entrada', 'A la pantalla'], a: 0, ex: 'Existe por cómo funciona ese proveedor.' },
        ],
      },
    ],
  },

  /* ===================== 1.4 ACTORES, FRONTERA Y DEPENDENCIAS ===================== */
  {
    id: 'hx-actors',
    module: M1,
    title: 'La frontera y la dirección de las dependencias',
    subtitle: 'Adentro, afuera y quién conoce a quién',
    icon: '🧭',
    color: '#7C3AED',
    intro: 'Ya conoces las piezas. Ahora la regla que las mantiene ordenadas: **todo depende del núcleo y el núcleo no depende de nada externo**. Verás dónde está exactamente la frontera, cómo se ve en módulos de Swift y Gradle, y cómo el núcleo puede llamar al exterior sin conocerlo.',
    glossary: [
      { term: 'Frontera de la aplicación', def: 'La línea entre el núcleo (adentro) y los adaptadores y actores (afuera). Los puertos están justo en ella.' },
      { term: 'Dependencia de código', def: 'Qué archivo o módulo menciona (importa) a cuál.' },
      { term: 'Flujo de control', def: 'Quién llama a quién cuando el programa se ejecuta.' },
      { term: 'Inversión de dependencias (DIP)', def: 'El núcleo define el contrato y el adaptador lo implementa; así la dependencia apunta al núcleo aunque el núcleo sea quien llama.' },
      { term: 'Módulo / paquete', def: 'Una unidad de código que se compila por separado (Swift Package, módulo de Gradle) y controla qué ve de otros.' },
      { term: 'import', def: 'Instrucción que permite usar código de otro módulo o framework.' },
      { term: 'Grafo de dependencias', def: 'El dibujo de qué módulo depende de cuál.' },
    ],
    reading: [
      {
        h: 'Adentro y afuera',
        p: 'Imagina el hexágono con una línea en su borde:\n\n• **Adentro**: el núcleo. Sus modelos, sus reglas, sus servicios y **la definición de los puertos**.\n• **En el borde**: los puertos (contratos).\n• **Afuera**: los adaptadores (UI, API, base de datos…) y, más afuera aún, los actores (personas, servidores, pruebas).\n\nTodo lo que cruza la frontera lo hace **a través de un puerto** y **en los tipos del núcleo**.',
        diagram: {
          kind: 'flow',
          steps: [
            { icon: '🙋', t: 'Actores primarios', d: 'persona, prueba', c: '#16A34A' },
            { icon: '🖥️', t: 'Adaptadores primarios', d: 'UI, deep link', c: '#16A34A' },
            { icon: '⬡', t: 'Núcleo + puertos', d: 'reglas y contratos', c: '#F59E0B' },
            { icon: '🔧', t: 'Adaptadores secundarios', d: 'HTTP, BD', c: '#2563EB' },
            { icon: '🗄️', t: 'Actores secundarios', d: 'servidor, disco', c: '#2563EB' },
          ],
          caption: 'Las flechas de dependencia del código apuntan siempre hacia el centro.',
        },
      },
      {
        h: 'La regla: todo apunta al núcleo',
        p: 'La regla de dependencias de la arquitectura hexagonal:\n\n**Los adaptadores dependen del núcleo. El núcleo no depende de ningún adaptador ni de ninguna tecnología externa.**\n\n• El adaptador primario **importa** el núcleo para llamar al puerto de entrada.\n• El adaptador secundario **importa** el núcleo para implementar el puerto de salida.\n• El núcleo **no importa** SwiftUI, Compose, URLSession, Retrofit, Room ni SwiftData.',
        example: 'Las tomas de corriente de tu casa siguen una norma. Los fabricantes de aparatos **dependen** de esa norma (diseñan sus enchufes para ella). La norma no depende de ningún aparato: no cambia porque salga una licuadora nueva.',
      },
      {
        h: '¿Cómo llama el núcleo al exterior sin conocerlo?',
        p: 'Aquí parece haber una contradicción: el núcleo **llama** a la base de datos (flujo de control hacia afuera), pero **no puede depender** de ella. La solución es la **inversión de dependencias**:\n\n1. El núcleo define el puerto `ForStoringOrders` (un contrato).\n2. El núcleo recibe “algo que cumple `ForStoringOrders`” por su constructor.\n3. Afuera, `SwiftDataOrders` / `RoomOrders` implementa ese contrato.\n4. El configurador le pasa al núcleo la implementación real.\n\nEn ejecución el núcleo llama a la base de datos; en el código, solo conoce el contrato.',
        code: {
          swift: String.raw`// NÚCLEO — no importa nada de persistencia
public protocol ForStoringOrders: Sendable {
    func save(_ order: Order) async throws
}

public struct CoffeeShop {
    private let orders: ForStoringOrders            // depende del contrato
    public init(orders: ForStoringOrders) { self.orders = orders }
}

// ADAPTADOR — importa el núcleo y SwiftData
import SwiftData
import CoffeeCore

struct SwiftDataOrders: ForStoringOrders {          // la flecha apunta al núcleo
    let container: ModelContainer
    func save(_ order: Order) async throws { /* inserta un OrderRecord */ }
}`,
          kotlin: String.raw`// NÚCLEO — no importa nada de persistencia
interface ForStoringOrders {
    suspend fun save(order: Order)
}

class CoffeeShop(private val orders: ForStoringOrders)   // depende del contrato

// ADAPTADOR — importa el núcleo y Room
import com.cafe.core.ForStoringOrders
import com.cafe.core.Order

class RoomOrders(private val dao: OrderDao) : ForStoringOrders {  // la flecha apunta al núcleo
    override suspend fun save(order: Order) = dao.insert(order.toEntity())
}`,
        },
      },
      {
        h: 'Hacerlo cumplir con módulos',
        p: 'Las reglas que solo están “en la cabeza” del equipo se rompen. Si separas el núcleo en su **propio módulo**, el compilador **impide** romper la regla: el módulo del núcleo literalmente no puede ver a los adaptadores.\n\n• **iOS**: un Swift Package con targets `CoffeeCore` (sin dependencias), `CoffeeAdapters` (depende de `CoffeeCore`) y la app que une todo.\n• **Android**: módulos de Gradle `:core` (Kotlin puro, sin Android), `:adapters:*` y `:app`.',
        code: {
          swift: String.raw`// Package.swift
// swift-tools-version: 6.0
import PackageDescription

let package = Package(
    name: "Coffee",
    platforms: [.iOS(.v17)],
    products: [.library(name: "CoffeeCore", targets: ["CoffeeCore"])],
    targets: [
        .target(name: "CoffeeCore"),                                   // ⬡ sin dependencias
        .target(name: "CoffeeAdapters", dependencies: ["CoffeeCore"]), // → núcleo
        .testTarget(name: "CoffeeCoreTests", dependencies: ["CoffeeCore"]),
    ]
)`,
          kotlin: String.raw`// settings.gradle.kts
include(":core", ":adapters:http", ":adapters:room", ":app")

// core/build.gradle.kts  — Kotlin puro: ni Android ni Retrofit
plugins { kotlin("jvm") }
dependencies {
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.9.0")
    testImplementation(kotlin("test"))
}

// adapters/room/build.gradle.kts
dependencies {
    implementation(project(":core"))           // → núcleo
    implementation("androidx.room:room-ktx:2.7.0")
}`,
        },
        deep: 'Un núcleo en un módulo **JVM puro** (sin el plugin de Android) es una garantía fuerte: si alguien intenta usar `Context` o `android.util.Log` en el núcleo, no compila. En Swift, además del módulo separado, el **control de acceso** (`public` vs `internal`) define exactamente qué parte del núcleo ven los adaptadores: típicamente los puertos, los modelos y los servicios, pero no los detalles internos. Las versiones de dependencias del ejemplo son ilustrativas; usa las vigentes en tu proyecto.',
      },
      {
        h: 'Señales de que la frontera se rompió',
        p: '• El núcleo tiene `import SwiftUI`, `import UIKit`, `import android.*`, `import retrofit2`, `import androidx.room`.\n• Un modelo del núcleo tiene anotaciones de una tecnología: `@Model`, `@Entity`, `@SerializedName`, `Codable` “porque el JSON lo pide”.\n• Un puerto recibe o devuelve un tipo técnico (`Data`, `Response`, `Cursor`).\n• Un servicio del núcleo crea sus propios adaptadores (`let api = URLSession.shared`).',
        warn: 'La más sutil: anotar los modelos del núcleo con `@Entity` o `@Serializable` “para ahorrar un mapper”. Funciona al principio, pero el núcleo ya depende de Room o del formato JSON. Si decides hacerlo por pragmatismo, que sea una decisión consciente y documentada.',
      },
    ],
    summary: [
      'Adentro: el núcleo y sus puertos. Afuera: adaptadores y actores.',
      'Regla: **los adaptadores dependen del núcleo; el núcleo no depende de nada externo**.',
      'La **inversión de dependencias** permite que el núcleo llame al exterior conociendo solo contratos.',
      'Los **módulos** (Swift Package, Gradle) hacen que el compilador cumpla la regla.',
      'Señales de ruptura: imports de frameworks en el núcleo, anotaciones técnicas en modelos, tipos técnicos en puertos.',
    ],
    sources: [COCKBURN, link('Swift.org · Package Manager', 'https://www.swift.org/documentation/package-manager/'), link('Android Developers · Guide to Android app modularization', 'https://developer.android.com/topic/modularization')],
    lessons: [
      {
        title: 'La frontera',
        questions: [
          { t: 'mc', q: '¿Dónde están los puertos?', opts: ['En la frontera del núcleo', 'Dentro de los adaptadores', 'En el servidor', 'En la base de datos'], a: 0, ex: 'Son el borde del hexágono.' },
          { t: 'mc', q: '¿Cuál es la regla de dependencias?', opts: ['Los adaptadores dependen del núcleo; el núcleo de nada externo', 'El núcleo depende de los adaptadores', 'Todos dependen de todos', 'La UI depende de la base de datos'], a: 0, ex: 'Todo apunta al centro.' },
          { t: 'mc', q: 'El núcleo llama a la base de datos en ejecución. ¿Cómo evita depender de ella?', opts: ['Define un puerto y recibe la implementación por constructor', 'Importando Room', 'Copiando el código de la BD', 'No puede'], a: 0, ex: 'Inversión de dependencias.' },
          { t: 'tf', q: 'El adaptador SwiftDataOrders importa el núcleo.', a: true, ex: 'La flecha apunta hacia el núcleo.' },
          { t: 'mc', q: '¿Qué NO debería importar el núcleo?', opts: ['SwiftUI o Retrofit', 'Foundation básica / kotlin stdlib', 'Sus propios modelos', 'Corrutinas básicas'], a: 0, ex: 'Son tecnologías externas.' },
        ],
      },
      {
        title: 'Módulos y señales',
        questions: [
          { t: 'mc', q: '¿Por qué separar el núcleo en su propio módulo?', opts: ['Para que el compilador impida romper la regla', 'Para que la app pese más', 'Porque Xcode lo exige', 'Para cambiar colores'], a: 0, ex: 'El núcleo no puede ver a los adaptadores.' },
          { t: 'mc', q: 'En Android, ¿qué plugin conviene para el módulo :core?', opts: ['kotlin("jvm") (Kotlin puro)', 'com.android.application', 'Compose', 'Room'], a: 0, ex: 'Sin Android, no puede usar Context por accidente.' },
          { t: 'mc', q: 'Un modelo del núcleo con `@Entity` de Room…', opts: ['Hace que el núcleo dependa de Room', 'Es obligatorio', 'Mejora el núcleo', 'No tiene efecto'], a: 0, ex: 'Es una ruptura sutil de la frontera.' },
          { t: 'tf', q: 'Un servicio del núcleo que crea `URLSession.shared` respeta la frontera.', a: false, ex: 'Crea su propia dependencia técnica.' },
          { t: 'mc', q: 'En el Package.swift, ¿de quién depende `CoffeeAdapters`?', opts: ['De CoffeeCore', 'De nadie', 'De la app', 'De los tests'], a: 0, ex: 'Los adaptadores dependen del núcleo.' },
        ],
      },
    ],
  },
]
