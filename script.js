document.addEventListener('DOMContentLoaded', () => {
    const stage = document.getElementById('theater-stage');
    const spotlight = document.getElementById('spotlight');
    const items = document.querySelectorAll('.clickable-item');
    const modal = document.getElementById('info-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const closeModal = document.getElementById('close-modal');

    // Base de datos de conocimiento de la Comedia del Arte
    const comediaData = {
        historia: {
            title: "Orígenes e Historia",
            content: `
                <p>Nacida en Italia a mediados del <strong>siglo XVI</strong>, la <em>Commedia dell'arte</em> representa el nacimiento del teatro profesional en Europa.</p>
                <p>A diferencia del teatro erudito, era llevado a cabo por compañías itinerantes que actuaban en plazas públicas. Cobraban pasando el sombrero y fueron los primeros en permitir que las mujeres actuaran en el escenario.</p>`
        },
        arlequin: {
            title: "Arlecchino (Los Zanni)",
            content: `
                <p>Pertenece a la clase de los <strong>Zanni</strong> (los sirvientes). Arlequín es astuto, ágil y siempre está motivado por el hambre o el dinero.</p>
                <ul>
                    <li><strong>Vestimenta:</strong> Traje de rombos coloridos (parches cosidos por ser pobre).</li>
                    <li><strong>Máscara:</strong> Negra, con nariz chata y aspecto casi demoníaco pero cómico.</li>
                    <li><strong>Movimiento:</strong> Acrobático, camina en zigzag y nunca se queda quieto.</li>
                </ul>`
        },
        colombina: {
            title: "Colombina (La Sirvienta)",
            content: `
                <p>La contraparte femenina de los Zanni y, a menudo, la única persona con sentido común en toda la obra.</p>
                <ul>
                    <li><strong>Rol:</strong> Es la sirvienta de las Innamorati (las enamoradas). Ayuda a resolver enredos.</li>
                    <li><strong>Máscara:</strong> A diferencia de los hombres, Colombina rara vez usaba máscara para poder mostrar sus expresiones faciales y belleza.</li>
                    <li><strong>Personalidad:</strong> Inteligente, coqueta y pragmática. A menudo manipula a Pantalone y a Arlequín.</li>
                </ul>`
        },
        pantalone: {
            title: "Pantalone (Los Vecchi)",
            content: `
                <p>Representa a los <strong>Vecchi</strong> (los viejos amos). Es la parodia de un mercader veneciano adinerado, extremadamente avaro y mezquino.</p>
                <ul>
                    <li><strong>Rasgos:</strong> Cree que puede comprar cualquier cosa, incluido el amor, pero siempre termina engañado por los sirvientes.</li>
                    <li><strong>Movimiento:</strong> Camina encorvado, protegiendo siempre su bolsa de monedas.</li>
                </ul>`
        },
        lazzi: {
            title: "Los Lazzi (Humor Físico)",
            content: `
                <p>Los <em>Lazzi</em> (singular: Lazzo) eran rutinas cómicas pre-ensayadas, gags físicos o chistes que los actores insertaban en la obra para recuperar la atención del público si la trama se ponía aburrida.</p>
                <p>Podían incluir acrobacias, peleas fingidas, atrapar moscas invisibles o confusiones de palabras. El cine mudo de Chaplin y Buster Keaton heredó directamente esta técnica.</p>`
        },
        canovaccio: {
            title: "El Canovaccio (La Improvisación)",
            content: `
                <p>Los actores no memorizaban guiones exactos. En su lugar, usaban un <strong>Canovaccio</strong>.</p>
                <p>Era un lienzo o esquema clavado detrás del escenario que dictaba las entradas, salidas y el resumen de lo que debía pasar en cada escena. Los diálogos precisos se improvisaban en vivo usando el ingenio del actor, lo que hacía que cada función fuera única.</p>`
        }
    };

    // Mover el reflector
    stage.addEventListener('mousemove', (e) => {
        spotlight.style.setProperty('--cursor-x', `${e.clientX}px`);
        spotlight.style.setProperty('--cursor-y', `${e.clientY}px`);

        items.forEach(item => {
            const rect = item.getBoundingClientRect();
            const dist = Math.hypot(e.clientX - (rect.left + rect.width/2), e.clientY - (rect.top + rect.height/2));
            item.style.opacity = dist < 200 ? 1 - (dist / 200) : 0.1;
        });
    });

    // Abrir modal al hacer clic
    items.forEach(item => {
        item.addEventListener('click', () => {
            const id = item.getAttribute('data-id');
            const data = comediaData[id];
            
            modalTitle.innerHTML = data.title;
            modalBody.innerHTML = data.content;
            modal.classList.remove('hidden');
        });
    });

    // Cerrar modal
    closeModal.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    // Cerrar modal haciendo clic afuera del recuadro
    modal.addEventListener('click', (e) => {
        if(e.target === modal) {
            modal.classList.add('hidden');
        }
    });
});