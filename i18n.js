/* ============================================
   Spanish Lessons With Mercedes — i18n System
   ============================================ */

const translations = {
  en: {
    // Banner
    'banner.text': 'A new Spanish lesson every week on YouTube! Subscribe to the channel so you never miss a video.',
    'banner.cta': 'Subscribe on YouTube',
    // Nav
    'nav.home': 'Home', 'nav.videos': 'Videos', 'nav.pdf': 'Free PDF',
    'nav.dele': 'DELE', 'nav.culture': 'Culture', 'nav.games': 'Games', 'nav.subscribe': 'Watch Free',
    'search.placeholder': 'Search lessons...',
    // Hero
    'hero.heading': 'Learn Spanish faster with your best online tutor.',
    'hero.cta': 'Start Learning Free',
    // Stats
    'stat.videos': 'Free video lessons', 'stat.students': 'Students worldwide',
    'stat.dele': 'DELE exam pass rate', 'stat.levels': 'All levels covered', 'stat.rating': 'on YouTube',
    // Cards
    'card.a1': 'A1 · Beginner', 'card.a2': 'A2 · Elementary', 'card.b1': 'B1 · Intermediate',
    'card.b2': 'B2 · Upper-Intermediate', 'card.c1': 'C1 · Advanced',
    'card.dele': 'DELE Preparation', 'card.grammar': 'Spanish Grammar',
    'card.conv': 'Conversation Practice', 'card.culture': 'Spanish Culture',
    'card.count.a1': '45 video lessons', 'card.count.a2': '38 video lessons',
    'card.count.b1': '52 video lessons', 'card.count.b2': '47 video lessons',
    'card.count.c1': '35 video lessons', 'card.count.dele': '28 practice resources',
    'card.count.grammar': '60 free PDF guides', 'card.count.conv': '24 video lessons',
    'card.count.culture': '30 cultural articles', 'card.showmore': 'Show more topics',
    // Who is Mercedes
    'who.tag': 'Your teacher',
    'who.hello': 'Hello, I\'m',
    'who.desc': 'I am a native Spanish teacher from Spain, with more than twenty years of experience teaching Spanish to students of all nationalities and levels — from complete beginners to advanced learners preparing for the DELE exam.',
    'who.desc2': 'Throughout my career I have taught in international contexts, delivered Spanish language courses for foreign nationals, and worked as a Spanish Language and Literature teacher for native speakers. This breadth of experience has given me a unique perspective on how each person learns — and what they truly need in order to progress.',
    'who.desc3': 'My academic background spans linguistics, the didactics of Spanish as a foreign language, and Spanish literature — a combination that shapes every lesson I teach. I have never stopped learning, because I believe that teaching Spanish is not just about grammar — it is about opening a door to a new way of seeing the world.',
    'who.tag1': 'Native speaker', 'who.tag2': 'Levels A1 → C2', 'who.tag3': 'Culture & context',
    'who.tag4': 'DELE preparation', 'who.tag5': 'Continuous training',
    'who.stat1.num': '20+', 'who.stat1.label': 'years of experience',
    'who.stat2.label': 'students from all over the world',
    'who.stat3.label': 'passion for Spanish',
    'who.cta1': 'Watch free lessons', 'who.cta2': 'Download free PDFs',
    'who.badge.years': 'Years', 'who.badge.teaching': 'of teaching',
    // Testimonial
    'testimonial.heading': 'Progress starts with\nthe right teacher',
    'testimonial.sub': 'Thousands of learners. Real results. Spanish that sticks — personal and proven.',
    'testimonial.quote': '95% of Mercedes\'s DELE students pass their exam on the first attempt.',
    'testimonial.source': 'From the 2024 Spanish Lessons With Mercedes Student Survey',
    // How it works
    'how.heading': 'How Spanish Lessons\nWith Mercedes works:',
    'how.step1.title': 'Find your level.', 'how.step1.desc': 'Take our free level test to find the perfect starting point — from A1 beginner to C2 mastery.',
    'how.step2.title': 'Follow the lessons.', 'how.step2.desc': 'Watch structured video lessons on YouTube and download free PDFs to practice at home.',
    'how.step3.title': 'Pass your DELE exam.', 'how.step3.desc': 'Prepare with expert guidance, practice materials and mock exams. Build real confidence.',
    // Guarantee
    'guarantee.heading': 'Classes you\'ll love.\nGuaranteed.',
    'guarantee.sub': 'Free resources for every level, from A1 to C2. No credit card required.',
    // Join
    'join.heading': 'Join the\ncommunity',
    'join.desc': 'Learn Spanish with thousands of students worldwide. New videos every week, free PDFs, and expert DELE preparation — all in one place.',
    'join.li1': 'Access free study materials', 'join.li2': 'New videos every week', 'join.li3': 'Expert DELE preparation',
    'join.cta1': 'Subscribe on YouTube', 'join.cta2': 'Download Free PDFs',
    // Business
    'biz.heading': 'Spanish for teams\nand businesses',
    'biz.desc1': 'Mercedes offers tailored corporate Spanish courses for teams and companies. Personalised training to help your employees communicate with confidence.',
    'biz.desc2': 'Want your company to support your Spanish studies? Share our corporate programme with your HR team!',
    'biz.cta1': 'Book a session', 'biz.cta2': 'Share with your company',
    // Footer
    // Interactive Games section
    'games.tag': 'Learn by playing',
    'games.heading': 'Play & Learn Spanish',
    'games.sub': 'Fun, structured games designed by Mercedes to practise vocabulary, grammar and listening — directly in your browser. No app needed.',
    'games.card1.title': 'Vocabulary Flashcards', 'games.card1.desc': 'Master new words level by level. Flip, guess and repeat with spaced repetition.',
    'games.card2.title': 'Grammar Quiz', 'games.card2.desc': 'Multiple-choice questions on Spanish grammar rules. Timed and scored.',
    'games.card3.title': 'Fill the Gaps', 'games.card3.desc': 'Complete real Spanish sentences and train your grammatical intuition.',
    'games.card4.title': 'Word Order', 'games.card4.desc': 'Rearrange scrambled words to build correct Spanish sentences.',
    'games.card5.title': 'Verb Sprint', 'games.card5.desc': 'Race against the clock to conjugate Spanish verbs correctly.',
    'games.card6.title': 'Ser or Estar?', 'games.card6.desc': 'The classic Spanish challenge. Choose the right verb before the timer runs out.',
    'games.card7.title': 'Introduce Yourself', 'games.card7.desc': 'Master LLAMARSE, SER, TENER and VIVIR. From first words to professional introductions.',
    'games.play': 'Play now', 'games.coming': 'Coming soon',
    // Footer
    'footer.about': 'About', 'footer.learn': 'Learn Spanish', 'footer.dele': 'DELE & Exams', 'footer.culture': 'Culture & Blog',
    'footer.who': 'Who is Mercedes?', 'footer.method': 'Teaching method', 'footer.reviews': 'Student reviews', 'footer.contact': 'Contact',
    'footer.allvideos': 'Watch free video lessons', 'footer.beginner': 'Beginner (A1)', 'footer.intermediate': 'Intermediate (B1)', 'footer.freepdfs': 'Free PDFs',
    'footer.deleguide': 'DELE guide', 'footer.copyright': '© 2025 Spanish Lessons With Mercedes. All rights reserved.',
    // Videos page
    'videos.subscribe': 'Subscribe Free',
    'videos.hero.breadcrumb': 'Home / Videos',
    'videos.hero.title': 'Video Lessons',
    'videos.hero.desc': 'Browse 30+ free Spanish video lessons organised by level — from A1 beginner to C2 advanced. New videos every week on YouTube.',
    'videos.stat1.label': 'Video lessons', 'videos.stat2.label': 'All levels', 'videos.stat3.label': 'New uploads', 'videos.stat4.label': 'Always 100% free',
    'videos.featured.heading': 'Featured — Latest upload',
    'videos.level.latest': 'Latest upload',
    'videos.beginner.heading': 'Beginner Spanish', 'videos.beginner.watchall': 'Watch all beginner videos on YouTube',
    'videos.intermediate.heading': 'Intermediate Spanish', 'videos.intermediate.watchall': 'Watch all intermediate videos on YouTube',
    'videos.advanced.heading': 'Advanced Spanish', 'videos.advanced.watchall': 'Watch all advanced videos on YouTube',
    'videos.guarantee.heading': 'Free lessons every week.\nSubscribe today.',
    'videos.guarantee.sub': 'All videos are completely free on YouTube. No subscription needed.',
    // PDF page
    'pdf.hero.breadcrumb': 'Home / Free PDF', 'pdf.hero.title': 'Free PDF Materials',
    'pdf.hero.desc': 'Download 40+ free Spanish study guides, grammar sheets, vocabulary lists and DELE practice exams. Created by Mercedes, 100% free.',
    'pdf.stat1.label': 'Free PDF guides', 'pdf.stat2.label': 'All levels', 'pdf.stat3.label': 'New uploads', 'pdf.stat4.label': 'Always free', 'pdf.stat5.label': 'Audio included',
    'pdf.grammar.heading': 'Grammar Guides', 'pdf.vocab.heading': 'Vocabulary Lists', 'pdf.dele.heading': 'DELE Practice Tests',
    'pdf.download': 'Download free PDF',
    'pdf.guarantee.heading': '100% free. Always.',
    'pdf.guarantee.sub': 'All PDF materials are completely free — no email required. Just download and learn.',
    // DELE page
    'dele.hero.breadcrumb': 'Home / DELE Preparation', 'dele.hero.title': 'DELE Exam Guide',
    'dele.hero.desc': 'Everything you need to know about the DELE exam — levels, structure, preparation tips and free practice materials. 95% of Mercedes\'s students pass on their first attempt.',
    'dele.stat1.label': 'Pass rate', 'dele.stat2.label': 'DELE levels (A1–C2)', 'dele.stat3.label': 'Practice resources', 'dele.stat4.label': 'All materials', 'dele.stat5.label': 'Native teacher guidance',
    'dele.what.title': 'What is the DELE exam?',
    'dele.levels.heading': 'Choose your DELE level', 'dele.skills.heading': 'Exam skills tested',
    'dele.tips.heading': 'Mercedes\'s top 8 DELE preparation tips',
    'dele.guarantee.heading': 'Pass your DELE. Guaranteed.',
    'dele.guarantee.sub': '95% of Mercedes\'s students pass on their first attempt. Start preparing today with free resources.',
    'dele.join.heading': 'Start your\nDELE prep',
    'dele.join.desc': 'Mercedes will guide you step by step through every part of the DELE exam. From grammar and vocabulary to writing and speaking — all in free video lessons and downloadable PDFs.',
    'dele.join.li1': 'Free mock exam papers', 'dele.join.li2': 'Weekly DELE tips on YouTube', 'dele.join.li3': 'Expert strategy guides',
    'dele.join.cta1': 'Download Free DELE PDFs', 'dele.join.cta2': 'Watch Preparation Videos',
    // Culture page
    'culture.hero.breadcrumb': 'Home / Culture', 'culture.hero.title': 'Spanish Culture',
    'culture.hero.desc': 'Explore the rich cultures of the Spanish-speaking world — literature, festivals and traditions. Language and culture are inseparable.',
    'culture.stat1.label': 'Cultural articles', 'culture.stat2.label': 'Categories', 'culture.stat3.label': 'New articles', 'culture.stat4.label': 'Countries covered',
    'culture.filter.all': 'All', 'culture.filter.literature': 'Literature 📚', 'culture.filter.cinema': 'Cinema 🎬', 'culture.filter.music': 'Music 🎵',
    'culture.filter.gastronomy': 'Gastronomy 🍳', 'culture.filter.festivals': 'Festivals 🎉', 'culture.filter.art': 'Art & History 🎨',
    'culture.filter.language': 'Language 🗣️', 'culture.filter.latam': 'Latin America 🌎',
    'culture.literature.heading': '📚 Literature', 'culture.cinema.heading': '🎬 Cinema & Music',
    'culture.gastronomy.heading': '🍳 Gastronomy & Festivals', 'culture.language.heading': '🗣️ Language Curiosities',
    'culture.readmore': 'Read article',
    'culture.guarantee.heading': 'Language is culture.\nLearn both together.',
    'culture.guarantee.sub': 'Free articles, videos and PDFs every month. No registration required.',
  },
  es: {
    'banner.text': '¡Una lección de español nueva cada semana en YouTube! Suscríbete al canal para no perderte ningún vídeo.',
    'banner.cta': 'Suscribirme en YouTube',
    'nav.home': 'Inicio', 'nav.videos': 'Vídeos', 'nav.pdf': 'PDF Gratis',
    'nav.dele': 'DELE', 'nav.culture': 'Cultura española', 'nav.games': 'Juegos', 'nav.subscribe': 'Ver Gratis',
    'search.placeholder': 'Buscar lecciones...',
    'hero.heading': 'Aprende español más rápido con tu mejor tutora online.',
    'hero.cta': 'Empieza Gratis',
    'stat.videos': 'Lecciones en vídeo gratuitas', 'stat.students': 'Estudiantes en todo el mundo',
    'stat.dele': 'Tasa de aprobados DELE', 'stat.levels': 'Todos los niveles cubiertos', 'stat.rating': 'en YouTube',
    'card.a1': 'A1 · Principiante', 'card.a2': 'A2 · Elemental', 'card.b1': 'B1 · Intermedio',
    'card.b2': 'B2 · Intermedio Alto', 'card.c1': 'C1 · Avanzado',
    'card.dele': 'Preparación DELE', 'card.grammar': 'Gramática Española',
    'card.conv': 'Práctica de Conversación', 'card.culture': 'Cultura Española',
    'card.count.a1': '45 lecciones en vídeo', 'card.count.a2': '38 lecciones en vídeo',
    'card.count.b1': '52 lecciones en vídeo', 'card.count.b2': '47 lecciones en vídeo',
    'card.count.c1': '35 lecciones en vídeo', 'card.count.dele': '28 recursos de práctica',
    'card.count.grammar': '60 guías PDF gratuitas', 'card.count.conv': '24 lecciones en vídeo',
    'card.count.culture': '30 artículos culturales', 'card.showmore': 'Ver más temas',
    'who.tag': 'Tu profesora',
    'who.hello': 'Hola, soy',
    'who.desc': 'Soy profesora nativa de español con más de veinte años de experiencia enseñando a estudiantes de todas las nacionalidades y niveles — desde principiantes que no saben ni una palabra, hasta estudiantes avanzados que se preparan para el examen DELE.',
    'who.desc2': 'A lo largo de mi carrera he ejercido en contextos internacionales, he impartido cursos de español para extranjeros, y he sido profesora de Lengua Española y Literatura para estudiantes con el español como lengua materna. Esta diversidad de contextos me ha dado una perspectiva única sobre cómo aprende cada persona — y qué necesita realmente para progresar.',
    'who.desc3': 'Cuento con una sólida formación en lingüística, en didáctica del español como lengua extranjera y en literatura española — una combinación que está presente en cada clase que imparto. Y nunca he dejado de formarme, porque creo que enseñar español no es solo gramática — es abrir una puerta a una nueva forma de ver el mundo.',
    'who.tag1': 'Hablante nativa', 'who.tag2': 'Niveles A1 → C2', 'who.tag3': 'Cultura y contexto',
    'who.tag4': 'Preparación DELE', 'who.tag5': 'Formación continua',
    'who.stat1.num': '20+', 'who.stat1.label': 'años de experiencia',
    'who.stat2.label': 'estudiantes de todo el mundo',
    'who.stat3.label': 'pasión por el español',
    'who.cta1': 'Ver lecciones gratis', 'who.cta2': 'Descargar PDFs gratis',
    'who.badge.years': 'Años', 'who.badge.teaching': 'de enseñanza',
    'testimonial.heading': 'El progreso empieza\ncon la profesora correcta',
    'testimonial.sub': 'Miles de estudiantes. Resultados reales. Un español que perdura — personal y demostrado.',
    'testimonial.quote': 'El 95% de los alumnos de DELE de Mercedes superan el examen en el primer intento.',
    'testimonial.source': 'Encuesta a estudiantes de Spanish Lessons With Mercedes 2024',
    'how.heading': 'Cómo funciona Spanish\nLessons With Mercedes:',
    'how.step1.title': 'Encuentra tu nivel.', 'how.step1.desc': 'Haz nuestro test de nivel gratuito para encontrar el punto de partida perfecto — desde A1 principiante hasta C2 maestría.',
    'how.step2.title': 'Sigue las lecciones.', 'how.step2.desc': 'Mira las lecciones en vídeo en YouTube y descarga PDFs gratuitos para practicar en casa cada día.',
    'how.step3.title': 'Supera tu examen DELE.', 'how.step3.desc': 'Prepárate con orientación experta, materiales de práctica y exámenes simulados. Gana confianza real.',
    'guarantee.heading': 'Clases que te encantarán.\nGarantizado.',
    'guarantee.sub': 'Recursos gratuitos para todos los niveles, de A1 a C2. Sin tarjeta de crédito.',
    'join.heading': 'Únete a la\ncomunidad',
    'join.desc': 'Aprende español con miles de estudiantes de todo el mundo. Vídeos nuevos cada semana, PDFs gratuitos y preparación experta para el DELE — todo en un solo lugar.',
    'join.li1': 'Accede a materiales de estudio gratuitos', 'join.li2': 'Vídeos nuevos cada semana', 'join.li3': 'Preparación experta para el DELE',
    'join.cta1': 'Suscríbete en YouTube', 'join.cta2': 'Descargar PDFs Gratis',
    'biz.heading': 'Español para equipos\ny empresas',
    'biz.desc1': 'Mercedes ofrece cursos de español corporativo a medida para equipos y empresas. Formación personalizada para que tus empleados se comuniquen con confianza.',
    'biz.desc2': '¿Quieres que tu empresa pague tus clases de español? ¡Comparte nuestro programa corporativo con tu equipo de RRHH!',
    'biz.cta1': 'Reservar una sesión', 'biz.cta2': 'Compartir con tu empresa',
    // Juegos interactivos
    'games.tag': 'Aprende jugando',
    'games.heading': 'Juega y Aprende Español',
    'games.sub': 'Juegos estructurados diseñados por Mercedes para practicar vocabulario, gramática y comprensión auditiva — directamente en tu navegador. Sin descargar nada.',
    'games.card1.title': 'Tarjetas de Vocabulario', 'games.card1.desc': 'Domina palabras nuevas nivel a nivel. Voltea, adivina y repite con repetición espaciada.',
    'games.card2.title': 'Test de Gramática', 'games.card2.desc': 'Preguntas de opción múltiple sobre gramática española. Con tiempo y puntuación.',
    'games.card3.title': 'Rellena los Huecos', 'games.card3.desc': 'Completa frases reales en español y entrena tu intuición gramatical.',
    'games.card4.title': 'Ordena las Palabras', 'games.card4.desc': 'Reordena palabras mezcladas para construir frases correctas en español.',
    'games.card5.title': 'Sprint de Verbos', 'games.card5.desc': 'Conjuga verbos españoles correctamente antes de que se acabe el tiempo.',
    'games.card6.title': '¿Ser o estar?', 'games.card6.desc': 'El reto clásico del español. Elige el verbo correcto antes de que acabe el contador.',
    'games.card7.title': 'Preséntate en español', 'games.card7.desc': 'Domina LLAMARSE, SER, TENER y VIVIR. Desde las primeras palabras hasta el contexto laboral.',
    'games.play': 'Jugar ahora', 'games.coming': 'Próximamente',
    // Footer
    'footer.about': 'Acerca de', 'footer.learn': 'Aprende Español', 'footer.dele': 'DELE y Exámenes', 'footer.culture': 'Cultura y Blog',
    'footer.who': '¿Quién es Mercedes?', 'footer.method': 'Método de enseñanza', 'footer.reviews': 'Opiniones de alumnos', 'footer.contact': 'Contacto',
    'footer.allvideos': 'Ver lecciones en vídeo gratis', 'footer.beginner': 'Principiante (A1)', 'footer.intermediate': 'Intermedio (B1)', 'footer.freepdfs': 'PDFs gratuitos',
    'footer.deleguide': 'Guía DELE', 'footer.copyright': '© 2025 Spanish Lessons With Mercedes. Todos los derechos reservados.',
    // Videos page
    'videos.subscribe': 'Suscríbete Gratis',
    'videos.hero.breadcrumb': 'Inicio / Vídeos',
    'videos.hero.title': 'Lecciones en Vídeo',
    'videos.hero.desc': 'Explora más de 30 vídeos de español gratuitos organizados por nivel — desde A1 principiante hasta C2 avanzado. Nuevos vídeos cada semana en YouTube.',
    'videos.stat1.label': 'Lecciones en vídeo', 'videos.stat2.label': 'Todos los niveles', 'videos.stat3.label': 'Subidas nuevas', 'videos.stat4.label': 'Siempre 100% gratis',
    'videos.featured.heading': 'Destacado — Última subida',
    'videos.level.latest': 'Última subida',
    'videos.beginner.heading': 'Español para Principiantes', 'videos.beginner.watchall': 'Ver todos los vídeos de nivel principiante en YouTube',
    'videos.intermediate.heading': 'Español Intermedio', 'videos.intermediate.watchall': 'Ver todos los vídeos de nivel intermedio en YouTube',
    'videos.advanced.heading': 'Español Avanzado', 'videos.advanced.watchall': 'Ver todos los vídeos de nivel avanzado en YouTube',
    'videos.guarantee.heading': 'Lecciones gratis cada semana.\nSuscríbete hoy.',
    'videos.guarantee.sub': 'Todos los vídeos son completamente gratuitos en YouTube. Sin suscripción necesaria.',
    // PDF page
    'pdf.hero.breadcrumb': 'Inicio / PDF Gratis', 'pdf.hero.title': 'Materiales PDF Gratuitos',
    'pdf.hero.desc': 'Descarga más de 40 guías de estudio de español gratuitas, hojas de gramática, listas de vocabulario y exámenes de práctica DELE. Creados por Mercedes, 100% gratis.',
    'pdf.stat1.label': 'Guías PDF gratuitas', 'pdf.stat2.label': 'Todos los niveles', 'pdf.stat3.label': 'Subidas nuevas', 'pdf.stat4.label': 'Siempre gratis', 'pdf.stat5.label': 'Audio incluido',
    'pdf.grammar.heading': 'Guías de Gramática', 'pdf.vocab.heading': 'Listas de Vocabulario', 'pdf.dele.heading': 'Exámenes Prácticos DELE',
    'pdf.download': 'Descargar PDF gratis',
    'pdf.guarantee.heading': '100% gratis. Siempre.',
    'pdf.guarantee.sub': 'Todos los materiales PDF son completamente gratuitos — sin correo requerido. Solo descarga y aprende.',
    // DELE page
    'dele.hero.breadcrumb': 'Inicio / Preparación DELE', 'dele.hero.title': 'Guía del Examen DELE',
    'dele.hero.desc': 'Todo lo que necesitas saber sobre el examen DELE — niveles, estructura, consejos de preparación y materiales de práctica gratuitos. El 95% de los alumnos de Mercedes aprueban en el primer intento.',
    'dele.stat1.label': 'Tasa de aprobados', 'dele.stat2.label': 'Niveles DELE (A1–C2)', 'dele.stat3.label': 'Recursos de práctica', 'dele.stat4.label': 'Todos los materiales', 'dele.stat5.label': 'Orientación de profesora nativa',
    'dele.what.title': '¿Qué es el examen DELE?',
    'dele.levels.heading': 'Elige tu nivel DELE', 'dele.skills.heading': 'Destrezas evaluadas en el examen',
    'dele.tips.heading': 'Los 8 mejores consejos de Mercedes para el DELE',
    'dele.guarantee.heading': 'Aprueba tu DELE. Garantizado.',
    'dele.guarantee.sub': 'El 95% de los alumnos de Mercedes aprueban en el primer intento. Empieza a prepararte hoy con recursos gratuitos.',
    'dele.join.heading': 'Empieza tu\npreparación DELE',
    'dele.join.desc': 'Mercedes te guiará paso a paso por cada parte del examen DELE. Desde gramática y vocabulario hasta escritura y expresión oral — todo en lecciones de vídeo gratuitas y PDFs descargables.',
    'dele.join.li1': 'Exámenes de práctica gratuitos', 'dele.join.li2': 'Consejos semanales DELE en YouTube', 'dele.join.li3': 'Guías de estrategia experta',
    'dele.join.cta1': 'Descargar PDFs DELE Gratis', 'dele.join.cta2': 'Ver Vídeos de Preparación',
    // Culture page
    'culture.hero.breadcrumb': 'Inicio / Cultura', 'culture.hero.title': 'Cultura Española',
    'culture.hero.desc': 'Explora las ricas culturas del mundo hispanohablante — literatura, fiestas y tradiciones. El idioma y la cultura son inseparables.',
    'culture.stat1.label': 'Artículos culturales', 'culture.stat2.label': 'Categorías', 'culture.stat3.label': 'Artículos nuevos', 'culture.stat4.label': 'Países cubiertos',
    'culture.filter.all': 'Todos', 'culture.filter.literature': 'Literatura', 'culture.filter.cinema': 'Cine', 'culture.filter.music': 'Música',
    'culture.filter.gastronomy': 'Gastronomía', 'culture.filter.festivals': 'Fiestas', 'culture.filter.art': 'Arte e Historia',
    'culture.filter.language': 'Lengua', 'culture.filter.latam': 'América Latina',
    'culture.literature.heading': 'Literatura', 'culture.cinema.heading': 'Películas y series españolas', 'culture.music.heading': 'Música en español',
    'culture.gastronomy.heading': 'Gastronomía', 'culture.language.heading': 'Curiosidades del Idioma',
    'culture.readmore': 'Leer artículo',
    'culture.guarantee.heading': 'El idioma es cultura.\nAprende los dos juntos.',
    'culture.guarantee.sub': 'Artículos, vídeos y PDFs gratuitos cada mes. Sin registro necesario.',
  }
};

function getLang() {
  return localStorage.getItem('slwm_lang') || 'en';
}

function setLang(lang) {
  localStorage.setItem('slwm_lang', lang);
  applyLang(lang);
}

function applyLang(lang) {
  // Update body class for CSS show/hide (use 'is-spanish', NOT 'lang-es', to avoid self-hiding)
  document.body.classList.toggle('is-spanish', lang === 'es');

  // Update all data-i18n elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const text = translations[lang][key];
    if (text !== undefined) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = text;
      } else if (text.includes('\n')) {
        el.innerHTML = text.split('\n').join('<br>');
      } else if (text.includes('<em>')) {
        el.innerHTML = text;
      } else {
        el.textContent = text;
      }
    }
  });

  // Update lang buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });
}

function initI18n() {
  const lang = getLang();

  // Attach language button listeners
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.getAttribute('data-lang')));
  });

  applyLang(lang);
}

document.addEventListener('DOMContentLoaded', initI18n);

// ── Mobile hamburger menu ──────────────────────────────────
function initMobileMenu() {
  const hamburger = document.getElementById('nav-hamburger');
  if (!hamburger) return;

  const nav = document.querySelector('.header__nav');
  if (!nav) return;

  const mobileMenu = document.createElement('div');
  mobileMenu.className = 'mobile-menu';
  mobileMenu.id = 'mobile-menu';

  nav.querySelectorAll('.nav-item-dropdown').forEach(item => {
    const trigger = item.querySelector('.nav-item-trigger');
    if (!trigger) return;
    const link = document.createElement('a');
    link.href = trigger.href || '#';
    link.innerHTML = trigger.innerHTML;
    const i18nKey = trigger.getAttribute('data-i18n');
    if (i18nKey) link.setAttribute('data-i18n', i18nKey);
    mobileMenu.appendChild(link);

    const dropdown = item.querySelector('.nav-dropdown');
    if (dropdown) {
      dropdown.querySelectorAll('a').forEach(subA => {
        const sub = subA.cloneNode(true);
        sub.classList.add('mobile-menu__sub');
        mobileMenu.appendChild(sub);
      });
    }
  });

  document.body.appendChild(mobileMenu);

  const header = document.querySelector('.header');
  function positionMenu() {
    if (!header) return;
    const rect = header.getBoundingClientRect();
    // Use rect.bottom when header is in viewport, otherwise fall back to offsetHeight
    const top = (rect.bottom > 0 && rect.bottom < window.innerHeight) ? rect.bottom : header.offsetHeight;
    mobileMenu.style.top = top + 'px';
  }

  // Keep menu position updated as user scrolls (in case menu is open)
  window.addEventListener('scroll', () => {
    if (mobileMenu.classList.contains('open')) positionMenu();
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    if (window.innerWidth > 900) return; // desktop: ignore click even if button is somehow visible
    hamburger.classList.toggle('open');
    positionMenu();
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

document.addEventListener('DOMContentLoaded', initMobileMenu);
