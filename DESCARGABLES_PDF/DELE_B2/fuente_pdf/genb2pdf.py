# -*- coding: utf-8 -*-
"""Regenera EXAMEN_PRACTICA_DELE_B2.pdf en formato oficial (mismo diseño dorado).
Uso: python genb2pdf.py <pdf_original> <foto.jpg> <pdf_salida>
Conserva sin cambios las páginas de la Prueba 2 (índices 9-13 del original)."""
import sys, os, io
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import b2content as C
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.units import mm
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_JUSTIFY, TA_CENTER, TA_LEFT
from reportlab.platypus import (BaseDocTemplate, Frame, PageTemplate, Paragraph, Spacer, Table, TableStyle,
                                PageBreak, KeepTogether, Image, CondPageBreak)
from pypdf import PdfReader, PdfWriter

SRC, FOTO, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
GOLD = colors.HexColor('#D4920A'); GREY = colors.HexColor('#444444'); LIGHT = colors.HexColor('#F5F5F5')
LINE = colors.HexColor('#DDDDDD'); MUTED = colors.HexColor('#888888')
W, H = A4; LM = 68; RM = 68; CW = W - LM - RM

st = lambda name, **k: ParagraphStyle(name, fontName=k.pop('font', 'Helvetica'), fontSize=k.pop('size', 10.5), leading=k.pop('leading', 15), **k)
BODY = st('body', alignment=TA_JUSTIFY)
INSTR = st('instr', size=10, leading=14, textColor=GREY, alignment=TA_JUSTIFY)
BOLD = st('bold', font='Helvetica-Bold')
QST = st('q', size=10, leading=13.5)
OPT = st('opt', size=10, leading=13, leftIndent=14)
SMALL = st('small', size=9, leading=12, textColor=GREY)
WHITE_B = st('wb', font='Helvetica-Bold', size=11, leading=13, textColor=colors.white)
WHITE_S = st('ws', font='Helvetica-Bold', size=10, leading=12, textColor=colors.white, alignment=2)
CELL = st('cell', size=10, leading=13)
CELLB = st('cellb', font='Helvetica-Bold', size=10, leading=13)

def prueba_banner(n, title, meta):
    t = Table([[Paragraph(f'PRUEBA {n}', WHITE_B), Paragraph(title, WHITE_B), Paragraph(meta, WHITE_S)]],
              colWidths=[95, CW - 95 - 140, 140], rowHeights=[28])
    t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), GOLD), ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
                           ('LEFTPADDING', (0, 0), (-1, -1), 10)]))
    return t

def tarea_header(n, title):
    t = Table([[Paragraph(f'TAREA<br/>{n}', st('tn', font='Helvetica-Bold', size=10, leading=12, textColor=colors.white)),
                Paragraph(title, st('tt', font='Helvetica-Bold', size=10, leading=12))]], colWidths=[50, CW - 50], rowHeights=[34])
    t.setStyle(TableStyle([('BACKGROUND', (0, 0), (0, 0), GOLD), ('BACKGROUND', (1, 0), (1, 0), LIGHT),
                           ('BOX', (0, 0), (-1, -1), 0.5, LINE), ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
                           ('LEFTPADDING', (0, 0), (-1, -1), 8)]))
    return t

def mc(n, q, opts, style_q=QST):
    parts = [Paragraph(f'<b>{n}.</b> {q}' if q else f'<b>{n}.</b>', style_q)]
    parts += [Paragraph(f'<b>{l})</b> {o}', OPT) for l, o in zip('abc', opts)]
    return KeepTogether(parts + [Spacer(1, 7)])

def gap(n):
    return f'<font color="#D4920A"><b>({n}) ________</b></font>'

def write_box(lines=22):
    t = Table([['']] * lines, colWidths=[CW], rowHeights=[19] * lines)
    t.setStyle(TableStyle([('BOX', (0, 0), (-1, -1), 1, GOLD), ('LINEBELOW', (0, 0), (-1, -2), 0.3, LINE)]))
    return t

def bullets(items):
    return [Paragraph(f'•&nbsp;&nbsp;{x}', st('bl', size=10, leading=14, leftIndent=14, firstLineIndent=-9)) for x in items]

# ── contenido ────────────────────────────────────────────────────────────
def part_a():
    s = []
    # Portada
    s.append(Spacer(1, 1))  # el bloque dorado se dibuja en onCover
    s.append(Spacer(1, 150))
    s.append(Paragraph('Diplomas de Español como Lengua Extranjera', st('c1', size=10, textColor=GREY, alignment=TA_CENTER)))
    s.append(Spacer(1, 22))
    s.append(Paragraph('<b>Examen de Práctica</b>', st('c2', font='Helvetica-Bold', size=22, leading=26, alignment=TA_CENTER)))
    s.append(Spacer(1, 16))
    pill = Table([[Paragraph('NIVEL B2', st('pl', font='Helvetica-Bold', size=13, textColor=colors.white, alignment=TA_CENTER))]], colWidths=[150], rowHeights=[28])
    pill.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), GOLD), ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'), ('ROUNDEDCORNERS', [6, 6, 6, 6])]))
    s.append(pill)
    s.append(Spacer(1, 16))
    s.append(Paragraph('Usuario avanzado — Marco Común Europeo de Referencia para las Lenguas (MCER)', st('c3', size=9.5, textColor=GREY, alignment=TA_CENTER)))
    s.append(Spacer(1, 22))
    rows = [['Prueba', 'Nombre', 'Tiempo', 'Preguntas'],
            ['1', 'Comprensión de lectura', '70 min', '4 tareas · 36'],
            ['2', 'Comprensión auditiva', '40 min', '5 tareas · 30'],
            ['3', 'Expresión e interacción escritas', '80 min', '2 tareas'],
            ['4', 'Expresión e interacción orales', '20 + 20 min', '3 tareas']]
    t = Table(rows, colWidths=[55, 200, 90, 100])
    t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, 0), GOLD), ('TEXTCOLOR', (0, 0), (-1, 0), colors.white),
                           ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'), ('FONTSIZE', (0, 0), (-1, -1), 9.5),
                           ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, LIGHT]), ('LINEBELOW', (0, 1), (-1, -1), 0.3, LINE),
                           ('ALIGN', (2, 0), (-1, -1), 'CENTER'), ('ALIGN', (0, 0), (0, -1), 'CENTER'),
                           ('TOPPADDING', (0, 0), (-1, -1), 6), ('BOTTOMPADDING', (0, 0), (-1, -1), 6)]))
    s.append(t)
    s.append(Spacer(1, 18))
    s.append(Paragraph('Este modelo de examen de práctica ha sido elaborado con fines didácticos y sigue la estructura oficial del examen DELE B2 del Instituto Cervantes. Los textos son originales y reflejan el nivel de competencia del usuario avanzado. Para obtener la calificación de APTO hay que conseguir al menos 30 de 50 puntos en cada grupo: lectura + escritura, y audición + oral. Las soluciones se incluyen al final del examen.', st('c4', size=8.5, leading=12, textColor=GREY, alignment=TA_CENTER)))
    s.append(PageBreak())

    # PRUEBA 1
    s.append(prueba_banner(1, 'Comprensión de lectura', '70 min · 36 preguntas'))
    s.append(Spacer(1, 10))
    s.append(Paragraph('Tiempo disponible: <b>70 minutos</b> para las cuatro tareas. Lee con atención el enunciado de cada tarea antes de leer el texto.', INSTR))
    s.append(Spacer(1, 14))
    # Tarea 1
    s.append(tarea_header(1, 'Comprender un texto de opinión'))
    s.append(Spacer(1, 8))
    s.append(Paragraph('Lee el texto y contesta a las preguntas (<b>1-6</b>). Selecciona la respuesta correcta (a / b / c).', INSTR))
    s.append(Spacer(1, 10))
    s.append(Paragraph(f'<b>{C.T1_TITLE}</b>', BOLD)); s.append(Spacer(1, 6))
    for p in C.T1_TEXT: s += [Paragraph(p, BODY), Spacer(1, 7)]
    s.append(Spacer(1, 6))
    for n, q, o, _ in C.T1_ITEMS: s.append(mc(n, q, o))
    s.append(PageBreak())
    # Tarea 2
    s.append(tarea_header(2, 'Relacionar enunciados con textos'))
    s.append(Spacer(1, 8))
    s.append(Paragraph('Lee los cuatro textos (<b>A-D</b>) y los enunciados (<b>7-16</b>). Indica a qué texto corresponde cada enunciado. Cada texto puede seleccionarse más de una vez.', INSTR))
    s.append(Spacer(1, 10))
    for l, tt, tx in C.T2_TEXTS:
        s += [Paragraph(f'<b>Texto {l}: {tt}</b>', BOLD), Spacer(1, 4), Paragraph(tx, BODY), Spacer(1, 9)]
    rows = [[Paragraph('<b>Nº</b>', CELL), Paragraph('<b>Enunciado</b>', CELL), 'A', 'B', 'C', 'D']]
    rows += [[str(n), Paragraph(e, CELL), '', '', '', ''] for n, e, _ in C.T2_ITEMS]
    t = Table(rows, colWidths=[28, CW - 28 - 4 * 30, 30, 30, 30, 30])
    t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, 0), GOLD), ('TEXTCOLOR', (0, 0), (-1, 0), colors.white),
                           ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'), ('GRID', (0, 0), (-1, -1), 0.4, LINE),
                           ('ALIGN', (2, 0), (-1, -1), 'CENTER'), ('ALIGN', (0, 0), (0, -1), 'CENTER'),
                           ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'), ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, LIGHT])]))
    s.append(t)
    s.append(PageBreak())
    # Tarea 3
    s.append(tarea_header(3, 'Completar un texto con fragmentos'))
    s.append(Spacer(1, 8))
    s.append(Paragraph('Lee el texto, del que se han extraído seis fragmentos. A continuación lee los ocho fragmentos propuestos (<b>a-h</b>) y decide en qué lugar del texto (<b>17-22</b>) hay que colocar cada uno. <b>Hay dos fragmentos que no tienes que elegir.</b>', INSTR))
    s.append(Spacer(1, 10))
    s.append(Paragraph(f'<b>{C.T3_TITLE}</b>', BOLD)); s.append(Spacer(1, 6))
    import re
    for p in C.T3_TEXT:
        s += [Paragraph(re.sub(r'\((\d\d)\)', lambda m: gap(m.group(1)), p), BODY), Spacer(1, 6)]
    s.append(Spacer(1, 2)); s.append(Paragraph('<b>Fragmentos:</b>', BOLD)); s.append(Spacer(1, 3))
    for l, f in C.T3_FRAGS: s += [Paragraph(f'<b>{l})</b> {f}', st('fr', size=10, leading=13, leftIndent=14, firstLineIndent=-14)), Spacer(1, 2)]
    s.append(PageBreak())
    # Tarea 4
    s.append(tarea_header(4, 'Completar un texto (gramática y vocabulario)'))
    s.append(Spacer(1, 8))
    s.append(Paragraph('Lee el texto y rellena los huecos (<b>23-36</b>) con la opción correcta (a / b / c).', INSTR))
    s.append(Spacer(1, 10))
    s.append(Paragraph(f'<b>{C.T4_TITLE}</b>', BOLD)); s.append(Spacer(1, 6))
    for p in C.T4_TEXT:
        s += [Paragraph(re.sub(r'\((\d\d)\)', lambda m: gap(m.group(1)), p), BODY), Spacer(1, 8)]
    s.append(Spacer(1, 6))
    half = (len(C.T4_ITEMS) + 1) // 2
    col = lambda its: [Paragraph(f'<b>{n}.</b>&nbsp; a) {o[0]} &nbsp;&nbsp; b) {o[1]} &nbsp;&nbsp; c) {o[2]}', st('gi', size=10, leading=17)) for n, o, _ in its]
    t = Table(list(zip(col(C.T4_ITEMS[:half]), col(C.T4_ITEMS[half:]))), colWidths=[CW / 2, CW / 2])
    t.setStyle(TableStyle([('VALIGN', (0, 0), (-1, -1), 'TOP'), ('LEFTPADDING', (0, 0), (-1, -1), 2)]))
    s.append(t)
    return s

def part_b():
    s = []
    # PRUEBA 3
    s.append(prueba_banner(3, 'Expresión e interacción escritas', '80 min · 2 tareas'))
    s.append(Spacer(1, 10))
    s.append(Paragraph('Tiempo disponible: <b>80 minutos</b> para las dos tareas. Se valorarán la adecuación a la tarea, la coherencia, la corrección y el alcance (riqueza de vocabulario y estructuras).', INSTR))
    s.append(Spacer(1, 14))
    s.append(tarea_header(1, 'Informe para una organización'))
    s.append(Spacer(1, 8))
    s.append(Paragraph(C.W1_PROMPT + ' <b>Número de palabras: entre 150 y 180.</b>', INSTR))
    s.append(Spacer(1, 8)); s.append(Paragraph('<b>Tu informe debe incluir:</b>', CELLB)); s += bullets(C.W1_POINTS)
    s.append(Spacer(1, 10)); s.append(Paragraph('<b>Escribe tu informe aquí:</b>', CELLB)); s.append(Spacer(1, 4))
    s.append(write_box(20)); s.append(Spacer(1, 4)); s.append(Paragraph('Cuenta las palabras: 150-180.', SMALL))
    s.append(PageBreak())
    s.append(tarea_header(2, 'Elige UNA de las dos opciones'))
    s.append(Spacer(1, 8))
    s.append(Paragraph('Elige <b>una</b> de las dos opciones y escribe un texto de <b>entre 150 y 180 palabras</b>.', INSTR))
    s.append(Spacer(1, 10))
    for lab, pr, pts in (('OPCIÓN 1 · Artículo de opinión', C.W2_OPT1_PROMPT, C.W2_OPT1_POINTS), ('OPCIÓN 2 · Reseña', C.W2_OPT2_PROMPT, C.W2_OPT2_POINTS)):
        box = [Paragraph(f'<b>{lab}</b>', st('ol', font='Helvetica-Bold', size=10.5, textColor=GOLD)), Spacer(1, 4), Paragraph(pr, CELL), Spacer(1, 4),
               Paragraph('<b>En tu texto debes:</b>', CELLB)] + bullets(pts)
        t = Table([[box]], colWidths=[CW]); t.setStyle(TableStyle([('BOX', (0, 0), (-1, -1), 1, GOLD), ('LEFTPADDING', (0, 0), (-1, -1), 10), ('RIGHTPADDING', (0, 0), (-1, -1), 10), ('TOPPADDING', (0, 0), (-1, -1), 8), ('BOTTOMPADDING', (0, 0), (-1, -1), 8)]))
        s += [t, Spacer(1, 10)]
    s.append(PageBreak())
    s.append(Paragraph('<b>Tarea 2 · Opción elegida:</b> &nbsp; 1 [ &nbsp; ] &nbsp;&nbsp; 2 [ &nbsp; ]', CELLB)); s.append(Spacer(1, 6))
    s.append(write_box(30)); s.append(Spacer(1, 4)); s.append(Paragraph('Cuenta las palabras: 150-180.', SMALL))
    s.append(PageBreak())

    # PRUEBA 4
    s.append(prueba_banner(4, 'Expresión e interacción orales', '20 + 20 min · 3 tareas'))
    s.append(Spacer(1, 10))
    s.append(Paragraph('Tiempo disponible: <b>20 minutos de preparación</b> para las tareas 1 y 2 + <b>20 minutos con el entrevistador</b>. Durante la preparación puedes tomar notas y consultarlas en la entrevista, pero no leerlas. La tarea 3 no se prepara.', INSTR))
    s.append(Spacer(1, 14))
    s.append(tarea_header(1, 'Valorar propuestas y conversar · 6-7 minutos'))
    s.append(Spacer(1, 8))
    s.append(Paragraph('Estas son algunas propuestas para mejorar la educación universitaria. Valóralas: explica qué ventajas e inconvenientes tiene cada una y cuál te parece más eficaz. Después conversa con el entrevistador sobre el tema.', INSTR))
    s.append(Spacer(1, 10))
    props = [['A', 'Eliminar los exámenes escritos', 'Sustituirlos por proyectos, portafolios y evaluación continua.'],
             ['B', 'Clases 100 % en línea en primer curso', 'Reducir costes y permitir combinar trabajo y estudios.'],
             ['C', 'Un año de prácticas obligatorio', 'Antes de graduarse, todos deben trabajar en una empresa del sector.'],
             ['D', 'Un plan de estudios adaptable al 50 %', 'La mitad de las asignaturas las elige el propio estudiante.'],
             ['E', 'Mentoría profesional incluida', 'Cada estudiante tiene como mentor a un profesional del sector.']]
    rows = [['', Paragraph('<b>Propuesta</b>', st('h', font='Helvetica-Bold', size=10, textColor=colors.white)), Paragraph('<b>Descripción</b>', st('h2', font='Helvetica-Bold', size=10, textColor=colors.white))]]
    rows += [[Paragraph(f'<b>{a}</b>', st('pa', font='Helvetica-Bold', size=12, alignment=TA_CENTER)), Paragraph(f'<b>{b}</b>', CELL), Paragraph(c, CELL)] for a, b, c in props]
    t = Table(rows, colWidths=[40, 190, CW - 230])
    t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, 0), GOLD), ('GRID', (0, 0), (-1, -1), 0.4, LINE), ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
                           ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, LIGHT]), ('TOPPADDING', (0, 0), (-1, -1), 8), ('BOTTOMPADDING', (0, 0), (-1, -1), 8)]))
    s.append(t); s.append(Spacer(1, 12))
    s.append(Paragraph('<b>Expresiones útiles:</b>', CELLB)); s.append(Spacer(1, 4))
    ex = [['Argumentar', 'Esta propuesta me parece adecuada / poco realista porque… · En mi opinión, la medida más eficaz sería…'],
          ['Contraargumentar', 'Entiendo ese punto de vista, pero… · El problema de esa idea es que…'],
          ['Matizar', 'Hasta cierto punto sí, aunque… · Es verdad que…, si bien…'],
          ['Concluir', 'En definitiva… · Para resumir mi postura… · Lo que parece claro es que…']]
    t = Table([[Paragraph(f'<font color="#D4920A"><b>{a}</b></font>', CELL), Paragraph(b, CELL)] for a, b in ex], colWidths=[115, CW - 115])
    t.setStyle(TableStyle([('LINEBELOW', (0, 0), (-1, -1), 0.3, LINE), ('VALIGN', (0, 0), (-1, -1), 'TOP')]))
    s.append(t); s.append(Spacer(1, 10))
    s.append(Paragraph('<b>El entrevistador puede preguntar:</b> ¿Qué propuesta le parece menos útil? ¿Por qué? · ¿Cómo es el sistema universitario en su país? · ¿Qué cambiaría usted de sus propios estudios?', CELL))
    s.append(PageBreak())
    s.append(tarea_header(2, 'Describir una fotografía y conversar · 5-6 minutos'))
    s.append(Spacer(1, 8))
    s.append(Paragraph('Describe la situación que ves en la fotografía: qué ocurre, cómo son las personas y el lugar, qué imaginas que sienten o piensan. Después conversa con el entrevistador sobre el tema.', INSTR))
    s.append(Spacer(1, 10))
    s.append(Image(FOTO, width=CW * 0.85, height=CW * 0.85 * 512 / 768))
    s.append(Spacer(1, 12))
    s.append(Paragraph('<b>Preguntas del entrevistador:</b>', CELLB))
    s += bullets(['¿Qué observa en la fotografía? ¿Qué transmite?', '¿Qué tipo de turismo parece dominar en este lugar? ¿Qué ventajas e inconvenientes tiene?',
                  '¿Cómo afecta el turismo masivo al patrimonio histórico y al medio ambiente?', '¿Qué medidas propondría para equilibrar el turismo con la conservación del entorno?',
                  '¿Cree que el turismo sostenible es posible o es una contradicción?'])
    s.append(PageBreak())
    s.append(tarea_header(3, 'Dar tu opinión sobre un tema de actualidad · 3-4 minutos (sin preparación)'))
    s.append(Spacer(1, 8))
    s.append(Paragraph('Lee este texto, da tu opinión y defiéndela en la conversación con el entrevistador.', INSTR))
    s.append(Spacer(1, 10))
    t = Table([[Paragraph('«La crisis de la vivienda en las grandes ciudades españolas ha llegado a un punto de no retorno. Los precios del alquiler han subido un 40 % en cinco años, mientras los salarios apenas han crecido un 10 %. Algunos economistas proponen regular los precios del alquiler; otros defienden que la solución es aumentar la oferta construyendo más vivienda pública. ¿Cuál es la salida?»', CELL)]], colWidths=[CW])
    t.setStyle(TableStyle([('BOX', (0, 0), (-1, -1), 1, GOLD), ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor('#FFFBF2')), ('LEFTPADDING', (0, 0), (-1, -1), 10), ('RIGHTPADDING', (0, 0), (-1, -1), 10), ('TOPPADDING', (0, 0), (-1, -1), 8), ('BOTTOMPADDING', (0, 0), (-1, -1), 8)]))
    s.append(t); s.append(Spacer(1, 10))
    hd = st('hd', font='Helvetica-Bold', size=10, textColor=colors.white)
    t = Table([[Paragraph('A favor de regular el alquiler', hd), Paragraph('A favor de construir más vivienda', hd)],
               [bullets(['Protege a los inquilinos con menos recursos.', 'Evita la especulación inmobiliaria.', 'Ya ha funcionado en países como Alemania o Austria.']),
                bullets(['La regulación puede reducir la oferta disponible.', 'Más vivienda pública generaría competencia de precios.', 'Es más sostenible a largo plazo.'])]], colWidths=[CW / 2, CW / 2])
    t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, 0), GOLD), ('GRID', (0, 0), (-1, -1), 0.4, LINE), ('VALIGN', (0, 0), (-1, -1), 'TOP')]))
    s.append(t); s.append(Spacer(1, 10))
    s.append(Paragraph('<b>El entrevistador puede preguntar:</b> ¿Qué opción le parece más eficaz? ¿Por qué? · ¿Cómo es la situación de la vivienda en su país? · ¿Qué haría usted si fuera alcalde de una gran ciudad?', CELL))
    s.append(PageBreak())

    # SOLUCIONES
    s.append(Paragraph('<b>SOLUCIONES</b>', st('sol', font='Helvetica-Bold', size=14, leading=18)))
    s.append(Spacer(1, 12))
    gold_h = st('gh', font='Helvetica-Bold', size=11, textColor=GOLD)
    key1 = [f'{n}-{a}' for n, _, _, a in C.T1_ITEMS] + [f'{n}-{a}' for n, _, a in C.T2_ITEMS] + [f'{n}-{a}' for n, a in sorted(C.T3_KEY.items())] + [f'{n}-{a}' for n, _, a in C.T4_ITEMS]
    s.append(Paragraph('PRUEBA 1 - Comprensión de lectura', gold_h)); s.append(Spacer(1, 4))
    s.append(Paragraph(' | '.join(key1), st('k', size=9.5, leading=14)))
    s.append(Spacer(1, 4)); s.append(Paragraph('Tarea 3: los fragmentos <b>e</b> y <b>h</b> no se utilizan.', SMALL))
    s.append(Spacer(1, 12))
    key2 = '1-b | 2-b | 3-b | 4-b | 5-b | 6-b | 7-E | 8-D | 9-E | 10-E | 11-D | 12-E | 13-b | 14-a | 15-b | 16-b | 17-a | 18-b | 19-A | 20-C | 21-D | 22-H | 23-J | 24-G | 25-b | 26-c | 27-b | 28-a | 29-b | 30-b'
    s.append(Paragraph('PRUEBA 2 - Comprensión auditiva', gold_h)); s.append(Spacer(1, 4)); s.append(Paragraph(key2, st('k2', size=9.5, leading=14)))
    s.append(Spacer(1, 12))
    s.append(Paragraph('Puntuación de las pruebas 1 y 2', gold_h)); s.append(Spacer(1, 4))
    s.append(Paragraph('Cada prueba vale 25 puntos. Prueba 1: aciertos × 25 / 36. Prueba 2: aciertos × 25 / 30.', CELL))
    s.append(Spacer(1, 12))
    s.append(Paragraph('PRUEBA 3 y PRUEBA 4 - Criterios de evaluación', gold_h)); s.append(Spacer(1, 4))
    s.append(Paragraph('En la Prueba 3 se valoran la adecuación a la tarea y al género textual, la coherencia y la cohesión, la corrección gramatical y el alcance (riqueza y precisión de vocabulario y estructuras). Cada tarea: 150-180 palabras.', CELL))
    s.append(Spacer(1, 6))
    s.append(Paragraph('En la Prueba 4 se valoran la coherencia, la fluidez, la corrección, el alcance y la pronunciación, así como la capacidad de argumentar y de interactuar con el entrevistador.', CELL))
    s.append(Spacer(1, 12))
    s.append(Paragraph('Calificación final', gold_h)); s.append(Spacer(1, 4))
    s.append(Paragraph('Grupo 1 = lectura + escritura (50 puntos). Grupo 2 = audición + oral (50 puntos). Para obtener <b>APTO</b> hay que conseguir al menos <b>30 puntos en cada grupo</b>.', CELL))
    return s

def build(story, first_page_no, cover=False):
    buf = io.BytesIO()
    def footer(c, d):
        n = d.page + first_page_no - 1
        if cover and d.page == 1:
            c.setFillColor(GOLD); c.rect(0, H - 120, W, 120, fill=1, stroke=0)
            c.setFillColor(colors.white); c.setFont('Helvetica-Bold', 54); c.drawCentredString(W / 2, H - 85, 'DELE')
            c.setStrokeColor(GOLD); c.line(LM - 20, 60, W - RM + 20, 60)
            c.setFillColor(GOLD); c.setFont('Helvetica-Bold', 9); c.drawCentredString(W / 2, 45, 'spanishmercedes.com')
            return
        c.setStrokeColor(colors.HexColor('#E8C98A')); c.setLineWidth(0.7); c.line(LM - 10, 45, W - RM + 10, 45)
        c.setFillColor(MUTED); c.setFont('Helvetica', 7.5)
        c.drawCentredString(W / 2, 33, f'spanishmercedes.com  ·  DELE B2  ·  Examen de Práctica  ·  Página {n}')
    doc = BaseDocTemplate(buf, pagesize=A4, leftMargin=LM, rightMargin=RM, topMargin=60, bottomMargin=60,
                          title='Examen de Práctica DELE B2', author='Spanish Lessons With Mercedes')
    doc.addPageTemplates([PageTemplate(frames=[Frame(LM, 60, CW, H - 120, id='f')], onPage=footer)])
    doc.build(story)
    return PdfReader(io.BytesIO(buf.getvalue()))

orig = PdfReader(SRC)
A = build(part_a(), 0, cover=True)
listening = [orig.pages[i] for i in range(9, 14)]
B = build(part_b(), len(A.pages) + len(listening))
w = PdfWriter()
for p in list(A.pages) + listening + list(B.pages): w.add_page(p)
w.add_metadata({'/Title': 'Examen de Práctica DELE B2', '/Author': 'Spanish Lessons With Mercedes'})
with open(OUT, 'wb') as f: w.write(f)
print('páginas:', len(A.pages), '+', len(listening), '+', len(B.pages), '=', len(w.pages))
