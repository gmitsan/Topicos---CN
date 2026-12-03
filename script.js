// Base de datos de la filmografía de Christopher Nolan
const moviesData = [
    {
        id: 1,
        title: "FOLLOWING",
        year: 1998,
        category: "mente",
        format: "16MM B&W",
        concept: "Identidad y Voyeurismo",
        tagline: "Nunca sigas a alguien a menos que sepas a dónde va.",
        excerpt: "Un joven escritor sin inspiración sigue a extraños por Londres para encontrar material, hasta que se cruza con un ladrón sofisticado.",
        synopsis: "Ópera prima rodada los fines de semana en blanco y negro de 16mm. Presenta una estructura narrativa fragmentada en tres líneas temporales que convergen en un engaño meticulosamente planeado.",
        composer: "David Julyan",
        dp: "Christopher Nolan",
        runtime: "69 min"
    },
    {
        id: 2,
        title: "MEMENTO",
        year: 2000,
        category: "mente",
        format: "35MM ANAMORPHIC",
        concept: "Memoria Anterógrada",
        tagline: "Algunos recuerdos es mejor olvidarlos.",
        excerpt: "Un hombre incapaz de crear nuevos recuerdos utiliza notas, polaroids y tatuajes para cazar al asesino de su esposa.",
        synopsis: "Narrada mediante dos secuencias paralelas: una en color que avanza hacia atrás en el tiempo y otra en blanco y negro que avanza cronológicamente, sumergiendo al espectador en la amnesia del protagonista.",
        composer: "David Julyan",
        dp: "Wally Pfister",
        runtime: "113 min"
    },
    {
        id: 3,
        title: "INSOMNIA",
        year: 2002,
        category: "mente",
        format: "35MM",
        concept: "Culpa y Luz Perpetua",
        tagline: "Un hombre difícil de atrapar. Un policía difícil de romper.",
        excerpt: "Dos detectives de Los Ángeles viajan a un pueblo de Alaska donde el sol nunca se pone para investigar el asesinato de una adolescente.",
        synopsis: "La privación del sueño y la luz solar constante distorsionan la brújula moral de un detective veterano atrapado en un juego psicológico con el principal sospechoso.",
        composer: "David Julyan",
        dp: "Wally Pfister",
        runtime: "118 min"
    },
    {
        id: 4,
        title: "THE PRESTIGE",
        year: 2006,
        category: "mente",
        format: "35MM",
        concept: "Obsesión y Sacrificio",
        tagline: "¿Estás mirando con atención?",
        excerpt: "En el Londres victoriano, dos ilusionistas rivales llevan su competencia hasta las últimas consecuencias para crear el truco definitivo.",
        synopsis: "Estructurada como un truco de magia en tres actos (La Promesa, El Giro y El Prestigio), explora el costo humano de la obsesión artística y la ciencia al borde de lo imposible.",
        composer: "David Julyan",
        dp: "Wally Pfister",
        runtime: "130 min"
    },
    {
        id: 5,
        title: "THE DARK KNIGHT",
        year: 2008,
        category: "historia",
        format: "IMAX 70MM / 35MM",
        concept: "Caos vs. Orden Moral",
        tagline: "¿Por qué tan serio?",
        excerpt: "Batman, el teniente Gordon y el fiscal Harvey Dent desmantelan el crimen organizado de Gotham, hasta que emerge el Joker.",
        synopsis: "Primera película de ficción en utilizar cámaras IMAX para secuencias de acción principales. Un thriller criminal urbano sobre la escalada del caos y la corrupción de los símbolos de esperanza.",
        composer: "Hans Zimmer & James Newton Howard",
        dp: "Wally Pfister",
        runtime: "152 min"
    },
    {
        id: 6,
        title: "INCEPTION",
        year: 2010,
        category: "tiempo",
        format: "65MM / 35MM",
        concept: "Sueños Compartidos y Dilatación",
        tagline: "Tu mente es la escena del crimen.",
        excerpt: "Un ladrón especializado en extraer secretos del subconsciente recibe la tarea inversa: implantar una idea en la mente de un heredero.",
        synopsis: "Cuatro niveles de sueños anidados donde el tiempo transcurre exponencialmente más lento en cada nivel, sincronizados por una caída libre que conecta toda la arquitectura mental.",
        composer: "Hans Zimmer",
        dp: "Wally Pfister",
        runtime: "148 min"
    },
    {
        id: 7,
        title: "INTERSTELLAR",
        year: 2014,
        category: "tiempo",
        format: "IMAX 70MM / 35MM",
        concept: "Relatividad y Gravedad",
        tagline: "La humanidad nació en la Tierra. Nunca estuvo destinada a morir aquí.",
        excerpt: "Un grupo de exploradores viaja a través de un agujero de gusano cerca de Saturno en busca de un nuevo hogar para la humanidad.",
        synopsis: "Basada en las ecuaciones del físico teórico Kip Thorne, retrata con rigor científico los agujeros negros, la dilatación temporal gravitacional y el vínculo humano a través de dimensiones.",
        composer: "Hans Zimmer",
        dp: "Hoyte van Hoytema",
        runtime: "169 min"
    },
    {
        id: 8,
        title: "DUNKIRK",
        year: 2017,
        category: "tiempo",
        format: "IMAX 70MM",
        concept: "Tríptico Temporal (Tierra, Mar, Aire)",
        tagline: "Cuando 400,000 hombres no pudieron volver a casa, el hogar fue por ellos.",
        excerpt: "Soldados aliados quedan rodeados por el ejército alemán en las playas de Dunkerque durante la Segunda Guerra Mundial.",
        synopsis: "Narrada sin diálogos expositivos mediante tres líneas temporales de distinta duración: una semana en el muelle, un día en el mar y una hora en el aire, entrelazadas bajo el ritmo de un reloj.",
        composer: "Hans Zimmer",
        dp: "Hoyte van Hoytema",
        runtime: "106 min"
    },
    {
        id: 9,
        title: "TENET",
        year: 2020,
        category: "tiempo",
        format: "IMAX 70MM",
        concept: "Inversión de la Entropía",
        tagline: "El tiempo se agota.",
        excerpt: "Armado con una sola palabra y luchando por la supervivencia del mundo, un agente se sumerge en el espionaje internacional más allá del tiempo real.",
        synopsis: "Un palíndromo cinematográfico donde objetos y personas invierten su entropía para viajar hacia atrás en el tiempo mientras interactúan con el flujo normal hacia adelante.",
        composer: "Ludwig Göransson",
        dp: "Hoyte van Hoytema",
        runtime: "150 min"
    },
    {
        id: 10,
        title: "OPPENHEIMER",
        year: 2023,
        category: "historia",
        format: "IMAX 70MM / B&W IMAX",
        concept: "Fisión y Consecuencia Moral",
        tagline: "El mundo cambia para siempre.",
        excerpt: "La historia del físico J. Robert Oppenheimer y su papel crucial en el desarrollo de la bomba atómica durante el Proyecto Manhattan.",
        synopsis: "Alterna entre 'Fisión' (en color, perspectiva subjetiva de Oppenheimer) y 'Fusión' (en blanco y negro IMAX creado especialmente para la cinta, perspectiva objetiva de Lewis Strauss).",
        composer: "Ludwig Göransson",
        dp: "Hoyte van Hoytema",
        runtime: "180 min"
    }
];

// Estado de la aplicación
let currentFilter = 'all';
let isInverted = false;

// Referencias al DOM
const moviesGrid = document.getElementById('movies-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const inversionBtn = document.getElementById('toggle-inversion');
const timelineTitle = document.getElementById('timeline-title');

// Referencias del Modal
const modal = document.getElementById('movie-modal');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalCloseBg = document.getElementById('modal-close-bg');

// 1. Renderizar tarjetas de películas
function renderMovies() {
    moviesGrid.innerHTML = '';

    // Filtrar
    let filtered = moviesData.filter(movie => {
        if (currentFilter === 'all') return true;
        return movie.category === currentFilter;
    });

    // Ordenar (Normal o Invertido estilo Tenet)
    if (isInverted) {
        filtered = [...filtered].reverse();
    }

    filtered.forEach(movie => {
        const card = document.createElement('article');
        card.className = 'movie-card';
        card.innerHTML = `
            <div>
                <div class="card-top">
                    <span>${movie.year}</span>
                    <span class="card-format">${movie.format}</span>
                </div>
                <h3 class="card-title">${movie.title}</h3>
                <p class="card-concept">// ${movie.concept}</p>
                <p class="card-excerpt">${movie.excerpt}</p>
            </div>
            <div class="card-footer">
                <span>${movie.runtime}</span>
                <span>VER FICHA &rarr;</span>
            </div>
        `;

        card.addEventListener('click', () => openModal(movie));
        moviesGrid.appendChild(card);
    });
}

// 2. Manejo de filtros
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderMovies();
    });
});

// 3. Botón de inversión temporal (Tenet)
inversionBtn.addEventListener('click', () => {
    isInverted = !isInverted;
    inversionBtn.classList.toggle('inverted-active', isInverted);
    
    if (isInverted) {
        inversionBtn.textContent = 'FLUJO NORMAL ⟳';
        timelineTitle.textContent = 'ORDEN INVERTIDO (2023 — 1998)';
    } else {
        inversionBtn.textContent = 'INVERTIR ENTROPÍA ⟲';
        timelineTitle.textContent = 'ORDEN CRONOLÓGICO (1998 — 2023)';
    }
    
    renderMovies();
});

// 4. Lógica del Modal
function openModal(movie) {
    document.getElementById('modal-year').textContent = movie.year;
    document.getElementById('modal-format').textContent = movie.format;
    document.getElementById('modal-title').textContent = movie.title;
    document.getElementById('modal-tagline').textContent = `"${movie.tagline}"`;
    document.getElementById('modal-desc').textContent = movie.synopsis;
    document.getElementById('modal-composer').textContent = movie.composer;
    document.getElementById('modal-dp').textContent = movie.dp;
    document.getElementById('modal-concept').textContent = movie.concept;
    document.getElementById('modal-runtime').textContent = movie.runtime;

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

modalCloseBtn.addEventListener('click', closeModal);
modalCloseBg.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closeModal();
    }
});

// 5. Reloj Timecode (24fps) y Simulador de Dilatación Temporal (Interstellar)
const startTime = Date.now();
const liveClockEl = document.getElementById('live-clock');
const localSecondsEl = document.getElementById('local-seconds');
const earthTimeEl = document.getElementById('earth-time');

function updateClocks() {
    const now = new Date();
    
    // Timecode estilo cámara de cine (HH:MM:SS:FF a 24fps)
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const frames = String(Math.floor((now.getMilliseconds() / 1000) * 24)).padStart(2, '0');
    liveClockEl.textContent = `${hours}:${minutes}:${seconds}:${frames}`;

    // Dilatación temporal: 1 hora local = 7 años en la Tierra (factor = 61,320)
    const elapsedLocalSeconds = (Date.now() - startTime) / 1000;
    localSecondsEl.textContent = `${elapsedLocalSeconds.toFixed(1)} s`;

    const earthSeconds = elapsedLocalSeconds * 61320;
    const earthDays = Math.floor(earthSeconds / 86400);
    const earthHours = Math.floor((earthSeconds % 86400) / 3600);
    
    earthTimeEl.textContent = `${earthDays} días, ${earthHours} horas`;

    requestAnimationFrame(updateClocks);
}

// Inicializar
renderMovies();
requestAnimationFrame(updateClocks);