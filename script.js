/* =========================================================
   Portafolio · Aldo Vera
   Tema, navegación, animaciones y detalle de proyectos
   ========================================================= */

const raiz = document.documentElement;
const MQ_OSCURO = window.matchMedia('(prefers-color-scheme: dark)');
const CLAVE_TEMA = 'portfolio-tema';

const themeToggle = document.getElementById('theme-toggle');
const metaTheme = document.querySelector('meta[name="theme-color"]');
const burgerBtn = document.getElementById('burger-btn');
const navLinks = document.getElementById('nav-links');
const navBackdrop = document.getElementById('nav-backdrop');
const header = document.getElementById('site-header');
const progress = document.getElementById('scroll-progress');
const enlacesNav = Array.from(document.querySelectorAll('.nav-link'));

/* ---------- Tema claro / oscuro ---------- */
function aplicarTema(tema, guardar) {
    raiz.dataset.theme = tema;
    const esOscuro = tema === 'dark';

    themeToggle.checked = !esOscuro;
    if (metaTheme) metaTheme.setAttribute('content', esOscuro ? '#070b14' : '#f6f7fb');

    if (guardar) {
        try { localStorage.setItem(CLAVE_TEMA, tema); } catch (e) { /* modo privado */ }
    }
}

aplicarTema(raiz.dataset.theme === 'dark' ? 'dark' : 'light', false);

themeToggle.addEventListener('change', () => {
    aplicarTema(themeToggle.checked ? 'light' : 'dark', true);
});

MQ_OSCURO.addEventListener('change', (evento) => {
    let tienePreferencia = false;
    try { tienePreferencia = Boolean(localStorage.getItem(CLAVE_TEMA)); } catch (e) { /* ignorar */ }
    if (!tienePreferencia) aplicarTema(evento.matches ? 'dark' : 'light', false);
});

/* ---------- Menú móvil ---------- */
function abrirMenu() {
    navLinks.classList.add('is-open');
    burgerBtn.setAttribute('aria-expanded', 'true');
    burgerBtn.setAttribute('aria-label', 'Cerrar menú');
    navBackdrop.hidden = false;
    requestAnimationFrame(() => navBackdrop.classList.add('is-visible'));
    document.body.classList.add('no-scroll');
}

function cerrarMenu() {
    navLinks.classList.remove('is-open');
    burgerBtn.setAttribute('aria-expanded', 'false');
    burgerBtn.setAttribute('aria-label', 'Abrir menú');
    navBackdrop.classList.remove('is-visible');
    document.body.classList.remove('no-scroll');
    window.setTimeout(() => {
        if (!navLinks.classList.contains('is-open')) navBackdrop.hidden = true;
    }, 300);
}

burgerBtn.addEventListener('click', () => {
    if (navLinks.classList.contains('is-open')) cerrarMenu();
    else abrirMenu();
});

navBackdrop.addEventListener('click', cerrarMenu);

navLinks.addEventListener('click', (evento) => {
    if (evento.target.closest('a')) cerrarMenu();
});

document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && navLinks.classList.contains('is-open')) {
        cerrarMenu();
        burgerBtn.focus();
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 860 && navLinks.classList.contains('is-open')) cerrarMenu();
});

/* ---------- Header, progreso y sección activa ---------- */
function alDesplazar() {
    const desplazado = window.scrollY;
    header.classList.toggle('scrolled', desplazado > 12);

    const alto = document.documentElement.scrollHeight - window.innerHeight;
    const avance = alto > 0 ? (desplazado / alto) * 100 : 0;
    progress.style.width = avance + '%';
}

window.addEventListener('scroll', alDesplazar, { passive: true });
alDesplazar();

const observadorSecciones = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        const id = '#' + entrada.target.id;
        enlacesNav.forEach((enlace) => {
            enlace.classList.toggle('is-active', enlace.getAttribute('href') === id);
        });
    });
}, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

document.querySelectorAll('main section[id]').forEach((seccion) => {
    observadorSecciones.observe(seccion);
});

/* ---------- Reveal al hacer scroll ---------- */
const prefiereMenosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const elementosReveal = document.querySelectorAll('.reveal');

if (prefiereMenosMovimiento || !('IntersectionObserver' in window)) {
    elementosReveal.forEach((el) => el.classList.add('is-visible'));
} else {
    const observadorReveal = new IntersectionObserver((entradas, observador) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('is-visible');
                observador.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    elementosReveal.forEach((el) => observadorReveal.observe(el));
}

/* ---------- Detalle de proyectos ---------- */
const PROYECTOS = {
    tecno: {
        titulo: 'TECNO EXPRESS · Gestión de taller',
        subtitulo: 'Servicio técnico multimarca · Salta, Argentina · 2026',
        descripcion: 'Aplicación de escritorio en Python + Flet para administrar un taller de reparaciones de celulares. Reúne órdenes de trabajo, presupuestos con PDF, envío por WhatsApp, inventario, caja y reportes de ganancias en una sola interfaz con tema claro y oscuro.',
        imagen: 'imagen/tecno-inicio.png',
        esLogo: false,
        etiquetas: ['Python', 'Flet', 'SQLite'],
        features: [
            'Inicio con resumen del día: órdenes abiertas, equipos listos, cobros, ganancia y alertas de stock.',
            'Órdenes de reparación con falla, clave/PIN del equipo, garantía, estado y entrega con cobro.',
            'Presupuestos con ítems de mano de obra y repuestos, descuento, anticipo y PDF con el logo del negocio.',
            'Envío del presupuesto por WhatsApp con el mensaje ya redactado y el número normalizado al formato argentino.',
            'Inventario con costos, precios, stock mínimo y movimientos; caja con ingresos, egresos y retiros.',
            'Reportes de facturación, ganancia, margen por reparación, evolución mensual y exportación CSV.',
            'Copias de seguridad de la base y carpeta de PDF configurable.'
        ]
    },
    docente: {
        titulo: 'Sistema de Gestión Docente',
        subtitulo: 'I.C.S. N° 6034 · Anexo El Galpón · 2026',
        descripcion: 'Plataforma académica de escritorio en Python + Flet para el Instituto de Carreras Superiores N° 6034. Integra plantel docente, carreras y materias, designaciones, horarios, constancias y licencias, con cuatro roles de usuario, respaldos y reportes.',
        imagen: 'imagen/logo-instituto.png',
        esLogo: true,
        etiquetas: ['Python', 'Flet', 'SQLite', 'fpdf2'],
        features: [
            'Panel principal con indicadores y accesos por rol: Administrador, Secretaría, Preceptor y Consulta.',
            'Alta, edición y baja lógica de docentes, con búsqueda y exportación CSV.',
            'Carreras, planes de estudio, materias por año y régimen de cursada.',
            'Designaciones con cátedras, situación, horas y franjas horarias; horario semanal imprimible por carrera, año y turno.',
            'Constancias de trabajo y de examen con el formato oficial, en PDF o HTML.',
            'Licencias médicas con estados y formulario oficial precargado.',
            'Usuarios con contraseñas cifradas, respaldos/restauración de la base y reportes por módulo.'
        ]
    }
};

const modal = document.getElementById('project-modal');
const modalCerrar = document.getElementById('modal-close');
const modalMedia = document.getElementById('modal-media');
const modalTags = document.getElementById('modal-tags');
const modalTitulo = document.getElementById('modal-title');
const modalSub = document.getElementById('modal-sub');
const modalDesc = document.getElementById('modal-desc');
const modalFeatures = document.getElementById('modal-features');
const modalStack = document.getElementById('modal-stack');
let ultimoFoco = null;

function abrirProyecto(clave) {
    const proyecto = PROYECTOS[clave];
    if (!proyecto || !modal) return;

    modalMedia.replaceChildren();
    const imagen = document.createElement('img');
    imagen.src = proyecto.imagen;
    imagen.alt = proyecto.titulo;
    if (proyecto.esLogo) imagen.classList.add('is-logo');
    modalMedia.appendChild(imagen);

    modalTags.replaceChildren(...proyecto.etiquetas.map((etiqueta) => {
        const chip = document.createElement('span');
        chip.textContent = etiqueta;
        return chip;
    }));

    modalTitulo.textContent = proyecto.titulo;
    modalSub.textContent = proyecto.subtitulo;
    modalDesc.textContent = proyecto.descripcion;

    modalFeatures.replaceChildren(...proyecto.features.map((texto) => {
        const item = document.createElement('li');
        const icono = document.createElement('i');
        icono.className = 'fa-solid fa-check';
        icono.setAttribute('aria-hidden', 'true');
        const parrafo = document.createElement('span');
        parrafo.textContent = texto;
        item.append(icono, parrafo);
        return item;
    }));

    const stack = ['Python', 'Flet', 'SQLite'];
    if (clave === 'tecno') stack.push('PDF', 'WhatsApp', 'CSV');
    if (clave === 'docente') stack.push('fpdf2', 'PDF / HTML', 'CSV');
    modalStack.replaceChildren(...[...new Set(stack)].map((nombre) => {
        const chip = document.createElement('span');
        chip.textContent = nombre;
        return chip;
    }));

    ultimoFoco = document.activeElement;
    modal.showModal();
    document.body.classList.add('no-scroll');
    modalCerrar.focus();
}

function cerrarProyecto() {
    if (!modal || !modal.open) return;
    modal.close();
    document.body.classList.remove('no-scroll');
    if (ultimoFoco) ultimoFoco.focus();
}

document.querySelectorAll('[data-open-project]').forEach((boton) => {
    boton.addEventListener('click', () => abrirProyecto(boton.dataset.openProject));
});

document.querySelectorAll('.project-card .project-media').forEach((media) => {
    const tarjeta = media.closest('.project-card');
    if (!tarjeta) return;

    media.setAttribute('role', 'button');
    media.setAttribute('tabindex', '0');
    media.setAttribute('aria-label', 'Ver detalles del proyecto ' + tarjeta.dataset.project);

    media.addEventListener('click', () => abrirProyecto(tarjeta.dataset.project));
    media.addEventListener('keydown', (evento) => {
        if (evento.key === 'Enter' || evento.key === ' ') {
            evento.preventDefault();
            abrirProyecto(tarjeta.dataset.project);
        }
    });
});

modalCerrar.addEventListener('click', cerrarProyecto);

modal.addEventListener('click', (evento) => {
    const shell = modal.querySelector('.modal-shell');
    if (shell && !shell.contains(evento.target)) cerrarProyecto();
});

modal.addEventListener('close', () => {
    document.body.classList.remove('no-scroll');
});

/* ---------- Año del pie ---------- */
const anio = document.getElementById('year');
if (anio) anio.textContent = String(new Date().getFullYear());
