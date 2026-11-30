// Curso EHS México · Módulo 1: arquitectura legal y gestión preventiva de la SST.
// Basado en la Ley Federal del Trabajo, el Reglamento Federal de Seguridad y Salud en el Trabajo (RFSST),
// las Normas Oficiales Mexicanas de la STPS (NOM-030-STPS-2009, NOM-019-STPS-2011) e ISO 45001:2018.
import { link } from '../sources.js'

const M = 'Módulo 1 · Arquitectura legal y gestión preventiva de la SST'

export const stps = link('STPS · Secretaría del Trabajo y Previsión Social', 'https://www.gob.mx/stps')
export const dofRfsst = link('DOF · Reglamento Federal de Seguridad y Salud en el Trabajo (RFSST, 2014)', 'https://www.dof.gob.mx/nota_detalle.php?codigo=5368114')
export const nom030 = link('DOF · NOM-030-STPS-2009, Servicios preventivos de seguridad y salud en el trabajo', 'https://www.dof.gob.mx/normasOficiales/3836/stps11_C/stps11_C.html')
export const nom019 = link('DOF · NOM-019-STPS-2011, Constitución, integración, organización y funcionamiento de las comisiones de seguridad e higiene', 'https://www.dof.gob.mx/normasOficiales/4567/stps11_C/stps11_C.htm')
export const iso45001 = link('ISO · ISO 45001:2018, Occupational health and safety management systems', 'https://www.iso.org/standard/63787.html')
export const lft = link('Cámara de Diputados · Ley Federal del Trabajo, Título Noveno (Riesgos de Trabajo)', 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf')

export const ehsMxModule1 = [
  /* ===================== 1. ARQUITECTURA LEGAL Y GESTIÓN PREVENTIVA ===================== */
  {
    id: 'ehs-mx-legal-gestion',
    module: M,
    title: 'Arquitectura legal y gestión preventiva de la SST',
    subtitle: 'LFT, RFSST, NOM-030, NOM-019, ISO 45001 e IPERC',
    icon: '⚖️',
    color: '#0F766E',
    sources: [lft, dofRfsst, nom030, nom019, iso45001, stps],
    reading: [
      {
        h: 'La pirámide legal de la SST en México',
        p: 'La seguridad y salud en el trabajo (SST) en México no nace de una sola ley: es un **sistema jerárquico de normas** que se complementan. En la cúspide está la **Constitución Política** (artículo 123, apartado A, fracción XV), que obliga a observar los preceptos legales sobre higiene y seguridad. La **Ley Federal del Trabajo (LFT)** convierte ese mandato en responsabilidades del patrón —entre ellas, la fracción XVI del artículo 132— y regula accidentes, enfermedades de trabajo y la Comisión de Seguridad e Higiene en su Título Noveno.\n\nUn nivel abajo está el **Reglamento Federal de Seguridad y Salud en el Trabajo (RFSST, 2014)**, que desarrolla cómo identificar, analizar, controlar y documentar los riesgos, incluido el diagnóstico y programa de SST. El **Reglamento General de Inspección del Trabajo y Aplicación de Sanciones (RGITAS)** completa la estructura al definir el procedimiento de inspección, la comparecencia, el requerimiento documental y el acta circunstanciada. Finalmente, la base técnica son las **Normas Oficiales Mexicanas (NOM-STPS)**, obligatorias y específicas para ruido, altura, químicos, comisiones, servicios preventivos y otros riesgos.\n\nLos estándares corporativos, **ISO 45001** y requisitos de clientes, se incorporan como “otros requisitos”: pueden ser más exigentes, pero nunca reducen el piso legal mexicano.',
        code: 'Constitución (Art. 123-A-XV)\n  └─ Ley Federal del Trabajo (Art. 132-XVI y Título Noveno)\n       ├─ Reglamento Federal de SST (RFSST)\n       ├─ Reglamento General de Inspección y Sanciones (RGITAS)\n       └─ Normas Oficiales Mexicanas (NOM-STPS / NOM-SEMARNAT)\n            └─ ISO 45001, clientes y procedimientos internos',
      },
      {
        h: 'Analogía: el edificio y sus cimientos',
        p: 'Piensa en la SST como un **edificio**. La Constitución y la LFT son los **cimientos**: no se ven todos los días, pero sin ellos nada se sostiene y marcan el derecho irrenunciable del trabajador a un entorno seguro. El RFSST es la **estructura**: columnas y vigas que distribuyen la obligación general en responsabilidades concretas (diagnóstico, programa, capacitación, comisiones). Las NOM son los **acabados especializados**: el NOM-030 es la instalación eléctrica (servicios preventivos internos), el NOM-019 es la red de alarmas contra incendio (comisión de seguridad e higiene) y así sucesivamente, cada una resuelve un riesgo o proceso específico. Si quitas los cimientos, de nada sirven los acabados; si solo tienes cimientos sin acabados, el edificio no protege de la lluvia ni del frío. La gestión preventiva es, precisamente, el **mantenimiento continuo** de todo el edificio: inspección, corrección y mejora constantes.',
        example: 'Una fábrica que solo tiene extintores (un "acabado" aislado) pero no un diagnóstico de riesgos, una comisión de seguridad e higiene activa ni un programa documentado, tiene "decoración" sin estructura: ante una auditoría de la STPS o un accidente grave, no podrá demostrar gestión preventiva real, aunque cumpla ese requisito puntual.',
      },
      {
        h: 'NOM-030-STPS-2009: servicios preventivos de seguridad y salud en el trabajo',
        p: 'Esta norma obliga al patrón a contar con **servicios preventivos de seguridad y salud en el trabajo (SPSST)**, propios o contratados, que realicen cuatro funciones centrales: (1) elaborar el **diagnóstico de seguridad y salud en el trabajo**, identificando agentes y condiciones peligrosas o inseguras; (2) elaborar y dar seguimiento al **programa de seguridad y salud en el trabajo** derivado de ese diagnóstico, con actividades, responsables y fechas; (3) **investigar las causas** de accidentes y enfermedades de trabajo para prevenir su recurrencia; y (4) llevar **registros y estadísticas** de accidentes, enfermedades e índices de siniestralidad. El tamaño de la empresa (según número de trabajadores y grado de riesgo del centro de trabajo) determina si los SPSST deben ser internos, mixtos o pueden contratarse externamente.',
        code: 'Diagnóstico de SST → Programa de SST → Investigación de causas → Registros y estadísticas\n(ciclo que se repite cada periodo, igual que un ciclo PHVA)',
      },
      {
        h: 'NOM-019-STPS-2011: la Comisión de Seguridad e Higiene',
        p: 'Toda empresa, sin importar el número de trabajadores, debe **constituir al menos una Comisión de Seguridad e Higiene**, integrada de forma **bipartita** (igual número de representantes del patrón y de los trabajadores). Sus funciones principales son: investigar accidentes y enfermedades de trabajo, vigilar el cumplimiento de las disposiciones de SST, practicar **recorridos de verificación** mensuales (o según el grado de riesgo) y proponer medidas preventivas y correctivas. La norma exige actas de constitución, actas de verificación con hallazgos y seguimiento, y la difusión de los resultados entre los trabajadores. La comisión es el mecanismo legal de **participación bipartita** que conecta el diagnóstico técnico (NOM-030) con la realidad del piso de producción.',
        example: 'En una planta con 300 trabajadores y riesgo medio, la Comisión de Seguridad e Higiene hace un recorrido mensual, levanta acta señalando una fuga de aceite en el área de prensas, y da seguimiento hasta que el área de mantenimiento confirma la corrección; ese ciclo documentado es justo lo que un inspector de la STPS solicita revisar.',
      },
      {
        h: 'ISO 45001:2018: el sistema de gestión que cierra el círculo',
        p: 'Mientras la legislación mexicana exige resultados puntuales (diagnóstico, programa, comisión, registros), **ISO 45001:2018** aporta la **estructura de sistema de gestión** que integra todo eso en un ciclo de mejora continua **PHVA (Planificar-Hacer-Verificar-Actuar)**. Sus puntos críticos son liderazgo (cláusula 5), consulta y participación (5.4), peligros y oportunidades (6.1.2), requisitos legales (6.1.3), competencia (7.2), control operacional (8.1), evaluación del cumplimiento (9.1) y acción correctiva (10.2). Adoptar ISO 45001 no sustituye la NOM-030 ni la NOM-019: las **incorpora como requisitos legales aplicables** dentro del sistema. Una certificación con carpeta impecable puede fallar si, al entrevistar a un soldador o recorrer el almacén, el auditor comprueba que los controles no coinciden con la operación real.',
        diagram: {
          kind: 'flow',
          steps: [
            { icon: '📋', t: 'Planificar', d: 'diagnóstico, IPERC, requisitos legales (LFT, NOM)', c: '#0F766E' },
            { icon: '🛠️', t: 'Hacer', d: 'programa de SST, capacitación, controles', c: '#2563EB' },
            { icon: '🔍', t: 'Verificar', d: 'recorridos de la comisión, auditorías internas', c: '#D97706' },
            { icon: '🔄', t: 'Actuar', d: 'corrección, mejora continua, nuevo diagnóstico', c: '#DC2626' },
          ],
          arrows: ['', '', ''],
          caption: 'El ciclo PHVA de ISO 45001 es el motor que hace vivo al cumplimiento legal mexicano.',
        },
      },
      {
        h: 'La matriz IPERC y la jerarquía de controles',
        p: 'La **IPERC** (Identificación de Peligros, Evaluación y control de Riesgos) es la herramienta técnica común a la NOM-030 y a ISO 45001 para construir el diagnóstico de SST. Para cada actividad se identifican los **peligros** (fuentes con potencial de daño), se estima el **riesgo** combinando probabilidad y severidad (una matriz típica usa escalas de 1 a 5, donde riesgo = probabilidad × severidad), y se asignan **controles** siguiendo la **jerarquía de controles**, de mayor a menor eficacia: (1) **eliminación** del peligro, (2) **sustitución** por algo menos peligroso, (3) **controles de ingeniería** (barreras, ventilación, guardas), (4) **controles administrativos** (procedimientos, señalización, rotación de personal) y (5) **equipo de protección personal (EPP)**, que es la última línea de defensa, no la primera.',
        diagram: {
          kind: 'compare',
          left: '🏗️ Nivel de control',
          right: '🎯 Ejemplo en planta mexicana',
          rows: [
            ['1. Eliminación', 'Quitar una máquina obsoleta que genera polvo'],
            ['2. Sustitución', 'Cambiar un solvente tóxico por uno de baja toxicidad'],
            ['3. Ingeniería', 'Instalar guardas y extracción localizada'],
            ['4. Administrativos', 'Procedimiento, permiso de trabajo, rotación'],
            ['5. EPP', 'Casco, lentes, guantes, respirador'],
          ],
          caption: 'Un IPERC maduro combina varios niveles; el EPP nunca va solo.',
        },
      },
      {
        h: 'Aplicación en empresas mexicanas, auditorías de la STPS y certificación',
        p: 'En la práctica, una empresa en México que opera correctamente su gestión preventiva muestra evidencia encadenada: el **diagnóstico de SST** (NOM-030) alimenta la **matriz IPERC**, que a su vez define el **programa de seguridad y salud en el trabajo** con responsables y fechas; la **Comisión de Seguridad e Higiene** (NOM-019) da seguimiento mensual mediante recorridos y actas; y si la empresa busca o mantiene la **certificación ISO 45001**, todo lo anterior se integra en el sistema de gestión con auditorías internas y revisión por la dirección. Cuando la STPS realiza una **inspección** (ordinaria, extraordinaria o por accidente), solicita precisamente esta cadena de evidencia documental: diagnóstico vigente, programa con avances, actas de la comisión, registros de capacitación y de accidentes, y constancias de competencia de los servicios preventivos. La ausencia de cualquier eslabón —por ejemplo, una comisión que no sesiona o un IPERC sin actualizar tras un cambio de proceso— es de los hallazgos más comunes en actas de inspección y en auditorías de certificación.',
        code: 'Checklist mínimo para una inspección de la STPS:\n[ ] Diagnóstico de SST vigente y firmado (NOM-030)\n[ ] Programa de SST con avances, responsables, recursos y fechas\n[ ] Matriz IPERC actualizada por área, turno y cambio de proceso\n[ ] Acta constitutiva, integrantes y última elección/verificación NOM-019\n[ ] Actas de recorridos con hallazgo, responsable, fecha y evidencia de cierre\n[ ] DC-3, relación de asistencia, temario e instructor cuando proceda\n[ ] Registros de accidentes/enfermedades, avisos e indicadores\n[ ] Estudios, dictámenes y constancias vigentes según exposición\n[ ] Evidencia física coherente con lo declarado ante inspección/auditoría',
      },
      {
        h: 'Plantilla: Diagnóstico de Seguridad y Salud en el Trabajo',
        p: 'Esta plantilla resume los campos mínimos que exige un diagnóstico de SST conforme a la NOM-030-STPS-2009, listo para adaptarse a cualquier centro de trabajo y servir de insumo directo a la matriz IPERC y al programa de SST.',
        code: 'DIAGNÓSTICO DE SEGURIDAD Y SALUD EN EL TRABAJO\n================================================\nCódigo: SST-DIAG-01      Versión: 01      Fecha: 25/11/2026\nCentro: Planta Toluca    Trabajadores: 185    Turnos: 3\nAlcance: Producción, almacén, mantenimiento y servicios auxiliares\n\nID | Área / actividad | Peligro y evento | Expuestos | Controles actuales\n01 | Prensas / cambio de matriz | Atrapamiento por liberación de energía | 4 | Candado, guarda y permiso\n02 | Almacén / carga manual | Sobreesfuerzo al mover cajas de 32 kg | 8 | Carro disponible\n\nID | P  | S  | Riesgo inicial | Acción por jerarquía | Responsable | Fecha | Riesgo residual\n01 | 3  | 5  | 15 ALTO        | Validar LOTO y enclavamiento | Mantenimiento | 05/12/2026 | 5 BAJO\n02 | 4  | 4  | 16 ALTO        | Ayuda mecánica + rotación   | Logística     | 03/12/2026 | 8 MEDIO\n\nEvidencia revisada: recorridos, entrevistas, registros de incidentes, mediciones,\nlistado de químicos, DC-3, permisos de trabajo y observaciones por turno.\n\nConclusiones / prioridades:\n- Riesgos altos: bloqueo energético y cargas de 32 kg.\n- Requisito: actualizar programa, responsables, recursos y eficacia esperada.\n\nElaboró SPSST: Ing. Laura Méndez | cédula: __________ | firma: __________\nValidó patrón/gerencia: Sofía Ortega               | firma: __________\nPresentado a la Comisión: 28/11/2026              | acuse: __________\nPróxima revisión / disparador: 12 meses o cambio de proceso, instalación, personal o incidencia',
      },
      {
        h: 'Fuentes oficiales',
        p: '• Ley Federal del Trabajo, Título Noveno "Riesgos de Trabajo" (Cámara de Diputados).\n• Reglamento Federal de Seguridad y Salud en el Trabajo, Diario Oficial de la Federación (2014).\n• NOM-030-STPS-2009, Servicios preventivos de seguridad y salud en el trabajo.\n• NOM-019-STPS-2011, Constitución, integración, organización y funcionamiento de las comisiones de seguridad e higiene.\n• ISO 45001:2018, Occupational health and safety management systems — Requirements with guidance for use.\n• Portal de normatividad en SST de la STPS (gob.mx/stps).',
      },
    ],
    lessons: [
      {
        title: 'Marco legal y gestión preventiva',
        questions: [
          { t: 'mc', q: '¿Qué norma obliga a contar con servicios preventivos que elaboren el diagnóstico y el programa de seguridad y salud en el trabajo?', opts: ['NOM-030-STPS-2009', 'NOM-019-STPS-2011', 'ISO 45001:2018', 'Ley Federal del Trabajo'], a: 0, ex: 'La NOM-030-STPS-2009 regula los servicios preventivos de SST: diagnóstico, programa, investigación de causas y registros.' },
          { t: 'mc', q: '¿Cuál es el primer nivel, el más eficaz, de la jerarquía de controles ante un riesgo identificado en la matriz IPERC?', opts: ['Eliminación del peligro', 'Equipo de protección personal (EPP)', 'Controles administrativos', 'Controles de ingeniería'], a: 0, ex: 'La jerarquía va de mayor a menor eficacia: eliminación, sustitución, ingeniería, administrativos y, al final, EPP.' },
          { t: 'tf', q: 'La Comisión de Seguridad e Higiene que exige la NOM-019-STPS-2011 debe integrarse de forma bipartita, con igual número de representantes del patrón y de los trabajadores.', a: true, ex: 'La norma exige representación paritaria entre patrón y trabajadores, con funciones de vigilancia e investigación.' },
          { t: 'fill', q: 'Completa el ciclo de mejora continua de ISO 45001 que integra el cumplimiento legal mexicano.', code: 'Planificar (diagnóstico e IPERC) → Hacer (programa y capacitación) → ___ (recorridos y auditorías) → Actuar (corrección y mejora)', opts: ['Verificar', 'Certificar', 'Delegar', 'Documentar'], a: 'Verificar', ex: 'El ciclo PHVA de ISO 45001 es Planificar-Hacer-Verificar-Actuar; "Verificar" corresponde a recorridos de la comisión y auditorías internas.' },
          { t: 'order', q: 'Ordena la jerarquía legal de la SST en México, de la norma más general a la más específica.', lines: ['Constitución (Art. 123-A-XV)', 'Ley Federal del Trabajo', 'Reglamento Federal de Seguridad y Salud en el Trabajo', 'Normas Oficiales Mexicanas (NOM-STPS)'], ex: 'La pirámide legal parte de la Constitución, baja a la LFT, luego al RFSST y finalmente a las NOM, que son las más técnicas y específicas.' },
        ],
      },
    ],
  },
]
