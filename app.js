/**
 * CONFIGURACIÓN GLOBAL DEL EMPRENDIMIENTO
 * Modifica estos valores fácilmente para personalizar tu landing page.
 */
const CONFIG = {
  // Nombre de tu negocio
  nombreNegocio: "El Rincón Casero",
  
  // Tu número de WhatsApp (debe incluir código de país, sin el signo + ni espacios)
  // Ejemplo para Argentina: 5491123456789
  whatsappTelefono: "5491123456789", 
  
  // Mensaje por defecto cuando alguien hace click en un enlace de contacto general
  mensajeGeneral: "¡Hola! Quiero hacer un pedido.",
  
  // Mensaje base para cuando piden un producto específico (se le sumará el nombre del producto)
  mensajeProductoBase: "¡Hola! Me gustaría hacer un pedido de: ",
  
  // Texto descriptivo para la zona de envío en el footer
  deliveryPlaceholder: "Consultá tu zona de entrega"
};

/* ==========================================================================
   INICIALIZACIÓN Y VINCULACIÓN DE CONFIGURACIÓN
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Cargar nombre del negocio en los placeholders correspondientes
  const elementosNombre = document.querySelectorAll(".js-negocio-nombre");
  elementosNombre.forEach(el => {
    el.textContent = CONFIG.nombreNegocio;
  });

  // Modificar título del documento si tiene el default
  if (document.title.includes("El Rincón Casero")) {
    document.title = document.title.replace("El Rincón Casero", CONFIG.nombreNegocio);
  }

  // 2. Cargar placeholder de delivery
  const elementoDelivery = document.querySelector(".js-delivery-placeholder");
  if (elementoDelivery) {
    elementoDelivery.textContent = CONFIG.deliveryPlaceholder;
  }

  // 3. Vincular enlaces generales de WhatsApp
  const enlacesWhatsapp = document.querySelectorAll(".js-whatsapp-link");
  const urlBase = `https://wa.me/${CONFIG.whatsappTelefono}`;
  const mensajeGeneralCodificado = encodeURIComponent(CONFIG.mensajeGeneral);
  
  enlacesWhatsapp.forEach(enlace => {
    enlace.href = `${urlBase}?text=${mensajeGeneralCodificado}`;
  });

  // 4. Vincular botones de productos del menú
  const enlacesProductos = document.querySelectorAll(".js-whatsapp-link-product");
  enlacesProductos.forEach(enlace => {
    const productoNombre = enlace.getAttribute("data-product");
    const mensajeProducto = `${CONFIG.mensajeProductoBase}${productoNombre}`;
    const mensajeProductoCodificado = encodeURIComponent(mensajeProducto);
    enlace.href = `${urlBase}?text=${mensajeProductoCodificado}`;
    enlace.setAttribute("target", "_blank");
  });

  /* ==========================================================================
     MENÚ MÓVIL INTERACTIVO
     ========================================================================== */
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");
  const navLinks = document.querySelectorAll(".main-nav a");

  if (menuToggle && mainNav) {
    // Abrir/cerrar menú al hacer click en el botón hamburguesa
    menuToggle.addEventListener("click", () => {
      mainNav.classList.toggle("active");
      
      // Cambiar ícono de menú (hamburguesa / cerrar)
      if (mainNav.classList.contains("active")) {
        menuToggle.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-6 h-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        `;
      } else {
        menuToggle.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-6 h-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        `;
      }
    });

    // Cerrar menú móvil al hacer click en un enlace de navegación
    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("active");
        menuToggle.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-6 h-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        `;
      });
    });
  }

  /* ==========================================================================
     HEADER SCROLL EFFECT
     ========================================================================== */
  const header = document.querySelector(".main-header");
  
  const checkScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", checkScroll);
  checkScroll(); // Ejecutar al cargar por si recarga en mitad de la página

  /* ==========================================================================
     ANIMACIONES DE SCROLL (INTEGRACIÓN ANIME.JS + INTERSECTION OBSERVER)
     ========================================================================== */
  const revelables = document.querySelectorAll(".scroll-reveal");

  if ("IntersectionObserver" in window) {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.10 // Se activa cuando el 10% del elemento es visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
      // Agrupar los elementos que ingresaron juntos en el viewport
      const targetsToAnimate = [];
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          targetsToAnimate.push(entry.target);
          observer.unobserve(entry.target);
        }
      });

      if (targetsToAnimate.length > 0) {
        anime({
          targets: targetsToAnimate,
          translateY: [40, 0],
          opacity: [0, 1],
          duration: 1000,
          delay: anime.stagger(150),
          easing: 'easeOutCubic'
        });
      }
    }, observerOptions);

    revelables.forEach(elemento => {
      observer.observe(elemento);
    });
  } else {
    // Fallback de accesibilidad en caso de no soporte o JS deshabilitado
    anime({
      targets: '.scroll-reveal',
      opacity: 1,
      translateY: 0,
      duration: 0
    });
  }

  /* ==========================================================================
     ANIMACIONES EN BUCLE INFINITO (FLOTACIÓN ORGÁNICA ASÍNCRONA)
     ========================================================================== */
  // El video de fondo permanece estático cubriendo la sección completa.
  // Su propio movimiento de reproducción en bucle provee el dinamismo cinematográfico.

  // 3. Luces de fondo (Glows)
  anime({
    targets: '.hero-glow-1',
    translateX: [-15, 15],
    translateY: [-10, 10],
    scale: [0.97, 1.03],
    duration: 8000,
    direction: 'alternate',
    loop: true,
    easing: 'easeInOutSine'
  });

  anime({
    targets: '.hero-glow-2',
    translateX: [15, -15],
    translateY: [10, -10],
    scale: [1.03, 0.97],
    duration: 9000,
    direction: 'alternate',
    loop: true,
    easing: 'easeInOutSine'
  });

  // 4. Elementos decorativos SVG flotantes
  anime({
    targets: '.hero-shape-decor.shape-1',
    translateY: [-10, 10],
    rotate: [-15, -5],
    duration: 5500,
    direction: 'alternate',
    loop: true,
    easing: 'easeInOutSine'
  });

  anime({
    targets: '.hero-shape-decor.shape-2',
    translateY: [8, -8],
    rotate: [35, 45],
    duration: 6500,
    direction: 'alternate',
    loop: true,
    easing: 'easeInOutSine'
  });

  anime({
    targets: '.hero-shape-decor.shape-3',
    translateY: [-8, 8],
    rotate: [20, 10],
    duration: 6000,
    direction: 'alternate',
    loop: true,
    easing: 'easeInOutSine'
  });
});
