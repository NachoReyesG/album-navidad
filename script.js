/* ==========================================================================
   NUESTRO PEQUEÑO ÁLBUM DE RECUERDOS — script.js
   ----------------------------------------------------------------------
   TODO LO QUE TIENES QUE EDITAR PARA PERSONALIZAR EL ÁLBUM ESTÁ EN "CONFIG".
   No hace falta tocar el resto del archivo para cambiar fotos o textos.
   ========================================================================== */

const CONFIG = {

  // Fecha de inicio de la relación (para el contador de la sección final).
  // Formato: 'AAAA-MM-DD'
  fechaInicio: '2021-03-12',

  // Mensaje final, se muestra en la última sección del álbum.
  mensajeFinal: 'Gracias por todos estos años juntos, eres la mejor. Feliz Navidad, te amo.',

  anios: [
    {
      titulo: '2021/22',
      descripcion: 'Nuestros primeros años después de volver...',
      frase: '“Teamo”',
      fotos: [
        { src: 'fotos/ano1/foto1.jpeg', fecha: '', descripcion: 'Haciendo el tonto' },
        { src: 'fotos/ano1/foto2.jpeg', fecha: '', descripcion: 'Que chiquititos no?' },
        { src: 'fotos/ano1/foto3.jpeg', fecha: '', descripcion: 'De nuestras primeras foto besukeo' },
        { src: 'fotos/ano1/foto4.jpeg', fecha: '', descripcion: 'De mis fotos favoritas' },
        { src: 'fotos/ano1/foto5.jpeg', fecha: '', descripcion: 'Gocheando como siempre' },
      ]
    },
    {
      titulo: '2023',
      descripcion: 'EVAU, nuestos primeros conciertos, nuestro primer viaje...',
      frase: '“Haciendonos mayores.”',
      fotos: [
        { src: 'fotos/ano2/foto1.jpeg', fecha: '', descripcion: 'Chilleando con 5/12 en repeat en la cabeza' },
        { src: 'fotos/ano2/foto2.jpeg', fecha: '', descripcion: 'Los más guapos' },
        { src: 'fotos/ano2/foto3.jpeg', fecha: '', descripcion: 'De nuestros primeros conciertos' },
        { src: 'fotos/ano2/foto4.jpeg', fecha: '', descripcion: 'Estresados con la EVAU' },
        { src: 'fotos/ano2/foto5.jpeg', fecha: '', descripcion: ':P' },
      ]
    },
    {
      titulo: '2024',
      descripcion: '3 añitos juntos',
      frase: '“Hola caracola”',
      fotos: [
        { src: 'fotos/ano3/foto1.jpeg', fecha: '', descripcion: 'Lucecitas jiji' },
        { src: 'fotos/ano3/foto2.jpeg', fecha: '', descripcion: 'Viendo el rey león 🐆' },
        { src: 'fotos/ano3/foto3.jpeg', fecha: '', descripcion: 'Mi foto navideña fav' },
        { src: 'fotos/ano3/foto4.jpeg', fecha: '', descripcion: 'Con la más guapa del universo' },
        { src: 'fotos/ano3/foto5.jpeg', fecha: '', descripcion: 'Cenita romántica' },
      ]
    },
    {
      titulo: '2025',
      descripcion: 'Siempre juntitos',
      frase: '“🐕 Lunita”',
      fotos: [
        { src: 'fotos/ano4/foto1.jpeg', fecha: '', descripcion: 'Viajecito a cartagena' },
        { src: 'fotos/ano4/foto2.jpeg', fecha: '', descripcion: 'Sacando a lunita' },
        { src: 'fotos/ano4/foto3.jpeg', fecha: '', descripcion: 'Viajecito a cartagena' },
        { src: 'fotos/ano4/foto4.jpeg', fecha: '', descripcion: 'Creciendo contigo' },
        { src: 'fotos/ano4/foto5.jpeg', fecha: '', descripcion: 'Primera vez juntos en cerce' },
      ]
    },
    {
      titulo: '2026',
      descripcion: 'Año muy top y raro a la vez',
      frase: '“Por 1000 años más contigo, te adoro”',
      fotos: [
        { src: 'fotos/ano5/foto1.jpeg', fecha: '', descripcion: 'Juntitos en mi cumple' },
        { src: 'fotos/ano5/foto2.jpeg', fecha: '', descripcion: 'Mal trago pero siempre contigo, gracias por tanto' },
        { src: 'fotos/ano5/foto3.jpeg', fecha: '', descripcion: 'Cumple de los míos' },
        { src: 'fotos/ano5/foto4.jpeg', fecha: '', descripcion: 'En el mejor concierto de nuestra vida ' },
        { src: 'fotos/ano5/foto5.jpeg', fecha: '', descripcion: 'Campeones del mundooooooooooooooooooo' },
      ]
    }
  ]
};

/* ==========================================================================
   A partir de aquí: lógica de la aplicación. No hace falta editar nada
   más abajo para personalizar el álbum (fotos y textos van en CONFIG).
   ========================================================================== */

(function () {
  'use strict';

  let anioActual = 0;
  let fotoLightboxActual = { anio: 0, foto: 0 };

  const pantallas = {
    portada: document.getElementById('portada'),
    album: document.getElementById('album'),
    cierre: document.getElementById('cierre')
  };

  function mostrarPantalla(nombre) {
    Object.values(pantallas).forEach(p => p.classList.remove('pantalla--activa'));
    pantallas[nombre].classList.add('pantalla--activa');
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  /* ---------------- Construcción del álbum ---------------- */

  function construirAlbum() {
    const nav = document.getElementById('nav-anios');
    const contenedor = document.getElementById('contenedor-anios');

    CONFIG.anios.forEach((anio, indice) => {
      // Botón de navegación por año
      const botonNav = document.createElement('button');
      botonNav.textContent = `Año ${indice + 1}`;
      botonNav.addEventListener('click', () => irAAnio(indice));
      nav.appendChild(botonNav);

      // Sección del año
      const seccion = document.createElement('article');
      seccion.className = 'anio';
      seccion.dataset.indice = indice;

      const cabecera = document.createElement('div');
      cabecera.className = 'anio__cabecera';
      cabecera.innerHTML = `
        <p class="anio__numero">Año ${indice + 1} de 5</p>
        <h2 class="anio__titulo">${anio.titulo}</h2>
        <p class="anio__descripcion">${anio.descripcion}</p>
      `;
      seccion.appendChild(cabecera);

      const fotos = document.createElement('div');
      fotos.className = 'anio__fotos';

      anio.fotos.forEach((foto, indiceFoto) => {
        const figura = document.createElement('figure');
        figura.className = 'foto';

        const marco = document.createElement('div');
        marco.className = 'foto__marco';

        const img = document.createElement('img');
        img.src = foto.src;
        img.loading = 'lazy';
        img.alt = foto.descripcion || `Recuerdo del año ${indice + 1}`;
        img.addEventListener('error', function manejarError() {
          marco.classList.add('foto__marco--placeholder');
          marco.textContent = `Año ${indice + 1} · Foto ${indiceFoto + 1}`;
          img.removeEventListener('error', manejarError);
        });
        marco.appendChild(img);

        const boton = document.createElement('button');
        boton.type = 'button';
        boton.style.all = 'unset';
        boton.style.cursor = 'pointer';
        boton.setAttribute('aria-label', `Ampliar foto ${indiceFoto + 1} del año ${indice + 1}`);
        boton.appendChild(marco);
        boton.addEventListener('click', () => abrirLightbox(indice, indiceFoto));

        if (foto.descripcion) {
          const caption = document.createElement('span');
          caption.className = 'foto__caption';
          caption.textContent = foto.descripcion.length > 40
            ? foto.descripcion.slice(0, 40) + '…'
            : foto.descripcion;
          figura.appendChild(boton);
          figura.appendChild(caption);
        } else {
          figura.appendChild(boton);
        }

        fotos.appendChild(figura);
      });

      seccion.appendChild(fotos);

      if (anio.frase) {
        const frase = document.createElement('p');
        frase.className = 'anio__frase';
        frase.textContent = anio.frase;
        seccion.appendChild(frase);
      }

      contenedor.appendChild(seccion);
    });
  }

  function irAAnio(indice) {
    anioActual = Math.max(0, Math.min(CONFIG.anios.length - 1, indice));

    document.querySelectorAll('.anio').forEach(sec => {
      sec.classList.toggle('anio--activo', Number(sec.dataset.indice) === anioActual);
    });
    document.querySelectorAll('#nav-anios button').forEach((btn, i) => {
      btn.classList.toggle('activo', i === anioActual);
    });

    document.getElementById('indicador-anio').textContent = `${anioActual + 1} / ${CONFIG.anios.length}`;
    document.getElementById('progreso-barra').style.width = `${((anioActual + 1) / CONFIG.anios.length) * 100}%`;

    document.getElementById('btn-anio-anterior').disabled = anioActual === 0;
    document.getElementById('btn-anio-siguiente').textContent =
      anioActual === CONFIG.anios.length - 1 ? 'Ver cierre ›' : 'Año siguiente ›';
  }

  function anioSiguiente() {
    if (anioActual === CONFIG.anios.length - 1) {
      mostrarCierre();
    } else {
      irAAnio(anioActual + 1);
    }
  }

  function anioAnterior() {
    irAAnio(anioActual - 1);
  }

  /* ---------------- Lightbox ---------------- */

  function abrirLightbox(indiceAnio, indiceFoto) {
    fotoLightboxActual = { anio: indiceAnio, foto: indiceFoto };
    renderizarLightbox();
    document.getElementById('lightbox').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function cerrarLightbox() {
    document.getElementById('lightbox').hidden = true;
    document.body.style.overflow = '';
  }

  function renderizarLightbox() {
    const { anio, foto } = fotoLightboxActual;
    const datos = CONFIG.anios[anio].fotos[foto];
    const img = document.getElementById('lightbox-img');
    img.src = datos.src;
    img.alt = datos.descripcion || '';
    document.getElementById('lightbox-fecha').textContent = datos.fecha || '';
    document.getElementById('lightbox-descripcion').textContent = datos.descripcion || '';
  }

  function lightboxSiguiente() {
    const fotosAnio = CONFIG.anios[fotoLightboxActual.anio].fotos;
    fotoLightboxActual.foto = (fotoLightboxActual.foto + 1) % fotosAnio.length;
    renderizarLightbox();
  }

  function lightboxAnterior() {
    const fotosAnio = CONFIG.anios[fotoLightboxActual.anio].fotos;
    fotoLightboxActual.foto = (fotoLightboxActual.foto - 1 + fotosAnio.length) % fotosAnio.length;
    renderizarLightbox();
  }

  /* ---------------- Contador de tiempo juntos ---------------- */

  function actualizarContador() {
    const inicio = new Date(CONFIG.fechaInicio);
    const ahora = new Date();
    let diffMs = ahora - inicio;
    if (isNaN(diffMs) || diffMs < 0) diffMs = 0;

    const dias = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const anios = Math.floor(dias / 365.25);
    const diasRestantes = Math.floor(dias - anios * 365.25);

    const texto = anios > 0
      ? `${anios} ${anios === 1 ? 'año' : 'años'} y ${diasRestantes} días juntos`
      : `${dias} días juntos`;

    document.getElementById('contador-tiempo').textContent = texto;
  }

  /* ---------------- Cierre ---------------- */

  function mostrarCierre() {
    document.getElementById('cierre-mensaje').textContent = CONFIG.mensajeFinal;
    actualizarContador();
    mostrarPantalla('cierre');
  }

  /* ---------------- Animación de nieve (canvas ligero) ---------------- */

  function iniciarNieve() {
    const canvas = document.getElementById('nieve');
    const ctx = canvas.getContext('2d');
    let copos = [];
    let ancho, alto;
    const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function redimensionar() {
      ancho = canvas.width = window.innerWidth;
      alto = canvas.height = window.innerHeight;
    }
    redimensionar();
    window.addEventListener('resize', redimensionar);

    const numeroCopos = window.innerWidth < 600 ? 35 : 60;
    for (let i = 0; i < numeroCopos; i++) {
      copos.push({
        x: Math.random() * ancho,
        y: Math.random() * alto,
        r: Math.random() * 2.2 + 1,
        velocidad: Math.random() * 0.6 + 0.3,
        deriva: Math.random() * 0.6 - 0.3
      });
    }

    if (reducirMovimiento) {
      // Dibuja los copos una sola vez, sin animación continua.
      ctx.fillStyle = 'rgba(246,239,225,0.8)';
      copos.forEach(c => {
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fill();
      });
      return;
    }

    function dibujar() {
      ctx.clearRect(0, 0, ancho, alto);
      ctx.fillStyle = 'rgba(246,239,225,0.8)';
      copos.forEach(copo => {
        ctx.beginPath();
        ctx.arc(copo.x, copo.y, copo.r, 0, Math.PI * 2);
        ctx.fill();

        copo.y += copo.velocidad;
        copo.x += copo.deriva;

        if (copo.y > alto) { copo.y = -5; copo.x = Math.random() * ancho; }
        if (copo.x > ancho) copo.x = 0;
        if (copo.x < 0) copo.x = ancho;
      });
      requestAnimationFrame(dibujar);
    }
    requestAnimationFrame(dibujar);
  }

  /* ---------------- Conexión de eventos ---------------- */

  function inicializar() {
    construirAlbum();
    irAAnio(0);
    iniciarNieve();

    document.getElementById('btn-abrir-album').addEventListener('click', () => mostrarPantalla('album'));
    document.getElementById('btn-volver-portada').addEventListener('click', () => mostrarPantalla('portada'));
    document.getElementById('btn-cierre-portada').addEventListener('click', () => mostrarPantalla('portada'));

    document.getElementById('btn-anio-anterior').addEventListener('click', anioAnterior);
    document.getElementById('btn-anio-siguiente').addEventListener('click', anioSiguiente);

    document.getElementById('btn-revivir').addEventListener('click', () => {
      irAAnio(0);
      mostrarPantalla('album');
    });

    document.getElementById('btn-cerrar-lightbox').addEventListener('click', cerrarLightbox);
    document.getElementById('btn-lightbox-siguiente').addEventListener('click', lightboxSiguiente);
    document.getElementById('btn-lightbox-anterior').addEventListener('click', lightboxAnterior);
    document.getElementById('lightbox').addEventListener('click', (e) => {
      if (e.target.id === 'lightbox') cerrarLightbox();
    });

    document.addEventListener('keydown', (e) => {
      const lightboxAbierto = !document.getElementById('lightbox').hidden;
      if (!lightboxAbierto) return;
      if (e.key === 'Escape') cerrarLightbox();
      if (e.key === 'ArrowRight') lightboxSiguiente();
      if (e.key === 'ArrowLeft') lightboxAnterior();
    });
  }

  document.addEventListener('DOMContentLoaded', inicializar);
})();
