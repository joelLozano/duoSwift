# Temario: Arquitectura hexagonal (Puertos y Adaptadores) — desde cero hasta una app completa

Curso pensado para **dos tipos de persona**:

- **Sin conocimientos técnicos**: el Módulo 0 explica la idea con una consola de videojuegos, sus puertos y sus controles; cada lectura trae glosario y ejemplos de la vida diaria.
- **Con perfil técnico (iOS / Android)**: código en **Swift y Kotlin** (pestañas), apartados “🔬 Para profundizar”, pruebas de contrato y un proyecto final completo.

> Base del curso **⬡ Arquitectura hexagonal** de DuoSwift (`src/data/hex/`): 20 lecturas, 40 lecciones (200 preguntas), examen final y 18 preguntas de entrevista.

## Cómo está construida cada lectura

| Elemento | Para quién | Qué aporta |
|---|---|---|
| 📌 Introducción | Todos | Qué vas a aprender y por qué importa |
| 📖 Palabras clave | Todos | Glosario de los términos de la lectura, con ejemplo |
| 🌎 Ejemplo de la vida real | Todos | Analogías (consola, enchufes, restaurante) y casos de apps |
| Diagramas | Todos | Mapas del hexágono, comparaciones y flujos |
| Código Swift / Kotlin | Técnicos | Código malo vs bueno y paso a paso |
| 🔬 Para profundizar | Técnicos | Matices, historia y decisiones de ingeniería |
| Resumen | Todos | Lo esencial en 4–5 líneas |

---

## Módulo 0 · La idea, sin tecnicismos
- **0.1 La idea en una imagen**: la consola y sus puertos; la intención de Cockburn; puertos de entrada y de salida; por qué “hexagonal” (el seis no importa); qué ganas.
- **0.2 El vocabulario del hexágono**: actores primarios y secundarios, puertos (convención “For + verbo”), adaptadores, driving vs driven, configurador.

## Módulo 1 · Fundamentos: puertos y adaptadores
- **1.1 El problema que resuelve**: reglas filtradas a la UI y a la base de datos; límites de las capas clásicas; la observación de Cockburn; objetivos medibles.
- **1.2 Puertos de entrada y de salida**: quién implementa y quién llama; puertos con tipos del núcleo; nombres por propósito; granularidad (ni puerto-Dios ni puerto-por-método); estilos por actor o por caso de uso.
- **1.3 Adaptadores primarios y secundarios**: traducción de datos y errores; adaptadores móviles (pantalla, deep link, widget, notificación, prueba / API, BD, Keychain, reloj); un puerto con muchos adaptadores; errores comunes.
- **1.4 La frontera y la dirección de las dependencias**: adentro/afuera; todo apunta al núcleo; inversión de dependencias; hacerla cumplir con Swift Package y módulos de Gradle; señales de ruptura.

## Módulo 2 · El núcleo y la configuración
- **2.1 El núcleo por dentro**: modelos que se protegen (objetos de valor, entidades), servicios de aplicación que implementan la entrada y orquestan la salida, ids/reloj como puertos, errores del núcleo, fallos parciales e idempotencia.
- **2.2 El viaje de una petición**: recorrido completo; un dato en tres formas (DTO, núcleo, UI); traducción de errores en cada frontera; hilos y núcleo agnóstico de concurrencia.
- **2.3 Configurar el hexágono**: Configurable Dependency; configuradores por entorno (producción, pruebas, preview, demo, offline); iOS y Android (manual y Hilt); feature flags y decoradores.

## Módulo 3 · Probar el hexágono
- **3.1 Probar el hexágono**: la prueba como actor primario; fakes, stubs y spies; pruebas por el puerto de entrada; pruebas de contrato (Liskov); pirámide de pruebas; desarrollo test-first.

## Módulo 4 · Hexagonal en el mundo real
- **4.1 Hexagonal, capas, Onion y Clean**: lo común, lo propio de cada una, diccionario Clean ↔ Hexagonal, cómo elegir.
- **4.2 Hexagonal y DDD**: lenguaje ubicuo, agregados, eventos del dominio por puertos, bounded contexts y capa anti-corrupción.
- **4.3 Hexagonal en apps móviles**: mapa driving/driven en iOS y Android, el ViewModel como adaptador primario, puertos con AsyncStream/Flow, offline-first, el sistema operativo como “afuera”.
- **4.4 Antipatrones y criterio**: puertos con tecnología, núcleo anémico, adaptadores que se saltan el núcleo, puerto-Dios, abstraer lo estable; cuándo conviene y cuándo es exceso.
- **4.5 Migrar una app existente**: Strangler Fig, pruebas de caracterización, extraer puertos (costuras), mover reglas, aislar en módulos, ADR.

## Módulo 5 · Proyecto final: la app de la cafetería (Swift y Kotlin)
- **5.1 El plan**: requisitos (agotados, límites, rechazo, compensación, idempotencia, repetir pedido), actores, mapa de puertos y adaptadores, módulos, orden de construcción.
- **5.2 El núcleo**: `Money`, `Drink`, `Order`, `CoffeeError`, 1 puerto de entrada + 5 de salida, `CoffeeShop` con validación previa, cobro idempotente y reembolso.
- **5.3 Pruebas primero**: falsos para cada puerto, pruebas del camino feliz, de reglas y de fallos, prueba de contrato del almacenamiento.
- **5.4 Adaptadores secundarios reales**: `HTTPMenu`, `HTTPPayments` (Idempotency-Key, 402, reintento seguro), `SwiftDataOrders` / `RoomOrders` pasando el contrato.
- **5.5 Pantalla, deep link y configuración**: ViewModel + View (SwiftUI / Compose), deep link `cafe://reorder` sobre el mismo puerto, configuración de producción y preview, prueba del ViewModel y tabla “si cambia X, tocas Y”.

---

## Fuentes principales

| Tema | Fuente |
|---|---|
| Arquitectura hexagonal | Alistair Cockburn, [Hexagonal Architecture](https://alistair.cockburn.us/hexagonal-architecture/) (2005) |
| Caso real | Netflix Tech Blog, [Ready for changes with Hexagonal Architecture](https://netflixtechblog.com/ready-for-changes-with-hexagonal-architecture-b315ec967749) (2020) |
| Onion / Clean | J. Palermo, [The Onion Architecture](https://jeffreypalermo.com/2008/07/the-onion-architecture-part-1/); R. C. Martin, [The Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html) |
| Integración de estilos | Herberto Graça, [Explicit Architecture](https://herbertograca.com/2017/11/16/explicit-architecture-01-ddd-hexagonal-onion-clean-cqrs-how-i-put-it-all-together/) |
| Capas, DDD, value objects, test doubles, pirámide, Strangler Fig, YAGNI | Martin Fowler: [Presentation Domain Data Layering](https://martinfowler.com/bliki/PresentationDomainDataLayering.html), [DDD](https://martinfowler.com/bliki/DomainDrivenDesign.html), [Bounded Context](https://martinfowler.com/bliki/BoundedContext.html), [ValueObject](https://martinfowler.com/bliki/ValueObject.html), [Test Double](https://martinfowler.com/bliki/TestDouble.html), [Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html), [Strangler Fig](https://martinfowler.com/bliki/StranglerFigApplication.html), [Yagni](https://martinfowler.com/bliki/Yagni.html) |
| iOS | Apple Developer: SwiftUI, SwiftData, URLSession, Swift Testing, App Intents |
| Android | Android Developers: arquitectura, modularización, Room, Hilt, offline-first, pruebas de corrutinas |
| Idempotencia | [Stripe · Idempotent requests](https://docs.stripe.com/api/idempotent_requests) |
