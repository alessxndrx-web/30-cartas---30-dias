// Array de 30 mensajes románticos
const romanticMessages = [
    "Cada día a tu lado es un nuevo capítulo en la historia más bonita que he podido escribir. Tu sonrisa es mi razón para creer en la vida.",
    "Amarte no fue una decision, fue una consecuencia hermosa de conocerte. Desde entonces, todo en mi vida tiene sentido si estas vos.",
    "Si el amor fuera un viaje, contigo sería un eterno caminar por atardeceres perfectos y noches llenas de estrellas. No hay destino que anhele más que estar a tu lado.",
    "A veces me detengo a pensar en todos los instantes que hemos compartido, y cada uno de ellos brilla como una joya preciosa en los recuerdos de mi corazon.",
    "Tu amor es como el aire que respiro: invisible pero esencial, silencioso pero importante. Sin él, mi mundo carecería de color y de sentido.",
    "Prometo amarte en todos los idiomas, en todos los silencios, en todas las distancias. Mi corazón late con el ritmo de tu nombre, cada latido de el te pertenece.",
    "Hay momentos en los que simplemente miro hacia ti y siento que todo en el universo tiene sentido. Eres ese lugar seguro en mi mundo, la mujer que me da paz.",
    "Si tuviera que elegir un momento perfecto, sería cualquiera en el que estés presente. Porque contigo, hasta lo comun se convierte en maravilloso.",
    "Amo la forma en que tu risa llena la habitación, cómo tus gestos pequeños dicen más que mil palabras, cómo tu presencia transforma cualquier lugar en hogar.",
    "El tiempo pasa, los dias avanzan, pero lo que siento por ti solo crece y se fortalece. Sos mi constante fuente de felicidad Lorraine.",
    "A veces me pregunto cómo pude vivir antes de conocerte, como si mi vida hubiera estado en blanco y negro hasta que llegaste a llenarla de color.",
    "El tiempo contigo se detiene Lorraine, mi alma siente paz cuando esta con vos, si tuviera que empezar de nuevo te elegiria aun sabiendo todo lo que implica amarte.",
    "Tu amor es el lienzo donde pinto mis sueños, el papel donde escribo mis promesas, el fuego que calienta mis inviernos. Sos la mujer que me da todo lo que desee en mi corazon.",
    "Recuerdo la primera vez que te vi y supe que mi vida cambiaría para siempre. Lo que no sabía era que cada día a tu lado sería aún mejor que el anterior.",
    "Si el amor fuera un lugar, sería el espacio entre tus brazos. Si fuera un sonido, sería el ritmo de tu corazón. Si fuera un aroma, sería tu esencia.",
    "Cada amanecer me recuerda que tengo una razón para sonreír: tú. Cada atardecer agradezco por otro día a tu lado. Cada noche sueño con nuestro mañana.",
    "Eres la respuesta a preguntas que nunca supe formular, el sentido a búsquedas que no sabía que emprendía, el hogar que mi corazón siempre anheló.",
    "Tu amor ha pintado mi mundo con colores que no sabía que existian, has traido a mi vida una nueva perspectiva del como es sentirse amado",
    "Amarte Lorraine es aprender a todos los dias, crecer contigo y seguir eligiendote aunque no sea facil, sos irremplazable en mi vida.",
    "Si pudiera guardar momentos en frascos, llenaría miles con tus risas, tus miradas, tus abrazos. Sería el mayor tesoro que pueda tener.",
    "El amor que siento por ti no tiene mapa ni brújula, porque no necesita dirección. Simplemente es, como el sol que siempre esta brillando.",
    "No te busque para completar una mitad, sino para complementarnos el uno al otro en nuestras vidas; alguien que me suma a la vida no que completa vacios.",
    "Tu mano en la mía es el ancla que me mantiene seguro en medio de cualquier adversidad. Tu amor es la guia que siempre me ayuda a sentirme en casa cuando estoy contigo.",
    "Amo los detalles que te hacen única: esa forma especial de sonreír, ese gesto cuando estas apenada, esa manera de mirar que me hace sentir el ser más afortunado.",
    "Tu forma de quererme Lorraine cambio la mia, y eso me encanta. Vas a tener un amor sincero y honesto y sobre todo muy intenso en el que no todo sera perfecto pero estaras conmigo para resolverlo.",
    "Contigo aprendí que el amor no se mide en grandes gestos, sino en pequeños momentos: mirar una pelicula, estar en silencio o tomarnos de la mano.",
    "Encontrarnos fue una de las coincidencias mas bonitas amor, pero el decidir estar juntos es lo mas importante que me ha sucedido en la vida.",
    "No existe diccionario con palabras suficientes para describir lo que siento. No hay poema que capture tu esencia. Solo sé que eres la mujer que siempre anhele.",
    "El amor que compartimos es como un jardín secreto: solo nosotros conocemos sus senderos, sus flores, su pasion. Y cada día descubrimos una nueva belleza.",
    "Treinta cartas, treinta mensajes, y aún siento que me faltan palabras para expresar todo lo que eres para mí. Mi amor por ti es infinito como estas líneas que nunca terminan."
];

// Variables globales
let envelopes = [];
let envelopeTrack;
let animationTimeline;
let isModalOpen = false;
let currentEnvelopeIndex = -1;
let touchStartX = 0;
let isMobile = false;
let openedEnvelopes = new Set(); // Para rastrear cartas abiertas

// Inicialización cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    // Detectar si es dispositivo móvil
    isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    
    // Inicializar elementos del DOM
    initializeElements();
    
    // Crear cartas decorativas de fondo
    createBackgroundDecorations();
    
    // Crear los 30 sobres interactivos
    createEnvelopes();
    
    // Iniciar animación de los sobres
    startEnvelopeAnimation();
    
    // Configurar eventos
    setupEventListeners();
    
    // Ajustar para dispositivos móviles
    if (isMobile) {
        adjustForMobile();
    }
    
    // Actualizar contador inicial
    updateCounter();
});

// Inicializar elementos del DOM
function initializeElements() {
    envelopeTrack = document.getElementById('envelopes-track');
}

// Crear cartas decorativas de fondo
function createBackgroundDecorations() {
    const backgroundContainer = document.querySelector('.background-decorations');
    const decorationCount = isMobile ? 12 : 20;
    
    for (let i = 0; i < decorationCount; i++) {
        const decoration = document.createElement('div');
        decoration.className = 'decoration-letter';
        
        // Tamaño y posición aleatorios
        const size = Math.random() * (isMobile ? 60 : 120) + 40;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const rotation = Math.random() * 30 - 15;
        const animationDuration = Math.random() * 10 + 15;
        const animationDelay = Math.random() * 5;
        
        // Aplicar estilos
        decoration.style.width = `${size}px`;
        decoration.style.height = `${size * 0.7}px`;
        decoration.style.left = `${posX}%`;
        decoration.style.top = `${posY}%`;
        decoration.style.transform = `rotate(${rotation}deg)`;
        decoration.style.animation = `float ${animationDuration}s ease-in-out ${animationDelay}s infinite`;
        
        // Alternar animaciones para variedad
        if (i % 3 === 0) {
            decoration.style.animation = `floatSlow ${animationDuration + 5}s ease-in-out ${animationDelay}s infinite`;
        } else if (i % 4 === 0) {
            decoration.style.animation = `floatVerySlow ${animationDuration + 8}s ease-in-out ${animationDelay}s infinite`;
        }
        
        backgroundContainer.appendChild(decoration);
    }
}

// Crear los 30 sobres interactivos
function createEnvelopes() {
    // Limpiar el contenedor si ya hay sobres
    envelopeTrack.innerHTML = '';
    
    // Crear 30 sobres
    for (let i = 0; i < 30; i++) {
        const envelopeWrapper = document.createElement('div');
        envelopeWrapper.className = 'envelope-wrapper';
        envelopeWrapper.dataset.index = i;
        
        // Crear estructura del sobre
        const envelope = document.createElement('div');
        envelope.className = 'envelope';
        
        const envelopeFlap = document.createElement('div');
        envelopeFlap.className = 'envelope-flap';
        
        const envelopeBody = document.createElement('div');
        envelopeBody.className = 'envelope-body';
        
        const envelopeSeal = document.createElement('div');
        envelopeSeal.className = 'envelope-seal';
        
        const sealIcon = document.createElement('i');
        sealIcon.className = 'fas fa-heart';
        
        const envelopeNumber = document.createElement('div');
        envelopeNumber.className = 'envelope-number';
        envelopeNumber.textContent = i + 1;
        
        // Ensamblar el sobre
        envelopeSeal.appendChild(sealIcon);
        envelope.appendChild(envelopeFlap);
        envelope.appendChild(envelopeBody);
        envelope.appendChild(envelopeSeal);
        envelope.appendChild(envelopeNumber);
        envelopeWrapper.appendChild(envelope);
        envelopeTrack.appendChild(envelopeWrapper);
        
        // Añadir a la lista de sobres
        envelopes.push({
            element: envelopeWrapper,
            flap: envelopeFlap,
            body: envelopeBody,
            seal: envelopeSeal,
            index: i,
            isOpen: false
        });
    }
    
    // Duplicar sobres para crear un bucle infinito sin interrupciones
    duplicateEnvelopesForLoop();
}

// Duplicar sobres para crear efecto de bucle infinito
function duplicateEnvelopesForLoop() {
    // Clonar los sobres para tener una copia al final
    const envelopeCount = envelopes.length;
    
    for (let i = 0; i < envelopeCount; i++) {
        const originalEnvelope = envelopes[i].element;
        const clone = originalEnvelope.cloneNode(true);
        clone.dataset.index = i + envelopeCount; // Index diferente para el clon
        envelopeTrack.appendChild(clone);
    }
}

// Iniciar animación de los sobres
function startEnvelopeAnimation() {
    // Calcular el ancho total de la pista
    const envelopeWidth = isMobile ? 
        (window.innerWidth < 480 ? 70 : 85) : 
        (window.innerWidth < 992 ? 110 : 130);
    const envelopeCount = 30; // Ahora tenemos 30 sobres
    const gap = isMobile ? 20 : 40;
    const totalWidth = (envelopeWidth + gap) * envelopeCount * 2;
    
    // Establecer el ancho de la pista
    envelopeTrack.style.width = `${totalWidth}px`;
    
    // Velocidad basada en el dispositivo
    const speed = isMobile ? 70 : 40; // Más lento en móviles
    
    // Crear timeline de animación
    animationTimeline = gsap.timeline({repeat: -1});
    
    // Animación de movimiento infinito
    animationTimeline.to(envelopeTrack, {
        x: `-=${totalWidth / 2}`,
        duration: speed,
        ease: "none",
        onRepeat: () => {
            // Resetear posición para bucle perfecto
            gsap.set(envelopeTrack, { x: 0 });
        }
    });
    
    // Añadir animación sutil de flotación a los sobres individuales
    envelopes.forEach((envelope, index) => {
        const floatTimeline = gsap.timeline({repeat: -1, yoyo: true});
        
        floatTimeline.to(envelope.element, {
            y: -10,
            duration: 2 + Math.random() * 1,
            ease: "sine.inOut",
            delay: index * 0.05 // Menor delay para 30 sobres
        });
        
        // Rotación sutil en el sello
        gsap.to(envelope.seal, {
            rotation: 360,
            duration: 10,
            repeat: -1,
            ease: "none"
        });
    });
}

// Abrir una carta - FUNCIÓN CORREGIDA
function openLetter(envelopeIndex) {
    if (isModalOpen) return;
    
    isModalOpen = true;
    currentEnvelopeIndex = envelopeIndex;
    
    // Marcar como abierta
    openedEnvelopes.add(envelopeIndex);
    
    // Actualizar contador
    updateCounter();
    
    // Marcar el sobre como abierto
    markEnvelopeAsOpened(envelopeIndex);
    
    // Pausar animación general
    animationTimeline.pause();
    
    // Reproducir sonido de apertura
    playSound('open');
    
    // Oscurecer fondo
    gsap.to('body', {
        backgroundColor: 'var(--celeste-suave)',
        duration: 0.5
    });
    
    // Mostrar modal
    const modal = document.getElementById('letter-modal');
    modal.classList.add('active');
    
    // Obtener elementos del modal
    const modalEnvelope = document.getElementById('modal-envelope');
    const modalEnvelopeFlap = modalEnvelope.querySelector('.envelope-flap');
    const modalLetter = document.getElementById('modal-letter');
    
    // Configurar el mensaje en la carta
    const letterText = document.getElementById('letter-text');
    const letterNumber = document.getElementById('letter-number');
    
    letterText.textContent = romanticMessages[envelopeIndex];
    letterNumber.textContent = envelopeIndex + 1;
    
    // Asegurar que la carta esté oculta inicialmente
    gsap.set(modalLetter, {
        display: 'none',
        opacity: 0,
        y: 20
    });
    
    // Actualizar estado de botones de navegación
    updateNavButtons();
    
    // Timeline para abrir el sobre - CORREGIDA
    const openTimeline = gsap.timeline();
    
    // Primero, animar el sobre para que se abra
    openTimeline.to(modalEnvelopeFlap, {
        rotationX: -180,
        duration: 0.8,
        ease: "back.out(1.7)",
        onComplete: function() {
            // Mostrar la carta después de abrir el sobre
            modalLetter.classList.add('open');
            
            // Asegurar que la carta sea visible
            gsap.set(modalLetter, {
                display: 'block',
                opacity: 0,
                y: 30
            });
            
            // Animar la salida de la carta desde dentro del sobre
            gsap.to(modalLetter, {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "back.out(1.7)",
                onComplete: function() {
                    // Animación del contenido de la carta
                    gsap.fromTo('.letter-content-large > *', 
                        {
                            y: 20,
                            opacity: 0
                        },
                        {
                            y: 0,
                            opacity: 1,
                            duration: 0.6,
                            stagger: 0.1,
                            delay: 0.2
                        }
                    );
                }
            });
        }
    });
}

// Cerrar la carta - FUNCIÓN CORREGIDA
function closeLetter() {
    if (!isModalOpen) return;
    
    // Reproducir sonido de cierre
    playSound('close');
    
    const modal = document.getElementById('letter-modal');
    const modalEnvelope = document.getElementById('modal-envelope');
    const modalEnvelopeFlap = modalEnvelope.querySelector('.envelope-flap');
    const modalLetter = document.getElementById('modal-letter');
    
    // Ocultar contenido de la carta primero
    gsap.to('.letter-content-large > *', {
        y: -10,
        opacity: 0,
        duration: 0.3
    });
    
    // Timeline para cerrar el sobre - CORREGIDA
    const closeTimeline = gsap.timeline({
        onComplete: function() {
            // Ocultar modal
            modal.classList.remove('active');
            
            // Ocultar carta
            modalLetter.classList.remove('open');
            gsap.set(modalLetter, {
                display: 'none',
                opacity: 0
            });
            
            // Restaurar fondo
            gsap.to('body', {
                backgroundColor: 'var(--celeste-pastel)',
                duration: 0.5
            });
            
            // Reanudar animación general
            animationTimeline.play();
            
            isModalOpen = false;
        }
    });
    
    // Animación de entrada de la carta
    closeTimeline
        .to(modalLetter, {
            y: 30,
            opacity: 0,
            duration: 0.6,
            ease: "back.in(1.7)"
        })
        .to(modalEnvelopeFlap, {
            rotationX: 0,
            duration: 0.8,
            ease: "back.out(1.7)"
        }, "-=0.3");
}

// Navegar a la carta anterior
function navigateToPrev() {
    if (currentEnvelopeIndex > 0) {
        closeLetter();
        setTimeout(() => {
            openLetter(currentEnvelopeIndex - 1);
        }, 600);
    }
}

// Navegar a la carta siguiente
function navigateToNext() {
    if (currentEnvelopeIndex < romanticMessages.length - 1) {
        closeLetter();
        setTimeout(() => {
            openLetter(currentEnvelopeIndex + 1);
        }, 600);
    }
}

// Actualizar estado de botones de navegación
function updateNavButtons() {
    const prevButton = document.getElementById('prev-button');
    const nextButton = document.getElementById('next-button');
    
    prevButton.disabled = currentEnvelopeIndex <= 0;
    nextButton.disabled = currentEnvelopeIndex >= romanticMessages.length - 1;
    
    // Cambiar estilo visual cuando están deshabilitados
    if (prevButton.disabled) {
        gsap.to(prevButton, {
            opacity: 0.5,
            duration: 0.3
        });
    } else {
        gsap.to(prevButton, {
            opacity: 1,
            duration: 0.3
        });
    }
    
    if (nextButton.disabled) {
        gsap.to(nextButton, {
            opacity: 0.5,
            duration: 0.3
        });
    } else {
        gsap.to(nextButton, {
            opacity: 1,
            duration: 0.3
        });
    }
}

// Marcar sobre como abierto
function markEnvelopeAsOpened(index) {
    const envelopeWrappers = document.querySelectorAll(`.envelope-wrapper[data-index="${index}"], .envelope-wrapper[data-index="${index + 30}"]`);
    
    envelopeWrappers.forEach(envelopeWrapper => {
        if (!envelopeWrapper.classList.contains('opened')) {
            envelopeWrapper.classList.add('opened');
            
            // Animación de celebración
            gsap.to(envelopeWrapper, {
                scale: 1.1,
                duration: 0.3,
                yoyo: true,
                repeat: 1,
                ease: "power2.inOut"
            });
            
            // Cambiar color del sello
            const seal = envelopeWrapper.querySelector('.envelope-seal');
            if (seal) {
                gsap.to(seal, {
                    backgroundColor: '#b3395d',
                    duration: 0.5
                });
                
                const sealIcon = seal.querySelector('i');
                if (sealIcon) {
                    gsap.to(sealIcon, {
                        color: 'white',
                        duration: 0.5
                    });
                }
            }
        }
    });
}

// Actualizar contador de cartas abiertas
function updateCounter() {
    const counterElement = document.getElementById('opened-count');
    if (counterElement) {
        counterElement.textContent = openedEnvelopes.size;
        
        // Animación al actualizar
        gsap.fromTo(counterElement,
            { scale: 1.3, color: '#d87093' },
            { 
                scale: 1, 
                color: '#b3395d', 
                duration: 0.5,
                ease: "back.out(1.7)"
            }
        );
        
        // Mensaje especial cuando se abren todas
        if (openedEnvelopes.size === 30) {
            showCompletionMessage();
        }
    }
}

// Mostrar mensaje de completado
function showCompletionMessage() {
    // Crear mensaje de felicitación
    const completionMessage = document.createElement('div');
    completionMessage.className = 'completion-message';
    completionMessage.innerHTML = `
        <div class="completion-content">
            <i class="fas fa-crown"></i>
            <h3>¡Felicidades!</h3>
            <p>Has descubierto todas las cartas de amor. Cada mensaje es un tributo al amor infinito.</p>
        </div>
    `;
    
    // Añadir estilos inline
    completionMessage.style.position = 'fixed';
    completionMessage.style.top = '50%';
    completionMessage.style.left = '50%';
    completionMessage.style.transform = 'translate(-50%, -50%)';
    completionMessage.style.backgroundColor = 'var(--blanco-crema)';
    completionMessage.style.padding = '2rem';
    completionMessage.style.borderRadius = '1rem';
    completionMessage.style.boxShadow = '0 1rem 3rem rgba(0,0,0,0.2)';
    completionMessage.style.zIndex = '2000';
    completionMessage.style.textAlign = 'center';
    completionMessage.style.maxWidth = '90%';
    completionMessage.style.width = '400px';
    
    // Estilos para el contenido
    const completionContent = completionMessage.querySelector('.completion-content');
    completionContent.style.display = 'flex';
    completionContent.style.flexDirection = 'column';
    completionContent.style.alignItems = 'center';
    completionContent.style.gap = '1rem';
    
    // Estilos para el icono
    const crownIcon = completionMessage.querySelector('.fa-crown');
    crownIcon.style.fontSize = '3rem';
    crownIcon.style.color = '#ffd700';
    
    // Estilos para el título
    const title = completionMessage.querySelector('h3');
    title.style.fontFamily = 'var(--fuente-cursiva)';
    title.style.fontSize = '2rem';
    title.style.color = '#5a3d5c';
    
    // Estilos para el párrafo
    const paragraph = completionMessage.querySelector('p');
    paragraph.style.fontSize = '1.1rem';
    paragraph.style.color = '#7a5a7c';
    paragraph.style.lineHeight = '1.5';
    
    // Añadir al body
    document.body.appendChild(completionMessage);
    
    // Animación de entrada
    gsap.fromTo(completionMessage,
        {
            scale: 0,
            opacity: 0
        },
        {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: "back.out(1.7)"
        }
    );
    
    // Cerrar mensaje después de 5 segundos
    setTimeout(() => {
        gsap.to(completionMessage, {
            scale: 0,
            opacity: 0,
            duration: 0.5,
            onComplete: () => {
                if (completionMessage.parentNode) {
                    completionMessage.parentNode.removeChild(completionMessage);
                }
            }
        });
    }, 5000);
    
    // Cerrar al hacer clic
    completionMessage.addEventListener('click', () => {
        gsap.to(completionMessage, {
            scale: 0,
            opacity: 0,
            duration: 0.3,
            onComplete: () => {
                if (completionMessage.parentNode) {
                    completionMessage.parentNode.removeChild(completionMessage);
                }
            }
        });
    });
}

// Reproducir sonido
function playSound(type) {
    try {
        const audioId = type === 'open' ? 'open-sound' : 'close-sound';
        const audio = document.getElementById(audioId);
        if (audio) {
            audio.currentTime = 0;
            audio.volume = 0.3;
            audio.play().catch(e => {
                // Silenciar error si el usuario no ha interactuado con la página
                console.log("Reproducción de audio no permitida automáticamente:", e);
            });
        }
    } catch (error) {
        console.log("Error reproduciendo sonido:", error);
    }
}

// Configurar eventos
function setupEventListeners() {
    // Eventos para abrir cartas - CORREGIDO para manejar clones también
    document.addEventListener('click', function(e) {
        // Buscar el sobre más cercano al clic
        let envelopeWrapper = e.target.closest('.envelope-wrapper');
        if (envelopeWrapper && !isModalOpen) {
            e.preventDefault();
            const index = parseInt(envelopeWrapper.dataset.index) % romanticMessages.length;
            openLetter(index);
        }
    });
    
    // Para dispositivos táctiles
    document.addEventListener('touchstart', function(e) {
        let envelopeWrapper = e.target.closest('.envelope-wrapper');
        if (envelopeWrapper) {
            touchStartX = e.touches[0].clientX;
        }
    }, { passive: true });
    
    document.addEventListener('touchend', function(e) {
        let envelopeWrapper = e.target.closest('.envelope-wrapper');
        if (envelopeWrapper && !isModalOpen) {
            const touchEndX = e.changedTouches[0].clientX;
            const diffX = Math.abs(touchEndX - touchStartX);
            
            // Solo considerar como clic si el movimiento fue pequeño (para no interferir con scroll)
            if (diffX < 10) {
                e.preventDefault();
                const index = parseInt(envelopeWrapper.dataset.index) % romanticMessages.length;
                openLetter(index);
            }
        }
    }, { passive: true });
    
    // Para hover en dispositivos no táctiles
    if (!isMobile) {
        document.addEventListener('mouseover', function(e) {
            let envelopeWrapper = e.target.closest('.envelope-wrapper');
            if (envelopeWrapper && !envelopeWrapper.classList.contains('opened')) {
                gsap.to(envelopeWrapper, {
                    scale: 1.05,
                    y: -5,
                    duration: 0.3,
                    ease: "power2.out"
                });
                
                // Destacar el sello
                const seal = envelopeWrapper.querySelector('.envelope-seal');
                if (seal) {
                    gsap.to(seal, {
                        scale: 1.2,
                        duration: 0.3
                    });
                }
            }
        });
        
        document.addEventListener('mouseout', function(e) {
            let envelopeWrapper = e.target.closest('.envelope-wrapper');
            if (envelopeWrapper && !envelopeWrapper.classList.contains('opened')) {
                gsap.to(envelopeWrapper, {
                    scale: 1,
                    y: 0,
                    duration: 0.3,
                    ease: "power2.out"
                });
                
                // Restaurar sello
                const seal = envelopeWrapper.querySelector('.envelope-seal');
                if (seal) {
                    gsap.to(seal, {
                        scale: 1,
                        duration: 0.3
                    });
                }
            }
        });
    }
    
    // Evento para cerrar carta
    const closeButton = document.getElementById('close-button');
    const modalOverlay = document.getElementById('modal-overlay');
    const prevButton = document.getElementById('prev-button');
    const nextButton = document.getElementById('next-button');
    
    if (closeButton) {
        closeButton.addEventListener('click', closeLetter);
    }
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeLetter);
    }
    
    if (prevButton) {
        prevButton.addEventListener('click', navigateToPrev);
    }
    
    if (nextButton) {
        nextButton.addEventListener('click', navigateToNext);
    }
    
    // Cerrar con tecla Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && isModalOpen) {
            closeLetter();
        }
        
        // Navegación con teclado
        if (isModalOpen) {
            if (e.key === 'ArrowLeft' && currentEnvelopeIndex > 0) {
                navigateToPrev();
            } else if (e.key === 'ArrowRight' && currentEnvelopeIndex < romanticMessages.length - 1) {
                navigateToNext();
            }
        }
    });
    
    // Ajustar animación al cambiar tamaño de ventana
    window.addEventListener('resize', handleResize);
    
    // Prevenir scroll cuando el modal está abierto
    document.addEventListener('wheel', function(e) {
        if (isModalOpen) {
            e.preventDefault();
        }
    }, { passive: false });
    
    document.addEventListener('touchmove', function(e) {
        if (isModalOpen) {
            e.preventDefault();
        }
    }, { passive: false });
}

// Ajustar para dispositivos móviles
function adjustForMobile() {
    // Reducir velocidad de animación en móviles
    if (animationTimeline) {
        animationTimeline.timeScale(0.7);
    }
    
    // Ajustar tamaño de fuentes para mejor legibilidad
    document.documentElement.style.setProperty('--tamanio-sobre-mobile', '4.5rem');
}

// Manejar redimensionamiento de ventana
function handleResize() {
    // Reiniciar animación con nuevos cálculos
    if (animationTimeline) {
        animationTimeline.kill();
    }
    
    // Volver a detectar si es móvil
    isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    
    // Recrear animación
    startEnvelopeAnimation();
    
    // Ajustar para móviles si es necesario
    if (isMobile) {
        adjustForMobile();
    }
}

// Añadir estilos CSS para el mensaje de completado
function addCompletionStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .completion-message {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background-color: var(--blanco-crema);
            padding: 2rem;
            border-radius: 1rem;
            box-shadow: 0 1rem 3rem rgba(0,0,0,0.2);
            z-index: 2000;
            text-align: center;
            max-width: 90%;
            width: 400px;
        }
        
        .completion-content {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 1rem;
        }
        
        .completion-content .fa-crown {
            font-size: 3rem;
            color: #ffd700;
        }
        
        .completion-content h3 {
            font-family: var(--fuente-cursiva);
            font-size: 2rem;
            color: #5a3d5c;
            margin: 0;
        }
        
        .completion-content p {
            font-size: 1.1rem;
            color: #7a5a7c;
            line-height: 1.5;
            margin: 0;
        }
    `;
    document.head.appendChild(style);
}

// Inicializar estilos de completado
addCompletionStyles();