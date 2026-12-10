# -*- coding: utf-8 -*-
"""Contenido corregido (formato oficial) del Examen de Práctica DELE B2 de Mercedes.
Se usa para el PDF y se vuelca a JSON para el simulacro web."""

# ── PRUEBA 1 · TAREA 1 (1-6): texto + 6 preguntas a/b/c ──
T1_TITLE = "El arte de la negociación: entre la estrategia y la psicología"
T1_TEXT = [
 "Negociar es una habilidad tan antigua como la humanidad y tan compleja como el propio comportamiento humano. Desde las negociaciones diplomáticas entre potencias mundiales hasta el regateo en un mercado popular, la negociación está presente en todos los ámbitos de la vida social. Sin embargo, la investigación sistemática sobre sus mecanismos psicológicos es relativamente reciente.",
 "Los trabajos pioneros de Roger Fisher y William Ury, recogidos en su influyente libro <i>Getting to Yes</i>, popularizaron el concepto de «negociación basada en principios»: un enfoque que propone separar a las personas del problema, centrarse en los intereses y no en las posiciones, y buscar opciones de beneficio mutuo. Este modelo superó al tradicional de suma cero, en el que la ganancia de una parte implica necesariamente la pérdida de la otra.",
 "No obstante, la psicología conductual ha demostrado que los negociadores raramente actúan de forma racional. Los sesgos cognitivos —el efecto de anclaje, la aversión a las pérdidas o el exceso de confianza— distorsionan el juicio incluso de profesionales experimentados. El premio Nobel Daniel Kahneman mostró cómo el precio inicial mencionado en una negociación funciona como ancla psicológica que influye en todas las ofertas posteriores, independientemente de su relevancia real.",
 "En los últimos años, la inteligencia artificial empieza a participar como asistente o incluso como agente negociador en transacciones comerciales complejas. Algunos sistemas algorítmicos han demostrado superar a negociadores humanos en entornos controlados, aunque los expertos señalan que la dimensión relacional y empática de la negociación sigue siendo una prerrogativa humana difícilmente replicable.",
]
# [n, pregunta, [a,b,c], correcta]
T1_ITEMS = [
 [1, "¿Qué caracteriza al modelo de «negociación basada en principios»?", ["Propone centrarse en los intereses, no en las posiciones.", "Solo busca el beneficio de una de las partes.", "Ignora los aspectos psicológicos."], "a"],
 [2, "¿Qué papel tiene el precio inicial según Kahneman?", ["Determina siempre el resultado final.", "Solo influye en negociadores sin experiencia.", "Actúa como referencia psicológica que condiciona las ofertas posteriores."], "c"],
 [3, "¿Qué critica hace el texto al modelo de «suma cero»?", ["Es demasiado complejo para la práctica.", "Asume que el beneficio de uno implica la pérdida del otro.", "No tiene en cuenta los factores emocionales."], "b"],
 [4, "¿Cuál es la postura del texto sobre la IA en la negociación?", ["La IA superará definitivamente a los humanos en todos los aspectos.", "Los expertos descartan el uso de la IA en negociaciones reales.", "La IA puede ser eficaz, pero la dimensión humana es difícil de reproducir."], "c"],
 [5, "¿Cuál es la idea principal del tercer párrafo?", ["Los sesgos cognitivos afectan a la toma de decisiones incluso en expertos.", "Los negociadores profesionales siempre actúan racionalmente.", "La psicología conductual ha resuelto los problemas de la negociación."], "a"],
 [6, "La expresión «suma cero» hace referencia a…", ["una negociación en la que nadie gana.", "un modelo donde lo que gana uno lo pierde el otro.", "un acuerdo comercial de tipo matemático."], "b"],
]

# ── TAREA 2 (7-16): 4 textos A-D, 10 enunciados ──
T2_TEXTS = [
 ["A", "La paradoja de la atención digital", "Los dispositivos inteligentes, diseñados para aumentar nuestra productividad, se han convertido paradójicamente en uno de los principales obstáculos para la concentración. Investigadores del MIT han demostrado que la simple presencia visible de un teléfono móvil —aunque esté apagado— reduce significativamente la capacidad cognitiva disponible para tareas complejas. La economía de la atención, término acuñado por Herbert Simon, nunca fue más pertinente que en la era de las notificaciones perpetuas y los algoritmos de recomendación diseñados para maximizar el tiempo en pantalla."],
 ["B", "Impresión 3D: democratizando la fabricación", "La impresión tridimensional ha evolucionado desde una herramienta de prototipado exclusiva de grandes empresas hasta una tecnología accesible a pequeños talleres y particulares. Su aplicación en medicina ha resultado especialmente revolucionaria: prótesis personalizadas, modelos anatómicos para planificar operaciones e incluso tejidos orgánicos impresos están transformando la práctica clínica. Sin embargo, los expertos advierten de los riesgos derivados de la impresión sin control de armas y otros objetos potencialmente peligrosos, lo que plantea nuevos dilemas regulatorios."],
 ["C", "El resurgimiento de lo analógico", "En plena era digital, asistimos a un fenómeno aparentemente contradictorio: la recuperación masiva de formatos analógicos. Las ventas de discos de vinilo superaron a las de CD por primera vez desde los años ochenta. Las cámaras de carrete experimentan un renacimiento entre las generaciones más jóvenes. Las librerías físicas resisten frente al dominio del comercio electrónico. Los analistas culturales interpretan este fenómeno como una reacción ante la saturación digital: la búsqueda de experiencias táctiles, imperfectas y genuinas en un mundo de copias perfectas."],
 ["D", "Inteligencia artificial y creatividad artística", "El debate sobre si las inteligencias artificiales generativas pueden crear arte «verdadero» ha sacudido los fundamentos de la teoría estética. Algunos sistemas producen imágenes que muchos consideran estéticamente valiosas, pero ¿existe intención, emoción o conciencia detrás de esos resultados? Los filósofos del arte defienden que la creatividad genuina requiere experiencia subjetiva. Los defensores de la IA argumentan que el resultado importa más que el proceso. El mercado del arte, mientras tanto, ya ha empezado a poner precio a obras generadas por IA."],
]
T2_ITEMS = [
 [7,  "Se cita a un autor que acuñó un término.", "A"],
 [8,  "Se habla de un ámbito sanitario en el que una tecnología ha supuesto un gran avance.", "B"],
 [9,  "Se dice que los jóvenes se interesan por una tecnología antigua.", "C"],
 [10, "Se afirma que un objeto puede perjudicarnos incluso cuando no está en funcionamiento.", "A"],
 [11, "Se plantea si detrás de una obra hay sentimientos o intenciones.", "D"],
 [12, "Se alude a la necesidad de nuevas normas para controlar un uso peligroso.", "B"],
 [13, "Se menciona que unas ventas han superado a otras por primera vez en décadas.", "C"],
 [14, "Se dice que este tipo de producciones ya tiene valor comercial.", "D"],
 [15, "Se critica que ciertos sistemas estén pensados para retenernos ante la pantalla.", "A"],
 [16, "Se interpreta un fenómeno como respuesta al exceso de tecnología.", "C"],
]

# ── TAREA 3 (17-22): texto con 6 huecos, 8 fragmentos (2 sobran) ──
T3_TITLE = "¿Por qué dormimos mal?"
# Párrafos; los números son los huecos
T3_TEXT = [
 "¿Por qué dormimos mal? La ciencia tiene cada vez más respuestas a esta pregunta, que afecta a casi un tercio de la población mundial. El sueño, considerado durante siglos un simple estado de inactividad, se revela como un proceso biológico de enorme complejidad. (17)",
 "Uno de los grandes descubrimientos de las últimas décadas es la función del sistema glinfático, que durante el sueño profundo elimina del cerebro los residuos acumulados durante el día, incluidas proteínas asociadas al alzhéimer. (18)",
 "(19) La luz artificial, en particular la que emiten esas pantallas, interfiere con la producción de melatonina, la hormona que regula el ciclo sueño-vigilia. Por eso los expertos recomiendan apagar los dispositivos al menos una hora antes de acostarse.",
 "La industria del sueño ha respondido con una avalancha de productos: colchones inteligentes, aplicaciones que miden el descanso, suplementos de melatonina… Su eficacia varía mucho, y numerosos especialistas alertan del riesgo de tratar como un problema médico lo que en muchos casos son simples hábitos inadecuados. (20)",
 "Lo que sí está claro es que la falta crónica de sueño tiene consecuencias que van mucho más allá del cansancio: aumenta el riesgo cardiovascular, deteriora la memoria, debilita el sistema inmunitario y agrava los trastornos del estado de ánimo. (21)",
 "En definitiva, el sueño no es un lujo ni un tiempo muerto, sino una necesidad fisiológica de primer orden, y las sociedades que empiezan a tomárselo en serio van en la dirección correcta. (22)",
]
T3_FRAGS = [
 ["a", "En algunos países nórdicos, por ejemplo, ya se debate incluir el derecho a un descanso suficiente en la legislación laboral."],
 ["b", "Por su parte, durante la fase REM el cerebro procesa las emociones y consolida la memoria, lo que explica por qué una mala noche afecta a nuestra capacidad de aprendizaje."],
 ["c", "Además, conviene recordar que no todo el mundo necesita dormir exactamente ocho horas: existe una variabilidad genética considerable."],
 ["d", "Los principales enemigos del descanso son la ansiedad, el estrés y algunos malos hábitos, como usar el móvil o el ordenador justo antes de dormir."],
 ["e", "En Japón, quedarse dormido en lugares públicos es una práctica socialmente aceptada que refleja el agotamiento de muchos trabajadores."],
 ["f", "Los investigadores han identificado varias fases del sueño, cada una con funciones específicas para la recuperación física y mental del organismo."],
 ["g", "Por eso, algunas campañas de salud pública ya comparan el sueño con la alimentación o el ejercicio, y buscan acabar con la imagen de quien duerme mucho como alguien perezoso."],
 ["h", "El café y el té se consumen en todo el mundo desde hace siglos y forman parte de muchas tradiciones culturales."],
]
T3_KEY = {17: "f", 18: "b", 19: "d", 20: "c", 21: "g", 22: "a"}

# ── TAREA 4 (23-36): texto con 14 huecos, opciones a/b/c ──
T4_TITLE = "La economía circular: ¿moda o necesidad?"
T4_TEXT = [
 "La llamada «economía circular» propone un modelo de producción y consumo que (23) con la lógica lineal de «fabricar, usar y tirar». En lugar de desechar los productos al final de su vida útil, este modelo persigue que los materiales (24) en el ciclo productivo el mayor tiempo posible. Sus defensores argumentan que podría (25) la dependencia de materias primas y los residuos. Algunas empresas pioneras han demostrado que es posible diseñar productos que se reparen, se reutilicen y se reciclen sin (26) calidad.",
 "(27) ejemplo, una conocida marca de muebles ya ofrece a sus clientes recomprar los artículos usados (28) repararlos y venderlos de nuevo. Otras compañías alquilan sus productos en lugar de venderlos, de modo que la empresa sigue siendo responsable de ellos (29) termina su vida útil.",
 "Los escépticos, sin embargo, señalan que el cambio de modelo requiere enormes inversiones y que los consumidores no siempre están (30) a cambiar sus hábitos. (31) las encuestas, la mayoría de los ciudadanos apoya el reciclaje, pero pocos pagarían más por un producto reparado. Además, si no (32) una normativa común en toda Europa, las empresas que apuesten por este modelo perderán competitividad.",
 "La regulación, por tanto, es clave: sin incentivos fiscales adecuados, las empresas difícilmente (33) este tipo de transición. Es necesario que los gobiernos (34) ejemplo con la compra pública de productos reciclados y que los ciudadanos (35) en cuenta el impacto de cada compra. Solo así la economía circular dejará de ser una promesa para convertirse en una realidad (36) todos.",
]
T4_ITEMS = [
 [23, ["sale", "rompe", "aparta"], "b"],
 [24, ["permanezcan", "permanecen", "permanecerán"], "a"],
 [25, ["reduciendo", "reduzca", "reducir"], "c"],
 [26, ["perder", "perdiendo", "pierdan"], "a"],
 [27, ["Para", "Por", "Sin"], "b"],
 [28, ["por", "de", "para"], "c"],
 [29, ["hasta que", "desde que", "mientras"], "a"],
 [30, ["contentos", "dispuestos", "seguros"], "b"],
 [31, ["Sobre", "Desde", "Según"], "c"],
 [32, ["existe", "exista", "existiera"], "a"],
 [33, ["acometer", "acometerían", "acometido"], "b"],
 [34, ["dan", "darán", "den"], "c"],
 [35, ["tengan", "tienen", "tuvieran"], "a"],
 [36, ["por", "para", "a"], "b"],
]

# ── PRUEBA 3 ──
W1_PROMPT = "Has participado durante tres meses en un programa de intercambio cultural en otro país. La organización que lo coordina te pide que escribas un informe sobre tu experiencia. Usa un registro formal y una estructura clara, con párrafos diferenciados."
W1_POINTS = ["una introducción breve que explique el contexto del intercambio;", "los aspectos más positivos de la experiencia (al menos dos);", "las dificultades que encontraste y cómo las superaste;", "recomendaciones concretas para mejorar el programa;", "una conclusión que valore el impacto en tu desarrollo personal."]
W2_OPT1_PROMPT = "Un periódico digital convoca un concurso de artículos de opinión sobre este tema: «El auge de la inteligencia artificial amenaza a los trabajos creativos. ¿Debemos regular su uso en ámbitos como el arte, la música o la literatura?». Escribe tu artículo con un título atractivo y un registro periodístico apropiado."
W2_OPT1_POINTS = ["presentar una tesis clara desde el principio;", "desarrollar al menos dos argumentos sólidos que apoyen tu posición;", "reconocer y refutar el punto de vista contrario;", "concluir con una propuesta o una reflexión original."]
W2_OPT2_PROMPT = "Una revista cultural en español prepara un número especial titulado «La obra que me cambió la forma de ver el mundo» y pide a sus lectores que envíen una reseña. Escribe una reseña sobre un libro, una película o una serie que te haya impactado."
W2_OPT2_POINTS = ["presentar la obra (título, autor o director, género) y resumir brevemente su argumento;", "valorar sus puntos fuertes y, si los tiene, sus puntos débiles;", "explicar por qué te impactó y qué cambió en tu manera de pensar;", "recomendarla (o no) a los lectores de la revista, justificando tu opinión."]
