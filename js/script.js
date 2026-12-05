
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

    ventanaRegalo.showModal();

}


// CERRAR REGALO

botonCerrar.addEventListener("click", function() {
    ventanaRegalo.close();
});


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