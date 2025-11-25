
        // Datos de la línea del tiempo
        const timelineData = [
            {
                date: "1969",
                title: "ARPANET",
                summary: "Nacimiento de la red de investigación que se convirtió en Internet.",
                details: "ARPANET (Advanced Research Projects Agency Network) fue la primera red de conmutación de paquetes y el precursor de lo que hoy conocemos como Internet. Fue desarrollada por el Departamento de Defensa de los Estados Unidos para permitir la comunicación entre instituciones académicas y de investigación.",
                image: "https://via.placeholder.com/600x300/0b0f1a/7b61ff?text=ARPANET",
                links: [
                    { text: "Más información", url: "https://es.wikipedia.org/wiki/ARPANET" }
                ]
            },
            {
                date: "1974–1983",
                title: "TCP/IP",
                summary: "Estándar que permitió interconectar redes.",
                details: "El protocolo TCP/IP (Transmission Control Protocol/Internet Protocol) se convirtió en el estándar para la comunicación entre redes, permitiendo que diferentes tipos de redes se conectaran entre sí. Este desarrollo fue fundamental para la creación de Internet como una 'red de redes'.",
                image: "https://via.placeholder.com/600x300/0b0f1a/00f0f2?text=TCP%2FIP",
                links: [
                    { text: "Más información", url: "https://es.wikipedia.org/wiki/TCP/IP" }
                ]
            },
            {
                date: "1991",
                title: "World Wide Web",
                summary: "Tim Berners-Lee publica la WWW; aparece el primer navegador.",
                details: "Tim Berners-Lee, un investigador del CERN, desarrolló la World Wide Web (WWW) como un sistema de distribución de documentos de hipertexto interconectados y accesibles a través de Internet. Con el primer navegador web, llamado WorldWideWeb, se democratizó el acceso a la información en línea.",
                image: "https://via.placeholder.com/600x300/0b0f1a/7fffca?text=World+Wide+Web",
                links: [
                    { text: "Más información", url: "https://es.wikipedia.org/wiki/World_Wide_Web" }
                ]
            },
            {
                date: "1995–2000",
                title: "Comercialización y broadband",
                summary: "Internet llega al hogar y crece el acceso.",
                details: "Durante esta época, Internet comenzó a comercializarse masivamente. Los proveedores de servicios de Internet (ISP) ofrecían acceso a través de líneas telefónicas, y posteriormente con conexiones de banda ancha más rápidas. Esto permitió que millones de hogares tuvieran acceso a la red.",
                image: "https://via.placeholder.com/600x300/0b0f1a/7b61ff?text=Comercializaci%C3%B3n",
                links: [
                    { text: "Más información", url: "https://es.wikipedia.org/wiki/Historia_de_Internet" }
                ]
            },
            {
                date: "2004",
                title: "Redes Sociales",
                summary: "Plataformas que transforman la comunicación.",
                details: "La aparición y popularización de plataformas como Facebook, MySpace y posteriormente Twitter, transformaron radicalmente la forma en que las personas se comunican y comparten información en línea. Las redes sociales se convirtieron en un elemento central de la experiencia digital.",
                image: "https://via.placeholder.com/600x300/0b0f1a/00f0f2?text=Redes+Sociales",
                links: [
                    { text: "Más información", url: "https://es.wikipedia.org/wiki/Red_social" }
                ]
            },
            {
                date: "2007",
                title: "Internet móvil / iPhone",
                summary: "Salto hacia el acceso por smartphone.",
                details: "Con el lanzamiento del iPhone, Apple revolucionó el concepto de teléfono inteligente y popularizó el acceso a Internet desde dispositivos móviles. Esto marcó el comienzo de una nueva era donde la conectividad ya no estaba limitada a computadoras de escritorio.",
                image: "https://via.placeholder.com/600x300/0b0f1a/7fffca?text=iPhone",
                links: [
                    { text: "Más información", url: "https://es.wikipedia.org/wiki/IPhone" }
                ]
            },
            {
                date: "2006",
                title: "Cloud computing (AWS)",
                summary: "Transformación en cómo se entrega infraestructura.",
                details: "Amazon Web Services (AWS) popularizó el modelo de computación en la nube, permitiendo a las empresas acceder a recursos informáticos bajo demanda sin necesidad de mantener infraestructura física propia. Esto cambió fundamentalmente la forma en que se desarrollan y despliegan las aplicaciones.",
                image: "https://via.placeholder.com/600x300/0b0f1a/7b61ff?text=Cloud+Computing",
                links: [
                    { text: "Más información", url: "https://es.wikipedia.org/wiki/Computaci%C3%B3n_en_la_nube" }
                ]
            },
            {
                date: "2010s",
                title: "IoT & streaming",
                summary: "Muchos dispositivos conectados, contenido bajo demanda.",
                details: "La década de 2010 vio la explosión del Internet de las Cosas (IoT), con miles de millones de dispositivos conectados, desde electrodomésticos hasta wearables. Simultáneamente, servicios de streaming como Netflix y Spotify transformaron la forma en que consumimos medios.",
                image: "https://via.placeholder.com/600x300/0b0f1a/00f0f2?text=IoT+%26+Streaming",
                links: [
                    { text: "Más información", url: "https://es.wikipedia.org/wiki/Internet_de_las_cosas" }
                ]
            },
            {
                date: "2019–2020s",
                title: "5G y AI en la red",
                summary: "Baja latencia y servicios inteligentes.",
                details: "La implementación de redes 5G promete velocidades ultrarrápidas y latencia extremadamente baja, permitiendo nuevas aplicaciones como vehículos autónomos y realidad aumentada. Al mismo tiempo, la inteligencia artificial se integra cada vez más en los servicios de Internet.",
                image: "https://via.placeholder.com/600x300/0b0f1a/7fffca?text=5G+%26+AI",
                links: [
                    { text: "Más información", url: "https://es.wikipedia.org/wiki/5G" }
                ]
            },
            {
                date: "Futuro cercano",
                title: "Web3 / edge / privacidad",
                summary: "Tendencias emergentes.",
                details: "Las tendencias futuras apuntan hacia una Web3 descentralizada basada en blockchain, computación en el edge para reducir la latencia, y un mayor enfoque en la privacidad y seguridad de los datos de los usuarios.",
                image: "https://via.placeholder.com/600x300/0b0f1a/7b61ff?text=Futuro+de+Internet",
                links: [
                    { text: "Más información", url: "https://es.wikipedia.org/wiki/Web3" }
                ]
            }
        ];

        // Inicialización de la línea del tiempo
        (function initTimeline() {
            const timelineContainer = document.querySelector('.timeline');
            
            // Generar elementos de la línea del tiempo
            timelineData.forEach((item, index) => {
                const timelineItem = document.createElement('div');
                timelineItem.className = `timeline-item ${index % 2 === 0 ? 'left' : 'right'}`;
                timelineItem.setAttribute('role', 'button');
                timelineItem.setAttribute('tabindex', '0');
                timelineItem.setAttribute('aria-expanded', 'false');
                
                const card = document.createElement('div');
                card.className = 'timeline-card';
                
                // Header de la tarjeta
                const cardHeader = document.createElement('div');
                cardHeader.className = 'card-header';
                
                const date = document.createElement('div');
                date.className = 'card-date';
                date.textContent = item.date;
                
                const title = document.createElement('h2');
                title.className = 'card-title';
                title.textContent = item.title;
                
                cardHeader.appendChild(date);
                
                // Resumen
                const summary = document.createElement('p');
                summary.className = 'card-summary';
                summary.textContent = item.summary;
                
                // Detalles (inicialmente ocultos)
                const details = document.createElement('div');
                details.className = 'card-details';
                
                const detailsContent = document.createElement('div');
                detailsContent.className = 'card-details-content';
                
                const detailsText = document.createElement('p');
                detailsText.textContent = item.details;
                
                detailsContent.appendChild(detailsText);
                
                // Imagen (si existe)
                if (item.image) {
                    const image = document.createElement('img');
                    image.className = 'card-image';
                    image.src = item.image;
                    image.alt = `Imagen representativa de ${item.title}`;
                    image.loading = 'lazy';
                    detailsContent.appendChild(image);
                }
                
                // Enlaces (si existen)
                if (item.links && item.links.length > 0) {
                    const linksContainer = document.createElement('div');
                    linksContainer.className = 'card-links';
                    
                    item.links.forEach(link => {
                        const linkElement = document.createElement('a');
                        linkElement.className = 'card-link';
                        linkElement.href = link.url;
                        linkElement.textContent = link.text;
                        linkElement.target = '_blank';
                        linkElement.rel = 'noopener noreferrer';
                        linksContainer.appendChild(linkElement);
                    });
                    
                    detailsContent.appendChild(linksContainer);
                }
                
                details.appendChild(detailsContent);
                
                // Ensamblar la tarjeta
                card.appendChild(cardHeader);
                card.appendChild(title);
                card.appendChild(summary);
                card.appendChild(details);
                
                timelineItem.appendChild(card);
                timelineContainer.appendChild(timelineItem);
                
                // Añadir evento de clic
                timelineItem.addEventListener('click', toggleCard);
                timelineItem.addEventListener('keydown', handleKeydown);
                
                // Animar entrada después de un breve retraso
                setTimeout(() => {
                    timelineItem.classList.add('animate');
                }, 100 * index);
            });
            
            // Función para alternar la expansión de la tarjeta
            function toggleCard(event) {
                const card = event.currentTarget;
                const isExpanded = card.getAttribute('aria-expanded') === 'true';
                
                // Cerrar todas las tarjetas abiertas
                document.querySelectorAll('.timeline-item').forEach(item => {
                    if (item !== card) {
                        item.setAttribute('aria-expanded', 'false');
                        item.querySelector('.timeline-card').classList.remove('active');
                        item.querySelector('.card-details').classList.remove('expanded');
                    }
                });
                
                // Alternar estado de la tarjeta actual
                if (!isExpanded) {
                    card.setAttribute('aria-expanded', 'true');
                    card.querySelector('.timeline-card').classList.add('active');
                    card.querySelector('.card-details').classList.add('expanded');
                } else {
                    card.setAttribute('aria-expanded', 'false');
                    card.querySelector('.timeline-card').classList.remove('active');
                    card.querySelector('.card-details').classList.remove('expanded');
                }
            }
            
            // Manejar eventos de teclado
            function handleKeydown(event) {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    toggleCard(event);
                } else if (event.key === 'Escape') {
                    // Cerrar todas las tarjetas al presionar Escape
                    document.querySelectorAll('.timeline-item').forEach(item => {
                        item.setAttribute('aria-expanded', 'false');
                        item.querySelector('.timeline-card').classList.remove('active');
                        item.querySelector('.card-details').classList.remove('expanded');
                    });
                }
            }
        })();
   
