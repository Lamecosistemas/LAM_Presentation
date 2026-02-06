// Slide contents
const slideContents = {
    'home': {
        html: `
            <div class="slide-layout full-width">
                <div class="hero-slide hero-slide--home hero-slide--no-bg" aria-label="Imagen de inicio">
                    <div class="hero-overlay hero-overlay--home">
                        <h1 class="hero-heading">Estructuramos tu proyecto desde la raíz.</h1>
                        <div class="hero-copy">
                            <p>Acompañamos desarrolladores e inversionistas en la toma de decisiones desde etapas tempranas de los proyectos para evitar errores. Nos enfocamos en la consultoría integral <strong>para quienes no desean tener estos servicios in-house.</strong></p>
                        </div>
                        <div class="hero-image-container">
                            <img src="images/FLANDES_11.jpg" alt="Proyecto FLANDES" class="hero-featured-image">
                        </div>
                        <div class="hero-subtitle">Gran parte de los proyectos inmobiliarios falla por errores prevenibles en etapas iniciales</div>
                    </div>
                </div>
            </div>
        `
    },
    'bep-checker': {
        html: `
            <div class="slide-layout full-width">
                <section class="focus-page">
                    <header class="focus-header">
                        <div class="focus-kicker">LOS DOLORES QUE CONOCEMOS</div>
                        <h2 class="focus-title">Los errores que cuestan millones</h2>
                        <p class="focus-lede">
                            Hemos acompañado a desarrolladores que han enfrentado estos problemas. La buena noticia:
                            <strong>todos son prevenibles</strong>
                            con la estructuración integral correcta desde el día 1.
                        </p>
                    </header>

                    <div class="focus-grid" role="list">
                        <article class="focus-card focus-card--image" role="listitem">
                            <h3 class="focus-card-title">Normativa urbana mal interpretada</h3>
                            <div class="focus-card-image">
                                <img src="images/ERROR_1.png" alt="Error normativa urbana">
                            </div>
                        </article>

                        <article class="focus-card focus-card--image" role="listitem">
                            <h3 class="focus-card-title">Riesgos ignorados hasta que es tarde</h3>
                            <div class="focus-card-image">
                                <img src="images/ERROR_2.png" alt="Riesgos ignorados">
                            </div>
                        </article>

                        <article class="focus-card focus-card--image" role="listitem">
                            <h3 class="focus-card-title">Falta de visión integral del proyecto</h3>
                            <div class="focus-card-image">
                                <img src="images/ERROR_3.png" alt="Falta de visión integral">
                            </div>
                        </article>
                    </div>
                </section>
            </div>
        `
    },
    'arch-finishes': {
        html: `
            <div class="slide-layout full-width">
                <div class="hero-slide hero-slide--prelim" style="--hero-image: url('images/GINEBRA.jpg');" aria-label="Estructuración preliminar">
                    <div class="prelim-flow">
                        <div class="hero-overlay hero-overlay--right hero-overlay--flow">
                            <h1 class="hero-heading">Estructuración<br>preliminar</h1>
                            <div class="hero-rule" aria-hidden="true"></div>

                            <div class="hero-copy">
                            <p>
                                Ofrecemos un servicio de estructuración de proyectos preliminar que se enfoca en la
                                <strong>eficiencia y el análisis rápido de posibilidades</strong>
                                para convertir las ideas en desarrollos viables.
                            </p>
                            <p>
                                Nos especializamos en <strong>acompañar a nuestros clientes</strong> desde la fase inicial de
                                conceptualización y análisis normativo acompañado de una formulación técnica y financiera del proyecto
                                para llegar a un estudio preliminar que permita evaluar la
                                <strong>viabilidad de la inversión de manera anticipada.</strong>
                            </p>
                            <p>
                                Con nuestra experiencia, valoramos rápidamente la posibilidad de
                                <strong>convertir terrenos en oportunidades</strong>
                                y visiones de proyectos concretos.
                            </p>
                            </div>
                        </div>

                        <section class="prelim-cards" aria-label="Componentes de estructuración preliminar">
                            <div class="prelim-cards-grid prelim-cards-grid--image">
                                <article class="prelim-card prelim-card--image">
                                    <div class="prelim-card-icon" aria-hidden="true"><i class="fa-solid fa-scale-balanced"></i></div>
                                    <h3 class="prelim-card-title">Análisis normativo y cabida</h3>
                                    <div class="prelim-card-image">
                                        <img src="images/E.P._1.png" alt="Análisis normativo y cabida">
                                    </div>
                                </article>

                                <article class="prelim-card prelim-card--image">
                                    <div class="prelim-card-icon" aria-hidden="true"><i class="fa-solid fa-chart-column"></i></div>
                                    <h3 class="prelim-card-title">Estudio de mercado preliminar</h3>
                                    <div class="prelim-card-image">
                                        <img src="images/E.P._2.jpg" alt="Estudio de mercado preliminar">
                                    </div>
                                </article>

                                <article class="prelim-card prelim-card--image">
                                    <div class="prelim-card-icon" aria-hidden="true"><i class="fa-solid fa-coins"></i></div>
                                    <h3 class="prelim-card-title">Viabilidad financiera preliminar</h3>
                                    <div class="prelim-card-image">
                                        <img src="images/E.P._3.jpg" alt="Viabilidad financiera preliminar">
                                    </div>
                                </article>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        `
    },
    'voids': {
        html: `
            <div class="slide-layout full-width">
                <div class="hero-slide hero-slide--prelim" style="--hero-image: url('images/YAMBU.jpg');" aria-label="Estructuración avanzada">
                    <div class="prelim-flow">
                        <div class="hero-overlay hero-overlay--right hero-overlay--flow">
                            <h1 class="hero-heading">Estructuración<br>avanzada</h1>
                            <div class="hero-rule" aria-hidden="true"></div>

                            <div class="hero-copy">
                            <p>
                                Buscamos impulsar el <strong>desarrollo integral</strong> de
                                <strong>proyectos inmobiliarios</strong> a través de nuestra gama de
                                <strong>servicios 360°</strong>.
                            </p>
                            <p>
                                Somos expertos en <strong>consultoría inmobiliaria</strong> donde
                                nuestro enfoque combina diseño, planeación estratégica
                                y viabilidad, con un equipo multidisciplinario que asegura
                                que cada componente esté alineado con los <strong>objetivos</strong>
                                <strong>del cliente y las realidades del mercado</strong>.
                            </p>
                            <p>
                                Acompañamos desde el estudio normativo urbanístico y
                                legal, la investigación de mercado, desarrollo de
                                producto, estrategia y modelo de negocio, hasta el
                                análisis de riesgos y la consecución de licencias para
                                una <strong>salida a Ventas exitosa</strong>.
                            </p>
                            </div>
                        </div>

                        <section class="prelim-cards" aria-label="Componentes de estructuración avanzada">
                            <div class="prelim-cards-grid prelim-cards-grid--image">
                                <article class="prelim-card prelim-card--image">
                                    <div class="prelim-card-icon" aria-hidden="true"><i class="fa-solid fa-scale-balanced"></i></div>
                                    <h3 class="prelim-card-title">Presupuesto base y análisis de costos</h3>
                                    <div class="prelim-card-image">
                                        <img src="images/E.A._1.jpg" alt="Presupuesto base y análisis de costos">
                                    </div>
                                </article>

                                <article class="prelim-card prelim-card--image">
                                    <div class="prelim-card-icon" aria-hidden="true"><i class="fa-solid fa-chart-column"></i></div>
                                    <h3 class="prelim-card-title">Cronograma y estrategia de desarrollo</h3>
                                    <div class="prelim-card-image">
                                        <img src="images/E.A._2.png" alt="Cronograma y estrategia de desarrollo">
                                    </div>
                                </article>

                                <article class="prelim-card prelim-card--image">
                                    <div class="prelim-card-icon" aria-hidden="true"><i class="fa-solid fa-coins"></i></div>
                                    <h3 class="prelim-card-title">Análisis y matriz de riesgo cuantificada</h3>
                                    <div class="prelim-card-image">
                                        <img src="images/E.A._3.png" alt="Análisis y matriz de riesgo cuantificada">
                                    </div>
                                </article>
                            </div>
                            <div class="prelim-cards-grid prelim-cards-grid--image prelim-cards-grid--2col">
                                <article class="prelim-card prelim-card--image">
                                    <div class="prelim-card-icon" aria-hidden="true"><i class="fa-solid fa-cube"></i></div>
                                    <h3 class="prelim-card-title">Esquema arquitectónico volumétrico</h3>
                                    <div class="prelim-card-image">
                                        <video src="images/E.A._4.mp4" autoplay loop muted playsinline></video>
                                    </div>
                                </article>

                                <article class="prelim-card prelim-card--image">
                                    <div class="prelim-card-icon" aria-hidden="true"><i class="fa-solid fa-chart-line"></i></div>
                                    <h3 class="prelim-card-title">Análisis financiero proyectado</h3>
                                    <div class="prelim-card-image">
                                        <img src="images/E.A._5.png" alt="Análisis financiero proyectado">
                                    </div>
                                </article>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        `
    },
    'excel-integration': {
    html: `
        <div class="slide-layout full-width">
            <div class="hero-slide hero-slide--prelim" style="--hero-image: url('images/SANTORINI.jpg');" aria-label="Diseño arquitectónico y licenciamiento">
                <div class="prelim-flow">
                    <div class="hero-overlay hero-overlay--right hero-overlay--flow">
                        <h1 class="hero-heading">Diseño arquitectónico<br>y licenciamiento</h1>
                        <div class="hero-rule" aria-hidden="true"></div>

                        <div class="hero-copy">
                        <p>
                            Nuestra mayor experiencia se encuentra en el servicio
                            de <strong>Diseño Arquitectónico</strong> con un enfoque que
                            combina <strong>creatividad, eficiencia, estética, sensibilidad
                            urbana y viabilidad técnica.</strong>
                        </p>
                        <p>
                            De la mano de nuestros aliados técnicos, (diseños
                            estructurales, estudio de suelos, diseños HSGI, diseños
                            eléctricos y de comunicaciones) ofrecemos una
                            coordinación técnica y comercial que garantiza un
                            <strong>licenciamiento exitoso y una Salida a ventas sin
                            contratiempos</strong>, ágil, coordinada y alineada con la
                            estrategia de nuestros clientes.
                        </p>
                        </div>
                    </div>

                    <section class="prelim-cards" aria-label="Componentes de diseño arquitectónico y licenciamiento">
                        <div class="prelim-cards-grid prelim-cards-grid--image">
                            <article class="prelim-card prelim-card--image">
                                <div class="prelim-card-icon" aria-hidden="true"><i class="fa-solid fa-scale-balanced"></i></div>
                                <h3 class="prelim-card-title">Anteproyecto y diseño arquitectónico completo</h3>
                                <div class="prelim-card-image">
                                    <img src="images/D.L._1.jpg" alt="Anteproyecto y diseño arquitectónico completo">
                                </div>
                            </article>

                            <article class="prelim-card prelim-card--image">
                                <div class="prelim-card-icon" aria-hidden="true"><i class="fa-solid fa-chart-column"></i></div>
                                <h3 class="prelim-card-title">Coordinación optimizada con tecnología BIM</h3>
                                <div class="prelim-card-image">
                                    <img src="images/D.L._2.png" alt="Coordinación optimizada con tecnología BIM">
                                </div>
                            </article>

                            <article class="prelim-card prelim-card--image">
                                <div class="prelim-card-icon" aria-hidden="true"><i class="fa-solid fa-coins"></i></div>
                                <h3 class="prelim-card-title">Acompañamiento y gestionamiento de licencia</h3>
                                <div class="prelim-card-image">
                                    <img src="images/D.L._3.png" alt="Acompañamiento y gestionamiento de licencia">
                                </div>
                            </article>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    `
},
    'sheet-checker': {
        html: `
            <div class="slide-layout full-width">
                <section class="focus-page focus-page--light">
                    <header class="focus-header">
                        <div class="focus-kicker">CASOS DE ÉXITO</div>
                        <h2 class="focus-title">Proyectos que han triunfado</h2>
                        <p class="focus-lede">
                            Estos son algunos de los desarrolladores que confiaron en nuestra metodología integral
                        </p>
                    </header>

                    <div class="testimonials-grid">
                        <!-- Testimonial 1 -->
                        <article class="testimonial-card">
                            <div class="testimonial-header">
                                <div class="testimonial-quote-icon"><i class="fa-solid fa-quote-left"></i></div>
                                <div class="testimonial-stars">
                                    <i class="fa-solid fa-star"></i>
                                    <i class="fa-solid fa-star"></i>
                                    <i class="fa-solid fa-star"></i>
                                    <i class="fa-solid fa-star"></i>
                                    <i class="fa-solid fa-star"></i>
                                </div>
                            </div>
                            <p class="testimonial-text">
                                "LAM nos ayudó a estructurar el proyecto desde cero. Su enfoque integral nos permitió identificar oportunidades de rentabilidad que no habíamos visto."
                            </p>
                            <div class="testimonial-results">
                                <div class="results-header">
                                    <i class="fa-solid fa-arrow-trend-up"></i>
                                    <span>RESULTADOS OBTENIDOS</span>
                                </div>
                                <ul class="results-list">
                                    <li><i class="fa-regular fa-circle-check"></i> 85% vendido pre-construcción</li>
                                    <li><i class="fa-regular fa-circle-check"></i> Rentabilidad 15% superior</li>
                                    <li><i class="fa-regular fa-circle-check"></i> Sin retrasos normativos</li>
                                </ul>
                            </div>
                            <div class="testimonial-footer">
                                <div class="testimonial-client-icon"><i class="fa-solid fa-building"></i></div>
                                <div class="testimonial-client-info">
                                    <strong>Desarrollador Residencial</strong>
                                    <span>Proyecto de 45 apartamentos · Bogotá</span>
                                </div>
                            </div>
                        </article>

                        <!-- Testimonial 2 -->
                        <article class="testimonial-card">
                            <div class="testimonial-header">
                                <div class="testimonial-quote-icon"><i class="fa-solid fa-quote-left"></i></div>
                                <div class="testimonial-stars">
                                    <i class="fa-solid fa-star"></i>
                                    <i class="fa-solid fa-star"></i>
                                    <i class="fa-solid fa-star"></i>
                                    <i class="fa-solid fa-star"></i>
                                    <i class="fa-solid fa-star"></i>
                                </div>
                            </div>
                            <p class="testimonial-text">
                                "Teníamos una mala experiencia previa con un proyecto que se retrasó 18 meses por problemas de norma. Con LAM, desde el diagnóstico inicial supimos exactamente qué era viable."
                            </p>
                            <div class="testimonial-results">
                                <div class="results-header">
                                    <i class="fa-solid fa-arrow-trend-up"></i>
                                    <span>RESULTADOS OBTENIDOS</span>
                                </div>
                                <ul class="results-list">
                                    <li><i class="fa-regular fa-circle-check"></i> Entrega a tiempo</li>
                                    <li><i class="fa-regular fa-circle-check"></i> Dentro del presupuesto</li>
                                    <li><i class="fa-regular fa-circle-check"></i> Sin problemas normativos</li>
                                </ul>
                            </div>
                            <div class="testimonial-footer">
                                <div class="testimonial-client-icon"><i class="fa-solid fa-building"></i></div>
                                <div class="testimonial-client-info">
                                    <strong>Constructor Mediano</strong>
                                    <span>Conjunto de 28 casas · Cundinamarca</span>
                                </div>
                            </div>
                        </article>
                    </div>
                </section>
            </div>
        `
    },
    'bep-web': {
        html: `
            <div class="slide-layout full-width">
                <section class="focus-page">
                    <header class="focus-header">
                        <div class="focus-kicker">COMO TRABAJAMOS</div>
                        <h2 class="focus-title">Nuestra metodología probada</h2>
                        <p class="focus-lede">
                            Manejamos un proceso estructurado en 4 etapas que garantiza que tu proyecto esté completamente preparado.
                        </p>
                    </header>

                    <div class="focus-grid focus-grid--4" role="list">
                        <article class="focus-card" role="listitem">
                            <div class="focus-card-number">01</div>
                            <div class="focus-card-icon" aria-hidden="true">
                                <i class="fa-regular fa-clipboard"></i>
                            </div>
                            <h3 class="focus-card-title">Diagnóstico</h3>
                            <p class="focus-card-body">
                                Evaluamos la viabilidad inicial: norma, mercado y proyección financiera.
                            </p>
                            <div class="focus-card-divider"></div>
                            <div class="focus-card-metric">
                                <div class="focus-metric-label">DURACIÓN</div>
                                <div class="focus-metric-value">2-4 semanas</div>
                            </div>
                            <div class="focus-card-entregables">
                                <div class="focus-metric-label">ENTREGABLES</div>
                                <ul>
                                    <li>Estudio de norma</li>
                                    <li>Análisis de mercado</li>
                                    <li>Viabilidad financiera</li>
                                </ul>
                            </div>
                        </article>

                        <article class="focus-card" role="listitem">
                            <div class="focus-card-number">02</div>
                            <div class="focus-card-icon" aria-hidden="true">
                                <i class="fa-solid fa-layer-group"></i>
                            </div>
                            <h3 class="focus-card-title">Estructuración</h3>
                            <p class="focus-card-body">
                                Profundización completa: presupuesto, riesgos y cronograma.
                            </p>
                            <div class="focus-card-divider"></div>
                            <div class="focus-card-metric">
                                <div class="focus-metric-label">DURACIÓN</div>
                                <div class="focus-metric-value">4-6 semanas</div>
                            </div>
                            <div class="focus-card-entregables">
                                <div class="focus-metric-label">ENTREGABLES</div>
                                <ul>
                                    <li>Presupuesto detallado</li>
                                    <li>Análisis de riesgos</li>
                                    <li>Cronograma</li>
                                </ul>
                            </div>
                        </article>

                        <article class="focus-card" role="listitem">
                            <div class="focus-card-number">03</div>
                            <div class="focus-card-icon" aria-hidden="true">
                                <i class="fa-solid fa-pen-ruler"></i>
                            </div>
                            <h3 class="focus-card-title">Diseño</h3>
                            <p class="focus-card-body">
                                Desarrollo arquitectónico que maximiza rentabilidad y sostenibilidad.
                            </p>
                            <div class="focus-card-divider"></div>
                            <div class="focus-card-metric">
                                <div class="focus-metric-label">DURACIÓN</div>
                                <div class="focus-metric-value">6-10 semanas</div>
                            </div>
                            <div class="focus-card-entregables">
                                <div class="focus-metric-label">ENTREGABLES</div>
                                <ul>
                                    <li>Planos arquitectónicos</li>
                                    <li>Modelo 3D</li>
                                    <li>Especificaciones</li>
                                </ul>
                            </div>
                        </article>

                        <article class="focus-card" role="listitem">
                            <div class="focus-card-number">04</div>
                            <div class="focus-card-icon" aria-hidden="true">
                                <i class="fa-solid fa-building-columns"></i>
                            </div>
                            <h3 class="focus-card-title">Licenciamiento</h3>
                            <p class="focus-card-body">
                                Gestión completa de licencias y permisos para iniciar construcción.
                            </p>
                            <div class="focus-card-divider"></div>
                            <div class="focus-card-metric">
                                <div class="focus-metric-label">DURACIÓN</div>
                                <div class="focus-metric-value">Variable</div>
                            </div>
                            <div class="focus-card-entregables">
                                <div class="focus-metric-label">ENTREGABLES</div>
                                <ul>
                                    <li>Licencia de construcción</li>
                                    <li>Permisos</li>
                                    <li>Aprobaciones</li>
                                </ul>
                            </div>
                        </article>
                    </div>
                </section>
            </div>
        `
    },
    'digital-twins': {
        html: `
            <div class="slide-layout">
                <div class="content-section">
                    <h2>Digital Twins</h2>
                    <h3>IoT Integration Platform</h3>
                    <p>Integration of BIM models with IoT sensors to create real-time digital twins.</p>
                    <ul class="feature-list">
                        <li>Real-time monitoring</li>
                        <li>Preventive maintenance *</li>
                        <li>Energy optimization *</li>
                    </ul>
                </div>
            </div>
        `
    },
    'closing': {
        html: `
            <div class="slide-layout full-width">
                <section class="focus-page focus-page--light">
                    <header class="focus-header">
                        <div class="focus-kicker">POR QUÉ CONFIAR EN NOSOTROS</div>
                        <h2 class="focus-title">Expertise que se traduce en resultados</h2>
                    </header>

                    <!-- Stats row -->
                    <div class="stats-row">
                        <div class="stat-card">
                            <div class="stat-icon"><i class="fa-regular fa-calendar"></i></div>
                            <div class="stat-value">+6</div>
                            <div class="stat-label">Años en el mercado</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon"><i class="fa-regular fa-building"></i></div>
                            <div class="stat-value">100K+</div>
                            <div class="stat-label">m² desarrollados</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon"><i class="fa-solid fa-users"></i></div>
                            <div class="stat-value">+18</div>
                            <div class="stat-label">Proyectos acompañados</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon"><i class="fa-regular fa-user"></i></div>
                            <div class="stat-value">90%</div>
                            <div class="stat-label">Proyectos exitosos</div>
                        </div>
                    </div>

                    <!-- Two columns section -->
                    <div class="closing-columns">
                        <!-- Left: Nuestra experiencia -->
                        <div class="experience-card">
                            <h3 class="experience-title">Nuestra experiencia</h3>
                            <div class="experience-item">
                                <div class="experience-icon"><i class="fa-regular fa-calendar"></i></div>
                                <div class="experience-text">
                                    <strong>6 años en el mercado</strong>
                                    <span>Construyendo ecosistemas inmobiliarios con enfoque integral</span>
                                </div>
                            </div>
                            <div class="experience-item">
                                <div class="experience-icon"><i class="fa-solid fa-users"></i></div>
                                <div class="experience-text">
                                    <strong>10-15 años de experiencia</strong>
                                    <span>Promedio de nuestro equipo profesional en el sector inmobiliario</span>
                                </div>
                            </div>
                            <div class="experience-item">
                                <div class="experience-icon"><i class="fa-regular fa-user"></i></div>
                                <div class="experience-text">
                                    <strong>Clientes satisfechos con proyectos exitosos</strong>
                                    <span>Resultados tangibles que respaldan nuestra metodología</span>
                                </div>
                            </div>
                        </div>

                        <!-- Right: Lo que nos hace diferentes -->
                        <div class="differentiators">
                            <h3 class="differentiators-title">Lo que nos hace diferentes</h3>
                            <div class="differentiators-grid differentiators-grid--3col">
                                <div class="differentiator-item">
                                    <div class="differentiator-icon"><i class="fa-regular fa-eye"></i></div>
                                    <span>Visión integral desde el día 1</span>
                                </div>
                                <div class="differentiator-item">
                                    <div class="differentiator-icon"><i class="fa-solid fa-lightbulb"></i></div>
                                    <span>Diseño como herramienta de rentabilidad</span>
                                </div>
                                <div class="differentiator-item">
                                    <div class="differentiator-icon"><i class="fa-solid fa-leaf"></i></div>
                                    <span>Enfoque en sostenibilidad urbana</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        `
    }
};

// Function to start presentation
function startPresentation() {
    const introScreen = document.getElementById('introScreen');
    const mainContent = document.getElementById('mainContent');
    const introVideo = document.getElementById('introVideo');
    
    introScreen.style.opacity = '0';
    setTimeout(() => {
        introScreen.style.display = 'none';
        mainContent.style.display = 'flex';

        if (introVideo) {
            introVideo.pause();
        }

        // Start on logo-associated home slide (no menu item active)
        document.querySelectorAll('.timeline-item').forEach(el => el.classList.remove('active'));
        changeSlide('home');
    }, 500);
}

// Function to go back to intro
function goToIntro() {
    const introScreen = document.getElementById('introScreen');
    const mainContent = document.getElementById('mainContent');
    const startBtn = document.getElementById('startBtn');
    const introVideo = document.getElementById('introVideo');
    
    mainContent.style.display = 'none';
    introScreen.style.display = 'flex';
    introScreen.style.opacity = '1';

    if (introVideo) {
        try {
            introVideo.currentTime = 0;
            introVideo.play();
        } catch {
            // Autoplay might be blocked in some browsers; user can still start manually.
        }
    }

    if (startBtn) {
        startBtn.classList.remove('show');
        startBtn.classList.add('hidden');
        setTimeout(() => {
            startBtn.classList.remove('hidden');
            startBtn.classList.add('show');
        }, 1200);
    }
    
    // Reset active timeline item
    document.querySelectorAll('.timeline-item').forEach(el => el.classList.remove('active'));
}

// Function to open Workflow in viewer.diagrams.net with embedded content
async function openWorkflow() {
    try {
        // Fetch el archivo HTML local
        const response = await fetch('WorkFlow/Diagram Workflow AVT vs API.drawio.html');
        const htmlText = await response.text();
        
        // Extraer el contenido del data-mxgraph
        const parser = new DOMParser();
        const doc = parser.parseFromString(htmlText, 'text/html');
        const mxgraphDiv = doc.querySelector('.mxgraph');
        
        if (mxgraphDiv) {
            const dataString = mxgraphDiv.getAttribute('data-mxgraph');
            const data = JSON.parse(dataString);
            
            // Abrir en viewer.diagrams.net con el XML embebido
            const encodedXml = encodeURIComponent(data.xml);
            window.open(`https://viewer.diagrams.net/?lightbox=1&highlight=0000ff&edit=_blank&layers=1&nav=1&title=Diagram%20Workflow%20AVT%20vs%20API.drawio#R${encodedXml}`, '_blank');
        } else {
            // Fallback: abrir viewer vacío
            window.open('https://viewer.diagrams.net/', '_blank');
        }
    } catch (error) {
        console.error('Error al cargar el diagrama:', error);
        // Fallback: abrir el HTML local
        window.open('WorkFlow/Diagram Workflow AVT vs API.drawio.html', '_blank');
    }
}

// Function to change slide content
function changeSlide(slideId) {
    const slideContent = document.getElementById('slideContent');
    const content = slideContents[slideId];
    const previewArea = document.querySelector('.preview-area');
    if (previewArea) {
        const isHero = slideId === 'home' || slideId === 'arch-finishes' || slideId === 'voids' || slideId === 'excel-integration';
        previewArea.classList.toggle('is-hero', isHero);
    }
    
    if (content) {
        slideContent.style.opacity = '0';
        setTimeout(() => {
            slideContent.innerHTML = content.html;
            slideContent.style.opacity = '1';
        }, 300);
    }
}

// Event listeners for timeline items
document.addEventListener('DOMContentLoaded', function() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    const sidebarLogo = document.getElementById('sidebarLogo');
    
    timelineItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all
            timelineItems.forEach(el => el.classList.remove('active'));
            
            // Add active class to clicked
            this.classList.add('active');
            
            // Change slide content
            const slideId = this.getAttribute('data-slide');
            changeSlide(slideId);
        });
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        const activeItem = document.querySelector('.timeline-item.active');
        if (!activeItem) {
            if (e.key === 'ArrowDown' && timelineItems.length) {
                timelineItems[0].click();
            } else if (e.key === 'ArrowUp' && timelineItems.length) {
                timelineItems[timelineItems.length - 1].click();
            }
            return;
        }
        
        let targetItem = null;
        
        if (e.key === 'ArrowDown') {
            targetItem = activeItem.nextElementSibling;
        } else if (e.key === 'ArrowUp') {
            targetItem = activeItem.previousElementSibling;
        }
        
        if (targetItem && targetItem.classList.contains('timeline-item')) {
            targetItem.click();
        }
    });
    
    // Initialize with first slide
    changeSlide('home');

    if (sidebarLogo) {
        sidebarLogo.addEventListener('click', () => {
            timelineItems.forEach(el => el.classList.remove('active'));
            changeSlide('home');
        });
    }
});

// Mostrar botón después de 3 segundos
document.addEventListener('DOMContentLoaded', function() {
    const startBtn = document.getElementById('startBtn');
    
    setTimeout(() => {
        if (startBtn) {
            startBtn.classList.remove('hidden');
            startBtn.classList.add('show');
        }
    }, 5500); // 3000ms = 3 segundos
});