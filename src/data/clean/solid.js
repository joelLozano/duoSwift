// Clean Architecture · SOLID a fondo.
// Una lectura de panorama (ca-solid) y una por principio. Cada principio sigue la misma ruta:
// idea simple → analogía → el problema en código → la solución → señales de alerta →
// errores comunes / exagerar el principio → relación con Clean Architecture → 🔬 para profundizar.
// Todo el código viene en Swift (iOS) y Kotlin (Android).
import { uncleBob, link, tspl, kotlin } from '../sources.js'

const M1 = 'Módulo 1 · Principios de diseño'
const BOOK = link('Libro · Clean Architecture (R. C. Martin, 2017)', 'https://www.oreilly.com/library/view/clean-architecture-a/9780134494272/')
const SOLID_2020 = uncleBob('2020/10/18/Solid-Relevance.html', 'Solid Relevance (2020)')
const SRP_2014 = uncleBob('2014/05/08/SingleReponsibilityPrinciple.html', 'The Single Responsibility Principle (2014)')
const OCP_2014 = uncleBob('2014/05/12/TheOpenClosedPrinciple.html', 'The Open Closed Principle (2014)')
const LISKOV = link('B. Liskov & J. Wing · A Behavioral Notion of Subtyping (1994)', 'https://dl.acm.org/doi/10.1145/197320.197383')
const KT_INTERFACES = kotlin('interfaces.html', 'Interfaces')
const KT_SEALED = kotlin('sealed-classes.html', 'Sealed classes')

export const cleanSolid = [
  /* ===================== PANORAMA ===================== */
  {
    id: 'ca-solid',
    module: M1,
    title: 'SOLID: el panorama',
    subtitle: 'Qué son los cinco principios, de dónde vienen y para qué sirven',
    icon: '🧱',
    color: '#2563EB',
    intro: 'SOLID son **cinco principios** para escribir código fácil de cambiar. Son la base de Clean Architecture. En esta lectura verás el mapa completo, con una idea simple de cada uno; en las cinco lecturas siguientes profundizamos **uno por uno**, con código malo, código bueno, señales de alerta y errores comunes, en Swift y Kotlin.',
    glossary: [
      { term: 'Principio de diseño', def: 'Una guía (no una ley) que ayuda a decidir cómo organizar el código.' },
      { term: 'SOLID', def: 'Acrónimo de cinco principios: **S**ingle responsibility, **O**pen/closed, **L**iskov substitution, **I**nterface segregation, **D**ependency inversion.' },
      { term: 'Módulo (en SOLID)', def: 'Cualquier pieza de código con límites: una función, un tipo, un archivo o un paquete.' },
      { term: 'Abstracción', def: 'Un contrato (protocolo o interface) que describe qué se hace, ocultando cómo.' },
      { term: 'Acoplamiento', def: 'Cuánto depende una pieza de otra. Mucho acoplamiento = cambiar una obliga a cambiar la otra.' },
      { term: 'Cohesión', def: 'Qué tan relacionado está lo que hay dentro de una pieza. Alta cohesión = todo trata de lo mismo.' },
      { term: 'Refactorizar', def: 'Reorganizar el código sin cambiar lo que hace, para que sea más fácil de entender y cambiar.' },
    ],
    reading: [
      {
        h: 'Qué es SOLID y de dónde viene',
        p: 'Robert C. Martin reunió estos principios a finales de los 90 y principios de los 2000; el acrónimo **SOLID** lo propuso Michael Feathers. No son reglas de un lenguaje en particular: sirven igual en Swift, Kotlin, Java o TypeScript.\n\nSu objetivo, según Martin, es crear estructuras de software que **toleren el cambio**, sean **fáciles de entender** y sirvan como **piezas reutilizables** en muchos sistemas. En palabras simples: **piezas pequeñas, enfocadas, intercambiables y conectadas por contratos**.',
        example: 'Piensa en una **cocina profesional**: cada quien tiene su puesto (S), puedes agregar un platillo sin rehacer la cocina (O), cualquier chef calificado puede cubrir un turno (L), cada quien recibe solo las instrucciones de su estación (I) y la cocina usa “una estufa” sin importar la marca (D).',
      },
      {
        h: 'Los cinco, en una línea cada uno',
        p: '• **S · Responsabilidad única (SRP)**: una pieza debe tener **una sola razón para cambiar**.\n• **O · Abierto/cerrado (OCP)**: **agrega** comportamiento nuevo con código nuevo, sin **modificar** lo que ya funciona.\n• **L · Sustitución de Liskov (LSP)**: cualquier implementación de un contrato debe poder **reemplazar** a otra **sin sorpresas**.\n• **I · Segregación de interfaces (ISP)**: mejor varios contratos **pequeños** que uno gigante; nadie debe depender de lo que no usa.\n• **D · Inversión de dependencias (DIP)**: las reglas del negocio dependen de **contratos**, no de detalles como la red o la base de datos.',
        diagram: {
          kind: 'compare',
          left: '🔤 Principio',
          right: '🧠 Pregunta que responde',
          rows: [
            ['S · Responsabilidad única', '¿Quién me pediría cambiar esta pieza? ¿Hay más de un “quién”?'],
            ['O · Abierto/cerrado', '¿Para agregar un caso nuevo tengo que editar código que ya funciona?'],
            ['L · Liskov', '¿Puedo cambiar una implementación por otra sin que el cliente lo note?'],
            ['I · Segregación de interfaces', '¿Este cliente depende de métodos que nunca usa?'],
            ['D · Inversión de dependencias', '¿Mis reglas conocen la red, la base de datos o la UI?'],
          ],
          caption: 'Cada principio es una pregunta que puedes hacerle a tu código.',
        },
      },
      {
        h: 'Cómo se conectan entre sí',
        p: 'Los principios se refuerzan:\n\n• **SRP** separa responsabilidades en piezas pequeñas.\n• Esas piezas se comunican por **contratos pequeños** (**ISP**).\n• Las reglas dependen de esos contratos y no de los detalles (**DIP**).\n• Así puedes **agregar** nuevas implementaciones sin tocar lo existente (**OCP**)…\n• …siempre que cada implementación **respete el contrato** (**LSP**).',
        diagram: {
          kind: 'flow',
          steps: [
            { icon: '✂️', t: 'SRP', d: 'separa' },
            { icon: '📋', t: 'ISP', d: 'contratos pequeños' },
            { icon: '🔌', t: 'DIP', d: 'depende del contrato' },
            { icon: '➕', t: 'OCP', d: 'extiende sin tocar' },
            { icon: '✅', t: 'LSP', d: 'implementaciones confiables' },
          ],
          caption: 'Juntos producen código flexible y seguro de cambiar.',
        },
      },
      {
        h: 'SOLID y Clean Architecture',
        p: 'Clean Architecture es SOLID aplicado **a gran escala**:\n\n• Las **capas** son SRP a nivel de sistema: cada una cambia por razones distintas.\n• Los **puertos** (repositorios, servicios) son contratos pequeños (ISP) definidos por el dominio.\n• La **regla de dependencia** (todo apunta hacia el dominio) es posible gracias a DIP.\n• Agregar una nueva fuente de datos o una nueva pantalla sin tocar el dominio es OCP.\n• Poder usar un repositorio falso en pruebas exige LSP.',
        tip: 'Si entiendes bien SOLID, el resto del curso será mucho más fácil: casi todo lo que verás es una consecuencia de estos cinco principios.',
      },
      {
        h: 'Lo que SOLID NO es',
        p: '• **No es una lista para cumplir al 100%** en cada línea: es una guía para decisiones.\n• **No significa** “crear un protocolo para todo” ni “una clase por método”.\n• **No reemplaza** el sentido común: aplicar un principio donde no hay un problema real agrega complejidad sin beneficio.\n\nEn cada lectura verás un apartado “**Cuándo NO exagerar**”.',
        warn: 'El error más común al aprender SOLID es aplicarlo de más: veinte archivos para algo que cabía en uno. Aplica un principio cuando resuelva un dolor real (o muy probable).',
        deep: 'Martin reformuló el SRP en *Clean Architecture* (2017) en términos de **actores** y en *Solid Relevance* (2020) defiende que los principios siguen vigentes aunque los lenguajes hayan cambiado. Los principios de componentes (REP, CCP, CRP, ADP, SDP, SAP) son su versión a nivel de paquetes; los verás en “Componentes y dependencias”.',
      },
    ],
    summary: [
      'SOLID = cinco principios para código que **tolera el cambio**.',
      'S: una razón para cambiar · O: extiende sin modificar · L: implementaciones intercambiables · I: contratos pequeños · D: depende de abstracciones.',
      'Se refuerzan entre sí y son la base de Clean Architecture.',
      'Son guías, no dogmas: aplícalas donde resuelven un problema real.',
    ],
    sources: [SOLID_2020, BOOK],
    lessons: [
      {
        title: 'S, O y L',
        questions: [
          { t: 'mc', q: 'Según el SRP, un módulo debe tener…', opts: ['Una sola razón para cambiar', 'Un solo método', 'Una sola línea de código', 'Un solo archivo'], a: 0, ex: 'Martin lo relaciona con responder ante un solo actor.' },
          { t: 'mc', q: '¿Qué dice el principio abierto/cerrado?', opts: ['Abierto a la extensión, cerrado a la modificación', 'Todo debe ser público', 'Las clases deben ser final', 'No se deben usar protocolos'], a: 0, ex: 'Agregas comportamiento con código nuevo, no editando código estable.' },
          { t: 'mc', q: 'Para agregar un nuevo tipo de descuento sin tocar `Checkout`, ¿qué haces?', opts: ['Crear un nuevo tipo que conforme DiscountRule', 'Agregar otro case a un switch en Checkout', 'Copiar Checkout', 'Usar un if más'], a: 0, ex: 'Eso es OCP en acción mediante protocolos.' },
          { t: 'mc', q: '¿Qué exige el principio de sustitución de Liskov?', opts: ['Que cualquier implementación de un contrato pueda reemplazar a otra sin romper al cliente', 'Que todas las clases hereden de NSObject', 'Que no existan subclases', 'Que los métodos sean estáticos'], a: 0, ex: 'Las implementaciones deben respetar el contrato completo.' },
          { t: 'tf', q: 'Un mock que se comporta de forma muy distinta al repositorio real puede violar LSP y dar pruebas engañosas.', a: true, ex: 'Los dobles de prueba también deben respetar el contrato.' },
        ],
      },
      {
        title: 'I y D',
        questions: [
          { t: 'mc', q: '¿Qué recomienda la segregación de interfaces?', opts: ['Protocolos pequeños y específicos para cada cliente', 'Un protocolo gigante para todo', 'No usar protocolos', 'Usar solo clases abstractas'], a: 0, ex: 'Así nadie depende de métodos que no usa.' },
          { t: 'fill', q: 'Compón dos protocolos pequeños en uno.', code: 'typealias ProductStore = ProductReading ___ ProductWriting', opts: ['&', '|', '+', ','], a: '&', ex: 'En Swift, `A & B` es la composición de protocolos.' },
          { t: 'mc', q: 'Según DIP, ¿de qué deben depender los casos de uso?', opts: ['De abstracciones (protocolos)', 'De URLSession directamente', 'De Core Data directamente', 'De la UI'], a: 0, ex: 'Alto y bajo nivel dependen de abstracciones.' },
          { t: 'mc', q: '¿Quién define el protocolo `OrdersRepository`?', opts: ['El dominio (quien lo necesita)', 'La capa de red', 'La base de datos', 'La UI'], a: 0, ex: 'La abstracción pertenece a quien la consume; así la dependencia apunta hacia el dominio.' },
          { t: 'tf', q: 'La inversión de dependencias es la base técnica de la regla de dependencia de Clean Architecture.', a: true, ex: 'Permite que el código fuente apunte hacia adentro aunque el flujo de control vaya hacia afuera.' },
          { t: 'order', q: 'Ordena los principios SOLID.', lines: ['Single Responsibility', 'Open/Closed', 'Liskov Substitution', 'Interface Segregation', 'Dependency Inversion'], ex: 'S-O-L-I-D.' },
        ],
      },
    ],
  },

  /* ===================== S · SRP ===================== */
  {
    id: 'ca-srp',
    module: M1,
    title: 'S · Responsabilidad única',
    subtitle: 'Una sola razón para cambiar',
    icon: '✂️',
    color: '#DC2626',
    intro: 'El primer principio y el más malinterpretado. No significa “una función por clase”, sino algo más útil: **cada pieza responde ante un solo tipo de cambio**. Verás cómo detectar una pieza con demasiadas responsabilidades y cómo dividirla, en Swift y Kotlin.',
    glossary: [
      { term: 'Responsabilidad', def: 'Una razón para cambiar. Si dos personas o áreas distintas pueden pedir cambios a la misma pieza, tiene dos responsabilidades.' },
      { term: 'Actor (en SRP)', def: 'El grupo de personas que pide cambios a una parte del sistema: finanzas, diseño, legal, el equipo de backend…' },
      { term: '“God object” / clase Dios', def: 'Una clase gigante que hace de todo. Síntoma clásico de violar SRP.' },
      { term: 'ViewController / Activity', def: 'Las clases que controlan una pantalla en UIKit (iOS) y Android. Tienden a crecer sin control.' },
      { term: 'Validador', def: 'Una pieza que comprueba si los datos cumplen las reglas (por ejemplo, un correo válido).' },
      { term: 'Formateador', def: 'Una pieza que convierte datos en texto listo para mostrar (fechas, precios).' },
    ],
    reading: [
      {
        h: 'La idea simple',
        p: '**Una pieza de código debe tener una sola razón para cambiar.**\n\nPiensa en una navaja suiza: tiene cuchillo, tijeras, destapador y lima. Es práctica para acampar, pero si se rompe la bisagra de las tijeras, toda la navaja queda inservible, y si quieres un cuchillo más grande tienes que cambiar la navaja completa. En una cocina profesional, cada utensilio hace una cosa y se reemplaza por separado.',
        example: 'En un restaurante, el que cobra no decide la receta. Si cambian los precios, se avisa a caja; si cambia la receta, a cocina. Cada puesto cambia por **una** razón.',
      },
      {
        h: 'Qué significa de verdad: actores',
        p: 'Robert C. Martin aclaró en 2017 que “una sola responsabilidad” no significa “hacer una sola cosa”, sino **responder ante un solo actor**: un grupo de personas que puede pedir cambios.\n\nEjemplo: una clase `Empleado` con tres funciones:\n\n• `calcularPago()` → lo define **Finanzas**.\n• `reportarHoras()` → lo define **Operaciones**.\n• `guardar()` → lo define el equipo de **Tecnología**.\n\nSi Finanzas cambia cómo se calculan las horas extra y ambas funciones comparten un cálculo interno, podrías **romper el reporte de Operaciones sin querer**. Tres actores = tres razones de cambio = tres piezas.',
        tip: 'Pregunta clave: **“¿Quién me pediría cambiar esto?”** Si la respuesta tiene más de un “quién”, probablemente hay que separar.',
      },
      {
        h: 'El problema en código',
        p: 'Esta pantalla de perfil hace **todo**: valida el formulario, habla con el servidor, guarda en disco y formatea fechas. Tiene al menos **cuatro razones para cambiar**: diseño, reglas de validación, API del backend y formato de presentación.',
        code: {
          swift: String.raw`// ❌ Una clase con 4 responsabilidades
final class ProfileViewModel {
    func save(name: String, email: String, birth: Date) async {
        // 1) Reglas de validación
        guard name.count >= 2, email.contains("@") else { return }
        // 2) Red: detalles del backend
        var request = URLRequest(url: URL(string: "https://api.app.com/profile")!)
        request.httpMethod = "PUT"
        request.httpBody = try? JSONEncoder().encode(["name": name, "email": email])
        _ = try? await URLSession.shared.data(for: request)
        // 3) Persistencia
        UserDefaults.standard.set(name, forKey: "name")
        // 4) Formato para la UI
        let f = DateFormatter(); f.dateStyle = .long
        subtitle = "Nació el " + f.string(from: birth)
    }
    var subtitle = ""
}`,
          kotlin: String.raw`// ❌ Una clase con 4 responsabilidades
class ProfileViewModel(private val context: Context) : ViewModel() {
    var subtitle = ""
    suspend fun save(name: String, email: String, birth: LocalDate) {
        // 1) Reglas de validación
        if (name.length < 2 || !email.contains("@")) return
        // 2) Red: detalles del backend
        val body = """{"name":"$name","email":"$email"}"""
        URL("https://api.app.com/profile").openConnection().apply { /* PUT body */ }
        // 3) Persistencia
        context.getSharedPreferences("user", 0).edit().putString("name", name).apply()
        // 4) Formato para la UI
        subtitle = "Nació el " + birth.format(DateTimeFormatter.ofLocalizedDate(FormatStyle.LONG))
    }
}`,
        },
        warn: 'Con este código no puedes probar la validación sin hacer una llamada real a internet, y un cambio en el JSON del backend obliga a abrir la misma clase que controla la pantalla.',
      },
      {
        h: 'La solución: una pieza por razón de cambio',
        p: 'Separamos cada responsabilidad en su propia pieza y la pantalla solo **coordina**:\n\n1. `ProfileValidator`: reglas de validación (cambia si cambian las reglas).\n2. `ProfileRepository`: guardar el perfil (cambia si cambia el backend o el almacenamiento).\n3. `ProfileFormatter`: textos para la UI (cambia si cambia el diseño).\n4. `ProfileViewModel`: coordina y expone el estado de la pantalla.',
        code: {
          swift: String.raw`struct ProfileValidator {
    func isValid(name: String, email: String) -> Bool {
        name.count >= 2 && email.contains("@")
    }
}

protocol ProfileRepository {
    func save(_ profile: Profile) async throws
}

struct ProfileFormatter {
    func subtitle(birth: Date) -> String {
        "Nació el " + birth.formatted(date: .long, time: .omitted)
    }
}

@Observable @MainActor
final class ProfileViewModel {
    private let validator: ProfileValidator
    private let repository: ProfileRepository
    private let formatter: ProfileFormatter
    var subtitle = ""

    init(validator: ProfileValidator, repository: ProfileRepository, formatter: ProfileFormatter) {
        self.validator = validator; self.repository = repository; self.formatter = formatter
    }

    func save(_ profile: Profile) async {
        guard validator.isValid(name: profile.name, email: profile.email) else { return }
        try? await repository.save(profile)
        subtitle = formatter.subtitle(birth: profile.birth)
    }
}`,
          kotlin: String.raw`class ProfileValidator {
    fun isValid(name: String, email: String): Boolean =
        name.length >= 2 && email.contains("@")
}

interface ProfileRepository {
    suspend fun save(profile: Profile)
}

class ProfileFormatter {
    fun subtitle(birth: LocalDate): String =
        "Nació el " + birth.format(DateTimeFormatter.ofLocalizedDate(FormatStyle.LONG))
}

class ProfileViewModel(
    private val validator: ProfileValidator,
    private val repository: ProfileRepository,
    private val formatter: ProfileFormatter,
) : ViewModel() {
    var subtitle by mutableStateOf("")
        private set

    fun save(profile: Profile) = viewModelScope.launch {
        if (!validator.isValid(profile.name, profile.email)) return@launch
        runCatching { repository.save(profile) }
        subtitle = formatter.subtitle(profile.birth)
    }
}`,
        },
        after: 'Ahora puedes probar `ProfileValidator` con una línea, cambiar el backend sin tocar la pantalla y cambiar el formato de fecha sin tocar las reglas.',
      },
      {
        h: 'Señales de que se rompe el SRP',
        p: '• La clase tiene **cientos de líneas** o un nombre genérico: `Manager`, `Helper`, `Utils`, `Service`.\n• Sus `import` mezclan mundos: UI + red + base de datos.\n• Para describir qué hace usas la palabra **“y”**: “valida **y** guarda **y** formatea”.\n• Personas de equipos distintos modifican el mismo archivo y chocan en los *merge*.\n• Para probar una regla pequeña necesitas montar media app.',
      },
      {
        h: 'Cuándo NO exagerar',
        p: 'SRP no es “una función por archivo”. Si separas todo en piezas diminutas, el código se vuelve un rompecabezas difícil de seguir. Dos funciones que **siempre cambian juntas** y por la **misma razón** pueden y deben vivir juntas.',
        warn: 'Error común: crear `NameValidator`, `EmailValidator`, `PhoneValidator`… cada uno en su archivo, cuando todas las reglas de un formulario las define el mismo actor y cambian juntas. Un solo `ProfileValidator` es suficiente.',
        deep: 'SRP a nivel de componente es el **Common Closure Principle (CCP)**: agrupa en un paquete las clases que cambian por las mismas razones y al mismo tiempo. En Clean Architecture, la separación en capas (presentación, dominio, datos) es SRP a escala de sistema: cada capa cambia por actores distintos (diseño, negocio, infraestructura). Martin advierte del problema de la **duplicación accidental**: dos fragmentos idénticos que pertenecen a actores distintos no deben unificarse, porque evolucionarán por separado.',
      },
    ],
    summary: [
      'SRP: **una sola razón para cambiar**, es decir, un solo **actor** que pide cambios.',
      'Pregunta: “¿quién me pediría cambiar esto?”.',
      'Separa validación, datos, formato y coordinación en piezas distintas.',
      'Señales: clases gigantes, nombres genéricos, imports mezclados, la palabra “y”.',
      'No exageres: lo que cambia junto y por la misma razón, va junto.',
    ],
    sources: [SRP_2014, BOOK],
    lessons: [
      {
        title: 'Entender el SRP',
        questions: [
          { t: 'mc', q: 'Según Martin, “una sola responsabilidad” significa…', opts: ['Responder ante un solo actor (un solo tipo de cambio)', 'Tener un solo método', 'Tener menos de 10 líneas', 'No usar funciones'], a: 0, ex: 'Una razón para cambiar = un actor que pide cambios.' },
          { t: 'mc', q: 'Una clase `Empleado` calcula el pago (Finanzas) y reporta horas (Operaciones). ¿Cuántas razones de cambio tiene?', opts: ['Dos', 'Una', 'Ninguna', 'Cinco'], a: 0, ex: 'Dos actores distintos pueden pedir cambios.' },
          { t: 'mc', q: '¿Cuál nombre de clase suele indicar una violación del SRP?', opts: ['AppManager', 'ProfileValidator', 'PriceFormatter', 'OrderRepository'], a: 0, ex: 'Nombres genéricos como Manager, Helper o Utils suelen esconder muchas responsabilidades.' },
          { t: 'tf', q: 'Si al describir una clase dices “valida y guarda y formatea”, probablemente viola el SRP.', a: true, ex: 'Cada “y” suele ser otra responsabilidad.' },
          { t: 'mc', q: '¿Cuál es una consecuencia típica de violar el SRP?', opts: ['No poder probar una regla sin red ni UI', 'La app ocupa menos memoria', 'El código compila más rápido', 'Los colores cambian'], a: 0, ex: 'Todo está mezclado, así que todo depende de todo.' },
        ],
      },
      {
        title: 'Aplicarlo sin exagerar',
        questions: [
          { t: 'mc', q: 'En la versión corregida, ¿qué hace `ProfileViewModel`?', opts: ['Coordina las piezas y expone el estado de la pantalla', 'Valida, llama a la red y guarda en disco', 'Dibuja la pantalla', 'Nada'], a: 0, ex: 'Delegó cada responsabilidad en una pieza especializada.' },
          { t: 'mc', q: 'Si el backend cambia el endpoint del perfil, ¿qué pieza cambia?', opts: ['La implementación de ProfileRepository', 'ProfileValidator', 'ProfileFormatter', 'La vista'], a: 0, ex: 'Solo la pieza responsable de los datos.' },
          { t: 'tf', q: 'SRP significa que cada función debe estar en su propio archivo.', a: false, ex: 'Lo que cambia junto y por la misma razón puede ir junto.' },
          { t: 'mc', q: 'Dos fragmentos de código idénticos pertenecen a actores distintos. ¿Qué conviene?', opts: ['Mantenerlos separados: evolucionarán por separado', 'Unificarlos siempre', 'Borrar ambos', 'Ponerlos en la vista'], a: 0, ex: 'Martin lo llama duplicación accidental.' },
          { t: 'mc', q: '¿Cómo se llama el SRP a nivel de paquetes?', opts: ['Common Closure Principle (CCP)', 'Open/Closed', 'Liskov', 'YAGNI'], a: 0, ex: 'Agrupa lo que cambia por las mismas razones.' },
        ],
      },
    ],
  },

  /* ===================== O · OCP ===================== */
  {
    id: 'ca-ocp',
    module: M1,
    title: 'O · Abierto/cerrado',
    subtitle: 'Agregar sin modificar lo que ya funciona',
    icon: '➕',
    color: '#EA580C',
    intro: 'Cada vez que editas código que ya funciona, arriesgas romperlo. El principio abierto/cerrado propone diseñar para que lo **nuevo se agregue** con código nuevo. Verás el caso típico (un `switch` que crece sin fin) y cómo resolverlo con protocolos e interfaces.',
    glossary: [
      { term: 'Abierto a la extensión', def: 'Puedes agregarle comportamiento nuevo.' },
      { term: 'Cerrado a la modificación', def: 'Para agregar ese comportamiento no necesitas editar el código existente.' },
      { term: 'switch / when', def: 'Instrucción que elige qué hacer según un valor. `switch` en Swift, `when` en Kotlin.' },
      { term: 'Patrón Strategy', def: 'Encapsular cada variante de un comportamiento (cada forma de pago, cada descuento) en su propio tipo que cumple un contrato común.' },
      { term: 'Plugin', def: 'Una pieza que se “enchufa” para agregar una capacidad sin modificar el sistema principal.' },
      { term: 'sealed class / enum', def: 'Tipos con un conjunto **cerrado** de casos. El compilador avisa si olvidas uno en un `switch`/`when`.' },
    ],
    reading: [
      {
        h: 'La idea simple',
        p: '**Abierto a la extensión, cerrado a la modificación**: deberías poder agregar comportamiento nuevo **escribiendo código nuevo**, no editando el que ya funciona y ya está probado.\n\nPiensa en una **regleta** (multicontacto): para conectar un aparato nuevo no abres la regleta ni la recableas; solo enchufas. La regleta está “cerrada” (no la modificas) pero “abierta” (puedes conectar cosas nuevas).',
        example: 'Tu teléfono acepta apps nuevas sin que Apple o Google tengan que modificar el sistema operativo para cada una. El sistema está cerrado a modificación y abierto a extensión.',
      },
      {
        h: 'El problema en código: el switch que crece',
        p: 'Una app de pagos empieza con tarjeta. Luego agregan PayPal, luego Apple Pay / Google Pay, luego pago en tienda… y cada vez alguien **edita la misma función**. Cada edición puede romper los casos que ya funcionaban, y la función crece sin fin.',
        code: {
          swift: String.raw`// ❌ Cada método de pago nuevo obliga a editar esta función
enum PaymentMethod { case card, paypal, applePay }

struct Checkout {
    func pay(_ amount: Decimal, with method: PaymentMethod) async throws {
        switch method {
        case .card:     /* 40 líneas de tarjeta */ break
        case .paypal:   /* 30 líneas de PayPal */ break
        case .applePay: /* 25 líneas de Apple Pay */ break
        // ¿Mercado Pago? → editar aquí otra vez…
        }
    }
}`,
          kotlin: String.raw`// ❌ Cada método de pago nuevo obliga a editar esta función
enum class PaymentMethod { CARD, PAYPAL, GOOGLE_PAY }

class Checkout {
    suspend fun pay(amount: BigDecimal, method: PaymentMethod) {
        when (method) {
            PaymentMethod.CARD -> { /* 40 líneas de tarjeta */ }
            PaymentMethod.PAYPAL -> { /* 30 líneas de PayPal */ }
            PaymentMethod.GOOGLE_PAY -> { /* 25 líneas de Google Pay */ }
            // ¿Mercado Pago? → editar aquí otra vez…
        }
    }
}`,
        },
      },
      {
        h: 'La solución: un contrato y una pieza por variante',
        p: 'Definimos un **contrato** `PaymentProcessor` y cada método de pago es un tipo que lo cumple (patrón **Strategy**). `Checkout` solo conoce el contrato. Para agregar Mercado Pago, **creas un tipo nuevo**; `Checkout` no se toca.',
        code: {
          swift: String.raw`protocol PaymentProcessor {
    var id: String { get }
    func pay(_ amount: Decimal) async throws
}

struct CardProcessor: PaymentProcessor {
    let id = "card"
    func pay(_ amount: Decimal) async throws { /* tarjeta */ }
}
struct PayPalProcessor: PaymentProcessor {
    let id = "paypal"
    func pay(_ amount: Decimal) async throws { /* PayPal */ }
}
// ✅ Nuevo método = nuevo tipo. Nada más cambia.
struct MercadoPagoProcessor: PaymentProcessor {
    let id = "mercadopago"
    func pay(_ amount: Decimal) async throws { /* Mercado Pago */ }
}

struct Checkout {
    let processors: [String: any PaymentProcessor]
    func pay(_ amount: Decimal, with id: String) async throws {
        guard let processor = processors[id] else { throw CheckoutError.unsupported }
        try await processor.pay(amount)
    }
}
enum CheckoutError: Error { case unsupported }`,
          kotlin: String.raw`interface PaymentProcessor {
    val id: String
    suspend fun pay(amount: BigDecimal)
}

class CardProcessor : PaymentProcessor {
    override val id = "card"
    override suspend fun pay(amount: BigDecimal) { /* tarjeta */ }
}
class PayPalProcessor : PaymentProcessor {
    override val id = "paypal"
    override suspend fun pay(amount: BigDecimal) { /* PayPal */ }
}
// ✅ Nuevo método = nueva clase. Nada más cambia.
class MercadoPagoProcessor : PaymentProcessor {
    override val id = "mercadopago"
    override suspend fun pay(amount: BigDecimal) { /* Mercado Pago */ }
}

class Checkout(processors: List<PaymentProcessor>) {
    private val byId = processors.associateBy { it.id }
    suspend fun pay(amount: BigDecimal, id: String) {
        val processor = byId[id] ?: throw IllegalArgumentException("Método no soportado")
        processor.pay(amount)
    }
}`,
        },
        after: 'Solo el lugar donde se arma la app (el *composition root*) agrega `MercadoPagoProcessor()` a la lista. Lo verás en el Módulo 3.',
      },
      {
        h: 'Otro ejemplo: reglas de descuento',
        p: 'El mismo patrón sirve para reglas que se combinan: cada descuento es un tipo; el checkout aplica la lista. Agregar “Buen Fin” es crear un tipo nuevo.',
        code: {
          swift: String.raw`protocol DiscountRule { func apply(to total: Decimal) -> Decimal }

struct BlackFriday: DiscountRule { func apply(to t: Decimal) -> Decimal { t * 0.7 } }
struct Coupon10: DiscountRule { func apply(to t: Decimal) -> Decimal { t - 10 } }

// Nueva regla = nuevo tipo; Checkout no cambia
struct DiscountedCheckout {
    let rules: [any DiscountRule]
    func total(_ base: Decimal) -> Decimal { rules.reduce(base) { $1.apply(to: $0) } }
}`,
          kotlin: String.raw`fun interface DiscountRule { fun apply(total: BigDecimal): BigDecimal }

object BlackFriday : DiscountRule { override fun apply(total: BigDecimal) = total * BigDecimal("0.7") }
object Coupon10 : DiscountRule { override fun apply(total: BigDecimal) = total - BigDecimal.TEN }

// Nueva regla = nueva clase; Checkout no cambia
class DiscountedCheckout(private val rules: List<DiscountRule>) {
    fun total(base: BigDecimal): BigDecimal = rules.fold(base) { acc, rule -> rule.apply(acc) }
}`,
        },
      },
      {
        h: 'Cuándo un switch está bien',
        p: 'No todos los `switch`/`when` violan el OCP. Si el conjunto de casos es **realmente cerrado** y estable (los estados de una pantalla: cargando, cargado, error; los días de la semana), un `enum` o una `sealed class` con un `switch` exhaustivo es **lo correcto**: el compilador te avisa si falta un caso.\n\nUsa contratos (protocolos) cuando los casos **crecen con el negocio** (métodos de pago, proveedores, tipos de notificación). Usa `enum`/`sealed` cuando los casos son **fijos por naturaleza**.',
        warn: 'Error común: crear un protocolo “por si acaso” para algo que nunca va a tener una segunda variante. El OCP se aplica donde **esperas** cambios, no en todas partes.',
        deep: 'Martin (2014) describe el OCP como el motivo central de la arquitectura de plugins: el sistema se diseña para que las partes de alto nivel no se modifiquen cuando se agregan detalles de bajo nivel. Bertrand Meyer lo formuló originalmente (1988) en términos de herencia; la versión moderna usa **polimorfismo por interfaces**. Hay una tensión conocida, el *expression problem*: con enums/sealed es fácil agregar **operaciones** nuevas y difícil agregar **casos**; con protocolos es al revés. Elige según qué esperas que crezca.',
      },
    ],
    summary: [
      'OCP: **agrega** comportamiento con código nuevo, sin **editar** lo que funciona.',
      'Síntoma: un `switch`/`when` que crece cada vez que el negocio agrega un caso.',
      'Solución: un **contrato** y un tipo por variante (patrón Strategy).',
      'Usa `enum`/`sealed` cuando los casos son fijos por naturaleza; protocolos cuando crecen con el negocio.',
    ],
    sources: [OCP_2014, BOOK, tspl('protocols', 'Protocols'), KT_SEALED],
    lessons: [
      {
        title: 'Entender el OCP',
        questions: [
          { t: 'mc', q: '¿Qué significa “cerrado a la modificación”?', opts: ['Agregar comportamiento sin editar el código existente', 'Que nadie puede leer el código', 'Que la clase es privada', 'Que no se puede compilar'], a: 0, ex: 'Lo nuevo se agrega con código nuevo.' },
          { t: 'mc', q: '¿Cuál es el síntoma clásico de violar el OCP?', opts: ['Un switch que crece con cada nuevo caso del negocio', 'Tener protocolos', 'Tener pruebas', 'Usar structs'], a: 0, ex: 'Cada nuevo caso obliga a editar la misma función.' },
          { t: 'mc', q: 'Para agregar Mercado Pago en la versión corregida, ¿qué haces?', opts: ['Crear un tipo nuevo que cumpla PaymentProcessor', 'Editar Checkout', 'Agregar un case al enum', 'Copiar CardProcessor y cambiarle todo'], a: 0, ex: 'Checkout no cambia.' },
          { t: 'mc', q: '¿Cómo se llama el patrón de “un tipo por variante con un contrato común”?', opts: ['Strategy', 'Singleton', 'Observer', 'Builder'], a: 0, ex: 'Cada estrategia cumple el mismo contrato.' },
          { t: 'tf', q: 'Una regleta es una buena analogía del OCP: conectas aparatos nuevos sin abrirla.', a: true, ex: 'Cerrada a modificación, abierta a extensión.' },
        ],
      },
      {
        title: 'Aplicarlo con criterio',
        questions: [
          { t: 'mc', q: '¿Cuándo es correcto un switch exhaustivo sobre un enum o sealed class?', opts: ['Cuando los casos son fijos por naturaleza (estados de una pantalla)', 'Nunca', 'Solo en Kotlin', 'Solo si tiene más de 20 casos'], a: 0, ex: 'El compilador te avisa si falta un caso.' },
          { t: 'mc', q: '¿Qué conviene para tipos de notificación que el negocio sigue agregando?', opts: ['Un protocolo/interface con una implementación por tipo', 'Un enum gigante', 'Un if por cada tipo en la vista', 'Copiar código'], a: 0, ex: 'Crecen con el negocio: OCP con contratos.' },
          { t: 'fill', q: 'Completa la interfaz funcional de Kotlin.', code: '___ interface DiscountRule { fun apply(total: BigDecimal): BigDecimal }', opts: ['fun', 'sealed', 'data', 'open'], a: 'fun', ex: '`fun interface` declara una interfaz con un solo método (SAM).' },
          { t: 'tf', q: 'Hay que crear un protocolo para todo, por si algún día hay otra variante.', a: false, ex: 'Aplica OCP donde esperas cambios reales.' },
          { t: 'mc', q: '¿Dónde se registra el nuevo `MercadoPagoProcessor`?', opts: ['En el composition root, donde se arma la app', 'Dentro de Checkout', 'En la base de datos', 'En la vista'], a: 0, ex: 'Es el único lugar que conoce las implementaciones concretas.' },
        ],
      },
    ],
  },

  /* ===================== L · LSP ===================== */
  {
    id: 'ca-lsp',
    module: M1,
    title: 'L · Sustitución de Liskov',
    subtitle: 'Implementaciones intercambiables, sin sorpresas',
    icon: '🔄',
    color: '#CA8A04',
    intro: 'Los contratos solo sirven si **todas** sus implementaciones los respetan. El principio de Liskov dice que puedes reemplazar una implementación por otra **sin que el código que la usa lo note**. Verás el ejemplo clásico (cuadrado y rectángulo) y casos reales de apps.',
    glossary: [
      { term: 'Subtipo', def: 'Un tipo que “es un” otro: una subclase o un tipo que cumple un protocolo/interface.' },
      { term: 'Sustituir', def: 'Usar una implementación en lugar de otra.' },
      { term: 'Cliente', def: 'El código que usa un contrato.' },
      { term: 'Precondición', def: 'Lo que debe ser cierto **antes** de llamar algo (“el monto debe ser positivo”).' },
      { term: 'Postcondición', def: 'Lo que el método garantiza **después** (“el saldo baja exactamente el monto”).' },
      { term: 'Invariante', def: 'Algo que siempre debe ser cierto en un objeto (“el saldo nunca es negativo”).' },
      { term: 'fatalError / TODO()', def: 'Funciones que detienen la app a propósito. Usarlas para “no implementar” parte de un contrato suele violar Liskov.' },
      { term: 'Doble de prueba (mock, fake)', def: 'Una implementación falsa de un contrato para pruebas.' },
    ],
    reading: [
      {
        h: 'La idea simple',
        p: '**Si algo cumple un contrato, debe poder usarse en cualquier lugar donde se espera ese contrato, sin sorpresas.**\n\nPiensa en baterías AA: cualquier marca debe funcionar en tu control remoto. Si una batería “AA” tuviera otro voltaje y quemara el control, cumpliría la **forma** del contrato (el tamaño) pero no su **comportamiento**. Eso es violar Liskov.\n\nBarbara Liskov lo formuló en 1987 y en 1994, junto con Jeannette Wing, lo precisó: los subtipos deben respetar el **comportamiento** esperado del tipo base, no solo sus métodos.',
        example: 'Un chef suplente que cocina con otra receta, o que se niega a hacer postres, rompe al restaurante aunque “sea chef”.',
      },
      {
        h: 'El ejemplo clásico: cuadrado y rectángulo',
        p: 'En geometría, un cuadrado **es un** rectángulo. Pero en código, si `Square` hereda de `Rectangle` y al cambiar el ancho también cambia el alto, un cliente que espera un rectángulo se lleva una sorpresa: pone ancho 5 y alto 4, espera área 20… y obtiene 16.',
        code: {
          swift: String.raw`class Rectangle {
    var width: Double = 0
    var height: Double = 0
    var area: Double { width * height }
}

class Square: Rectangle {
    override var width: Double  { didSet { if height != width { height = width } } }
    override var height: Double { didSet { if width != height { width = height } } }
}

func stretch(_ r: Rectangle) {
    r.width = 5
    r.height = 4
    assert(r.area == 20)   // ❌ Falla con Square: el área es 16
}`,
          kotlin: String.raw`open class Rectangle {
    open var width = 0.0
    open var height = 0.0
    val area get() = width * height
}

class Square : Rectangle() {
    override var width: Double
        get() = super.width
        set(v) { super.width = v; super.height = v }
    override var height: Double
        get() = super.height
        set(v) { super.width = v; super.height = v }
}

fun stretch(r: Rectangle) {
    r.width = 5.0
    r.height = 4.0
    check(r.area == 20.0)   // ❌ Falla con Square: el área es 16
}`,
        },
        tip: 'Lección: “es un” en la vida real no garantiza “es sustituible” en el código. Lo que importa es el **comportamiento** que espera el cliente.',
      },
      {
        h: 'Casos reales en apps',
        p: 'En apps móviles, Liskov se rompe sobre todo con **implementaciones de protocolos/interfaces**:\n\n1. **Implementación que “no soporta” parte del contrato**: un almacenamiento de solo lectura que lanza `fatalError` al guardar.\n2. **Precondiciones más estrictas**: el contrato acepta cualquier texto, pero una implementación truena si llega vacío.\n3. **Postcondiciones más débiles**: el contrato promete devolver resultados ordenados y una implementación no los ordena.\n4. **Errores inesperados**: un repositorio falso de pruebas lanza errores que el real nunca lanza (o al revés), así que las pruebas pasan pero la app falla.',
        code: {
          swift: String.raw`protocol FavoritesStore {
    func all() async throws -> [Product.ID]
    func add(_ id: Product.ID) async throws
}

// ❌ Cumple la forma, pero no el comportamiento: truena al usarlo
struct ReadOnlyFavorites: FavoritesStore {
    func all() async throws -> [Product.ID] { [] }
    func add(_ id: Product.ID) async throws { fatalError("No soportado") }
}`,
          kotlin: String.raw`interface FavoritesStore {
    suspend fun all(): List<ProductId>
    suspend fun add(id: ProductId)
}

// ❌ Cumple la forma, pero no el comportamiento: truena al usarlo
class ReadOnlyFavorites : FavoritesStore {
    override suspend fun all(): List<ProductId> = emptyList()
    override suspend fun add(id: ProductId) = TODO("No soportado")
}`,
        },
      },
      {
        h: 'La solución: contratos honestos',
        p: 'Si una implementación no puede cumplir todo el contrato, **el contrato está mal dividido**. Sepáralo para que cada tipo prometa **solo lo que puede cumplir** (aquí Liskov se une con la Segregación de interfaces). Y documenta el comportamiento esperado: qué errores puede lanzar, si el resultado viene ordenado, qué pasa con valores vacíos.',
        code: {
          swift: String.raw`protocol FavoritesReading {
    /// Devuelve los favoritos ordenados por fecha (más reciente primero).
    func all() async throws -> [Product.ID]
}
protocol FavoritesWriting {
    /// Agrega un favorito. Si ya existe, no hace nada (idempotente).
    func add(_ id: Product.ID) async throws
}

struct RemoteFavorites: FavoritesReading, FavoritesWriting { /* API */ }
struct BundledFavorites: FavoritesReading { /* solo lectura, y lo dice */ }

// El cliente pide solo lo que necesita
struct FavoritesScreenModel {
    let reader: FavoritesReading
}`,
          kotlin: String.raw`interface FavoritesReading {
    /** Devuelve los favoritos ordenados por fecha (más reciente primero). */
    suspend fun all(): List<ProductId>
}
interface FavoritesWriting {
    /** Agrega un favorito. Si ya existe, no hace nada (idempotente). */
    suspend fun add(id: ProductId)
}

class RemoteFavorites : FavoritesReading, FavoritesWriting { /* API */ }
class BundledFavorites : FavoritesReading { /* solo lectura, y lo dice */ }

// El cliente pide solo lo que necesita
class FavoritesScreenModel(private val reader: FavoritesReading)`,
        },
      },
      {
        h: 'Liskov y los dobles de prueba',
        p: 'En Clean Architecture usas mucho **repositorios falsos** en pruebas. Para que las pruebas digan la verdad, el falso debe **comportarse como el real** en lo que importa: mismos errores posibles, mismo orden, mismas reglas (por ejemplo, no duplicar favoritos).\n\nUna técnica útil son las **pruebas de contrato**: una misma batería de pruebas que se ejecuta contra **todas** las implementaciones (la real con un servidor de prueba y la falsa). Si ambas pasan, son sustituibles.',
        code: {
          swift: String.raw`import Testing

// Las mismas reglas para cualquier implementación
func verifyFavoritesContract(_ store: some FavoritesReading & FavoritesWriting) async throws {
    try await store.add("A")
    try await store.add("A")                    // idempotente
    #expect(try await store.all() == ["A"])     // sin duplicados
}

@Test func fakeCumpleElContrato() async throws {
    try await verifyFavoritesContract(InMemoryFavorites())
}`,
          kotlin: String.raw`interface FavoritesStoreRW : FavoritesReading, FavoritesWriting

// Las mismas reglas para cualquier implementación
abstract class FavoritesContractTest {
    abstract fun createStore(): FavoritesStoreRW

    @Test fun addEsIdempotente() = runTest {
        val store = createStore()
        store.add("A"); store.add("A")
        assertEquals(listOf("A"), store.all())
    }
}

class InMemoryFavoritesTest : FavoritesContractTest() {
    override fun createStore() = InMemoryFavorites()
}`,
        },
        deep: 'Formalmente (Liskov y Wing, 1994): un subtipo puede **debilitar precondiciones** (aceptar más) y **fortalecer postcondiciones** (garantizar más), pero nunca al revés; debe preservar los **invariantes** del tipo base y la **regla histórica** (no permitir cambios de estado que el tipo base no permitiría). En Swift, los protocolos no pueden expresar estas reglas en el sistema de tipos, así que se documentan y se verifican con pruebas de contrato. En Kotlin, preferir **composición** sobre herencia (`open class`) reduce muchos riesgos; por eso las clases son `final` por defecto.',
      },
      {
        h: 'Señales de alerta',
        p: '• Implementaciones con `fatalError`, `TODO()`, `throw NotImplemented` o métodos vacíos “porque no aplica”.\n• Clientes que preguntan el tipo concreto: `if repo is CachedRepository { … }`. Si necesitas preguntar, no son sustituibles.\n• Subclases que sobreescriben un método para que **haga menos**.\n• Pruebas que pasan con el falso y fallan en producción.',
        warn: 'Si escribes `if x is TipoConcreto`, detente: el cliente ya no confía en el contrato.',
      },
    ],
    summary: [
      'LSP: cualquier implementación de un contrato debe poder **reemplazar** a otra **sin sorpresas**.',
      'Importa el **comportamiento**, no solo la forma (cuadrado/rectángulo).',
      'Señales: `fatalError`/`TODO()`, preguntar el tipo concreto, subclases que hacen menos.',
      'Solución: contratos honestos y bien divididos (se une con ISP) y **pruebas de contrato**.',
      'Los dobles de prueba también deben cumplir el contrato.',
    ],
    sources: [LISKOV, BOOK, tspl('protocols', 'Protocols'), KT_INTERFACES],
    lessons: [
      {
        title: 'Entender Liskov',
        questions: [
          { t: 'mc', q: '¿Qué exige el principio de Liskov?', opts: ['Poder reemplazar una implementación por otra sin romper al cliente', 'Que todas las clases hereden de una base', 'Que no existan interfaces', 'Que el código sea más corto'], a: 0, ex: 'Las implementaciones deben respetar el comportamiento del contrato.' },
          { t: 'mc', q: '¿Por qué `Square` hereda mal de `Rectangle`?', opts: ['Cambiar el ancho cambia el alto y rompe lo que espera el cliente', 'Porque los cuadrados no tienen área', 'Porque Swift no permite herencia', 'Porque es más lento'], a: 0, ex: 'El cliente espera poder cambiar ancho y alto por separado.' },
          { t: 'mc', q: 'Una implementación que lanza `fatalError` en un método del contrato…', opts: ['Viola Liskov', 'Cumple Liskov', 'Es obligatoria', 'Mejora el rendimiento'], a: 0, ex: 'Cumple la forma pero no el comportamiento.' },
          { t: 'tf', q: 'Si escribes `if repo is CachedRepository`, el cliente ya no confía en el contrato.', a: true, ex: 'Es una señal clara de que las implementaciones no son sustituibles.' },
          { t: 'mc', q: 'Una batería “AA” con otro voltaje que quema el control es una analogía de…', opts: ['Violar Liskov', 'Cumplir OCP', 'Aplicar SRP', 'Inyectar dependencias'], a: 0, ex: 'Cumple el tamaño (forma) pero no el comportamiento.' },
        ],
      },
      {
        title: 'Contratos y pruebas',
        questions: [
          { t: 'mc', q: 'Si una implementación no puede cumplir todo el contrato, ¿qué conviene?', opts: ['Dividir el contrato en otros más pequeños', 'Usar fatalError', 'Dejar el método vacío', 'Preguntar el tipo concreto en el cliente'], a: 0, ex: 'Cada tipo promete solo lo que puede cumplir.' },
          { t: 'mc', q: '¿Qué es una prueba de contrato?', opts: ['La misma batería de pruebas ejecutada contra todas las implementaciones', 'Una prueba de la interfaz gráfica', 'Un contrato legal', 'Una prueba que nunca falla'], a: 0, ex: 'Si todas pasan, son sustituibles.' },
          { t: 'mc', q: 'Según Liskov y Wing, un subtipo puede…', opts: ['Debilitar precondiciones y fortalecer postcondiciones', 'Fortalecer precondiciones', 'Debilitar postcondiciones', 'Ignorar invariantes'], a: 0, ex: 'Puede aceptar más y garantizar más, nunca menos.' },
          { t: 'tf', q: 'Un repositorio falso de pruebas puede comportarse como quiera; solo importa que compile.', a: false, ex: 'Si no se comporta como el real, las pruebas mienten.' },
          { t: 'mc', q: 'El contrato promete favoritos “sin duplicados”. Una implementación los duplica. ¿Qué viola?', opts: ['Una postcondición del contrato (Liskov)', 'Nada', 'SRP', 'OCP'], a: 0, ex: 'Garantiza menos de lo prometido.' },
        ],
      },
    ],
  },

  /* ===================== I · ISP ===================== */
  {
    id: 'ca-isp',
    module: M1,
    title: 'I · Segregación de interfaces',
    subtitle: 'Contratos pequeños, hechos a la medida del cliente',
    icon: '📋',
    color: '#16A34A',
    intro: 'Un contrato gigante obliga a todos a depender de todo. La segregación de interfaces propone contratos **pequeños y enfocados**, pensados desde lo que **necesita cada cliente**. Verás cómo dividir un “servicio que hace de todo” y cómo componer contratos en Swift y Kotlin.',
    glossary: [
      { term: 'Interfaz “gorda” (fat interface)', def: 'Un protocolo o interface con muchos métodos que pocos clientes usan completos.' },
      { term: 'Segregar', def: 'Separar en partes más pequeñas.' },
      { term: 'Composición de protocolos', def: 'Unir varios contratos pequeños en uno: `A & B` en Swift; en Kotlin, una interface que extiende a otras.' },
      { term: 'Rol', def: 'Lo que un cliente necesita de otro: leer, escribir, autenticar… Cada rol puede ser un contrato.' },
      { term: 'Recompilar', def: 'Volver a construir el código. Cuando cambia un contrato, todos los que dependen de él se recompilan y pueden romperse.' },
    ],
    reading: [
      {
        h: 'La idea simple',
        p: '**Ningún cliente debe verse obligado a depender de métodos que no usa.**\n\nPiensa en un **control remoto universal** con 80 botones para usar solo la tele: confuso, fácil de equivocarse y si cambia un botón del aire acondicionado, el manual de todos cambia. Mejor un control **para cada cosa**, o uno con secciones claras.',
        example: 'En un restaurante, el mesero recibe la carta y las comandas; el cocinero, las recetas; el cajero, la lista de precios. Nadie recibe el manual completo del restaurante para hacer su trabajo.',
      },
      {
        h: 'El problema en código: el servicio que hace de todo',
        p: 'Un `UserService` con todo lo relacionado al usuario. La pantalla de perfil solo **lee** el nombre, pero depende de 7 métodos. Para probarla tienes que crear un falso que implemente **los 7**, y cualquier cambio en `deleteAccount` afecta a la pantalla de perfil aunque no lo use.',
        code: {
          swift: String.raw`// ❌ Interfaz "gorda"
protocol UserService {
    func login(email: String, password: String) async throws -> User
    func logout() async
    func currentUser() async -> User?
    func updateProfile(_ user: User) async throws
    func changePassword(old: String, new: String) async throws
    func deleteAccount() async throws
    func orders() async throws -> [Order]
}

// La pantalla de perfil solo necesita currentUser()…
// …pero su falso para pruebas debe implementar los 7 métodos.`,
          kotlin: String.raw`// ❌ Interfaz "gorda"
interface UserService {
    suspend fun login(email: String, password: String): User
    suspend fun logout()
    suspend fun currentUser(): User?
    suspend fun updateProfile(user: User)
    suspend fun changePassword(old: String, new: String)
    suspend fun deleteAccount()
    suspend fun orders(): List<Order>
}

// La pantalla de perfil solo necesita currentUser()…
// …pero su falso para pruebas debe implementar los 7 métodos.`,
        },
      },
      {
        h: 'La solución: un contrato por rol',
        p: 'Dividimos según **lo que necesita cada cliente**: autenticación, lectura de sesión, edición de perfil y pedidos. Una misma clase concreta puede cumplir varios contratos, pero cada cliente **solo ve el suyo**.',
        code: {
          swift: String.raw`protocol Authenticating {
    func login(email: String, password: String) async throws -> User
    func logout() async
}
protocol CurrentUserProviding {
    func currentUser() async -> User?
}
protocol ProfileEditing {
    func updateProfile(_ user: User) async throws
    func changePassword(old: String, new: String) async throws
}
protocol OrdersLoading {
    func orders() async throws -> [Order]
}

// Una implementación puede cumplir varios…
final class RemoteUserService: Authenticating, CurrentUserProviding, ProfileEditing { /* … */ }

// …y cada cliente pide solo lo suyo
struct ProfileHeaderModel { let users: CurrentUserProviding }

// Si alguien necesita dos roles, se componen
typealias AccountManaging = CurrentUserProviding & ProfileEditing`,
          kotlin: String.raw`interface Authenticating {
    suspend fun login(email: String, password: String): User
    suspend fun logout()
}
interface CurrentUserProviding {
    suspend fun currentUser(): User?
}
interface ProfileEditing {
    suspend fun updateProfile(user: User)
    suspend fun changePassword(old: String, new: String)
}
interface OrdersLoading {
    suspend fun orders(): List<Order>
}

// Una implementación puede cumplir varios…
class RemoteUserService : Authenticating, CurrentUserProviding, ProfileEditing { /* … */ }

// …y cada cliente pide solo lo suyo
class ProfileHeaderModel(private val users: CurrentUserProviding)

// Si alguien necesita dos roles, se componen
interface AccountManaging : CurrentUserProviding, ProfileEditing`,
        },
        after: 'El falso para probar `ProfileHeaderModel` ahora implementa **un solo método**.',
      },
      {
        h: 'ISP en Clean Architecture',
        p: 'En Clean Architecture, los **puertos** que define el dominio suelen ser pequeños y orientados a **casos de uso**: `LoginUseCase` depende de `AuthRepository` (iniciar sesión) y `SessionStore` (guardar el token), no de un “servicio de usuario” gigante. Así cada caso de uso declara exactamente lo que necesita y nada más.\n\nVerás esto en el proyecto final del login.',
        tip: 'Diseña los contratos **desde el cliente**: “¿qué necesita esta pantalla o este caso de uso?”, no desde la implementación: “¿qué sabe hacer mi API?”.',
      },
      {
        h: 'Cuándo NO exagerar',
        p: 'Dividir no es fragmentar sin sentido. Un protocolo de **un método por archivo** para cada cosa hace el código difícil de navegar. Si **todos** los clientes usan siempre los mismos métodos juntos, un solo contrato está bien.',
        warn: 'Señal de exceso: contratos que nadie implementa por separado y que siempre aparecen juntos (`A & B & C & D`). Probablemente eran uno solo.',
        deep: 'Martin derivó el ISP de un caso real en Xerox: una clase `Job` gigante hacía que cualquier cambio obligara a recompilar y redesplegar todos los módulos. En lenguajes con compilación por módulos (Swift, Kotlin), depender de una interfaz gorda acopla los **ciclos de compilación** y de despliegue. A nivel de componentes, el equivalente es el **Common Reuse Principle (CRP)**: no obligues a los usuarios de un paquete a depender de cosas que no usan.',
      },
    ],
    summary: [
      'ISP: ningún cliente debe depender de métodos que **no usa**.',
      'Síntoma: interfaces “gordas” y falsos de prueba con métodos vacíos.',
      'Solución: un contrato por **rol**, diseñado desde el cliente; compón con `A & B` (Swift) o herencia de interfaces (Kotlin).',
      'En Clean Architecture, los puertos del dominio son pequeños y orientados a casos de uso.',
    ],
    sources: [BOOK, SOLID_2020, tspl('protocols', 'Protocols'), KT_INTERFACES],
    lessons: [
      {
        title: 'Entender el ISP',
        questions: [
          { t: 'mc', q: '¿Qué dice la segregación de interfaces?', opts: ['Ningún cliente debe depender de métodos que no usa', 'Todas las interfaces deben tener 10 métodos', 'No se deben usar interfaces', 'Cada clase debe tener una interfaz'], a: 0, ex: 'Contratos pequeños, hechos a la medida del cliente.' },
          { t: 'mc', q: 'La pantalla de perfil solo lee el usuario, pero depende de un `UserService` de 7 métodos. ¿Qué problema hay?', opts: ['Su falso de prueba debe implementar 7 métodos y le afectan cambios ajenos', 'Ninguno', 'La pantalla es más rápida', 'No compila'], a: 0, ex: 'Depende de mucho más de lo que necesita.' },
          { t: 'mc', q: '¿Desde dónde conviene diseñar un contrato?', opts: ['Desde lo que necesita el cliente', 'Desde todo lo que sabe hacer la API', 'Desde la base de datos', 'Desde el diseño gráfico'], a: 0, ex: 'Así cada cliente recibe solo lo necesario.' },
          { t: 'tf', q: 'Una misma clase concreta puede cumplir varios contratos pequeños.', a: true, ex: 'RemoteUserService cumple Authenticating, CurrentUserProviding y ProfileEditing.' },
          { t: 'mc', q: 'Un control remoto con 80 botones para usar solo la tele es una analogía de…', opts: ['Una interfaz gorda', 'Un buen contrato', 'Liskov', 'Una prueba'], a: 0, ex: 'Obliga a depender de muchas cosas que no usas.' },
        ],
      },
      {
        title: 'Componer contratos',
        questions: [
          { t: 'fill', q: 'Compón dos protocolos en Swift.', code: 'typealias AccountManaging = CurrentUserProviding ___ ProfileEditing', opts: ['&', '|', '+', 'and'], a: '&', ex: '`A & B` crea un tipo que exige ambos protocolos.' },
          { t: 'mc', q: 'En Kotlin, ¿cómo se compone una interfaz a partir de otras?', opts: ['interface AccountManaging : CurrentUserProviding, ProfileEditing', 'typealias A = B & C', 'class A extends B', 'protocol A: B'], a: 0, ex: 'Una interface puede extender varias.' },
          { t: 'mc', q: '¿Cuál es una señal de exceso de segregación?', opts: ['Contratos que siempre aparecen juntos y nadie implementa por separado', 'Un contrato con 2 métodos', 'Tener pruebas', 'Usar composición'], a: 0, ex: 'Probablemente eran un solo contrato.' },
          { t: 'mc', q: '¿Cómo se llama el ISP a nivel de paquetes?', opts: ['Common Reuse Principle (CRP)', 'Open/Closed', 'Acyclic Dependencies', 'YAGNI'], a: 0, ex: 'No obligues a depender de lo que no se usa.' },
          { t: 'tf', q: 'En Clean Architecture, un caso de uso de login debería depender de un servicio gigante con todo lo del usuario.', a: false, ex: 'Depende solo de los puertos que necesita: AuthRepository y SessionStore.' },
        ],
      },
    ],
  },

  /* ===================== D · DIP ===================== */
  {
    id: 'ca-dip',
    module: M1,
    title: 'D · Inversión de dependencias',
    subtitle: 'Las reglas no dependen de los detalles',
    icon: '🔌',
    color: '#7C3AED',
    intro: 'El principio más importante para Clean Architecture. Dice que el código de **alto nivel** (las reglas del negocio) no debe depender del código de **bajo nivel** (red, base de datos, UI): ambos dependen de **contratos**, y el contrato le pertenece a las reglas. Verás qué se “invierte” exactamente y cómo se conecta todo.',
    glossary: [
      { term: 'Alto nivel', def: 'El código que expresa **qué** hace el negocio: reglas y casos de uso.' },
      { term: 'Bajo nivel', def: 'El código que dice **cómo** se hace técnicamente: llamadas HTTP, SQL, archivos, SDKs.' },
      { term: 'Abstracción', def: 'Un contrato (protocolo/interface) sin detalles técnicos.' },
      { term: 'Implementación concreta', def: 'El código real que cumple el contrato usando una tecnología.' },
      { term: 'Inversión', def: 'Cambiar la dirección de la dependencia: en vez de que las reglas apunten a la red, la red apunta al contrato de las reglas.' },
      { term: 'Inyección de dependencias (DI)', def: 'Técnica para entregar la implementación concreta desde afuera. Es la herramienta para aplicar DIP, no el principio mismo.' },
      { term: 'Composition root', def: 'El único lugar donde se crean las piezas concretas y se conectan.' },
      { term: 'Singleton', def: 'Un objeto único global (`.shared`). Usarlo directamente desde las reglas crea dependencias ocultas.' },
    ],
    reading: [
      {
        h: 'La idea simple',
        p: '**Las reglas importantes no deben depender de los detalles técnicos; ambos deben depender de un contrato.**\n\nPiensa en un **enchufe de pared**: tu casa (lo importante) define el estándar del enchufe. Los aparatos (detalles) se adaptan a ese estándar. La casa no tiene un cable soldado directamente a tu licuadora: si lo tuviera, cambiar de licuadora implicaría abrir la pared.',
        example: 'Un restaurante pide “10 kg de tomate de primera” (contrato). No depende de un proveedor específico: cualquier proveedor que cumpla el pedido sirve, y cambiar de proveedor no cambia las recetas.',
      },
      {
        h: 'Las dos partes del principio',
        p: 'Martin lo formula en dos frases:\n\n1. Los módulos de **alto nivel** no deben depender de los de **bajo nivel**. Ambos deben depender de **abstracciones**.\n2. Las abstracciones no deben depender de los detalles. Los **detalles** deben depender de las abstracciones.\n\nEn una app: el caso de uso “Ver mis pedidos” (alto nivel) no debe conocer `URLSession`, Retrofit, Core Data ni Room (bajo nivel). Debe conocer solo un contrato `OrdersRepository`. Y ese contrato no debe hablar de JSON, HTTP ni tablas.',
      },
      {
        h: 'El problema en código',
        p: 'El caso de uso crea su propio cliente de red. Consecuencias: no se puede probar sin internet, cambiar de API obliga a tocar las reglas, y el dominio queda “contaminado” con detalles de HTTP.',
        code: {
          swift: String.raw`// ❌ Alto nivel depende de bajo nivel
struct GetOrdersUseCase {
    func execute(userID: String) async throws -> [Order] {
        let url = URL(string: "https://api.app.com/users/" + userID + "/orders")!
        let (data, _) = try await URLSession.shared.data(from: url)   // detalle técnico
        return try JSONDecoder().decode([Order].self, from: data)     // formato del backend
            .filter { $0.status != .cancelled }                       // regla del negocio
    }
}`,
          kotlin: String.raw`// ❌ Alto nivel depende de bajo nivel
class GetOrdersUseCase {
    private val api = Retrofit.Builder()
        .baseUrl("https://api.app.com/").build()
        .create(OrdersApi::class.java)                                 // detalle técnico

    suspend fun execute(userId: String): List<Order> =
        api.orders(userId)                                             // formato del backend
            .filter { it.status != Status.CANCELLED }                  // regla del negocio
}`,
        },
      },
      {
        h: 'La solución: invertir la flecha',
        p: 'El **dominio define el contrato** que necesita (`OrdersRepository`) con sus propios tipos. La capa de datos lo **implementa**. El caso de uso recibe el contrato por su constructor.\n\n¿Qué se invierte? Antes: `UseCase → URLSession`. Ahora: `UseCase → OrdersRepository ← RemoteOrdersRepository`. La flecha del código de datos **apunta hacia el dominio**, aunque en ejecución el caso de uso termine llamando a la red.',
        diagram: {
          kind: 'compare',
          left: '❌ Antes',
          right: '✅ Después',
          rows: [
            ['UseCase → URLSession / Retrofit', 'UseCase → OrdersRepository (contrato del dominio)'],
            ['El dominio conoce HTTP y JSON', 'RemoteOrdersRepository → OrdersRepository'],
            ['Probar = tener internet', 'Probar = usar un repositorio falso'],
          ],
          caption: 'El código de datos depende del dominio, no al revés.',
        },
        code: {
          swift: String.raw`// 🟥 Dominio: define el contrato con sus propios tipos
protocol OrdersRepository {
    func orders(for userID: User.ID) async throws -> [Order]
}

struct GetOrdersUseCase {
    let repository: OrdersRepository            // depende del contrato
    func execute(userID: User.ID) async throws -> [Order] {
        try await repository.orders(for: userID)
            .filter { $0.status != .cancelled }  // solo la regla del negocio
    }
}

// 🟦 Datos: implementa el contrato con la tecnología que quiera
struct RemoteOrdersRepository: OrdersRepository {
    let session: URLSession
    func orders(for userID: User.ID) async throws -> [Order] {
        let url = URL(string: "https://api.app.com/users/" + userID + "/orders")!
        let (data, _) = try await session.data(from: url)
        return try JSONDecoder().decode([OrderDTO].self, from: data).map { $0.toDomain() }
    }
}`,
          kotlin: String.raw`// 🟥 Dominio: define el contrato con sus propios tipos
interface OrdersRepository {
    suspend fun orders(userId: UserId): List<Order>
}

class GetOrdersUseCase(private val repository: OrdersRepository) {  // depende del contrato
    suspend operator fun invoke(userId: UserId): List<Order> =
        repository.orders(userId)
            .filter { it.status != Status.CANCELLED }                 // solo la regla del negocio
}

// 🟦 Datos: implementa el contrato con la tecnología que quiera
class RemoteOrdersRepository(private val api: OrdersApi) : OrdersRepository {
    override suspend fun orders(userId: UserId): List<Order> =
        api.orders(userId.value).map { it.toDomain() }
}`,
        },
      },
      {
        h: 'Quién crea las piezas: inyección y composition root',
        p: 'Si el caso de uso ya no crea su repositorio, ¿quién lo hace? Un único lugar al arrancar la app: el **composition root**. Ahí se eligen las implementaciones concretas y se **inyectan**. En pruebas, inyectas un falso.\n\nNo confundas: **DIP** es el principio (depende de abstracciones); la **inyección de dependencias** es la técnica para entregar las implementaciones; un **contenedor** (Hilt, Koin, Factory) es una herramienta opcional para automatizarla.',
        code: {
          swift: String.raw`// App: el único lugar que conoce las piezas concretas
@main
struct ShopApp: App {
    let getOrders = GetOrdersUseCase(
        repository: RemoteOrdersRepository(session: .shared)
    )
    var body: some Scene {
        WindowGroup { OrdersView(model: OrdersViewModel(getOrders: getOrders)) }
    }
}

// Prueba: el mismo caso de uso con un falso
struct FakeOrders: OrdersRepository {
    var stub: [Order] = []
    func orders(for userID: User.ID) async throws -> [Order] { stub }
}`,
          kotlin: String.raw`// App: el único lugar que conoce las piezas concretas
class AppContainer {
    private val api: OrdersApi = Retrofit.Builder()
        .baseUrl("https://api.app.com/")
        .addConverterFactory(Json.asConverterFactory("application/json".toMediaType()))
        .build().create(OrdersApi::class.java)

    val getOrders = GetOrdersUseCase(RemoteOrdersRepository(api))
}

// Prueba: el mismo caso de uso con un falso
class FakeOrders(var stub: List<Order> = emptyList()) : OrdersRepository {
    override suspend fun orders(userId: UserId) = stub
}`,
        },
      },
      {
        h: 'Señales de alerta y cuándo no exagerar',
        p: 'Señales de que se rompe DIP:\n\n• Las reglas del negocio importan `UIKit`, `SwiftUI`, `android.*`, `Retrofit`, `Room` o `CoreData`.\n• Se usan **singletons** directamente dentro de las reglas: `URLSession.shared`, `UserDefaults.standard`, `Analytics.shared`.\n• Para probar un caso de uso necesitas red, base de datos o un dispositivo.\n\nCuándo no exagerar: no necesitas un contrato para cosas **estables y puras** del lenguaje (`String`, `Date`, `Decimal`, colecciones). DIP se aplica en las fronteras con lo **volátil**: red, almacenamiento, servicios externos, frameworks.',
        warn: 'Error común: el contrato vive en la capa de datos (`Data/OrdersRepository`) y el dominio lo importa. Entonces el dominio sigue dependiendo de datos. **El contrato le pertenece a quien lo usa**: al dominio.',
        deep: 'DIP es lo que permite la **regla de dependencia** de Clean Architecture: el **flujo de control** va del caso de uso hacia la red (hacia afuera), pero la **dependencia de código fuente** apunta hacia adentro gracias al contrato. Martin lo describe como cruzar los límites “contra” el flujo de control. A nivel de componentes corresponde a los principios **SDP** (depender en la dirección de la estabilidad) y **SAP** (los componentes estables deben ser abstractos). En Swift, `some Protocol` (genéricos) permite DIP sin el costo de existenciales `any`; en Kotlin, las `interface` y la inyección por constructor son el estándar, con Hilt/Koin como contenedores habituales en Android.',
      },
    ],
    summary: [
      'DIP: alto nivel y bajo nivel dependen de **abstracciones**; los detalles dependen de ellas.',
      'El **contrato le pertenece al dominio**, con tipos del dominio.',
      'Se “invierte” la dirección del código: datos → dominio, aunque en ejecución el dominio llame a datos.',
      'La **inyección** entrega las implementaciones; el **composition root** las crea.',
      'Aplícalo en las fronteras con lo volátil: red, almacenamiento, servicios externos, frameworks.',
    ],
    sources: [BOOK, SOLID_2020, link('Martin Fowler · Inversion of Control Containers and the Dependency Injection pattern', 'https://martinfowler.com/articles/injection.html')],
    lessons: [
      {
        title: 'Entender la inversión',
        questions: [
          { t: 'mc', q: 'Según DIP, ¿de qué deben depender los módulos de alto nivel?', opts: ['De abstracciones', 'De la red directamente', 'De la base de datos', 'De la interfaz gráfica'], a: 0, ex: 'Ambos niveles dependen de contratos.' },
          { t: 'mc', q: '¿Cuál es código de **alto nivel**?', opts: ['El caso de uso “Ver mis pedidos”', 'Una llamada HTTP con URLSession', 'Una consulta SQL', 'Un archivo JSON'], a: 0, ex: 'Expresa qué hace el negocio.' },
          { t: 'mc', q: '¿Dónde debe vivir el protocolo `OrdersRepository`?', opts: ['En el dominio', 'En la capa de datos', 'En la vista', 'En el servidor'], a: 0, ex: 'El contrato le pertenece a quien lo usa.' },
          { t: 'mc', q: '¿Qué se “invierte” en la inversión de dependencias?', opts: ['La dirección de la dependencia del código: datos apunta al dominio', 'El orden de las líneas', 'Los colores de la app', 'El flujo de ejecución'], a: 0, ex: 'En ejecución el dominio llama a datos, pero el código de datos depende del contrato del dominio.' },
          { t: 'tf', q: 'Usar `URLSession.shared` directamente dentro de un caso de uso viola DIP.', a: true, ex: 'Es un detalle técnico escondido dentro de las reglas.' },
        ],
      },
      {
        title: 'Conectar las piezas',
        questions: [
          { t: 'mc', q: '¿Qué es el composition root?', opts: ['El único lugar donde se crean y conectan las piezas concretas', 'La carpeta raíz del proyecto', 'La primera pantalla', 'El servidor principal'], a: 0, ex: 'Normalmente al arrancar la app.' },
          { t: 'mc', q: '¿Cuál es la diferencia entre DIP e inyección de dependencias?', opts: ['DIP es el principio; la inyección es la técnica para aplicarlo', 'Son lo mismo', 'La inyección es un framework de Apple', 'DIP solo existe en Kotlin'], a: 0, ex: 'Un contenedor como Hilt es una herramienta opcional.' },
          { t: 'mc', q: '¿Necesitas un contrato para `String` o `Date`?', opts: ['No: son estables y puros', 'Sí, siempre', 'Solo en Swift', 'Solo en pruebas'], a: 0, ex: 'DIP se aplica en las fronteras con lo volátil.' },
          { t: 'fill', q: 'Completa: el caso de uso recibe el contrato por su constructor.', code: 'class GetOrdersUseCase(private val repository: ___)', opts: ['OrdersRepository', 'RemoteOrdersRepository', 'Retrofit', 'OrdersApi'], a: 'OrdersRepository', ex: 'Depende del contrato, no de la implementación.' },
          { t: 'tf', q: 'DIP es lo que permite la regla de dependencia de Clean Architecture.', a: true, ex: 'Permite que el código apunte hacia adentro aunque el control vaya hacia afuera.' },
        ],
      },
    ],
  },
]
