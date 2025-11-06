document.addEventListener('DOMContentLoaded', () => {

    const parks = [
        {
            id: 1,
            name: 'Magic Kingdom',
            location: 'Orlando, FL, USA',
            description: 'El parque temático más famoso del mundo, hogar del Castillo de Cenicienta y atracciones clásicas de Disney.',
            long_description: 'Magic Kingdom es un parque temático ubicado en Walt Disney World Resort. Es el primer parque construido en el resort y se inauguró el 1 de octubre de 1971. El parque está representado por el Castillo de Cenicienta.',
            attractions: ['Space Mountain', 'Pirates of the Caribbean', 'Haunted Mansion'],
            price: 1850,
            imageUrl: 'https://images.unsplash.com/photo-1593941233927-26675a4a0a47?q=80&w=1932&auto=format&fit=crop'
        },
        {
            id: 2,
            name: 'Disneyland Park',
            location: 'Anaheim, CA, USA',
            description: 'El parque original de Walt Disney, donde la magia comenzó. Lleno de encanto y nostalgia.',
            long_description: 'Disneyland Park es el único parque temático diseñado y construido hasta su finalización bajo la supervisión directa de Walt Disney. Se inauguró el 17 de julio de 1955.',
            attractions: ['Indiana Jones Adventure', 'Star Wars: Rise of the Resistance', 'Matterhorn Bobsleds'],
            price: 1790,
            imageUrl: 'https://images.unsplash.com/photo-1545580492-8859ba8323f0?q=80&w=1974&auto=format&fit=crop'
        },
        {
            id: 3,
            name: 'Universal\'s Islands of Adventure',
            location: 'Orlando, FL, USA',
            description: 'Viaja a través de islas temáticas, incluyendo el Mundo Mágico de Harry Potter y el área de superhéroes de Marvel.',
            long_description: 'Este parque temático se inauguró en 1999 y está compuesto por varias \'islas\' temáticas, cada una con su propio conjunto de atracciones y entretenimientos.',
            attractions: ['The Incredible Hulk Coaster', 'Harry Potter and the Forbidden Journey', 'Jurassic World VelociCoaster'],
            price: 1920,
            imageUrl: 'https://images.unsplash.com/photo-1613290033312-420b443176e3?q=80&w=1974&auto=format&fit=crop'
        },
        {
            id: 4,
            name: 'Tokyo Disneyland',
            location: 'Tokio, Japón',
            description: 'El primer parque de Disney construido fuera de los Estados Unidos, con un toque japonés único y atracciones exclusivas.',
            long_description: 'Abrió sus puertas en 1983 y es conocido por su alto nivel de mantenimiento y hospitalidad. Cuenta con atracciones únicas como \'Pooh\'s Hunny Hunt\'.',
            attractions: ['Pooh\'s Hunny Hunt', 'Enchanted Tale of Beauty and the Beast', 'Monsters, Inc. Ride & Go Seek'],
            price: 2100,
            imageUrl: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?q=80&w=2070&auto=format&fit=crop'
        },
        {
            id: 5,
            name: 'Europa-Park',
            location: 'Rust, Alemania',
            description: 'El parque temático más grande de Alemania, con áreas basadas en diferentes países europeos y montañas rusas de clase mundial.',
            long_description: 'Europa-Park es el segundo parque de atracciones más visitado de Europa. Es conocido por su gran cantidad de montañas rusas y su detallada tematización.',
            attractions: ['Silver Star', 'blue fire Megacoaster', 'Wodan Timburcoaster'],
            price: 1600,
            imageUrl: 'https://images.unsplash.com/photo-1599229526921-2b022a437263?q=80&w=2070&auto=format&fit=crop'
        },
        {
            id: 6,
            name: 'Six Flags Magic Mountain',
            location: 'Valencia, CA, USA',
            description: 'Conocido como la \'Capital Mundial de la Emoción\', este parque tiene el récord mundial de más montañas rusas.',
            long_description: 'Este parque es un paraíso para los amantes de la adrenalina, con una colección de montañas rusas que desafían la gravedad y que no se encuentran en ningún otro lugar.',
            attractions: ['X2', 'Tatsu', 'Goliath', 'Twisted Colossus'],
            price: 1550,
            imageUrl: 'https://images.unsplash.com/photo-1540554725538-0b2435237139?q=80&w=1974&auto=format&fit=crop'
        }
    ];

    const destinationsGrid = document.getElementById('destinations-grid');
    const searchBar = document.getElementById('search-bar');
    const parkModal = new bootstrap.Modal(document.getElementById('parkModal'));
    const modalTitle = document.getElementById('parkModalLabel');
    const modalBody = document.querySelector('#parkModal .modal-body');

    const renderParks = (parksToRender) => {
        destinationsGrid.innerHTML = '';
        parksToRender.forEach(park => {
            const parkCard = document.createElement('div');
            parkCard.className = 'col';
            parkCard.innerHTML = `
                <div class="card h-100 shadow-sm" style="cursor: pointer;" data-park-id="${park.id}">
                    <img src="${park.imageUrl}" class="card-img-top" alt="${park.name}">
                    <div class="card-body">
                        <h5 class="card-title">${park.name}</h5>
                        <p class="card-text">${park.description}</p>
                    </div>
                    <div class="card-footer d-flex justify-content-between align-items-center">
                        <small class="text-muted">${park.location}</small>
                        <span class="park-price">$${park.price}</span>
                    </div>
                </div>
            `;
            destinationsGrid.appendChild(parkCard);

            parkCard.querySelector('.card').addEventListener('click', (event) => {
                const parkId = parseInt(event.currentTarget.dataset.parkId);
                const selectedPark = parks.find(p => p.id === parkId);

                if (selectedPark) {
                    modalTitle.textContent = selectedPark.name;
                    modalBody.innerHTML = `
                        <img src="${selectedPark.imageUrl}" class="img-fluid mb-3" alt="${selectedPark.name}">
                        <p>${selectedPark.long_description}</p>
                        <h5>Atracciones Principales:</h5>
                        <ul>
                            ${selectedPark.attractions.map(attr => `<li>${attr}</li>`).join('')}
                        </ul>
                        <hr>
                        <h4>Precio del Paquete: <span class="text-success">$${selectedPark.price} USD</span></h4>
                    `;
                    parkModal.show();
                }
            });
        });
    };

    searchBar.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredParks = parks.filter(park => 
            park.name.toLowerCase().includes(searchTerm) || 
            park.description.toLowerCase().includes(searchTerm)
        );
        renderParks(filteredParks);
    });

    if (destinationsGrid) {
        renderParks(parks);
    }
});
