
// AÑO DEL CALENDARIO

const ANIO_CALENDARIO = 2026;

// ELEMENTOS HTML

const calendario = document.querySelector("#calendario");
const ventanaRegalo = document.querySelector("#ventana-regalo");
const tituloRegalo = document.querySelector("#titulo-regalo");
const contenidoRegalo = document.querySelector("#contenido-regalo");
const botonCerrar = document.querySelector("#cerrar-regalo");
const mensajeFecha = document.querySelector("#mensaje-fecha");


// FECHA ACTUAL

const fechaActual = new Date();

const diaActual = fechaActual.getDate();
const mesActual = fechaActual.getMonth();
const anioActual = fechaActual.getFullYear();


// CALCULAR PUERTAS DESBLOQUEADAS

let ultimoDiaDesbloqueado = 0;

if (anioActual > ANIO_CALENDARIO) {

    ultimoDiaDesbloqueado = 24;

} else if (
    anioActual === ANIO_CALENDARIO &&
    mesActual > 11
) {

    ultimoDiaDesbloqueado = 24;

} else if (
    anioActual === ANIO_CALENDARIO &&
    mesActual === 11
) {

    ultimoDiaDesbloqueado = diaActual;

}

// CREAR LAS 24 PUERTAS CON SUS ILUSTRACIONES

for (let dia = 1; dia <= 24; dia++) {

    const puerta = document.createElement("button");

    puerta.classList.add("puerta");
    puerta.type = "button";

    // Crear marco
    const marco = document.createElement("div");
    marco.classList.add("marco-puerta");

    // Crear imagen
    const imagen = document.createElement("img");

    imagen.src = `images/dia${dia}.png`;
    imagen.alt = `Ilustración de la puerta ${dia}`;

    // Si no se encuentra una imagen, mostrar un mensaje
    imagen.onerror = function() {
        this.alt = `No se encontró la imagen dia${dia}.png`;
    };

    // Crear número
    const numero = document.createElement("span");

    numero.classList.add("numero");
    numero.textContent = dia;

    // Agregar elementos
    marco.appendChild(imagen);

    puerta.appendChild(marco);

    // Comprobar desbloqueo
    if (dia <= ultimoDiaDesbloqueado) {

        puerta.classList.add("desbloqueada");

    } else {

        puerta.disabled = true;

    }

    // Abrir regalo
    puerta.addEventListener("click", function() {
        mostrarRegalo(dia);
    });

    calendario.appendChild(puerta);
}

// REGALOS DE CADA DÍA

const regalos = {

    1: {
        titulo: "UNA CARTA PARA TI",
        tipo: 'corazon'
    },

    2: {
        titulo: "UNA PLAYLIST PARA TI",
        tipo: 'playlist',
        enlace: "https://open.spotify.com/playlist/4ojEM9RZsX64ulMJcmu7Gy?si=6d087fa70e3e4eca&pt=e5920209ef0ca94098946d5978d6f52b"
    },

    3: {
        titulo: "LO QUE ME GUSTA DE TI",
        tipo: 'lista',
        cosas: [
            "Lo cariñoso que eres.",
            "Siempre estás dispuesto a hablar y no dejar que estemos mal.",
            "Nunca has juzgado mis gustos ni mi forma de ser.",
            "Eres extremadamente paciente.",
            "Tus aficiones van más allá de tu carrera (porque para muchos su carrera lo es todo; es decir, no eres un aburrido).",
            "No te rindes fácilmente.",
            "Te preocupas por hacerme sentir segura y tranquila.",
            "Tu inteligencia emocional.",
            "Tu suavidad al hablarme o tocarme.",
            "Tu forma de ver la vida, la cual coincide con la mía."
        ]
    },

    4: {
        titulo: "SOPA DE LETRAS NAVIDEÑA",
        tipo: "sopa",
        palabras: [
            "ARBOL",
            "RENO",
            "CALCETIN",
            "SANTACLAUS",
            "REGALOS",
            "VILLANCICOS",
            "ESTRELLA",
            "CAMPANAS",
            "DUENDES",
            "NIEVE",
            "BASTON",
            "VELAS",
            "TRINEO",
            "GALLETAS"
        ]
    },

    5: {
        titulo: "UNA NOTA PARA TI",
        tipo: "carta",
        texto: `
        Holi amor,

        Para cuando leas esto ya habrás tenido tu último día de trabajo. Sé que has tenido muchas dudas respecto a tu decisión, entonces decidí escribirte esto para intentar calmar un poco tu mente y que recuerdes que tienes a alguien a tu lado que está dispuesta a estar no solo en los buenos momentos, sino también en los malos y los difíciles; al fin y al cabo, de eso se trata amar a alguien.

        Entiendo que tomar esta decisión puede dar miedo; no es fácil dejar atrás algo conocido, algo que ya se convirtió en parte del día a día y que, a pesar de lo negativo, trae ciertos beneficios. Sin embargo, quiero que recuerdes que hay muchas oportunidades afuera y estoy segura que vas a encontrar algo mejor, con mejores horarios, mejor pago, mejores compañeros de trabajo y, lo más importante, donde te sientas más cómodo y feliz.

        No tienes que tener todo resuelto ya y tampoco tienes que demostrarle nada a nadie. Eres vos quien define tu propio valor, quien escribe tu propia historia y quien determina qué tan lejos llegas, no los demás. Ahora que no tienes que ir a trabajar por un tiempo aprovecha para descansar, respirar y volver a conectar contigo mismo. Sé que fue una decisión difícil, pero a veces las decisiones correctas no son fáciles y dar un paso hacia algo mejor implica dejar cosas atrás.

        Confía en ti, confía en tu decisión, así como yo confío en ti.

        Quiero que sepas que estoy muy orgullosa de ti, de que hayas tenido el valor de elegirte, de ponerte primero, de buscar algo mejor. No importa cuánto tarde en llegar una nueva oportunidad, yo siempre estaré para ti. Te acompañaré cuando sientas que nadie está a tu lado, te apoyaré cuando todos critiquen tu decisión, te sostendré cuando sientas que tu mundo se te vino a bajo y te recordaré tu valor cuando tu lo olvides. 

        Te amo muchísimo,
        Gaby ♡
        `
    },

    6: {
        titulo: "UN ALBÚM DE FOTOS",
        tipo: "qr"
    },

    7: {
        titulo: "UNA HABITACIÓN PARA TI",
        tipo: "virtual-room",
        enlace: "https://carepackage.prasjain.com/p/ff7db642bc3bec854db224095bdd5679"
    },

    8: {
        titulo: "UN BOUQUET PARA TI",
        tipo: "bouquet"
    },

    9: {
        titulo: "UN ROMPECABEZAS PARA TI",
        tipo: "rompecabezas",
        enlace: "https://puzzel.org/en/jigsaw/play?p=-P8T-PV-PjWgpliGRXG0",
        descarga: "images/rompecabezas.png"
    },

    10: {
        titulo: "GALLETAS DE LA FORTUNA PARA TI",
        tipo: "galletas",
        enlace: "https://canva.link/sgqzjg8fezgz4xn"
    },

    11: {
        titulo: "¿QUÉ TANTO ME CONOCES?",
        tipo: "quiz",
        preguntas: [
            {
                pregunta: "¿Qué quería ser de pequeña?",
                opciones: ["Chef", "Bailarina", "Barbie"],
                correcta: 0
            },
            {
                pregunta: "¿Cuál es mi serie favorita?",
                opciones: ["Lupin", "The Witcher", "Alice in Borderland"],
                correcta: 2
            },
            {
                pregunta: "¿Cuántos deportes he practicado a lo largo de mi vida?",
                opciones: ["2", "3", "4"],
                correcta: 2
            },
            {
                pregunta: "¿Cuál es mi trope favorito?",
                opciones: ["Forbidden love", "Enemies to lovers", "Fake dating"],
                correcta: 1
            },
            {
                pregunta: "¿Cuál es mi signo zodiacal?",
                opciones: ["Piscis", "Acuario", "Aries"],
                correcta: 0
            },
            {
                pregunta: "Si pudiera tener una cena con una persona famosa que ya falleció, ¿con quién sería?",
                opciones: ["Marie Curie", "Ada Lovelace", "Rosalind Franklin"],
                correcta: 0
            },
            {
                pregunta: "¿Por cuál famosa me pusieron mi primer nombre?",
                opciones: ["Gabriela Vergara", "Gabriela Sabatini", "Gabriela Koukalová"],
                correcta: 1
            },
            {
                pregunta: "¿Cuál es mi princesa de Disney favorita?",
                opciones: ["Mérida", "Mulán", "Tiana"],
                correcta: 1
            },
            {
                pregunta: "¿Cuál era mi serie favorita de pequeña?",
                opciones: ["Lab Rats", "Aventuras con los Kratt", "Octonautas"],
                correcta: 0
            },
            {
                pregunta: "¿Cuál era mi materia favorita en la escuela?",
                opciones: ["Inglés", "Ciencias", "Mate"],
                correcta: 2
            }
        ]
    },

    12: {
        titulo: "UN RECONOCIMIENTO PARA TI",
        tipo: "certificado",
        imagen: "images/certificado.png"
    },

    13: {
        titulo: "¿CUÁNTO RECUERDAS DE NOSOTROS?",
        tipo: "crucigrama"
    },

    14: {
        titulo: "UNA LISTA DE RECOMENDACIONES PARA TI",
        tipo: "netflix"
    },

    15: {
        titulo: "UNA MÁQUINA EXPENDEDORA PARA TI",
        tipo: "maquina",
        enlace: "https://canva.link/4l2d4oifwpe6lak"
    },

    16: {
        titulo: "UNA NOTA MENTAL PARA TI",
        tipo: "nota",
        texto: `
        ♡ Sé amable contigo ♡
    `
    },

    17: {
        titulo: "UNA ADIVINANZA PARA TI",
        tipo: "adivinanza",
        texto: "I have pointed fangs, and I sit and wait. I have piercing force, and I crunch with weight. I grab my victims, but they do not fight. I join them each with a single, quick bite. What am I?",
        respuesta: "A stapler"
    },

    18: {
        titulo: "UN MENSAJE PARA TI",
        tipo: "audio",
        texto: "Hay algo que quiero que escuches ♡",
        archivo: "music/audio.mp3"
    },

    19: {
        titulo: "UNA CANCIÓN PARA TI",
        tipo: "video",
        nombre: "Beggining Middle End",
        artista: "Leah Nobel",
        archivo: "videos/cancion.mp4"
    },

    20: {
        titulo: "UN RETO PARA TI",
        tipo: "reto",
        color: "verde"
    },

    21: {
        titulo: "UN MURDER MISTERY PARA NOSOTROS",
        tipo: "misterio",
        enlace: "https://store.steampowered.com/app/2084050/Unsolved_Case/"
    },

    22: {
        titulo: "UN JUEGO DE MEMORIA PARA TI",
        tipo: "memoria"
    },
    
    23: {
        titulo: "UNA FRASE PARA TI",
        tipo: "nota",
        texto: `♡ Eres la luz de mis días ♡`
    },

    24: {
        titulo: "UN ÚLTIMO REGALO",
        tipo: "nota",
        texto: `Soy dueña del lugar. Busca donde la reina de la casa se acuesta a descansar.`
    }
};

// MOSTRAR REGALO

function mostrarRegalo(dia) {

    const regalo = regalos[dia];

    if (!regalo) {
    tituloRegalo.textContent = `DÍA ${dia}`;

    contenidoRegalo.innerHTML = `
        <p class="mensaje-preparacion">
            ♡ Esta sorpresa está preparándose ♡
        </p>
    `;

    ventanaRegalo.showModal();
    return;
}

    tituloRegalo.textContent = regalo.titulo;

    // DÍA 1: CORAZÓN CON UNA CARTA

    if (regalo.tipo === "corazon") {

        contenidoRegalo.innerHTML = `
            <div class="regalo-corazon">

                <button id="abrir-corazon" class="corazon-cerrado">
                    <span>♥</span>
                </button>

                <div id="carta-corazon" class="carta-corazon" hidden>
                    <p>
                        To my beloved:
                    </p>

                    <p>
                        Ni siquiera sé cómo empezar esto. Siento que la inteligencia artificial me fundió el cerebro y ya no tengo la capacidad de escribir por mi cuenta 😮‍💨. 
                    </p>

                    <p>
                        Tal vez muchas veces no tenga las palabras para expresar lo tanto que te amo, pero espero que este regalo te dé una pequeña mirada dentro de mi corazón. 
                    </p>

                    <p>
                        Gracias por siempre estar ahí para mí. A pesar de que nos conocemos hace relativamente poco tiempo, has estado más presente que muchas personas que conozco desde hace años, incluso que mi propia familia. Gracias por siempre escucharme, por tenerme paciencia, por secar mis lágrimas, por intentar entenderme cuando ni yo misma me entiendo, por elegirme incluso en los días en los que no soy fácil de elegir.
                    </p>

                    <p>
                        Conocerte me hizo recordar lo que es amar tanto a alguien y querer hacer todo lo posible para estar con esa persona. La diferencia con las veces pasadas en las que he sentido esto es que finalmente lo siento de vuelta; finalmente conocí a alguien que siente lo mismo por mí y que aprecia todo lo que hago.
                    </p>

                    <p>
                        Sé que muchas veces puedo dudar de ti, pero créeme que noto lo que haces por mí. Hacer llamada en la noche cuando vienes de un día largo de trabajo, siempre intentar escribirme incluso cuando estás ocupado, ir a mi casa solo porque te lo pido, querer hablar las cosas incluso cuando se te nota que estás cansado del mismo tema. Y tal vez no lo digo lo suficiente, pero gracias. 
                    </p>

                    <p>
                        Estar contigo me ha enseñado lo que es sentirse amada y escuchada. Notas cosas que otros no: cuando me quedo callada, cuando mis palabras cuentan otra historia que mis ojos, cuando me siento mal incluso cuando estoy intentando fingir que estoy bien. Yo sé que muchas veces soy difícil de tratar, muchas veces me siento mal, pero siempre has estado ahí para mí, me has puesto primero y nunca me has hecho sentir que estoy pidiendo mucho. Gracias por amarme, por hacerme sentir como si fuera la persona más increíble del mundo incluso cuando estoy cansada, desarreglada, o cuando estoy dudando de mí misma.
                    </p>

                    <p>
                        Soy demasiado afortunada de haberte conocido y espero que nuestra historia nunca acabe.
                    </p>

                    <p>
                        Te amo, 
                    </p>

                    <p>
                        Gaby ♡
                    </p>
                </div>

            </div>
        `;

        const botonCorazon = document.querySelector("#abrir-corazon");
        const cartaCorazon = document.querySelector("#carta-corazon");

        botonCorazon.addEventListener("click", function() {

            botonCorazon.classList.add("abierto");
            cartaCorazon.hidden = false;

        });

    }

    // DÍA 2: PLAYLIST EN UN CASSETTE

    else if (regalo.tipo === "playlist") {

        contenidoRegalo.innerHTML = `
            <div class="regalo-playlist">

                <div class="cassette">
                    <div class="cassette-etiqueta">
                        <p>PARA TI ♡</p>
                    </div>

                    <div class="cassette-ventana">
                        <div class="carrete">◉</div>
                        <div class="carrete">◉</div>
                    </div>

                    <div class="cassette-linea"></div>
                </div>

                <p>Una lista de canciones que me recuerdan a ti ♡</p>

                <a
                    class="boton-spotify"
                    href="${regalo.enlace}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    ♫ Escuchar playlist
                </a>

            </div>
        `;
    }

    // DÍA 3: LISTA DE 10 COSAS

    else if (regalo.tipo === "lista") {

        contenidoRegalo.innerHTML = `
            <div class="regalo-lista">

                <p class="introduccion-lista">
                    Diez cosas que me gustan de ti (aparte de que eres muy atento, que siempre te lo digo) ♡
                </p>

                <ol>
                    ${regalo.cosas.map(cosa => `<li>${cosa}</li>`).join("")}
                </ol>

            </div>
        `;

    }

    // DÍA 4: SOPA DE LETRAS
    else if (regalo.tipo === "sopa") {
        iniciarSopa(regalo);
    }

    // DIA 5: NOTA
    else if (regalo.tipo === "carta") {
    contenidoRegalo.innerHTML = `
        <div class="carta-texto">
            ${regalo.texto.split('\n').map(parrafo =>
                `<p>${parrafo}</p>`
            ).join('')}
        </div>
    `;
    }

     // REGALO DIA 6
    else if (regalo.tipo === "qr") {
        contenidoRegalo.innerHTML = `
            <div class="regalo-qr">
                <img src="images/qr-album.png" alt="Código QR del álbum compartido">
                <p>Para guardar todos nuestros recuerdos. La idea es luego hacer un scrapbook e imprimirlo ♡</p>
            </div>
    `;
    }

    // REGALO DIA 7
    else if (regalo.tipo == "virtual-room") {
        contenidoRegalo.innerHTML = `
            <div class="regalo-virtual">
                <p>
                    Preparé un pequeño lugar para ti. Encuentra todos los regalos ♡
                </p>

                <a
                    href="${regalo.enlace}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="boton-virtual"
                >
                    ♡ Entrar a tu habitación ♡
                </a>
            </div>
        `;
    }

     // REGALO DIA 8
    else if (regalo.tipo === "bouquet") {
        contenidoRegalo.innerHTML = `
            <div class="regalo-bouquet">
                <img src="images/qr-bouquet.png" alt="Código QR del bouquet">
                <p>Porque todos merecen recibir flores ♡</p>
            </div>
    `;
    }

    // REGALO DÍA 9: ROMPECABEZAS
    else if (regalo.tipo === "rompecabezas") {
        contenidoRegalo.innerHTML = `
            <div class="regalo-rompecabezas">

                <p>
                    ¡Un pequeño reto para ti! ♡
                </p>

                <a
                    href="${regalo.enlace}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="boton-rompecabezas"
                >
                    ♡ Armar rompecabezas ♡
                </a>

                <p>
                    Para que lo descargues cuando lo completes:
                </p>

                <a
                    href="${regalo.descarga}"
                    download="rompecabezas.png"
                    class="boton-rompecabezas boton-descarga"
                >
                    ↓ Descargar rompecabezas
                </a>
            </div>
    `;
    }

// REGALO DÍA 10: GALLETAS
    else if (regalo.tipo === "galletas") {
        contenidoRegalo.innerHTML = `
            <div class="regalo-galletas">

                <p>
                    ¡Un pequeño mensaje para ti! ♡
                </p>

                <p>
                    Elige la galleta que más resuene contigo.
                </p>

                <a
                    href="${regalo.enlace}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="boton-galletas"
                >
                    ♡ Elegir galleta ♡
                </a>
            </div>
    `;
    }

// REGALO DIA 11
    else if (regalo.tipo === "quiz") {
        iniciarQuiz(regalo);
    }

// REGALO DIA 12
    else if (regalo.tipo === "certificado") {
        contenidoRegalo.innerHTML = `
            <div class="regalo-certificado">

                <button
                    type="button"
                    id="trofeoCertificado"
                    class="trofeo-certificado"
                >
                    🏆
                </button>

                <p class="texto-certificado">
                    ¡Has ganado un premio!
                </p>
            </div>
    `;

    document.querySelector("#trofeoCertificado")
        .addEventListener("click", function() {
            mostrarCertificado(regalo);
        });
    }

// REGALO DIA 13
    else if (regalo.tipo === "crucigrama") {
        iniciarCrucigrama();
    }

// REGALO DIA 14
    else if (regalo.tipo === "netflix") {
        iniciarNetflix();
    }

// REGALO DÍA 15: MAQUINA
    else if (regalo.tipo === "maquina") {
        contenidoRegalo.innerHTML = `
            <div class="regalo-maquina">

                <p>
                    ¡Elige un peluche y gana un regalo!
                </p>

                <a
                    href="${regalo.enlace}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="boton-maquina"
                >
                    ♡ Elegir peluche ♡
                </a>
            </div>
    `;
    }

    // REGALO DIA 16: NOTA
    else if (regalo.tipo === "nota") {
        contenidoRegalo.innerHTML = `
            <div class="nota-texto">
                <p>${regalo.texto}</p>
            </div>
        `;
    }

    // REGALO DIA 17: ADIVINANZA
    else if (regalo.tipo === "adivinanza") {
        contenidoRegalo.innerHTML = `
            <div class="adivinanza">
                <p class="texto-adivinanza">${regalo.texto}</p>

                <button 
                    class="boton-respuesta"
                    onclick="
                        this.style.display = 'none';
                        this.nextElementSibling.style.display = 'block';
                    "
                >
                    ♡ Ver respuesta ♡
                </button>

                <div class="respuesta-adivinanza">
                    ${regalo.respuesta}
                </div>
            </div>
        `;
    }


    // REGALO DIA 18
    else if (regalo.tipo === "audio") {
        contenidoRegalo.innerHTML = `
            <div class="regalo-audio">

                <p class="texto-audio">
                    ${regalo.texto}
                </p>

                <div class="cuadro-audio">
                    <span class="icono-audio">♫</span>

                    <audio controls>
                        <source src="${regalo.archivo}" type="audio/mpeg">
                        Tu navegador no puede reproducir este audio.
                    </audio>
                </div>
            </div>
        `;
    }

    // REGALO DIA 19
    else if (regalo.tipo === "video") {
        contenidoRegalo.innerHTML = `
            <div class="regalo-video">

                <h3>${regalo.nombre}</h3>
                <p class="artista">${regalo.artista}</p>

                <video controls playsinline>
                    <source src="${regalo.archivo}" type="video/mp4">
                    Tu navegador no puede reproducir este video.
                </video>
            </div>
    `;
    }

    // REGALO DIA 20
    else if (regalo.tipo === "reto") {
        clearInterval(temporizadorReto);

        let tiempoRestante = 180;

        contenidoRegalo.innerHTML = `
            <div class="reto-foto">

            <p class="instruccion-reto">
                Tienes 3 minutos para encontrar un objeto de color morado.
            </p>

            <p class="texto-tiempo">El tiempo comienza ahora...</p>

            <div class="contador-reto" id="contador-reto">
                02:30
            </div>

            <div class="subir-foto-reto">
                <label for="foto-reto" class="boton-foto-reto">
                    ♡ Tomar una foto ♡
                </label>

                <input
                    type="file"
                    id="foto-reto"
                    accept="image/*"
                    capture="environment"
                    onchange="mostrarFotoReto(event)"
                >

                <div id="vista-foto-reto"></div>
            </div>

            <p id="mensaje-reto"></p>

        </div>
    `;

    temporizadorReto = setInterval(() => {

        tiempoRestante--;

        let minutos = Math.floor(tiempoRestante / 60);
        let segundos = tiempoRestante % 60;

        document.getElementById("contador-reto").textContent =
            `${String(minutos).padStart(2, "0")}:${String(segundos).padStart(2, "0")}`;

        if (tiempoRestante <= 0) {
            clearInterval(temporizadorReto);

            document.getElementById("contador-reto").textContent = "00:00";

            document.getElementById("mensaje-reto").textContent =
                "¡Se acabó el tiempo! ♡";

            document.getElementById("foto-reto").disabled = true;
        }

    }, 1000);
    }

    // REGALO DIA 21: MISTERIO
    else if (regalo.tipo === "misterio") {
        contenidoRegalo.innerHTML = `
            <div class="regalo-misterio">

                <p>
                    ¡Descarga el juego y resuelve el misterio!
                </p>

                <a
                    href="${regalo.enlace}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="boton-misterio"
                >
                    ♡ Resolver el misterio ♡
                </a>
            </div>
    `;
    }

    // REGALO DIA 22: MEMORIA
    else if (regalo.tipo === "memoria") {
        contenidoRegalo.innerHTML = `
            <div class="juego-f1">

                <h2>♡ TEMÁTICA: F1 ♡</h2>

                <p class="instruccion-f1">
                    Encuentra a los dos pilotos de cada escudería.
                </p>

                <div class="estadisticas-f1">
                    <span>Movimientos: <strong id="movimientos-f1">0</strong></span>
                    <span>Parejas: <strong id="parejas-f1">0/6</strong></span>
                </div>

                <div class="tablero-f1" id="tablero-f1"></div>

                <p id="mensaje-f1" class="mensaje-f1"></p>
            </div>
    `;

    iniciarMemoriaF1();
    }

    ventanaRegalo.showModal();

}


// VARIABLES DEL JUEGO
let temporizadorSopa = null;
let tiempoRestante = 300;


// INICIAR QUIZ
function iniciarQuiz(regalo) {

    let preguntaActual = 0;
    let respuestas = [];
    let seleccionActual = null;

    const preguntas = regalo.preguntas;

    // MOSTRAR PREGUNTA
    function mostrarPregunta() {

        const pregunta = preguntas[preguntaActual];

        contenidoRegalo.innerHTML = `
            <div class="juego-quiz">

                <p class="progreso-quiz">
                    Pregunta ${preguntaActual + 1} de ${preguntas.length}
                </p>

                <div class="barra-progreso-quiz">
                    <div class="relleno-progreso-quiz"
                         style="width: ${(preguntaActual / preguntas.length) * 100}%">
                    </div>
                </div>

                <h3 class="pregunta-quiz">
                    ${pregunta.pregunta}
                </h3>

                <div class="opciones-quiz">
                    ${pregunta.opciones.map((opcion, indice) => `
                        <button
                            type="button"
                            class="opcion-quiz"
                            data-indice="${indice}">
                            ${opcion}
                        </button>
                    `).join("")}
                </div>

                <button
                    type="button"
                    id="siguiente-quiz"
                    class="boton-siguiente-quiz"
                    disabled>
                    ${preguntaActual === preguntas.length - 1
                        ? "Ver resultados"
                        : "Siguiente pregunta →"}
                </button>

            </div>
        `;

        const opciones = contenidoRegalo.querySelectorAll(".opcion-quiz");
        const botonSiguiente = document.querySelector("#siguiente-quiz");

        // SELECCIONAR O CAMBIAR RESPUESTA
        opciones.forEach(opcion => {

            opcion.addEventListener("click", function() {

                seleccionActual = Number(this.dataset.indice);

                opciones.forEach(o => {
                    o.classList.remove("seleccionada");
                });

                this.classList.add("seleccionada");

                botonSiguiente.disabled = false;

            });

        });

        // PASAR A LA SIGUIENTE PREGUNTA
        botonSiguiente.addEventListener("click", function() {

            if (seleccionActual === null) return;

            respuestas[preguntaActual] = seleccionActual;

            preguntaActual++;

            if (preguntaActual < preguntas.length) {

                seleccionActual = null;
                mostrarPregunta();

            } else {

                mostrarResultados();

            }

        });

    }

    // MOSTRAR RESULTADOS
    function mostrarResultados() {

        let aciertos = 0;

        preguntas.forEach((pregunta, indice) => {

            if (respuestas[indice] === pregunta.correcta) {
                aciertos++;
            }

        });

        let mensaje = "";

        contenidoRegalo.innerHTML = `
            <div class="resultado-quiz">

                <h2>¡Terminaste!</h2>

                <p class="puntuacion-quiz">
                    ${aciertos} / ${preguntas.length}
                </p>

                <p>${mensaje}</p>

                <div class="revision-quiz">

                    ${preguntas.map((pregunta, indice) => {

                        const acerto =
                            respuestas[indice] === pregunta.correcta;

                        return `
                            <div class="respuesta-quiz">

                                <p>
                                    ${indice + 1}. ${pregunta.pregunta}
                                </p>

                                <p class="${acerto ? "respuesta-correcta" : "respuesta-incorrecta"}">
                                    Tu respuesta:
                                    ${pregunta.opciones[respuestas[indice]]}
                                    ${acerto ? " ✓" : " ✗"}
                                </p>

                                ${!acerto ? `
                                    <p class="respuesta-real">
                                        Respuesta correcta:
                                        ${pregunta.opciones[pregunta.correcta]}
                                    </p>
                                ` : ""}

                            </div>
                        `;

                    }).join("")}

                </div>

            </div>
        `;

    }

    mostrarPregunta();

}

// INICIAR LA SOPA DE LETRAS
function iniciarSopa(regalo) {
    clearInterval(temporizadorSopa);
    tiempoRestante = 300;

    const palabras = regalo.palabras;
    const tamano = 13;
    const direcciones = [
        [0, 1], [0, -1],
        [1, 0], [-1, 0],
        [1, 1], [1, -1],
        [-1, 1], [-1, -1]
    ];

    const cuadricula = Array.from(
        { length: tamano },
        () => Array(tamano).fill("")
    );

    const ubicaciones = {};

    // COLOCAR LAS PALABRAS
    for (const palabra of palabras) {
        let colocada = false;
        let intentos = 0;

        while (!colocada && intentos < 2000) {
            intentos++;

            const [df, dc] =
                direcciones[Math.floor(Math.random() * direcciones.length)];

            const fila = Math.floor(Math.random() * tamano);
            const columna = Math.floor(Math.random() * tamano);

            const filaFinal = fila + df * (palabra.length - 1);
            const columnaFinal = columna + dc * (palabra.length - 1);

            if (
                filaFinal < 0 || filaFinal >= tamano ||
                columnaFinal < 0 || columnaFinal >= tamano
            ) {
                continue;
            }

            let espacioLibre = true;

            for (let i = 0; i < palabra.length; i++) {
                const f = fila + df * i;
                const c = columna + dc * i;

                if (cuadricula[f][c] !== "") {
                    espacioLibre = false;
                    break;
                }
            }

            if (!espacioLibre) continue;

            const celdas = [];

            for (let i = 0; i < palabra.length; i++) {
                const f = fila + df * i;
                const c = columna + dc * i;

                cuadricula[f][c] = palabra[i];
                celdas.push(`${f}-${c}`);
            }

            ubicaciones[palabra] = celdas;
            colocada = true;
        }
    }

    // RELLENAR ESPACIOS VACÍOS
    const letras = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";

    for (let f = 0; f < tamano; f++) {
        for (let c = 0; c < tamano; c++) {
            if (cuadricula[f][c] === "") {
                cuadricula[f][c] =
                    letras[Math.floor(Math.random() * letras.length)];
            }
        }
    }

    // CREAR LA INTERFAZ
    contenidoRegalo.innerHTML = `
        <div class="juego-sopa">
            <p class="instrucciones-sopa">
                Encuentra las 15 palabras antes de que se acabe el tiempo
            </p>

            <div class="temporizador-sopa" id="temporizador-sopa">
                05:00
            </div>

            <button id="iniciar-sopa" class="boton-iniciar-sopa">
                ♡ Iniciar juego ♡
            </button>

            <div class="cuadricula-sopa" id="cuadricula-sopa"></div>

            <div class="lista-palabras" id="lista-palabras">
                ${palabras.map(p => `
                    <span class="palabra-sopa" data-palabra="${p}">
                        ${p === "SANTACLAUS" ? "SANTA CLAUS" :
                          p === "ARBOL" ? "ÁRBOL" :
                          p === "CALCETIN" ? "CALCETÍN" :
                          p === "BASTON" ? "BASTÓN" : p}
                    </span>
                `).join("")}
            </div>

            <p id="progreso-sopa">0 de 14 palabras encontradas</p>
            <div id="mensaje-sopa"></div>
        </div>
    `;

    const botonIniciar = document.querySelector("#iniciar-sopa");
    const cuadriculaHTML = document.querySelector("#cuadricula-sopa");
    const temporizadorHTML = document.querySelector("#temporizador-sopa");
    const progresoHTML = document.querySelector("#progreso-sopa");
    const mensajeHTML = document.querySelector("#mensaje-sopa");

    const encontradas = new Set();
    let primeraCelda = null;
    let juegoIniciado = false;
    let juegoTerminado = false;

    // MOSTRAR LAS LETRAS
    for (let f = 0; f < tamano; f++) {
        for (let c = 0; c < tamano; c++) {
            const celda = document.createElement("button");

            celda.type = "button";
            celda.classList.add("celda-sopa");
            celda.textContent = cuadricula[f][c];
            celda.dataset.fila = f;
            celda.dataset.columna = c;
            celda.disabled = true;

            cuadriculaHTML.appendChild(celda);
        }
    }

    // FORMATO DEL TIEMPO
    function actualizarTiempo() {
        const minutos = Math.floor(tiempoRestante / 60);
        const segundos = tiempoRestante % 60;

        temporizadorHTML.textContent =
            `${String(minutos).padStart(2, "0")}:${String(segundos).padStart(2, "0")}`;
    }

    // COMENZAR EL JUEGO
    botonIniciar.addEventListener("click", function() {
        if (juegoIniciado) return;

        juegoIniciado = true;
        botonIniciar.disabled = true;
        botonIniciar.textContent = "¡A encontrar palabras!";

        document.querySelectorAll(".celda-sopa").forEach(celda => {
            celda.disabled = false;
        });

        temporizadorSopa = setInterval(function() {
            tiempoRestante--;
            actualizarTiempo();

            if (tiempoRestante <= 0) {
                clearInterval(temporizadorSopa);
                juegoTerminado = true;

                mensajeHTML.innerHTML = `
                    <p>¡Se acabó el tiempo! ♡</p>
                    <button id="reintentar-sopa" class="boton-iniciar-sopa">
                        Intentar de nuevo
                    </button>
                `;

                document.querySelectorAll(".celda-sopa").forEach(celda => {
                    celda.disabled = true;
                });

                document.querySelector("#reintentar-sopa")
                    .addEventListener("click", () => iniciarSopa(regalo));
            }
        }, 1000);
    });

    // SELECCIONAR DOS EXTREMOS DE UNA PALABRA
    cuadriculaHTML.addEventListener("click", function(event) {
        const celda = event.target.closest(".celda-sopa");

        if (!celda || !juegoIniciado || juegoTerminado) return;

        const fila = Number(celda.dataset.fila);
        const columna = Number(celda.dataset.columna);

        if (!primeraCelda) {
            primeraCelda = { fila, columna };
            celda.classList.add("celda-seleccionada");
            return;
        }

        const df = fila - primeraCelda.fila;
        const dc = columna - primeraCelda.columna;

        if (
            df !== 0 && dc !== 0 &&
            Math.abs(df) !== Math.abs(dc)
        ) {
            document.querySelectorAll(".celda-sopa").forEach(c => {
                c.classList.remove("celda-seleccionada");
            });

            primeraCelda = null;
            return;
        }

        const pasos = Math.max(Math.abs(df), Math.abs(dc));
        const celdasSeleccionadas = [];

        if (pasos === 0) {
            celdasSeleccionadas.push(`${fila}-${columna}`);
        } else {
            const pasoFila = Math.sign(df);
            const pasoColumna = Math.sign(dc);

            for (let i = 0; i <= pasos; i++) {
                const f = primeraCelda.fila + pasoFila * i;
                const c = primeraCelda.columna + pasoColumna * i;

                celdasSeleccionadas.push(`${f}-${c}`);
            }
        }

        const palabraSeleccionada = celdasSeleccionadas.map(posicion => {
            const [f, c] = posicion.split("-").map(Number);
            return cuadricula[f][c];
        }).join("");

        const palabraInvertida =
            palabraSeleccionada.split("").reverse().join("");

        const palabraEncontrada = palabras.find(p =>
            !encontradas.has(p) &&
            (p === palabraSeleccionada || p === palabraInvertida)
        );

        document.querySelectorAll(".celda-sopa").forEach(c => {
            c.classList.remove("celda-seleccionada");
        });

        if (palabraEncontrada) {
            encontradas.add(palabraEncontrada);

            celdasSeleccionadas.forEach(posicion => {
                const [f, c] = posicion.split("-").map(Number);

                const celda = cuadriculaHTML.querySelector(
                    `[data-fila="${f}"][data-columna="${c}"]`
                );

                celda.classList.add("celda-encontrada");
            });

            document.querySelector(
                `[data-palabra="${palabraEncontrada}"]`
            ).classList.add("palabra-encontrada");

            progresoHTML.textContent =
                `${encontradas.size} de 14 palabras encontradas`;

            if (encontradas.size === palabras.length) {
                clearInterval(temporizadorSopa);
                juegoTerminado = true;

                document.querySelectorAll(".celda-sopa").forEach(c => {
                    c.disabled = true;
                });

                mensajeHTML.innerHTML = `
                    <div class="premio-galletas">
                        <h3>¡LO LOGRASTE! 🎉</h3>
                        <p>Te ganaste unas galletas</p>
                        <h2>Espéralas el martes 8 ♡</h2>
                    </div>
                `;
            }
        }

        primeraCelda = null;
    });
}

// DIA 14 
function iniciarNetflix() {

    const recomendaciones = [
        {
            nombre: "Alice in Borderland",
            genero: "Ciencia ficción · Suspenso · Supervivencia",
            sinopsis: "Un gamer y sus amigos despiertan en una versión paralela de Tokio, donde deben participar en juegos para sobrevivir."
        },
        {
            nombre: "Dead Boy Detectives",
            genero: "Fantasía · Misterio · Sobrenatural",
            sinopsis: "Dos adolescentes fantasma deciden quedarse en La Tierra para resolver misterios sobrenaturales y ayudar a otras almas."
        },
        {
            nombre: "Lockwood & Co.",
            genero: "Fantasía · Misterio · Terror",
            sinopsis: "En un Londres plagado de fantasmas, tres jóvenes trabajan juntos en una agencia de investigación paranormal."
        },
        {
            nombre: "Stranger Things",
            genero: "Ciencia ficción · Terror · Misterio",
            sinopsis: "La desaparición de un niño desencadena una serie de acontecimientos extraños en un pequeño pueblo, donde un grupo de amigos descubre que hay fuerzas sobrenaturales en juego."
        },
        {
            nombre: "Hometown Cha-Cha-Cha",
            genero: "Romance · Comedia · Drama",
            sinopsis: "Una dentista de ciudad se muda a un pequeño pueblo costero y conoce a un hombre que parece ser el opuesto de ella, pero que poco a poco se vuelve en alguien especial."
        },
        {
            nombre: "Hotel del Luna",
            genero: "Fantasía · Romance · Drama",
            sinopsis: "Un hotel misterioso, destinado exclusivamente a huéspedes fantasmales, es dirigido por una mujer con un pasado particular. Todo cambia cuando un joven comienza a trabajar allí."
        },
        {
            nombre: "The Witcher",
            genero: "Fantasía · Acción · Aventura",
            sinopsis: "En un mundo lleno de monstruos, magia y conflictos, un cazador de criaturas intenta encontrar su lugar mientras su destino se entrelaza con el de otras personas."
        },
        {
            nombre: "It's Okay to Not Be Okay",
            genero: "Romance · Drama · Psicológico",
            sinopsis: "Un trabajador de la salud mental y una escritora de cuentos infantiles con una personalidad peculiar comienzan a cruzar sus caminos y a sanar heridas del pasado."
        },
        {
            nombre: "The Untamed",
            genero: "Fantasía · Drama · Misterio",
            sinopsis: "En un mundo de clanes y cultivadores espirituales, dos hombres se unen para descubrir los secretos de una serie de acontecimientos oscuros que marcaron su pasado."
        },
        {
            nombre: "Tomorrow",
            genero: "Fantasía · Drama · Acción",
            sinopsis: "Un joven termina trabajando junto con grim reapers cuya misión es salvar a personas del suicidio."
        }
    ];

    let html = `
        <div class="netflix-contenedor">

            <p class="netflix-descripcion">
                Como siempre dices que en Netflix no hay nada, aquí tienes una lista de algunas de mis series fav que puedes ver ahí.
            </p>

            <div class="netflix-lista">

                ${recomendaciones.map((serie, indice) => `
                    <div class="netflix-tarjeta">

                        <span class="netflix-numero">
                            ${String(indice + 1).padStart(2, "0")}
                        </span>

                        <h3>${serie.nombre}</h3>

                        <p class="netflix-genero">
                            ${serie.genero}
                        </p>

                        <p class="netflix-sinopsis">
                            ${serie.sinopsis}
                        </p>

                    </div>
                `).join("")}

            </div>
        </div>
    `;

    contenidoRegalo.innerHTML = html;
}

// MOSTRAR CERTIFICADO
function mostrarCertificado(regalo) {
    contenidoRegalo.innerHTML = `
        <div class="regalo-certificado">

            <img
                src="${regalo.imagen}"
                alt="Certificado de reconocimiento"
                class="imagen-certificado"
            >

            <a
                href="${regalo.imagen}"
                download="Certificado-Manfred.png"
                class="boton-certificado"
            >
                Descargar mi certificado
            </a>

        </div>
    `;
}


function iniciarCrucigrama() {

    const palabras = [
        {
            numero: 1,
            respuesta: "PURALMA",
            fila: 0,
            columna: 11,
            direccion: "vertical",
            pista: "Entre tantos lugares, hay uno al que siempre volvemos."
        },
        {
            numero: 2,
            respuesta: "RUNIT",
            fila: 1,
            columna: 10,
            direccion: "horizontal",
            pista: "La película quizás terminó, pero el recuerdo se quedó."
        },
        {
            numero: 3,
            respuesta: "TEAMO",
            fila: 4,
            columna: 4,
            direccion: "vertical",
            pista: "Estas palabras se quedan cortas para describir lo que sentimos."
        },
        {
            numero: 4,
            respuesta: "ANIVERSARIO",
            fila: 6,
            columna: 4,
            direccion: "horizontal",
            pista: "No soy una fecha cualquiera, cada año merezco celebración. ¿Qué soy?"
        },
        {
            numero: 5,
            respuesta: "INTOYOU",
            fila: 6,
            columna: 13,
            direccion: "vertical",
            pista: "No fue una serenata ni una carta, pero por medio de ella te dije algo que no sabía cómo decirte directamente."
        },
        {
            numero: 6,
            respuesta: "COMUORAL",
            fila: 8,
            columna: 0,
            direccion: "horizontal",
            pista: "El sitio donde dos caminos se cruzaron sin saber lo que vendría después."
        }
    ];

    const filas = 13;
    const columnas = 15;

    // Identificar las letras que forman el crucigrama
    const casillas = {};

    palabras.forEach(palabra => {
        for (let i = 0; i < palabra.respuesta.length; i++) {

            const fila = palabra.fila +
                (palabra.direccion === "vertical" ? i : 0);

            const columna = palabra.columna +
                (palabra.direccion === "horizontal" ? i : 0);

            casillas[`${fila}-${columna}`] =
                palabra.respuesta[i];
        }
    });

    // Identificar dónde comienza cada palabra
    const numeros = {};

    palabras.forEach(palabra => {
        numeros[`${palabra.fila}-${palabra.columna}`] =
            palabra.numero;
    });

    let html = `
        <div class="crucigrama-contenedor">

            <p class="introduccion-crucigrama">
                Un pequeño recorrido por nuestra historia.
            </p>

            <div class="crucigrama-deslizable">
                <div class="crucigrama-cuadricula"
                    style="grid-template-columns: repeat(${columnas}, 34px);">
    `;

    // Crear las casillas
    for (let fila = 0; fila < filas; fila++) {
        for (let columna = 0; columna < columnas; columna++) {

            const clave = `${fila}-${columna}`;

            if (casillas[clave]) {

                html += `
                    <div class="casilla-crucigrama">

                        ${numeros[clave] ? `
                            <span class="numero-crucigrama">
                                ${numeros[clave]}
                            </span>
                        ` : ""}

                        <input
                            type="text"
                            maxlength="1"
                            class="letra-crucigrama"
                            data-casilla="${clave}"
                            autocomplete="off"
                            aria-label="Fila ${fila + 1}, columna ${columna + 1}"
                        >

                    </div>
                `;

            } else {
                html += `<div class="casilla-vacia"></div>`;
            }
        }
    }

    html += `
                </div>
            </div>

            <div class="pistas-crucigrama">

                <h3>Horizontales</h3>
                <ol>
    `;

    palabras
        .filter(p => p.direccion === "horizontal")
        .forEach(p => {
            html += `<li><strong>${p.numero}.</strong> ${p.pista}</li>`;
        });

    html += `
                </ol>

                <h3>Verticales</h3>
                <ol>
    `;

    palabras
        .filter(p => p.direccion === "vertical")
        .forEach(p => {
            html += `<li><strong>${p.numero}.</strong> ${p.pista}</li>`;
        });

    html += `
                </ol>

            </div>

            <button
                type="button"
                id="comprobarCrucigrama"
                class="boton-crucigrama"
            >
                Comprobar respuestas
            </button>

            <p id="resultadoCrucigrama"
                class="resultado-crucigrama">
            </p>

        </div>
    `;

    contenidoRegalo.innerHTML = html;

    // Permitir escribir solamente una letra
    document.querySelectorAll(".letra-crucigrama")
        .forEach(input => {

            input.addEventListener("input", function() {
                this.value = this.value
                    .toUpperCase()
                    .replace(/[^A-ZÑ]/g, "")
                    .slice(0, 1);

                this.classList.remove("incorrecta", "correcta");
            });

        });

    // Comprobar las respuestas
    document.querySelector("#comprobarCrucigrama")
        .addEventListener("click", function() {

            let correctas = 0;

            document.querySelectorAll(".letra-crucigrama")
                .forEach(input => {
                    input.classList.remove("correcta", "incorrecta");
                });

            palabras.forEach(palabra => {

                let respuestaUsuario = "";

                const inputs = [];

                for (let i = 0; i < palabra.respuesta.length; i++) {

                    const fila = palabra.fila +
                        (palabra.direccion === "vertical" ? i : 0);

                    const columna = palabra.columna +
                        (palabra.direccion === "horizontal" ? i : 0);

                    const input = document.querySelector(
                        `[data-casilla="${fila}-${columna}"]`
                    );

                    inputs.push(input);
                    respuestaUsuario += input.value.toUpperCase();
                }

                const acertada =
                    respuestaUsuario === palabra.respuesta;

                if (acertada) {
                    correctas++;
                }

                inputs.forEach(input => {
                    input.classList.add(
                        acertada ? "correcta" : "incorrecta"
                    );
                });

            });

            const resultado = document.querySelector(
                "#resultadoCrucigrama"
            );

            if (correctas === palabras.length) {

                resultado.textContent =
                    "♡ ¡Lo lograste! ♡";

                resultado.classList.add("crucigrama-ganado");

            } else {

                resultado.textContent =
                    `¡Llevas ${correctas} de 6 palabras correctas! Sigue intentando.`;

                resultado.classList.remove("crucigrama-ganado");
            }

        });

}

// CERRAR REGALO

botonCerrar.addEventListener("click", function() {
    clearInterval(temporizadorSopa);
    ventanaRegalo.close();
});

// INICIAR RETO
let temporizadorReto = null;

function mostrarFotoReto(event) {

    const archivo = event.target.files[0];

    if (!archivo) return;

    const vista = document.getElementById("vista-foto-reto");

    vista.innerHTML = `
        <img
            src="${URL.createObjectURL(archivo)}"
            class="foto-seleccionada-reto"
        >
    `;

    clearInterval(temporizadorReto);

    document.getElementById("contador-reto").textContent = "¡LISTO!";

    document.getElementById("mensaje-reto").textContent =
        "♡ ¡Felicidades, haz completado el reto! ♡";
}

// JUEGO DE MEMORIA
const pilotosF1 = [
    { nombre: "Lando", equipo: "McLaren" },
    { nombre: "Oscar", equipo: "McLaren" },

    { nombre: "Charles", equipo: "Ferrari" },
    { nombre: "Lewis", equipo: "Ferrari" },

    { nombre: "Max", equipo: "Red Bull" },
    { nombre: "Isack", equipo: "Red Bull" },

    { nombre: "George", equipo: "Mercedes" },
    { nombre: "Kimi", equipo: "Mercedes" },

    { nombre: "Fernando", equipo: "Aston Martin" },
    { nombre: "Lance", equipo: "Aston Martin" },

    { nombre: "Alex", equipo: "Williams" },
    { nombre: "Carlos", equipo: "Williams" }
];

let cartasF1 = [];
let primeraCartaF1 = null;
let segundaCartaF1 = null;
let bloqueadoF1 = false;
let movimientosF1 = 0;
let parejasF1 = 0;


function iniciarMemoriaF1() {

    primeraCartaF1 = null;
    segundaCartaF1 = null;
    bloqueadoF1 = false;
    movimientosF1 = 0;
    parejasF1 = 0;

    // Mezclar las cartas
    cartasF1 = [...pilotosF1].sort(() => Math.random() - 0.5);

    const tablero = document.getElementById("tablero-f1");

    tablero.innerHTML = "";

    cartasF1.forEach((piloto, indice) => {

        tablero.innerHTML += `
            <button
                class="carta-f1"
                id="carta-f1-${indice}"
                onclick="voltearCartaF1(${indice})"
            >
                <span class="reverso-f1">♡</span>

                <div class="frente-f1">
                    <img src="images/${piloto.nombre.toLowerCase()}.jpeg"
                        alt="Piloto de Fórmula 1">
                </div>
            </button>
        `;

    });

}


function voltearCartaF1(indice) {

    if (bloqueadoF1) return;

    const carta = document.getElementById(`carta-f1-${indice}`);

    if (
        carta.classList.contains("volteada") ||
        carta.classList.contains("encontrada")
    ) {
        return;
    }

    carta.classList.add("volteada");

    if (primeraCartaF1 === null) {

        primeraCartaF1 = indice;

    } else {

        segundaCartaF1 = indice;

        movimientosF1++;

        document.getElementById("movimientos-f1").textContent =
            movimientosF1;

        comprobarParejaF1();

    }

}


function comprobarParejaF1() {

    const piloto1 = cartasF1[primeraCartaF1];
    const piloto2 = cartasF1[segundaCartaF1];

    if (piloto1.equipo === piloto2.equipo) {

        // ¡Son compañeros de equipo!
        const carta1 = document.getElementById(
            `carta-f1-${primeraCartaF1}`
        );

        const carta2 = document.getElementById(
            `carta-f1-${segundaCartaF1}`
        );

        carta1.classList.add("encontrada");
        carta2.classList.add("encontrada");

        parejasF1++;

        document.getElementById("parejas-f1").textContent =
            `${parejasF1}/6`;

        primeraCartaF1 = null;
        segundaCartaF1 = null;

        if (parejasF1 === 6) {

            document.getElementById("mensaje-f1").textContent =
                "🏁 ¡Felicidades, encontraste todas las parejas!";

        }

    } else {

        // No son compañeros: volver a ocultar
        bloqueadoF1 = true;

        setTimeout(() => {

            const carta1 = document.getElementById(
                `carta-f1-${primeraCartaF1}`
            );

            const carta2 = document.getElementById(
                `carta-f1-${segundaCartaF1}`
            );

            carta1.classList.remove("volteada");
            carta2.classList.remove("volteada");

            primeraCartaF1 = null;
            segundaCartaF1 = null;

            bloqueadoF1 = false;

        }, 1000);
    }
}

// NIEVE ANIMADA

const contenedorNieve = document.querySelector("#nieve");

const cantidadCopos = 100;

for (let i = 0; i < cantidadCopos; i++) {

    const copo = document.createElement("span");

    copo.classList.add("copo");
    copo.textContent = "❄";

    copo.style.left = Math.random() * 100 + "%";

    copo.style.fontSize =
        (Math.random() * 14 + 6) + "px";

    copo.style.animationDuration =
        (Math.random() * 8 + 7) + "s";

    copo.style.animationDelay =
        -(Math.random() * 15) + "s";

    contenedorNieve.appendChild(copo);

}


// MÚSICA Y VOLUMEN

const musica = document.querySelector("#musica-fondo");
const botonMusica = document.querySelector("#boton-musica");
const controlVolumen = document.querySelector("#volumen");

// Volumen inicial
musica.volume = Number(controlVolumen.value);

// Reproducir y pausar
botonMusica.addEventListener("click", function() {

    if (musica.paused) {

        musica.play()
            .then(() => {
                botonMusica.textContent = "♫";
            })
            .catch(() => {
                botonMusica.textContent = "♫ No se pudo reproducir";
            });

    } else {

        musica.pause();
        botonMusica.textContent = "♫";

    }

});

// Cambiar volumen
controlVolumen.addEventListener("input", function() {

    musica.volume = Number(controlVolumen.value);

});