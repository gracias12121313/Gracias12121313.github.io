document.addEventListener('DOMContentLoaded', () => {
    const sobreWrapper = document.getElementById('contenedor-sobre');
    const sobre = document.getElementById('sobre');
    const contenedorCarta = document.getElementById('contenedor-carta');
    const tituloEscena = document.getElementById('titulo-escena');
    const textoCarta = document.getElementById('texto-carta');
    const firmaCarta = document.getElementById('firma-carta');
    const btnSiguiente = document.getElementById('btn-siguiente');
    const musica = document.getElementById('musica-fondo');
    const btnAudio = document.getElementById('btn-audio');
    const efectoFondo = document.getElementById('efecto-fondo');
    const imgIzq = document.getElementById('img-izq');
    const imgDer = document.getElementById('img-der');

    const escenas = [
        {
            tema: "tema-libro-vida",
            efecto: "petalos",
            titulo: "Para ti, Diana",
            texto: `Dianas puede haber bastantes con el mismo nombre, pero solo tú haces que ese nombre sea especial, con tu forma de ser, con la persona en que te convertiste y con esa esencia tan tuya. Para mí fue algo hermoso encontrarte en esta vida y no me arrepiento de haber sido alguien especial para ti.

Coincidir contigo fue increíble. Tal vez nuestra historia no duró mucho, pero fue una historia muy bonita que me va a gustar recordar siempre. Te extraño de verdad; hasta el teclado todavía se acuerda de todas las cosas que te decía con tanto amor.

También quiero pedirte perdón por las veces en que no me atreví a saludarte o acercarme a hablar contigo, aunque me habías dado esa oportunidad; los nervios y el miedo a incomodarte o a que me rechazaras me ganaban. Y siento mucho aquella vez en la que actué por impulso y te hice enojar; ese día me sentí muy arrepentido porque lo último que quería era hacerte pasar un mal rato.`,
            imagenIzq: "manolo.png",
            imagenDer: "maria.png"
        },
        {
            tema: "tema-jack-sally",
            efecto: "nieve",
            titulo: "Lo que significaste",
            texto: `No fue fácil aceptar tu ausencia este año. Al recordar el pasado hay momentos que todavía me duelen bastante, porque quisiera regresar y haber sabido valorar mejor lo que vivimos. Para mí fuiste un refugio y alguien que me hacía sentir seguro; incluso en los momentos más difíciles de este año, cuando más falta me hacías, pensar en lo bonito que compartimos me daba fuerzas, aunque siempre respeté tu espacio.

A pesar de lo difícil que fue verte de lejos, te agradezco de corazón por haber aceptado cada regalo y cada detalle que hice para ti; todo el tiempo, las desveladas y el esfuerzo que puse en ellos valieron completamente la pena solo por saber que los recibías con alegría.

Hoy estoy enfocado en crecer, en esforzarme en mis estudios y en construir un buen futuro para mí y para los míos. Incluso estoy aprendiendo a tocar guitarra y a cantar —aunque me dé un poco de pena decirlo—, pero algún día me gustaría poder tocar y cantarte una canción, de las que te gustan.`,
            imagenIzq: "jack.png",
            imagenDer: "sally.png"
        },
        {
            tema: "tema-cadaver-novia",
            efecto: "mariposas",
            titulo: "Siempre lo mejor para ti",
            texto: `Esto no es un reproche ni nada parecido; solo quiero que sepas que me asusta el futuro, no porque no sea capaz de afrontarlo, sino porque me da tristeza pensar que ya no te vuelva a ver o que no estés en él. Sé que ya pasó un año sin ti, pero en todo este tiempo no pude dejar de amarte, porque amarte es lo que más me gusta. Sé que a veces me contradigo, pero son dos sentimientos que luchan dentro de mí por ver cuál gana: aceptar que todo terminó o el deseo de volver a intentarlo.

No soy el mejor hombre y sé que tengo errores, pero por Dios, por mí y por ti me esfuerzo cada día por ser mejor. Si algún día tuviera una segunda oportunidad contigo, haría todo lo posible para que te sientas amada, escuchada, apoyada y respetada todos los días, y para poder compartir contigo cada logro y la persona en la que me voy a convertir.

Pero pase lo que pase, te deseo lo mejor. Espero que encuentres lo que más te guste hacer, que te rodees siempre de buena compañía y que sigas teniendo buenos amigos como los de este año. Lo mejor que puedo desearte es que te vaya muy bien en la vida y que logres ser feliz tanto en lo mucho como en lo poco. Me gustaría estar ahí.

Tu nombre siempre me recordará a la persona que fuiste, la que eres y la que llegarás a ser; sé que serás alguien increíble. Viviré con tu recuerdo, con tu forma de ser y tu sonrisa. Sé que todavía será difícil, pero espero que con el tiempo tus recuerdos no pesen y los pueda disfrutar cada vez mejor.`,
            imagenIzq: "victor.png",
            imagenDer: "emily.png"
        }
    ];

    let escenaActual = 0;

    function crearEfectoAmbiental(tipo) {
        efectoFondo.innerHTML = '';
        const fragmento = document.createDocumentFragment();
        const cantidad = window.innerWidth < 600 ? 15 : 24;
        const coloresPetalos = ['#ffb703', '#fb8500', '#ff9f1c', '#ffd166'];

        for (let i = 0; i < cantidad; i++) {
            const particula = document.createElement('div');
            particula.classList.add('particula');

            const posLeft = Math.random() * 100;
            const duracion = 6 + Math.random() * 6;
            const retraso = Math.random() * 5;

            particula.style.left = `${posLeft}%`;
            particula.style.animationDuration = `${duracion}s`;
            particula.style.animationDelay = `-${retraso}s`;

            if (tipo === 'petalos') {
                particula.classList.add('petalo');
                const tamano = 10 + Math.random() * 8;
                particula.style.width = `${tamano}px`;
                particula.style.height = `${tamano * 0.7}px`;
                particula.style.backgroundColor = coloresPetalos[i % coloresPetalos.length];
            } else if (tipo === 'nieve') {
                particula.classList.add('copo');
                const tamano = 6 + Math.random() * 8;
                particula.style.width = `${tamano}px`;
                particula.style.height = `${tamano}px`;
            } else if (tipo === 'mariposas') {
                particula.classList.add('mariposa');
                particula.textContent = '🦋';
                particula.style.fontSize = `${14 + Math.random() * 10}px`;
            }

            fragmento.appendChild(particula);
        }

        efectoFondo.appendChild(fragmento);
    }

    function cargarEscena(indice) {
        const datos = escenas[indice];

        document.body.className = datos.tema;
        tituloEscena.textContent = datos.titulo;
        textoCarta.innerText = datos.texto;
        contenedorCarta.scrollTop = 0;

        imgIzq.src = datos.imagenIzq;
        imgDer.src = datos.imagenDer;

        crearEfectoAmbiental(datos.efecto);

        if (indice === escenas.length - 1) {
            firmaCarta.textContent = "Con cariño, siempre.";
            firmaCarta.classList.remove('oculto');
            btnSiguiente.textContent = "Volver a leer 🔄";
        } else {
            firmaCarta.classList.add('oculto');
            btnSiguiente.textContent = "Siguiente ✨";
        }
    }

    sobreWrapper.addEventListener('click', () => {
        sobre.classList.add('abierto');

        if (musica) {
            musica.play().catch(() => {});
        }
        if (btnAudio) {
            btnAudio.classList.remove('oculto');
        }

        setTimeout(() => {
            sobreWrapper.classList.add('oculto');
            contenedorCarta.classList.remove('oculto');
            imgIzq.classList.remove('oculto');
            imgDer.classList.remove('oculto');
            cargarEscena(0);
        }, 800);
    });

    btnSiguiente.addEventListener('click', () => {
        escenaActual = (escenaActual + 1) % escenas.length;
        cargarEscena(escenaActual);
    });

    btnAudio.addEventListener('click', () => {
        if (musica.paused) {
            musica.play();
            btnAudio.textContent = "🎵";
        } else {
            musica.pause();
            btnAudio.textContent = "🔇";
        }
    });

    // Pausar automáticamente la música si sale del navegador o bloquea el teléfono
    document.addEventListener('visibilitychange', () => {
        if (document.hidden && musica && !musica.paused) {
            musica.pause();
            btnAudio.textContent = "🔇";
        }
    });
});




  

