// Curso de Arquitectura hexagonal · Módulos 2 y 3
// Módulo 2: el núcleo por dentro, el viaje de una petición y la configuración.
// Módulo 3: probar el hexágono.
import { link } from '../sources.js'
import { COCKBURN, NETFLIX } from './basics.js'

const M2 = 'Módulo 2 · El núcleo y la configuración'
const M3 = 'Módulo 3 · Probar el hexágono'
const FOWLER_DOUBLE = link('Martin Fowler · Test Double', 'https://martinfowler.com/bliki/TestDouble.html')
const FOWLER_PYRAMID = link('Martin Fowler · The Practical Test Pyramid', 'https://martinfowler.com/articles/practical-test-pyramid.html')
const FOWLER_VO = link('Martin Fowler · ValueObject', 'https://martinfowler.com/bliki/ValueObject.html')

export const hexCore = [
  /* ===================== 2.1 EL NÚCLEO POR DENTRO ===================== */
  {
    id: 'hx-core',
    module: M2,
    title: 'El núcleo por dentro',
    subtitle: 'Modelos, reglas y servicios de aplicación',
    icon: '⬡',
    color: '#F59E0B',
    intro: 'Cockburn dejó el interior del hexágono abierto: dijo **qué** debe estar aislado, no **cómo** organizarlo por dentro. Aquí verás la forma más usada: **modelos del dominio** con sus reglas y **servicios de aplicación** que implementan los puertos de entrada y coordinan los de salida.',
    glossary: [
      { term: 'Núcleo / aplicación', def: 'Todo lo que está dentro del hexágono: modelos, reglas, servicios y la definición de los puertos.' },
      { term: 'Modelo del dominio', def: 'Los tipos que representan conceptos del negocio (`Order`, `Money`, `Drink`) con sus reglas.' },
      { term: 'Objeto de valor (value object)', def: 'Un tipo pequeño definido por su valor y que siempre es válido (`Money` no puede ser negativo).' },
      { term: 'Entidad', def: 'Un objeto con identidad propia que cambia en el tiempo (`Order` con su id y su estado).' },
      { term: 'Invariante', def: 'Una regla que siempre debe cumplirse dentro de un objeto.' },
      { term: 'Servicio de aplicación', def: 'La clase del núcleo que **implementa un puerto de entrada**: recibe la petición, usa el modelo y los puertos de salida, y devuelve el resultado.' },
      { term: 'Orquestar', def: 'Coordinar varios pasos en orden (validar, cobrar, guardar, avisar) sin hacer cada paso por sí mismo.' },
      { term: 'Modelo anémico', def: 'Modelos que solo tienen datos, mientras las reglas viven dispersas en otros lugares.' },
    ],
    reading: [
      {
        h: 'Qué hay dentro del hexágono',
        p: 'Dentro del núcleo suelen convivir tres cosas:\n\n1. **Modelos del dominio**: los conceptos del negocio y sus reglas (`Money`, `Drink`, `Order`).\n2. **Puertos**: los contratos de entrada y de salida.\n3. **Servicios de aplicación**: implementan los puertos de entrada y **orquestan** el trabajo usando los modelos y los puertos de salida.\n\nNada de esto sabe de pantallas, JSON, bases de datos ni frameworks.',
        diagram: {
          kind: 'tree',
          root: {
            t: '⬡ Núcleo', d: 'sin frameworks', c: '#F59E0B',
            children: [
              { t: 'Puertos de entrada', d: 'ForOrderingCoffee', c: '#16A34A' },
              { t: 'Servicios de aplicación', d: 'CoffeeShop (implementa la entrada)', c: '#F59E0B', children: [{ t: 'Modelos del dominio', d: 'Money · Drink · Order', c: '#DC2626' }] },
              { t: 'Puertos de salida', d: 'ForGettingTheMenu · ForPaying · ForStoringOrders', c: '#2563EB' },
            ],
          },
          caption: 'Una organización interna habitual.',
        },
        deep: 'Esta división interna (dominio + aplicación) viene sobre todo de **Domain-Driven Design** y de Clean Architecture; la arquitectura hexagonal no la exige. En apps pequeñas el servicio de aplicación y el modelo pueden ser casi lo mismo. Lo que sí exige hexagonal es que **todo** lo de adentro sea independiente de la tecnología y que se acceda solo por puertos.',
      },
      {
        h: 'Modelos que se protegen solos',
        p: 'Los modelos deben **garantizar sus reglas**. Si un `Money` existe, nunca es negativo; si un `Order` existe, tiene al menos una bebida. Así ningún adaptador puede meter datos inválidos en el núcleo.',
        code: {
          swift: String.raw`// Objeto de valor: siempre válido
public struct Money: Hashable, Sendable, Comparable {
    public let cents: Int
    public let currency: String

    public init(cents: Int, currency: String = "MXN") throws(OrderError) {
        guard cents >= 0 else { throw .negativeAmount }
        self.cents = cents; self.currency = currency
    }
    public static func + (a: Money, b: Money) -> Money {
        try! Money(cents: a.cents + b.cents, currency: a.currency)   // suma de no negativos: segura
    }
    public static func < (a: Money, b: Money) -> Bool { a.cents < b.cents }
}

// Entidad: tiene identidad y reglas
public struct Order: Identifiable, Hashable, Sendable {
    public let id: String
    public let items: [Drink]
    public private(set) var status: Status
    public enum Status: Sendable { case pending, paid, cancelled }

    public init(id: String, items: [Drink]) throws(OrderError) {
        guard !items.isEmpty else { throw .empty }
        guard items.count <= 10 else { throw .tooManyItems(max: 10) }
        self.id = id; self.items = items; self.status = .pending
    }

    public var total: Money { items.map(\.price).reduce(try! Money(cents: 0), +) }

    public mutating func markPaid() throws(OrderError) {
        guard status == .pending else { throw .invalidTransition }
        status = .paid
    }
}`,
          kotlin: String.raw`// Objeto de valor: siempre válido
data class Money(val cents: Long, val currency: String = "MXN") : Comparable<Money> {
    init { if (cents < 0) throw OrderError.NegativeAmount }
    operator fun plus(other: Money) = Money(cents + other.cents, currency)
    override fun compareTo(other: Money) = cents.compareTo(other.cents)
    companion object { val ZERO = Money(0) }
}

// Entidad: tiene identidad y reglas
class Order private constructor(
    val id: String,
    val items: List<Drink>,
    status: Status,
) {
    var status: Status = status
        private set
    enum class Status { PENDING, PAID, CANCELLED }

    val total: Money get() = items.fold(Money.ZERO) { acc, d -> acc + d.price }

    fun markPaid() {
        if (status != Status.PENDING) throw OrderError.InvalidTransition
        status = Status.PAID
    }

    companion object {
        fun create(id: String, items: List<Drink>): Order {
            if (items.isEmpty()) throw OrderError.Empty
            if (items.size > 10) throw OrderError.TooManyItems(max = 10)
            return Order(id, items, Status.PENDING)
        }
    }
}`,
        },
        tip: 'Pregúntate en cada regla: “¿esta regla existiría aunque no hubiera app?”. Si la respuesta es sí (no se cobra un pedido vacío), pertenece al modelo del núcleo.',
      },
      {
        h: 'El servicio de aplicación: implementa la entrada, usa la salida',
        p: 'El servicio de aplicación es el **punto de entrada real** al núcleo. Implementa el puerto de entrada y, para cada operación:\n\n1. Convierte la petición en modelos del dominio (valida).\n2. Consulta lo que necesite por los puertos de salida.\n3. Aplica las reglas (en los modelos).\n4. Usa puertos de salida para efectos (cobrar, guardar, avisar).\n5. Devuelve el resultado en tipos del núcleo.\n\nNo dibuja nada, no conoce HTTP y no decide cómo se guardan las cosas.',
        code: {
          swift: String.raw`public struct CoffeeShop: ForOrderingCoffee {
    private let menuSource: ForGettingTheMenu
    private let payments: ForPaying
    private let orders: ForStoringOrders
    private let ids: ForGeneratingIDs

    public init(menu: ForGettingTheMenu, payments: ForPaying, orders: ForStoringOrders, ids: ForGeneratingIDs) {
        self.menuSource = menu; self.payments = payments; self.orders = orders; self.ids = ids
    }

    public func menu() async throws -> [Drink] {
        try await menuSource.availableDrinks().filter(\.isAvailable)        // regla: solo disponibles
    }

    public func placeOrder(_ request: OrderRequest) async throws -> Order {
        let drinks = try await menuSource.drinks(withIDs: request.drinkIDs)   // ① salida: consultar
        var order = try Order(id: ids.next(), items: drinks)                  // ② reglas del modelo
        _ = try await payments.charge(order.total, for: order.id)             // ③ salida: cobrar
        try order.markPaid()
        try await orders.save(order)                                          // ④ salida: guardar
        return order                                                          // ⑤ resultado del núcleo
    }

    public func myOrders() async throws -> [Order] { try await orders.all() }
}`,
          kotlin: String.raw`class CoffeeShop(
    private val menuSource: ForGettingTheMenu,
    private val payments: ForPaying,
    private val orders: ForStoringOrders,
    private val ids: ForGeneratingIds,
) : ForOrderingCoffee {

    override suspend fun menu(): List<Drink> =
        menuSource.availableDrinks().filter { it.isAvailable }              // regla: solo disponibles

    override suspend fun placeOrder(request: OrderRequest): Order {
        val drinks = menuSource.drinks(request.drinkIds)                    // ① salida: consultar
        val order = Order.create(ids.next(), drinks)                        // ② reglas del modelo
        payments.charge(order.total, OrderId(order.id))                     // ③ salida: cobrar
        order.markPaid()
        orders.save(order)                                                  // ④ salida: guardar
        return order                                                        // ⑤ resultado del núcleo
    }

    override suspend fun myOrders(): List<Order> = orders.all()
}`,
        },
        warn: 'Fíjate en `ForGeneratingIDs`: generar ids con `UUID()` dentro del núcleo es una dependencia oculta del sistema (igual que leer el reloj). Al convertirlo en puerto, las pruebas pueden predecir los ids.',
      },
      {
        h: 'Errores del núcleo',
        p: 'El núcleo define **sus propios errores**, con nombres del negocio: pedido vacío, demasiados productos, pago rechazado, bebida agotada. Los adaptadores secundarios traducen los errores técnicos a estos, y los primarios los traducen a mensajes para la persona.',
        code: {
          swift: String.raw`public enum OrderError: Error, Equatable, Sendable {
    case empty
    case tooManyItems(max: Int)
    case negativeAmount
    case drinkUnavailable(name: String)
    case invalidTransition
}

public enum PaymentError: Error, Equatable, Sendable {
    case declined
    case unavailable
}`,
          kotlin: String.raw`sealed class OrderError : Exception() {
    data object Empty : OrderError()
    data class TooManyItems(val max: Int) : OrderError()
    data object NegativeAmount : OrderError()
    data class DrinkUnavailable(val name: String) : OrderError()
    data object InvalidTransition : OrderError()
}

sealed class PaymentError : Exception() {
    data object Declined : PaymentError()
    data object Unavailable : PaymentError()
}`,
        },
      },
      {
        h: '¿Y si el pago sale bien pero falla al guardar?',
        p: 'Un caso real que el núcleo debe decidir (no los adaptadores): cobraste, pero guardar el pedido falló. Opciones del negocio:\n\n• **Guardar primero como pendiente** y luego cobrar; si el cobro falla, marcar como cancelado.\n• **Compensar**: si guardar falla después de cobrar, pedir un reembolso por el puerto de pagos.\n\nLo importante es que esta decisión es **del negocio** y vive en el servicio de aplicación, donde se puede probar con adaptadores falsos que fallen a propósito.',
        deep: 'En sistemas distribuidos esto se llama **consistencia** entre efectos; las soluciones van desde el orden de operaciones y la **idempotencia** (enviar al proveedor una llave única por pedido para que un reintento no cobre dos veces) hasta patrones como **Saga** o **Outbox**. En una app móvil, lo habitual es que la consistencia fuerte la garantice el backend y la app use idempotencia + reintentos. Lo verás aplicado en el proyecto final.',
      },
    ],
    summary: [
      'Dentro del núcleo: **modelos del dominio**, **puertos** y **servicios de aplicación**.',
      'Los modelos **se protegen solos** (objetos de valor y entidades con invariantes).',
      'El servicio de aplicación **implementa el puerto de entrada** y **orquesta** los de salida.',
      'Ids, reloj y azar también son puertos: así el núcleo es determinista.',
      'Los errores y las decisiones ante fallos parciales son **del núcleo**.',
    ],
    sources: [COCKBURN, FOWLER_VO, link('Martin Fowler · Anemic Domain Model', 'https://martinfowler.com/bliki/AnemicDomainModel.html')],
    lessons: [
      {
        title: 'Modelos',
        questions: [
          { t: 'mc', q: '¿Qué tres cosas suelen vivir dentro del núcleo?', opts: ['Modelos, puertos y servicios de aplicación', 'Vistas, DTOs y SQL', 'Retrofit, Room y Compose', 'Solo la base de datos'], a: 0, ex: 'Todo independiente de la tecnología.' },
          { t: 'mc', q: '¿Qué garantiza un objeto de valor `Money`?', opts: ['Que si existe, es válido (no negativo)', 'Que viene del servidor', 'Que es rápido', 'Nada'], a: 0, ex: 'Valida al crearse.' },
          { t: 'mc', q: '“No se puede cobrar un pedido vacío” pertenece a…', opts: ['El modelo del núcleo (Order)', 'El adaptador HTTP', 'La pantalla', 'La base de datos'], a: 0, ex: 'Existiría aunque no hubiera app.' },
          { t: 'tf', q: 'La arquitectura hexagonal exige dividir el núcleo en exactamente dos capas internas.', a: false, ex: 'No dice cómo organizar el interior; solo que esté aislado.' },
          { t: 'mc', q: '¿Por qué `status` tiene `private(set)`?', opts: ['Para que solo el propio modelo cambie su estado siguiendo sus reglas', 'Para que sea más rápido', 'Por estilo', 'Porque Swift lo exige'], a: 0, ex: 'Protege la invariante de transiciones.' },
        ],
      },
      {
        title: 'Servicios y errores',
        questions: [
          { t: 'mc', q: '¿Qué hace el servicio de aplicación?', opts: ['Implementa el puerto de entrada y orquesta los de salida', 'Dibuja la pantalla', 'Hace consultas SQL', 'Define el JSON'], a: 0, ex: 'Coordina, no hace cada paso él mismo.' },
          { t: 'order', q: 'Ordena lo que hace `placeOrder`.', lines: ['Consultar las bebidas por el puerto del menú', 'Crear el Order (validar reglas)', 'Cobrar por el puerto de pagos', 'Guardar por el puerto de pedidos', 'Devolver el pedido'], ex: 'Validar antes de cobrar.' },
          { t: 'mc', q: '¿Por qué generar ids con un puerto (`ForGeneratingIDs`)?', opts: ['Para que el núcleo sea determinista y probable', 'Porque UUID no existe', 'Para que sean más largos', 'Por moda'], a: 0, ex: 'Igual que el reloj.' },
          { t: 'mc', q: 'Cobraste pero falló guardar el pedido. ¿Quién decide qué hacer?', opts: ['El núcleo (servicio de aplicación)', 'El adaptador de pagos', 'La pantalla', 'Nadie'], a: 0, ex: 'Es una decisión del negocio.' },
          { t: 'mc', q: '¿Qué ayuda a que un reintento no cobre dos veces?', opts: ['Idempotencia: una llave única por pedido', 'Cobrar más rápido', 'No guardar nada', 'Reiniciar la app'], a: 0, ex: 'El proveedor reconoce la misma operación.' },
        ],
      },
    ],
  },

  /* ===================== 2.2 EL VIAJE DE UNA PETICIÓN ===================== */
  {
    id: 'hx-flow',
    module: M2,
    title: 'El viaje de una petición por el hexágono',
    subtitle: 'De un toque en la pantalla al servidor y de regreso',
    icon: '🛤️',
    color: '#0EA5E9',
    intro: 'Ahora sigamos **una petición completa**: la persona toca “Pedir”, la petición entra por un puerto, cruza el núcleo, sale por otros puertos hacia el servidor y regresa. En cada frontera verás **qué forma tiene el dato** y **quién lo traduce**.',
    glossary: [
      { term: 'Petición (request)', def: 'Lo que el actor pide, con sus datos.' },
      { term: 'Modelo de UI', def: 'Datos ya preparados para mostrarse (textos formateados).' },
      { term: 'DTO', def: 'Tipo con el formato externo (JSON, fila de BD).' },
      { term: 'Mapper', def: 'Traductor entre DTOs y modelos del núcleo.' },
      { term: 'Traducción de errores', def: 'Convertir un error técnico en un error del núcleo, y luego en un mensaje.' },
      { term: 'Hilo principal / main actor', def: 'El carril donde se actualiza la pantalla; el trabajo lento va fuera de él.' },
    ],
    reading: [
      {
        h: 'El recorrido completo',
        p: '1. **Actor primario** (la persona) toca “Pedir”.\n2. **Adaptador primario** (View + ViewModel) arma un `OrderRequest` con los ids elegidos y llama al **puerto de entrada** `placeOrder`.\n3. **Núcleo** (`CoffeeShop`) pide las bebidas al **puerto de salida** `ForGettingTheMenu`.\n4. **Adaptador secundario** HTTP hace `GET /menu`, recibe JSON → DTO → **mapper** → `[Drink]`.\n5. El núcleo crea el `Order` (reglas), cobra por `ForPaying` y guarda por `ForStoringOrders`.\n6. El núcleo devuelve el `Order`.\n7. El ViewModel lo traduce a un **modelo de UI** (“Pedido #A12 · $85.00 · Pagado”) y la vista lo muestra.',
        diagram: {
          kind: 'flow',
          dir: 'col',
          steps: [
            { icon: '👆', t: 'Persona', d: 'toca “Pedir”', c: '#16A34A' },
            { icon: '🖥️', t: 'View + ViewModel', d: 'arma OrderRequest', c: '#16A34A' },
            { icon: '🟢', t: 'Puerto de entrada', d: 'placeOrder(request)', c: '#16A34A' },
            { icon: '⬡', t: 'CoffeeShop', d: 'reglas y orquestación', c: '#F59E0B' },
            { icon: '🔵', t: 'Puertos de salida', d: 'menú · pagos · pedidos', c: '#2563EB' },
            { icon: '🔧', t: 'Adaptadores HTTP / BD', d: 'JSON ↔ DTO ↔ núcleo', c: '#2563EB' },
          ],
          caption: 'De ida: de la izquierda (driving) a la derecha (driven). De regreso, el camino inverso.',
        },
      },
      {
        h: 'Un dato, tres formas',
        p: 'La misma bebida tiene **tres formas** distintas según dónde esté. Cada una cambia por una razón distinta:\n\n• **DTO** (afuera, derecha): copia el JSON del servidor. Cambia si cambia la API.\n• **Modelo del núcleo** (adentro): con reglas y tipos del negocio. Cambia si cambia el negocio.\n• **Modelo de UI** (afuera, izquierda): textos listos para mostrar. Cambia si cambia el diseño.',
        code: {
          swift: String.raw`// 🔵 Afuera (derecha): DTO del servidor
struct DrinkDTO: Decodable {
    let id: String
    let display_name: String
    let price_cents: Int
    let sold_out: Bool
}

// ⬡ Adentro: modelo del núcleo
public struct Drink: Identifiable, Hashable, Sendable {
    public let id: String
    public let name: String
    public let price: Money
    public let isAvailable: Bool
}

// 🟢 Afuera (izquierda): modelo de UI
struct DrinkRow: Identifiable {
    let id: String
    let title: String          // "Latte"
    let priceText: String      // "$55.00"
    let badge: String?         // "Agotado"
}

// Traductores en cada frontera
extension DrinkDTO {
    func toCore() throws -> Drink {
        Drink(id: id, name: display_name, price: try Money(cents: price_cents), isAvailable: !sold_out)
    }
}
extension DrinkRow {
    init(_ d: Drink) {
        id = d.id; title = d.name
        priceText = (Decimal(d.price.cents) / 100).formatted(.currency(code: d.price.currency))
        badge = d.isAvailable ? nil : "Agotado"
    }
}`,
          kotlin: String.raw`// 🔵 Afuera (derecha): DTO del servidor
@Serializable
data class DrinkDto(
    val id: String,
    @SerialName("display_name") val displayName: String,
    @SerialName("price_cents") val priceCents: Long,
    @SerialName("sold_out") val soldOut: Boolean,
)

// ⬡ Adentro: modelo del núcleo
data class Drink(val id: String, val name: String, val price: Money, val isAvailable: Boolean)

// 🟢 Afuera (izquierda): modelo de UI
data class DrinkRow(val id: String, val title: String, val priceText: String, val badge: String?)

// Traductores en cada frontera
fun DrinkDto.toCore() = Drink(id, displayName, Money(priceCents), isAvailable = !soldOut)

fun Drink.toRow() = DrinkRow(
    id = id,
    title = name,
    priceText = NumberFormat.getCurrencyInstance(Locale("es", "MX")).format(price.cents / 100.0),
    badge = if (isAvailable) null else "Agotado",
)`,
        },
        tip: 'Regla de oro: **el núcleo nunca ve un DTO ni un modelo de UI**. Los traductores viven en los adaptadores, que son los únicos que conocen ambos lados.',
      },
      {
        h: 'Los errores también viajan (y se traducen)',
        p: 'Un error recorre el mismo camino, cambiando de forma en cada frontera:\n\n1. El servidor responde **HTTP 402** (técnico).\n2. El adaptador de pagos lo traduce a **`PaymentError.declined`** (núcleo).\n3. El núcleo lo deja pasar (o decide algo, como marcar el pedido cancelado).\n4. El ViewModel lo traduce a **“Tu tarjeta fue rechazada. Prueba con otra.”** (UI).',
        diagram: {
          kind: 'compare',
          left: '📍 Dónde',
          right: '🔁 Forma del error',
          rows: [
            ['Servidor', 'HTTP 402 Payment Required'],
            ['Adaptador de pagos', '→ PaymentError.declined'],
            ['Núcleo', 'PaymentError.declined (+ cancela el pedido)'],
            ['ViewModel (adaptador primario)', '→ “Tu tarjeta fue rechazada. Prueba con otra.”'],
          ],
          caption: 'Cada frontera traduce al idioma del siguiente.',
        },
      },
      {
        h: '¿En qué hilo corre cada parte?',
        p: '• El **ViewModel** actualiza el estado en el hilo principal (`@MainActor` en Swift, `viewModelScope` con `Dispatchers.Main` en Kotlin).\n• El **núcleo** no decide hilos: sus funciones son `async`/`suspend` y **no bloquean**.\n• Los **adaptadores secundarios** deciden dónde hacer el trabajo pesado: URLSession y Retrofit ya trabajan fuera del hilo principal; una base de datos o un cálculo pesado puede moverse a otro contexto (`withContext(Dispatchers.IO)` en Kotlin, un `actor` en Swift).',
        deep: 'Mantener al núcleo **agnóstico de hilos** es otra forma de independencia tecnológica: el núcleo expresa “esto puede tardar” (async/suspend) y los adaptadores, que conocen su tecnología, deciden el contexto de ejecución. Inyectar el *dispatcher* en los adaptadores de Kotlin (en vez de usar `Dispatchers.IO` fijo) facilita las pruebas con `StandardTestDispatcher`.',
      },
    ],
    summary: [
      'Ida: persona → adaptador primario → puerto de entrada → núcleo → puertos de salida → adaptadores secundarios.',
      'Un dato tiene **tres formas**: DTO (API), modelo del núcleo (negocio) y modelo de UI (diseño).',
      'Los **traductores** viven en los adaptadores; el núcleo nunca ve DTOs ni modelos de UI.',
      'Los **errores** también se traducen en cada frontera.',
      'El núcleo es **agnóstico de hilos**; los adaptadores deciden dónde trabajar.',
    ],
    sources: [COCKBURN, NETFLIX],
    lessons: [
      {
        title: 'El recorrido',
        questions: [
          { t: 'order', q: 'Ordena el viaje de ida de un pedido.', lines: ['La persona toca “Pedir”', 'El ViewModel llama a placeOrder', 'El núcleo aplica reglas y usa los puertos de salida', 'El adaptador HTTP habla con el servidor'], ex: 'De driving a driven.' },
          { t: 'mc', q: '¿Quién convierte el JSON del servidor en `Drink`?', opts: ['El adaptador secundario (con un mapper)', 'El núcleo', 'La vista', 'El servidor'], a: 0, ex: 'Los traductores viven en los adaptadores.' },
          { t: 'mc', q: '¿Quién convierte `Order` en “Pedido #A12 · $85.00”?', opts: ['El adaptador primario (ViewModel)', 'El núcleo', 'El adaptador HTTP', 'La base de datos'], a: 0, ex: 'Es un modelo de UI.' },
          { t: 'tf', q: 'El núcleo puede recibir un DrinkDTO si así se ahorra un mapper.', a: false, ex: 'El núcleo nunca ve DTOs.' },
          { t: 'mc', q: 'Si cambia el diseño de la tarjeta de bebida, ¿qué forma del dato cambia?', opts: ['El modelo de UI', 'El DTO', 'El modelo del núcleo', 'Todas'], a: 0, ex: 'Cada forma cambia por una razón.' },
        ],
      },
      {
        title: 'Errores e hilos',
        questions: [
          { t: 'mc', q: 'HTTP 402 llega del servidor de pagos. ¿Qué ve el núcleo?', opts: ['PaymentError.declined', 'HTTP 402', 'Un JSON', 'Un mensaje en español'], a: 0, ex: 'El adaptador traduce.' },
          { t: 'mc', q: '¿Quién escribe “Tu tarjeta fue rechazada”?', opts: ['El ViewModel (adaptador primario)', 'El núcleo', 'El adaptador de pagos', 'El servidor'], a: 0, ex: 'Los textos para la persona son de la UI.' },
          { t: 'mc', q: '¿Quién decide en qué hilo corre una consulta pesada a la base de datos?', opts: ['El adaptador secundario', 'El núcleo', 'La vista', 'El usuario'], a: 0, ex: 'El núcleo es agnóstico de hilos.' },
          { t: 'tf', q: 'Las funciones del núcleo son async/suspend y no deben bloquear.', a: true, ex: 'Expresan que pueden tardar, sin decidir el hilo.' },
          { t: 'mc', q: '¿Por qué inyectar el dispatcher en adaptadores de Kotlin?', opts: ['Para poder usar un dispatcher de prueba', 'Para que sea más lento', 'Porque Room lo exige', 'Por estética'], a: 0, ex: 'Facilita las pruebas.' },
        ],
      },
    ],
  },

  /* ===================== 2.3 CONFIGURAR EL HEXÁGONO ===================== */
  {
    id: 'hx-config',
    module: M2,
    title: 'Configurar el hexágono',
    subtitle: 'Configurable Dependency, entornos y el composition root',
    icon: '🎛️',
    color: '#6B7280',
    intro: 'El núcleo no sabe con qué adaptadores trabaja: alguien se lo dice **al arrancar**. Aquí verás el patrón que Cockburn llama **Configurable Dependency**, cómo armar configuraciones para producción, pruebas, demos y previews, y cómo hacerlo en iOS y Android.',
    glossary: [
      { term: 'Configurable Dependency', def: 'Patrón (Cockburn): el núcleo recibe desde afuera las implementaciones de sus puertos de salida, en vez de crearlas.' },
      { term: 'Configurador / composition root', def: 'El lugar donde se crean los adaptadores y el núcleo, y se conectan.' },
      { term: 'Entorno', def: 'Una forma de ejecutar la app: producción, pruebas, demo, preview, staging.' },
      { term: 'Inyección por constructor', def: 'Pasar las dependencias al crear el objeto.' },
      { term: 'Preview (Xcode / Compose)', def: 'Vista previa de una pantalla durante el desarrollo; ideal con adaptadores falsos.' },
      { term: 'Feature flag', def: 'Un interruptor que activa o desactiva algo sin publicar una nueva versión.' },
      { term: 'Hilt / Koin', def: 'Librerías de inyección de dependencias en Android.' },
    ],
    reading: [
      {
        h: 'Configurable Dependency',
        p: 'Cockburn describe el patrón **Configurable Dependency**: cuando un objeto necesita a otro, no lo crea; **lo recibe configurado** desde afuera. Es exactamente lo que hacen los servicios de aplicación con sus puertos de salida.\n\nEso permite que el **mismo núcleo** funcione con distintos “juegos” de adaptadores según el entorno.',
        diagram: {
          kind: 'compare',
          left: '🎛️ Entorno',
          right: '🔌 Adaptadores conectados',
          rows: [
            ['Producción', 'UI real · API real · pagos reales · BD real'],
            ['Pruebas del núcleo', 'Prueba automática · menú falso · pagos falsos · BD en memoria'],
            ['Preview / diseño', 'UI real · menú de ejemplo · pagos que siempre aprueban'],
            ['Demo para cliente', 'UI real · datos de demo · pagos simulados'],
            ['Sin conexión', 'UI real · menú desde caché · pagos en cola'],
          ],
          caption: 'Mismo núcleo, distintos adaptadores.',
        },
      },
      {
        h: 'Un configurador en iOS',
        p: 'En Swift, una estructura `AppConfiguration` (o `AppContainer`) crea los adaptadores y el núcleo. Tener **varios constructores** (`.production`, `.preview`) hace explícito cada entorno.',
        code: String.raw`@MainActor
struct AppConfiguration {
    let shop: ForOrderingCoffee

    static func production() -> AppConfiguration {
        let http = URLSessionHTTPClient(baseURL: URL(string: "https://api.cafe.com")!)
        return AppConfiguration(shop: CoffeeShop(
            menu: HTTPMenu(client: http),
            payments: HTTPPayments(client: http),
            orders: SwiftDataOrders(container: .cafe),
            ids: UUIDGenerator()
        ))
    }

    static func preview() -> AppConfiguration {
        AppConfiguration(shop: CoffeeShop(
            menu: InMemoryMenu(.sample),
            payments: AlwaysApprovesPayments(),
            orders: InMemoryOrders(),
            ids: SequentialIDs()
        ))
    }
}

@main
struct CafeApp: App {
    let config = AppConfiguration.production()
    var body: some Scene {
        WindowGroup { MenuView(model: MenuViewModel(shop: config.shop)) }
    }
}

#Preview { MenuView(model: MenuViewModel(shop: AppConfiguration.preview().shop)) }`,
      },
      {
        h: 'Un configurador en Android',
        p: 'En Android puedes hacerlo **a mano** (un contenedor creado en `Application`) o con una librería como **Hilt**. A mano es más explícito y suficiente para muchas apps; Hilt automatiza la creación y el ciclo de vida en apps grandes.',
        code: String.raw`// Manual: un contenedor por entorno
class AppConfiguration(val shop: ForOrderingCoffee) {
    companion object {
        fun production(context: Context): AppConfiguration {
            val retrofit = Retrofit.Builder()
                .baseUrl("https://api.cafe.com/")
                .addConverterFactory(Json.asConverterFactory("application/json".toMediaType()))
                .build()
            return AppConfiguration(CoffeeShop(
                menuSource = HttpMenu(retrofit.create(MenuApi::class.java)),
                payments = HttpPayments(retrofit.create(PaymentsApi::class.java)),
                orders = RoomOrders(CafeDatabase.get(context).orderDao()),
                ids = UuidGenerator(),
            ))
        }

        fun preview() = AppConfiguration(CoffeeShop(
            menuSource = InMemoryMenu(sampleDrinks),
            payments = AlwaysApprovesPayments(),
            orders = InMemoryOrders(),
            ids = SequentialIds(),
        ))
    }
}

class CafeApp : Application() {
    lateinit var config: AppConfiguration
    override fun onCreate() { super.onCreate(); config = AppConfiguration.production(this) }
}

// Con Hilt, el mismo cableado se expresa con módulos:
@Module @InstallIn(SingletonComponent::class)
abstract class PortsModule {
    @Binds abstract fun payments(impl: HttpPayments): ForPaying
    @Binds abstract fun orders(impl: RoomOrders): ForStoringOrders
    @Binds abstract fun shop(impl: CoffeeShop): ForOrderingCoffee
}`,
        tip: 'Con Hilt, las clases del núcleo necesitarían `@Inject constructor`, lo que agrega una dependencia de `javax.inject` al núcleo. Muchos equipos lo aceptan (es una anotación estándar y ligera); otros prefieren crear el núcleo en un `@Provides` desde el módulo de la app para que el núcleo quede 100% limpio.',
      },
      {
        h: 'Cambiar adaptadores sin publicar: flags',
        p: 'Como el núcleo no sabe qué adaptador tiene, el configurador puede **elegir en tiempo de ejecución**:\n\n• Si un *feature flag* dice “nuevo proveedor de pagos”, conecta `NewProviderPayments`; si no, el anterior.\n• Si no hay conexión al arrancar, conecta un menú desde caché.\n• En una build interna, conecta un adaptador que **registra** todas las llamadas para depurar.',
        code: {
          swift: String.raw`func makePayments(flags: FeatureFlags, http: HTTPClient) -> ForPaying {
    flags.isEnabled(.newPaymentProvider)
        ? NewProviderPayments(client: http)
        : HTTPPayments(client: http)
}

// Un adaptador "decorador": envuelve a otro y agrega registro, sin tocar el núcleo
struct LoggingPayments: ForPaying {
    let wrapped: ForPaying
    func charge(_ amount: Money, for orderID: Order.ID) async throws(PaymentError) -> PaymentReceipt {
        print("💳 cobrando", amount.cents, "para", orderID)
        return try await wrapped.charge(amount, for: orderID)
    }
}`,
          kotlin: String.raw`fun makePayments(flags: FeatureFlags, retrofit: Retrofit): ForPaying =
    if (flags.isEnabled(Flag.NEW_PAYMENT_PROVIDER)) NewProviderPayments(retrofit.create())
    else HttpPayments(retrofit.create())

// Un adaptador "decorador": envuelve a otro y agrega registro, sin tocar el núcleo
class LoggingPayments(private val wrapped: ForPaying) : ForPaying {
    override suspend fun charge(amount: Money, orderId: OrderId): PaymentReceipt {
        Log.d("Payments", "cobrando ${'$'}{amount.cents} para ${'$'}{orderId.value}")
        return wrapped.charge(amount, orderId)
    }
}`,
        },
        deep: 'El adaptador que envuelve a otro adaptador del mismo puerto es el patrón **Decorator**. Con él agregas registro, métricas, caché o reintentos **alrededor** de un adaptador sin modificarlo (OCP). Netflix describió algo similar: al cambiar de fuente de datos, implementaron un nuevo adaptador para el mismo puerto y el cambio se redujo a la configuración.',
      },
    ],
    summary: [
      '**Configurable Dependency**: el núcleo recibe sus adaptadores desde afuera.',
      'Un **configurador** por entorno: producción, pruebas, preview, demo, sin conexión.',
      'iOS: `AppConfiguration` con constructores por entorno; Android: contenedor manual o **Hilt**.',
      'Flags y **decoradores** permiten cambiar o envolver adaptadores sin tocar el núcleo.',
    ],
    sources: [COCKBURN, NETFLIX, link('Android Developers · Dependency injection with Hilt', 'https://developer.android.com/training/dependency-injection/hilt-android')],
    lessons: [
      {
        title: 'Configurar',
        questions: [
          { t: 'mc', q: '¿Qué dice el patrón Configurable Dependency?', opts: ['El núcleo recibe sus dependencias desde afuera, ya configuradas', 'El núcleo crea sus adaptadores', 'Todo es global', 'No se usan contratos'], a: 0, ex: 'Así el mismo núcleo sirve en varios entornos.' },
          { t: 'mc', q: 'En un Preview de SwiftUI, ¿qué adaptador de pagos conviene?', opts: ['AlwaysApprovesPayments', 'HTTPPayments real', 'Ninguno', 'Uno que cobre de verdad'], a: 0, ex: 'Sin red ni cobros reales.' },
          { t: 'tf', q: 'El mismo núcleo puede usarse en producción y en pruebas cambiando solo los adaptadores.', a: true, ex: 'Es el objetivo principal.' },
          { t: 'mc', q: '¿Dónde se decide qué adaptador va en cada puerto?', opts: ['En el configurador (composition root)', 'En cada pantalla', 'En el núcleo', 'En el servidor'], a: 0, ex: 'Un solo lugar.' },
          { t: 'mc', q: '¿Qué librería de Android automatiza el cableado?', opts: ['Hilt', 'Retrofit', 'Room', 'Compose'], a: 0, ex: 'Con @Module y @Binds.' },
        ],
      },
      {
        title: 'Flags y decoradores',
        questions: [
          { t: 'mc', q: 'Un flag activa un nuevo proveedor de pagos. ¿Qué cambia?', opts: ['Solo qué adaptador conecta el configurador', 'El núcleo', 'Todas las pantallas', 'El puerto'], a: 0, ex: 'El núcleo no se entera.' },
          { t: 'mc', q: '`LoggingPayments` que envuelve a otro `ForPaying` es el patrón…', opts: ['Decorator', 'Singleton', 'Factory', 'Observer'], a: 0, ex: 'Agrega comportamiento alrededor sin modificar.' },
          { t: 'mc', q: '¿Qué principio SOLID respeta un decorador?', opts: ['Abierto/cerrado (OCP)', 'Ninguno', 'Solo SRP', 'Solo LSP'], a: 0, ex: 'Extiende sin modificar.' },
          { t: 'tf', q: 'Usar `@Inject constructor` de Hilt en el núcleo agrega una dependencia (ligera) a javax.inject.', a: true, ex: 'Algunos equipos lo aceptan; otros crean el núcleo con @Provides.' },
          { t: 'mc', q: 'Sin conexión al arrancar, el configurador puede…', opts: ['Conectar un menú desde caché', 'Borrar el núcleo', 'Cerrar la app', 'Cambiar las reglas del negocio'], a: 0, ex: 'Otro adaptador para el mismo puerto.' },
        ],
      },
    ],
  },

  /* ===================== 3.1 PROBAR EL HEXÁGONO ===================== */
  {
    id: 'hx-testing',
    module: M3,
    title: 'Probar el hexágono',
    subtitle: 'Pruebas por el puerto de entrada, falsos en la salida y pruebas de contrato',
    icon: '🧪',
    color: '#16A34A',
    intro: 'La arquitectura hexagonal nació, en buena parte, **para poder probar**. La idea: una prueba automática es solo **otro actor primario**. Verás cómo probar el núcleo entero por sus puertos, cómo hacer buenos adaptadores falsos y cómo asegurar con **pruebas de contrato** que los adaptadores reales y falsos se comportan igual.',
    glossary: [
      { term: 'Prueba unitaria', def: 'Verifica una pieza aislada, rápida y sin dependencias reales.' },
      { term: 'Prueba de aceptación', def: 'Verifica un comportamiento completo desde el punto de vista del usuario (por ejemplo, “hacer un pedido”).' },
      { term: 'Test double (doble de prueba)', def: 'Sustituto de una dependencia: dummy, stub, spy, mock o fake.' },
      { term: 'Fake', def: 'Implementación funcional simplificada (una “base de datos” en memoria).' },
      { term: 'Stub', def: 'Devuelve respuestas fijas.' },
      { term: 'Spy', def: 'Registra cómo fue llamado.' },
      { term: 'Prueba de contrato', def: 'Las mismas pruebas ejecutadas contra todas las implementaciones de un puerto.' },
      { term: 'Prueba de integración', def: 'Prueba un adaptador contra la tecnología real o una simulación fiel (servidor de prueba, BD en memoria).' },
      { term: 'URLProtocol / MockWebServer', def: 'Herramientas para simular un servidor HTTP en pruebas (iOS / Android).' },
    ],
    reading: [
      {
        h: 'La prueba es un actor primario más',
        p: 'Recuerda la intención de Cockburn: la app debe poder ser **manejada por pruebas** igual que por personas. En la práctica:\n\n• La prueba llama al **puerto de entrada** (como lo haría la pantalla).\n• Los **puertos de salida** se conectan a **adaptadores falsos**.\n• Se verifica el **resultado** y los **efectos** (qué se guardó, qué se cobró).\n\nAsí pruebas **todo el núcleo** como una caja, sin red, sin base de datos, sin UI y en milisegundos.',
        diagram: {
          kind: 'flow',
          steps: [
            { icon: '🧪', t: 'Prueba', d: 'actor primario', c: '#16A34A' },
            { icon: '🟢', t: 'ForOrderingCoffee', d: 'puerto de entrada', c: '#16A34A' },
            { icon: '⬡', t: 'CoffeeShop', d: 'núcleo real', c: '#F59E0B' },
            { icon: '🎭', t: 'Falsos', d: 'menú, pagos, pedidos en memoria', c: '#2563EB' },
          ],
          caption: 'Se prueba el núcleo real; solo los extremos son falsos.',
        },
      },
      {
        h: 'Adaptadores falsos bien hechos',
        p: 'Un buen falso es **simple**, **funcional** y **configurable**: guarda en memoria, permite fijar respuestas y registra llamadas.',
        code: {
          swift: String.raw`final class InMemoryOrders: ForStoringOrders, @unchecked Sendable {
    private(set) var saved: [Order] = []
    func save(_ order: Order) async throws { saved.append(order) }
    func all() async throws -> [Order] { saved }
}

final class SpyPayments: ForPaying, @unchecked Sendable {
    var result: Result<PaymentReceipt, PaymentError> = .success(.init(id: "r1", approvedAt: .now))
    private(set) var charges: [(Money, Order.ID)] = []
    func charge(_ amount: Money, for orderID: Order.ID) async throws(PaymentError) -> PaymentReceipt {
        charges.append((amount, orderID))
        return try result.get()
    }
}

struct InMemoryMenu: ForGettingTheMenu {
    let drinks: [Drink]
    func availableDrinks() async throws -> [Drink] { drinks }
    func drinks(withIDs ids: [String]) async throws -> [Drink] { drinks.filter { ids.contains($0.id) } }
}

final class SequentialIDs: ForGeneratingIDs, @unchecked Sendable {
    private var n = 0
    func next() -> String { n += 1; return "order-" + String(n) }
}`,
          kotlin: String.raw`class InMemoryOrders : ForStoringOrders {
    val saved = mutableListOf<Order>()
    override suspend fun save(order: Order) { saved += order }
    override suspend fun all(): List<Order> = saved.toList()
}

class SpyPayments(
    var result: Result<PaymentReceipt> = Result.success(PaymentReceipt("r1", Instant.EPOCH)),
) : ForPaying {
    val charges = mutableListOf<Pair<Money, OrderId>>()
    override suspend fun charge(amount: Money, orderId: OrderId): PaymentReceipt {
        charges += amount to orderId
        return result.getOrThrow()
    }
}

class InMemoryMenu(private val drinks: List<Drink>) : ForGettingTheMenu {
    override suspend fun availableDrinks() = drinks
    override suspend fun drinks(ids: List<String>) = drinks.filter { it.id in ids }
}

class SequentialIds : ForGeneratingIds {
    private var n = 0
    override fun next() = "order-" + (++n)
}`,
        },
      },
      {
        h: 'Pruebas del núcleo por su puerto de entrada',
        p: 'Cada prueba describe un **comportamiento del negocio**: “un pedido válido se cobra y se guarda”, “si el pago es rechazado, no se guarda nada”, “no se puede pedir una bebida agotada”.',
        code: {
          swift: String.raw`import Testing
@testable import CoffeeCore

@Suite struct PlacingOrdersTests {
    let latte = Drink(id: "latte", name: "Latte", price: try! Money(cents: 5500), isAvailable: true)
    let orders = InMemoryOrders()
    let payments = SpyPayments()

    var shop: ForOrderingCoffee {                                  // ← la prueba solo ve el puerto
        CoffeeShop(menu: InMemoryMenu(drinks: [latte]), payments: payments,
                   orders: orders, ids: SequentialIDs())
    }

    @Test func unPedidoValidoSeCobraYSeGuarda() async throws {
        let order = try await shop.placeOrder(OrderRequest(drinkIDs: ["latte"]))

        #expect(order.status == .paid)
        #expect(payments.charges.map(\.0) == [try Money(cents: 5500)])
        #expect(orders.saved.map(\.id) == ["order-1"])
    }

    @Test func pagoRechazadoNoGuardaNada() async {
        payments.result = .failure(.declined)

        await #expect(throws: PaymentError.declined) {
            try await shop.placeOrder(OrderRequest(drinkIDs: ["latte"]))
        }
        #expect(orders.saved.isEmpty)
    }

    @Test func pedidoVacioNoSeCobra() async {
        await #expect(throws: OrderError.empty) {
            try await shop.placeOrder(OrderRequest(drinkIDs: []))
        }
        #expect(payments.charges.isEmpty)
    }
}`,
          kotlin: String.raw`class PlacingOrdersTest {
    private val latte = Drink("latte", "Latte", Money(5500), isAvailable = true)
    private val orders = InMemoryOrders()
    private val payments = SpyPayments()
    private val shop: ForOrderingCoffee =                         // ← la prueba solo ve el puerto
        CoffeeShop(InMemoryMenu(listOf(latte)), payments, orders, SequentialIds())

    @Test fun unPedidoValidoSeCobraYSeGuarda() = runTest {
        val order = shop.placeOrder(OrderRequest(listOf("latte")))

        assertEquals(Order.Status.PAID, order.status)
        assertEquals(listOf(Money(5500)), payments.charges.map { it.first })
        assertEquals(listOf("order-1"), orders.saved.map { it.id })
    }

    @Test fun pagoRechazadoNoGuardaNada() = runTest {
        payments.result = Result.failure(PaymentError.Declined)

        assertFailsWith<PaymentError.Declined> { shop.placeOrder(OrderRequest(listOf("latte"))) }
        assertTrue(orders.saved.isEmpty())
    }

    @Test fun pedidoVacioNoSeCobra() = runTest {
        assertFailsWith<OrderError.Empty> { shop.placeOrder(OrderRequest(emptyList())) }
        assertTrue(payments.charges.isEmpty())
    }
}`,
        },
        tip: 'Nombra las pruebas como **frases del negocio**. Al leer la lista de pruebas deberías entender qué hace la app, aunque no sepas programar.',
      },
      {
        h: 'Pruebas de contrato para los adaptadores',
        p: 'Las pruebas del núcleo usan falsos. ¿Cómo sabes que el **adaptador real** se comporta igual que el falso? Con **pruebas de contrato**: una misma batería de pruebas que se ejecuta contra **cada implementación** de un puerto.\n\nSi `InMemoryOrders` y `SwiftDataOrders`/`RoomOrders` pasan las mismas pruebas, son **intercambiables** (principio de Liskov) y tus pruebas del núcleo dicen la verdad.',
        code: {
          swift: String.raw`// Reglas que TODA implementación de ForStoringOrders debe cumplir
func ordersContract(_ makeStore: () throws -> ForStoringOrders) async throws {
    let store = try makeStore()
    let a = try Order(id: "a", items: [.sample]), b = try Order(id: "b", items: [.sample])

    try await store.save(a)
    try await store.save(b)
    #expect(try await store.all().map(\.id) == ["a", "b"])        // conserva el orden

    try await store.save(a)
    #expect(try await store.all().count == 2)                     // guardar dos veces no duplica
}

@Test func enMemoriaCumpleElContrato() async throws {
    try await ordersContract { InMemoryOrders() }
}
@Test func swiftDataCumpleElContrato() async throws {
    try await ordersContract { SwiftDataOrders(container: try .inMemoryForTests()) }
}`,
          kotlin: String.raw`// Reglas que TODA implementación de ForStoringOrders debe cumplir
abstract class OrdersContractTest {
    abstract fun createStore(): ForStoringOrders

    @Test fun conservaElOrdenYNoDuplica() = runTest {
        val store = createStore()
        val a = Order.create("a", listOf(sampleDrink)); val b = Order.create("b", listOf(sampleDrink))

        store.save(a); store.save(b)
        assertEquals(listOf("a", "b"), store.all().map { it.id })

        store.save(a)
        assertEquals(2, store.all().size)
    }
}

class InMemoryOrdersTest : OrdersContractTest() {
    override fun createStore() = InMemoryOrders()
}
class RoomOrdersTest : OrdersContractTest() {            // test instrumentado o con Robolectric
    override fun createStore() = RoomOrders(inMemoryDatabase().orderDao())
}`,
        },
        warn: 'Ojo: el `InMemoryOrders` que escribimos arriba **duplica** si guardas dos veces el mismo pedido. ¡La prueba de contrato lo detectaría! Es exactamente para eso que sirven: un falso que no se comporta como el real hace que las pruebas mientan.',
      },
      {
        h: 'La pirámide de pruebas en hexagonal',
        p: '• **Muchas** pruebas del **núcleo** por sus puertos (milisegundos, sin nada real).\n• **Varias** pruebas de **contrato** de cada adaptador secundario (contra BD en memoria o un servidor simulado con URLProtocol / MockWebServer).\n• **Varias** pruebas de **adaptadores primarios** (ViewModels con un puerto de entrada falso).\n• **Pocas** pruebas de **extremo a extremo** con la app completa (XCUITest / Compose UI tests).',
        deep: 'Cockburn y Garrido de Paz proponen además desarrollar **primero el núcleo con pruebas** (*test-first*), antes de que existan la UI o la base de datos: las pruebas son el primer adaptador primario y los falsos el primer adaptador secundario. Esto permite avanzar aunque el backend no esté listo. En la pirámide, las pruebas de los adaptadores primarios pueden usar un **puerto de entrada falso** (por ejemplo, un `ForOrderingCoffee` que devuelve un pedido fijo) para verificar estados de UI sin ejecutar el núcleo.',
      },
    ],
    summary: [
      'Una prueba es **otro actor primario**: llama al puerto de entrada con falsos en la salida.',
      'Buenos falsos: **simples, funcionales y configurables** (fake, stub, spy).',
      'Prueba **comportamientos del negocio** con nombres legibles.',
      '**Pruebas de contrato**: mismas pruebas para el adaptador real y el falso (Liskov).',
      'Pirámide: muchas del núcleo, varias de contrato y de ViewModel, pocas de extremo a extremo.',
    ],
    sources: [COCKBURN, FOWLER_DOUBLE, FOWLER_PYRAMID, link('Apple · Swift Testing', 'https://developer.apple.com/documentation/testing')],
    lessons: [
      {
        title: 'Probar por los puertos',
        questions: [
          { t: 'mc', q: 'En hexagonal, una prueba automática es…', opts: ['Un actor primario más', 'Un adaptador secundario', 'Parte del núcleo', 'Un puerto de salida'], a: 0, ex: 'Maneja la app como lo haría una persona.' },
          { t: 'mc', q: '¿Qué se conecta a los puertos de salida en las pruebas del núcleo?', opts: ['Adaptadores falsos', 'El servidor real', 'La pantalla', 'Nada'], a: 0, ex: 'En memoria, stubs y spies.' },
          { t: 'mc', q: '¿Qué verifica “pago rechazado no guarda nada”?', opts: ['Un comportamiento del negocio ante un fallo', 'El color del botón', 'La velocidad del servidor', 'El JSON'], a: 0, ex: 'Falso de pagos configurado para fallar.' },
          { t: 'mc', q: '¿Qué tipo de doble registra las llamadas que recibe?', opts: ['Spy', 'Dummy', 'Stub', 'Ninguno'], a: 0, ex: 'Como `charges` en SpyPayments.' },
          { t: 'tf', q: 'Las pruebas del núcleo necesitan el simulador de iOS o un emulador.', a: false, ex: 'Corren en milisegundos sin nada real.' },
        ],
      },
      {
        title: 'Contratos y pirámide',
        questions: [
          { t: 'mc', q: '¿Qué es una prueba de contrato?', opts: ['Las mismas pruebas ejecutadas contra todas las implementaciones de un puerto', 'Un documento legal', 'Una prueba de la UI', 'Una prueba que nunca falla'], a: 0, ex: 'Asegura que real y falso son intercambiables.' },
          { t: 'mc', q: '¿Qué principio garantizan las pruebas de contrato?', opts: ['Sustitución de Liskov', 'Responsabilidad única', 'YAGNI', 'DRY'], a: 0, ex: 'Implementaciones intercambiables sin sorpresas.' },
          { t: 'mc', q: '¿Qué herramienta simula un servidor HTTP en Android?', opts: ['MockWebServer', 'Room', 'Compose', 'Hilt'], a: 0, ex: 'En iOS: URLProtocol.' },
          { t: 'order', q: 'Ordena la pirámide de más a menos pruebas.', lines: ['Núcleo por sus puertos', 'Contrato de adaptadores y ViewModels', 'Extremo a extremo con la app completa'], ex: 'Muchas rápidas abajo, pocas lentas arriba.' },
          { t: 'tf', q: 'Con hexagonal puedes desarrollar y probar el núcleo antes de que exista el backend.', a: true, ex: 'Las pruebas y los falsos son los primeros adaptadores.' },
        ],
      },
    ],
  },
]
