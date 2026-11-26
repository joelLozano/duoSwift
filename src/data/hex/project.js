// Curso de Arquitectura hexagonal · Módulo 5: Proyecto final
// App "Cafetería": ver el menú, hacer un pedido, pagarlo y repetir el último pedido desde un deep link.
// Orden recomendado por Cockburn: núcleo → pruebas (primer actor primario) → adaptadores driven →
// adaptadores driving y configuración. Todo en Swift (SwiftUI) y Kotlin (Compose).
import { apple, android, link } from '../sources.js'
import { COCKBURN } from './basics.js'

const M5 = 'Módulo 5 · Proyecto final: la app de la cafetería'
const STRIPE_IDEMPOTENCY = link('Stripe Docs · Idempotent requests', 'https://docs.stripe.com/api/idempotent_requests')

export const hexProject = [
  /* ===================== 5.1 EL PLAN ===================== */
  {
    id: 'hx-proj-plan',
    module: M5,
    title: 'Proyecto 1 · El plan del hexágono',
    subtitle: 'Requisitos, actores, puertos, adaptadores y módulos',
    icon: '🗺️',
    color: '#F59E0B',
    intro: 'Vamos a construir una app completa de **cafetería** con arquitectura hexagonal, en **Swift (iOS)** y **Kotlin (Android)**. Tiene todo lo que hace interesante a esta arquitectura: **dos formas de usarla** (la pantalla y un deep link), **varias cosas externas** (menú en un servidor, pagos, almacenamiento local, reloj) y reglas de negocio con fallos parciales. En esta parte solo planeamos.',
    glossary: [
      { term: 'Requisito', def: 'Lo que el negocio necesita que la app haga.' },
      { term: 'Mapa del hexágono', def: 'Dibujo con actores, puertos y adaptadores de la app, antes de escribir código.' },
      { term: 'Deep link', def: 'Un enlace (`cafe://reorder`) que abre una acción de la app; aquí, repetir el último pedido.' },
      { term: 'Idempotencia', def: 'Que repetir la misma operación no cambie el resultado (reintentar un cobro no cobra dos veces).' },
      { term: 'Compensación', def: 'Deshacer un efecto anterior cuando un paso posterior falla (reembolsar si no se pudo guardar el pedido).' },
      { term: 'Módulo', def: 'Unidad de código compilada por separado (Swift Package / módulo de Gradle).' },
    ],
    reading: [
      {
        h: 'Requisitos del negocio',
        p: '1. La persona ve el **menú** con precios; las bebidas **agotadas** aparecen marcadas y no se pueden pedir.\n2. Elige de **1 a 10 bebidas** y toca “Pedir”. Se **cobra** el total y el pedido queda **pagado**.\n3. Si el pago es **rechazado**: mensaje claro y **no** se guarda nada.\n4. Si el cobro sale bien pero **falla al guardar**, se **reembolsa** automáticamente (compensación).\n5. Un reintento por mala conexión **nunca cobra dos veces** (idempotencia).\n6. La persona ve **sus pedidos**, del más reciente al más antiguo.\n7. Desde un enlace `cafe://reorder` (por ejemplo, en una notificación) se puede **repetir el último pedido**.',
        tip: 'Fíjate en los requisitos 4 y 5: son decisiones **del negocio** ante fallos técnicos. Por eso vivirán en el núcleo, donde podremos probarlas sin servidor.',
      },
      {
        h: 'Actores',
        p: '**Primarios (driving)**, los que le piden algo a la app:\n• La **persona** usando la pantalla.\n• El **sistema operativo** abriendo un deep link.\n• Las **pruebas automáticas**.\n\n**Secundarios (driven)**, los que la app usa:\n• El **servidor del menú**.\n• El **proveedor de pagos**.\n• El **almacenamiento local** del teléfono.\n• El **reloj** y el **generador de ids** (para que el núcleo sea predecible en pruebas).',
      },
      {
        h: 'El mapa del hexágono',
        p: 'Con los actores definimos los **puertos** (contratos del núcleo) y los **adaptadores** que conectaremos en cada entorno.',
        diagram: {
          kind: 'compare',
          left: '🔌 Puerto',
          right: '🔧 Adaptadores',
          rows: [
            ['🟢 ForOrderingCoffee (entrada)', 'Pantalla (ViewModel + View) · deep link · pruebas'],
            ['🔵 ForGettingTheMenu', 'HTTPMenu (producción) · InMemoryMenu (pruebas, preview)'],
            ['🔵 ForPaying', 'HTTPPayments (producción) · SpyPayments (pruebas) · AlwaysApproves (preview)'],
            ['🔵 ForStoringOrders', 'SwiftData / Room (producción) · InMemoryOrders (pruebas, preview)'],
            ['🔵 ForGeneratingIDs', 'UUID (producción) · SequentialIDs (pruebas)'],
            ['🔵 ForTellingTime', 'Reloj del sistema (producción) · FixedClock (pruebas)'],
          ],
          caption: 'Un puerto de entrada y cinco de salida.',
        },
      },
      {
        h: 'Módulos y carpetas',
        p: 'Separamos el núcleo en un módulo **sin dependencias** para que el compilador proteja la frontera. Los adaptadores y la app dependen del núcleo.',
        code: {
          swift: String.raw`Cafe/                                 (Swift Package + app)
├── Sources/CoffeeCore/               ⬡ núcleo: sin dependencias
│   ├── Model.swift                   Money, Drink, Order, OrderRequest, PaymentReceipt
│   ├── CoffeeError.swift
│   ├── Ports.swift                   ForOrderingCoffee + 5 puertos de salida
│   └── CoffeeShop.swift              servicio de aplicación
├── Sources/CoffeeAdapters/           🔵 depende de CoffeeCore
│   ├── HTTPMenu.swift, HTTPPayments.swift
│   ├── SwiftDataOrders.swift
│   └── SystemClock.swift, UUIDGenerator.swift
├── Tests/CoffeeCoreTests/            🧪 fakes + pruebas del núcleo
└── App/                              🟢 SwiftUI, deep link y configuración
    ├── OrderingViewModel.swift, OrderingView.swift
    ├── ReorderDeepLink.swift
    └── AppConfiguration.swift, CafeApp.swift`,
          kotlin: String.raw`cafe/
├── core/                             ⬡ kotlin("jvm"): sin Android
│   └── src/main/kotlin/cafe/core/
│       ├── Model.kt                  Money, Drink, Order, OrderRequest, PaymentReceipt
│       ├── CoffeeError.kt
│       ├── Ports.kt                  ForOrderingCoffee + 5 puertos de salida
│       └── CoffeeShop.kt             servicio de aplicación
│   └── src/test/kotlin/…             🧪 fakes + pruebas del núcleo
├── adapters/                         🔵 depende de :core
│   ├── http/   HttpMenu.kt, HttpPayments.kt
│   └── room/   RoomOrders.kt
└── app/                              🟢 Compose, deep link y configuración
    ├── OrderingViewModel.kt, OrderingScreen.kt
    ├── ReorderDeepLink.kt
    └── AppConfiguration.kt, CafeApp.kt, MainActivity.kt`,
        },
      },
      {
        h: 'Orden de construcción',
        p: 'Seguiremos el orden que recomienda Cockburn para hexagonal:\n\n1. **El núcleo** (modelos, puertos, servicio).\n2. **Las pruebas del núcleo** con adaptadores falsos: son el **primer actor primario**. Al terminar este paso, la app “funciona” sin pantalla ni servidor.\n3. **Adaptadores secundarios reales** (HTTP, almacenamiento) con pruebas de contrato.\n4. **Adaptadores primarios** (pantalla y deep link) y la **configuración** por entorno.',
        diagram: {
          kind: 'flow',
          steps: [
            { icon: '⬡', t: '1 · Núcleo', d: 'modelos, puertos, servicio', c: '#F59E0B' },
            { icon: '🧪', t: '2 · Pruebas + falsos', d: 'primer actor primario', c: '#16A34A' },
            { icon: '🔵', t: '3 · Adaptadores driven', d: 'HTTP, almacenamiento', c: '#2563EB' },
            { icon: '🟢', t: '4 · Adaptadores driving', d: 'pantalla, deep link, configuración', c: '#16A34A' },
          ],
        },
      },
    ],
    summary: [
      'Requisitos con decisiones del negocio ante fallos: **compensación** e **idempotencia**.',
      'Actores primarios: persona, deep link, pruebas. Secundarios: menú, pagos, almacenamiento, reloj, ids.',
      'Un puerto de entrada (`ForOrderingCoffee`) y cinco de salida.',
      'Núcleo en un módulo sin dependencias; orden: núcleo → pruebas → driven → driving.',
    ],
    sources: [COCKBURN],
    lessons: [
      {
        title: 'Requisitos y actores',
        questions: [
          { t: 'mc', q: '¿Cuál es un actor primario de la app de cafetería?', opts: ['El sistema abriendo cafe://reorder', 'El proveedor de pagos', 'El almacenamiento local', 'El reloj'], a: 0, ex: 'Le pide algo a la app.' },
          { t: 'mc', q: '¿Cuál es un actor secundario?', opts: ['El servidor del menú', 'La persona', 'Las pruebas', 'El deep link'], a: 0, ex: 'La app lo usa.' },
          { t: 'mc', q: '“Si falla guardar después de cobrar, reembolsar” es…', opts: ['Una compensación decidida por el negocio', 'Un detalle del adaptador HTTP', 'Un estilo visual', 'Un DTO'], a: 0, ex: 'Vive en el núcleo.' },
          { t: 'mc', q: '¿Qué garantiza la idempotencia en los cobros?', opts: ['Que un reintento no cobre dos veces', 'Que el cobro sea más rápido', 'Que no haya errores', 'Que se cobre siempre'], a: 0, ex: 'Misma operación, mismo resultado.' },
          { t: 'tf', q: 'El reloj y el generador de ids se tratan como actores secundarios con puertos.', a: true, ex: 'Así el núcleo es predecible en pruebas.' },
        ],
      },
      {
        title: 'Mapa y orden',
        questions: [
          { t: 'mc', q: '¿Cuántos puertos de entrada tiene el proyecto?', opts: ['Uno: ForOrderingCoffee', 'Cinco', 'Ninguno', 'Diez'], a: 0, ex: 'Lo usan la pantalla, el deep link y las pruebas.' },
          { t: 'mc', q: '¿Qué adaptador de ForPaying se usa en el Preview?', opts: ['AlwaysApprovesPayments', 'HTTPPayments', 'SwiftDataOrders', 'UUIDGenerator'], a: 0, ex: 'Sin cobros reales.' },
          { t: 'order', q: 'Ordena la construcción recomendada.', lines: ['Núcleo', 'Pruebas del núcleo con falsos', 'Adaptadores secundarios reales', 'Adaptadores primarios y configuración'], ex: 'El núcleo funciona antes de tener pantalla o servidor.' },
          { t: 'mc', q: '¿De qué depende el módulo CoffeeCore / :core?', opts: ['De nada externo', 'De SwiftUI / Compose', 'De Retrofit', 'De los adaptadores'], a: 0, ex: 'El compilador protege la frontera.' },
          { t: 'tf', q: 'Al terminar el paso 2 (pruebas + falsos) la app ya “funciona” sin pantalla ni servidor.', a: true, ex: 'Las pruebas manejan el núcleo.' },
        ],
      },
    ],
  },

  /* ===================== 5.2 EL NÚCLEO ===================== */
  {
    id: 'hx-proj-core',
    module: M5,
    title: 'Proyecto 2 · El núcleo',
    subtitle: 'Modelos, errores, puertos y el servicio CoffeeShop',
    icon: '⬡',
    color: '#D97706',
    intro: 'Escribimos el **corazón** de la app. Todo este código es Swift y Kotlin **puro**: no importa SwiftUI, Compose, URLSession, Retrofit, SwiftData ni Room. Son cuatro archivos.',
    glossary: [
      { term: 'Objeto de valor', def: 'Tipo pequeño, siempre válido, definido por su valor (`Money`).' },
      { term: 'Invariante', def: 'Regla que siempre se cumple (un pedido tiene de 1 a 10 bebidas).' },
      { term: 'Servicio de aplicación', def: 'Implementa el puerto de entrada y orquesta los de salida (`CoffeeShop`).' },
      { term: 'Llave de idempotencia', def: 'Un identificador único por operación que el proveedor usa para no repetir un cobro.' },
      { term: 'Reembolso (refund)', def: 'Devolver un cobro ya hecho.' },
      { term: 'Sendable', def: 'Tipo seguro para usarse desde varias tareas concurrentes en Swift.' },
    ],
    reading: [
      {
        h: 'Paso 1 · Los modelos',
        p: 'Los modelos protegen sus reglas: `Money` nunca es negativo; un `Order` tiene entre 1 y 10 bebidas, calcula su total y solo pasa a “pagado” una vez.',
        code: {
          swift: String.raw`// Sources/CoffeeCore/Model.swift
import Foundation

public struct Money: Hashable, Sendable {
    public let cents: Int
    public let currency: String
    public init(cents: Int, currency: String = "MXN") throws {
        guard cents >= 0 else { throw CoffeeError.invalidAmount }
        self.cents = cents; self.currency = currency
    }
    static let zero = try! Money(cents: 0)
    static func + (a: Money, b: Money) -> Money { try! Money(cents: a.cents + b.cents, currency: a.currency) }
}

public struct Drink: Identifiable, Hashable, Sendable {
    public let id: String
    public let name: String
    public let price: Money
    public let isAvailable: Bool
    public init(id: String, name: String, price: Money, isAvailable: Bool) {
        self.id = id; self.name = name; self.price = price; self.isAvailable = isAvailable
    }
}

public struct OrderRequest: Hashable, Sendable {
    public let drinkIDs: [String]
    public init(drinkIDs: [String]) { self.drinkIDs = drinkIDs }
}

public struct PaymentReceipt: Hashable, Sendable {
    public let id: String
    public init(id: String) { self.id = id }
}

public struct Order: Identifiable, Hashable, Sendable {
    public static let maxItems = 10
    public enum Status: String, Sendable { case pending, paid }

    public let id: String
    public let items: [Drink]
    public let createdAt: Date
    public private(set) var status: Status
    public private(set) var receipt: PaymentReceipt?

    public init(id: String, items: [Drink], createdAt: Date) throws {
        guard !items.isEmpty else { throw CoffeeError.emptyOrder }
        guard items.count <= Self.maxItems else { throw CoffeeError.tooManyItems(max: Self.maxItems) }
        self.id = id; self.items = items; self.createdAt = createdAt
        self.status = .pending; self.receipt = nil
    }

    public var total: Money { items.map(\.price).reduce(.zero, +) }

    mutating func markPaid(with receipt: PaymentReceipt) {
        precondition(status == .pending, "Un pedido solo se paga una vez")
        status = .paid; self.receipt = receipt
    }

    /// Para que los adaptadores de almacenamiento reconstruyan pedidos ya pagados.
    public static func restored(id: String, items: [Drink], createdAt: Date, receipt: PaymentReceipt) throws -> Order {
        var order = try Order(id: id, items: items, createdAt: createdAt)
        order.markPaid(with: receipt)
        return order
    }
}`,
          kotlin: String.raw`// core/Model.kt
package cafe.core

import java.time.Instant

data class Money(val cents: Long, val currency: String = "MXN") {
    init { if (cents < 0) throw CoffeeError.InvalidAmount }
    operator fun plus(other: Money) = Money(cents + other.cents, currency)
    companion object { val ZERO = Money(0) }
}

data class Drink(val id: String, val name: String, val price: Money, val isAvailable: Boolean)

data class OrderRequest(val drinkIds: List<String>)

data class PaymentReceipt(val id: String)

class Order private constructor(
    val id: String,
    val items: List<Drink>,
    val createdAt: Instant,
    status: Status,
    receipt: PaymentReceipt?,
) {
    enum class Status { PENDING, PAID }

    var status: Status = status
        private set
    var receipt: PaymentReceipt? = receipt
        private set

    val total: Money get() = items.fold(Money.ZERO) { acc, d -> acc + d.price }

    internal fun markPaid(receipt: PaymentReceipt) {
        check(status == Status.PENDING) { "Un pedido solo se paga una vez" }
        status = Status.PAID
        this.receipt = receipt
    }

    companion object {
        const val MAX_ITEMS = 10

        fun create(id: String, items: List<Drink>, createdAt: Instant): Order {
            if (items.isEmpty()) throw CoffeeError.EmptyOrder
            if (items.size > MAX_ITEMS) throw CoffeeError.TooManyItems(MAX_ITEMS)
            return Order(id, items, createdAt, Status.PENDING, null)
        }

        /** Para que los adaptadores de almacenamiento reconstruyan pedidos ya pagados. */
        fun restored(id: String, items: List<Drink>, createdAt: Instant, receipt: PaymentReceipt) =
            create(id, items, createdAt).also { it.markPaid(receipt) }
    }
}`,
        },
        deep: '`markPaid` no es `public` (Swift) / es `internal` (Kotlin): **solo el núcleo** puede marcar un pedido como pagado. Los adaptadores reconstruyen pedidos guardados con `restored(...)`, que pasa por las mismas validaciones. Así ningún adaptador puede crear un estado imposible.',
      },
      {
        h: 'Paso 2 · Los errores del núcleo',
        p: 'Un solo tipo con todos los errores del negocio de esta feature, con nombres que entendería el dueño de la cafetería.',
        code: {
          swift: String.raw`// Sources/CoffeeCore/CoffeeError.swift
public enum CoffeeError: Error, Equatable, Sendable {
    case invalidAmount
    case emptyOrder
    case tooManyItems(max: Int)
    case unknownDrink(id: String)
    case drinkUnavailable(name: String)
    case noPreviousOrder
    case menuUnavailable
    case paymentDeclined
    case paymentUnavailable
    case couldNotSaveOrder          // se reembolsó automáticamente
}`,
          kotlin: String.raw`// core/CoffeeError.kt
package cafe.core

sealed class CoffeeError : Exception() {
    data object InvalidAmount : CoffeeError()
    data object EmptyOrder : CoffeeError()
    data class TooManyItems(val max: Int) : CoffeeError()
    data class UnknownDrink(val id: String) : CoffeeError()
    data class DrinkUnavailable(val name: String) : CoffeeError()
    data object NoPreviousOrder : CoffeeError()
    data object MenuUnavailable : CoffeeError()
    data object PaymentDeclined : CoffeeError()
    data object PaymentUnavailable : CoffeeError()
    data object CouldNotSaveOrder : CoffeeError()   // se reembolsó automáticamente
}`,
        },
      },
      {
        h: 'Paso 3 · Los puertos',
        p: 'Un puerto de entrada (lo que la app ofrece) y cinco de salida (lo que necesita). Todos con **tipos del núcleo** y nombres por **propósito**.',
        code: {
          swift: String.raw`// Sources/CoffeeCore/Ports.swift
import Foundation

// 🟢 Entrada: lo que la pantalla, el deep link y las pruebas pueden pedir
public protocol ForOrderingCoffee: Sendable {
    func menu() async throws -> [Drink]
    func placeOrder(_ request: OrderRequest) async throws -> Order
    func repeatLastOrder() async throws -> Order
    func myOrders() async throws -> [Order]               // del más reciente al más antiguo
}

// 🔵 Salida: lo que el núcleo necesita del exterior
public protocol ForGettingTheMenu: Sendable {
    func drinks() async throws -> [Drink]                 // lanza CoffeeError.menuUnavailable
}

public protocol ForPaying: Sendable {
    /// Cobra una sola vez por idempotencyKey, aunque se llame varias veces.
    func charge(_ amount: Money, idempotencyKey: String) async throws -> PaymentReceipt
    func refund(_ receipt: PaymentReceipt) async throws
}

public protocol ForStoringOrders: Sendable {
    func save(_ order: Order) async throws                // guardar dos veces el mismo id lo reemplaza
    func all() async throws -> [Order]                    // del más reciente al más antiguo
}

public protocol ForGeneratingIDs: Sendable { func next() -> String }
public protocol ForTellingTime: Sendable { func now() -> Date }`,
          kotlin: String.raw`// core/Ports.kt
package cafe.core

import java.time.Instant

// 🟢 Entrada: lo que la pantalla, el deep link y las pruebas pueden pedir
interface ForOrderingCoffee {
    suspend fun menu(): List<Drink>
    suspend fun placeOrder(request: OrderRequest): Order
    suspend fun repeatLastOrder(): Order
    suspend fun myOrders(): List<Order>                    // del más reciente al más antiguo
}

// 🔵 Salida: lo que el núcleo necesita del exterior
interface ForGettingTheMenu {
    suspend fun drinks(): List<Drink>                      // lanza CoffeeError.MenuUnavailable
}

interface ForPaying {
    /** Cobra una sola vez por idempotencyKey, aunque se llame varias veces. */
    suspend fun charge(amount: Money, idempotencyKey: String): PaymentReceipt
    suspend fun refund(receipt: PaymentReceipt)
}

interface ForStoringOrders {
    suspend fun save(order: Order)                         // guardar dos veces el mismo id lo reemplaza
    suspend fun all(): List<Order>                         // del más reciente al más antiguo
}

fun interface ForGeneratingIds { fun next(): String }
fun interface ForTellingTime { fun now(): Instant }`,
        },
        tip: 'Los comentarios de los puertos (“cobra una sola vez por llave”, “del más reciente al más antiguo”, “reemplaza si se repite el id”) son **parte del contrato**. Todo adaptador, real o falso, debe cumplirlos. Los verificaremos con pruebas de contrato.',
      },
      {
        h: 'Paso 4 · El servicio de aplicación',
        p: '`CoffeeShop` implementa `ForOrderingCoffee`. Lee el método `placeOrder` como una receta del negocio:\n\n1. Busca cada bebida en el menú; si no existe o está agotada, error **antes** de cobrar.\n2. Crea el pedido (valida de 1 a 10 bebidas).\n3. Cobra usando el **id del pedido como llave de idempotencia**.\n4. Marca el pedido como pagado.\n5. Lo guarda; si guardar falla, **reembolsa** y avisa.',
        code: {
          swift: String.raw`// Sources/CoffeeCore/CoffeeShop.swift
public struct CoffeeShop: ForOrderingCoffee {
    private let menuSource: ForGettingTheMenu
    private let payments: ForPaying
    private let orders: ForStoringOrders
    private let ids: ForGeneratingIDs
    private let clock: ForTellingTime

    public init(menu: ForGettingTheMenu, payments: ForPaying, orders: ForStoringOrders,
                ids: ForGeneratingIDs, clock: ForTellingTime) {
        self.menuSource = menu; self.payments = payments; self.orders = orders
        self.ids = ids; self.clock = clock
    }

    public func menu() async throws -> [Drink] {
        try await menuSource.drinks()
    }

    public func placeOrder(_ request: OrderRequest) async throws -> Order {
        let menu = try await menuSource.drinks()
        let items = try request.drinkIDs.map { id -> Drink in                     // ① validar contra el menú
            guard let drink = menu.first(where: { $0.id == id }) else { throw CoffeeError.unknownDrink(id: id) }
            guard drink.isAvailable else { throw CoffeeError.drinkUnavailable(name: drink.name) }
            return drink
        }
        var order = try Order(id: ids.next(), items: items, createdAt: clock.now()) // ② invariantes

        let receipt = try await payments.charge(order.total, idempotencyKey: order.id)  // ③ cobrar
        order.markPaid(with: receipt)                                               // ④ pagado

        do {
            try await orders.save(order)                                            // ⑤ guardar
        } catch {
            try? await payments.refund(receipt)                                     //    compensar
            throw CoffeeError.couldNotSaveOrder
        }
        return order
    }

    public func repeatLastOrder() async throws -> Order {
        guard let last = try await orders.all().first else { throw CoffeeError.noPreviousOrder }
        return try await placeOrder(OrderRequest(drinkIDs: last.items.map(\.id)))
    }

    public func myOrders() async throws -> [Order] {
        try await orders.all()
    }
}`,
          kotlin: String.raw`// core/CoffeeShop.kt
package cafe.core

import kotlin.coroutines.cancellation.CancellationException

class CoffeeShop(
    private val menuSource: ForGettingTheMenu,
    private val payments: ForPaying,
    private val orders: ForStoringOrders,
    private val ids: ForGeneratingIds,
    private val clock: ForTellingTime,
) : ForOrderingCoffee {

    override suspend fun menu(): List<Drink> = menuSource.drinks()

    override suspend fun placeOrder(request: OrderRequest): Order {
        val menu = menuSource.drinks()
        val items = request.drinkIds.map { id ->                                   // ① validar contra el menú
            val drink = menu.firstOrNull { it.id == id } ?: throw CoffeeError.UnknownDrink(id)
            if (!drink.isAvailable) throw CoffeeError.DrinkUnavailable(drink.name)
            drink
        }
        val order = Order.create(ids.next(), items, clock.now())                    // ② invariantes

        val receipt = payments.charge(order.total, idempotencyKey = order.id)       // ③ cobrar
        order.markPaid(receipt)                                                     // ④ pagado

        try {
            orders.save(order)                                                      // ⑤ guardar
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            runCatching { payments.refund(receipt) }                                //    compensar
            throw CoffeeError.CouldNotSaveOrder
        }
        return order
    }

    override suspend fun repeatLastOrder(): Order {
        val last = orders.all().firstOrNull() ?: throw CoffeeError.NoPreviousOrder
        return placeOrder(OrderRequest(last.items.map { it.id }))
    }

    override suspend fun myOrders(): List<Order> = orders.all()
}`,
        },
        after: '¡Listo! El núcleo completo cabe en cuatro archivos y contiene **todas** las reglas del negocio, incluidas las decisiones ante fallos. Todavía no hay pantalla, ni servidor, ni base de datos… y aun así lo podremos probar completo en la siguiente lectura.',
        deep: 'Usar el **id del pedido** como llave de idempotencia es una técnica habitual: si la red se corta después de que el proveedor cobró pero antes de recibir la respuesta, el adaptador puede reintentar con la misma llave y el proveedor devuelve el **mismo** recibo en lugar de cobrar otra vez (Stripe y otros proveedores documentan este mecanismo con un encabezado `Idempotency-Key`). `repeatLastOrder` reutiliza `placeOrder`: así hereda todas las reglas (si una bebida del pedido anterior ya está agotada, falla igual que en la pantalla).',
      },
    ],
    summary: [
      'Modelos que se protegen: `Money` no negativo; `Order` de 1 a 10 bebidas, total calculado y pago una sola vez.',
      '`CoffeeError` con errores del negocio.',
      '1 puerto de entrada + 5 de salida; sus comentarios son **parte del contrato**.',
      '`CoffeeShop` valida antes de cobrar, cobra con **idempotencia** y **compensa** si no puede guardar.',
      'Todo es Swift/Kotlin puro: cero frameworks.',
    ],
    sources: [COCKBURN, STRIPE_IDEMPOTENCY],
    lessons: [
      {
        title: 'Modelos y puertos',
        questions: [
          { t: 'mc', q: '¿Por qué `markPaid` no es público?', opts: ['Para que solo el núcleo pueda marcar un pedido como pagado', 'Por estilo', 'Porque es lento', 'Porque Swift no permite métodos públicos'], a: 0, ex: 'Los adaptadores usan restored(...), que valida.' },
          { t: 'mc', q: '¿Qué pasa si creas un Order con 11 bebidas?', opts: ['Lanza CoffeeError.tooManyItems', 'Se guarda igual', 'Se recorta a 10', 'Se cobra doble'], a: 0, ex: 'Invariante del modelo.' },
          { t: 'mc', q: '¿Qué dice el contrato de `ForStoringOrders.all()`?', opts: ['Devuelve del más reciente al más antiguo', 'Devuelve en orden aleatorio', 'Devuelve solo uno', 'No dice nada'], a: 0, ex: 'Todo adaptador debe cumplirlo.' },
          { t: 'tf', q: 'Los comentarios de los puertos son parte del contrato que deben cumplir los adaptadores.', a: true, ex: 'Se verifican con pruebas de contrato.' },
          { t: 'mc', q: '¿Qué importa el módulo del núcleo?', opts: ['Solo Foundation / kotlin stdlib', 'SwiftUI y URLSession', 'Room y Retrofit', 'Compose'], a: 0, ex: 'Cero frameworks.' },
        ],
      },
      {
        title: 'CoffeeShop',
        questions: [
          { t: 'order', q: 'Ordena lo que hace `placeOrder`.', lines: ['Validar bebidas contra el menú', 'Crear el Order', 'Cobrar con llave de idempotencia', 'Marcar como pagado', 'Guardar (o reembolsar si falla)'], ex: 'Validar antes de cobrar.' },
          { t: 'mc', q: 'Una bebida del pedido está agotada. ¿Se cobra?', opts: ['No: el error ocurre antes de cobrar', 'Sí, y luego se reembolsa', 'Sí, a mitad de precio', 'Depende de la pantalla'], a: 0, ex: 'Validación en el paso ①.' },
          { t: 'mc', q: '¿Qué llave de idempotencia se usa al cobrar?', opts: ['El id del pedido', 'La hora actual', 'Un número aleatorio en cada intento', 'Ninguna'], a: 0, ex: 'Un reintento usa la misma llave.' },
          { t: 'mc', q: 'Falla `orders.save` después de cobrar. ¿Qué hace el núcleo?', opts: ['Reembolsa y lanza couldNotSaveOrder', 'Nada', 'Cobra otra vez', 'Cierra la app'], a: 0, ex: 'Compensación del negocio.' },
          { t: 'mc', q: '¿Por qué `repeatLastOrder` reutiliza `placeOrder`?', opts: ['Para heredar todas las reglas (agotados, límites, cobro)', 'Para que sea más corto solamente', 'Porque es obligatorio', 'Para saltarse el pago'], a: 0, ex: 'Un solo camino con las mismas reglas.' },
        ],
      },
    ],
  },

  /* ===================== 5.3 PRUEBAS PRIMERO ===================== */
  {
    id: 'hx-proj-tests',
    module: M5,
    title: 'Proyecto 3 · Pruebas primero',
    subtitle: 'Las pruebas como primer actor primario y los falsos como primeros adaptadores',
    icon: '🧪',
    color: '#16A34A',
    intro: 'Antes de escribir una sola pantalla o llamada HTTP, **manejamos el núcleo con pruebas**. Los adaptadores falsos son los primeros adaptadores secundarios del proyecto. Al final de esta lectura tendremos la certeza de que **todas** las reglas funcionan.',
    glossary: [
      { term: 'Fake', def: 'Adaptador falso funcional (almacenamiento en memoria).' },
      { term: 'Spy', def: 'Adaptador falso que registra cómo fue llamado.' },
      { term: 'Stub', def: 'Adaptador falso con respuestas fijas.' },
      { term: 'Prueba de contrato', def: 'Las mismas pruebas para todas las implementaciones de un puerto.' },
      { term: 'Swift Testing / runTest', def: 'Herramientas para pruebas en Swift y para pruebas con corrutinas en Kotlin.' },
      { term: 'Determinista', def: 'Que siempre da el mismo resultado (por eso fijamos reloj e ids).' },
    ],
    reading: [
      {
        h: 'Paso 5 · Los adaptadores falsos',
        p: 'Cinco falsos, uno por puerto de salida. Son simples, pero **respetan el contrato** (el almacenamiento en memoria reemplaza por id y devuelve del más reciente al más antiguo).',
        code: {
          swift: String.raw`// Tests/CoffeeCoreTests/Fakes.swift
import Foundation
@testable import CoffeeCore

struct InMemoryMenu: ForGettingTheMenu {
    var list: [Drink]
    var fails = false
    func drinks() async throws -> [Drink] {
        if fails { throw CoffeeError.menuUnavailable }
        return list
    }
}

final class SpyPayments: ForPaying, @unchecked Sendable {
    var outcome: Result<Void, CoffeeError> = .success(())
    private(set) var charges: [(amount: Money, key: String)] = []
    private(set) var refunds: [PaymentReceipt] = []

    func charge(_ amount: Money, idempotencyKey: String) async throws -> PaymentReceipt {
        charges.append((amount, idempotencyKey))
        try outcome.get()
        return PaymentReceipt(id: "rcpt-" + idempotencyKey)
    }
    func refund(_ receipt: PaymentReceipt) async throws { refunds.append(receipt) }
}

final class InMemoryOrders: ForStoringOrders, @unchecked Sendable {
    var failsOnSave = false
    private var byID: [String: Order] = [:]
    func save(_ order: Order) async throws {
        if failsOnSave { throw CocoaError(.fileWriteUnknown) }      // un error técnico cualquiera
        byID[order.id] = order                                      // reemplaza por id
    }
    func all() async throws -> [Order] { byID.values.sorted { $0.createdAt > $1.createdAt } }
}

final class SequentialIDs: ForGeneratingIDs, @unchecked Sendable {
    private var n = 0
    func next() -> String { n += 1; return "order-" + String(n) }
}

final class FixedClock: ForTellingTime, @unchecked Sendable {
    var date = Date(timeIntervalSince1970: 1_800_000_000)
    func now() -> Date { date }
}

extension Drink {
    static let latte = Drink(id: "latte", name: "Latte", price: try! Money(cents: 5500), isAvailable: true)
    static let mocha = Drink(id: "mocha", name: "Mocha", price: try! Money(cents: 6500), isAvailable: true)
    static let chai  = Drink(id: "chai",  name: "Chai",  price: try! Money(cents: 6000), isAvailable: false)
}`,
          kotlin: String.raw`// core/src/test/kotlin/cafe/core/Fakes.kt
package cafe.core

import java.io.IOException
import java.time.Instant

class InMemoryMenu(var list: List<Drink>, var fails: Boolean = false) : ForGettingTheMenu {
    override suspend fun drinks(): List<Drink> {
        if (fails) throw CoffeeError.MenuUnavailable
        return list
    }
}

class SpyPayments(var outcome: CoffeeError? = null) : ForPaying {
    val charges = mutableListOf<Pair<Money, String>>()
    val refunds = mutableListOf<PaymentReceipt>()

    override suspend fun charge(amount: Money, idempotencyKey: String): PaymentReceipt {
        charges += amount to idempotencyKey
        outcome?.let { throw it }
        return PaymentReceipt("rcpt-" + idempotencyKey)
    }
    override suspend fun refund(receipt: PaymentReceipt) { refunds += receipt }
}

class InMemoryOrders(var failsOnSave: Boolean = false) : ForStoringOrders {
    private val byId = linkedMapOf<String, Order>()
    override suspend fun save(order: Order) {
        if (failsOnSave) throw IOException("disco lleno")           // un error técnico cualquiera
        byId[order.id] = order                                      // reemplaza por id
    }
    override suspend fun all() = byId.values.sortedByDescending { it.createdAt }
}

class SequentialIds : ForGeneratingIds {
    private var n = 0
    override fun next() = "order-" + (++n)
}

class FixedClock(var instant: Instant = Instant.parse("2027-01-15T09:00:00Z")) : ForTellingTime {
    override fun now() = instant
}

val latte = Drink("latte", "Latte", Money(5500), isAvailable = true)
val mocha = Drink("mocha", "Mocha", Money(6500), isAvailable = true)
val chai = Drink("chai", "Chai", Money(6000), isAvailable = false)`,
        },
      },
      {
        h: 'Paso 6 · Pruebas del camino feliz',
        p: 'La prueba crea `CoffeeShop` con los falsos y lo maneja **solo por su puerto de entrada**, como lo haría la pantalla.',
        code: {
          swift: String.raw`// Tests/CoffeeCoreTests/CoffeeShopTests.swift
import Testing
@testable import CoffeeCore

@Suite struct CoffeeShopTests {
    let menu = InMemoryMenu(list: [.latte, .mocha, .chai])
    let payments = SpyPayments()
    let orders = InMemoryOrders()
    let clock = FixedClock()

    var shop: ForOrderingCoffee {
        CoffeeShop(menu: menu, payments: payments, orders: orders, ids: SequentialIDs(), clock: clock)
    }

    @Test func unPedidoSeCobraPorElTotalYSeGuardaPagado() async throws {
        let order = try await shop.placeOrder(OrderRequest(drinkIDs: ["latte", "mocha"]))

        #expect(order.total == (try Money(cents: 12_000)))
        #expect(order.status == .paid)
        #expect(payments.charges.map(\.amount) == [try Money(cents: 12_000)])
        #expect(try await orders.all().map(\.id) == ["order-1"])
    }

    @Test func seUsaElIdDelPedidoComoLlaveDeIdempotencia() async throws {
        let order = try await shop.placeOrder(OrderRequest(drinkIDs: ["latte"]))
        #expect(payments.charges.map(\.key) == [order.id])
    }

    @Test func repetirElUltimoPedidoCobraLasMismasBebidas() async throws {
        let shop = self.shop                                      // mismo SequentialIDs para ambas llamadas
        _ = try await shop.placeOrder(OrderRequest(drinkIDs: ["mocha", "latte"]))
        clock.date += 3600
        let repeated = try await shop.repeatLastOrder()

        #expect(repeated.items.map(\.id) == ["mocha", "latte"])
        #expect(try await orders.all().first?.id == repeated.id)  // el más reciente primero
    }
}`,
          kotlin: String.raw`// core/src/test/kotlin/cafe/core/CoffeeShopTest.kt
package cafe.core

import kotlinx.coroutines.test.runTest
import kotlin.test.*

class CoffeeShopTest {
    private val menu = InMemoryMenu(listOf(latte, mocha, chai))
    private val payments = SpyPayments()
    private val orders = InMemoryOrders()
    private val clock = FixedClock()
    private val shop: ForOrderingCoffee = CoffeeShop(menu, payments, orders, SequentialIds(), clock)

    @Test fun unPedidoSeCobraPorElTotalYSeGuardaPagado() = runTest {
        val order = shop.placeOrder(OrderRequest(listOf("latte", "mocha")))

        assertEquals(Money(12_000), order.total)
        assertEquals(Order.Status.PAID, order.status)
        assertEquals(listOf(Money(12_000)), payments.charges.map { it.first })
        assertEquals(listOf("order-1"), orders.all().map { it.id })
    }

    @Test fun seUsaElIdDelPedidoComoLlaveDeIdempotencia() = runTest {
        val order = shop.placeOrder(OrderRequest(listOf("latte")))
        assertEquals(listOf(order.id), payments.charges.map { it.second })
    }

    @Test fun repetirElUltimoPedidoCobraLasMismasBebidas() = runTest {
        shop.placeOrder(OrderRequest(listOf("mocha", "latte")))
        clock.instant = clock.instant.plusSeconds(3600)
        val repeated = shop.repeatLastOrder()

        assertEquals(listOf("mocha", "latte"), repeated.items.map { it.id })
        assertEquals(repeated.id, orders.all().first().id)        // el más reciente primero
    }
}`,
        },
      },
      {
        h: 'Paso 7 · Pruebas de las reglas y de los fallos',
        p: 'Aquí está el verdadero valor: probar en milisegundos lo que en la vida real es difícil de reproducir (un pago rechazado, un disco lleno justo después de cobrar).',
        code: {
          swift: String.raw`extension CoffeeShopTests {
    @Test func unaBebidaAgotadaNoSeCobra() async {
        await #expect(throws: CoffeeError.drinkUnavailable(name: "Chai")) {
            try await shop.placeOrder(OrderRequest(drinkIDs: ["latte", "chai"]))
        }
        #expect(payments.charges.isEmpty)
    }

    @Test func pagoRechazadoNoGuardaNada() async throws {
        payments.outcome = .failure(.paymentDeclined)
        await #expect(throws: CoffeeError.paymentDeclined) {
            try await shop.placeOrder(OrderRequest(drinkIDs: ["latte"]))
        }
        #expect(try await orders.all().isEmpty)
    }

    @Test func siNoSePuedeGuardarSeReembolsa() async {
        orders.failsOnSave = true
        await #expect(throws: CoffeeError.couldNotSaveOrder) {
            try await shop.placeOrder(OrderRequest(drinkIDs: ["latte"]))
        }
        #expect(payments.refunds.map(\.id) == ["rcpt-order-1"])
    }

    @Test(arguments: [0, 11])
    func limitesDeBebidas(_ count: Int) async {
        await #expect(throws: CoffeeError.self) {
            try await shop.placeOrder(OrderRequest(drinkIDs: Array(repeating: "latte", count: count)))
        }
        #expect(payments.charges.isEmpty)
    }

    @Test func sinPedidosPreviosNoSePuedeRepetir() async {
        await #expect(throws: CoffeeError.noPreviousOrder) { try await shop.repeatLastOrder() }
    }
}`,
          kotlin: String.raw`// (mismos imports que CoffeeShopTest)
class CoffeeShopRulesTest {
    private val payments = SpyPayments()
    private val orders = InMemoryOrders()
    private val shop: ForOrderingCoffee =
        CoffeeShop(InMemoryMenu(listOf(latte, mocha, chai)), payments, orders, SequentialIds(), FixedClock())

    @Test fun unaBebidaAgotadaNoSeCobra() = runTest {
        val e = assertFailsWith<CoffeeError.DrinkUnavailable> { shop.placeOrder(OrderRequest(listOf("latte", "chai"))) }
        assertEquals("Chai", e.name)
        assertTrue(payments.charges.isEmpty())
    }

    @Test fun pagoRechazadoNoGuardaNada() = runTest {
        payments.outcome = CoffeeError.PaymentDeclined
        assertFailsWith<CoffeeError.PaymentDeclined> { shop.placeOrder(OrderRequest(listOf("latte"))) }
        assertTrue(orders.all().isEmpty())
    }

    @Test fun siNoSePuedeGuardarSeReembolsa() = runTest {
        orders.failsOnSave = true
        assertFailsWith<CoffeeError.CouldNotSaveOrder> { shop.placeOrder(OrderRequest(listOf("latte"))) }
        assertEquals(listOf("rcpt-order-1"), payments.refunds.map { it.id })
    }

    @Test fun limitesDeBebidas() = runTest {
        assertFailsWith<CoffeeError.EmptyOrder> { shop.placeOrder(OrderRequest(emptyList())) }
        assertFailsWith<CoffeeError.TooManyItems> { shop.placeOrder(OrderRequest(List(11) { "latte" })) }
        assertTrue(payments.charges.isEmpty())
    }

    @Test fun sinPedidosPreviosNoSePuedeRepetir() = runTest {
        assertFailsWith<CoffeeError.NoPreviousOrder> { shop.repeatLastOrder() }
    }
}`,
        },
        tip: 'Lee solo los **nombres** de las pruebas: “una bebida agotada no se cobra”, “si no se puede guardar se reembolsa”… Son la **especificación viva** del negocio, entendible por cualquier persona del equipo.',
      },
      {
        h: 'Paso 8 · La prueba de contrato del almacenamiento',
        p: 'Escribimos ahora (antes del adaptador real) las reglas que **cualquier** `ForStoringOrders` debe cumplir. Hoy la pasa `InMemoryOrders`; en la siguiente lectura la tendrá que pasar el adaptador de SwiftData / Room.',
        code: {
          swift: String.raw`// Tests/CoffeeCoreTests/StoringOrdersContract.swift
import Foundation
import Testing
@testable import CoffeeCore

/// Reutilizable desde los tests de los adaptadores reales.
func verifyStoringOrdersContract(_ store: ForStoringOrders) async throws {
    let t0 = Date(timeIntervalSince1970: 0)
    let a = try Order.restored(id: "a", items: [.latte], createdAt: t0, receipt: .init(id: "r1"))
    let b = try Order.restored(id: "b", items: [.mocha], createdAt: t0 + 60, receipt: .init(id: "r2"))

    try await store.save(a)
    try await store.save(b)
    #expect(try await store.all().map(\.id) == ["b", "a"])          // más reciente primero

    try await store.save(a)
    #expect(try await store.all().count == 2)                       // mismo id: reemplaza

    let loaded = try #require(try await store.all().last)
    #expect(loaded == a)                                            // ida y vuelta sin perder datos
}

@Test func inMemoryCumpleElContrato() async throws {
    try await verifyStoringOrdersContract(InMemoryOrders())
}`,
          kotlin: String.raw`// core/src/testFixtures/kotlin/cafe/core/StoringOrdersContract.kt
// (testFixtures permite reutilizar esta clase desde los tests de :adapters:room)
package cafe.core

import kotlinx.coroutines.test.runTest
import java.time.Instant
import kotlin.test.Test
import kotlin.test.assertEquals

abstract class StoringOrdersContract {
    abstract fun createStore(): ForStoringOrders

    @Test fun cumpleElContrato() = runTest {
        val store = createStore()
        val t0 = Instant.EPOCH
        val a = Order.restored("a", listOf(latte), t0, PaymentReceipt("r1"))
        val b = Order.restored("b", listOf(mocha), t0.plusSeconds(60), PaymentReceipt("r2"))

        store.save(a); store.save(b)
        assertEquals(listOf("b", "a"), store.all().map { it.id })    // más reciente primero

        store.save(a)
        assertEquals(2, store.all().size)                            // mismo id: reemplaza

        val loaded = store.all().last()
        assertEquals(a.id, loaded.id)                                // ida y vuelta sin perder datos
        assertEquals(a.items, loaded.items)
        assertEquals(a.receipt, loaded.receipt)
    }
}

class InMemoryOrdersContractTest : StoringOrdersContract() {
    override fun createStore() = InMemoryOrders()
}`,
        },
        deep: 'En Swift, la comparación `loaded == a` funciona porque `Order` es `Hashable` (igualdad por todos sus campos). En Kotlin, `Order` es una clase normal con identidad, por eso comparamos campo por campo (o podrías implementar `equals`). El *source set* `testFixtures` de Gradle (`java-test-fixtures`) permite compartir clases de prueba entre módulos; en Swift puedes poner la función de contrato en un target de utilidades de prueba que dependan los tests de los adaptadores.',
      },
    ],
    summary: [
      'Cinco **falsos** (menú, pagos spy, pedidos en memoria, ids, reloj) que respetan el contrato.',
      'Pruebas por el **puerto de entrada**: camino feliz, idempotencia y repetir pedido.',
      'Pruebas de **reglas y fallos**: agotados, rechazos, compensación, límites, sin pedidos previos.',
      'Una **prueba de contrato** del almacenamiento, lista para el adaptador real.',
      'El núcleo está **completo y verificado** sin UI, red ni base de datos.',
    ],
    sources: [COCKBURN, link('Apple · Swift Testing', 'https://developer.apple.com/documentation/testing'), android('kotlin/coroutines/test', 'Testing Kotlin coroutines on Android')],
    lessons: [
      {
        title: 'Falsos y camino feliz',
        questions: [
          { t: 'mc', q: '¿Qué tipo de falso es `SpyPayments`?', opts: ['Un spy: registra cobros y reembolsos', 'Un dummy', 'El adaptador real', 'Un puerto'], a: 0, ex: 'Además permite configurar el resultado.' },
          { t: 'mc', q: '¿Por qué fijar el reloj y los ids en pruebas?', opts: ['Para que las pruebas sean deterministas', 'Para que sean más lentas', 'Porque es obligatorio en Swift', 'Para ahorrar memoria'], a: 0, ex: 'Siempre el mismo resultado.' },
          { t: 'mc', q: '¿Por dónde maneja la prueba al núcleo?', opts: ['Por el puerto de entrada ForOrderingCoffee', 'Por la base de datos', 'Por la pantalla', 'Por el adaptador HTTP'], a: 0, ex: 'Como lo haría la pantalla.' },
          { t: 'tf', q: '`InMemoryOrders` reemplaza un pedido si se guarda dos veces con el mismo id.', a: true, ex: 'Así cumple el contrato.' },
          { t: 'mc', q: 'La prueba de idempotencia verifica que la llave usada al cobrar es…', opts: ['El id del pedido', 'La hora', 'El nombre de la bebida', 'Un número aleatorio'], a: 0, ex: 'Coincide con order.id.' },
        ],
      },
      {
        title: 'Fallos y contrato',
        questions: [
          { t: 'mc', q: '¿Cómo se prueba “si no se puede guardar se reembolsa”?', opts: ['Configurando InMemoryOrders para fallar y revisando los refunds del spy', 'Llenando el disco del teléfono', 'Desconectando internet', 'No se puede probar'], a: 0, ex: 'En milisegundos.' },
          { t: 'mc', q: 'Con una bebida agotada en el pedido, ¿qué verifica la prueba además del error?', opts: ['Que no hubo cobros', 'Que se guardó', 'Que se reembolsó', 'Nada'], a: 0, ex: 'La validación ocurre antes de cobrar.' },
          { t: 'mc', q: '¿Para qué escribimos la prueba de contrato antes del adaptador real?', opts: ['Para que el adaptador real tenga que cumplir las mismas reglas que el falso', 'Por diversión', 'Para no escribir el adaptador', 'Porque el falso no funciona'], a: 0, ex: 'Real y falso intercambiables.' },
          { t: 'tf', q: 'Los nombres de las pruebas pueden servir como especificación del negocio.', a: true, ex: 'Legibles por cualquier persona del equipo.' },
          { t: 'mc', q: 'En Gradle, ¿qué permite compartir la clase de contrato entre módulos?', opts: ['testFixtures', 'Room', 'Compose', 'Hilt'], a: 0, ex: 'Plugin java-test-fixtures.' },
        ],
      },
    ],
  },

  /* ===================== 5.4 ADAPTADORES SECUNDARIOS ===================== */
  {
    id: 'hx-proj-driven',
    module: M5,
    title: 'Proyecto 4 · Adaptadores secundarios reales',
    subtitle: 'Menú y pagos por HTTP, pedidos en SwiftData / Room',
    icon: '🔵',
    color: '#2563EB',
    intro: 'Con el núcleo probado, conectamos el **mundo real** del lado driven: el servidor del menú, el proveedor de pagos y el almacenamiento del teléfono. Cada adaptador **traduce** formatos y errores, y el de almacenamiento debe pasar la **prueba de contrato** que ya escribimos.',
    glossary: [
      { term: 'DTO', def: 'Tipo con el formato del servidor o de la base de datos.' },
      { term: 'Mapper', def: 'Traductor entre DTO y modelo del núcleo.' },
      { term: 'Encabezado HTTP (header)', def: 'Información extra de una petición, como `Idempotency-Key`.' },
      { term: '@Model / @ModelActor (SwiftData)', def: 'Macros para definir modelos guardados y un actor que accede a la base de datos de forma segura.' },
      { term: '@Entity / @Dao (Room)', def: 'Anotaciones de Room para tablas y consultas.' },
      { term: 'Upsert', def: 'Insertar o, si ya existe, reemplazar.' },
    ],
    reading: [
      {
        h: 'Paso 9 · HTTPMenu: traducir el menú',
        p: 'El servidor responde con sus propios nombres (`display_name`, `price_cents`, `sold_out`). El adaptador decodifica el **DTO**, lo traduce al `Drink` del núcleo y convierte cualquier fallo técnico en `CoffeeError.menuUnavailable`.',
        code: {
          swift: String.raw`// Sources/CoffeeAdapters/HTTPMenu.swift
import Foundation
import CoffeeCore

struct DrinkDTO: Decodable {
    let id: String
    let displayName: String
    let priceCents: Int
    let soldOut: Bool

    func toCore() throws -> Drink {
        Drink(id: id, name: displayName, price: try Money(cents: priceCents), isAvailable: !soldOut)
    }
}

public struct HTTPMenu: ForGettingTheMenu {
    let baseURL: URL
    let session: URLSession
    public init(baseURL: URL, session: URLSession = .shared) { self.baseURL = baseURL; self.session = session }

    public func drinks() async throws -> [Drink] {
        do {
            let (data, response) = try await session.data(from: baseURL.appending(path: "menu"))
            guard (response as? HTTPURLResponse)?.statusCode == 200 else { throw CoffeeError.menuUnavailable }
            let decoder = JSONDecoder()
            decoder.keyDecodingStrategy = .convertFromSnakeCase
            return try decoder.decode([DrinkDTO].self, from: data).map { try $0.toCore() }
        } catch {
            throw CoffeeError.menuUnavailable                 // técnico → núcleo
        }
    }
}`,
          kotlin: String.raw`// adapters/http/HttpMenu.kt
package cafe.adapters.http

import cafe.core.*
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import retrofit2.http.GET
import kotlin.coroutines.cancellation.CancellationException

@Serializable
data class DrinkDto(
    val id: String,
    @SerialName("display_name") val displayName: String,
    @SerialName("price_cents") val priceCents: Long,
    @SerialName("sold_out") val soldOut: Boolean,
) {
    fun toCore() = Drink(id, displayName, Money(priceCents), isAvailable = !soldOut)
}

interface MenuApi {
    @GET("menu") suspend fun menu(): List<DrinkDto>
}

class HttpMenu(private val api: MenuApi) : ForGettingTheMenu {
    override suspend fun drinks(): List<Drink> =
        try {
            api.menu().map { it.toCore() }
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            throw CoffeeError.MenuUnavailable                // técnico → núcleo
        }
}`,
        },
      },
      {
        h: 'Paso 10 · HTTPPayments: idempotencia y errores',
        p: 'El adaptador de pagos envía la **llave de idempotencia** en el encabezado `Idempotency-Key` y traduce las respuestas: **402** → `paymentDeclined`; cualquier otro fallo → `paymentUnavailable`. Como el proveedor respeta la llave, el adaptador puede **reintentar** una vez con seguridad si la red falla.',
        code: {
          swift: String.raw`// Sources/CoffeeAdapters/HTTPPayments.swift
import Foundation
import CoffeeCore

struct ChargeBody: Encodable { let amountCents: Int; let currency: String }
struct ReceiptDTO: Decodable { let id: String }

public struct HTTPPayments: ForPaying {
    let baseURL: URL
    let session: URLSession
    public init(baseURL: URL, session: URLSession = .shared) { self.baseURL = baseURL; self.session = session }

    public func charge(_ amount: Money, idempotencyKey: String) async throws -> PaymentReceipt {
        var request = URLRequest(url: baseURL.appending(path: "charges"))
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.setValue(idempotencyKey, forHTTPHeaderField: "Idempotency-Key")
        let encoder = JSONEncoder(); encoder.keyEncodingStrategy = .convertToSnakeCase
        request.httpBody = try encoder.encode(ChargeBody(amountCents: amount.cents, currency: amount.currency))

        for attempt in 1...2 {                                        // reintento seguro gracias a la llave
            do {
                let (data, response) = try await session.data(for: request)
                switch (response as? HTTPURLResponse)?.statusCode {
                case 200, 201: return PaymentReceipt(id: try JSONDecoder().decode(ReceiptDTO.self, from: data).id)
                case 402:      throw CoffeeError.paymentDeclined
                default:       throw CoffeeError.paymentUnavailable
                }
            } catch let error as URLError where attempt == 1 && error.code == .networkConnectionLost {
                continue
            } catch let error as CoffeeError {
                throw error
            } catch {
                throw CoffeeError.paymentUnavailable
            }
        }
        throw CoffeeError.paymentUnavailable
    }

    public func refund(_ receipt: PaymentReceipt) async throws {
        var request = URLRequest(url: baseURL.appending(path: "charges/" + receipt.id + "/refund"))
        request.httpMethod = "POST"
        _ = try await session.data(for: request)
    }
}`,
          kotlin: String.raw`// adapters/http/HttpPayments.kt
package cafe.adapters.http

import cafe.core.*
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import retrofit2.HttpException
import retrofit2.http.*
import java.io.IOException

@Serializable data class ChargeBody(@SerialName("amount_cents") val amountCents: Long, val currency: String)
@Serializable data class ReceiptDto(val id: String)

interface PaymentsApi {
    @POST("charges")
    suspend fun charge(@Header("Idempotency-Key") key: String, @Body body: ChargeBody): ReceiptDto

    @POST("charges/{id}/refund")
    suspend fun refund(@Path("id") receiptId: String)
}

class HttpPayments(private val api: PaymentsApi) : ForPaying {

    override suspend fun charge(amount: Money, idempotencyKey: String): PaymentReceipt {
        repeat(2) { attempt ->                                       // reintento seguro gracias a la llave
            try {
                return PaymentReceipt(api.charge(idempotencyKey, ChargeBody(amount.cents, amount.currency)).id)
            } catch (e: HttpException) {
                throw if (e.code() == 402) CoffeeError.PaymentDeclined else CoffeeError.PaymentUnavailable
            } catch (e: IOException) {
                if (attempt == 1) throw CoffeeError.PaymentUnavailable
            }
        }
        throw CoffeeError.PaymentUnavailable
    }

    override suspend fun refund(receipt: PaymentReceipt) = api.refund(receipt.id)
}`,
        },
        warn: 'Nunca reintentes un cobro **sin** llave de idempotencia: si el primer intento sí llegó al proveedor, cobrarías dos veces. La regla “usar el id del pedido como llave” es del núcleo; el **mecanismo** (encabezado y reintento) es del adaptador.',
      },
      {
        h: 'Paso 11 · Guardar pedidos: SwiftData y Room',
        p: 'El adaptador de almacenamiento tiene su **propio modelo** de persistencia (`@Model` / `@Entity`) y lo traduce al `Order` del núcleo con `Order.restored(...)`. El núcleo nunca ve `@Model` ni `@Entity`.',
        code: {
          swift: String.raw`// Sources/CoffeeAdapters/SwiftDataOrders.swift
import Foundation
import SwiftData
import CoffeeCore

@Model final class OrderRecord {
    @Attribute(.unique) var id: String
    var createdAt: Date
    var receiptID: String
    var itemsJSON: Data                                   // las bebidas como JSON

    init(id: String, createdAt: Date, receiptID: String, itemsJSON: Data) {
        self.id = id; self.createdAt = createdAt; self.receiptID = receiptID; self.itemsJSON = itemsJSON
    }
}

struct StoredDrink: Codable {
    let id: String, name: String, priceCents: Int, currency: String
}

@ModelActor
public actor SwiftDataOrders: ForStoringOrders {

    public func save(_ order: Order) async throws {
        let items = order.items.map { StoredDrink(id: $0.id, name: $0.name, priceCents: $0.price.cents, currency: $0.price.currency) }
        let id = order.id
        try modelContext.delete(model: OrderRecord.self, where: #Predicate { $0.id == id })   // upsert
        modelContext.insert(OrderRecord(id: order.id, createdAt: order.createdAt,
                                        receiptID: order.receipt?.id ?? "",
                                        itemsJSON: try JSONEncoder().encode(items)))
        try modelContext.save()
    }

    public func all() async throws -> [Order] {
        let records = try modelContext.fetch(FetchDescriptor<OrderRecord>(
            sortBy: [SortDescriptor(\.createdAt, order: .reverse)]))      // más reciente primero
        return try records.map { r in
            let items = try JSONDecoder().decode([StoredDrink].self, from: r.itemsJSON).map {
                Drink(id: $0.id, name: $0.name, price: try Money(cents: $0.priceCents, currency: $0.currency), isAvailable: true)
            }
            return try Order.restored(id: r.id, items: items, createdAt: r.createdAt, receipt: PaymentReceipt(id: r.receiptID))
        }
    }
}`,
          kotlin: String.raw`// adapters/room/RoomOrders.kt
package cafe.adapters.room

import androidx.room.*
import cafe.core.*
import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json
import java.time.Instant

@Entity(tableName = "orders")
data class OrderEntity(
    @PrimaryKey val id: String,
    val createdAtEpochMs: Long,
    val receiptId: String,
    val itemsJson: String,                                // las bebidas como JSON
)

@Serializable
data class StoredDrink(val id: String, val name: String, val priceCents: Long, val currency: String)

@Dao
interface OrderDao {
    @Upsert suspend fun upsert(order: OrderEntity)
    @Query("SELECT * FROM orders ORDER BY createdAtEpochMs DESC") suspend fun all(): List<OrderEntity>
}

class RoomOrders(private val dao: OrderDao, private val json: Json = Json) : ForStoringOrders {

    override suspend fun save(order: Order) = dao.upsert(
        OrderEntity(
            id = order.id,
            createdAtEpochMs = order.createdAt.toEpochMilli(),
            receiptId = order.receipt?.id.orEmpty(),
            itemsJson = json.encodeToString(order.items.map { StoredDrink(it.id, it.name, it.price.cents, it.price.currency) }),
        )
    )

    override suspend fun all(): List<Order> = dao.all().map { e ->       // más reciente primero (SQL)
        val items = json.decodeFromString<List<StoredDrink>>(e.itemsJson)
            .map { Drink(it.id, it.name, Money(it.priceCents, it.currency), isAvailable = true) }
        Order.restored(e.id, items, Instant.ofEpochMilli(e.createdAtEpochMs), PaymentReceipt(e.receiptId))
    }
}`,
        },
        tip: 'Guardamos las bebidas tal como se pidieron (nombre y precio de ese momento). Es una decisión de negocio importante: si mañana sube el precio del latte, el historial debe mostrar lo que **realmente se cobró**.',
      },
      {
        h: 'Paso 12 · El adaptador real pasa el contrato',
        p: 'Reutilizamos la prueba de contrato del Paso 8 con el adaptador real, usando una base de datos **en memoria** para que sea rápida. Si pasa, sabemos que es **intercambiable** con `InMemoryOrders` y que las pruebas del núcleo dicen la verdad.',
        code: {
          swift: String.raw`// Tests/CoffeeAdaptersTests/SwiftDataOrdersTests.swift
import Testing
import SwiftData
@testable import CoffeeAdapters

@Test func swiftDataCumpleElContrato() async throws {
    let container = try ModelContainer(for: OrderRecord.self,
                                       configurations: ModelConfiguration(isStoredInMemoryOnly: true))
    try await verifyStoringOrdersContract(SwiftDataOrders(modelContainer: container))
}`,
          kotlin: String.raw`// adapters/room/src/test/kotlin/RoomOrdersContractTest.kt  (Robolectric)
@RunWith(RobolectricTestRunner::class)
class RoomOrdersContractTest : StoringOrdersContract() {
    private val db = Room.inMemoryDatabaseBuilder(
        ApplicationProvider.getApplicationContext(), CafeDatabase::class.java,
    ).allowMainThreadQueries().build()

    override fun createStore() = RoomOrders(db.orderDao())

    @After fun close() = db.close()
}`,
        },
        deep: 'Para los adaptadores HTTP se usan **pruebas de integración** con un servidor simulado: en iOS, un `URLProtocol` propio registrado en una `URLSessionConfiguration`; en Android, **MockWebServer** de OkHttp. Se verifica que el JSON se traduce bien, que se envía el encabezado `Idempotency-Key` y que 402 → `paymentDeclined`. `@ModelActor` genera el inicializador `init(modelContainer:)` y garantiza que el `modelContext` se usa desde un solo actor (concurrencia segura con Swift 6).',
      },
    ],
    summary: [
      '`HTTPMenu`: DTO → `Drink`; cualquier fallo → `menuUnavailable`.',
      '`HTTPPayments`: envía `Idempotency-Key`, reintenta con seguridad, 402 → `paymentDeclined`.',
      '`SwiftDataOrders` / `RoomOrders`: modelos de persistencia propios, `Order.restored(...)`, upsert y orden por fecha.',
      'El adaptador real **pasa la prueba de contrato** con una base de datos en memoria.',
      'El núcleo no cambió ni una línea.',
    ],
    sources: [apple('swiftdata', 'SwiftData'), apple('foundation/urlsession', 'URLSession'), android('training/data-storage/room', 'Room'), link('Retrofit', 'https://square.github.io/retrofit/'), STRIPE_IDEMPOTENCY],
    lessons: [
      {
        title: 'Menú y pagos',
        questions: [
          { t: 'mc', q: 'El servidor llama `display_name` a la bebida. ¿Quién lo traduce a `name`?', opts: ['El adaptador HTTPMenu (DTO → Drink)', 'El núcleo', 'La vista', 'El servidor'], a: 0, ex: 'Traducción en el adaptador.' },
          { t: 'mc', q: '¿En qué encabezado viaja la llave de idempotencia?', opts: ['Idempotency-Key', 'Authorization', 'Content-Type', 'Accept'], a: 0, ex: 'El proveedor la usa para no cobrar dos veces.' },
          { t: 'mc', q: 'El proveedor responde 402. ¿Qué lanza el adaptador?', opts: ['CoffeeError.paymentDeclined', 'CoffeeError.menuUnavailable', 'El error HTTP original', 'Nada'], a: 0, ex: 'Técnico → núcleo.' },
          { t: 'tf', q: 'Reintentar un cobro sin llave de idempotencia es seguro.', a: false, ex: 'Podría cobrar dos veces.' },
          { t: 'mc', q: 'La regla “usar el id del pedido como llave” es del…', opts: ['Núcleo; el mecanismo (header, reintento) es del adaptador', 'Adaptador', 'Servidor', 'ViewModel'], a: 0, ex: 'Regla vs mecanismo.' },
        ],
      },
      {
        title: 'Almacenamiento y contrato',
        questions: [
          { t: 'mc', q: '¿El núcleo ve `@Model` o `@Entity`?', opts: ['No: son modelos del adaptador', 'Sí, siempre', 'Solo en iOS', 'Solo en pruebas'], a: 0, ex: 'Se traducen con Order.restored.' },
          { t: 'mc', q: '¿Por qué se guardan nombre y precio de cada bebida en el pedido?', opts: ['Para que el historial muestre lo que realmente se cobró', 'Para ocupar más espacio', 'Porque Room lo exige', 'Por error'], a: 0, ex: 'Decisión de negocio.' },
          { t: 'mc', q: '¿Qué hace `@Upsert` en Room?', opts: ['Inserta o reemplaza si ya existe', 'Borra todo', 'Solo lee', 'Cifra los datos'], a: 0, ex: 'Cumple “mismo id: reemplaza”.' },
          { t: 'mc', q: '¿Cómo se prueba SwiftDataOrders rápido?', opts: ['Con un ModelContainer en memoria y la prueba de contrato', 'Instalando la app', 'Con el servidor real', 'No se prueba'], a: 0, ex: 'isStoredInMemoryOnly: true.' },
          { t: 'tf', q: 'Al agregar los adaptadores reales hubo que cambiar el núcleo.', a: false, ex: 'El núcleo no cambió ni una línea.' },
        ],
      },
    ],
  },

  /* ===================== 5.5 ADAPTADORES PRIMARIOS Y CONFIGURACIÓN ===================== */
  {
    id: 'hx-proj-driving',
    module: M5,
    title: 'Proyecto 5 · Pantalla, deep link y configuración',
    subtitle: 'Dos adaptadores primarios, un puerto, y el hexágono completo',
    icon: '🟢',
    color: '#059669',
    intro: 'El último paso: los **adaptadores primarios**. Construimos la pantalla (ViewModel + View) y un **deep link** que repite el último pedido. Ambos usan el **mismo puerto de entrada**. Después configuramos la app para producción y para previews, y repasamos lo que logramos.',
    glossary: [
      { term: 'Estado de pantalla', def: 'Todo lo que la pantalla necesita para dibujarse: bebidas, selección, si está cargando, mensajes.' },
      { term: 'ViewModel', def: 'Parte del adaptador primario: traduce toques en llamadas al puerto y resultados en estado.' },
      { term: 'onOpenURL / intent data', def: 'Formas de recibir un deep link en SwiftUI y en una Activity de Android.' },
      { term: 'Configurador', def: 'Crea los adaptadores y el núcleo según el entorno (producción, preview).' },
      { term: 'Puerto de entrada falso', def: 'Una implementación falsa de ForOrderingCoffee para probar el ViewModel sin el núcleo.' },
    ],
    reading: [
      {
        h: 'Paso 13 · El ViewModel (adaptador primario)',
        p: 'El ViewModel **no contiene reglas**: no valida límites, no calcula totales, no decide reembolsos. Solo:\n\n• Traduce bebidas a filas de UI (precio formateado, etiqueta “Agotado”).\n• Guarda qué bebidas eligió la persona.\n• Llama al puerto y traduce `CoffeeError` a **mensajes en español**.',
        code: {
          swift: String.raw`// App/OrderingViewModel.swift
import SwiftUI
import CoffeeCore

struct DrinkRow: Identifiable {
    let id: String, title: String, price: String, isAvailable: Bool
    init(_ d: Drink) {
        id = d.id; title = d.name; isAvailable = d.isAvailable
        price = (Decimal(d.price.cents) / 100).formatted(.currency(code: d.price.currency))
    }
}

@Observable @MainActor
final class OrderingViewModel {
    private let shop: ForOrderingCoffee                        // solo el puerto
    private(set) var rows: [DrinkRow] = []
    private(set) var selected: [String] = []
    private(set) var isBusy = false
    private(set) var message: String?

    init(shop: ForOrderingCoffee) { self.shop = shop }

    func load() async {
        await perform { self.rows = try await self.shop.menu().map(DrinkRow.init) }
    }

    func toggle(_ id: String) {
        if let i = selected.firstIndex(of: id) { selected.remove(at: i) } else { selected.append(id) }
    }

    func placeOrder() async {
        await perform {
            let order = try await self.shop.placeOrder(OrderRequest(drinkIDs: self.selected))
            self.selected = []
            self.message = "¡Listo! Pedido " + order.id.prefix(6) + " pagado ☕"
        }
    }

    private func perform(_ work: @escaping () async throws -> Void) async {
        isBusy = true; message = nil
        defer { isBusy = false }
        do { try await work() }
        catch let error as CoffeeError { message = Self.text(for: error) }
        catch { message = "Algo salió mal. Inténtalo de nuevo." }
    }

    static func text(for error: CoffeeError) -> String {
        switch error {
        case .emptyOrder:                 "Elige al menos una bebida."
        case .tooManyItems(let max):      "Puedes pedir hasta \(max) bebidas."
        case .drinkUnavailable(let name): "\(name) está agotado por ahora."
        case .unknownDrink:               "Una bebida ya no está en el menú. Actualiza la lista."
        case .menuUnavailable:            "No pudimos cargar el menú. Revisa tu conexión."
        case .paymentDeclined:            "Tu tarjeta fue rechazada. Prueba con otra."
        case .paymentUnavailable:         "El pago no está disponible. No se te cobró."
        case .couldNotSaveOrder:          "No pudimos registrar el pedido; te reembolsamos el cobro."
        case .noPreviousOrder:            "Aún no tienes pedidos para repetir."
        case .invalidAmount:              "Hay un problema con un precio del menú."
        }
    }
}`,
          kotlin: String.raw`// app/OrderingViewModel.kt
package cafe.app

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import cafe.core.*
import kotlinx.coroutines.flow.*
import kotlinx.coroutines.launch
import java.text.NumberFormat
import java.util.Currency
import java.util.Locale

data class DrinkRow(val id: String, val title: String, val price: String, val isAvailable: Boolean)

fun Drink.toRow() = DrinkRow(
    id, name,
    NumberFormat.getCurrencyInstance(Locale("es", "MX")).apply { currency = Currency.getInstance(price.currency) }
        .format(price.cents / 100.0),
    isAvailable,
)

data class OrderingState(
    val rows: List<DrinkRow> = emptyList(),
    val selected: List<String> = emptyList(),
    val isBusy: Boolean = false,
    val message: String? = null,
)

class OrderingViewModel(private val shop: ForOrderingCoffee) : ViewModel() {   // solo el puerto
    private val _state = MutableStateFlow(OrderingState())
    val state: StateFlow<OrderingState> = _state.asStateFlow()

    fun load() = launchWork { _state.update { it.copy(rows = shop.menu().map(Drink::toRow)) } }

    fun toggle(id: String) = _state.update {
        it.copy(selected = if (id in it.selected) it.selected - id else it.selected + id)
    }

    fun placeOrder() = launchWork {
        val order = shop.placeOrder(OrderRequest(_state.value.selected))
        _state.update { it.copy(selected = emptyList(), message = "¡Listo! Pedido " + order.id.take(6) + " pagado ☕") }
    }

    private fun launchWork(work: suspend () -> Unit) = viewModelScope.launch {
        _state.update { it.copy(isBusy = true, message = null) }
        try { work() }
        catch (e: CoffeeError) { _state.update { it.copy(message = e.toText()) } }
        finally { _state.update { it.copy(isBusy = false) } }
    }
}

fun CoffeeError.toText(): String = when (this) {
    CoffeeError.EmptyOrder -> "Elige al menos una bebida."
    is CoffeeError.TooManyItems -> "Puedes pedir hasta $max bebidas."
    is CoffeeError.DrinkUnavailable -> "$name está agotado por ahora."
    is CoffeeError.UnknownDrink -> "Una bebida ya no está en el menú. Actualiza la lista."
    CoffeeError.MenuUnavailable -> "No pudimos cargar el menú. Revisa tu conexión."
    CoffeeError.PaymentDeclined -> "Tu tarjeta fue rechazada. Prueba con otra."
    CoffeeError.PaymentUnavailable -> "El pago no está disponible. No se te cobró."
    CoffeeError.CouldNotSaveOrder -> "No pudimos registrar el pedido; te reembolsamos el cobro."
    CoffeeError.NoPreviousOrder -> "Aún no tienes pedidos para repetir."
    CoffeeError.InvalidAmount -> "Hay un problema con un precio del menú."
}`,
        },
        tip: 'Fíjate: el botón “Pedir” no comprueba si hay entre 1 y 10 bebidas. Si la persona toca con 0, el **núcleo** responde `emptyOrder` y el ViewModel muestra el mensaje. Una sola fuente de verdad para la regla.',
      },
      {
        h: 'Paso 14 · La vista',
        p: 'La vista solo dibuja el estado y avisa de los toques.',
        code: {
          swift: String.raw`// App/OrderingView.swift
struct OrderingView: View {
    @State var model: OrderingViewModel

    var body: some View {
        List(model.rows) { row in
            Button { model.toggle(row.id) } label: {
                HStack {
                    Image(systemName: model.selected.contains(row.id) ? "checkmark.circle.fill" : "circle")
                    Text(row.title)
                    Spacer()
                    Text(row.isAvailable ? row.price : "Agotado").foregroundStyle(.secondary)
                }
            }
            .disabled(!row.isAvailable)
        }
        .safeAreaInset(edge: .bottom) {
            VStack(spacing: 8) {
                if let message = model.message { Text(message).font(.footnote) }
                Button("Pedir") { Task { await model.placeOrder() } }
                    .buttonStyle(.borderedProminent)
                    .disabled(model.isBusy)
            }
            .padding()
        }
        .task { await model.load() }
    }
}`,
          kotlin: String.raw`// app/OrderingScreen.kt
@Composable
fun OrderingScreen(viewModel: OrderingViewModel) {
    val state by viewModel.state.collectAsStateWithLifecycle()
    LaunchedEffect(Unit) { viewModel.load() }

    Scaffold(bottomBar = {
        Column(Modifier.padding(16.dp)) {
            state.message?.let { Text(it, style = MaterialTheme.typography.bodySmall) }
            Button(onClick = viewModel::placeOrder, enabled = !state.isBusy, modifier = Modifier.fillMaxWidth()) {
                Text("Pedir")
            }
        }
    }) { padding ->
        LazyColumn(contentPadding = padding) {
            items(state.rows, key = { it.id }) { row ->
                ListItem(
                    headlineContent = { Text(row.title) },
                    leadingContent = { Checkbox(checked = row.id in state.selected, onCheckedChange = null) },
                    trailingContent = { Text(if (row.isAvailable) row.price else "Agotado") },
                    modifier = Modifier.clickable(enabled = row.isAvailable) { viewModel.toggle(row.id) },
                )
            }
        }
    }
}`,
        },
      },
      {
        h: 'Paso 15 · El deep link: otro adaptador, el mismo puerto',
        p: 'El enlace `cafe://reorder` llega desde una notificación o un atajo. Es **otro actor primario** con su propio adaptador… que usa **exactamente el mismo puerto** `ForOrderingCoffee`. No hay que reescribir ninguna regla: agotados, límites, cobro idempotente y reembolsos ya funcionan.',
        code: {
          swift: String.raw`// App/ReorderDeepLink.swift
struct ReorderDeepLink {
    let shop: ForOrderingCoffee

    /// Devuelve un texto para mostrar (por ejemplo, en un aviso).
    func handle(_ url: URL) async -> String? {
        guard url.scheme == "cafe", url.host() == "reorder" else { return nil }
        do {
            let order = try await shop.repeatLastOrder()
            return "Repetimos tu pedido (" + String(order.items.count) + " bebidas) ☕"
        } catch let error as CoffeeError {
            return OrderingViewModel.text(for: error)          // mismos mensajes que la pantalla
        } catch {
            return "No pudimos repetir tu pedido."
        }
    }
}

// En la escena de la app:
// .onOpenURL { url in Task { banner = await deepLink.handle(url) } }`,
          kotlin: String.raw`// app/ReorderDeepLink.kt
class ReorderDeepLink(private val shop: ForOrderingCoffee) {

    /** Devuelve un texto para mostrar (por ejemplo, en un aviso). */
    suspend fun handle(uri: Uri): String? {
        if (uri.scheme != "cafe" || uri.host != "reorder") return null
        return try {
            val order = shop.repeatLastOrder()
            "Repetimos tu pedido (" + order.items.size + " bebidas) ☕"
        } catch (e: CoffeeError) {
            e.toText()                                          // mismos mensajes que la pantalla
        }
    }
}

// AndroidManifest: <intent-filter> con <data android:scheme="cafe" android:host="reorder"/>
// En MainActivity: intent?.data?.let { uri -> lifecycleScope.launch { banner = deepLink.handle(uri) } }`,
        },
      },
      {
        h: 'Paso 16 · La configuración por entorno',
        p: 'El configurador decide qué adaptador va en cada puerto. En producción, los reales; en el Preview, los falsos (¡que ya teníamos de las pruebas!).',
        code: {
          swift: String.raw`// Sources/CoffeeAdapters/System.swift — adaptadores pequeños de producción y de demo
public struct UUIDGenerator: ForGeneratingIDs { public init() {}; public func next() -> String { UUID().uuidString } }
public struct SystemClock: ForTellingTime { public init() {}; public func now() -> Date { Date() } }
public struct AlwaysApprovesPayments: ForPaying {                      // demos y previews
    public init() {}
    public func charge(_ amount: Money, idempotencyKey: String) async throws -> PaymentReceipt { PaymentReceipt(id: "demo-" + idempotencyKey) }
    public func refund(_ receipt: PaymentReceipt) async throws {}
}

// App/AppConfiguration.swift
import SwiftData
import CoffeeCore
import CoffeeAdapters

@MainActor
struct AppConfiguration {
    let shop: ForOrderingCoffee

    static func production() throws -> AppConfiguration {
        let api = URL(string: "https://api.cafe.example")!
        let container = try ModelContainer(for: OrderRecord.self)
        return AppConfiguration(shop: CoffeeShop(
            menu: HTTPMenu(baseURL: api),
            payments: HTTPPayments(baseURL: api),
            orders: SwiftDataOrders(modelContainer: container),
            ids: UUIDGenerator(),
            clock: SystemClock()))
    }

    static func preview() -> AppConfiguration {
        AppConfiguration(shop: CoffeeShop(
            menu: InMemoryMenu(list: [.latte, .mocha, .chai]),
            payments: AlwaysApprovesPayments(),
            orders: InMemoryOrders(),
            ids: SequentialIDs(),
            clock: SystemClock()))
    }
}

// App/CafeApp.swift
@main
struct CafeApp: App {
    let config = try! AppConfiguration.production()
    @State private var banner: String?
    var body: some Scene {
        WindowGroup {
            OrderingView(model: OrderingViewModel(shop: config.shop))
                .onOpenURL { url in Task { banner = await ReorderDeepLink(shop: config.shop).handle(url) } }
                .alert(banner ?? "", isPresented: .constant(banner != nil)) { Button("OK") { banner = nil } }
        }
    }
}

#Preview { OrderingView(model: OrderingViewModel(shop: AppConfiguration.preview().shop)) }`,
          kotlin: String.raw`// adapters/demo/AlwaysApprovesPayments.kt — para demos y previews
class AlwaysApprovesPayments : ForPaying {
    override suspend fun charge(amount: Money, idempotencyKey: String) = PaymentReceipt("demo-" + idempotencyKey)
    override suspend fun refund(receipt: PaymentReceipt) {}
}

// app/AppConfiguration.kt
class AppConfiguration(val shop: ForOrderingCoffee) {
    companion object {
        fun production(context: Context): AppConfiguration {
            val json = Json { ignoreUnknownKeys = true }
            val retrofit = Retrofit.Builder()
                .baseUrl("https://api.cafe.example/")
                .addConverterFactory(json.asConverterFactory("application/json".toMediaType()))
                .build()
            val db = Room.databaseBuilder(context, CafeDatabase::class.java, "cafe.db").build()
            return AppConfiguration(CoffeeShop(
                menuSource = HttpMenu(retrofit.create(MenuApi::class.java)),
                payments = HttpPayments(retrofit.create(PaymentsApi::class.java)),
                orders = RoomOrders(db.orderDao()),
                ids = { UUID.randomUUID().toString() },
                clock = { Instant.now() },
            ))
        }

        fun preview() = AppConfiguration(CoffeeShop(
            menuSource = InMemoryMenu(listOf(latte, mocha, chai)),
            payments = AlwaysApprovesPayments(),
            orders = InMemoryOrders(),
            ids = SequentialIds(),
            clock = { Instant.now() },
        ))
    }
}

// app/MainActivity.kt
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val config = (application as CafeApp).config
        val deepLink = ReorderDeepLink(config.shop)
        setContent {
            var banner by remember { mutableStateOf<String?>(null) }
            LaunchedEffect(intent?.data) { intent?.data?.let { banner = deepLink.handle(it) } }
            OrderingScreen(viewModel(initializer = { OrderingViewModel(config.shop) }))
            banner?.let { AlertDialog(onDismissRequest = { banner = null }, confirmButton = { TextButton({ banner = null }) { Text("OK") } }, text = { Text(it) }) }
        }
    }
}

@Preview @Composable
fun OrderingPreview() = OrderingScreen(OrderingViewModel(AppConfiguration.preview().shop))`,
        },
        deep: 'Para usar los falsos en el Preview, muévelos de los tests a un target/módulo de “fixtures” (por ejemplo `CoffeeTestSupport` o el *source set* `testFixtures`) que solo dependa del núcleo; así los comparten pruebas, previews y builds de demo sin duplicarlos. En Kotlin, `ForGeneratingIds` y `ForTellingTime` son `fun interface`, por eso se pueden pasar como lambdas (`{ Instant.now() }`).',
      },
      {
        h: 'Paso 17 · Probar el ViewModel y repasar',
        p: 'El ViewModel se prueba con un **puerto de entrada falso**: no necesitamos el núcleo para verificar que un error se traduce en el mensaje correcto.',
        code: {
          swift: String.raw`final class FakeShop: ForOrderingCoffee, @unchecked Sendable {
    var placeResult: Result<Order, CoffeeError> = .failure(.paymentDeclined)
    func menu() async throws -> [Drink] { [.latte] }
    func placeOrder(_ request: OrderRequest) async throws -> Order { try placeResult.get() }
    func repeatLastOrder() async throws -> Order { try placeResult.get() }
    func myOrders() async throws -> [Order] { [] }
}

@MainActor @Test func pagoRechazadoMuestraMensaje() async {
    let vm = OrderingViewModel(shop: FakeShop())
    vm.toggle("latte")
    await vm.placeOrder()
    #expect(vm.message == "Tu tarjeta fue rechazada. Prueba con otra.")
    #expect(vm.isBusy == false)
}`,
          kotlin: String.raw`class FakeShop(var placeError: CoffeeError? = CoffeeError.PaymentDeclined) : ForOrderingCoffee {
    override suspend fun menu() = listOf(latte)
    override suspend fun placeOrder(request: OrderRequest): Order = throw placeError!!
    override suspend fun repeatLastOrder(): Order = throw placeError!!
    override suspend fun myOrders() = emptyList<Order>()
}

class OrderingViewModelTest {
    @get:Rule val main = MainDispatcherRule()

    @Test fun pagoRechazadoMuestraMensaje() = runTest {
        val vm = OrderingViewModel(FakeShop())
        vm.toggle("latte")
        vm.placeOrder()
        advanceUntilIdle()
        assertEquals("Tu tarjeta fue rechazada. Prueba con otra.", vm.state.value.message)
        assertFalse(vm.state.value.isBusy)
    }
}`,
        },
        diagram: {
          kind: 'compare',
          left: '🔄 Si mañana…',
          right: '🔧 Tocas solo…',
          rows: [
            ['Cambias de proveedor de pagos', 'Un nuevo adaptador de ForPaying + configurador'],
            ['El servidor renombra un campo del menú', 'DrinkDTO en HTTPMenu'],
            ['Pasas de SwiftData/Room a otra base', 'Un nuevo adaptador de ForStoringOrders (debe pasar el contrato)'],
            ['Agregas un widget “repetir pedido”', 'Un nuevo adaptador primario que llama a repeatLastOrder'],
            ['El límite sube a 15 bebidas', 'Order.maxItems en el núcleo'],
            ['Rediseñas la pantalla', 'OrderingView / OrderingScreen'],
          ],
          caption: 'Cada cambio toca pocas piezas, y siempre las esperadas.',
        },
        after: 'Logramos los tres objetivos de Cockburn: el núcleo se maneja igual desde la **pantalla**, un **deep link** y las **pruebas**; se desarrolló y probó **sin** servidor ni base de datos; y cada tecnología se puede **cambiar** tocando solo su adaptador.',
        tip: 'Ejercicio para practicar: agrega un **widget** o **atajo** “Repetir mi último pedido” (App Intents en iOS / App Shortcuts en Android). Es un tercer adaptador primario: solo debe llamar a `repeatLastOrder()` y mostrar el texto. Si tuviste que tocar el núcleo, algo se filtró.',
      },
    ],
    summary: [
      'El **ViewModel** traduce: filas de UI, selección y `CoffeeError` → mensajes. Cero reglas.',
      'La **vista** solo dibuja y avisa.',
      'El **deep link** es otro adaptador primario que usa el **mismo puerto** y hereda todas las reglas.',
      'El **configurador** conecta adaptadores reales en producción y falsos en el Preview.',
      'Resultado: núcleo manejable por cualquier actor, probado sin nada real y con tecnologías intercambiables.',
    ],
    sources: [COCKBURN, apple('swiftui', 'SwiftUI'), android('training/app-links', 'Handling Android App Links'), apple('xcode/defining-a-custom-url-scheme-for-your-app', 'Defining a custom URL scheme')],
    lessons: [
      {
        title: 'Pantalla y deep link',
        questions: [
          { t: 'mc', q: '¿Qué reglas del negocio contiene el ViewModel?', opts: ['Ninguna: solo traduce', 'El límite de 10 bebidas', 'El reembolso', 'El cálculo del total'], a: 0, ex: 'Las reglas están en el núcleo.' },
          { t: 'mc', q: 'La persona toca “Pedir” sin elegir nada. ¿Quién detecta el error?', opts: ['El núcleo (emptyOrder)', 'La vista', 'El adaptador HTTP', 'El servidor'], a: 0, ex: 'Una sola fuente de verdad.' },
          { t: 'mc', q: '¿Qué puerto usa el deep link `cafe://reorder`?', opts: ['El mismo ForOrderingCoffee que la pantalla', 'Uno nuevo con sus propias reglas', 'ForPaying directamente', 'ForStoringOrders directamente'], a: 0, ex: 'Hereda todas las reglas.' },
          { t: 'tf', q: 'Para agregar el deep link hubo que modificar el núcleo.', a: false, ex: 'Solo se agregó un adaptador primario.' },
          { t: 'mc', q: '¿Por qué el deep link reutiliza los mensajes del ViewModel?', opts: ['Para que la persona vea los mismos textos en ambos caminos', 'Porque es obligatorio', 'Para ahorrar memoria', 'Por accidente'], a: 0, ex: 'Consistencia en la UI.' },
        ],
      },
      {
        title: 'Configuración y repaso',
        questions: [
          { t: 'mc', q: '¿Qué adaptadores usa el Preview?', opts: ['Los falsos que ya teníamos de las pruebas', 'Los reales', 'Ninguno', 'Solo HTTP'], a: 0, ex: 'Sin red ni cobros.' },
          { t: 'mc', q: '¿Cómo se prueba el ViewModel sin el núcleo?', opts: ['Con un puerto de entrada falso (FakeShop)', 'Con el servidor real', 'Instalando la app', 'No se puede'], a: 0, ex: 'Verifica la traducción de errores.' },
          { t: 'mc', q: 'Cambias de proveedor de pagos. ¿Qué tocas?', opts: ['Un nuevo adaptador de ForPaying + el configurador', 'CoffeeShop', 'La vista', 'Order'], a: 0, ex: 'El núcleo no se entera.' },
          { t: 'mc', q: 'El límite sube a 15 bebidas. ¿Qué tocas?', opts: ['Order.maxItems en el núcleo', 'La vista', 'El adaptador HTTP', 'Room'], a: 0, ex: 'La regla vive en un solo lugar.' },
          { t: 'mc', q: 'Si al agregar un widget tienes que tocar el núcleo…', opts: ['Algo se filtró: revisa la frontera', 'Es lo normal', 'Hiciste todo bien', 'Debes borrar el núcleo'], a: 0, ex: 'Un adaptador primario solo usa el puerto.' },
        ],
      },
    ],
  },
]
