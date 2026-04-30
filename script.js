document.addEventListener('DOMContentLoaded', () => {
    const stage = document.getElementById('theater-stage');
    const spotlight = document.getElementById('spotlight');
    const items = document.querySelectorAll('.clickable-item');
    const modal = document.getElementById('info-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const closeModal = document.getElementById('close-modal');

    // Base de datos de conocimiento
    const comediaData = {
        historia: { title: "Orígenes e Historia", content: `<p>Nacida en Italia a mediados del <strong>siglo XVI</strong>, la <em>Commedia dell'arte</em> representa el nacimiento del teatro profesional en Europa.</p><p>Eran compañías itinerantes que actuaban en plazas públicas y fueron los primeros en permitir que las mujeres actuaran en el escenario.</p>` },
        arlequin: { title: "Arlecchino", content: `<p>Pertenece a los <strong>Zanni</strong> (sirvientes). Astuto, ágil y siempre hambriento.</p><ul><li><strong>Vestimenta:</strong> Traje de rombos coloridos.</li><li><strong>Máscara:</strong> Negra, nariz chata, aspecto casi demoníaco.</li><li><strong>Movimiento:</strong> Acrobático y nunca se queda quieto.</li></ul>` },
        colombina: { title: "Colombina", content: `<p>La contraparte femenina de los Zanni y, a menudo, la única con sentido común.</p><ul><li><strong>Rol:</strong> Sirvienta coqueta y pragmática.</li><li><strong>Máscara:</strong> Rara vez usaba máscara para mostrar sus expresiones.</li></ul>` },
        pantalone: { title: "Pantalone", content: `<p>Representa a los <strong>Vecchi</strong> (viejos amos). Es un mercader veneciano adinerado y avaro.</p><ul><li><strong>Rasgos:</strong> Cree que puede comprar todo, pero siempre es engañado.</li><li><strong>Movimiento:</strong> Camina encorvado protegiendo su dinero.</li></ul>` },
        lazzi: { title: "Los Lazzi", content: `<p>Los <em>Lazzi</em> eran rutinas cómicas pre-ensayadas (gags físicos) que los actores insertaban si el público se aburría.</p><p>El cine mudo de Chaplin heredó directamente esta técnica.</p>` },
        canovaccio: { title: "El Canovaccio", content: `<p>Los actores no memorizaban guiones. Usaban un <strong>Canovaccio</strong>.</p><p>Era un esquema detrás del escenario que dictaba las escenas. Los diálogos se improvisaban en vivo.</p>` }
    };

    // Función unificada para mover la luz y revelar los iconos
    function updateLight(x, y) {
        spotlight.style.setProperty('--cursor-x', `${x}px`);
        spotlight.style.setProperty('--cursor-y', `${y}px`);

        items.forEach(item => {
            const rect = item.getBoundingClientRect();
            // Calcula el centro exacto del emoji
            const itemX = rect.left + rect.width / 2;
            const itemY = rect.top + rect.height / 2;
            const dist = Math.hypot(x - itemX, y - itemY);
            
            // Si la luz está cerca, ilumina el elemento
            if (dist < 150) {
                item.style.opacity = 1;
                item.classList.add('active');
            } else {
                item.style.opacity = 0.15;
                item.classList.remove('active');
            }
        });
    }

    // Evento para Mouse (Computadora)
    stage.addEventListener('mousemove', (e) => {
        updateLight(e.clientX, e.clientY);
    });

    // Eventos para Touch (Celular)
    stage.addEventListener('touchmove', (e) => {
        e.preventDefault(); // FUNDAMENTAL: Evita el scroll y pull-to-refresh
        const touch = e.touches[0];
        updateLight(touch.clientX, touch.clientY);
    }, { passive: false });

    // Cuando el dedo toca la pantalla por primera vez
    stage.addEventListener('touchstart', (e) => {
        const touch = e.touches[0];
        updateLight(touch.clientX, touch.clientY);
    }, { passive: true });

    // Abrir modal al hacer clic/tap
    items.forEach(item => {
        item.addEventListener('click', () => {
            const id = item.getAttribute('data-id');
            const data = comediaData[id];
            
            modalTitle.innerHTML = data.title;
            modalBody.innerHTML = data.content;
            modal.classList.remove('hidden');
        });
    });

    // Cerrar modal con la X
    closeModal.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    // Cerrar modal tocando fuera del recuadro
    modal.addEventListener('click', (e) => {
        if(e.target === modal) {
            modal.classList.add('hidden');
        }
    });

    // Iniciar con la luz apuntando exactamente al título
    const titleElement = document.querySelector('.intro-text h1');
    if (titleElement) {
        const rect = titleElement.getBoundingClientRect();
        // Calculamos el centro exacto del texto del título
        const titleX = rect.left + rect.width / 2;
        const titleY = rect.top + rect.height / 2;
        updateLight(titleX, titleY);
    } else {
        // Fallback al centro por si algo falla
        updateLight(window.innerWidth / 2, window.innerHeight / 2);
    }
});