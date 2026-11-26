// Clean Architecture · Módulo 0: Antes de empezar (sin tecnicismos)
// Para personas que no programan o que empiezan: qué es la arquitectura de software y el
// vocabulario mínimo de programación que usa el resto del curso, con ejemplos en Swift y Kotlin.
import { link, fowler } from '../sources.js'

const M0 = 'Módulo 0 · Antes de empezar (sin tecnicismos)'
const BOOK = link('Libro · Clean Architecture (R. C. Martin, 2017)', 'https://www.oreilly.com/library/view/clean-architecture-a/9780134494272/')

export const cleanZero = [
  /* ===================== 0.1 ¿QUÉ ES LA ARQUITECTURA DE SOFTWARE? ===================== */
  {
    id: 'ca-zero-what',
    module: M0,
    title: '¿Qué es la arquitectura de software?',
    subtitle: 'La idea completa del curso, explicada con una casa y un restaurante',
    icon: '🏠',
    color: '#0EA5A4',
    intro: 'No necesitas saber programar para esta lectura. Vas a entender qué significa “arquitectura” en el software, por qué importa aunque la app “ya funcione” y cuál es la gran idea de **Clean Architecture** en una sola frase.',
    glossary: [
      { term: 'Software / app', def: 'Un programa: instrucciones que sigue una computadora o un teléfono.' },
      { term: 'Código', def: 'El texto que escriben los programadores con esas instrucciones, en un lenguaje como Swift (iPhone) o Kotlin (Android).' },
      { term: 'Arquitectura de software', def: 'La forma en que se divide una app en partes y cómo se comunican entre ellas. Como el plano de una casa.' },
      { term: 'Regla de negocio', def: 'Una regla que existe por el negocio, no por la tecnología.', ex: '“El envío es gratis en compras desde $300.”' },
      { term: 'Detalle (técnico)', def: 'Algo que la app usa pero que podría cambiarse sin cambiar el negocio: la pantalla, la base de datos, el servidor.' },
      { term: 'Mantenimiento', def: 'Todo el trabajo de cambiar, arreglar y mejorar una app después de que existe. Es la mayor parte del trabajo real.' },
      { term: 'Bug', def: 'Un error en el programa.' },
    ],
    reading: [
      {
        h: 'Una app funciona… ¿y luego qué?',
        p: 'Hacer que una app funcione **hoy** es la parte fácil. Lo difícil viene después: agregar funciones, corregir errores, cambiar de proveedor, adaptarse a un nuevo diseño. Una app exitosa vive años y cambia **todo el tiempo**.\n\nLa **arquitectura de software** es el conjunto de decisiones sobre **cómo se divide** la app en partes y **cómo se comunican**. Una buena arquitectura hace que los cambios sean baratos y seguros. Una mala hace que cada cambio rompa otra cosa.',
        example: 'Piensa en una casa. Si la tubería del agua pasa por dentro de la pared de la sala y se rompe, tienes que tirar la pared. Si la casa se diseñó con un ducto de registro, abres una tapa y listo. Las dos casas “funcionan”, pero una es mucho más fácil de mantener.',
      },
      {
        h: 'Mal organizada vs bien organizada',
        p: 'Imagina un restaurante pequeño donde **una sola persona** toma pedidos, cocina, cobra, compra ingredientes y lava platos. Funciona mientras hay pocos clientes. Pero si esa persona se enferma, si cambia el proveedor de tortillas o si llegan 50 clientes, todo colapsa.\n\nUn restaurante organizado tiene **puestos**: meseros, cocina, caja, compras. Cada uno sabe su trabajo y se comunican con reglas claras (la comanda). Puedes cambiar de proveedor sin reentrenar a los meseros, o cambiar el menú impreso sin tocar la cocina.\n\nCon el código pasa lo mismo. Una app desordenada mete en **un solo archivo** la pantalla, las reglas del negocio, la conexión a internet y el guardado de datos. Una app bien organizada separa esas responsabilidades.',
        diagram: {
          kind: 'compare',
          left: '🍝 Todo mezclado',
          right: '🍽️ Por puestos (capas)',
          rows: [
            ['Una persona hace todo', 'Cada puesto tiene una responsabilidad'],
            ['Cambiar algo rompe otra cosa', 'Cambias un puesto sin afectar a los demás'],
            ['Difícil de revisar si está bien', 'Puedes revisar cada puesto por separado'],
            ['Funciona al inicio… luego duele', 'Cuesta un poco más al inicio, ahorra mucho después'],
          ],
        },
      },
      {
        h: 'La gran idea: el corazón y los detalles',
        p: 'Toda app tiene dos tipos de cosas:\n\n• El **corazón**: las **reglas del negocio**. Lo que hace única a la app y que existiría aunque no hubiera computadoras. Ej.: “no se puede vender un producto sin existencias”, “el envío es gratis desde $300”, “la contraseña debe tener al menos 8 caracteres”.\n• Los **detalles**: la **tecnología** que se usa para mostrar y guardar las cosas. La pantalla, el servidor, la base de datos, el diseño. Son importantes, pero **cambian seguido**.\n\n**Clean Architecture** (arquitectura limpia), propuesta por Robert C. Martin, se resume en una frase: **protege el corazón de los detalles**. Las reglas del negocio no deben depender de la pantalla ni de la base de datos; al revés, los detalles se “enchufan” al corazón.',
        diagram: {
          kind: 'flow',
          steps: [
            { icon: '📱', t: 'Pantalla', d: 'detalle', c: '#16A34A' },
            { icon: '❤️', t: 'Reglas del negocio', d: 'el corazón', c: '#DC2626' },
            { icon: '🌐', t: 'Internet / base de datos', d: 'detalle', c: '#2563EB' },
          ],
          arrows: ['depende de →', '← depende de'],
          caption: 'Los detalles dependen del corazón; el corazón no depende de nadie.',
        },
        example: 'Un banco tenía reglas para calcular intereses mucho antes de existir las apps. Si mañana cambia su app por una nueva, o su base de datos por otra, las reglas de intereses **no deberían cambiar**.',
      },
      {
        h: '¿Qué ganas con una buena arquitectura?',
        p: '• **Cambios más baratos**: cambiar de servidor o de diseño no obliga a reescribir las reglas.\n• **Menos errores**: cada parte es pequeña y fácil de entender.\n• **Pruebas automáticas**: puedes comprobar las reglas del negocio en segundos, sin abrir la app ni conectarte a internet.\n• **Trabajo en equipo**: varias personas trabajan en partes distintas sin pisarse.\n• **Reutilizar**: la misma lógica sirve para la app de iPhone, el widget o el reloj.',
        warn: 'Arquitectura no significa complicar. Una app muy pequeña no necesita todas las capas. Al final del curso verás cuándo vale la pena y cuándo es exceso.',
      },
      {
        h: 'Cómo está organizado este curso',
        p: 'El curso avanza de lo simple a lo avanzado:\n\n• **Módulo 0** (aquí): la idea general y el vocabulario mínimo de programación.\n• **Módulo 1 · Principios de diseño**: por qué importa la arquitectura y los **5 principios SOLID** a fondo, uno por uno, con código malo y bueno.\n• **Módulo 2 · La arquitectura limpia**: las capas, la regla de dependencia, casos de uso, puertos y cómo se comunican las capas.\n• **Módulo 3 · En apps reales**: dominio, datos, presentación e inyección de dependencias en Swift (iOS) y Kotlin (Android).\n• **Módulo 4 · Calidad**: pruebas y cuándo no exagerar.\n• **Módulo 5 · Proyecto final**: un **login completo** construido paso a paso con Clean Architecture, en Swift y Kotlin.\n\nCada lectura tiene **palabras clave** explicadas, partes **“en palabras simples”** y apartados **“🔬 Para profundizar”** para perfiles técnicos.',
      },
    ],
    summary: [
      'La **arquitectura** es cómo divides la app en partes y cómo se comunican.',
      'Su objetivo es que **cambiar** la app sea barato y seguro.',
      'Clean Architecture: **protege las reglas del negocio** (el corazón) de los **detalles** (pantalla, internet, base de datos).',
      'Los detalles dependen del corazón, nunca al revés.',
    ],
    sources: [BOOK, fowler('architecture/', 'Software Architecture Guide')],
    lessons: [
      {
        title: 'La idea general',
        questions: [
          { t: 'mc', q: '¿Qué es la arquitectura de software?', opts: ['Cómo se divide una app en partes y cómo se comunican', 'El diseño de los colores de la app', 'La marca del teléfono', 'El precio de la app'], a: 0, ex: 'Es como el plano de una casa, pero para el código.' },
          { t: 'mc', q: '¿Cuál es el objetivo principal de una buena arquitectura?', opts: ['Que cambiar la app sea barato y seguro', 'Que la app tenga más pantallas', 'Que el código sea más largo', 'Que nadie lo entienda'], a: 0, ex: 'Las apps cambian todo el tiempo; la arquitectura reduce el costo de esos cambios.' },
          { t: 'mc', q: '“El envío es gratis en compras desde $300” es…', opts: ['Una regla de negocio', 'Un detalle técnico', 'Un error', 'Un color'], a: 0, ex: 'Existiría aunque no hubiera app: es del negocio.' },
          { t: 'mc', q: '¿Cuál de estos es un **detalle** técnico?', opts: ['La base de datos que se usa', 'La regla de envío gratis', 'Que no se venda sin existencias', 'El cálculo de intereses del banco'], a: 0, ex: 'La base de datos podría cambiarse sin cambiar el negocio.' },
          { t: 'tf', q: 'En Clean Architecture, las reglas del negocio dependen de la pantalla.', a: false, ex: 'Es al revés: la pantalla depende de las reglas.' },
        ],
      },
      {
        title: 'Beneficios',
        questions: [
          { t: 'mc', q: 'En el restaurante “por puestos”, ¿qué ventaja hay?', opts: ['Puedes cambiar un puesto sin afectar a los demás', 'Todo lo hace una sola persona', 'No hace falta cocinar', 'No hay clientes'], a: 0, ex: 'Igual que las capas en una app.' },
          { t: 'tf', q: 'Con una buena arquitectura puedes probar las reglas del negocio sin abrir la app.', a: true, ex: 'Es una de sus mayores ventajas.' },
          { t: 'mc', q: 'Resume Clean Architecture en una frase.', opts: ['Protege el corazón (reglas) de los detalles (tecnología)', 'Usa siempre la base de datos más cara', 'Haz todo en un archivo', 'Nunca hagas pruebas'], a: 0, ex: 'Los detalles se enchufan al corazón.' },
          { t: 'tf', q: 'Toda app, aunque sea muy pequeña, debe tener todas las capas posibles.', a: false, ex: 'La arquitectura tiene costo; se adapta al tamaño del problema.' },
          { t: 'order', q: 'Ordena el ciclo de vida típico de una app.', lines: ['Se crea la primera versión', 'Los usuarios piden cambios', 'Se agregan funciones y se corrigen errores', 'Se sigue cambiando durante años'], ex: 'El mantenimiento es la mayor parte del trabajo.' },
        ],
      },
    ],
  },

  /* ===================== 0.2 VOCABULARIO DE PROGRAMACIÓN ===================== */
  {
    id: 'ca-zero-basics',
    module: M0,
    title: 'El vocabulario de programación que necesitas',
    subtitle: 'Funciones, tipos, protocolos e interfaces, dependencias y capas',
    icon: '🔤',
    color: '#8B5CF6',
    intro: 'El resto del curso usa algunas palabras de programación una y otra vez. Aquí las explicamos de la forma más simple posible, con un ejemplo de la vida real y un pedacito de código en **Swift** (iPhone) y **Kotlin** (Android). Usa las pestañas para cambiar de lenguaje.',
    glossary: [
      { term: 'Swift / Kotlin', def: 'Los lenguajes con que se programan las apps de iPhone (Swift) y de Android (Kotlin).' },
      { term: 'Variable / constante', def: 'Un nombre que guarda un valor. En Swift `var` cambia y `let` no; en Kotlin, `var` y `val`.' },
      { term: 'Función', def: 'Un bloque de código con nombre que hace una tarea; recibe datos y puede devolver un resultado. Como una receta.' },
      { term: 'Tipo', def: 'La “clase de cosa” que es un dato: texto (`String`), número (`Int`), o uno que tú definas (`Usuario`).' },
      { term: 'struct / class / data class', def: 'Formas de crear tus propios tipos: un molde con datos (propiedades) y acciones (métodos).' },
      { term: 'Objeto / instancia', def: 'Una cosa concreta hecha con un molde. El molde es “Usuario”; el objeto es “Ana”.' },
      { term: 'Protocolo (Swift) / interface (Kotlin)', def: 'Un **contrato**: dice qué debe poder hacer algo, sin decir cómo. Es la pieza más importante de este curso.' },
      { term: 'Implementación', def: 'El código concreto que cumple un contrato.' },
      { term: 'Dependencia', def: 'Algo que una parte del código necesita para funcionar. Si A usa a B, A depende de B.' },
      { term: 'Inyección de dependencias', def: 'Darle a una pieza lo que necesita desde afuera, en lugar de que lo cree ella misma.' },
      { term: 'Capa', def: 'Un grupo de código con una misma responsabilidad: pantalla, reglas, datos.' },
      { term: 'Módulo / paquete', def: 'Una carpeta de código que se compila por separado y decide qué muestra al exterior.' },
      { term: 'async / suspend', def: 'Marca funciones que tardan (como pedir datos a internet) sin congelar la pantalla. `async` en Swift, `suspend` en Kotlin.' },
      { term: 'Prueba unitaria (test)', def: 'Código que verifica automáticamente que otra parte del código hace lo correcto.' },
    ],
    reading: [
      {
        h: 'Funciones: recetas con nombre',
        p: 'Una **función** es un bloque de código con nombre que hace **una tarea**. Recibe datos (**parámetros**) y puede devolver un **resultado**. Es como una receta: “dame harina y huevos (parámetros) y te devuelvo un pastel (resultado)”.',
        code: {
          swift: String.raw`// Recibe un precio y devuelve el precio con IVA
func precioConIVA(_ precio: Double) -> Double {
    return precio * 1.16
}

let total = precioConIVA(100)   // 116.0`,
          kotlin: String.raw`// Recibe un precio y devuelve el precio con IVA
fun precioConIVA(precio: Double): Double {
    return precio * 1.16
}

val total = precioConIVA(100.0)   // 116.0`,
        },
      },
      {
        h: 'Tipos y objetos: moldes y cosas',
        p: 'Un **tipo** describe una clase de cosa: qué datos tiene (**propiedades**) y qué puede hacer (**métodos**). Lo creas con `struct` o `class` en Swift, y con `data class` o `class` en Kotlin.\n\nUn **objeto** (o **instancia**) es una cosa concreta hecha con ese molde. “Usuario” es el molde; “Ana, ana@mail.com” es un objeto.',
        code: {
          swift: String.raw`struct Usuario {
    let nombre: String
    let correo: String

    func saludo() -> String { "Hola, " + nombre }
}

let ana = Usuario(nombre: "Ana", correo: "ana@mail.com")
print(ana.saludo())   // Hola, Ana`,
          kotlin: String.raw`data class Usuario(
    val nombre: String,
    val correo: String,
) {
    fun saludo(): String = "Hola, " + nombre
}

val ana = Usuario(nombre = "Ana", correo = "ana@mail.com")
println(ana.saludo())   // Hola, Ana`,
        },
        example: 'El molde “Pedido” dice que todo pedido tiene productos y un total. Cada pedido que hace un cliente es un objeto distinto hecho con ese molde.',
      },
      {
        h: 'Protocolos e interfaces: contratos',
        p: 'Esta es **la idea más importante del curso**. Un **protocolo** (Swift) o una **interface** (Kotlin) es un **contrato**: dice **qué** debe poder hacer algo, pero **no cómo**. Luego, distintos tipos pueden **cumplir** ese contrato, cada uno a su manera.\n\nPiensa en un **enchufe**: el contrato dice “dos patitas, 127 volts”. A tu lámpara no le importa si la luz viene de una hidroeléctrica o de paneles solares: solo necesita que el enchufe cumpla el contrato.',
        code: {
          swift: String.raw`// El contrato: "algo que sabe enviar notificaciones"
protocol Notificador {
    func enviar(_ mensaje: String)
}

// Dos formas distintas de cumplirlo
struct NotificadorPush: Notificador {
    func enviar(_ mensaje: String) { /* enviar push */ }
}
struct NotificadorCorreo: Notificador {
    func enviar(_ mensaje: String) { /* enviar email */ }
}`,
          kotlin: String.raw`// El contrato: "algo que sabe enviar notificaciones"
interface Notificador {
    fun enviar(mensaje: String)
}

// Dos formas distintas de cumplirlo
class NotificadorPush : Notificador {
    override fun enviar(mensaje: String) { /* enviar push */ }
}
class NotificadorCorreo : Notificador {
    override fun enviar(mensaje: String) { /* enviar email */ }
}`,
        },
        tip: 'Cuando en el curso leas “depende de una abstracción”, piensa: “depende del **contrato** (el enchufe), no de la **implementación** concreta (la planta de luz)”.',
      },
      {
        h: 'Dependencias e inyección',
        p: 'Si el código A **usa** al código B, decimos que A **depende** de B. Las dependencias no son malas, pero si A crea a B por dentro, quedan “soldados”: no puedes cambiar B sin abrir A.\n\nLa **inyección de dependencias** consiste en **dárselo desde afuera**. En vez de que la cafetera fabrique su propio café, tú le pones el café que quieras. Así puedes cambiar la pieza (o usar una falsa para pruebas) sin tocar el código que la usa.',
        code: {
          swift: String.raw`// ❌ Soldado: crea su propia dependencia
struct AvisoPedido {
    let notificador = NotificadorPush()
}

// ✅ Inyectado: la recibe desde afuera (cualquier Notificador)
struct AvisoPedidoFlexible {
    let notificador: Notificador
    func pedidoListo() { notificador.enviar("Tu pedido está listo") }
}

let aviso = AvisoPedidoFlexible(notificador: NotificadorCorreo())`,
          kotlin: String.raw`// ❌ Soldado: crea su propia dependencia
class AvisoPedido {
    private val notificador = NotificadorPush()
}

// ✅ Inyectado: la recibe desde afuera (cualquier Notificador)
class AvisoPedidoFlexible(private val notificador: Notificador) {
    fun pedidoListo() = notificador.enviar("Tu pedido está listo")
}

val aviso = AvisoPedidoFlexible(NotificadorCorreo())`,
        },
      },
      {
        h: 'Capas, módulos y pruebas',
        p: '• Una **capa** agrupa código con la misma responsabilidad. En este curso verás tres: **Presentación** (lo que se ve), **Dominio** (las reglas) y **Datos** (de dónde vienen y a dónde van los datos).\n• Un **módulo** o **paquete** es una carpeta de código que se compila por separado y decide qué deja ver al exterior. Sirve para que el compilador **impida** que una capa use lo que no debe.\n• Una **prueba unitaria** es código que comprueba automáticamente que otra parte funciona. Gracias a los contratos, puedes probar una regla con una implementación **falsa** (por ejemplo, un servidor de mentira) sin internet.',
        code: {
          swift: String.raw`import Testing

@Test func precioConIVAEsCorrecto() {
    #expect(precioConIVA(100) == 116)
}`,
          kotlin: String.raw`import kotlin.test.Test
import kotlin.test.assertEquals

class PrecioTest {
    @Test fun precioConIVAEsCorrecto() {
        assertEquals(116.0, precioConIVA(100.0), 0.001)
    }
}`,
        },
      },
      {
        h: 'Código que tarda: async y suspend',
        p: 'Pedir datos a internet o leer una base de datos **tarda**. Si la app se quedara esperando sin hacer nada, la pantalla se congelaría. Por eso Swift marca esas funciones con `async` (y se llaman con `await`) y Kotlin con `suspend`. Significa: “esto puede tardar; mientras tanto, la app sigue respondiendo”. Algunas también pueden **fallar** (`throws` en Swift).',
        code: {
          swift: String.raw`// Puede tardar (async) y puede fallar (throws)
func descargarPerfil() async throws -> Usuario { /* … */ }

let perfil = try await descargarPerfil()`,
          kotlin: String.raw`// Puede tardar (suspend); los errores se lanzan como excepciones
suspend fun descargarPerfil(): Usuario { /* … */ }

val perfil = descargarPerfil()   // dentro de una corrutina`,
        },
      },
    ],
    summary: [
      '**Función**: receta con nombre. **Tipo**: molde. **Objeto**: cosa hecha con el molde.',
      '**Protocolo / interface**: un contrato que dice qué hacer, no cómo. La pieza clave del curso.',
      '**Dependencia**: lo que una pieza necesita. **Inyectarla** es dársela desde afuera.',
      '**Capas** separan responsabilidades; **módulos** las hacen cumplir; **pruebas** verifican que todo funciona.',
      '`async` / `suspend` marcan código que tarda sin congelar la pantalla.',
    ],
    sources: [
      link('Swift.org · The Swift Programming Language', 'https://docs.swift.org/swift-book/'),
      link('Kotlin Docs · Basic syntax', 'https://kotlinlang.org/docs/basic-syntax.html'),
      fowler('articles/injection.html', 'Inversion of Control Containers and the Dependency Injection pattern'),
    ],
    lessons: [
      {
        title: 'Funciones, tipos y contratos',
        questions: [
          { t: 'mc', q: '¿Qué es una función?', opts: ['Un bloque de código con nombre que hace una tarea', 'Un tipo de teléfono', 'Una base de datos', 'Un color de la app'], a: 0, ex: 'Como una receta: recibe ingredientes y devuelve un resultado.' },
          { t: 'mc', q: '“Usuario” es el molde y “Ana” es…', opts: ['Un objeto (instancia)', 'Un protocolo', 'Una capa', 'Un módulo'], a: 0, ex: 'Un objeto es una cosa concreta hecha con el molde (tipo).' },
          { t: 'mc', q: '¿Qué es un protocolo (Swift) o una interface (Kotlin)?', opts: ['Un contrato que dice qué hacer, no cómo', 'Un archivo de imagen', 'Una pantalla', 'Una contraseña'], a: 0, ex: 'Como un enchufe: define la forma, no de dónde viene la luz.' },
          { t: 'mc', q: 'En Kotlin, ¿cómo se cumple una interface?', opts: ['class X : MiInterface { override fun … }', 'struct X: MiInterface', 'protocol X', 'func X'], a: 0, ex: 'Se usa `:` y se sobreescriben sus funciones con `override`.' },
          { t: 'fill', q: 'Completa el contrato en Swift.', code: '___ Notificador {\n    func enviar(_ mensaje: String)\n}', opts: ['protocol', 'interface', 'class', 'func'], a: 'protocol', ex: 'En Swift los contratos se llaman `protocol`; en Kotlin, `interface`.' },
        ],
      },
      {
        title: 'Dependencias y pruebas',
        questions: [
          { t: 'mc', q: 'Si el código A usa al código B, decimos que…', opts: ['A depende de B', 'B depende de A', 'No hay relación', 'A y B son el mismo'], a: 0, ex: 'Una dependencia es algo que una pieza necesita.' },
          { t: 'mc', q: '¿Qué es inyectar una dependencia?', opts: ['Dársela desde afuera en lugar de que la pieza la cree', 'Borrarla', 'Copiarla dos veces', 'Ponerla en la pantalla'], a: 0, ex: 'Como ponerle a la cafetera el café que tú quieras.' },
          { t: 'mc', q: '¿Para qué sirve una prueba unitaria?', opts: ['Verificar automáticamente que el código hace lo correcto', 'Diseñar la pantalla', 'Subir la app a la tienda', 'Cobrar a los usuarios'], a: 0, ex: 'Se ejecuta en segundos y avisa si algo se rompió.' },
          { t: 'mc', q: '¿Qué indica `suspend` en Kotlin (o `async` en Swift)?', opts: ['Que la función puede tardar sin congelar la pantalla', 'Que la función está prohibida', 'Que es una variable', 'Que es un color'], a: 0, ex: 'Típico de llamadas a internet o a la base de datos.' },
          { t: 'tf', q: 'Gracias a los contratos, puedes probar una regla con un servidor falso, sin internet.', a: true, ex: 'Inyectas una implementación falsa que cumple el mismo contrato.' },
          { t: 'mc', q: '¿Qué capa guarda las reglas del negocio?', opts: ['Dominio', 'Presentación', 'Datos', 'Ninguna'], a: 0, ex: 'Presentación es lo que se ve; Datos, de dónde vienen los datos; Dominio, las reglas.' },
        ],
      },
    ],
  },
]
