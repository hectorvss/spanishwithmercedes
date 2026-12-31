(function () {
  var style = document.createElement('style');
  style.textContent = [
    '#searchResults{display:none;position:absolute;top:calc(100% + 8px);right:0;width:320px;max-height:480px;overflow-y:auto;background:#fff;border:1px solid rgba(0,0,0,0.12);border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,0.14);z-index:9999}',
    '.sr-group-hd{font-size:10px;font-weight:700;letter-spacing:.7px;text-transform:uppercase;padding:10px 14px 4px}',
    '.sr-group+.sr-group{border-top:1px solid rgba(0,0,0,0.07)}',
    '.sr-item{display:flex;align-items:center;gap:10px;padding:9px 14px;text-decoration:none;color:#121117;transition:background .1s}',
    '.sr-item:hover{background:#faf8f3}',
    '.sr-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0}',
    '.sr-name{font-size:13px;font-weight:500;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.sr-lvl{font-size:11px;color:rgba(18,17,23,.45);white-space:nowrap}',
    '.sr-empty{padding:14px;font-size:13px;color:rgba(18,17,23,.5);text-align:center}',
  ].join('');
  document.head.appendChild(style);

  var INDEX = [
    // ── VÍDEOS ──────────────────────────────────────────────────────────
    { es:'Ser vs Estar — La lección más importante', en:'Ser vs Estar — The Most Important Lesson', type:'video', level:'A1', url:'videos.html#video-ser-estar', kw:'ser estar verbos gramática principiante copulativos ser-estar difference diferencia' },
    { es:'Cómo decir las fechas en español', en:'How to Say Dates in Spanish', type:'video', level:'A1-A2', url:'videos.html#video-fechas', kw:'fechas días meses vocabulario dates days months contar calendario' },
    { es:'El género en español: masculino y femenino', en:'Gender in Spanish: Masculine & Feminine', type:'video', level:'A1', url:'videos.html#video-genero', kw:'género masculino femenino gramática gender masculine feminine el la' },
    { es:'El género en español: casos especiales', en:'Gender in Spanish: Special Cases', type:'video', level:'A2-B1', url:'videos.html#video-genero-ii', kw:'género casos especiales masculino femenino irregular excepciones special cases gender' },
    { es:'TODAVÍA, AÚN, YA, YA NO y TODAVÍA NO', en:'Todavía, Aún, Ya, Ya No & Todavía No', type:'video', level:'A2-B2', url:'videos.html#video-ya-todavia', kw:'todavia aun ya ya no todavia no tilde still already yet no longer' },
    { es:'Preséntate en Español en 30 Segundos', en:'Introduce Yourself in Spanish in 30 Seconds', type:'video', level:'A1-A2', url:'videos.html#video-presentarte-short', kw:'presentarte llamarse ser tener vivir short introduce yourself verbos esenciales' },
    { es:'Cuándo usar "A" con el complemento directo', en:'When to Use "A" with the Direct Object', type:'video', level:'A2-B1', url:'videos.html#video-cd-prep-a-short', kw:'complemento directo preposición a personal short cd direct object' },
    { es:'El Verbo GUSTAR en Español', en:'The Verb GUSTAR in Spanish', type:'video', level:'A2-B1', url:'videos.html#video-gustar', kw:'gustar encantar molestar verbos pronombres like love indirecto me gusta' },
    { es:'Vocabulario: hablar del trabajo (Parte I)', en:'Talking About Work in Spanish (Part I)', type:'video', level:'B1', url:'videos.html#video-trabajo-1', kw:'trabajo laboral vocabulario work job professional parte 1' },
    { es:'Vocabulario: hablar del trabajo (Parte II)', en:'Talking About Work in Spanish (Part II)', type:'video', level:'B1', url:'videos.html#video-trabajo-2', kw:'trabajo laboral vocabulario work job professional parte 2' },
    { es:'Las diferencias entre RECORDAR y ACORDARSE', en:'The Differences Between RECORDAR and ACORDARSE', type:'video', level:'A2-B1', url:'videos.html#video-recordar-acordarse-short', kw:'recordar acordarse verbos memoria memory remember short diferencias' },
    { es:'DESDE · DESDE HACE · DESDE... HASTA', en:'DESDE · DESDE HACE · DESDE... HASTA', type:'video', level:'A2-B2', url:'videos.html#video-desde-short', kw:'desde desde hace hasta tiempo expresiones since for until short' },
    { es:'La palabra española que no tiene traducción: SOBREMESA', en:'The Spanish Word With No Translation: SOBREMESA', type:'video', level:'A2-B1', url:'videos.html#video-sobremesa-short', kw:'sobremesa palabra traducción short cultura mesa conversación café' },
    { es:'TARDEAR: la palabra española para un plan de tarde', en:'TARDEAR: The Spanish Word for an Afternoon Plan', type:'video', level:'A2-B1', url:'videos.html#video-tardear-short', kw:'tardear tardeo tarde tapas cañas terraza short cultura plan' },
    { es:'En el hotel: reservar, check-in y pedir lo que necesitas', en:'How to Survive in a Hotel in Spain', type:'video', level:'A2-B1', url:'videos.html#video-en-el-hotel', kw:'hotel condicional reservar check-in check-out equipaje viaje travel hospitality podría gustaría' },
    { es:'Consejos para redactar una carta formal', en:'Tips for Writing a Formal Letter', type:'video', level:'C1', url:'videos.html#video-carta-formal', kw:'carta formal dele c1 escritura escribir consejos writing formal letter tips redactar' },

    // ── PDFs GRATUITOS — GRAMÁTICA ────────────────────────────────────
    { es:'Guía completa de SER y ESTAR', en:'Complete Guide to Ser & Estar', type:'pdf', level:'A1-B1', url:'free-pdf.html#card-ser-estar', kw:'ser estar verbos gramática guía copulativos diferencia attributes states' },
    { es:'El género en español', en:'Gender in Spanish', type:'pdf', level:'A1-B1', url:'free-pdf.html#card-genero', kw:'género masculino femenino artículos gramática gender grammar articles el la un una' },
    { es:'El género en español: casos especiales', en:'Gender in Spanish: Special Cases', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-genero-ii', kw:'género casos especiales masculino femenino irregular excepciones special cases gender' },
    { es:'TODAVÍA, AÚN, YA, YA NO y TODAVÍA NO', en:'Todavía, Aún, Ya, Ya No & Todavía No', type:'pdf', level:'A2-B2', url:'free-pdf.html#card-ya-todavia', kw:'todavia aun ya ya no todavia no tilde grammar gramatica still already yet' },
    { es:'El verbo GUSTAR y verbos similares', en:'GUSTAR & Similar Verbs', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-gustar', kw:'gustar encantar molestar verbos pronombres similares like love verbs indirecto me gusta' },
    { es:'POR, PARA y DURANTE: preposiciones de tiempo', en:'Por, Para & Durante: Time Prepositions', type:'pdf', level:'B1-B2', url:'free-pdf.html#card-por-para', kw:'por para durante preposiciones tiempo gramática time prepositions diferencia for during' },
    { es:'DESDE, DESDE HACE y DURANTE', en:'Desde, Desde Hace & Durante', type:'pdf', level:'A2-B2', url:'free-pdf.html#card-desde', kw:'desde desde hace durante tiempo expresiones gramática since for ago duration cuánto tiempo llevas' },
    { es:'El CD y la preposición A', en:'The Direct Object & Preposition A', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-cd-prep-a', kw:'complemento directo preposición a CD gramática personal a direct object acusativo' },
    { es:'La carta formal: cómo escribirla', en:'The Formal Letter: How to Write It', type:'pdf', level:'C1', url:'free-pdf.html#card-carta-formal', kw:'carta formal dele c1 escritura prueba writing formal letter estructura redactar' },
    { es:'Presentarte en español', en:'Introducing Yourself in Spanish', type:'pdf', level:'A1-A2', url:'free-pdf.html#card-presentarte', kw:'presentarse llamarse ser tener vivir presentaciones introduce yourself me llamo tengo años' },
    { es:'Recordar vs Acordarse: cuándo usar cada verbo', en:'Recordar vs Acordarse: When to Use Each Verb', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-recordar-acordarse', kw:'recordar acordarse verbos memoria remember memory diferencia conjugación' },
    { es:'Verbos con preposición: ACORDARSE, CASARSE, CONFIAR, DARSE CUENTA', en:'Verbs with Prepositions: Acordarse, Casarse, Confiar, Darse Cuenta', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-verbos-preposicion', kw:'verbos con preposicion acordarse de casarse con confiar en darse cuenta de pronominales verbs prepositions' },
    { es:'Verbos con preposición: ACORDARSE, CASARSE, CONFIAR, DARSE CUENTA', en:'Verbs with Prepositions: Acordarse, Casarse, Confiar, Darse Cuenta', type:'video', level:'A2-B1', url:'videos.html#video-verbos-preposicion', kw:'verbos con preposicion acordarse de casarse con confiar en darse cuenta de pronominales verbs prepositions' },
    { es:'ESCUCHAR, ESPERAR, BUSCAR, PEDIR — sin preposición en español', en:'Listen To, Wait For, Look For, Ask For — No Preposition in Spanish', type:'video', level:'A2-B1', url:'videos.html#video-escuchar-esperar-buscar-pedir', kw:'listen to wait for look for ask for escuchar esperar buscar pedir sin preposicion calco del ingles verbos con preposicion en ingles y no en español' },
    { es:'ESCUCHAR, ESPERAR, BUSCAR, PEDIR — sin preposición en español', en:'Listen To, Wait For, Look For, Ask For — No Preposition in Spanish', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-verbos-sin-preposicion', kw:'listen to wait for look for ask for escuchar esperar buscar pedir sin preposicion calco del ingles ejercicios soluciones' },
    { es:'El pretérito indefinido irregular de ANDAR', en:'The Irregular Preterite of ANDAR', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-andar-preterito', kw:'andar anduve anduviste anduvo anduvimos anduvisteis anduvieron preterito indefinido irregular verbo ande andamos ayer past tense preterite irregular verb estar raiz uv conjugacion' },
    { es:'ANDAMOS o ANDUVIMOS: el Pretérito Irregular de ANDAR', en:'ANDAMOS or ANDUVIMOS? The Irregular Preterite of ANDAR', type:'video', level:'A2-B1', url:'videos.html#video-andar-preterito-ef', kw:'andar anduve anduviste anduvo anduvimos anduvisteis anduvieron preterito indefinido irregular verbo ande andamos ayer past tense preterite irregular verb estar short errores frecuentes error comun nativos' },
    { es:'¿"Alante" o "Adelante"? Uno de los errores más comunes del español hablado', en:'"Alante" or "Adelante"? One of the Most Common Errors in Spoken Spanish', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-adelante-ef', kw:'alante adelante palante pa\'lante hacia adelante seguir adelante sacar adelante de aqui en adelante error pronunciacion español hablado spoken mistake errores frecuentes' },
    { es:'¿"Alante" o "Adelante"? El error del español hablado', en:'"Alante" or "Adelante"? The Spoken Spanish Mistake', type:'video', level:'A2-B1', url:'videos.html#video-adelante-ef', kw:'alante adelante palante pa\'lante hacia adelante seguir adelante sacar adelante error pronunciacion español hablado spoken mistake short errores frecuentes error comun nativos' },
    { es:'¿"Espira" o "Expira"? Una sola letra... y puede ser fatal', en:'"Espira" or "Expira"? One Letter... And It Can Be Fatal', type:'video', level:'A2-B1', url:'videos.html#video-espira-expira-ef', kw:'espira expira espirar expirar respirar pronunciacion letra similar palabras confusas short errores frecuentes error comun' },
    { es:'¿"Espira" o "Expira"? La ficha del error', en:'"Espira" or "Expira"? The Common-Mistake Card', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-espira-expira', kw:'espira expira espirar expirar inspirar respirar caducar morir plazo parónimos paronimos confusas errores frecuentes error comun nativos' },
    { es:'¿"Satisfació" o "Satisfizo"? El pretérito que hace dudar hasta a los nativos', en:'"Satisfació" or "Satisfizo"? The Preterite That Fools Even Natives', type:'video', level:'A2-B1', url:'videos.html#video-satisfacer', kw:'satisfacer satisfizo satisfice satisficiste satisficimos satisficisteis satisficieron satisfacio satisfacieron hacer hizo hice hicieron preterito indefinido irregular verbo short errores frecuentes error comun nativos' },
    { es:'¿"Satisfació" o "Satisfizo"? La ficha del error', en:'"Satisfació" or "Satisfizo"? The Common-Mistake Card', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-satisfacer', kw:'satisfacer satisfizo satisfice satisficiste satisficimos satisficisteis satisficieron satisfacio satisfacieron hacer hizo hice hicieron satisfago satisfecho preterito indefinido irregular errores frecuentes error comun nativos' },
    { es:'¿"Contra más" o "Cuanto más"? El error que delata que aún no hablas un español cuidado', en:'"Contra más" or "Cuanto más"? The Mistake That Gives You Away', type:'video', level:'B1-B2', url:'videos.html#video-contra-mas', kw:'contra mas cuanto mas cuanta mas cuantos mas cuantas mas contimas contrimas cuantimas mientras mas entre mas comparativa proporcional vulgarismo error comun frecuente short' },
    { es:'¿"Contra más" o "Cuanto más"? La ficha del error', en:'"Contra más" or "Cuanto más"? The Common-Mistake Card', type:'pdf', level:'B1-B2', url:'free-pdf.html#card-contra-mas', kw:'contra mas cuanto mas cuanta mas cuantos mas cuantas mas contimas contrimas cuantimas mientras mas entre mas comparativa proporcional vulgarismo tilde acento error comun frecuente' },
    { es:'"Golazo" no es "un gol grande": el sufijo -AZO (1/4)', en:'"Golazo" Isn’t "A Big Goal": The Suffix -AZO (1/4)', type:'video', level:'B1-C1', url:'videos.html#video-azo', kw:'sufijo azo aumentativo intensificador golazo planazo fiestazo partidazo sueldazo cochazo multazo portazo aumentativos español vocabulario' },
    { es:'"Golazo" no es "un gol grande": el sufijo -AZO (1/4)', en:'"Golazo" Isn’t "A Big Goal": The Suffix -AZO (1/4)', type:'pdf', level:'B1-C1', url:'free-pdf.html#card-azo', kw:'sufijo azo aumentativo intensificador golazo planazo fiestazo partidazo sueldazo cochazo multazo portazo aumentativos español vocabulario ejercicios soluciones' },
    { es:'¿Qué significan estos gestos españoles?', en:'What Do These Spanish Gestures Mean?', type:'video', level:'A2-B1', url:'videos.html#video-gestos', kw:'gestos españoles expresiones esta a tope abarrotado dos velas caradura morro habla por los codos ojo ingles frances aleman idiomas cultura' },
    { es:'¿Qué significan estos gestos españoles? La ficha', en:'What Do These Spanish Gestures Mean? The Card', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-gestos', kw:'gestos españoles expresiones esta a tope abarrotado dos velas caradura morro habla por los codos ojo ingles frances aleman idiomas cultura ejercicios' },
    { es:'¿"A ver" o "Haber"? ¿Sabes cuándo usarlos?', en:'"A ver" or "Haber"? Do You Know When to Use Each One?', type:'video', level:'A2-B2', url:'videos.html#video-a-ver-haber', kw:'a ver haber ver ortografía homófonos suenan igual haber si a ver si va a haber haberlo dicho antes verbo preposición errores frecuentes gramática short' },
    { es:'¿"A ver" o "Haber"? La ficha', en:'"A ver" or "Haber"? The Card', type:'pdf', level:'A2-B2', url:'free-pdf.html#card-a-ver-haber', kw:'a ver haber ortografía homófonos haber si a ver si va a haber van a haber haber participio haberlo dicho antes veamos ejercicios gramática errores frecuentes' },
    { es:'¿"Nóbel" o "Nobél"? ¿Cómo lo pronuncias tú?', en:'"Nóbel" or "Nobél"? Nobel vs Novel in Spanish', type:'video', level:'B1', url:'videos.html#video-nobel', kw:'nobel nóbel nobél novel premio nobel pronunciación pronunciar palabras agudas b v escritor novel principiante plural nobeles errores frecuentes short' },
    { es:'¿"Callaos" o "Callaros"? El error del imperativo de vosotros', en:'"Callaos" or "Callaros"? The Imperative Mistake', type:'video', level:'B1', url:'videos.html#video-callaos', kw:'callaos callaros callad imperativo vosotros os la d desaparece sentaos levantaos marchaos vestios idos iros error frecuente short imperative' },
    { es:'¿"Callaos" o "Callaros"? La ficha del error', en:'"Callaos" or "Callaros"? The Common-Mistake Card', type:'pdf', level:'B1', url:'free-pdf.html#card-callaos', kw:'callaos callaros callad imperativo vosotros regular verbos os la d desaparece sentaos levantaos marchaos vestios idos iros ejercicios errores frecuentes' },
    { es:'"Portazo" no es "una puerta impresionante": el sufijo -AZO (2/4)', en:'"Portazo" Isn’t "An Impressive Door": The Suffix -AZO (2/4)', type:'video', level:'B1-C1', url:'videos.html#video-azo-golpe', kw:'sufijo azo golpe portazo codazo cabezazo puñetazo manotazo balonazo sartenazo raquetazo bastonazo mazazo aumentativos español vocabulario' },
    { es:'"Portazo" no es "una puerta impresionante": el sufijo -AZO (2/4)', en:'"Portazo" Isn’t "An Impressive Door": The Suffix -AZO (2/4)', type:'pdf', level:'B1-C1', url:'free-pdf.html#card-azo-golpe', kw:'sufijo azo golpe portazo codazo cabezazo puñetazo manotazo balonazo sartenazo raquetazo bastonazo mazazo aumentativos español vocabulario ejercicios soluciones' },
    { es:'La C que se convierte en QU: buscar → busqué (guía gratuita)', en:'Why BUSCAR becomes BUSQUÉ: C and QU in Spanish (free guide)', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-busque', from:'2026-12-12T17:25:00+01:00', kw:'buscar busque busqué buscé c qu ortografia verbos en car sacar saqué tocar toqué explicar expliqué practicar practiqué indefinido subjuntivo busques llegar llegué empezar empecé guia gratuita pdf ejercicios soluciones' },
    { es:'¿Por qué «buscar» se convierte en «busqué»? La C y la QU en español', en:'Why BUSCAR Becomes BUSQUÉ: C and QU in Spanish', type:'video', level:'A2-B1', url:'videos.html#video-busque', from:'2026-12-12T17:25:00+01:00', kw:'buscar busque busqué buscé c qu ortografia verbos acabados en car sacar saqué tocar toqué explicar expliqué practicar practiqué indefinido preterito primera persona cambio ortografico c delante de e i errores frecuentes spelling change preterite past tense' },
    { es:'¿«Buscé» o «busqué»? El error de la C y la QU', en:'"Buscé" or "busqué"? The C and QU mistake', type:'video', level:'A2', url:'videos.html#video-busque-ef', from:'2026-12-12T17:25:00+01:00', kw:'buscar busque busqué buscé c qu ortografia verbos acabados en car sacar saqué tocar toqué explicar expliqué practicar practiqué indefinido preterito primera persona cambio ortografico c delante de e i errores frecuentes spelling change preterite past tense' },
    { es:'¿Sabes por qué se «da la vuelta a la tortilla»? El origen de la expresión', en:'Why do Spanish speakers "turn the tortilla"? The origin of the expression', type:'video', level:'B1-B2', url:'videos.html#video-tortilla-origen', from:'2026-12-09T21:20:00+01:00', kw:'darle la vuelta a la tortilla dar la vuelta tortilla origen de la expresion por que se dice historia frase hecha cambiar las tornas tortilla de patatas sarten turn the tables turn things around origin of the expression renverser la situation vocabulario expresiones espanol' },
    { es:'El error con los verbos acabados en -ducir: «conducí» o «conduje»', en:'The mistake with verbs ending in -ducir: "conducí" or "conduje"?', type:'video', level:'B1-B2', url:'videos.html#video-ducir', from:'2026-12-06T12:48:00+01:00', kw:'indefinido preterito verbos en ducir conducir traducir seducir producir reducir introducir deducir conduje traduje seduje condujeron tradujeron irregulares c j raiz desinencia tres conjugaciones ar er ir tercera conjugacion regular irregular past tense irregular preterite drove translated verbos irregulares pasado' },
    { es:'Indefinido de los verbos en -ducir: conduje, traduje, seduje (guía gratuita)', en:'Spanish -DUCIR verbs in the past: conduje, traduje, seduje (free guide)', type:'pdf', level:'B1-B2', url:'free-pdf.html#card-ducir', from:'2026-12-06T12:48:00+01:00', kw:'indefinido preterito verbos en ducir conducir traducir seducir producir reducir introducir deducir conduje traduje seduje condujeron tradujeron irregulares c j raiz desinencia tres conjugaciones ar er ir tercera conjugacion regular irregular past tense irregular preterite drove translated verbos irregulares pasado ejemplos ejercicios' },
    { es:'Presente de los verbos en -ucir: conduzco, traduzco, produzco (guía gratuita)', en:'Present tense of -UCIR verbs: conduzco, traduzco, produzco (free guide)', type:'pdf', level:'B1', url:'free-pdf.html#card-ucir', from:'2026-12-16T07:15:00+01:00', kw:'presente indicativo verbos en ucir conducir traducir producir seducir reducir introducir reproducir lucir conduzco traduzco produzco seduzco reduzco introduzco luzco zc z c zc subjuntivo conduzca conduzcas irregulares raiz desinencia tres conjugaciones ar er ir tercera conjugacion regular irregular present tense irregular yo form verbs drive translate produce seduce ejemplos ejercicios' },
    { es:'¿«Traduzco» o «traduco»? El presente de los verbos en -ucir', en:'"Traduzco" or "traduco"? The present tense of -ucir verbs', type:'video', level:'B1', url:'videos.html#video-ucir', from:'2026-12-19T18:55:00+01:00', kw:'presente verbos en ucir traducir traduzco traduco conducir conduzco conduco producir produzco reducir reduzco seducir introducir lucir luzco zc z c irregulares forma yo tercera conjugacion present tense irregular yo form translate drive produce' },
    { es:'¿«Traduzco» o «traduco»? El error con los verbos en -ucir', en:'"Traduzco" or "traduco"? The present tense of -ucir verbs', type:'video', level:'B1', url:'videos.html#video-ucir-ef', from:'2026-12-19T18:55:00+01:00', kw:'presente verbos en ucir traducir traduzco traduco conducir conduzco conduco producir produzco reducir reduzco seducir introducir lucir luzco zc z c irregulares forma yo tercera conjugacion present tense irregular yo form translate drive produce' },
    { es:'¿Por qué fue, fui, vio y dio no llevan tilde? (guía gratuita)', en:'Why FUE, FUI, VIO and DIO have no accent mark (free guide)', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-fue', from:'2026-12-16T19:45:00+01:00', kw:'fue fui vio dio tilde acento monosilabos monosilabas fué fuí vió dió sin tilde una silaba diptongo diptongos ortografia acentuacion indefinido preterito ser ir ver dar de dé sé se té mí tú él tilde diacritica guion dia rio pais accent mark monosyllables diphthong spelling ejemplos ejercicios' },
    { es:'A gusto, a veces, de repente: ¡se escriben separadas! (guía gratuita)', en:'A gusto, a veces, de repente: always written apart (free guide)', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-gusto', from:'2026-12-29T16:55:00+01:00', kw:'agusto a gusto al gusto aveces a veces a vece derrepente de repente derepente juntas o separadas junto separado ortografia errores spelling written apart together' },
    { es:'«Agusto», «aveces», «derrepente»: 3 delitos ortográficos', en:'"Agusto", "aveces", "derrepente": 3 Spanish spelling crimes', type:'video', level:'A2-B1', url:'videos.html#video-gusto', from:'2026-12-29T16:55:00+01:00', kw:'agusto a gusto al gusto aveces a veces a vece derrepente de repente derepente juntas o separadas junto separado ortografia errores spelling written apart together' },
    { es:'«Agusto», «aveces», «derrepente»: 3 delitos ortográficos', en:'"Agusto", "aveces", "derrepente": 3 Spanish spelling crimes', type:'video', level:'A2-B1', url:'videos.html#video-gusto-ef', from:'2026-12-29T16:55:00+01:00', kw:'agusto a gusto al gusto aveces a veces a vece derrepente de repente derepente juntas o separadas junto separado ortografia errores spelling written apart together' },
    { es:'¿Juntas o separadas? enseguida, deprisa, arcoíris, medioambiente, Nochebuena (guía gratuita)', en:'Together or separate? Spanish spelling: enseguida, arcoíris, Nochebuena (free guide)', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-juntas', from:'2026-12-25T20:10:00+01:00', kw:'juntas o separadas junto separado ortografia enseguida en seguida deprisa de prisa arcoiris arco iris medioambiente medio ambiente medioambiental nochebuena noche buena a veces aveces de repente derrepente sin embargo sinembargo por favor porfavor o sea osea a menudo sobre todo sobretodo rae spelling one word two words rainbow environment christmas eve ejemplos ejercicios' },
    { es:'¿Enseguida o en seguida? 5 expresiones que puedes escribir juntas o separadas', en:'"Enseguida" or "en seguida"? 5 words you can write together or apart', type:'video', level:'A2-B1', url:'videos.html#video-juntas', from:'2026-12-26T16:15:00+01:00', kw:'juntas o separadas enseguida en seguida deprisa de prisa arcoiris arco iris medioambiente medio ambiente nochebuena noche buena ortografia video short spelling together apart' },
    { es:'¿Enseguida o en seguida? 5 expresiones que puedes escribir juntas o separadas', en:'"Enseguida" or "en seguida"? 5 words you can write together or apart', type:'video', level:'A2-B1', url:'videos.html#video-juntas-ef', from:'2026-12-26T16:15:00+01:00', kw:'juntas o separadas enseguida en seguida deprisa de prisa arcoiris arco iris medioambiente medio ambiente nochebuena noche buena ortografia video short spelling together apart' },
    { es:'¿«Fui» lleva tilde? Casi todos fallan aquí', en:'Does "fui" take an accent mark? Almost everyone gets it wrong', type:'video', level:'A2-B1', url:'videos.html#video-fue', from:'2026-12-16T19:55:00+01:00', kw:'fue fui vio dio tilde acento monosilabos monosilabas fué fuí vió dió sin tilde una silaba diptongo ortografia acentuacion indefinido preterito ser ir ver dar dé de sé té tú él tilde diacritica guion dia rio pais accent mark monosyllables diphthong spelling' },
    { es:'¿«Fui» lleva tilde? El error de «fué», «vió» y «dió»', en:'"Fui" with an accent? The fué, vió, dió mistake', type:'video', level:'A2', url:'videos.html#video-fue-ef', from:'2026-12-16T19:55:00+01:00', kw:'fue fui vio dio tilde acento monosilabos monosilabas fué fuí vió dió sin tilde una silaba diptongo ortografia acentuacion indefinido preterito ser ir ver dar dé de sé té tú él tilde diacritica guion dia rio pais accent mark monosyllables diphthong spelling' },
    { es:'Darle la vuelta a la tortilla: expresión en español, inglés, francés y portugués', en:'Darle la vuelta a la tortilla: The Spanish Expression Compared with English, French and Portuguese', type:'pdf', level:'B1-B2', url:'free-pdf.html#card-tortilla', from:'2026-12-04T18:00:00+01:00', kw:'darle la vuelta a la tortilla dar la vuelta tortilla volverse la tortilla darse la vuelta cambiar las tornas expresion frase hecha coloquial remontada turn the tables turn things around turn the game around renverser la situation retourner la situation la roue tourne virar o jogo dar a volta por cima espanol ingles frances portugues comparar idiomas vocabulario expresiones ejemplos dialogo' },
    { es:'Superbién, super bien o súper bien: solo una es correcta', en:'"Superbién", "super bien" or "súper bien": only one is correct', type:'video', level:'A2-B1', url:'videos.html#video-superbien', from:'2026-12-01T19:57:00+01:00', kw:'super súper superbién superbien super bien súper bien prefijo tilde acento ortografia pegado separado unido supermercado superhéroe superhéroe superrápido supersimpático superhombre intensificador errores frecuentes prefix accent mark spelling glued separate supermarket superhero ojo palabra independiente adverbio lo pasé súper voy al súper' },
    { es:'Super- y súper: ¿pegado o separado, con tilde o sin tilde?', en:'Super- and Súper: Glued or Separate, With or Without an Accent?', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-superbien', from:'2026-12-01T19:57:00+01:00', kw:'super súper superbién superbien super bien súper bien prefijo tilde acento ortografia pegado separado unido supermercado superhéroe superhéroe superrápido supersimpático superhombre intensificador errores frecuentes prefix accent mark spelling glued separate supermarket superhero ojo palabra independiente adverbio lo pasé súper voy al súper ejercicios soluciones' },
    { es:'Acentuación en español: ¿cuándo llevan tilde las palabras agudas?', en:'Accent Marks in Spanish: When Do "Aguda" Words Take a Tilde?', type:'video', level:'A2-B1', url:'videos.html#video-agudas', from:'2026-11-26T20:00:00+01:00', kw:'acentuacion tilde acento silaba silabas separar silabas tonica aguda agudas palabras agudas sofa cafe cancion reloj pared robot robots vocal n s syllable syllables stress accent mark written accent short' },
    { es:'Las sílabas y las palabras agudas: acentuación', en:'Syllables and Aguda Words: Accent Marks', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-agudas', from:'2026-11-26T20:00:00+01:00', kw:'acentuacion tilde acento silaba silabas separar silabas tonica aguda agudas palabras agudas sofa cafe cancion reloj pared robot robots vocal n s syllable syllables stress accent mark written accent ejercicios' },
    { es:'¿Por qué "examen" no lleva tilde y "exámenes" sí?', en:'Why "Examen" Has No Accent but "Exámenes" Does', type:'video', level:'A2-B1', url:'videos.html#video-examen', from:'2026-11-21T13:00:00+01:00', kw:'examen examenes exámenes tilde acento acentuacion ortografia aguda llana esdrujula resumen volumen imagen imagenes joven jovenes cancion canciones caracter exam accent mark spelling stress plural short' },
    { es:'Examen y exámenes: la tilde en el plural', en:'Examen and Exámenes: The Accent Mark in the Plural', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-examen', from:'2026-11-21T13:00:00+01:00', kw:'examen examenes exámenes tilde acento acentuacion ortografia aguda llana esdrujula resumen volumen imagen imagenes joven jovenes cancion canciones caracter exam accent mark spelling stress plural ejercicios' },
    { es:'Juego: el cazador de tildes (examen / exámenes)', en:'Game: The Accent Hunter (Examen / Exámenes)', type:'juego', level:'A2-B1', url:'juego-cazador-de-tildes.html', from:'2026-11-21T13:00:00+01:00', kw:'juego cazador tildes acento examen examenes aguda llana esdrujula plural game accent hunter' },
    { es:'¿"Muy" o "mucho"? La regla que casi nadie te explica', en:'"Muy" or "Mucho"? Very, a lot and "thank you very much" in Spanish', type:'video', level:'A2', url:'videos.html#video-muy-mucho', from:'2026-11-19T17:00:00+01:00', kw:'muy mucho mucha muchos muchas very much a lot thank you very much muchas gracias mejor peor mas menos comparativos adjetivo adverbio verbo trop beaucoup tres bien gramatica ejercicios' },
    { es:'Muy y mucho: gramática', en:'Muy and Mucho: Grammar', type:'pdf', level:'A2', url:'free-pdf.html#card-muy-mucho', from:'2026-11-19T17:00:00+01:00', kw:'muy mucho mucha muchos muchas very much a lot thank you very much muchas gracias mejor peor mas menos comparativos adjetivo adverbio verbo trop beaucoup tres bien gramatica ejercicios' },
    { es:'ALTO en español: ¿tall, high, loud o stop?', en:'ALTO in Spanish: Tall, High, Loud or Stop?', type:'video', level:'A2-B1', url:'videos.html#video-alto', from:'2026-11-14T12:00:00+01:00', kw:'alto alta altos altas tall high loud stop adjetivo adverbio interjeccion volumen altura voz alta alto el fuego dar el alto halt grand haut fort short' },
    { es:'ALTO en español: vocabulario', en:'ALTO in Spanish: Vocabulary', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-alto', from:'2026-11-14T12:00:00+01:00', kw:'alto alta altos altas tall high loud stop adjetivo adverbio interjeccion volumen altura voz alta alto el fuego dar el alto halt grand haut fort ejercicios' },
    { es:'¿"No vino nadie" o "Nadie vino"? La doble negación', en:'Double Negation in Spanish: "No vino nadie" or "Nadie vino"?', type:'video', level:'A2-B1', url:'videos.html#video-doble-negacion', from:'2026-11-11T17:00:00+01:00', kw:'doble negacion negativa no nunca nada nadie ninguno ninguna tampoco jamas ni nobody nothing never either double negative negation short' },
    { es:'La doble negación en español: gramática', en:'Double Negation in Spanish: Grammar', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-doble-negacion', from:'2026-11-11T17:00:00+01:00', kw:'doble negacion negativa no nunca nada nadie ninguno ninguna tampoco jamas ni nobody nothing never either double negative negation ejercicios' },
    { es:'Juego: el portero (la doble negación)', en:'Game: The Bouncer (Double Negation)', type:'juego', level:'A2-B1', url:'juego-doble-negacion.html', from:'2026-11-11T17:00:00+01:00', kw:'juego portero discoteca doble negacion nunca nada nadie ninguno tampoco game bouncer club' },
    { es:'¿"Feedback" o "comentarios"? 25 anglicismos en español', en:'"Feedback" or "Comentarios"? 25 Anglicisms in Spanish', type:'video', level:'A2-B2', url:'videos.html#video-anglicismos', from:'2026-11-07T16:00:00+01:00', kw:'anglicismos feedback comentarios app aplicacion outfit spoiler deadline cringe mood hashtag post anglicisms english words vocabulario redes short' },
    { es:'25 anglicismos en español: vocabulario', en:'25 Anglicisms in Spanish: Vocabulary', type:'pdf', level:'A2-B2', url:'free-pdf.html#card-anglicismos', from:'2026-11-07T16:00:00+01:00', kw:'anglicismos feedback comentarios app aplicacion outfit spoiler deadline fecha limite cringe mood hashtag etiqueta post publicacion vocabulario ejercicios' },
    { es:'«Play» en español: ¿«jugar a» o «tocar»?', en:'"Play" in Spanish: Jugar A or Tocar?', type:'video', level:'A1-A2', url:'videos.html#video-jugar', from:'2026-11-03T11:00:00+01:00', kw:'jugar a al a la a los a las tocar instrumentos deportes juegos play jouer contraccion al fútbol piano gramática short' },
    { es:'«Play» en español: ¿«jugar a» o «tocar»? La ficha', en:'"Play" in Spanish: Jugar A or Tocar? The Card', type:'pdf', level:'A1-A2', url:'free-pdf.html#card-jugar', from:'2026-11-03T11:00:00+01:00', kw:'jugar a al a la a los a las tocar instrumentos deportes juegos contraccion al play jouer ejercicios gramática' },
    { es:'Juego: el penalti (jugar a / al)', en:'Game: The Penalty Kick (Jugar a / al)', type:'juego', level:'A1-A2', url:'juego-jugar.html', from:'2026-11-03T11:00:00+01:00', kw:'juego penalti jugar tocar al a la a los a las fútbol portero gol game penalty' },
    { es:'Cómo decir que estás cansado', en:'Ways to Say You Are Tired in Spanish', type:'video', level:'A2-B2', url:'videos.html#video-cansado', from:'2026-10-24T12:00:00+02:00', kw:'estar cansado agotado exhausto hecho polvo para el arrastre estoy que no puedo mas cansancio sueño harto expresiones vocabulario short tired exhausted' },
    { es:'Cómo decir que estás cansado: vocabulario', en:'Ways to Say You Are Tired: Vocabulary', type:'pdf', level:'A2-B2', url:'free-pdf.html#card-cansado', from:'2026-10-24T12:00:00+02:00', kw:'estar cansado agotado exhausto hecho polvo para el arrastre estoy que no puedo mas cansancio sueño harto hasta las narices recargar las pilas vocabulario expresiones' },
    { es:'¿"Onceavo" o "Undécimo"? Ordinales vs. fracciones', en:'"Onceavo" or "Undécimo"? Ordinals vs. Fractions', type:'video', level:'A2-C1', url:'videos.html#video-onceavo', kw:'onceavo undecimo undécimo onceava doceavo duodecimo treceavo decimotercero decimoprimero ordinales numeros ordinales partitivos fracciones octavo puesto posicion eleventh ordinal numbers fractions error frecuente short' },
    { es:'¿"Onceavo" o "Undécimo"? La ficha del error', en:'"Onceavo" or "Undécimo"? The Common-Mistake Card', type:'pdf', level:'A2-C1', url:'free-pdf.html#card-onceavo', kw:'onceavo undecimo undécimo onceava doceavo duodecimo treceavo decimotercero decimoprimero ordinales numeros ordinales partitivos fracciones octavo puesto posicion eleventh ordinal numbers fractions error frecuente milesimo vigesimo centesimo treintavo ejercicios soluciones' },
    { es:'¿"Delante mía" o "delante de mí"? El error del posesivo', en:'"Delante mía" or "delante de mí"? The Possessive Mistake', type:'video', level:'A2-B1', url:'videos.html#video-delante-mia', kw:'delante mia delante de mi detras tuya encima suya cerca mio adverbios de lugar posesivo error frecuente comun nativos short adverb possessive mistake' },
    { es:'¿"Delante mía" o "delante de mí"? La ficha del error', en:'"Delante mía" or "delante de mí"? The Common-Mistake Card', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-delante-mia', kw:'delante mia delante de mi detras tuya encima suya debajo enfrente cerca lejos alrededor dentro adverbios de lugar posesivo pronombre tonico error frecuente comun nativos adverb possessive mistake en mi contra a mi favor' },
    { es:'Las construcciones temporales: infinitivo, indicativo o subjuntivo', en:'Temporal Connectors: Infinitive, Indicative or Subjunctive', type:'pdf', level:'B2', url:'free-pdf.html#card-conectores', kw:'conectores temporales infinitivo indicativo subjuntivo antes de que en cuanto mientras hasta que' },
    { es:'En el hotel: el condicional en situaciones reales', en:'At the Hotel: The Conditional Tense in Real Situations', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-en-el-hotel-grammar', kw:'hotel condicional gramática conditional hospitality peticiones educadas' },
    { es:'Las fechas: SER vs ESTAR + preposiciones', en:'Dates: SER vs ESTAR + Prepositions', type:'pdf', level:'A1-A2', url:'free-pdf.html#card-fechas-grammar', kw:'fechas ser estar preposiciones de en a gramática dates prepositions' },

    // ── PDFs GRATUITOS — VOCABULARIO ─────────────────────────────────
    { es:'Las profesiones: Masculino y Femenino', en:'Professions: Masculine & Feminine', type:'pdf', level:'B1-B2', url:'free-pdf.html#card-profesiones', kw:'profesiones trabajo masculino femenino vocabulario jobs professions gender masculine feminine médico abogado' },
    { es:'Hablemos del mundo laboral', en:"Let's Talk About Work", type:'pdf', level:'B1-B2', url:'free-pdf.html#card-mundo-laboral', kw:'trabajo laboral mundo profesional vocabulario expresiones work jobs professional employment entrevista empresa' },
    { es:'VER, MIRAR y OBSERVAR', en:'Ver, Mirar & Observar', type:'pdf', level:'B1', url:'free-pdf.html#card-ver-mirar', kw:'ver mirar observar vocabulario verbos diferencia see look watch observe sinónimos' },
    { es:'La sobremesa: tradición y vocabulario de conversación', en:'Table Talk: Tradition and Conversation Vocabulary', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-sobremesa', kw:'sobremesa tradición vocabulario conversación mesa café cultura table talk' },
    { es:'Tardear: el plan de tarde español', en:'Tardear: The Spanish Afternoon Plan', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-tardear', kw:'tardear tardeo tarde tapas cañas terraza plan cultura afternoon' },
    { es:'Expresiones coloquiales con el verbo PONER', en:'Colloquial Expressions with PONER', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-poner', kw:'poner ponerse expresiones pilas botas mesa nervios pronombre verbo' },
    { es:'NOCHE: una palabra con familia', en:'NOCHE: A Word Family', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-noche', kw:'noche medianoche trasnochar anochecer nocturno noctambulo nochevieja anoche pernoctar family word' },
    { es:'MEDIANOCHE, TRASNOCHAR, ANOCHECER, NOCTURNO, NOCHEVIEJA — palabras de NOCHE', en:'MEDIANOCHE, TRASNOCHAR, ANOCHECER, NOCTURNO, NOCHEVIEJA — Words from NOCHE', type:'video', level:'A2-B1', url:'videos.html#video-noche', kw:'noche medianoche trasnochar anochecer nocturno noctambulo nochevieja anoche pernoctar' },
    { es:'En el hotel: vocabulario de situaciones cotidianas', en:'At the Hotel: Everyday Situations Vocabulary', type:'pdf', level:'A2-B1', url:'free-pdf.html#card-en-el-hotel-vocab', kw:'hotel vocabulario check-in servicio habitación reserva viaje hotel vocabulary' },
    { es:'Las fechas en español', en:'Dates in Spanish', type:'pdf', level:'A1-A2', url:'free-pdf.html#card-fechas', kw:'fechas días meses estaciones vocabulario dates days months seasons calendario' },

    // ── PDFs GRATUITOS — PRONUNCIACIÓN ───────────────────────────────
    { es:'El sonido R en español', en:'The R Sound in Spanish', type:'pdf', level:'A1-A2', url:'free-pdf.html#card-sonido-r', kw:'r sonido pronunciación rr sound pronunciation consonante vibrante cómo pronunciar' },

    // ── EXÁMENES DELE ─────────────────────────────────────────────────
    { es:'Examen de Práctica DELE A1', en:'DELE A1 Practice Exam', type:'dele', level:'A1', url:'dele.html#a1', kw:'dele a1 examen práctica descarga pdf practice exam principiante' },
    { es:'Examen de Práctica DELE A2', en:'DELE A2 Practice Exam', type:'dele', level:'A2', url:'dele.html#a2', kw:'dele a2 examen práctica descarga pdf practice exam elemental' },
    { es:'Examen de Práctica DELE B1', en:'DELE B1 Practice Exam', type:'dele', level:'B1', url:'dele.html#b1', kw:'dele b1 examen práctica descarga pdf practice exam intermedio' },
    { es:'Examen de Práctica DELE B2', en:'DELE B2 Practice Exam', type:'dele', level:'B2', url:'dele.html#b2', kw:'dele b2 examen práctica descarga pdf practice exam avanzado' },
    { es:'Examen de Práctica DELE C1', en:'DELE C1 Practice Exam', type:'dele', level:'C1', url:'dele.html#c1', kw:'dele c1 examen práctica descarga pdf practice exam superior' },
    { es:'Examen de Práctica DELE C2', en:'DELE C2 Practice Exam', type:'dele', level:'C2', url:'dele.html#c2', kw:'dele c2 examen práctica descarga pdf practice exam maestría' },
    { es:'Modelos de examen, fechas 2027 y simulacros DELE', en:'DELE Exam Models, 2027 Dates & Mock Exams', type:'dele', level:'A1-C2', url:'dele-modelos.html', kw:'dele modelos examen fechas convocatorias 2027 inscripción plazo calendario simulacro calculadora nota apto contador palabras cronómetro oral exam dates registration deadline mock' },
    { es:'Guía práctica del DELE: ¿DELE o SIELE?, inscripción y resultados', en:'Practical DELE guide: DELE or SIELE, registration and results', type:'dele', level:'A1-C2', url:'guia-dele.html', kw:'dele siele diferencias cuál elegir nacionalidad ccse inscripción inscribirse precio documentos anular devolución cambio notas resultados cuándo salen certificado diploma apto no apto revisión registration results refund certificate citizenship' },
    { es:'Simulacro DELE A1 interactivo', en:'Interactive DELE A1 Mock Exam', type:'dele', level:'A1', url:'simulacro-dele-a1.html', kw:'simulacro dele a1 examen online interactivo cronometrado corrección automática acceso inicial mock exam timed online test' },
    { es:'Simulacro DELE A2 interactivo', en:'Interactive DELE A2 Mock Exam', type:'dele', level:'A2', url:'simulacro-dele-a2.html', kw:'simulacro dele a2 examen online interactivo cronometrado corrección automática plataforma elemental mock exam timed online test' },
    { es:'Simulacro DELE B1 interactivo', en:'Interactive DELE B1 Mock Exam', type:'dele', level:'B1', url:'simulacro-dele-b1.html', kw:'simulacro dele b1 examen online interactivo cronometrado corrección automática mock exam timed online test' },
    { es:'El correo del DELE B1, paso a paso', en:'The DELE B1 email, step by step', type:'dele', level:'B1', url:'correo-dele-b1.html', kw:'correo carta email dele b1 expresión escrita escribir redactar tarea 1 prueba 3 tú usted saludo despedida conectores chuleta writing letter cheat sheet' },
    { es:'Simulacro DELE B2 interactivo', en:'Interactive DELE B2 Mock Exam', type:'dele', level:'B2', url:'simulacro-dele-b2.html', kw:'simulacro dele b2 examen online interactivo cronometrado corrección automática avanzado mock exam timed online test' },
    { es:'Simulacro DELE C1 interactivo', en:'Interactive DELE C1 Mock Exam', type:'dele', level:'C1', url:'simulacro-dele-c1.html', kw:'simulacro dele c1 examen online interactivo cronometrado corrección automática dominio operativo eficaz mock exam timed online test' },
    { es:'Simulacro DELE C2 interactivo', en:'Interactive DELE C2 Mock Exam', type:'dele', level:'C2', url:'simulacro-dele-c2.html', kw:'simulacro dele c2 examen online interactivo cronometrado corrección automática maestría mock exam timed online test' },

    // ── CULTURA ───────────────────────────────────────────────────────
    { es:'Cultura Española', en:'Spanish Culture', type:'cultura', level:'', url:'culture.html', kw:'cultura españa literatura fiestas arte culture spain cinema art literature historia fiestas' },
    { es:'Patria — Guía de Lectura', en:'Patria — Reading Guide', type:'cultura', level:'B2-C2', url:'patria-reading-guide.html', kw:'patria novela lectura literatura aramburu reading guide novel basque vasco eta guía' },
    { es:'Patria, de Fernando Aramburu', en:'Patria, by Fernando Aramburu', type:'cultura', level:'B2-C1', url:'culture.html#literatura', kw:'patria aramburu novela memoria silencio terrorismo país vasco literatura video short' },
    { es:'Patria — Guía Completa en Vídeo', en:'Patria — Full Video Guide', type:'cultura', level:'B2-C1', url:'culture.html#literatura', kw:'patria aramburu novela vídeo completo largo temas vocabulario contexto cultural' },
    { es:'San Fermín en Español', en:'San Fermín in Spanish', type:'cultura', level:'B1-B2', url:'sanfermines.html', kw:'san fermín sanfermines pamplona encierros toros fiestas festival vocabulario' },

    // ── JUEGOS ────────────────────────────────────────────────────────
    { es:'Juego: ¿Ser o Estar?', en:'Game: Ser or Estar?', type:'juego', level:'A1-B1', url:'juego-ser-estar.html', kw:'juego ser estar game practice interactivo interactive practicar ejercicio' },
    { es:'Juego: preséntate en español', en:'Game: Introduce Yourself', type:'juego', level:'A1-A2', url:'juego-presentarte.html', kw:'juego presentarte llamarse tener vivir game introduce yourself' },
    { es:'Juego: atrapa la concordancia (GUSTAR)', en:'Game: Catch the Agreement (GUSTAR)', type:'juego', level:'A2-B1', url:'juego-gustar.html', kw:'juego gustar concordancia game catch agreement pronombres' },
    { es:'Juego: el carrete de la concordancia (género)', en:'Game: The Agreement Reel (Gender)', type:'juego', level:'A1-B1', url:'juego-genero.html', kw:'juego género concordancia carrete game gender reel masculino femenino' },
    { es:'Juego: la moneda del género (género II)', en:'Game: The Gender Coin (Gender II)', type:'juego', level:'A2-B1', url:'juego-genero-ii.html', kw:'juego género moneda casos especiales game gender coin' },
    { es:'Juego: la cinta del CD', en:'Game: The Direct Object Conveyor', type:'juego', level:'A2-B1', url:'juego-cd-prep-a.html', kw:'juego complemento directo preposición a cinta game direct object conveyor' },
    { es:'Juego: la línea del tiempo (DESDE)', en:'Game: The Timeline (Desde)', type:'juego', level:'A2-B2', url:'juego-desde.html', kw:'juego desde desde hace durante línea tiempo game timeline' },
    { es:'Juego: la diana de las preposiciones (POR/PARA)', en:'Game: The Preposition Dartboard (Por/Para)', type:'juego', level:'B1-B2', url:'juego-por-para.html', kw:'juego por para durante diana preposiciones game dartboard' },
    { es:'Juego: el ascensor de las profesiones', en:'Game: The Profession Elevator', type:'juego', level:'B1-B2', url:'juego-profesiones.html', kw:'juego profesiones ascensor género game profession elevator masculino femenino' },
    { es:'Juego: el objetivo de la cámara (VER/MIRAR/OBSERVAR)', en:'Game: The Camera Lens (Ver/Mirar/Observar)', type:'juego', level:'B1', url:'juego-ver-mirar.html', kw:'juego ver mirar observar cámara game camera lens' },
    { es:'Juego: preséntate en tu trabajo', en:'Game: Introduce Yourself at Work', type:'juego', level:'B1-B2', url:'juego-mundo-laboral.html', kw:'juego trabajo laboral ponchadora game work time clock ser trabajar dedicarse' },
    { es:'Juego: el vibrómetro (sonido R)', en:'Game: The Vibration Meter (R Sound)', type:'juego', level:'A1-A2', url:'juego-sonido-r.html', kw:'juego sonido r rr vibrómetro pronunciación game vibration meter' },
    { es:'Juego: el cambio de vías (conectores)', en:'Game: The Track Switch (Connectors)', type:'juego', level:'B2', url:'juego-conectores.html', kw:'juego conectores temporales vías tren game track switch infinitivo subjuntivo' },
    { es:'Juego: la puerta del hotel', en:'Game: The Hotel Room Door', type:'juego', level:'A2-B1', url:'juego-en-el-hotel.html', kw:'juego hotel puerta llave game door key recepción check-in' },
    { es:'Juego: el calendario de las fechas', en:'Game: The Dates Calendar', type:'juego', level:'A1-A2', url:'juego-fechas.html', kw:'juego fechas calendario game dates calendar ser estar de en a días meses' },
    { es:'Juego: el panel de la estación (a ver / haber)', en:'Game: The Station Board (A ver / Haber)', type:'juego', level:'A2-B2', url:'juego-a-ver-haber.html', kw:'juego a ver haber ortografía panel estación tren letras gramática game spelling' },
  ];

  var TYPE_META = {
    video:   { label:'Vídeos',         labelEn:'Videos',    color:'#121117' },
    pdf:     { label:'PDFs gratuitos', labelEn:'Free PDFs', color:'#D4920A' },
    dele:    { label:'DELE',           labelEn:'DELE',      color:'#C8102E' },
    cultura: { label:'Cultura',        labelEn:'Culture',   color:'#3DDABE' },
    juego:   { label:'Juegos',         labelEn:'Games',     color:'#7C5CBF' },
  };

  function normalize(str) {
    return str.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }

  function wordMatch(haystack, qw) {
    var re = new RegExp('(?:^|[^a-z])' + qw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    return re.test(haystack);
  }

  function doSearch(query) {
    if (!query || query.length < 2) return [];
    var qWords = normalize(query).split(/\s+/).filter(function(w){ return w.length > 1; });
    var scored = [];
    INDEX.forEach(function (item) {
      if (item.from && Date.parse(item.from) > Date.now()) return;   // scheduled item, not published yet
      var haystack = normalize(item.es + ' ' + item.en + ' ' + item.kw + ' ' + item.level);
      var allMatch = qWords.every(function(qw) {
        return wordMatch(haystack, qw);
      });
      if (!allMatch) return;
      var score = 0;
      var titleNorm = normalize(item.es + ' ' + item.en);
      qWords.forEach(function(qw) {
        if (titleNorm.indexOf(qw) !== -1) score += 10;
        else score += 4;
      });
      scored.push({ item: item, score: score });
    });
    scored.sort(function(a, b){ return b.score - a.score; });
    return scored.slice(0, 10).map(function(s){ return s.item; });
  }

  function isEs() {
    return !!document.querySelector('.lang-btn.active[data-lang="es"]');
  }

  function renderResults(results, query) {
    var container = document.getElementById('searchResults');
    if (!container) return;
    if (!results.length) {
      container.innerHTML = '<div class="sr-empty">Sin resultados para "<b>' + query + '</b>"</div>';
      container.style.display = 'block';
      return;
    }
    var es = isEs();
    var groups = {}, order = [];
    results.forEach(function (r) {
      if (!groups[r.type]) { groups[r.type] = []; order.push(r.type); }
      groups[r.type].push(r);
    });
    var html = order.map(function (type) {
      var m = TYPE_META[type] || TYPE_META.video;
      var groupLabel = es ? m.label : m.labelEn;
      var items = groups[type].map(function (r) {
        var title = es ? r.es : r.en;
        return '<a class="sr-item" href="' + r.url + '">'
          + '<span class="sr-dot" style="background:' + m.color + '"></span>'
          + '<span class="sr-name">' + title + '</span>'
          + (r.level ? '<span class="sr-lvl">' + r.level + '</span>' : '')
          + '</a>';
      }).join('');
      return '<div class="sr-group">'
        + '<div class="sr-group-hd" style="color:' + m.color + '">' + groupLabel + '</div>'
        + items + '</div>';
    }).join('');
    container.innerHTML = html;
    container.style.display = 'block';
  }

  function init() {
    var input = document.getElementById('searchInput');
    var results = document.getElementById('searchResults');
    if (!input || !results) return;

    input.addEventListener('input', function () {
      var q = this.value.trim();
      if (q.length < 2) { results.style.display = 'none'; return; }
      renderResults(doSearch(q), q);
    });

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { results.style.display = 'none'; input.blur(); }
      if (e.key === 'Enter') {
        var first = results.querySelector('.sr-item');
        if (first) { window.location.href = first.getAttribute('href'); }
      }
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('#headerSearch')) results.style.display = 'none';
    });
  }

  function revealHash() {
    var hash = window.location.hash.slice(1);
    if (!hash) return;
    var target = document.getElementById(hash);
    if (!target) return;
    var revealed = false;
    var el = target.parentElement;
    while (el && el !== document.body) {
      if (el.style.display === 'none') { el.style.display = 'block'; revealed = true; }
      el = el.parentElement;
    }
    if (target.style.display === 'none') { target.style.display = 'block'; revealed = true; }
    if (revealed) {
      setTimeout(function () {
        // A tall block (e.g. a whole category like #acentuacion) can't be centred: on phones that
        // scrolled past its heading. Show its top just under the header instead.
        if (target.getBoundingClientRect().height > window.innerHeight * 0.6) {
          var y = target.getBoundingClientRect().top + window.pageYOffset - 100;
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        } else {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 120);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { init(); revealHash(); });
  } else {
    init();
    revealHash();
  }
  window.addEventListener('hashchange', revealHash);
})();

/* Items marked data-reveal-from (menu links, blocks…) stay hidden until that moment. */
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-reveal-from]').forEach(function (e) {
    if (Date.parse(e.getAttribute('data-reveal-from')) <= Date.now()) { e.style.display = ''; e.removeAttribute('data-reveal-from'); }
  });
});
