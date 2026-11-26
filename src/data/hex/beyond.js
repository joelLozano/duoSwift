// Curso de Arquitectura hexagonal · Módulo 4: en el mundo real
// Comparación con otras arquitecturas, DDD, apps móviles, antipatrones y migración.
import { link } from '../sources.js'
import { COCKBURN, NETFLIX, FOWLER_LAYERS, GRACA } from './basics.js'

const M4 = 'Módulo 4 · Hexagonal en el mundo real'
const CLEAN = link('Robert C. Martin · The Clean Architecture (2012)', 'https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html')
const ONION = link('Jeffrey Palermo · The Onion Architecture (2008)', 'https://jeffreypalermo.com/2008/07/the-onion-architecture-part-1/')
const DDD = link('Martin Fowler · Domain-Driven Design', 'https://martinfowler.com/bliki/DomainDrivenDesign.html')
const BOUNDED = link('Martin Fowler · Bounded Context', 'https://martinfowler.com/bliki/BoundedContext.html')
const STRANGLER = link('Martin Fowler · Strangler Fig Application', 'https://martinfowler.com/bliki/StranglerFigApplication.html')
const ANDROID_ARCH = link('Android Developers · Guide to app architecture', 'https://developer.android.com/topic/architecture')

export const hexBeyond = [
  /* ===================== 4.1 COMPARACIÓN ===================== */
  {
    id: 'hx-compare',
    module: M4,
    title: 'Hexagonal, capas, Onion y Clean',
    subtitle: 'Qué comparten, en qué se diferencian y cómo elegir',
    icon: '🧅',
    color: '#9333EA',
    intro: 'Si ya hiciste el curso de Clean Architecture, te preguntarás: ¿son lo mismo? Casi. Aquí comparamos **capas clásicas**, **Hexagonal** (2005), **Onion** (2008) y **Clean** (2012): la idea que comparten, lo que aporta cada una y cómo se traduce una a otra.',
    glossary: [
      { term: 'Arquitectura en capas', def: 'Presentación → negocio → datos, apiladas; cada una usa a la de abajo.' },
      { term: 'Onion Architecture', def: 'Jeffrey Palermo (2008): el modelo del dominio al centro, rodeado de servicios del dominio, servicios de aplicación e infraestructura; dependencias hacia el centro.' },
      { term: 'Clean Architecture', def: 'Robert C. Martin (2012): integra Hexagonal, Onion y otras en círculos (entidades, casos de uso, adaptadores, frameworks) con la **regla de dependencia**.' },
      { term: 'Regla de dependencia', def: 'Las dependencias del código solo apuntan hacia adentro, hacia las políticas de más alto nivel.' },
      { term: 'Caso de uso / interactor', def: 'En Clean, una acción de la app; equivale a un servicio de aplicación que implementa un puerto de entrada.' },
      { term: 'Gateway / repositorio', def: 'En Clean, el contrato para acceder a datos; equivale a un puerto de salida.' },
    ],
    reading: [
      {
        h: 'La idea que todas comparten',
        p: 'Hexagonal, Onion y Clean dicen **lo mismo en el fondo**:\n\n1. Las **reglas del negocio** van al centro.\n2. La **tecnología** (UI, base de datos, red, frameworks) va afuera.\n3. Las **dependencias del código apuntan hacia el centro**.\n4. El centro se comunica con lo de afuera por **contratos** (inversión de dependencias).\n\nLa diferencia está en **qué ponen en primer plano** y en **cómo dibujan** el interior.',
        diagram: {
          kind: 'compare',
          left: '🏛️ Arquitectura',
          right: '🔎 Lo que pone en primer plano',
          rows: [
            ['Capas clásicas', 'Separar responsabilidades de arriba abajo (UI, negocio, datos)'],
            ['Hexagonal (Cockburn, 2005)', 'La **frontera**: puertos y adaptadores; simetría entre lado driving y driven'],
            ['Onion (Palermo, 2008)', 'Las **capas internas** del núcleo alrededor del modelo del dominio'],
            ['Clean (Martin, 2012)', 'La **regla de dependencia** y los círculos con nombres (entidades, casos de uso…)'],
          ],
        },
      },
      {
        h: 'Diccionario: de Clean a Hexagonal',
        p: 'Si vienes de Clean Architecture, esta tabla traduce los conceptos:',
        diagram: {
          kind: 'compare',
          left: '🏛️ Clean Architecture',
          right: '⬡ Hexagonal',
          rows: [
            ['Entidades + casos de uso', 'El núcleo (la aplicación)'],
            ['Interfaz del caso de uso (input boundary)', 'Puerto de entrada (driving)'],
            ['Repositorio / gateway (interfaz)', 'Puerto de salida (driven)'],
            ['Controller, Presenter, ViewModel', 'Adaptadores primarios'],
            ['Implementación del repositorio', 'Adaptador secundario'],
            ['Frameworks y drivers', 'Tecnologías detrás de los adaptadores / actores'],
            ['Composition root / main', 'Configurador'],
          ],
          caption: 'Muchos equipos usan ambos vocabularios a la vez.',
        },
        tip: 'Puedes decir con tranquilidad que una app con Clean Architecture bien hecha **también es hexagonal**: tiene un núcleo aislado, puertos y adaptadores.',
      },
      {
        h: 'Lo que aporta específicamente Hexagonal',
        p: '• **Simetría**: la UI y la base de datos son igual de “externas”. No hay “arriba” ni “abajo”, hay **izquierda** (driving) y **derecha** (driven).\n• **Las pruebas como ciudadano de primera**: una prueba es un actor primario más, no un truco.\n• **Pocas reglas sobre el interior**: no te obliga a tener cuatro círculos; solo exige que el núcleo esté aislado detrás de puertos. Eso la hace **ligera** para apps pequeñas.\n• **Vocabulario de la frontera**: actores primarios y secundarios, driving y driven, configurador.',
      },
      {
        h: 'Lo que aportan Onion y Clean',
        p: '• **Onion** detalla el interior: modelo del dominio al centro, luego servicios del dominio, luego servicios de aplicación, y la infraestructura afuera. Útil cuando el dominio es grande.\n• **Clean** da nombres concretos a los círculos y formula la **regla de dependencia** de forma muy clara. También detalla piezas como presenters y modelos de solicitud/respuesta.\n\nNo compiten: puedes usar **Hexagonal para la frontera** y **Onion/Clean para organizar el interior**. Herberto Graça describió esta combinación como “arquitectura explícita”.',
        deep: 'Una diferencia sutil: en Clean Architecture original, el caso de uso llama a un **presenter** a través de un *output boundary* (el resultado “sale” por otro puerto). En Hexagonal y en la mayoría de apps móviles, el puerto de entrada simplemente **devuelve** el resultado (o un flujo) al adaptador primario. Ambas son válidas; la segunda es más natural con `async/await` y corrutinas.',
      },
      {
        h: '¿Cuál uso en mi app?',
        p: '• App pequeña o mediana, con pocas fuentes de datos: **Hexagonal ligera** (núcleo + pocos puertos + adaptadores) suele bastar.\n• App con dominio rico y varios equipos: **Hexagonal en la frontera + Clean/Onion por dentro** (casos de uso, entidades, módulos por capa).\n• Prototipo de una semana: probablemente **ninguna** formal; mantén al menos las reglas fuera de las vistas.\n\nLo importante no es el nombre, sino cumplir los objetivos: núcleo probable sin nada real, tecnologías intercambiables y varias formas de uso sin tocar el núcleo.',
      },
    ],
    summary: [
      'Hexagonal, Onion y Clean comparten: negocio al centro, tecnología afuera, dependencias hacia adentro, contratos en medio.',
      'Hexagonal enfatiza la **frontera** y la **simetría** (driving/driven); Onion, el interior; Clean, la regla de dependencia.',
      'Diccionario: caso de uso ≈ servicio que implementa un puerto de entrada; repositorio ≈ puerto de salida.',
      'Se combinan bien: Hexagonal para la frontera, Clean/Onion para el interior.',
    ],
    sources: [COCKBURN, ONION, CLEAN, FOWLER_LAYERS, GRACA],
    lessons: [
      {
        title: 'Lo común',
        questions: [
          { t: 'mc', q: '¿Qué comparten Hexagonal, Onion y Clean?', opts: ['Negocio al centro y dependencias hacia adentro', 'Que usan seis capas', 'Que prohíben pruebas', 'Que solo sirven para web'], a: 0, ex: 'Es la idea central de las tres.' },
          { t: 'mc', q: '¿En qué pone el foco la arquitectura hexagonal?', opts: ['En la frontera: puertos y adaptadores', 'En el número de capas internas', 'En el diseño visual', 'En la base de datos'], a: 0, ex: 'Y en la simetría driving/driven.' },
          { t: 'mc', q: '¿Quién propuso la Onion Architecture?', opts: ['Jeffrey Palermo', 'Alistair Cockburn', 'Robert C. Martin', 'Martin Fowler'], a: 0, ex: 'En 2008.' },
          { t: 'tf', q: 'Una app con Clean Architecture bien hecha también puede considerarse hexagonal.', a: true, ex: 'Tiene núcleo aislado, puertos y adaptadores.' },
          { t: 'mc', q: 'En hexagonal, en lugar de “arriba” y “abajo” se habla de…', opts: ['Lado driving (izquierda) y lado driven (derecha)', 'Norte y sur', 'Frontend y backend', 'Cliente y servidor'], a: 0, ex: 'Simetría.' },
        ],
      },
      {
        title: 'Traducir y elegir',
        questions: [
          { t: 'mc', q: 'Un repositorio (interfaz) de Clean equivale en hexagonal a…', opts: ['Un puerto de salida', 'Un adaptador primario', 'Un actor primario', 'El configurador'], a: 0, ex: 'Lo que el núcleo necesita.' },
          { t: 'mc', q: 'Un ViewModel equivale en hexagonal a…', opts: ['Parte de un adaptador primario', 'El núcleo', 'Un puerto de salida', 'Un actor secundario'], a: 0, ex: 'Traduce entre la UI y el puerto de entrada.' },
          { t: 'mc', q: 'La implementación del repositorio con Room es…', opts: ['Un adaptador secundario', 'Un puerto de entrada', 'El núcleo', 'Un actor primario'], a: 0, ex: 'Cumple un puerto de salida.' },
          { t: 'mc', q: 'Para una app mediana con pocas fuentes de datos, ¿qué suele bastar?', opts: ['Hexagonal ligera', 'Ninguna separación', 'Diez capas internas', 'Microservicios'], a: 0, ex: 'Núcleo + pocos puertos + adaptadores.' },
          { t: 'tf', q: 'En Clean original el resultado puede salir por un presenter; en muchas apps móviles el puerto de entrada simplemente lo devuelve.', a: true, ex: 'Más natural con async/await y corrutinas.' },
        ],
      },
    ],
  },

  /* ===================== 4.2 HEXAGONAL Y DDD ===================== */
  {
    id: 'hx-ddd',
    module: M4,
    title: 'Hexagonal y Domain-Driven Design',
    subtitle: 'Un lenguaje común, contextos y eventos del dominio',
    icon: '🗺️',
    color: '#B45309',
    intro: 'La arquitectura hexagonal se volvió muy popular junto con **Domain-Driven Design (DDD)**, un enfoque para modelar software complejo a partir del negocio. No necesitas DDD para usar hexagonal, pero se complementan muy bien. Aquí verás los conceptos de DDD que más ayudan dentro de un hexágono.',
    glossary: [
      { term: 'Domain-Driven Design (DDD)', def: 'Enfoque de Eric Evans (2003) para diseñar software complejo modelando el negocio junto con sus expertos.' },
      { term: 'Lenguaje ubicuo', def: 'Las mismas palabras del negocio usadas por todos: en reuniones, en documentos y en el código.' },
      { term: 'Bounded context (contexto delimitado)', def: 'Una frontera dentro de la cual un modelo y sus palabras tienen un significado preciso.' },
      { term: 'Agregado', def: 'Un grupo de objetos que se modifican juntos y protegen sus reglas como una unidad (un `Order` con sus líneas).' },
      { term: 'Evento del dominio', def: 'Algo importante que pasó en el negocio: “PedidoPagado”, “BebidaAgotada”.' },
      { term: 'Anti-corruption layer (ACL)', def: 'Un adaptador que traduce el modelo de otro sistema al tuyo para que sus conceptos no “contaminen” tu núcleo.' },
    ],
    reading: [
      {
        h: 'Lenguaje ubicuo: nombres del negocio en el núcleo',
        p: 'DDD pide que el código hable **el idioma del negocio**. Si el barista dice “comanda”, “bebida”, “extra de leche” y “pedido listo”, el núcleo debería tener `Ticket`, `Drink`, `Extra` y `markReady()`, no `DataItem`, `Entity2` o `updateStatus(3)`.\n\nEn hexagonal esto encaja perfecto: el **núcleo** es donde vive ese lenguaje; los **adaptadores** son donde se traduce a los nombres técnicos del JSON o de las tablas.',
        example: 'Si el servidor llama `sku` a lo que el negocio llama “bebida”, el adaptador traduce `sku → Drink`. El núcleo nunca dice `sku`.',
      },
      {
        h: 'Agregados: reglas que se protegen juntas',
        p: 'Un **agregado** es un grupo de objetos que cambian juntos, con una “raíz” que es la única puerta de entrada. Un `Order` con sus líneas es un agregado: no puedes agregar una línea saltándote al `Order`, porque él verifica que no pase de 10 bebidas.\n\nEn hexagonal, los **puertos de salida de persistencia** suelen guardar y leer **agregados completos**: `ForStoringOrders.save(order)`, no `saveLine(line)`.',
        code: {
          swift: String.raw`public struct Order: Sendable {
    public let id: String
    public private(set) var lines: [Line]                  // solo se cambian a través de Order

    public mutating func add(_ drink: Drink, quantity: Int) throws(OrderError) {
        guard drink.isAvailable else { throw .drinkUnavailable(name: drink.name) }
        guard lines.map(\.quantity).reduce(0, +) + quantity <= 10 else { throw .tooManyItems(max: 10) }
        lines.append(Line(drink: drink, quantity: quantity))
    }
}`,
          kotlin: String.raw`class Order(val id: String) {
    private val _lines = mutableListOf<Line>()
    val lines: List<Line> get() = _lines                    // solo se cambian a través de Order

    fun add(drink: Drink, quantity: Int) {
        if (!drink.isAvailable) throw OrderError.DrinkUnavailable(drink.name)
        if (_lines.sumOf { it.quantity } + quantity > 10) throw OrderError.TooManyItems(10)
        _lines += Line(drink, quantity)
    }
}`,
        },
      },
      {
        h: 'Eventos del dominio y puertos de salida',
        p: 'Cuando algo importante pasa (“el pedido se pagó”), el núcleo puede **anunciarlo** como un evento. ¿Quién se entera? Lo decide un **puerto de salida**: `ForPublishingEvents`. Afuera, adaptadores distintos pueden reaccionar: mostrar una notificación local, enviar analítica, actualizar un widget.\n\nEl núcleo no sabe quién escucha: solo anuncia.',
        code: {
          swift: String.raw`public enum CoffeeEvent: Sendable, Equatable {
    case orderPaid(orderID: String, total: Money)
    case drinkSoldOut(drinkID: String)
}

public protocol ForPublishingEvents: Sendable {
    func publish(_ event: CoffeeEvent) async
}

// En el servicio de aplicación, después de pagar:
// await events.publish(.orderPaid(orderID: order.id, total: order.total))

// Adaptador secundario: notificación local + analítica
struct NotifyAndTrack: ForPublishingEvents {
    let notifier: LocalNotifier
    let analytics: Analytics
    func publish(_ event: CoffeeEvent) async {
        if case .orderPaid(let id, _) = event {
            await notifier.show("Tu pedido " + id + " está en preparación ☕")
            analytics.track("order_paid")
        }
    }
}`,
          kotlin: String.raw`sealed interface CoffeeEvent {
    data class OrderPaid(val orderId: String, val total: Money) : CoffeeEvent
    data class DrinkSoldOut(val drinkId: String) : CoffeeEvent
}

fun interface ForPublishingEvents {
    suspend fun publish(event: CoffeeEvent)
}

// En el servicio de aplicación, después de pagar:
// events.publish(CoffeeEvent.OrderPaid(order.id, order.total))

// Adaptador secundario: notificación local + analítica
class NotifyAndTrack(
    private val notifier: LocalNotifier,
    private val analytics: Analytics,
) : ForPublishingEvents {
    override suspend fun publish(event: CoffeeEvent) {
        if (event is CoffeeEvent.OrderPaid) {
            notifier.show("Tu pedido " + event.orderId + " está en preparación ☕")
            analytics.track("order_paid")
        }
    }
}`,
        },
      },
      {
        h: 'Bounded contexts: varios hexágonos',
        p: 'En un negocio grande, la misma palabra significa cosas distintas: para **ventas** un “producto” tiene precio y promociones; para **inventario** tiene existencias y proveedor. DDD propone **contextos delimitados**: cada uno con su propio modelo.\n\nEn hexagonal, cada contexto puede ser **su propio hexágono** (su propio módulo con su núcleo y sus puertos). Cuando un hexágono necesita al otro, lo hace por un puerto de salida, y un adaptador **traduce** entre modelos. A ese adaptador DDD lo llama **capa anti-corrupción**.',
        diagram: {
          kind: 'flow',
          steps: [
            { icon: '⬡', t: 'Hexágono Pedidos', d: 'Order, Drink (precio)', c: '#F59E0B' },
            { icon: '🔁', t: 'Adaptador anti-corrupción', d: 'traduce modelos', c: '#6B7280' },
            { icon: '⬡', t: 'Hexágono Inventario', d: 'Stock, Supplier', c: '#2563EB' },
          ],
          arrows: ['puerto de salida', 'puerto de entrada'],
          caption: 'Cada contexto mantiene su propio lenguaje.',
        },
        deep: 'En apps móviles, los contextos suelen corresponder a **módulos de feature** (`:feature:orders`, `:feature:loyalty`). La capa anti-corrupción es muy útil al integrar **SDKs de terceros** o APIs heredadas con modelos confusos: el adaptador absorbe la rareza y el núcleo conserva un modelo limpio. Evita compartir modelos del núcleo entre features “para no duplicar”: acoplaría sus ciclos de cambio.',
      },
    ],
    summary: [
      'DDD y Hexagonal se complementan: DDD modela el núcleo; Hexagonal lo aísla.',
      '**Lenguaje ubicuo** en el núcleo; los adaptadores traducen a nombres técnicos.',
      '**Agregados** protegen reglas juntos; los puertos de persistencia guardan agregados completos.',
      '**Eventos del dominio** salen por un puerto (`ForPublishingEvents`); adaptadores deciden quién reacciona.',
      '**Bounded contexts** = varios hexágonos; entre ellos, adaptadores **anti-corrupción**.',
    ],
    sources: [DDD, BOUNDED, COCKBURN, GRACA],
    lessons: [
      {
        title: 'Lenguaje y agregados',
        questions: [
          { t: 'mc', q: '¿Qué es el lenguaje ubicuo?', opts: ['Usar las mismas palabras del negocio en reuniones y en el código', 'Un lenguaje de programación', 'Traducir la app a varios idiomas', 'Usar inglés siempre'], a: 0, ex: 'El núcleo habla como el negocio.' },
          { t: 'mc', q: 'El servidor llama `sku` a lo que el negocio llama “bebida”. ¿Dónde se traduce?', opts: ['En el adaptador', 'En el núcleo', 'En la vista', 'No se traduce'], a: 0, ex: 'El núcleo nunca dice sku.' },
          { t: 'mc', q: '¿Qué es un agregado?', opts: ['Un grupo de objetos que cambian juntos y protegen sus reglas con una raíz', 'Una tabla de la base de datos', 'Un adaptador', 'Un tipo de prueba'], a: 0, ex: 'Como Order con sus líneas.' },
          { t: 'tf', q: 'Un puerto de persistencia suele guardar agregados completos (save(order)).', a: true, ex: 'No líneas sueltas.' },
          { t: 'tf', q: 'Para usar arquitectura hexagonal es obligatorio usar DDD.', a: false, ex: 'Se complementan, pero son independientes.' },
        ],
      },
      {
        title: 'Eventos y contextos',
        questions: [
          { t: 'mc', q: '¿Por dónde sale un evento del dominio como “PedidoPagado”?', opts: ['Por un puerto de salida (ForPublishingEvents)', 'Por la vista', 'Directo a la analítica', 'Por el DTO'], a: 0, ex: 'El núcleo anuncia; los adaptadores reaccionan.' },
          { t: 'mc', q: '¿Quién decide mostrar una notificación cuando se paga un pedido?', opts: ['Un adaptador secundario que escucha el evento', 'El núcleo', 'El servidor', 'La base de datos'], a: 0, ex: 'El núcleo no sabe quién escucha.' },
          { t: 'mc', q: '¿Qué es un bounded context?', opts: ['Una frontera donde un modelo tiene un significado preciso', 'Un tipo de base de datos', 'Una pantalla', 'Un error'], a: 0, ex: 'Ventas e inventario pueden tener “producto” distinto.' },
          { t: 'mc', q: 'El adaptador que traduce el modelo confuso de un SDK de terceros se llama…', opts: ['Capa anti-corrupción', 'Puerto de entrada', 'Agregado', 'Configurador'], a: 0, ex: 'Protege tu núcleo.' },
          { t: 'mc', q: 'En una app móvil, un bounded context suele corresponder a…', opts: ['Un módulo de feature', 'Una pantalla', 'Un color', 'Un archivo JSON'], a: 0, ex: ':feature:orders, :feature:loyalty…' },
        ],
      },
    ],
  },

  /* ===================== 4.3 HEXAGONAL EN APPS MÓVILES ===================== */
  {
    id: 'hx-mobile',
    module: M4,
    title: 'Hexagonal en apps móviles',
    subtitle: 'SwiftUI, Compose, offline, sistema operativo y módulos',
    icon: '📱',
    color: '#0A84FF',
    intro: 'La arquitectura hexagonal nació pensando en sistemas de servidor, pero encaja muy bien en **iOS y Android**: las apps móviles tienen **muchas formas de ser usadas** (pantallas, widgets, notificaciones, atajos) y **muchas cosas externas** (red, base de datos, sensores, permisos). Aquí verás cómo mapear todo eso.',
    glossary: [
      { term: 'SwiftUI / Jetpack Compose', def: 'Frameworks declarativos de UI de iOS y Android.' },
      { term: 'Widget', def: 'Una vista pequeña de la app en la pantalla de inicio.' },
      { term: 'App Intents / App Shortcuts', def: 'Formas de exponer acciones de la app al sistema (Siri, Atajos, sugerencias). Android tiene equivalentes con atajos y App Actions.' },
      { term: 'Offline-first', def: 'Diseñar la app para que funcione sin conexión y sincronice después.' },
      { term: 'Permisos', def: 'Autorizaciones que la persona da (ubicación, cámara, notificaciones).' },
      { term: 'Flujo observable (AsyncSequence / Flow)', def: 'Una secuencia de valores que llegan con el tiempo; permite que la UI reaccione a cambios.' },
      { term: 'Módulo de feature', def: 'Un módulo que agrupa todo lo de una funcionalidad (núcleo + adaptadores).' },
    ],
    reading: [
      {
        h: 'Mapa de una app móvil en el hexágono',
        p: 'En una app de iOS o Android, casi todo encaja así:',
        diagram: {
          kind: 'compare',
          left: '🟢 Lado driving (adaptadores primarios)',
          right: '🔵 Lado driven (adaptadores secundarios)',
          rows: [
            ['Pantallas: View + ViewModel', 'API remota: URLSession / Retrofit / Ktor'],
            ['Widgets', 'Base de datos: SwiftData / Core Data / Room'],
            ['Notificaciones con acciones', 'Secretos: Keychain / Keystore'],
            ['Deep links y enlaces universales', 'Notificaciones locales, analítica, logs'],
            ['App Intents / atajos / asistentes de voz', 'Ubicación, cámara, sensores, permisos'],
            ['Tareas en segundo plano (BGTask / WorkManager)', 'Reloj, ids, preferencias del usuario'],
            ['Pruebas automáticas', 'Otros SDKs (pagos, mapas, login social)'],
          ],
          caption: 'El núcleo en medio no conoce ninguno de estos.',
        },
        tip: 'Fíjate que las **tareas en segundo plano** son un adaptador **primario**: el sistema operativo “despierta” a la app y le pide algo (“sincroniza”), igual que una persona.',
      },
      {
        h: 'El ViewModel es parte del adaptador primario',
        p: 'Un error común es poner el ViewModel “dentro” del núcleo. En hexagonal, el ViewModel **pertenece a la UI**: traduce eventos de la pantalla a llamadas al puerto de entrada y resultados a estado de pantalla. Por eso puede usar `@Observable`, `StateFlow`, `viewModelScope` y textos localizados: son detalles de UI.\n\nEl adaptador primario completo es **View + ViewModel**.',
        warn: 'Si tu ViewModel decide reglas del negocio (“si es fin de semana, cobra 10% más”), esa regla está en el adaptador. Muévela al núcleo.',
      },
      {
        h: 'Datos que cambian: puertos que devuelven flujos',
        p: 'En móvil es común **observar** datos en lugar de pedirlos una vez: la lista de pedidos se actualiza cuando llega una notificación o cuando sincroniza. El puerto puede devolver un **flujo** del núcleo (`AsyncStream` / `Flow`), y el adaptador lo alimenta desde la base de datos.',
        code: {
          swift: String.raw`// Puerto de salida que expone cambios
public protocol ForStoringOrders: Sendable {
    func save(_ order: Order) async throws
    func observeAll() -> AsyncStream<[Order]>
}

// Puerto de entrada que expone cambios a la UI
public protocol ForTrackingOrders: Sendable {
    func myOrders() -> AsyncStream<[Order]>
}

// ViewModel (adaptador primario)
@Observable @MainActor
final class OrdersViewModel {
    var rows: [OrderRow] = []
    private let tracking: ForTrackingOrders
    init(tracking: ForTrackingOrders) { self.tracking = tracking }

    func start() async {
        for await orders in tracking.myOrders() {
            rows = orders.map(OrderRow.init)
        }
    }
}`,
          kotlin: String.raw`// Puerto de salida que expone cambios
interface ForStoringOrders {
    suspend fun save(order: Order)
    fun observeAll(): Flow<List<Order>>
}

// Puerto de entrada que expone cambios a la UI
interface ForTrackingOrders {
    fun myOrders(): Flow<List<Order>>
}

// ViewModel (adaptador primario)
class OrdersViewModel(tracking: ForTrackingOrders) : ViewModel() {
    val rows: StateFlow<List<OrderRow>> = tracking.myOrders()
        .map { orders -> orders.map { it.toRow() } }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), emptyList())
}`,
        },
        deep: '`Flow` pertenece a `kotlinx.coroutines`, una librería del lenguaje y no de Android, por lo que es aceptable en un núcleo JVM puro. En Swift, `AsyncStream` es parte de la biblioteca estándar. Evita exponer `StateFlow` mutable, `LiveData` o `@Published` desde el núcleo: son detalles de UI.',
      },
      {
        h: 'Offline-first: dos adaptadores, una decisión',
        p: 'Una app que funciona sin conexión necesita decidir: ¿de dónde leo? ¿qué hago si no hay red al pagar? Hay dos enfoques:\n\n• **La estrategia es técnica** (cachear respuestas): vive en un **adaptador** secundario que combina red + base de datos detrás del mismo puerto.\n• **La estrategia es del negocio** (“sin conexión, los pedidos quedan en cola y se pagan al reconectar”): vive en el **núcleo**, con dos puertos distintos (`ForPaying`, `ForQueueingOrders`) y una regla explícita.',
        code: {
          swift: String.raw`// Estrategia técnica: un adaptador que combina red + caché detrás del MISMO puerto
struct CachedMenu: ForGettingTheMenu {
    let remote: ForGettingTheMenu        // HTTPMenu
    let local: MenuCache                 // SwiftData / archivo

    func availableDrinks() async throws -> [Drink] {
        do {
            let drinks = try await remote.availableDrinks()
            try? await local.store(drinks)
            return drinks
        } catch {
            if let cached = try? await local.load(), !cached.isEmpty { return cached }
            throw error
        }
    }
    func drinks(withIDs ids: [String]) async throws -> [Drink] {
        try await availableDrinks().filter { ids.contains($0.id) }
    }
}`,
          kotlin: String.raw`// Estrategia técnica: un adaptador que combina red + caché detrás del MISMO puerto
class CachedMenu(
    private val remote: ForGettingTheMenu,   // HttpMenu
    private val local: MenuCache,            // Room
) : ForGettingTheMenu {

    override suspend fun availableDrinks(): List<Drink> =
        try {
            remote.availableDrinks().also { runCatching { local.store(it) } }
        } catch (e: IOException) {
            local.load().ifEmpty { throw e }
        }

    override suspend fun drinks(ids: List<String>) = availableDrinks().filter { it.id in ids }
}`,
        },
      },
      {
        h: 'El sistema operativo también es “afuera”',
        p: 'Permisos, ubicación, notificaciones, biometría, el ciclo de vida de la app: todo eso es **tecnología externa**. Si el núcleo necesita “la ubicación de la persona para mostrar la cafetería más cercana”, define un puerto `ForLocatingTheCustomer` y un adaptador con Core Location / FusedLocationProvider lo implementa (y maneja los permisos).\n\nAsí el núcleo puede probarse con una ubicación fija y **nunca** pide permisos.',
        example: 'Probar “muestra primero la cafetería más cercana” con una ubicación falsa en Polanco tarda milisegundos. Probarlo con GPS real requiere salir a caminar.',
      },
    ],
    summary: [
      'Driving en móvil: pantallas, widgets, notificaciones, deep links, App Intents/atajos, tareas en segundo plano, pruebas.',
      'Driven en móvil: API, base de datos, Keychain/Keystore, notificaciones, analítica, ubicación, sensores, SDKs.',
      'El **ViewModel es parte del adaptador primario**, no del núcleo.',
      'Puertos pueden devolver **flujos** (AsyncStream / Flow) para datos que cambian.',
      'Offline: estrategia **técnica** en un adaptador; estrategia **de negocio** en el núcleo.',
    ],
    sources: [COCKBURN, ANDROID_ARCH, link('Apple · App Intents', 'https://developer.apple.com/documentation/appintents'), link('Android Developers · Offline-first', 'https://developer.android.com/topic/architecture/data-layer/offline-first')],
    lessons: [
      {
        title: 'El mapa móvil',
        questions: [
          { t: 'mc', q: 'Una tarea en segundo plano que el sistema lanza para sincronizar es…', opts: ['Un adaptador primario', 'Un adaptador secundario', 'El núcleo', 'Un puerto de salida'], a: 0, ex: 'El sistema “le pide” algo a la app.' },
          { t: 'mc', q: 'Core Location / FusedLocationProvider pertenecen a…', opts: ['Un adaptador secundario', 'El núcleo', 'Un puerto de entrada', 'El ViewModel'], a: 0, ex: 'Implementan un puerto como ForLocatingTheCustomer.' },
          { t: 'mc', q: '¿Dónde vive el ViewModel?', opts: ['En el adaptador primario (UI)', 'En el núcleo', 'En el adaptador de base de datos', 'En el servidor'], a: 0, ex: 'View + ViewModel = adaptador primario.' },
          { t: 'tf', q: 'Un widget puede usar el mismo puerto de entrada que la pantalla principal.', a: true, ex: 'Así comparten reglas.' },
          { t: 'mc', q: '¿Por qué el núcleo no debe pedir permisos de ubicación?', opts: ['Es tecnología del sistema operativo; va en un adaptador', 'Porque es ilegal', 'Porque es lento', 'Porque no existe'], a: 0, ex: 'El núcleo recibe la ubicación por un puerto.' },
        ],
      },
      {
        title: 'Flujos y offline',
        questions: [
          { t: 'mc', q: '¿Qué puede devolver un puerto para datos que cambian?', opts: ['AsyncStream / Flow del núcleo', 'LiveData', '@Published', 'Un Cursor'], a: 0, ex: 'LiveData y @Published son detalles de UI.' },
          { t: 'tf', q: '`Flow` de kotlinx.coroutines puede usarse en un núcleo JVM puro.', a: true, ex: 'Es librería del lenguaje, no de Android.' },
          { t: 'mc', q: 'Cachear el menú para mostrarlo sin red es una estrategia…', opts: ['Técnica: va en un adaptador', 'Del negocio: va en el núcleo', 'De UI', 'Ninguna'], a: 0, ex: 'CachedMenu detrás del mismo puerto.' },
          { t: 'mc', q: '“Sin conexión, los pedidos quedan en cola y se pagan al reconectar” es…', opts: ['Una regla del negocio en el núcleo', 'Un detalle del adaptador HTTP', 'Un estilo visual', 'Un DTO'], a: 0, ex: 'Es una decisión del negocio.' },
          { t: 'mc', q: 'Probar “cafetería más cercana” con una ubicación falsa…', opts: ['Tarda milisegundos gracias a un puerto de ubicación', 'Es imposible', 'Requiere GPS real', 'Requiere publicar la app'], a: 0, ex: 'Adaptador falso con ubicación fija.' },
        ],
      },
    ],
  },

  /* ===================== 4.4 ANTIPATRONES Y CRITERIO ===================== */
  {
    id: 'hx-patterns',
    module: M4,
    title: 'Antipatrones y criterio',
    subtitle: 'Errores frecuentes y cuándo (no) usar hexagonal',
    icon: '🚧',
    color: '#E11D48',
    intro: 'Toda arquitectura se puede aplicar mal. Aquí reunimos los **errores más frecuentes** al aplicar hexagonal, cómo detectarlos y cómo corregirlos, y cerramos con una guía honesta de **cuándo conviene** y cuándo es exceso.',
    glossary: [
      { term: 'Antipatrón', def: 'Una solución que parece buena pero causa más problemas de los que resuelve.' },
      { term: 'Sobreingeniería', def: 'Más estructura de la necesaria para el problema.' },
      { term: 'Ceremonia', def: 'Código repetitivo que se escribe solo por seguir una estructura.' },
      { term: 'Pass-through', def: 'Una pieza que solo pasa la llamada a otra sin agregar nada.' },
      { term: 'YAGNI', def: '“No lo vas a necesitar”: no construyas flexibilidad para un futuro incierto.' },
    ],
    reading: [
      {
        h: 'Antipatrón 1: puertos que filtran tecnología',
        p: 'Síntoma: un puerto recibe o devuelve `URLRequest`, `Response`, `Data`, `Cursor`, `NSManagedObject` o un DTO.\n\nPor qué duele: el núcleo queda atado a esa tecnología; cambiarla obliga a cambiar el núcleo.\n\nCorrección: diseña el puerto **desde la necesidad del núcleo**, con sus tipos, y mueve la traducción al adaptador.',
      },
      {
        h: 'Antipatrón 2: núcleo anémico, adaptadores inteligentes',
        p: 'Síntoma: el núcleo solo pasa datos de un lado a otro, y las reglas (descuentos, validaciones, límites) están en ViewModels o en adaptadores HTTP.\n\nPor qué duele: las reglas se duplican entre pantallas, no se pueden probar sin UI o red, y cada adaptador nuevo debe reimplementarlas.\n\nCorrección: mueve cada regla al modelo o al servicio de aplicación y deja a los adaptadores **solo traducción**.',
        code: {
          swift: String.raw`// ❌ La regla vive en el adaptador primario
final class CheckoutViewModel {
    func total(_ items: [Drink]) -> Money {
        let base = items.map(\.price).reduce(try! Money(cents: 0), +)
        return items.count >= 3 ? base.discounted(percent: 10) : base   // regla de negocio aquí
    }
}

// ✅ La regla vive en el núcleo; el ViewModel solo muestra
extension Order {
    public var total: Money {
        let base = items.map(\.price).reduce(try! Money(cents: 0), +)
        return items.count >= 3 ? base.discounted(percent: 10) : base
    }
}`,
          kotlin: String.raw`// ❌ La regla vive en el adaptador primario
class CheckoutViewModel : ViewModel() {
    fun total(items: List<Drink>): Money {
        val base = items.fold(Money.ZERO) { acc, d -> acc + d.price }
        return if (items.size >= 3) base.discounted(10) else base      // regla de negocio aquí
    }
}

// ✅ La regla vive en el núcleo; el ViewModel solo muestra
val Order.total: Money
    get() {
        val base = items.fold(Money.ZERO) { acc, d -> acc + d.price }
        return if (items.size >= 3) base.discounted(10) else base
    }`,
        },
      },
      {
        h: 'Antipatrón 3: adaptadores que se saltan el núcleo',
        p: 'Síntoma: la pantalla lee directamente del adaptador de base de datos “porque es solo mostrar una lista”, o un adaptador secundario llama a otro.\n\nPor qué duele: aparecen dos caminos a los mismos datos con reglas distintas (por ejemplo, la lista muestra bebidas agotadas que el núcleo filtraría).\n\nCorrección: todo pasa por un **puerto de entrada**. Si de verdad es solo lectura sin reglas, un puerto de entrada de consulta muy simple está bien; lo importante es que exista **un solo camino**.',
      },
      {
        h: 'Antipatrón 4: un puerto por cada método (o un puerto-Dios)',
        p: '• **Puerto-Dios**: `ForEverything` con 30 operaciones. Todos dependen de todo; los falsos de prueba son enormes.\n• **Explosión de puertos**: 40 puertos de un método “por si acaso”. El código se vuelve un laberinto.\n\nCorrección: agrupa por **propósito** y por **actor** (Segregación de interfaces con sentido común). Revisa si algunos “puertos” en realidad son **casos de uso** internos que no necesitan contrato.',
      },
      {
        h: 'Antipatrón 5: abstraer lo que nunca cambia (y ceremonia)',
        p: 'Síntoma: un puerto para formatear fechas, otro para sumar números, mappers idénticos en tres capas, y agregar un campo requiere tocar diez archivos.\n\nCorrección: aplica puertos en las fronteras con lo **volátil o externo** (red, almacenamiento, sistema operativo, terceros, reloj). Las bibliotecas estables del lenguaje (`Foundation` básica, colecciones, `java.time`) no necesitan puerto.',
        warn: 'Una señal clara de exceso: protocolos con **una sola implementación** que nunca se reemplaza ni se usa en pruebas. Si no hay un segundo adaptador (ni siquiera falso), cuestiona si ese puerto aporta algo.',
      },
      {
        h: '¿Cuándo conviene la arquitectura hexagonal?',
        p: '**Conviene mucho** cuando:\n• La app tiene **reglas de negocio** reales (precios, permisos, flujos con estados).\n• Hay **varias formas de uso** (pantallas, widgets, atajos, notificaciones) o **varias fuentes de datos**.\n• Necesitas **probar** a fondo o desarrollar antes de que exista el backend.\n• Esperas **cambiar proveedores** (pagos, analítica, backend).\n\n**Es exceso** cuando:\n• Es un prototipo de días o una app casi sin reglas (un visor de contenido).\n• El equipo no la entiende y no hay tiempo para aprender: mejor algo simple y consistente.\n\nUn camino sensato: empieza con **un núcleo pequeño y 2–3 puertos** donde más duele (red y persistencia), y crece cuando aparezca la necesidad.',
        deep: 'Cockburn insiste en que la arquitectura es sobre **objetivos** (testeabilidad, intercambiabilidad), no sobre carpetas. Una forma de medir si vale la pena: cuenta cuántas veces en el último trimestre cambiaste una tecnología, agregaste una forma de uso o te bloqueó la falta de pruebas. Si la respuesta es “nunca”, una versión ligera basta.',
      },
    ],
    summary: [
      'Antipatrones: puertos con tecnología, núcleo anémico, adaptadores que se saltan el núcleo, puerto-Dios o explosión de puertos, abstraer lo estable.',
      'Corrección general: reglas al núcleo, traducción a los adaptadores, un solo camino por puerto de entrada.',
      'Pon puertos en las fronteras con lo **volátil o externo**, no en todo.',
      'Conviene con reglas reales, varias formas de uso/fuentes, necesidad de pruebas y proveedores cambiantes; empieza pequeño.',
    ],
    sources: [COCKBURN, link('Martin Fowler · Yagni', 'https://martinfowler.com/bliki/Yagni.html'), NETFLIX],
    lessons: [
      {
        title: 'Detectar antipatrones',
        questions: [
          { t: 'mc', q: 'Un puerto que devuelve `Response<T>` de Retrofit es…', opts: ['Un puerto que filtra tecnología', 'Un buen puerto', 'Un adaptador primario', 'Un evento del dominio'], a: 0, ex: 'Ata el núcleo a Retrofit.' },
          { t: 'mc', q: 'El descuento por 3 bebidas calculado en el ViewModel es…', opts: ['Núcleo anémico / adaptador inteligente', 'Correcto', 'Una prueba de contrato', 'Un puerto'], a: 0, ex: 'La regla debe estar en el núcleo.' },
          { t: 'mc', q: 'La pantalla lee directo del adaptador de base de datos. ¿Qué riesgo hay?', opts: ['Dos caminos a los mismos datos con reglas distintas', 'Ninguno', 'Que sea más bonita', 'Que compile más rápido'], a: 0, ex: 'Por ejemplo, mostrar bebidas agotadas.' },
          { t: 'tf', q: 'Tener 40 puertos de un solo método “por si acaso” es una buena práctica.', a: false, ex: 'Es una explosión de puertos.' },
          { t: 'mc', q: 'Un protocolo con una sola implementación que nunca se reemplaza ni se usa en pruebas…', opts: ['Probablemente no aporta: cuestiónalo', 'Es obligatorio', 'Es el núcleo', 'Es un actor'], a: 0, ex: 'Señal de ceremonia.' },
        ],
      },
      {
        title: 'Criterio',
        questions: [
          { t: 'mc', q: '¿Dónde conviene poner puertos?', opts: ['En las fronteras con lo volátil o externo', 'Para cada función', 'Para sumar números', 'En ningún lado'], a: 0, ex: 'Red, almacenamiento, sistema, terceros, reloj.' },
          { t: 'mc', q: '¿Cuándo es exceso la arquitectura hexagonal completa?', opts: ['En un prototipo de días casi sin reglas', 'En una app con pagos y varios proveedores', 'Cuando necesitas muchas pruebas', 'Cuando hay widgets y atajos'], a: 0, ex: 'Mejor algo simple.' },
          { t: 'mc', q: '¿Un camino sensato para empezar?', opts: ['Núcleo pequeño y 2–3 puertos donde más duele', 'Cuarenta módulos desde el día uno', 'No separar nada nunca', 'Reescribir toda la app'], a: 0, ex: 'Crece cuando aparezca la necesidad.' },
          { t: 'tf', q: 'Según Cockburn, la arquitectura es sobre objetivos (testeabilidad, intercambiabilidad), no sobre carpetas.', a: true, ex: 'Las carpetas son un medio.' },
          { t: 'mc', q: '¿Necesita puerto la API de colecciones del lenguaje?', opts: ['No: es estable', 'Sí, siempre', 'Solo en Kotlin', 'Solo en pruebas'], a: 0, ex: 'Solo lo volátil o externo.' },
        ],
      },
    ],
  },

  /* ===================== 4.5 MIGRAR UNA APP EXISTENTE ===================== */
  {
    id: 'hx-migrate',
    module: M4,
    title: 'Migrar una app existente',
    subtitle: 'Del “todo en la vista” al hexágono, paso a paso y sin detener el producto',
    icon: '🏗️',
    color: '#059669',
    intro: 'Casi nunca empiezas desde cero: lo normal es tener una app que **ya funciona** y está desordenada. Aquí verás cómo llevarla hacia la arquitectura hexagonal **poco a poco**, una feature a la vez, sin reescribir todo y sin dejar de publicar versiones.',
    glossary: [
      { term: 'Código heredado (legacy)', def: 'Código existente, a menudo sin pruebas, que ya está en producción.' },
      { term: 'Refactorizar', def: 'Cambiar la estructura del código sin cambiar lo que hace.' },
      { term: 'Prueba de caracterización', def: 'Una prueba que “fotografía” lo que hace hoy el código, para detectar si un cambio lo altera.' },
      { term: 'Strangler Fig (higuera estranguladora)', def: 'Patrón de Martin Fowler: el código nuevo crece alrededor del viejo y lo va reemplazando poco a poco.' },
      { term: 'Seam (costura)', def: 'Un punto del código donde puedes cambiar un comportamiento sin editar ese código, por ejemplo inyectando otra implementación.' },
    ],
    reading: [
      {
        h: 'Regla número uno: no reescribas todo',
        p: 'Reescribir la app completa “ahora sí bien hecha” suele salir mal: tarda meses, el producto se congela y aparecen errores nuevos. La alternativa es el patrón **Strangler Fig** (higuera estranguladora, descrito por Martin Fowler): el código nuevo crece **alrededor** del viejo y lo reemplaza **por partes**, mientras todo sigue funcionando.\n\nEn hexagonal: eliges **una feature**, le creas su núcleo y sus puertos, y vas moviendo hacia ahí la lógica que hoy vive en vistas y servicios.',
        example: 'Remodelar una casa cuarto por cuarto mientras sigues viviendo en ella, en lugar de demolerla y vivir en un hotel un año.',
      },
      {
        h: 'Paso 1: elige la feature y protégela con pruebas',
        p: 'Elige la feature que **más duele** (más errores, más cambios, más miedo a tocar). Antes de mover nada, escribe **pruebas de caracterización** de lo que hace hoy: aunque sean de UI o de integración, te avisan si cambias el comportamiento por accidente.',
        tip: 'No busques pruebas perfectas en este paso: busca una **red de seguridad**. Cuando el núcleo exista, las reemplazarás por pruebas rápidas del núcleo.',
      },
      {
        h: 'Paso 2: extrae el puerto de salida (crea la costura)',
        p: 'Busca dónde la feature habla con el exterior (red, base de datos) y **envuélvelo** en un puerto. El código viejo sigue funcionando, pero ahora depende de un contrato que puedes reemplazar.',
        code: {
          swift: String.raw`// ANTES: la vista llamaba a la red directamente
// let (data, _) = try await URLSession.shared.data(from: menuURL)

// DESPUÉS (paso 2): un puerto + un adaptador que contiene EXACTAMENTE el código viejo
protocol ForGettingTheMenu { func availableDrinks() async throws -> [Drink] }

struct LegacyHTTPMenu: ForGettingTheMenu {
    func availableDrinks() async throws -> [Drink] {
        let (data, _) = try await URLSession.shared.data(from: URL(string: "https://api.cafe.com/menu")!)
        return try JSONDecoder().decode([DrinkDTO].self, from: data).map { try $0.toCore() }
    }
}`,
          kotlin: String.raw`// ANTES: la pantalla llamaba a la red directamente
// val json = URL("https://api.cafe.com/menu").readText()

// DESPUÉS (paso 2): un puerto + un adaptador que contiene EXACTAMENTE el código viejo
interface ForGettingTheMenu { suspend fun availableDrinks(): List<Drink> }

class LegacyHttpMenu(private val api: MenuApi) : ForGettingTheMenu {
    override suspend fun availableDrinks(): List<Drink> = api.menu().map { it.toCore() }
}`,
        },
      },
      {
        h: 'Paso 3: crea el núcleo y mueve las reglas',
        p: 'Crea el servicio de aplicación con su puerto de entrada y **mueve las reglas** una por una desde la vista o el ViewModel hacia el núcleo. Después de cada movimiento:\n\n1. Escribe una **prueba rápida del núcleo** para esa regla.\n2. Ejecuta las pruebas de caracterización.\n3. Publica si todo está verde.\n\nLa vista queda cada vez más “tonta”.',
      },
      {
        h: 'Paso 4: aísla, repite y mide',
        p: '• Cuando la feature esté estable, **muévela a su módulo** (núcleo sin dependencias + adaptadores) para que el compilador proteja la frontera.\n• Repite con la siguiente feature que más duela.\n• **Mide** el progreso: cuántas reglas tienen prueba rápida, cuántas pantallas ya no llaman a la red, tiempo de la suite de pruebas.\n\nNo necesitas migrar todo: algunas pantallas simples pueden quedarse como están si no duelen.',
        deep: 'Michael Feathers (*Working Effectively with Legacy Code*) llama **seam** a cada punto donde puedes cambiar comportamiento sin editar el código ahí; extraer un puerto e inyectarlo es crear un seam. Para equipos, ayuda escribir un **ADR** (registro de decisión de arquitectura) con el vocabulario (puertos, adaptadores, configurador), la convención de nombres y la regla “no se agregan reglas nuevas fuera del núcleo”, y verificarla en code reviews. Netflix describió una migración similar: aislaron el núcleo primero y luego cambiaron adaptadores de fuentes de datos sin tocarlo.',
      },
    ],
    summary: [
      'No reescribas todo: usa **Strangler Fig**, feature por feature.',
      '1) Elige la feature que más duele y protégela con **pruebas de caracterización**.',
      '2) Extrae el **puerto de salida** (crea la costura) con el código viejo como primer adaptador.',
      '3) Crea el núcleo y **mueve reglas una a una**, con pruebas rápidas.',
      '4) Aísla en un módulo, repite y mide; no todo necesita migrarse.',
    ],
    sources: [STRANGLER, NETFLIX, COCKBURN],
    lessons: [
      {
        title: 'Estrategia',
        questions: [
          { t: 'mc', q: '¿Qué patrón propone reemplazar el código viejo por partes?', opts: ['Strangler Fig', 'Big Bang Rewrite', 'Singleton', 'God Object'], a: 0, ex: 'El código nuevo crece alrededor del viejo.' },
          { t: 'mc', q: '¿Qué feature conviene migrar primero?', opts: ['La que más duele', 'La más fácil aunque no duela', 'Todas a la vez', 'Ninguna'], a: 0, ex: 'Más errores, más cambios, más miedo.' },
          { t: 'mc', q: '¿Qué es una prueba de caracterización?', opts: ['Una prueba que fotografía lo que el código hace hoy', 'Una prueba de diseño', 'Una prueba que siempre falla', 'Un documento'], a: 0, ex: 'Red de seguridad antes de mover código.' },
          { t: 'tf', q: 'Reescribir toda la app de una vez suele ser la opción más segura.', a: false, ex: 'Congela el producto y genera errores nuevos.' },
          { t: 'mc', q: '¿Qué es un seam (costura)?', opts: ['Un punto donde puedes cambiar comportamiento sin editar ese código', 'Un error de compilación', 'Una pantalla', 'Un DTO'], a: 0, ex: 'Extraer un puerto crea una costura.' },
        ],
      },
      {
        title: 'Pasos',
        questions: [
          { t: 'order', q: 'Ordena los pasos de migración de una feature.', lines: ['Proteger con pruebas de caracterización', 'Extraer el puerto de salida', 'Crear el núcleo y mover reglas', 'Aislar en un módulo y repetir'], ex: 'Poco a poco y con red de seguridad.' },
          { t: 'mc', q: 'En el paso 2, ¿qué contiene el primer adaptador?', opts: ['Exactamente el código viejo que hablaba con la red', 'Código nuevo desde cero', 'Las reglas del negocio', 'La vista'], a: 0, ex: 'Así no cambias comportamiento.' },
          { t: 'mc', q: 'Después de mover cada regla al núcleo, ¿qué haces?', opts: ['Prueba rápida + pruebas de caracterización + publicar', 'Nada', 'Borrar las pruebas', 'Reescribir la UI'], a: 0, ex: 'Pasos pequeños y seguros.' },
          { t: 'tf', q: 'Hay que migrar absolutamente todas las pantallas, aunque no duelan.', a: false, ex: 'Algunas simples pueden quedarse.' },
          { t: 'mc', q: '¿Qué documento ayuda a que el equipo siga la arquitectura?', opts: ['Un ADR (registro de decisión de arquitectura)', 'Un póster', 'Un DTO', 'Un correo'], a: 0, ex: 'Con vocabulario, convenciones y reglas.' },
        ],
      },
    ],
  },
]
