// Clean Architecture · Módulo 5: Proyecto final — un login completo, paso a paso.
// Mismo proyecto en Swift (iOS, SwiftUI) y Kotlin (Android, Jetpack Compose), con pestañas.
// Orden de construcción: plan → dominio → datos → presentación → conexión y pruebas.
import { apple, android, link } from '../sources.js'

const M5 = 'Módulo 5 · Proyecto final: Login completo'
const CA = link('Clean Coder Blog · The Clean Architecture (2012)', 'https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html')
const ANDROID_ARCH = android('topic/architecture', 'Guide to app architecture')
const OWASP_MOBILE = link('OWASP · Mobile Application Security (MASVS)', 'https://mas.owasp.org/MASVS/')

export const cleanLogin = [
  /* ===================== 5.1 EL PLAN ===================== */
  {
    id: 'ca-login-plan',
    module: M5,
    title: 'Login 1 · El plan',
    subtitle: 'Requisitos, casos de uso, capas y carpetas',
    icon: '🗺️',
    color: '#0EA5A4',
    intro: 'Vamos a construir **una pantalla de inicio de sesión completa** con Clean Architecture, en **Swift (iOS)** y **Kotlin (Android)**. Es el ejemplo ideal porque toca todo: reglas de validación, red, almacenamiento seguro, estados de pantalla, navegación y pruebas. En esta primera parte **no escribimos código todavía**: hacemos el plan, como haría un equipo profesional.',
    glossary: [
      { term: 'Login (inicio de sesión)', def: 'Proceso en el que una persona demuestra quién es (correo + contraseña) para entrar a su cuenta.' },
      { term: 'Requisito', def: 'Algo que la app debe hacer o cumplir, definido por el negocio.' },
      { term: 'Token de acceso', def: 'Una “credencial temporal” que el servidor entrega al iniciar sesión. La app la envía en cada petición para demostrar que ya inició sesión, sin mandar la contraseña otra vez.' },
      { term: 'Sesión', def: 'El periodo en el que la persona está “dentro”: el usuario + su token + cuándo expira.' },
      { term: 'Endpoint', def: 'Una dirección del servidor que hace una tarea, como `POST /auth/login`.' },
      { term: 'Keychain / Keystore', def: 'Almacenes seguros del sistema (iOS y Android) para guardar secretos como tokens.' },
      { term: 'Caso de uso', def: 'Una acción concreta que la persona quiere lograr: “Iniciar sesión”, “Cerrar sesión”.' },
      { term: 'Feature', def: 'Una funcionalidad completa de la app, como el login.' },
    ],
    reading: [
      {
        h: 'Requisitos del negocio',
        p: 'Antes de programar, escribimos **qué** debe pasar (no cómo). Estos son los requisitos de nuestro login:\n\n1. La persona escribe **correo** y **contraseña**.\n2. El correo debe tener un formato válido y la contraseña **al menos 8 caracteres**. Si no, se avisa **sin llamar al servidor**.\n3. Al tocar “Entrar”, se envían al servidor. Mientras espera, se muestra un indicador de carga y el botón se desactiva.\n4. Si son correctos, el servidor responde con el **usuario** y un **token** que expira. La app guarda la sesión **de forma segura** y muestra la pantalla de inicio.\n5. Si son incorrectos: “Correo o contraseña incorrectos”. Si la cuenta está bloqueada: un mensaje específico. Si no hay internet: “Revisa tu conexión”.\n6. Al abrir la app, si hay una sesión guardada **y no ha expirado**, entra directo.\n7. “Cerrar sesión” borra la sesión y vuelve al login.',
        tip: 'Fíjate que los requisitos hablan del **negocio** (correo válido, sesión que expira), no de tecnología (JSON, Keychain). Esa separación es exactamente la que haremos en el código.',
      },
      {
        h: 'De requisitos a casos de uso y reglas',
        p: 'De los requisitos salen las piezas del **dominio** (el corazón):\n\n• **Reglas / entidades**: un `Email` válido, una `Password` de al menos 8 caracteres, un `User`, una `Session` que sabe si **expiró**.\n• **Errores del negocio**: correo inválido, contraseña muy corta, credenciales incorrectas, cuenta bloqueada, sin conexión.\n• **Casos de uso**: `LoginUseCase` (iniciar sesión), `RestoreSessionUseCase` (recuperar la sesión al abrir) y `LogoutUseCase` (cerrar sesión).\n• **Puertos** (contratos que el dominio necesita del exterior): `AuthRepository` (hablar con el servidor) y `SessionStore` (guardar la sesión).',
        diagram: {
          kind: 'compare',
          left: '📋 Requisito',
          right: '🧩 Pieza del dominio',
          rows: [
            ['Correo con formato válido', '`Email` (valida al crearse)'],
            ['Contraseña de 8+ caracteres', '`Password` (valida al crearse)'],
            ['Sesión que expira', '`Session.isExpired(at:)`'],
            ['Iniciar / recuperar / cerrar sesión', '`LoginUseCase`, `RestoreSessionUseCase`, `LogoutUseCase`'],
            ['Hablar con el servidor', 'Puerto `AuthRepository`'],
            ['Guardar la sesión segura', 'Puerto `SessionStore`'],
          ],
        },
      },
      {
        h: 'Las capas del login',
        p: 'Usamos las tres capas del curso. Las flechas indican **quién conoce a quién**: todo apunta al dominio.\n\n• 🟥 **Dominio**: entidades, errores, puertos y casos de uso. Swift / Kotlin puro: **sin** SwiftUI, Compose, URLSession, Retrofit ni Keychain.\n• 🟦 **Datos**: DTOs (el formato JSON del servidor), el cliente de la API, el almacenamiento seguro y los repositorios que **implementan** los puertos.\n• 🟩 **Presentación**: el estado de la pantalla, el ViewModel y la vista (SwiftUI / Compose).\n• ⬜ **App**: el *composition root* que crea y conecta todo.',
        diagram: {
          kind: 'flow',
          steps: [
            { icon: '🟩', t: 'Presentación', d: 'LoginView · LoginViewModel', c: '#16A34A' },
            { icon: '🟥', t: 'Dominio', d: 'LoginUseCase · Email · Session · puertos', c: '#DC2626' },
            { icon: '🟦', t: 'Datos', d: 'RemoteAuthRepository · AuthAPI · SecureSessionStore', c: '#2563EB' },
          ],
          arrows: ['usa →', '← implementa'],
          caption: 'Presentación usa el dominio; Datos implementa sus puertos. El dominio no conoce a ninguno.',
        },
      },
      {
        h: 'La estructura de carpetas',
        p: 'Organizamos por **feature** (`Auth`) y dentro por capa. Al abrir el proyecto se ve de inmediato que la app tiene un login (“arquitectura que grita”). En proyectos grandes, cada capa puede ser un **módulo** separado para que el compilador impida romper la regla de dependencia.',
        code: {
          swift: String.raw`Auth/
├── Domain/
│   ├── Email.swift, Password.swift
│   ├── User.swift, Session.swift
│   ├── AuthError.swift
│   ├── AuthRepository.swift        // puerto
│   ├── SessionStore.swift          // puerto
│   └── LoginUseCase.swift, RestoreSessionUseCase.swift, LogoutUseCase.swift
├── Data/
│   ├── LoginDTOs.swift             // JSON del servidor
│   ├── AuthAPI.swift               // URLSession
│   ├── RemoteAuthRepository.swift  // implementa AuthRepository
│   └── KeychainSessionStore.swift  // implementa SessionStore
├── Presentation/
│   ├── LoginViewModel.swift
│   └── LoginView.swift
└── App/
    ├── AppContainer.swift          // composition root
    └── RootView.swift              // login o inicio según la sesión`,
          kotlin: String.raw`auth/
├── domain/
│   ├── Email.kt, Password.kt
│   ├── User.kt, Session.kt
│   ├── AuthError.kt
│   ├── AuthRepository.kt           // puerto
│   ├── SessionStore.kt             // puerto
│   └── LoginUseCase.kt, RestoreSessionUseCase.kt, LogoutUseCase.kt
├── data/
│   ├── LoginDtos.kt                // JSON del servidor
│   ├── AuthApi.kt                  // Retrofit
│   ├── RemoteAuthRepository.kt     // implementa AuthRepository
│   └── EncryptedSessionStore.kt    // implementa SessionStore
├── presentation/
│   ├── LoginViewModel.kt
│   └── LoginScreen.kt
└── app/
    ├── AppContainer.kt             // composition root
    └── RootScreen.kt               // login o inicio según la sesión`,
        },
      },
      {
        h: 'El viaje completo de un “Entrar”',
        p: 'Así viajará la información cuando la persona toque “Entrar”. Tenlo a la mano: en cada lectura construiremos una parte de este viaje.\n\n1. **LoginView** avisa al **LoginViewModel**: “tocaron Entrar”.\n2. El ViewModel muestra “cargando” y llama a **LoginUseCase** con el texto escrito.\n3. El caso de uso crea `Email` y `Password` (si no son válidos, termina ahí con un error del negocio).\n4. Llama al puerto **AuthRepository** → la implementación **RemoteAuthRepository** usa **AuthAPI** para hacer `POST /auth/login` con un **DTO**.\n5. El servidor responde JSON → se convierte en DTO → el **mapper** lo convierte en `Session` del dominio. Los errores HTTP se traducen a `AuthError`.\n6. El caso de uso guarda la sesión con el puerto **SessionStore** (Keychain / almacenamiento cifrado).\n7. El ViewModel recibe la `Session` y avisa que el login fue exitoso; si hubo error, lo traduce a un mensaje en español.\n8. **RootView** cambia a la pantalla de inicio.',
        diagram: {
          kind: 'flow',
          dir: 'col',
          steps: [
            { icon: '👆', t: 'LoginView', d: 'toque en “Entrar”', c: '#16A34A' },
            { icon: '🧠', t: 'LoginViewModel', d: 'estado: cargando', c: '#16A34A' },
            { icon: '📜', t: 'LoginUseCase', d: 'valida y coordina', c: '#DC2626' },
            { icon: '🌐', t: 'RemoteAuthRepository + AuthAPI', d: 'POST /auth/login', c: '#2563EB' },
            { icon: '🔐', t: 'SessionStore', d: 'guarda la sesión', c: '#2563EB' },
            { icon: '🏠', t: 'RootView', d: 'muestra el inicio', c: '#6B7280' },
          ],
          caption: 'De la pantalla al servidor y de regreso.',
        },
      },
    ],
    summary: [
      'Primero **requisitos**, luego **casos de uso y reglas**, luego código.',
      'Dominio: `Email`, `Password`, `User`, `Session`, `AuthError`, puertos y 3 casos de uso.',
      'Datos implementa los puertos (API + almacenamiento seguro); Presentación usa los casos de uso.',
      'Carpetas por feature y capa; construimos **de adentro hacia afuera**.',
    ],
    sources: [CA, ANDROID_ARCH, OWASP_MOBILE],
    lessons: [
      {
        title: 'Del requisito al diseño',
        questions: [
          { t: 'mc', q: '“La contraseña debe tener al menos 8 caracteres” es…', opts: ['Una regla del dominio', 'Un detalle de la vista', 'Un detalle del servidor', 'Un estilo visual'], a: 0, ex: 'Es del negocio; vive en `Password`.' },
          { t: 'mc', q: '¿Qué es un token de acceso?', opts: ['Una credencial temporal que demuestra que ya iniciaste sesión', 'La contraseña cifrada', 'Un botón', 'Un color'], a: 0, ex: 'Se envía en cada petición en lugar de la contraseña.' },
          { t: 'mc', q: '¿Qué capa define el puerto `SessionStore`?', opts: ['Dominio', 'Datos', 'Presentación', 'App'], a: 0, ex: 'El dominio define lo que necesita; Datos lo implementa.' },
          { t: 'mc', q: '¿Cuál de estos NO debe importar el dominio?', opts: ['URLSession / Retrofit', 'Foundation básica / kotlin stdlib', 'Sus propios tipos', 'Sus errores'], a: 0, ex: 'La red es un detalle.' },
          { t: 'tf', q: 'Si el correo no tiene formato válido, la app debe avisar sin llamar al servidor.', a: true, ex: 'La regla vive en el dominio y se aplica antes de la red.' },
        ],
      },
      {
        title: 'Capas y flujo',
        questions: [
          { t: 'order', q: 'Ordena el viaje de un “Entrar”.', lines: ['La vista avisa al ViewModel', 'El caso de uso valida correo y contraseña', 'El repositorio llama a la API', 'Se guarda la sesión', 'Se muestra el inicio'], ex: 'Pantalla → dominio → datos → dominio → pantalla.' },
          { t: 'mc', q: '¿En qué orden construimos el login?', opts: ['Dominio → Datos → Presentación → Conexión', 'Vista → Servidor → Dominio', 'Base de datos → Vista', 'Al azar'], a: 0, ex: 'De adentro hacia afuera: el dominio se puede probar sin nada más.' },
          { t: 'mc', q: '¿Quién traduce un error HTTP 401 a `AuthError.invalidCredentials`?', opts: ['La capa de datos', 'La vista', 'El dominio', 'El servidor'], a: 0, ex: 'Datos traduce lo técnico al idioma del dominio.' },
          { t: 'mc', q: '¿Quién convierte `AuthError` en “Correo o contraseña incorrectos”?', opts: ['Presentación (el ViewModel)', 'El dominio', 'La API', 'El Keychain'], a: 0, ex: 'Los textos para la persona son responsabilidad de presentación.' },
          { t: 'tf', q: 'Organizar las carpetas por feature (Auth/) ayuda a que la arquitectura “grite” su propósito.', a: true, ex: 'Se ve de inmediato qué hace la app.' },
        ],
      },
    ],
  },

  /* ===================== 5.2 DOMINIO ===================== */
  {
    id: 'ca-login-domain',
    module: M5,
    title: 'Login 2 · El dominio',
    subtitle: 'Valores, entidades, errores, puertos y casos de uso',
    icon: '🟥',
    color: '#DC2626',
    intro: 'Empezamos por el **corazón**: las reglas del login. Todo este código es **Swift y Kotlin puro**: no hay pantallas, ni internet, ni base de datos. Por eso lo podremos probar en milisegundos. Cada paso es un archivo.',
    glossary: [
      { term: 'Objeto de valor (value object)', def: 'Un tipo pequeño que representa un valor del negocio y **garantiza** que siempre es válido. Si existe un `Email`, es un correo válido.' },
      { term: 'Entidad', def: 'Un objeto del negocio con identidad propia (un `User` con su id) y sus reglas.' },
      { term: 'Invariante', def: 'Una regla que siempre debe cumplirse: “un `Email` siempre tiene formato válido”.' },
      { term: 'Inicializador que falla (throwing init) / factory', def: 'Una forma de crear un objeto que **rechaza** datos inválidos lanzando un error.' },
      { term: 'enum / sealed class de errores', def: 'Un tipo con todos los errores posibles del negocio, con nombres claros.' },
      { term: 'Puerto', def: 'Un contrato (protocolo / interface) que el dominio define para pedir algo al exterior.' },
      { term: 'Reloj inyectado (Clock)', def: 'En lugar de pedir la hora directamente, el dominio la recibe; así las pruebas pueden fijar la hora.' },
      { term: 'Sendable', def: 'En Swift, marca tipos seguros para usarse desde varias tareas concurrentes.' },
      { term: 'value class (Kotlin)', def: 'Una clase que envuelve un solo valor sin costo extra en memoria; ideal para objetos de valor.' },
    ],
    reading: [
      {
        h: 'Paso 1 · Email y Password: valores que se validan solos',
        p: 'En lugar de pasar `String` por toda la app y validar en muchos lugares, creamos **objetos de valor**. La validación ocurre **una sola vez, al crearlos**. Si tienes un `Email` en la mano, **es imposible** que sea inválido. Esto elimina toda una clase de errores.\n\n• `Email`: quita espacios, pasa a minúsculas y comprueba el formato.\n• `Password`: exige al menos 8 caracteres.',
        code: {
          swift: String.raw`// Domain/Email.swift
public struct Email: Hashable, Sendable {
    public let value: String

    public init(_ raw: String) throws(AuthError) {
        let cleaned = raw.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        let pattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/
        guard cleaned.wholeMatch(of: pattern) != nil else { throw .invalidEmail }
        value = cleaned
    }
}

// Domain/Password.swift
public struct Password: Sendable {
    public static let minLength = 8
    public let value: String

    public init(_ raw: String) throws(AuthError) {
        guard raw.count >= Self.minLength else { throw .passwordTooShort(min: Self.minLength) }
        value = raw
    }
}`,
          kotlin: String.raw`// domain/Email.kt
@JvmInline
value class Email private constructor(val value: String) {
    companion object {
        private val PATTERN = Regex("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$")

        fun of(raw: String): Email {
            val cleaned = raw.trim().lowercase()
            if (!PATTERN.matches(cleaned)) throw AuthError.InvalidEmail
            return Email(cleaned)
        }
    }
}

// domain/Password.kt
@JvmInline
value class Password private constructor(val value: String) {
    companion object {
        const val MIN_LENGTH = 8

        fun of(raw: String): Password {
            if (raw.length < MIN_LENGTH) throw AuthError.PasswordTooShort(MIN_LENGTH)
            return Password(raw)
        }
    }
}`,
        },
        after: 'En Kotlin el constructor es `private`: la única forma de crear un `Email` es `Email.of(...)`, que valida. En Swift, el `init` que lanza error cumple el mismo papel.',
        tip: 'La validación de formato aquí es intencionalmente simple. La verdad final sobre si el correo existe la tiene el servidor; el dominio solo evita errores obvios antes de gastar una llamada.',
      },
      {
        h: 'Paso 2 · User y Session: las entidades',
        p: '`User` representa a la persona. `Session` agrupa al usuario, su token y la fecha de expiración, y **sabe responder** si ya expiró. Esa regla vive en la entidad, no en la pantalla ni en el almacenamiento (evitamos el “modelo anémico”).',
        code: {
          swift: String.raw`// Domain/User.swift
public struct User: Identifiable, Hashable, Sendable, Codable {
    public let id: String
    public let name: String
    public let email: String
}

// Domain/Session.swift
public struct Session: Hashable, Sendable, Codable {
    public let user: User
    public let accessToken: String
    public let expiresAt: Date

    /// Regla del negocio: una sesión expira 1 minuto antes de su hora real (margen de seguridad).
    public func isExpired(at now: Date) -> Bool {
        now >= expiresAt.addingTimeInterval(-60)
    }
}`,
          kotlin: String.raw`// domain/User.kt
data class User(
    val id: String,
    val name: String,
    val email: String,
)

// domain/Session.kt
data class Session(
    val user: User,
    val accessToken: String,
    val expiresAt: Instant,          // java.time.Instant
) {
    /** Regla del negocio: una sesión expira 1 minuto antes de su hora real (margen de seguridad). */
    fun isExpired(now: Instant): Boolean =
        !now.isBefore(expiresAt.minusSeconds(60))
}`,
        },
        warn: '¿Por qué `isExpired(at: now)` recibe la hora en lugar de leer el reloj? Porque así la regla es **determinista**: en pruebas le pasas la hora que quieras. Leer `Date()` / `Instant.now()` dentro del dominio es una dependencia oculta del sistema.',
        deep: 'Marcamos `User` y `Session` como `Codable` en Swift por pragmatismo, para que `SessionStore` pueda guardarlos. Una opción más estricta es dejar el dominio sin `Codable` y crear un `StoredSessionDTO` en la capa de datos con su propio mapper. Es la misma decisión que verás en “Modelos de persistencia”: puristas vs pragmáticos. Lo importante es que sea una decisión consciente.',
      },
      {
        h: 'Paso 3 · AuthError: los errores del negocio',
        p: 'Definimos **todos** los errores posibles con nombres del negocio, no técnicos. El dominio nunca habla de “HTTP 401” ni de `URLError`: habla de “credenciales incorrectas” o “sin conexión”. La capa de datos traducirá lo técnico a estos errores, y la presentación los traducirá a mensajes para la persona.',
        code: {
          swift: String.raw`// Domain/AuthError.swift
public enum AuthError: Error, Equatable, Sendable {
    case invalidEmail
    case passwordTooShort(min: Int)
    case invalidCredentials
    case accountLocked
    case network
    case unknown
}`,
          kotlin: String.raw`// domain/AuthError.kt
sealed class AuthError : Exception() {
    data object InvalidEmail : AuthError()
    data class PasswordTooShort(val min: Int) : AuthError()
    data object InvalidCredentials : AuthError()
    data object AccountLocked : AuthError()
    data object Network : AuthError()
    data object Unknown : AuthError()
}`,
        },
        deep: 'En Swift 6 usamos **errores tipados** (`throws(AuthError)`) para que el compilador garantice qué errores pueden salir del dominio y la presentación pueda hacer un `switch` exhaustivo. En Kotlin, al ser `sealed`, el `when` también es exhaustivo. Una alternativa en Kotlin es devolver `Result<Session>` o un `sealed interface LoginResult` en lugar de lanzar excepciones; ambos enfoques son válidos si se usan de forma consistente.',
      },
      {
        h: 'Paso 4 · Los puertos: lo que el dominio necesita',
        p: 'El dominio necesita dos cosas del exterior, y las pide como **contratos pequeños** (Segregación de interfaces) que **él mismo define** (Inversión de dependencias):\n\n• `AuthRepository`: iniciar y cerrar sesión con el servidor.\n• `SessionStore`: guardar, leer y borrar la sesión.\n\nTambién un pequeño contrato para la hora (`Clock`), para poder probar la expiración.',
        code: {
          swift: String.raw`// Domain/AuthRepository.swift
public protocol AuthRepository: Sendable {
    func login(email: Email, password: Password) async throws(AuthError) -> Session
    func logout(accessToken: String) async
}

// Domain/SessionStore.swift
public protocol SessionStore: Sendable {
    func save(_ session: Session) throws
    func load() -> Session?
    func clear()
}

// Domain/Clock.swift
public protocol Clock: Sendable { func now() -> Date }
public struct SystemClock: Clock { public init() {}; public func now() -> Date { Date() } }`,
          kotlin: String.raw`// domain/AuthRepository.kt
interface AuthRepository {
    /** @throws AuthError */
    suspend fun login(email: Email, password: Password): Session
    suspend fun logout(accessToken: String)
}

// domain/SessionStore.kt
interface SessionStore {
    suspend fun save(session: Session)
    suspend fun load(): Session?
    suspend fun clear()
}

// domain/Clock.kt
fun interface Clock { fun now(): Instant }
val SystemClock = Clock { Instant.now() }`,
        },
        tip: 'Observa que los puertos usan **tipos del dominio** (`Email`, `Password`, `Session`). No aparecen DTOs, JSON, `URLRequest` ni `Response`.',
      },
      {
        h: 'Paso 5 · LoginUseCase: la acción “Iniciar sesión”',
        p: 'El caso de uso **coordina** las reglas en el orden correcto:\n\n1. Crear `Email` y `Password` (valida; si falla, termina sin tocar la red).\n2. Pedir la sesión al `AuthRepository`.\n3. Guardarla con `SessionStore`.\n4. Devolverla.\n\nNo sabe quién lo llama (SwiftUI, Compose, una prueba) ni cómo se habla con el servidor.',
        code: {
          swift: String.raw`// Domain/LoginUseCase.swift
public struct LoginUseCase: Sendable {
    private let repository: AuthRepository
    private let store: SessionStore

    public init(repository: AuthRepository, store: SessionStore) {
        self.repository = repository
        self.store = store
    }

    public func execute(email rawEmail: String, password rawPassword: String) async throws(AuthError) -> Session {
        let email = try Email(rawEmail)              // ① reglas, sin red
        let password = try Password(rawPassword)
        let session = try await repository.login(email: email, password: password)  // ② servidor
        do { try store.save(session) }               // ③ guardar
        catch { throw .unknown }
        return session                               // ④ listo
    }
}`,
          kotlin: String.raw`// domain/LoginUseCase.kt
class LoginUseCase(
    private val repository: AuthRepository,
    private val store: SessionStore,
) {
    /** @throws AuthError */
    suspend operator fun invoke(rawEmail: String, rawPassword: String): Session {
        val email = Email.of(rawEmail)               // ① reglas, sin red
        val password = Password.of(rawPassword)
        val session = repository.login(email, password)  // ② servidor
        store.save(session)                          // ③ guardar
        return session                               // ④ listo
    }
}`,
        },
      },
      {
        h: 'Paso 6 · RestoreSession y Logout',
        p: 'Dos casos de uso más, igual de pequeños:\n\n• `RestoreSessionUseCase`: al abrir la app, lee la sesión guardada. Si **expiró**, la borra y devuelve `nil`/`null` (regla del negocio).\n• `LogoutUseCase`: avisa al servidor (si falla, no importa: el usuario quiere salir) y **siempre** borra la sesión local.',
        code: {
          swift: String.raw`// Domain/RestoreSessionUseCase.swift
public struct RestoreSessionUseCase: Sendable {
    let store: SessionStore
    let clock: Clock

    public func execute() -> Session? {
        guard let session = store.load() else { return nil }
        if session.isExpired(at: clock.now()) {
            store.clear()
            return nil
        }
        return session
    }
}

// Domain/LogoutUseCase.swift
public struct LogoutUseCase: Sendable {
    let repository: AuthRepository
    let store: SessionStore

    public func execute() async {
        if let session = store.load() {
            await repository.logout(accessToken: session.accessToken)  // si falla, seguimos
        }
        store.clear()
    }
}`,
          kotlin: String.raw`// domain/RestoreSessionUseCase.kt
class RestoreSessionUseCase(
    private val store: SessionStore,
    private val clock: Clock,
) {
    suspend operator fun invoke(): Session? {
        val session = store.load() ?: return null
        if (session.isExpired(clock.now())) {
            store.clear()
            return null
        }
        return session
    }
}

// domain/LogoutUseCase.kt
class LogoutUseCase(
    private val repository: AuthRepository,
    private val store: SessionStore,
) {
    suspend operator fun invoke() {
        store.load()?.let { runCatching { repository.logout(it.accessToken) } }  // si falla, seguimos
        store.clear()
    }
}`,
        },
        after: '¡El dominio está completo! Son unos pocos archivos pequeños, sin ninguna dependencia de frameworks, y ya contienen **todas** las reglas del login.',
        deep: 'SOLID en el dominio: **SRP** — cada caso de uso es una sola acción; **ISP** — puertos pequeños (`AuthRepository`, `SessionStore`, `Clock`); **DIP** — los contratos los define el dominio; **OCP** — puedes agregar login con Apple/Google como un nuevo caso de uso o un nuevo repositorio sin tocar estos; **LSP** — cualquier `SessionStore` (Keychain, memoria, falso) debe devolver lo último guardado y nada después de `clear()`. En una app con varios módulos, este código iría en un paquete `AuthDomain` sin dependencias.',
      },
    ],
    summary: [
      '**Objetos de valor** (`Email`, `Password`) validan al crearse: si existen, son válidos.',
      '**Entidades** (`User`, `Session`) con sus reglas (`isExpired`) y la hora inyectada.',
      '**AuthError** expresa los fallos en lenguaje del negocio.',
      '**Puertos** pequeños definidos por el dominio: `AuthRepository`, `SessionStore`, `Clock`.',
      '**Casos de uso**: Login, RestoreSession y Logout coordinan las reglas. Todo sin frameworks.',
    ],
    sources: [CA, link('Martin Fowler · ValueObject', 'https://martinfowler.com/bliki/ValueObject.html'), link('Kotlin Docs · Inline value classes', 'https://kotlinlang.org/docs/inline-classes.html')],
    lessons: [
      {
        title: 'Valores y entidades',
        questions: [
          { t: 'mc', q: '¿Qué garantiza un objeto de valor `Email`?', opts: ['Que si existe, es un correo con formato válido', 'Que el correo existe en el servidor', 'Que el correo es de Gmail', 'Nada'], a: 0, ex: 'La validación ocurre al crearlo.' },
          { t: 'mc', q: '¿Por qué el constructor de `Email` en Kotlin es `private`?', opts: ['Para que solo se pueda crear con `Email.of`, que valida', 'Para que sea más rápido', 'Porque Kotlin lo exige', 'Para ocultarlo del servidor'], a: 0, ex: 'Así es imposible saltarse la validación.' },
          { t: 'mc', q: '¿Por qué `isExpired` recibe la hora como parámetro?', opts: ['Para que la regla sea determinista y fácil de probar', 'Porque es más bonito', 'Porque el servidor lo pide', 'Por accidente'], a: 0, ex: 'Leer el reloj dentro del dominio es una dependencia oculta.' },
          { t: 'tf', q: 'La regla de expiración de la sesión debe vivir en la vista.', a: false, ex: 'Es del negocio: vive en `Session`.' },
          { t: 'mc', q: '`AuthError.invalidCredentials` está escrito en lenguaje…', opts: ['Del negocio', 'HTTP', 'De la base de datos', 'De la vista'], a: 0, ex: 'El dominio no habla de 401 ni de URLError.' },
        ],
      },
      {
        title: 'Puertos y casos de uso',
        questions: [
          { t: 'mc', q: '¿Qué tipos aparecen en los puertos del dominio?', opts: ['Tipos del dominio: Email, Password, Session', 'DTOs y JSON', 'URLRequest y Response', 'Vistas'], a: 0, ex: 'Nada de detalles técnicos.' },
          { t: 'order', q: 'Ordena lo que hace `LoginUseCase`.', lines: ['Crear Email y Password (validar)', 'Pedir la sesión al AuthRepository', 'Guardar la sesión en SessionStore', 'Devolver la sesión'], ex: 'Si la validación falla, nunca toca la red.' },
          { t: 'mc', q: 'Si la sesión guardada expiró, ¿qué hace `RestoreSessionUseCase`?', opts: ['La borra y devuelve nil/null', 'La devuelve igual', 'Lanza un fatalError', 'Llama a la vista'], a: 0, ex: 'Regla del negocio: no entrar con sesión vencida.' },
          { t: 'mc', q: 'Si falla la llamada de logout al servidor, ¿qué hace `LogoutUseCase`?', opts: ['Borra la sesión local de todos modos', 'No cierra sesión', 'Muestra un error y se queda', 'Reinicia la app'], a: 0, ex: 'El usuario quiere salir; se borra siempre lo local.' },
          { t: 'fill', q: 'Kotlin: permite llamar al caso de uso como función: `login(email, password)`.', code: 'suspend ___ fun invoke(rawEmail: String, rawPassword: String): Session', opts: ['operator', 'override', 'inline', 'data'], a: 'operator', ex: '`operator fun invoke` permite `loginUseCase(...)`.' },
          { t: 'tf', q: 'El dominio del login importa URLSession o Retrofit.', a: false, ex: 'Es Swift/Kotlin puro.' },
        ],
      },
    ],
  },

  /* ===================== 5.3 DATOS ===================== */
  {
    id: 'ca-login-data',
    module: M5,
    title: 'Login 3 · La capa de datos',
    subtitle: 'DTOs, API, traducción de errores y sesión segura',
    icon: '🟦',
    color: '#2563EB',
    intro: 'Ahora conectamos el dominio con el mundo real: el **servidor** y el **almacenamiento seguro** del teléfono. Esta capa **implementa** los puertos que definió el dominio y hace de **traductora**: convierte JSON en entidades y errores técnicos en errores del negocio.',
    glossary: [
      { term: 'DTO (Data Transfer Object)', def: 'Un tipo que copia exactamente la forma del JSON del servidor, con sus nombres de campos.' },
      { term: 'JSON', def: 'Formato de texto para intercambiar datos: `{"email": "ana@mail.com"}`.' },
      { term: 'Mapper', def: 'Una función que convierte un DTO en una entidad del dominio (o al revés).' },
      { term: 'Codable / kotlinx.serialization', def: 'Herramientas de Swift y Kotlin para convertir entre JSON y tipos.' },
      { term: 'HTTP / código de estado', def: 'El protocolo de la web. El servidor responde con un número: 200 éxito, 401 no autorizado, 423 bloqueado, 500 error del servidor.' },
      { term: 'POST', def: 'Un tipo de petición HTTP para enviar datos al servidor.' },
      { term: 'URLSession / Retrofit', def: 'Las herramientas más comunes para hacer peticiones HTTP en iOS y Android.' },
      { term: 'Keychain (iOS)', def: 'Almacén cifrado del sistema para secretos. Los datos sobreviven aunque la app se cierre.' },
      { term: 'Android Keystore / DataStore', def: 'Keystore guarda claves de cifrado protegidas por el sistema; DataStore guarda datos de la app. Juntos permiten guardar la sesión cifrada.' },
      { term: 'Repositorio', def: 'La clase que implementa un puerto del dominio usando una o varias fuentes de datos.' },
    ],
    reading: [
      {
        h: 'Paso 7 · Los DTOs: el idioma del servidor',
        p: 'El servidor tiene sus propias convenciones: `access_token` con guion bajo, `expires_in` en segundos, `full_name` en lugar de `name`. Los **DTOs** copian ese formato **tal cual**, para que el dominio no tenga que adaptarse al backend.\n\nEl servidor de nuestro ejemplo responde así:',
        code: {
          swift: String.raw`// Respuesta del servidor a POST /auth/login
// {
//   "access_token": "eyJhbGciOi...",
//   "expires_in": 3600,
//   "user": { "id": "u_42", "full_name": "Ana López", "email": "ana@mail.com" }
// }

// Data/LoginDTOs.swift
struct LoginRequestDTO: Encodable {
    let email: String
    let password: String
}

struct LoginResponseDTO: Decodable {
    let accessToken: String
    let expiresIn: Int
    let user: UserDTO

    struct UserDTO: Decodable {
        let id: String
        let fullName: String
        let email: String
    }
}`,
          kotlin: String.raw`// Respuesta del servidor a POST /auth/login
// {
//   "access_token": "eyJhbGciOi...",
//   "expires_in": 3600,
//   "user": { "id": "u_42", "full_name": "Ana López", "email": "ana@mail.com" }
// }

// data/LoginDtos.kt
@Serializable
data class LoginRequestDto(
    val email: String,
    val password: String,
)

@Serializable
data class LoginResponseDto(
    @SerialName("access_token") val accessToken: String,
    @SerialName("expires_in") val expiresIn: Long,
    val user: UserDto,
)

@Serializable
data class UserDto(
    val id: String,
    @SerialName("full_name") val fullName: String,
    val email: String,
)`,
        },
        after: 'En Swift usaremos `JSONDecoder` con `.convertFromSnakeCase` para que `access_token` se lea como `accessToken`. En Kotlin, `@SerialName` hace lo mismo campo por campo.',
      },
      {
        h: 'Paso 8 · El mapper: de DTO a entidad',
        p: 'El **mapper** traduce la respuesta del servidor a una `Session` del dominio. Aquí se resuelven las diferencias: `full_name` → `name`, y “expira en 3600 segundos” → una **fecha exacta** de expiración (para lo cual necesita la hora actual, que recibe como parámetro).',
        code: {
          swift: String.raw`// Data/LoginDTOs+Mapping.swift
extension LoginResponseDTO {
    func toDomain(now: Date) -> Session {
        Session(
            user: User(id: user.id, name: user.fullName, email: user.email),
            accessToken: accessToken,
            expiresAt: now.addingTimeInterval(TimeInterval(expiresIn))
        )
    }
}`,
          kotlin: String.raw`// data/LoginMappers.kt
fun LoginResponseDto.toDomain(now: Instant): Session = Session(
    user = User(id = user.id, name = user.fullName, email = user.email),
    accessToken = accessToken,
    expiresAt = now.plusSeconds(expiresIn),
)`,
        },
        tip: 'Si mañana el backend renombra `full_name` a `display_name`, solo cambian el DTO y el mapper. El dominio, los casos de uso y las pantallas **no se enteran**.',
      },
      {
        h: 'Paso 9 · La API: hablar HTTP y traducir errores',
        p: 'El cliente de la API hace el `POST /auth/login` y **traduce** cada resultado técnico a un `AuthError`:\n\n• **200** → decodifica la respuesta.\n• **401** → `invalidCredentials`.\n• **423** → `accountLocked`.\n• Sin internet / tiempo agotado → `network`.\n• Cualquier otra cosa → `unknown`.',
        code: {
          swift: String.raw`// Data/AuthAPI.swift
struct AuthAPI: Sendable {
    let baseURL: URL
    let session: URLSession

    func login(_ body: LoginRequestDTO) async throws(AuthError) -> LoginResponseDTO {
        var request = URLRequest(url: baseURL.appending(path: "auth/login"))
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try? JSONEncoder().encode(body)

        let data: Data, response: URLResponse
        do { (data, response) = try await session.data(for: request) }
        catch { throw .network }                                   // sin conexión, timeout…

        switch (response as? HTTPURLResponse)?.statusCode {
        case 200:
            let decoder = JSONDecoder()
            decoder.keyDecodingStrategy = .convertFromSnakeCase
            guard let dto = try? decoder.decode(LoginResponseDTO.self, from: data) else { throw .unknown }
            return dto
        case 401: throw .invalidCredentials
        case 423: throw .accountLocked
        default:  throw .unknown
        }
    }

    func logout(accessToken: String) async {
        var request = URLRequest(url: baseURL.appending(path: "auth/logout"))
        request.httpMethod = "POST"
        request.setValue("Bearer " + accessToken, forHTTPHeaderField: "Authorization")
        _ = try? await session.data(for: request)                  // mejor esfuerzo
    }
}`,
          kotlin: String.raw`// data/AuthApi.kt  (Retrofit)
interface AuthApi {
    @POST("auth/login")
    suspend fun login(@Body body: LoginRequestDto): LoginResponseDto

    @POST("auth/logout")
    suspend fun logout(@Header("Authorization") bearer: String)
}

// data/AuthErrorMapping.kt — traduce lo técnico al idioma del dominio
fun Throwable.toAuthError(): AuthError = when (this) {
    is AuthError -> this
    is HttpException -> when (code()) {          // retrofit2.HttpException
        401 -> AuthError.InvalidCredentials
        423 -> AuthError.AccountLocked
        else -> AuthError.Unknown
    }
    is IOException -> AuthError.Network          // sin conexión, timeout…
    else -> AuthError.Unknown
}`,
        },
        warn: 'Nunca registres (log) la contraseña ni el token, y usa siempre **HTTPS**. iOS lo exige por defecto (App Transport Security) y Android bloquea tráfico sin cifrar desde Android 9.',
      },
      {
        h: 'Paso 10 · El repositorio: implementar el puerto',
        p: '`RemoteAuthRepository` **implementa** `AuthRepository`. Convierte los tipos del dominio en DTO, llama a la API, aplica el mapper y garantiza que cualquier error salga como `AuthError`. Fíjate en la flecha: este archivo **importa el dominio**; el dominio no sabe que existe.',
        code: {
          swift: String.raw`// Data/RemoteAuthRepository.swift
struct RemoteAuthRepository: AuthRepository {
    let api: AuthAPI
    let clock: Clock

    func login(email: Email, password: Password) async throws(AuthError) -> Session {
        let dto = try await api.login(LoginRequestDTO(email: email.value, password: password.value))
        return dto.toDomain(now: clock.now())
    }

    func logout(accessToken: String) async {
        await api.logout(accessToken: accessToken)
    }
}`,
          kotlin: String.raw`// data/RemoteAuthRepository.kt
class RemoteAuthRepository(
    private val api: AuthApi,
    private val clock: Clock,
) : AuthRepository {

    override suspend fun login(email: Email, password: Password): Session =
        try {
            api.login(LoginRequestDto(email.value, password.value)).toDomain(clock.now())
        } catch (e: CancellationException) {
            throw e                                   // no tragarse la cancelación de corrutinas
        } catch (e: Throwable) {
            throw e.toAuthError()
        }

    override suspend fun logout(accessToken: String) {
        runCatching { api.logout("Bearer $accessToken") }
    }
}`,
        },
      },
      {
        h: 'Paso 11 · Guardar la sesión de forma segura',
        p: 'El token es un **secreto**: con él, cualquiera podría actuar como el usuario. **Nunca** lo guardes en `UserDefaults` ni `SharedPreferences` en texto plano.\n\n• **iOS**: el **Keychain** cifra los datos y los protege con el código del dispositivo.\n• **Android**: cifra con una clave del **Android Keystore** y guarda el resultado en **DataStore**. Encapsulamos el cifrado en un pequeño `Encryptor` para no mezclar responsabilidades.',
        code: {
          swift: String.raw`// Data/KeychainSessionStore.swift
import Security

struct KeychainSessionStore: SessionStore {
    let service = "com.miapp.auth"
    let account = "session"

    private var query: [String: Any] {
        [kSecClass as String: kSecClassGenericPassword,
         kSecAttrService as String: service,
         kSecAttrAccount as String: account]
    }

    func save(_ session: Session) throws {
        let data = try JSONEncoder().encode(session)
        SecItemDelete(query as CFDictionary)                       // reemplaza si existía
        var item = query
        item[kSecValueData as String] = data
        item[kSecAttrAccessible as String] = kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly
        let status = SecItemAdd(item as CFDictionary, nil)
        guard status == errSecSuccess else { throw KeychainError(status: status) }
    }

    func load() -> Session? {
        var item = query
        item[kSecReturnData as String] = true
        item[kSecMatchLimit as String] = kSecMatchLimitOne
        var result: AnyObject?
        guard SecItemCopyMatching(item as CFDictionary, &result) == errSecSuccess,
              let data = result as? Data else { return nil }
        return try? JSONDecoder().decode(Session.self, from: data)
    }

    func clear() { SecItemDelete(query as CFDictionary) }
}

struct KeychainError: Error { let status: OSStatus }`,
          kotlin: String.raw`// data/EncryptedSessionStore.kt
/** Cifra y descifra con una clave del Android Keystore (implementación en data/crypto). */
interface Encryptor {
    fun encrypt(plain: ByteArray): ByteArray
    fun decrypt(cipher: ByteArray): ByteArray
}

class EncryptedSessionStore(
    private val dataStore: DataStore<Preferences>,
    private val encryptor: Encryptor,
    private val json: Json = Json,
) : SessionStore {
    private val key = stringPreferencesKey("session")

    override suspend fun save(session: Session) {
        val plain = json.encodeToString(StoredSession.from(session)).toByteArray()
        val cipher = Base64.encodeToString(encryptor.encrypt(plain), Base64.NO_WRAP)
        dataStore.edit { it[key] = cipher }
    }

    override suspend fun load(): Session? {
        val cipher = dataStore.data.first()[key] ?: return null
        return runCatching {
            val plain = encryptor.decrypt(Base64.decode(cipher, Base64.NO_WRAP))
            json.decodeFromString<StoredSession>(String(plain)).toDomain()
        }.getOrNull()
    }

    override suspend fun clear() { dataStore.edit { it.remove(key) } }
}

// Modelo de persistencia: el dominio no depende de kotlinx.serialization
@Serializable
data class StoredSession(val id: String, val name: String, val email: String, val token: String, val expiresAt: Long) {
    fun toDomain() = Session(User(id, name, email), token, Instant.ofEpochSecond(expiresAt))
    companion object {
        fun from(s: Session) = StoredSession(s.user.id, s.user.name, s.user.email, s.accessToken, s.expiresAt.epochSecond)
    }
}`,
        },
        deep: '`kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly` permite leer el token en segundo plano (tras el primer desbloqueo) y evita que viaje en respaldos a otro dispositivo. En Android, la implementación de `Encryptor` usa `KeyGenerator` con `AndroidKeyStore` y `AES/GCM/NoPadding`, guardando el IV junto al texto cifrado; la biblioteca `androidx.security:security-crypto` (EncryptedSharedPreferences) fue deprecada, por eso se recomienda este enfoque o Tink. Para apps de alto riesgo considera además: token de corta duración + *refresh token*, rotación, y la guía **OWASP MASVS** (almacenamiento y autenticación).',
      },
    ],
    summary: [
      '**DTOs** copian el JSON del servidor; el **mapper** los convierte en `Session`.',
      'La **API** habla HTTP y **traduce** 401/423/sin red a `AuthError`.',
      '`RemoteAuthRepository` **implementa** el puerto del dominio; la dependencia apunta al dominio.',
      'La sesión se guarda **cifrada**: Keychain (iOS), Keystore + DataStore (Android). Nunca en texto plano.',
    ],
    sources: [apple('foundation/urlsession', 'URLSession'), apple('security/keychain-services', 'Keychain services'), android('privacy-and-security/keystore', 'Android Keystore system'), link('Retrofit', 'https://square.github.io/retrofit/'), OWASP_MOBILE],
    lessons: [
      {
        title: 'DTOs, mappers y API',
        questions: [
          { t: 'mc', q: '¿Para qué sirve un DTO?', opts: ['Copiar exactamente el formato JSON del servidor', 'Guardar las reglas del negocio', 'Dibujar la pantalla', 'Cifrar el token'], a: 0, ex: 'El dominio no tiene que adaptarse a los nombres del backend.' },
          { t: 'mc', q: 'El backend renombra `full_name` a `display_name`. ¿Qué cambia?', opts: ['Solo el DTO y el mapper', 'El dominio', 'Los casos de uso', 'La vista'], a: 0, ex: 'La traducción está aislada en datos.' },
          { t: 'mc', q: 'El servidor responde 401. ¿Qué error del dominio sale?', opts: ['invalidCredentials', 'network', 'accountLocked', 'invalidEmail'], a: 0, ex: 'Datos traduce el código HTTP.' },
          { t: 'mc', q: 'No hay internet. ¿Qué error del dominio sale?', opts: ['network', 'unknown', 'invalidCredentials', 'passwordTooShort'], a: 0, ex: 'URLError / IOException → network.' },
          { t: 'fill', q: 'Kotlin: asocia el campo del JSON con la propiedad.', code: '@___("access_token") val accessToken: String', opts: ['SerialName', 'Json', 'Field', 'Named'], a: 'SerialName', ex: 'kotlinx.serialization usa `@SerialName`.' },
        ],
      },
      {
        title: 'Repositorio y seguridad',
        questions: [
          { t: 'mc', q: '¿Qué hace `RemoteAuthRepository`?', opts: ['Implementa el puerto AuthRepository usando la API y el mapper', 'Define las reglas del login', 'Muestra la pantalla', 'Valida el correo'], a: 0, ex: 'Es el adaptador entre el dominio y el servidor.' },
          { t: 'mc', q: '¿Dónde debe guardarse el token en iOS?', opts: ['En el Keychain', 'En UserDefaults', 'En un archivo de texto', 'En una variable global'], a: 0, ex: 'Es un secreto: va cifrado.' },
          { t: 'tf', q: 'Guardar el token en SharedPreferences en texto plano es aceptable.', a: false, ex: 'Cualquiera con acceso al almacenamiento podría usarlo.' },
          { t: 'mc', q: '¿Por qué en Kotlin se vuelve a lanzar `CancellationException`?', opts: ['Para no romper la cancelación de corrutinas', 'Para mostrar un error', 'Para reintentar', 'Porque lo pide Retrofit'], a: 0, ex: 'Tragarse la cancelación deja corrutinas trabajando de más.' },
          { t: 'mc', q: '¿Qué dirección tiene la dependencia entre `RemoteAuthRepository` y el dominio?', opts: ['El repositorio importa el dominio', 'El dominio importa el repositorio', 'Ninguna', 'Ambas'], a: 0, ex: 'Inversión de dependencias: datos apunta al dominio.' },
        ],
      },
    ],
  },

  /* ===================== 5.4 PRESENTACIÓN ===================== */
  {
    id: 'ca-login-presentation',
    module: M5,
    title: 'Login 4 · La presentación',
    subtitle: 'Estado de pantalla, ViewModel, vista y navegación',
    icon: '🟩',
    color: '#16A34A',
    intro: 'La capa que ve la persona. Aquí convertimos lo que pasa en el dominio en **algo que se puede dibujar**, y los toques en **llamadas a casos de uso**. La vista queda “tonta”: solo muestra el estado y avisa de lo que hace el usuario.',
    glossary: [
      { term: 'Estado de pantalla (UI state)', def: 'Todo lo que la pantalla necesita para dibujarse en un momento: textos escritos, si está cargando, mensajes de error.' },
      { term: 'ViewModel', def: 'La pieza que guarda el estado de la pantalla, recibe las acciones del usuario y llama a los casos de uso.' },
      { term: '@Observable / StateFlow', def: 'Mecanismos para que la pantalla se redibuje sola cuando cambia el estado (Swift / Kotlin).' },
      { term: '@MainActor / hilo principal', def: 'El “carril” donde se actualiza la pantalla. Los cambios de estado visibles deben ocurrir ahí.' },
      { term: 'SwiftUI / Jetpack Compose', def: 'Los frameworks modernos para construir pantallas en iOS y Android.' },
      { term: 'SecureField / PasswordVisualTransformation', def: 'Campos de texto que ocultan la contraseña con puntos.' },
      { term: 'Evento de navegación', def: 'Un aviso de “ya puedes ir a otra pantalla”, que la vista o el router atienden.' },
      { term: 'Fuente única de verdad', def: 'Un solo lugar que decide qué es cierto (por ejemplo, si hay sesión), en vez de copias que se contradicen.' },
    ],
    reading: [
      {
        h: 'Paso 12 · El estado de la pantalla',
        p: 'Describimos **todo** lo que la pantalla puede mostrar en un solo tipo. Incluye propiedades **calculadas** como `canSubmit` (el botón está activo solo si hay texto y no está cargando), para que la vista no tenga que pensar.',
        code: {
          swift: String.raw`// Presentation/LoginViewModel.swift (parte 1)
struct LoginUIState: Equatable {
    var email = ""
    var password = ""
    var isLoading = false
    var errorMessage: String?

    var canSubmit: Bool { !email.isEmpty && !password.isEmpty && !isLoading }
}`,
          kotlin: String.raw`// presentation/LoginUiState.kt
data class LoginUiState(
    val email: String = "",
    val password: String = "",
    val isLoading: Boolean = false,
    val errorMessage: String? = null,
) {
    val canSubmit: Boolean get() = email.isNotBlank() && password.isNotBlank() && !isLoading
}`,
        },
      },
      {
        h: 'Paso 13 · El ViewModel',
        p: 'El ViewModel:\n\n1. Recibe `LoginUseCase` por el constructor (inyección).\n2. Actualiza el estado cuando la persona escribe.\n3. Al enviar: activa “cargando”, llama al caso de uso y, según el resultado, avisa del éxito o muestra un mensaje.\n4. **Traduce** cada `AuthError` a un texto en español. Esa traducción es responsabilidad de presentación: el dominio no sabe de idiomas ni de pantallas.',
        code: {
          swift: String.raw`// Presentation/LoginViewModel.swift (parte 2)
import Observation

@Observable @MainActor
final class LoginViewModel {
    private(set) var state = LoginUIState()
    private let login: LoginUseCase
    private let onLoggedIn: (Session) -> Void        // evento de navegación

    init(login: LoginUseCase, onLoggedIn: @escaping (Session) -> Void) {
        self.login = login
        self.onLoggedIn = onLoggedIn
    }

    func emailChanged(_ value: String)    { state.email = value; state.errorMessage = nil }
    func passwordChanged(_ value: String) { state.password = value; state.errorMessage = nil }

    func submit() async {
        guard state.canSubmit else { return }
        state.isLoading = true
        defer { state.isLoading = false }
        do {
            let session = try await login.execute(email: state.email, password: state.password)
            onLoggedIn(session)
        } catch {
            state.errorMessage = Self.message(for: error)
        }
    }

    static func message(for error: AuthError) -> String {
        switch error {
        case .invalidEmail:                return "Escribe un correo válido."
        case .passwordTooShort(let min):   return "La contraseña debe tener al menos \(min) caracteres."
        case .invalidCredentials:          return "Correo o contraseña incorrectos."
        case .accountLocked:               return "Tu cuenta está bloqueada. Contacta a soporte."
        case .network:                     return "Revisa tu conexión e inténtalo de nuevo."
        case .unknown:                     return "Algo salió mal. Inténtalo más tarde."
        }
    }
}`,
          kotlin: String.raw`// presentation/LoginViewModel.kt
class LoginViewModel(
    private val login: LoginUseCase,
) : ViewModel() {

    private val _state = MutableStateFlow(LoginUiState())
    val state: StateFlow<LoginUiState> = _state.asStateFlow()

    // Evento de navegación: se emite una vez cuando el login es exitoso
    private val _loggedIn = Channel<Session>(Channel.BUFFERED)
    val loggedIn: Flow<Session> = _loggedIn.receiveAsFlow()

    fun onEmailChange(value: String) = _state.update { it.copy(email = value, errorMessage = null) }
    fun onPasswordChange(value: String) = _state.update { it.copy(password = value, errorMessage = null) }

    fun submit() {
        if (!_state.value.canSubmit) return
        viewModelScope.launch {
            _state.update { it.copy(isLoading = true) }
            try {
                val session = login(_state.value.email, _state.value.password)
                _loggedIn.send(session)
            } catch (e: AuthError) {
                _state.update { it.copy(errorMessage = e.toMessage()) }
            } finally {
                _state.update { it.copy(isLoading = false) }
            }
        }
    }
}

fun AuthError.toMessage(): String = when (this) {
    AuthError.InvalidEmail -> "Escribe un correo válido."
    is AuthError.PasswordTooShort -> "La contraseña debe tener al menos $min caracteres."
    AuthError.InvalidCredentials -> "Correo o contraseña incorrectos."
    AuthError.AccountLocked -> "Tu cuenta está bloqueada. Contacta a soporte."
    AuthError.Network -> "Revisa tu conexión e inténtalo de nuevo."
    AuthError.Unknown -> "Algo salió mal. Inténtalo más tarde."
}`,
        },
        tip: 'Gracias a los errores tipados (Swift) y a la `sealed class` (Kotlin), el `switch`/`when` es **exhaustivo**: si mañana agregas un error nuevo al dominio, el compilador te obliga a escribir su mensaje.',
        deep: 'En Swift, `catch` dentro de una función que llama a `throws(AuthError)` recibe `error` ya tipado como `AuthError`. En producción, los textos irían en un catálogo de cadenas (`String(localized:)` / `strings.xml`) para traducir la app. En Kotlin usamos `Channel` + `receiveAsFlow()` para eventos de una sola vez (navegación), en lugar de guardar un “navegar = true” en el estado, que podría repetirse al rotar la pantalla.',
      },
      {
        h: 'Paso 14 · La vista',
        p: 'La vista es **tonta a propósito**: dibuja el estado y avisa al ViewModel. No valida, no llama a la red, no decide mensajes. Si mañana cambias el diseño completo, solo tocas este archivo.',
        code: {
          swift: String.raw`// Presentation/LoginView.swift
import SwiftUI

struct LoginView: View {
    @State var model: LoginViewModel

    var body: some View {
        VStack(spacing: 16) {
            Text("Inicia sesión").font(.largeTitle.bold())

            TextField("Correo", text: Binding(
                get: { model.state.email }, set: model.emailChanged))
                .textContentType(.username)
                .keyboardType(.emailAddress)
                .textInputAutocapitalization(.never)

            SecureField("Contraseña", text: Binding(
                get: { model.state.password }, set: model.passwordChanged))
                .textContentType(.password)

            if let message = model.state.errorMessage {
                Text(message).foregroundStyle(.red).font(.footnote)
            }

            Button {
                Task { await model.submit() }
            } label: {
                if model.state.isLoading { ProgressView() } else { Text("Entrar").frame(maxWidth: .infinity) }
            }
            .buttonStyle(.borderedProminent)
            .disabled(!model.state.canSubmit)
        }
        .textFieldStyle(.roundedBorder)
        .padding()
    }
}`,
          kotlin: String.raw`// presentation/LoginScreen.kt
@Composable
fun LoginScreen(viewModel: LoginViewModel, onLoggedIn: (Session) -> Unit) {
    val state by viewModel.state.collectAsStateWithLifecycle()

    LaunchedEffect(Unit) { viewModel.loggedIn.collect(onLoggedIn) }   // navegación

    Column(Modifier.fillMaxSize().padding(24.dp), verticalArrangement = Arrangement.spacedBy(16.dp)) {
        Text("Inicia sesión", style = MaterialTheme.typography.headlineLarge)

        OutlinedTextField(
            value = state.email, onValueChange = viewModel::onEmailChange,
            label = { Text("Correo") }, singleLine = true,
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Email),
            modifier = Modifier.fillMaxWidth(),
        )
        OutlinedTextField(
            value = state.password, onValueChange = viewModel::onPasswordChange,
            label = { Text("Contraseña") }, singleLine = true,
            visualTransformation = PasswordVisualTransformation(),
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Password),
            modifier = Modifier.fillMaxWidth(),
        )
        state.errorMessage?.let { Text(it, color = MaterialTheme.colorScheme.error) }

        Button(onClick = viewModel::submit, enabled = state.canSubmit, modifier = Modifier.fillMaxWidth()) {
            if (state.isLoading) CircularProgressIndicator(Modifier.size(20.dp)) else Text("Entrar")
        }
    }
}`,
        },
        tip: '`textContentType(.username/.password)` en iOS y los tipos de teclado en Android permiten que el **gestor de contraseñas** del sistema autocomplete. Es un detalle de UX que vive, correctamente, en la vista.',
      },
      {
        h: 'Paso 15 · ¿Login o inicio? La raíz de la app',
        p: 'Alguien tiene que decidir qué pantalla mostrar: **login** si no hay sesión, **inicio** si la hay. Ese “alguien” es la raíz de la app, con un pequeño modelo que es la **fuente única de verdad** de la sesión. Al arrancar usa `RestoreSessionUseCase`; al hacer login guarda la sesión; al cerrar sesión usa `LogoutUseCase`.',
        code: {
          swift: String.raw`// App/RootView.swift
@Observable @MainActor
final class SessionModel {
    private(set) var session: Session?
    private let restore: RestoreSessionUseCase
    private let logout: LogoutUseCase

    init(restore: RestoreSessionUseCase, logout: LogoutUseCase) {
        self.restore = restore; self.logout = logout
        session = restore.execute()                    // ¿hay sesión válida guardada?
    }
    func didLogIn(_ session: Session) { self.session = session }
    func signOut() async { await logout.execute(); session = nil }
}

struct RootView: View {
    @State var sessionModel: SessionModel
    let container: AppContainer

    var body: some View {
        if let session = sessionModel.session {
            HomeView(user: session.user) { Task { await sessionModel.signOut() } }
        } else {
            LoginView(model: container.makeLoginViewModel(onLoggedIn: sessionModel.didLogIn))
        }
    }
}`,
          kotlin: String.raw`// app/SessionViewModel.kt
class SessionViewModel(
    private val restore: RestoreSessionUseCase,
    private val logout: LogoutUseCase,
) : ViewModel() {
    // Checking mientras se lee el almacenamiento; luego LoggedIn o LoggedOut
    private val _session = MutableStateFlow<SessionState>(SessionState.Checking)
    val session: StateFlow<SessionState> = _session.asStateFlow()

    init { viewModelScope.launch { _session.value = restore()?.let(SessionState::LoggedIn) ?: SessionState.LoggedOut } }
    fun didLogIn(session: Session) { _session.value = SessionState.LoggedIn(session) }
    fun signOut() = viewModelScope.launch { logout(); _session.value = SessionState.LoggedOut }
}

sealed interface SessionState {
    data object Checking : SessionState
    data object LoggedOut : SessionState
    data class LoggedIn(val session: Session) : SessionState
}

// app/RootScreen.kt
@Composable
fun RootScreen(sessionVm: SessionViewModel, loginVm: () -> LoginViewModel) {
    when (val s = sessionVm.session.collectAsStateWithLifecycle().value) {
        SessionState.Checking -> Box(Modifier.fillMaxSize(), Alignment.Center) { CircularProgressIndicator() }
        SessionState.LoggedOut -> LoginScreen(viewModel(initializer = { loginVm() }), onLoggedIn = sessionVm::didLogIn)
        is SessionState.LoggedIn -> HomeScreen(user = s.session.user, onSignOut = { sessionVm.signOut() })
    }
}`,
        },
        deep: 'En iOS, `restore.execute()` es síncrono porque el Keychain lo es; en Android, DataStore es asíncrono, por eso existe el estado `Checking` (puedes combinarlo con la *splash screen* API para no mostrar un parpadeo). En apps grandes, la sesión suele exponerse como un flujo observable (`AsyncStream` / `Flow<Session?>`) desde un `SessionRepository`, para que cualquier parte de la app reaccione si el servidor invalida el token (por ejemplo, un 401 en otra pantalla dispara el logout global).',
      },
    ],
    summary: [
      'Un tipo de **estado** describe todo lo que la pantalla muestra; `canSubmit` evita lógica en la vista.',
      'El **ViewModel** llama al caso de uso, maneja “cargando” y **traduce** `AuthError` a mensajes.',
      'La **vista** es tonta: dibuja el estado y avisa de acciones.',
      'La **raíz** decide login o inicio con una sola fuente de verdad de la sesión.',
    ],
    sources: [apple('observation', 'Observation'), apple('swiftui', 'SwiftUI'), android('topic/architecture/ui-layer', 'UI layer'), android('topic/architecture/ui-layer/events', 'UI events')],
    lessons: [
      {
        title: 'Estado y ViewModel',
        questions: [
          { t: 'mc', q: '¿Qué es `canSubmit`?', opts: ['Una propiedad calculada que dice si el botón debe estar activo', 'Un caso de uso', 'Un error', 'Un endpoint'], a: 0, ex: 'Así la vista no tiene que decidirlo.' },
          { t: 'mc', q: '¿Quién convierte `AuthError.invalidCredentials` en “Correo o contraseña incorrectos”?', opts: ['El ViewModel (presentación)', 'El dominio', 'La API', 'El servidor'], a: 0, ex: 'Los textos para la persona son de presentación.' },
          { t: 'mc', q: '¿Cómo recibe el ViewModel el `LoginUseCase`?', opts: ['Por su constructor (inyección)', 'Lo crea por dentro', 'Desde una variable global', 'Desde la vista'], a: 0, ex: 'Así puede probarse con un caso de uso que use falsos.' },
          { t: 'tf', q: 'Si agregas un error nuevo al dominio, el switch/when exhaustivo te obliga a escribir su mensaje.', a: true, ex: 'Ventaja de errores tipados y sealed classes.' },
          { t: 'mc', q: 'En Kotlin, ¿por qué la navegación se emite con un Channel y no con un booleano en el estado?', opts: ['Para que sea un evento de una sola vez y no se repita', 'Porque es más rápido', 'Porque Compose no acepta booleanos', 'Por estética'], a: 0, ex: 'Un booleano podría disparar la navegación otra vez al recomponer.' },
        ],
      },
      {
        title: 'Vista y raíz',
        questions: [
          { t: 'mc', q: '¿Qué NO debe hacer la vista del login?', opts: ['Validar el correo o llamar a la red', 'Mostrar el estado', 'Avisar que tocaron “Entrar”', 'Mostrar un indicador de carga'], a: 0, ex: 'La vista es tonta a propósito.' },
          { t: 'mc', q: '¿Qué campo oculta la contraseña en SwiftUI?', opts: ['SecureField', 'TextField', 'Label', 'Text'], a: 0, ex: 'En Compose: PasswordVisualTransformation.' },
          { t: 'mc', q: '¿Quién decide si se muestra el login o el inicio?', opts: ['La raíz con un modelo de sesión (fuente única de verdad)', 'Cada pantalla por su cuenta', 'El servidor', 'El DTO'], a: 0, ex: 'Un solo lugar evita contradicciones.' },
          { t: 'mc', q: '¿Por qué en Android existe el estado `Checking`?', opts: ['Porque leer la sesión de DataStore es asíncrono', 'Porque el login falló', 'Porque no hay internet', 'Por un error de Compose'], a: 0, ex: 'Mientras se lee, se muestra un indicador.' },
          { t: 'tf', q: 'Cambiar por completo el diseño de la pantalla de login obliga a modificar el dominio.', a: false, ex: 'Solo cambia la vista.' },
        ],
      },
    ],
  },

  /* ===================== 5.5 CONECTAR Y PROBAR ===================== */
  {
    id: 'ca-login-wiring',
    module: M5,
    title: 'Login 5 · Conectar y probar',
    subtitle: 'Composition root, pruebas por capa y repaso final',
    icon: '🔗',
    color: '#6B7280',
    intro: 'Tenemos todas las piezas. Falta **conectarlas** en un solo lugar y **probarlas**. Verás por qué todo el esfuerzo de separar capas vale la pena: probaremos las reglas del login en milisegundos, sin servidor, sin teléfono y sin pantalla.',
    glossary: [
      { term: 'Composition root', def: 'El único lugar donde se crean las implementaciones concretas y se conectan entre sí.' },
      { term: 'Contenedor (AppContainer)', def: 'Un objeto que agrupa la creación de dependencias. Puede ser manual o con una librería (Hilt, Koin).' },
      { term: 'Factory', def: 'Una función que crea objetos listos para usar, como `makeLoginViewModel()`.' },
      { term: 'Fake (falso)', def: 'Una implementación simple y funcional de un puerto para pruebas, por ejemplo un `SessionStore` en memoria.' },
      { term: 'Stub', def: 'Un falso que devuelve respuestas predefinidas.' },
      { term: 'Spy', def: 'Un falso que registra cómo fue llamado, para verificarlo después.' },
      { term: 'Swift Testing / kotlin.test + runTest', def: 'Frameworks para escribir pruebas; `runTest` ejecuta código con corrutinas en pruebas de Kotlin.' },
      { term: 'Prueba unitaria / de integración', def: 'Unitaria: prueba una pieza aislada. Integración: prueba varias piezas juntas (por ejemplo, API + mapper con JSON real de ejemplo).' },
    ],
    reading: [
      {
        h: 'Paso 16 · El composition root',
        p: 'Un solo lugar crea **todo**: la API con su URL, el almacenamiento seguro, el repositorio, los casos de uso y las fábricas de ViewModels. Es el **único** archivo que conoce las clases concretas (`RemoteAuthRepository`, `KeychainSessionStore`…). El resto del código solo conoce contratos.',
        code: {
          swift: String.raw`// App/AppContainer.swift
@MainActor
struct AppContainer {
    private let clock: Clock = SystemClock()
    private let store: SessionStore = KeychainSessionStore()
    private let repository: AuthRepository

    init(baseURL: URL = URL(string: "https://api.miapp.com/")!) {
        let api = AuthAPI(baseURL: baseURL, session: .shared)
        repository = RemoteAuthRepository(api: api, clock: clock)
    }

    func makeSessionModel() -> SessionModel {
        SessionModel(
            restore: RestoreSessionUseCase(store: store, clock: clock),
            logout: LogoutUseCase(repository: repository, store: store)
        )
    }

    func makeLoginViewModel(onLoggedIn: @escaping (Session) -> Void) -> LoginViewModel {
        LoginViewModel(login: LoginUseCase(repository: repository, store: store), onLoggedIn: onLoggedIn)
    }
}

// App/MiApp.swift
@main
struct MiApp: App {
    let container = AppContainer()
    var body: some Scene {
        WindowGroup { RootView(sessionModel: container.makeSessionModel(), container: container) }
    }
}`,
          kotlin: String.raw`// app/AppContainer.kt
class AppContainer(context: Context) {
    private val clock: Clock = SystemClock
    private val json = Json { ignoreUnknownKeys = true }

    private val api: AuthApi = Retrofit.Builder()
        .baseUrl("https://api.miapp.com/")
        .addConverterFactory(json.asConverterFactory("application/json".toMediaType()))
        .build()
        .create(AuthApi::class.java)

    private val store: SessionStore = EncryptedSessionStore(context.sessionDataStore, KeystoreEncryptor("session_key"))
    private val repository: AuthRepository = RemoteAuthRepository(api, clock)

    fun makeSessionViewModel() = SessionViewModel(
        restore = RestoreSessionUseCase(store, clock),
        logout = LogoutUseCase(repository, store),
    )
    fun makeLoginViewModel() = LoginViewModel(LoginUseCase(repository, store))
}

// app/MiApp.kt
class MiApp : Application() {
    lateinit var container: AppContainer
    override fun onCreate() { super.onCreate(); container = AppContainer(this) }
}

// app/MainActivity.kt
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val container = (application as MiApp).container
        setContent {
            val sessionVm: SessionViewModel = viewModel(initializer = { container.makeSessionViewModel() })
            RootScreen(sessionVm, loginVm = container::makeLoginViewModel)
        }
    }
}`,
        },
        deep: 'En Android, muchos equipos usan **Hilt**: los `@Module` con `@Provides`/`@Binds` sustituyen al `AppContainer` (`@Binds abstract fun bindAuth(impl: RemoteAuthRepository): AuthRepository`) y los ViewModels se anotan con `@HiltViewModel`. En iOS hay librerías como Factory o swift-dependencies, aunque un contenedor manual como este escala bien en muchas apps. Lo importante no es la herramienta, sino que **la creación de objetos concretos viva en un solo lugar**. `context.sessionDataStore` sería una extensión `val Context.sessionDataStore by preferencesDataStore("session")`.',
      },
      {
        h: 'Paso 17 · Los falsos para pruebas',
        p: 'Como el dominio depende de **contratos**, podemos crear implementaciones falsas muy simples. Deben comportarse como las reales en lo importante (Liskov): el `SessionStore` falso devuelve lo último guardado y nada después de `clear()`.',
        code: {
          swift: String.raw`// Tests/Fakes.swift
final class FakeAuthRepository: AuthRepository, @unchecked Sendable {
    var result: Result<Session, AuthError> = .failure(.unknown)
    private(set) var loginCalls = 0                    // spy: cuántas veces se llamó

    func login(email: Email, password: Password) async throws(AuthError) -> Session {
        loginCalls += 1
        return try result.get()
    }
    func logout(accessToken: String) async {}
}

final class InMemorySessionStore: SessionStore, @unchecked Sendable {
    private var stored: Session?
    func save(_ session: Session) throws { stored = session }
    func load() -> Session? { stored }
    func clear() { stored = nil }
}

struct FixedClock: Clock { let date: Date; func now() -> Date { date } }

extension Session {
    static func sample(expiresAt: Date = .distantFuture) -> Session {
        Session(user: User(id: "u_42", name: "Ana", email: "ana@mail.com"),
                accessToken: "token", expiresAt: expiresAt)
    }
}`,
          kotlin: String.raw`// test/Fakes.kt
class FakeAuthRepository(var result: Result<Session> = Result.failure(AuthError.Unknown)) : AuthRepository {
    var loginCalls = 0                                  // spy: cuántas veces se llamó
        private set
    override suspend fun login(email: Email, password: Password): Session {
        loginCalls++
        return result.getOrThrow()
    }
    override suspend fun logout(accessToken: String) {}
}

class InMemorySessionStore : SessionStore {
    private var stored: Session? = null
    override suspend fun save(session: Session) { stored = session }
    override suspend fun load() = stored
    override suspend fun clear() { stored = null }
}

class FixedClock(private val instant: Instant) : Clock { override fun now() = instant }

fun sampleSession(expiresAt: Instant = Instant.MAX) =
    Session(User("u_42", "Ana", "ana@mail.com"), "token", expiresAt)`,
        },
      },
      {
        h: 'Paso 18 · Probar el dominio',
        p: 'Las pruebas más valiosas: las **reglas del negocio**. Corren en milisegundos y documentan qué debe pasar.\n\n1. Correo inválido → error **y no se llama al servidor**.\n2. Login correcto → la sesión **queda guardada**.\n3. Sesión expirada → `RestoreSession` la **borra**.',
        code: {
          swift: String.raw`// Tests/LoginUseCaseTests.swift
import Testing
@testable import Auth

@Suite struct LoginUseCaseTests {
    @Test func correoInvalidoNoLlamaAlServidor() async {
        let repo = FakeAuthRepository()
        let sut = LoginUseCase(repository: repo, store: InMemorySessionStore())

        await #expect(throws: AuthError.invalidEmail) {
            try await sut.execute(email: "ana-sin-arroba", password: "12345678")
        }
        #expect(repo.loginCalls == 0)
    }

    @Test func loginCorrectoGuardaLaSesion() async throws {
        let repo = FakeAuthRepository(); repo.result = .success(.sample())
        let store = InMemorySessionStore()
        let sut = LoginUseCase(repository: repo, store: store)

        let session = try await sut.execute(email: "  ANA@mail.com ", password: "12345678")

        #expect(session == .sample())
        #expect(store.load() == .sample())
    }

    @Test(arguments: ["", "1234567"])
    func contrasenaCortaFalla(_ password: String) async {
        let sut = LoginUseCase(repository: FakeAuthRepository(), store: InMemorySessionStore())
        await #expect(throws: AuthError.passwordTooShort(min: 8)) {
            try await sut.execute(email: "ana@mail.com", password: password)
        }
    }

    @Test func sesionExpiradaSeBorra() {
        let now = Date()
        let store = InMemorySessionStore()
        try? store.save(.sample(expiresAt: now.addingTimeInterval(-10)))
        let sut = RestoreSessionUseCase(store: store, clock: FixedClock(date: now))

        #expect(sut.execute() == nil)
        #expect(store.load() == nil)
    }
}`,
          kotlin: String.raw`// test/LoginUseCaseTest.kt
class LoginUseCaseTest {

    @Test fun correoInvalidoNoLlamaAlServidor() = runTest {
        val repo = FakeAuthRepository()
        val sut = LoginUseCase(repo, InMemorySessionStore())

        assertFailsWith<AuthError.InvalidEmail> { sut("ana-sin-arroba", "12345678") }
        assertEquals(0, repo.loginCalls)
    }

    @Test fun loginCorrectoGuardaLaSesion() = runTest {
        val repo = FakeAuthRepository(Result.success(sampleSession()))
        val store = InMemorySessionStore()
        val sut = LoginUseCase(repo, store)

        val session = sut("  ANA@mail.com ", "12345678")

        assertEquals(sampleSession(), session)
        assertEquals(sampleSession(), store.load())
    }

    @Test fun contrasenaCortaFalla() = runTest {
        val sut = LoginUseCase(FakeAuthRepository(), InMemorySessionStore())
        val error = assertFailsWith<AuthError.PasswordTooShort> { sut("ana@mail.com", "1234567") }
        assertEquals(8, error.min)
    }

    @Test fun sesionExpiradaSeBorra() = runTest {
        val now = Instant.parse("2026-01-01T12:00:00Z")
        val store = InMemorySessionStore().apply { save(sampleSession(expiresAt = now.minusSeconds(10))) }
        val sut = RestoreSessionUseCase(store, FixedClock(now))

        assertNull(sut())
        assertNull(store.load())
    }
}`,
        },
      },
      {
        h: 'Paso 19 · Probar el ViewModel y los datos',
        p: '• **ViewModel**: con casos de uso que usan falsos, verificamos los **estados**: que un error del dominio se convierte en el mensaje correcto y que un éxito dispara la navegación.\n• **Datos**: el **mapper** con un JSON de ejemplo idéntico al del servidor. Si el backend cambia el formato, esta prueba avisa antes que los usuarios.',
        code: {
          swift: String.raw`// Tests/LoginViewModelTests.swift
@MainActor @Suite struct LoginViewModelTests {
    @Test func credencialesIncorrectasMuestranMensaje() async {
        let repo = FakeAuthRepository(); repo.result = .failure(.invalidCredentials)
        var loggedIn = false
        let vm = LoginViewModel(
            login: LoginUseCase(repository: repo, store: InMemorySessionStore()),
            onLoggedIn: { _ in loggedIn = true })

        vm.emailChanged("ana@mail.com"); vm.passwordChanged("12345678")
        await vm.submit()

        #expect(vm.state.errorMessage == "Correo o contraseña incorrectos.")
        #expect(vm.state.isLoading == false)
        #expect(loggedIn == false)
    }
}

// Tests/LoginMappingTests.swift
@Test func mapeaLaRespuestaDelServidor() throws {
    let json = Data(#"{"access_token":"abc","expires_in":3600,"user":{"id":"u_42","full_name":"Ana López","email":"ana@mail.com"}}"#.utf8)
    let decoder = JSONDecoder(); decoder.keyDecodingStrategy = .convertFromSnakeCase
    let now = Date(timeIntervalSince1970: 0)

    let session = try decoder.decode(LoginResponseDTO.self, from: json).toDomain(now: now)

    #expect(session.user.name == "Ana López")
    #expect(session.expiresAt == now.addingTimeInterval(3600))
}`,
          kotlin: String.raw`// test/LoginViewModelTest.kt
@OptIn(ExperimentalCoroutinesApi::class)
class LoginViewModelTest {
    @get:Rule val mainDispatcher = MainDispatcherRule()   // reemplaza Dispatchers.Main en pruebas

    @Test fun credencialesIncorrectasMuestranMensaje() = runTest {
        val repo = FakeAuthRepository(Result.failure(AuthError.InvalidCredentials))
        val vm = LoginViewModel(LoginUseCase(repo, InMemorySessionStore()))

        vm.onEmailChange("ana@mail.com"); vm.onPasswordChange("12345678")
        vm.submit()
        advanceUntilIdle()

        assertEquals("Correo o contraseña incorrectos.", vm.state.value.errorMessage)
        assertFalse(vm.state.value.isLoading)
    }
}

// test/LoginMappingTest.kt
class LoginMappingTest {
    @Test fun mapeaLaRespuestaDelServidor() {
        val json = """{"access_token":"abc","expires_in":3600,"user":{"id":"u_42","full_name":"Ana López","email":"ana@mail.com"}}"""
        val now = Instant.EPOCH

        val session = Json.decodeFromString<LoginResponseDto>(json).toDomain(now)

        assertEquals("Ana López", session.user.name)
        assertEquals(now.plusSeconds(3600), session.expiresAt)
    }
}`,
        },
        deep: '`MainDispatcherRule` es una regla de JUnit habitual que llama a `Dispatchers.setMain(StandardTestDispatcher())` antes de cada prueba y `resetMain()` después (está en la guía de pruebas de corrutinas de Android). En la pirámide de pruebas: **muchas** pruebas de dominio, **varias** de ViewModel y mappers, **algunas** de integración del repositorio contra un servidor falso (URLProtocol en iOS, MockWebServer en Android) y **pocas** de UI de extremo a extremo (XCUITest / Compose UI tests).',
      },
      {
        h: 'Repaso: qué ganamos y cómo extenderlo',
        p: 'Recorre el resultado con los principios del curso:\n\n• **Regla de dependencia**: Presentación y Datos dependen del Dominio; el Dominio no depende de nada.\n• **SRP**: cada archivo cambia por una razón (reglas, formato del servidor, almacenamiento, diseño).\n• **ISP + DIP**: puertos pequeños definidos por el dominio.\n• **OCP**: para agregar “Iniciar sesión con Apple/Google” creas un nuevo caso de uso o repositorio; `LoginUseCase` no cambia.\n• **LSP**: los falsos cumplen el contrato, por eso las pruebas dicen la verdad.\n\n¿Qué cambia si…?',
        diagram: {
          kind: 'compare',
          left: '🔄 Si cambia…',
          right: '📁 Archivos que tocas',
          rows: [
            ['El diseño de la pantalla', 'Solo `LoginView` / `LoginScreen`'],
            ['Los nombres del JSON del backend', 'DTO + mapper'],
            ['Las reglas de contraseña (ahora 10 caracteres)', 'Solo `Password`'],
            ['Keychain por otro almacenamiento', 'Una nueva implementación de `SessionStore` + composition root'],
            ['Un mensaje de error', 'Solo el ViewModel (`message(for:)` / `toMessage()`)'],
            ['Agregar login con Apple / Google', 'Nuevo caso de uso + repositorio; lo demás intacto'],
          ],
          caption: 'Cada cambio toca pocas piezas, y siempre las esperadas.',
        },
        tip: 'Ejercicio para practicar: agrega un caso de uso **“¿Olvidaste tu contraseña?”** (`RequestPasswordResetUseCase`) siguiendo los mismos pasos: regla (`Email`), puerto, implementación en datos, estado + ViewModel + vista, conexión y pruebas.',
      },
    ],
    summary: [
      'El **composition root** es el único lugar que conoce las clases concretas.',
      'Los **falsos** (fake, stub, spy) sustituyen a los puertos y deben respetar su contrato.',
      'Las pruebas de **dominio** corren en milisegundos sin red ni pantalla.',
      'Se prueban también el **ViewModel** (estados y mensajes) y el **mapper** (JSON real de ejemplo).',
      'Cada cambio futuro toca **pocas piezas y siempre las esperadas**: ese es el valor de Clean Architecture.',
    ],
    sources: [apple('testing', 'Swift Testing'), android('kotlin/coroutines/test', 'Testing Kotlin coroutines on Android'), android('training/dependency-injection/hilt-android', 'Dependency injection with Hilt'), CA],
    lessons: [
      {
        title: 'Conectar',
        questions: [
          { t: 'mc', q: '¿Qué archivo conoce `KeychainSessionStore` y `RemoteAuthRepository`?', opts: ['Solo el composition root (AppContainer)', 'El dominio', 'La vista', 'Todos'], a: 0, ex: 'El resto conoce solo contratos.' },
          { t: 'mc', q: 'En Android, ¿qué librería suele sustituir al AppContainer manual?', opts: ['Hilt', 'Retrofit', 'Room', 'Compose'], a: 0, ex: 'Con @Module, @Binds y @HiltViewModel.' },
          { t: 'tf', q: 'Lo importante del composition root es usar una librería de inyección.', a: false, ex: 'Lo importante es que la creación de objetos concretos viva en un solo lugar.' },
          { t: 'mc', q: '¿Qué es un “spy”?', opts: ['Un falso que registra cómo fue llamado', 'Un error de seguridad', 'Un DTO', 'Un tipo de vista'], a: 0, ex: 'Como `loginCalls` en FakeAuthRepository.' },
          { t: 'mc', q: '¿Por qué `InMemorySessionStore` debe devolver nil tras `clear()`?', opts: ['Para cumplir el contrato (Liskov) y que las pruebas digan la verdad', 'Por estética', 'Porque lo exige Swift', 'No importa'], a: 0, ex: 'El falso debe comportarse como el real en lo importante.' },
        ],
      },
      {
        title: 'Probar y extender',
        questions: [
          { t: 'mc', q: 'Con correo inválido, ¿qué verifica la prueba además del error?', opts: ['Que no se llamó al servidor (loginCalls == 0)', 'Que se guardó la sesión', 'Que la vista cambió de color', 'Nada más'], a: 0, ex: 'La regla se aplica antes de la red.' },
          { t: 'mc', q: '¿Qué prueba avisa si el backend cambia el formato del JSON?', opts: ['La prueba del mapper con un JSON de ejemplo', 'La prueba del Email', 'La prueba de la vista', 'Ninguna'], a: 0, ex: 'Usa una respuesta idéntica a la del servidor.' },
          { t: 'mc', q: 'Cambian las reglas: la contraseña ahora requiere 10 caracteres. ¿Qué tocas?', opts: ['Solo `Password`', 'Toda la app', 'La API y la vista', 'El Keychain'], a: 0, ex: 'La regla vive en un solo lugar.' },
          { t: 'mc', q: 'Para agregar login con Apple/Google, ¿qué haces?', opts: ['Un nuevo caso de uso y repositorio sin tocar LoginUseCase', 'Reescribir LoginUseCase', 'Editar la vista de correo', 'Cambiar el dominio de Email'], a: 0, ex: 'OCP: extender sin modificar.' },
          { t: 'order', q: 'Ordena la pirámide de pruebas de más a menos cantidad.', lines: ['Pruebas de dominio', 'Pruebas de ViewModel y mappers', 'Pruebas de integración del repositorio', 'Pruebas de UI de extremo a extremo'], ex: 'Muchas rápidas abajo, pocas lentas arriba.' },
        ],
      },
    ],
  },
]
