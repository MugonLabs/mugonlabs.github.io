window.CASOS = (() => {
const q = (t, w) => `<blockquote>«${t}»${w ? `<cite>${w}</cite>` : ''}</blockquote>`;
const p = (...a) => a.map(x => `<p>${x}</p>`).join('');
const L = (n, s, k) => [n, s || '', k || 0];


return [
/* ───────────────────────── CASO 1 · GRATIS ───────────────────────── */
{
id: 'cava', title: 'Sangre en la cava', free: true, scene: 'cava',
place: 'Haro, La Rioja', mins: 45, level: 'Media',
teaser: 'Noche de vendimia en una bodega centenaria. El dueño aparece muerto en la cava y el asesino sigue sentado a la mesa.',
rounds: ['La escena', 'La casa', 'Lo oculto'],
intro: [
'Haro, La Rioja. Sábado 21 de septiembre. La Bodega Montalbán cumple cien años y Don Aurelio Montalbán lo celebra con una cena íntima en la casa familiar, entre las viñas. Fuera descarga una tormenta de final de verano.',
'A las 23:50, Marta, el ama de llaves, baja a buscarle a la cava histórica. Lo encuentra muerto al pie de la escalera, entre los cristales de una botella de Gran Reserva de 1964. La Guardia Civil ha cerrado la finca: en toda la noche no ha entrado ni salido nadie. Quien lo hizo sigue en la casa.',
'Vosotros sois los dos investigadores de la Policía Judicial que acaban de llegar.'],
victim: { i: 'AM', n: 'Aurelio Montalbán, 71 años', d: 'Dueño de la bodega. Orgulloso, desconfiado y con un genio terrible. Camina con un bastón de empuñadura de plata. Viudo, se casó en segundas nupcias con Elena hace seis años.' },
hook: { q: 'Mañana, alguien sentado a esta mesa va a pagar por lo que ha hecho.', c: 'Aurelio, a las 22:30, con la copa en alto. Nadie volvió a hablar en toda la cena.' },
timeline: [
['21:00', 'Cena en el comedor: Aurelio, Elena, Lucía, Rafael y Tomás. Marta sirve.'],
['22:30', 'El brindis de Aurelio. Silencio total.'],
['22:45', 'Termina el postre y cada uno se va por su lado.'],
['23:00', 'Aurelio baja solo a la cava a por el Gran Reserva de 1964, para brindar a medianoche.'],
['23:20', 'Se va la luz en toda la finca.', 1],
['23:30', 'Vuelve la luz.', 1],
['23:50', 'Marta encuentra el cuerpo y grita. Todos acuden.']],
mapTitle: 'La finca',
mapNote: 'La casa vieja y la nave nueva están separadas por un patio. Esa noche llovía a mares.',
map: { cols: ['Casa vieja', 'Nave nueva'], rows: [
{ f: '1ª planta', c: [[L('Dormitorios', 'el de Aurelio y Elena, y los de invitados')], [L('Sin planta alta', '', 2)]] },
{ f: 'Planta baja', c: [[L('Comedor'), L('Biblioteca', 'con chimenea'), L('Cocina', 'interfono con la cava'), L('Despacho', 'de Aurelio'), L('Terraza', 'exterior, frente a la biblioteca', 1)], [L('Embotelladora'), L('Patio', 'entre la casa y la nave', 1)]] },
{ f: 'Sótano', dn: 1, c: [[L('Cava histórica', 'se baja por la escalera del vestíbulo')], [L('Sala de barricas', 'se baja desde el patio')]] }]},
sus: [
{ id: 'elena', n: 'Elena Sanz', age: 46, r: 'La esposa', c: '#a8173c', i: 'ES', f: 1, d: 'Elegante, siempre con los labios pintados de rojo. Lleva seis años casada con Aurelio. Si él muere, hereda la mitad de todo.' },
{ id: 'lucia', n: 'Lucía Montalbán', age: 34, r: 'La hija', c: '#6b3fa0', i: 'LM', f: 1, d: 'Estudió enología en Burdeos, pero vive en Madrid y casi nunca viene. Dicen que gasta más de lo que tiene.' },
{ id: 'rafael', n: 'Rafael Ortega', age: 52, r: 'El enólogo', c: '#8a5a2b', i: 'RO', f: 0, d: 'Lleva veinte años haciendo el vino de la casa. Mano derecha de Aurelio; conoce cada rincón de la bodega.' },
{ id: 'tomas', n: 'Tomás Ibarra', age: 58, r: 'El vecino', c: '#2f5d4e', i: 'TI', f: 0, d: 'Dueño de la bodega de al lado. Lleva años queriendo comprar las viñas viejas de los Montalbán. Aurelio dijo en público que antes muerto que vendérselas.' },
{ id: 'marta', n: 'Marta Gil', age: 61, r: 'El ama de llaves', c: '#4a4f6a', i: 'MG', f: 1, d: 'Treinta años en la casa y llave de todas las puertas. Aurelio le prometió en su testamento la casita del viñedo.' }],
whoL: '¿Quién lo mató?', killer: 'rafael',
whoX: 'Rafael Ortega. Es el único sin coartada a las 23:24, y su jersey le delata: ese moho solo crece en la cava y en el túnel, y él dice que no salió de la sala de barricas.',
qs: [
{ id: 'arma', l: '¿Con qué?', a: 'mazo', o: [['botella', 'La botella de 1964'], ['atizador', 'El atizador de la chimenea'], ['baston', 'El bastón de Aurelio'], ['mazo', 'Un mazo de tonelero']],
  x: 'El mazo de tonelero: roble con aros de hierro, justo lo que describe el forense. La botella se rompió después, para montar un accidente.' },
{ id: 'movil', l: '¿Por qué?', a: 'fraude', o: [['herencia', 'Iba a cambiar el testamento'], ['fraude', 'Iba a denunciar un fraude'], ['vinas', 'Se negaba a vender las viñas'], ['divorcio', 'Un divorcio sin un euro']],
  x: 'El fraude del Gran Reserva. Rafael firmaba los lotes y Aurelio iba a llamar a la Guardia Civil el domingo. El brindis iba por él.' },
{ id: 'acceso', l: '¿Cómo llegó a la cava?', a: 'tunel', o: [['escalera', 'Por la escalera del vestíbulo, a oscuras'], ['tunel', 'Por el antiguo paso de toneleros'], ['escondido', 'Ya estaba escondido en la cava']],
  x: 'Por el paso de toneleros, que sale de su propio sótano y termina detrás del botellero con ruedas.' }],
hints: [
'Empezad por la hora de la muerte. A las 23:24, ¿quién puede demostrar dónde estaba con algo más que su palabra?',
'Dos sospechosos mintieron por vergüenza, no por un crimen. Juntad las copas, el mensaje y las siluetas de la ventana.',
'La botella es puro decorado. Buscad roble con aros de hierro, y un camino a la cava que no pase por ninguna escalera.'],
win: 'Rafael Ortega sale de la finca esposado, todavía con el jersey manchado de moho.',
lose: 'Habéis acusado a {n}. Mientras la Guardia Civil se {lo} lleva, Rafael Ortega se sirve otra copa.',
truth: [
'Rafael Ortega llevaba años cortando el Gran Reserva «Viñas Viejas» con vino a granel barato y firmando los lotes como si nada. De ahí salió el Porsche. El viernes, el laboratorio de Haro se lo confirmó a Aurelio, y en la cena el viejo lanzó su aviso. Rafael supo que el brindis iba por él.',
'A las 23:20 bajó el interruptor general, a tres pasos de su puerta. Cruzó a oscuras el viejo paso de toneleros, rozando el moho de las paredes, apartó el botellero con ruedas y golpeó a Aurelio en la nuca con un mazo de tonelero. Al caer, el reloj del viejo se rompió: 23:24.',
'Para que pareciera un tropiezo en pleno apagón, rompió la botella del 64 junto al cuerpo. Volvió por el túnel, lavó el mazo y a las 23:30 subió el interruptor. Cuando oyó gritar a Marta, aún tenía las manos mojadas.'],
others: 'Elena y Tomás mintieron para tapar su aventura: eran las dos siluetas de la biblioteca. Lucía y Marta estaban juntas en la terraza, con una llamada de 27 minutos como prueba. Y la ceniza del habano era de la cata de las seis.',
clues: [
{ id: 'A1', p: 'A', r: 1, k: 'Prueba', t: 'Informe forense preliminar', b: p('Aurelio murió de un golpe muy fuerte en la nuca, dado desde atrás. En la herida hay astillas de madera de roble y la marca curva de algo de hierro, como un aro.', 'No tiene golpes en la frente, las manos ni los brazos: no se defendió y no intentó frenar ninguna caída.') },
{ id: 'A2', p: 'A', r: 1, k: 'Prueba', t: 'El reloj de Aurelio', b: p('Su reloj de cuerda tiene el cristal roto y se paró a las 23:24. Marta lo pone en hora cada domingo: iba en hora.'), fx: 'watch', h: 23, m: 24 },
{ id: 'A3', p: 'A', r: 1, k: 'Prueba', t: 'Ceniza junto a la escalera', b: p('Al pie de la escalera de la cava hay ceniza de puro y la vitola dorada de un habano. En la casa, el único que fuma puros es Tomás Ibarra.') },
{ id: 'B1', p: 'B', r: 1, k: 'Declaración', t: 'Marta Gil, ama de llaves', b: q('A las 23:10 le subí una manzanilla a la señora Elena: estaba acostada, con la luz apagada. Volví a la cocina y a las 23:12 sonó el interfono de la cava. Era el señor: que preparara seis copas, que subía en diez minutos con el 64. Parecía hasta contento.') },
{ id: 'B2', p: 'B', r: 1, k: 'Declaración', t: 'Rafael Ortega, enólogo', b: q('Después del postre bajé a la sala de barricas, en la nave, a controlar la fermentación. No salí de allí hasta que oí los gritos. Cuando se fue la luz me quedé quieto: allí abajo, sin luz, no ves ni tu mano. No vi ni oí a nadie.') },
{ id: 'B3', p: 'B', r: 1, k: 'Declaración', t: 'Tomás Ibarra, vecino', b: q('Estuve solo en la biblioteca, fumándome un puro junto a la chimenea. Toda la noche. Después de ese brindis, ¿quién quería compañía?') },
{ id: 'A4', p: 'A', r: 2, k: 'Prueba', t: 'Los cristales del 64', b: p('Los cristales de la botella están encima del charco de sangre, no debajo, y el vino apenas se ha mezclado con ella: la botella se rompió un rato después de que Aurelio cayera.', 'Su bastón está arriba, apoyado en la barandilla, intacto y limpio.') },
{ id: 'A5', p: 'A', r: 2, k: 'Prueba', t: 'La biblioteca', b: p('En la mesita junto a la chimenea hay dos copas de brandy usadas; una tiene marca de carmín rojo. En el cenicero, un puro a medio fumar.', 'El atizador está en su sitio, cubierto de hollín, sin una sola mancha.') },
{ id: 'A6', p: 'A', r: 2, k: 'Documento', t: 'Una carta en el despacho', b: p('Sobre la mesa de Aurelio, una carta a su hija, sin terminar y sin firmar:'), fx: 'letter', x: 'Lucía: no pienso pagar ni una deuda tuya más. El lunes llamo al notario y cambio el testamento. Ya está bien de…' },
{ id: 'B4', p: 'B', r: 2, k: 'Declaración', t: 'Lucía Montalbán, hija', b: q('Salí a la terraza a llamar por teléfono. Estuve hablando con mi abogado de 23:14 a 23:41, por un asunto de dinero. Cuando se fue la luz, Marta salió con una vela y se quedó conmigo hasta que volvió: le dan pánico las tormentas. Desde la terraza se ve la ventana de la biblioteca. Con el resplandor de la chimenea vi dos siluetas dentro, muy juntas.') + p('Su móvil confirma la llamada: 27 minutos, sin un solo corte.') },
{ id: 'B5', p: 'B', r: 2, k: 'Declaración', t: 'Elena Sanz, esposa', b: q('Tenía migraña. Me acosté después de la cena y no salí de mi cuarto en toda la noche.', 'Elena') + q('A las 23:35, cuando volvió la luz, subí a ver si la señora estaba bien. La cama estaba vacía.', 'Marta, al oírla') },
{ id: 'B6', p: 'B', r: 2, k: 'Documento', t: 'Un mensaje en el móvil de Elena', b: p('Recibido esa misma noche, de un contacto guardado solo como «T.»:'), fx: 'sms', from: 'T.', time: '23:02', x: 'Cuando Marta te suba la manzanilla, baja a la biblioteca. Tenemos que hablar de lo de mañana.' },
{ id: 'B7', p: 'B', r: 2, k: 'Documento', t: 'Informe del técnico de la Guardia Civil', b: p('El apagón afectó a la casa y a la nave. No lo provocó la tormenta: alguien bajó a mano el interruptor general y lo volvió a subir diez minutos después.', 'El cuadro eléctrico está en el pasillo del sótano de la nave, a tres metros de la puerta de la sala de barricas.') },
{ id: 'A7', p: 'A', r: 3, k: 'Documento', t: 'Un plano de 1890', b: p('En el archivo de la bodega aparece el plano original de la finca. La nave nueva se levantó en 2005 sobre el antiguo taller de toneleros y aprovechó su sótano, que hoy es la sala de barricas.', 'Bajo el patio, un túnel estrecho marcado como «paso de toneleros» une ese sótano con la cava histórica. En la cava, la boca del túnel queda detrás de un botellero de madera. Al examinarlo: tiene ruedas, y hay marcas recientes en el suelo.'), fx: 'plan', pa: 'Sótano de la nave', ps: 'hoy sala de barricas', pm: 'paso de toneleros', pb: 'Cava histórica', pbs: 'tras el botellero' },
{ id: 'A8', p: 'A', r: 3, k: 'Prueba', t: 'En la sala de barricas', b: p('En el fregadero hay un mazo de tonelero: cabeza de roble con dos aros de hierro. Está recién lavado y todavía gotea. Los demás mazos cuelgan secos de la pared.') },
{ id: 'A9', p: 'A', r: 3, k: 'Documento', t: 'Informe del laboratorio de Haro', b: p('Aurelio lo recibió el viernes: el Gran Reserva 2019 «Viñas Viejas» no sale de viñas viejas. Está cortado con vino a granel barato, y las muestras de otros años dicen lo mismo.', 'Grapado al informe, un pósit con la letra de Aurelio:'), fx: 'note', x: 'Domingo a primera hora: Guardia Civil. Que lo pague quien firma los lotes.' },
{ id: 'A10', p: 'A', r: 3, k: 'Prueba', t: 'El moho de las paredes', b: p('Los muros de la cava histórica y de los pasos antiguos están cubiertos de moho de bodega: una pelusa gris oscura y aterciopelada que mancha la ropa en cuanto la rozas.', 'La escalera del vestíbulo está encalada y seca, y la sala de barricas se reformó en 2005 y está climatizada: en ninguna de las dos hay rastro de moho.') },
{ id: 'B8', p: 'B', r: 3, k: 'Prueba', t: 'Cuando todos acuden a la cava', b: p('Rafael llega el último y no llega a bajar: se queda en lo alto de la escalera. Aun así, ya trae el jersey de lana beige con manchas grises y aterciopeladas en el hombro derecho y en la manga.', 'Tiene las manos mojadas. Dice que estaba «limpiando material».') },
{ id: 'B9', p: 'B', r: 3, k: 'Declaración', t: 'Lucía, sobre Rafael', b: q('Rafael firma todos los lotes de embotellado desde hace diez años. Papá ni miraba los papeles: se fiaba de él a ciegas. Este verano Rafael se compró un Porsche; papá bromeaba con que le pagaba demasiado.') },
{ id: 'B10', p: 'B', r: 3, k: 'Declaración', t: 'Elena, al enseñarle el mensaje', b: q('Está bien. No estaba en mi cuarto: de 23:15 a 23:35 estuve en la biblioteca con Tomás. Somos amantes desde hace un año. Lo de mañana era que iba a pedirle el divorcio a Aurelio. Y sí, ya sé que con el contrato prenupcial, si me divorcio, no me llevo nada. Pero yo no le maté.') },
{ id: 'B11', p: 'B', r: 3, k: 'Declaración', t: 'Marta, sobre la tarde', b: q('A las seis, el señor bajó a la cava con el señor Ibarra para enseñarle el 64. Discutieron por las viñas, como siempre. El señor Ibarra iba fumándose un puro, aunque al señor le molestaba.') }]
},

/* ─── TEMPORADA 1: aquí solo la ficha del catálogo. El caso completo está en privado/casos.js ─── */
{ id: 'teatro', title: 'Último acto', free: false, scene: 'teatro', place: 'Madrid', mins: 50, level: 'Media', teaser: 'Noche de estreno en un teatro de Madrid. El gran galán cae fulminado en la escena final, delante de seiscientas personas que aplauden.' },
{ id: 'refugio', title: 'Nieve sobre el refugio', free: false, scene: 'refugio', place: 'Valle de Benasque, Huesca', mins: 50, level: 'Media', teaser: 'Un refugio del Pirineo aislado por la nevada. El hombre que quería llenar el valle de telesillas amanece muerto bajo la nieve.' },
{ id: 'tren', title: 'Medianoche en el Costa Verde', free: false, scene: 'tren', place: 'Tren nocturno, de Oviedo a Santander', mins: 50, level: 'Difícil', teaser: 'Un tren de lujo recorre la costa cantábrica de noche. Por la mañana, la reina de las conservas aparece muerta en su suite.' }
];
})();
