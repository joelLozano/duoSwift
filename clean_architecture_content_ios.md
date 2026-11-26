# Temario: Clean Architecture — desde cero hasta un login completo (Swift y Kotlin)

Curso para **dos tipos de persona**:

- **Sin conocimientos técnicos**: empieza en el Módulo 0 (qué es la arquitectura y el vocabulario mínimo de programación, con analogías de una casa y un restaurante).
- **Con perfil técnico (iOS / Android)**: profundiza con los apartados “🔬 Para profundizar”, el código en **Swift y Kotlin** (pestañas) y el proyecto final.

> Este temario es la base del curso **🏛️ Clean Architecture** de DuoSwift (`src/data/clean/`). Cada unidad tiene una lectura, dos lecciones, un examen y enlaces a sus fuentes.

## Cómo está construida cada lectura

| Elemento | Para quién | Qué aporta |
|---|---|---|
| 📌 Introducción | Todos | Qué vas a aprender y por qué importa |
| 📖 Palabras clave | Todos | Glosario de cada término técnico de la lectura, con ejemplo |
| 🟢 En palabras simples | No técnicos | La idea de cada sección antes del texto técnico |
| 🌎 Ejemplo de la vida real | Todos | Analogías (casa, restaurante, enchufes) y casos de apps reales |
| Código Swift / Kotlin | Técnicos | Código malo vs bueno, con pestañas por lenguaje |
| 🔬 Para profundizar | Técnicos | Matices, historia, relación con otros principios (desplegable) |
| Resumen | Todos | Lo esencial en 4–5 líneas |

---

## Módulo 0: Antes de empezar (sin tecnicismos)

- **0.1 ¿Qué es la arquitectura de software?** Una app funciona… ¿y luego qué?; organizada vs desordenada (el restaurante); la gran idea: proteger el corazón (reglas del negocio) de los detalles (pantalla, internet, base de datos); qué ganas; mapa del curso.
- **0.2 El vocabulario de programación que necesitas**: funciones, tipos y objetos, protocolos/interfaces (contratos), dependencias e inyección, capas, módulos y pruebas, `async`/`suspend`. Todo con ejemplos en Swift y Kotlin.

---

## Módulo 1: Principios de diseño

_Los fundamentos que hacen posible cualquier arquitectura limpia._

- **1.1 ¿Por qué arquitectura?**
  - El objetivo: reducir el costo de cambiar y mantener el sistema.
  - Acoplamiento y cohesión: bajo acoplamiento, alta cohesión.
  - Síntomas de una mala arquitectura en iOS ("Massive View Controller", vistas que hacen red, reglas y persistencia).
  - Lo que promete Clean Architecture: independencia de frameworks, UI, base de datos y agentes externos; testeabilidad.

- **1.2 SOLID: el panorama** — origen, los cinco en una línea, cómo se refuerzan entre sí, SOLID como base de Clean Architecture y lo que SOLID **no** es.
- **1.3 S · Responsabilidad única** — “una razón para cambiar” = un actor; ejemplo `Empleado`; ViewModel con 4 responsabilidades → validador, repositorio, formateador y coordinador; señales; duplicación accidental; CCP.
- **1.4 O · Abierto/cerrado** — el `switch`/`when` que crece con cada método de pago → patrón Strategy con `PaymentProcessor`; reglas de descuento; cuándo un `enum`/`sealed` exhaustivo es lo correcto; *expression problem*.
- **1.5 L · Sustitución de Liskov** — cuadrado/rectángulo; casos reales (implementaciones con `fatalError`/`TODO()`, pre y postcondiciones); contratos honestos; dobles de prueba y **pruebas de contrato**; señales (`if x is Tipo`).
- **1.6 I · Segregación de interfaces** — el `UserService` “gordo” → un contrato por rol; composición `A & B` (Swift) y herencia de interfaces (Kotlin); ISP en los puertos de Clean Architecture; CRP; cuándo no fragmentar.
- **1.7 D · Inversión de dependencias** — alto vs bajo nivel; las dos partes del principio; caso de uso con `URLSession`/Retrofit → contrato del dominio; qué se “invierte”; DIP vs inyección vs contenedores; composition root; SDP/SAP.

- **1.8 Componentes y dependencias**
  - Componentes en Swift: módulos, targets y paquetes de Swift Package Manager.
  - Cohesión de componentes: REP, CCP y CRP.
  - Acoplamiento de componentes: dependencias acíclicas (ADP), dependencias estables (SDP) y abstracciones estables (SAP).
  - Romper ciclos de dependencias con inversión de dependencias.

---

## Módulo 2: La arquitectura limpia

_El modelo de Robert C. Martin y sus antecedentes._

- **2.1 La regla de dependencia**
  - Los círculos: Entidades → Casos de uso → Adaptadores de interfaz → Frameworks y drivers.
  - Las dependencias del código fuente solo apuntan hacia adentro.
  - Flujo de control vs dirección de las dependencias.
  - Qué datos cruzan los límites: estructuras simples en el formato del círculo interior.

- **2.2 Entidades y casos de uso**
  - Entidades: reglas de negocio críticas e invariantes (`private(set)`, métodos `mutating` que validan).
  - Evitar el modelo de dominio anémico.
  - Casos de uso (interactors): una intención del usuario, con modelos de entrada y salida.
  - "Screaming Architecture": que la estructura grite el propósito del negocio.

- **2.3 Puertos, adaptadores y límites**
  - Ports & Adapters (Arquitectura Hexagonal): puertos de entrada (driving) y de salida (driven).
  - Onion Architecture y la división presentación, dominio y datos.
  - DTOs y mappers: traducir en cada límite (incluidos los errores).

---

## Módulo 3: Clean Architecture en apps reales

_Cómo se ve cada capa en un proyecto real con Swift/SwiftUI y Kotlin/Compose._

- **3.1 La capa de dominio en Swift**
  - Swift puro: structs, enums, protocolos; sin SwiftUI, UIKit, Core Data ni SwiftData.
  - Tipos de valor y `Sendable` para concurrencia segura (Swift 6).
  - Puertos `async throws`.
  - Errores de dominio y errores tipados (`throws(MiError)`).
  - Control de acceso (`public`, `internal`) por módulo.

- **3.2 La capa de datos**
  - Patrón Repository.
  - Fuentes de datos remotas (URLSession), locales (SwiftData, Core Data, archivos) y en memoria.
  - Estrategias de caché y funcionamiento sin conexión.
  - DTOs `Codable` y mappers a entidades.
  - Modelos de persistencia (`@Model`, `NSManagedObject`) que no cruzan al dominio.

- **3.3 Presentación con SwiftUI**
  - MVVM como implementación de la capa de presentación.
  - ViewModel `@Observable` + `@MainActor` con casos de uso inyectados.
  - Estado de vista explícito con enums (`idle`, `loading`, `loaded`, `failed`).
  - Modelos de presentación (texto listo para mostrar).
  - Navegación como datos con `NavigationStack(path:)` y routers/coordinators.

- **3.4 Inyección de dependencias y modularización**
  - Inyección por inicializador, por propiedad y por interfaz.
  - Composition root y contenedores de dependencias.
  - El Environment de SwiftUI: cuándo usarlo y cuándo no.
  - Modularizar por capas y por features con Swift Package Manager.

---

## Módulo 4: Calidad y equilibrio

_Probar lo que importa y aplicar la arquitectura con criterio._

- **4.1 Pruebas en Clean Architecture**
  - Dobles de prueba: dummy, stub, spy, mock y fake.
  - Swift Testing: `@Test`, `@Suite`, `#expect`, `#require`, `#expect(throws:)`, pruebas parametrizadas.
  - Qué probar en cada capa y la pirámide de pruebas.

- **4.2 Equilibrio y evolución**
  - El costo de la arquitectura y el principio YAGNI.
  - Señales de sobreingeniería.
  - Prácticas que casi siempre valen la pena.
  - Evolucionar de forma incremental (refactorizar código legado).
  - Arquitectura en equipo: convenciones y registros de decisiones (ADR).

---

## Módulo 5: Proyecto final — Login completo (Swift y Kotlin)

_Una feature real construida de adentro hacia afuera, archivo por archivo, en iOS (SwiftUI) y Android (Compose)._

- **5.1 El plan**: requisitos del negocio; de requisitos a reglas, errores, casos de uso y puertos; las capas; estructura de carpetas; el viaje completo de un “Entrar”.
- **5.2 El dominio**: objetos de valor `Email` y `Password` que se validan solos; entidades `User` y `Session` (`isExpired` con reloj inyectado); `AuthError`; puertos `AuthRepository`, `SessionStore` y `Clock`; casos de uso `LoginUseCase`, `RestoreSessionUseCase` y `LogoutUseCase`.
- **5.3 La capa de datos**: DTOs del servidor; mapper a `Session`; API con URLSession / Retrofit y traducción de errores (401, 423, sin red); `RemoteAuthRepository`; sesión segura con Keychain (iOS) y Keystore + DataStore (Android).
- **5.4 La presentación**: estado de pantalla (`canSubmit`); ViewModel `@Observable` / `StateFlow` que traduce errores a mensajes; vista SwiftUI / Compose; raíz que decide login o inicio (fuente única de verdad).
- **5.5 Conectar y probar**: composition root (`AppContainer`, alternativa con Hilt); fakes, stubs y spies; pruebas del dominio, del ViewModel y del mapper; repaso con SOLID y tabla “si cambia X, tocas Y”; ejercicio: recuperar contraseña.

---

## Fuentes principales

| Tema | Fuente |
|---|---|
| Clean Architecture y regla de dependencia | Robert C. Martin, [The Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html) (2012) y el libro *Clean Architecture: A Craftsman's Guide to Software Structure and Design* (2017) |
| SOLID | Robert C. Martin, [Solid Relevance](https://blog.cleancoder.com/uncle-bob/2020/10/18/Solid-Relevance.html) y [The Single Responsibility Principle](https://blog.cleancoder.com/uncle-bob/2014/05/08/SingleReponsibilityPrinciple.html) |
| Screaming Architecture | Robert C. Martin, [Screaming Architecture](https://blog.cleancoder.com/uncle-bob/2011/09/30/Screaming-Architecture.html) |
| Ports & Adapters | Alistair Cockburn, [Hexagonal Architecture](https://alistair.cockburn.us/hexagonal-architecture/) (2005) |
| Onion Architecture | Jeffrey Palermo, [The Onion Architecture](https://jeffreypalermo.com/2008/07/the-onion-architecture-part-1/) (2008) |
| Capas, repositorio, dominio anémico, DI, test doubles, YAGNI | Martin Fowler: [Presentation Domain Data Layering](https://martinfowler.com/bliki/PresentationDomainDataLayering.html), [Repository](https://martinfowler.com/eaaCatalog/repository.html), [Anemic Domain Model](https://martinfowler.com/bliki/AnemicDomainModel.html), [Dependency Injection](https://martinfowler.com/articles/injection.html), [Test Double](https://martinfowler.com/bliki/TestDouble.html), [Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html), [Yagni](https://martinfowler.com/bliki/Yagni.html) |
| Swift (protocolos, errores, concurrencia, control de acceso) | [The Swift Programming Language](https://docs.swift.org/swift-book/) |
| SwiftUI, Observation, SwiftData, Environment | [Apple Developer Documentation](https://developer.apple.com/documentation/) |
| Pruebas | [Swift Testing](https://developer.apple.com/documentation/testing) y WWDC24 *Meet Swift Testing* |
| Liskov | B. Liskov y J. Wing, *A Behavioral Notion of Subtyping* (1994) |
| Android / Kotlin | [Guide to app architecture](https://developer.android.com/topic/architecture), [Kotlin Docs](https://kotlinlang.org/docs/), [Android Keystore](https://developer.android.com/privacy-and-security/keystore) |
| Seguridad móvil | [OWASP MASVS](https://mas.owasp.org/MASVS/) |
| Modularización | [Swift Package Manager](https://www.swift.org/documentation/package-manager/) |
