//header
const nombre = "Jose Carlos Roque Iriarte"
const titulo = "Desarrollador de Software Junior"
const correo = "14007251@galileo.edu"
const telefono = "39773900"

//main
const informacion_sobre_mi = "Profesional del área de tecnología con sólida experiencia en el desarrollo de sistemas backend utilizando Java y en constante especialización en frameworks modernos de frontend como Angular. Cuento con un dominio avanzado de entornos Linux (Fedora) y herramientas de diseño técnico como Inkscape y GIMP para la creación de activos digitales. Me distingo por una mentalidad analítica y emprendedora, con capacidad probada para la gestión integral de proyectos, desde la planificación técnica hasta el análisis de costos operativos y el cumplimiento de normativas administrativas. Poseo una habilidad natural para la creación de herramientas de automatización de procesos (nóminas, inventarios y presupuestos), enfocadas en la optimización de recursos y la eficiencia operativa."

const empresa_1 = "Teleperformance"
const puesto_1 = "Customer Service Representative"
const periodo_1 = "Noviembre 2025 - Actual"
const descripcion_1 = "Atención al cliente bilingüe (español/inglés) para compañia de seguros en Estados Unidos, brindando soporte sobre planes de seguro médico, cobertura y beneficios. Resolución de consultas, gestión de casos y orientación a asegurados en sus procesos de salud."

const empresa_2 = "IntouchCX"
const puesto_2 = "Team Lead"
const periodo_2 = "Marzo 2024 - Octubre 2025"
const descripcion_2 = "Liderazgo de equipo de 10 a 20 agentes de soporte técnico IT de primera línea. Responsable del cumplimiento de KPIs de equipo, coaching individual, monitoreo de llamadas, manejo de escalaciones y capacitación de nuevos agentes. Conducía reuniones de equipo y generaba reportes de desempeño periódicos."

const empresa_3 = "World Connection"
const puesto_3 = "Team Lead"
const periodo_3 = "Marzo 2020 - Octubre 2023"
const descripcion_3 = "Supervisión de equipo de soporte técnico IT, con responsabilidad sobre métricas de desempeño, coaching 1 a 1 y desarrollo continuo de agentes. Gestionaba escalaciones, capacitación de nuevos ingresos y reportes operativos para garantizar el cumplimiento de objetivos del cliente."

const nombre_proyecto_1 = "Multi-tenant SaaS"
const tecnologias_proyecto_1 = "Java 21, Spring Boot 3, Neon PostgreSQL, AWS, Firebase"
const descripcion_proyecto_1 = "Desarrollo Core: Implementación de una plataforma SaaS para centralizar comercio de redes sociales, aplicando conceptos de aislamiento de datos para múltiples clientes (Multi-tenancy). Base de Datos: Configuración de estrategias de base de datos serverless con Neon para la gestión de inventarios en tiempo real y modelos de suscripción. Seguridad y DevOps: Gestión de variables de entorno con Infisical e integración de Firebase Authentication para el control de acceso de usuarios. Integración Cloud: Uso de AWS Lambda para microservicios orientados a eventos y automatización de correos transaccionales con Resend."
const estado_proyecto_1 = "En desarrollo"

const nombre_proyecto_2 = "LaserPenguin Website"
const tecnologias_proyecto_2 = "Angular 17, Java, Spring Boot, MongoDB"
const descripcion_proyecto_2 = "Frontend: Maquetación responsiva utilizando Angular 17 y Bootstrap, enfocada en la experiencia de usuario. Backend: Creación de una API RESTful para la gestión de contenido y una interfaz administrativa con Java Swing. Persistencia: Implementación de modelos de datos no relacionales con MongoDB. Automatización: Configuración de flujos básicos de CI/CD mediante GitHub Actions para el despliegue automático en GitHub Pages."
const estado_proyecto_2 = "En desarrollo"

const nombre_proyecto_3 = "LiterAlura"
const tecnologias_proyecto_3 = "Java, Spring Boot, Hibernate, PostgreSQL"
const descripcion_proyecto_3 = "Consumo de Datos: Implementación de un cliente HTTP para interactuar con la API Gutendex, procesando datos JSON a objetos Java. Lógica de Negocio: Desarrollo de algoritmos de búsqueda y filtrado de libros basados en la documentación técnica de la API. Persistencia: Gestión del ciclo de vida de los datos mediante Hibernate y PostgreSQL siguiendo el patrón MVC."
const estado_proyecto_3 = "Finalizado"

const universidad = "Universidad Galileo"
const curso_universitario = "Tecnico en Desarrollo de Software"
const finalizacion_universidad = "En curso"

const bachiller = "Instituto de Educacion a Distancia - ISEA"
const curso_bachiller = "Bachiller por Madurez"
const finalizacion_bachiller = "2012"

const tec_1 = "Java"
const tec_2 = "Spring Boot"
const tec_3 = "HTML CSS JS"
const tec_4 = "Angular"
const tec_5 = "Base de Datos relacionales y no relacionales"
const tec_6 = "Lambda Functions"
const tec_7 = "Docker"

const liderazgo_1 = "Gestión de equipos"
const liderazgo_2 = "Coaching y mentoría"
const liderazgo_3 = "Resolución de conflictos"
const liderazgo_4 = "Toma de decisiones bajo presión"
const liderazgo_5 = "Comunicación asertiva"
const liderazgo_6 = "Monitoreo de desempeño"
const liderazgo_7 = "Delegación de tareas"

const titulo_certificacion_1 = "Desarrollador de Aplicaciones Java y Android"
const empresa_certificacion_1 = "Intecap TICS"
const fecha_certificacion_1 = "2020"

const titulo_certificacion_2 = "Desarrollador Backend"
const empresa_certificacion_2 = "Oracle One + Alura Laram"
const fecha_certificacion_2 = "2024"

const titulo_certificacion_3 = "Oracle Cloud Infrastructure Certified Foundations Associate"
const empresa_certificacion_3 = "Oracle"
const fecha_certificacion_3 = "2025"

//header insertar en DOM
document.getElementById("nombre").textContent = nombre;
document.getElementById("titulo").textContent = titulo;
document.getElementById("correo").textContent = correo;
document.getElementById("telefono").textContent = telefono;

//main insertar en DOM
document.getElementById("informacion_sobre_mi").textContent = informacion_sobre_mi;

document.getElementById("empresa_1").textContent = empresa_1;
document.getElementById("puesto_1").textContent = puesto_1;
document.getElementById("periodo_1").textContent = periodo_1;
document.getElementById("descripcion_1").textContent = descripcion_1;

document.getElementById("empresa_2").textContent = empresa_2;
document.getElementById("puesto_2").textContent = puesto_2;
document.getElementById("periodo_2").textContent = periodo_2;
document.getElementById("descripcion_2").textContent = descripcion_2;

document.getElementById("empresa_3").textContent = empresa_3;
document.getElementById("puesto_3").textContent = puesto_3;
document.getElementById("periodo_3").textContent = periodo_3;
document.getElementById("descripcion_3").textContent = descripcion_3;

document.getElementById("nombre_proyecto_1").textContent = nombre_proyecto_1;
document.getElementById("tecnologias_proyecto_1").textContent = tecnologias_proyecto_1;
document.getElementById("descripcion_proyecto_1").textContent = descripcion_proyecto_1;
document.getElementById("estado_proyecto_1").textContent = estado_proyecto_1;

document.getElementById("nombre_proyecto_2").textContent = nombre_proyecto_2;
document.getElementById("tecnologias_proyecto_2").textContent = tecnologias_proyecto_2;
document.getElementById("descripcion_proyecto_2").textContent = descripcion_proyecto_2;
document.getElementById("estado_proyecto_2").textContent = estado_proyecto_2;

document.getElementById("nombre_proyecto_3").textContent = nombre_proyecto_3;
document.getElementById("tecnologias_proyecto_3").textContent = tecnologias_proyecto_3;
document.getElementById("descripcion_proyecto_3").textContent = descripcion_proyecto_3;
document.getElementById("estado_proyecto_3").textContent = estado_proyecto_3;

document.getElementById("universidad").textContent = universidad;
document.getElementById("curso_universitario").textContent = curso_universitario;
document.getElementById("finalizacion_universidad").textContent = finalizacion_universidad;

document.getElementById("bachiller").textContent = bachiller;
document.getElementById("curso_bachiller").textContent = curso_bachiller;
document.getElementById("finalizacion_bachiller").textContent = finalizacion_bachiller;

document.getElementById("tec_1").textContent = tec_1;
document.getElementById("tec_2").textContent = tec_2;
document.getElementById("tec_3").textContent = tec_3;
document.getElementById("tec_4").textContent = tec_4;
document.getElementById("tec_5").textContent = tec_5;
document.getElementById("tec_6").textContent = tec_6;
document.getElementById("tec_7").textContent = tec_7;

document.getElementById("liderazgo_1").textContent = liderazgo_1;
document.getElementById("liderazgo_2").textContent = liderazgo_2;
document.getElementById("liderazgo_3").textContent = liderazgo_3;
document.getElementById("liderazgo_4").textContent = liderazgo_4;
document.getElementById("liderazgo_5").textContent = liderazgo_5;
document.getElementById("liderazgo_6").textContent = liderazgo_6;
document.getElementById("liderazgo_7").textContent = liderazgo_7;

document.getElementById("titulo_certificacion_1").textContent = titulo_certificacion_1;
document.getElementById("empresa_certificacion_1").textContent = empresa_certificacion_1;
document.getElementById("fecha_certificacion_1").textContent = fecha_certificacion_1;

document.getElementById("titulo_certificacion_2").textContent = titulo_certificacion_2;
document.getElementById("empresa_certificacion_2").textContent = empresa_certificacion_2;
document.getElementById("fecha_certificacion_2").textContent = fecha_certificacion_2;

document.getElementById("titulo_certificacion_3").textContent = titulo_certificacion_3;
document.getElementById("empresa_certificacion_3").textContent = empresa_certificacion_3;
document.getElementById("fecha_certificacion_3").textContent = fecha_certificacion_3;