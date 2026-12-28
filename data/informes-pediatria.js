/* ===== INFORMES DE PEDIATRÍA =====
   Cada informe: 'clave': { title: '...', html: `...` }
   Este archivo se suma al objeto global "informes" (ver index.html).
   Claves: ped-1 a ped-13 (Nutrición infantil hasta Poliomielitis, tétanos, difteria, tosferina y parotiditis). */
window.informes = window.informes || {};
Object.assign(window.informes, {
  // Aún no hay informes. Agrega aquí, por ejemplo:
  // 'ped-1': { title: 'Nutrición infantil', html: `<h3>...</h3>` },
   
    'ped-1': {
    title: 'Nutrición infantil',
    html: `
      <h3>Introducción y los primeros 1000 días</h3>
      <p>El período comprendido entre la concepción y los primeros dos años de vida (los primeros 1000 días) constituye una ventana de oportunidad crítica y única en el desarrollo humano. Durante esta etapa, la nutrición ejerce un impacto epigenético directo, modulando la expresión génica sin alterar la secuencia del ADN. Una nutrición óptima en esta fase no solo asegura el crecimiento somático y el desarrollo del sistema nervioso central, sino que también programa el metabolismo a largo plazo, reduciendo significativamente el riesgo de desarrollar enfermedades crónicas no transmisibles (como obesidad, diabetes tipo 2 y patologías cardiovasculares) en la vida adulta.</p>

      <h3>Mecanismos de alimentación pediátrica: fisiología, métodos y vías de acceso</h3>
      <p>El acto de alimentación en pediatría progresa desde mecanismos reflejos e involuntarios hasta conductas motoras complejas y voluntarias. Cuando estos fallan, se activan abordajes instrumentales y de soporte. Los mecanismos de alimentación se clasifican según su vía de ejecución y nivel de asistencia clínica:</p>

      <h4>Mecanismos por Vía Oral Fisiológica y Funcional</h4>
      <p>Requieren la indemnidad anatómica y neurológica de los pares craneales involucrados en la succión, masticación y deglución (enfoque neuro-motor).</p>
      <table>
        <thead>
          <tr>
            <th>Mecanismo</th>
            <th>Descripción</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Mecanismo de Succión-Deglución-Respiración (SDR)</b></td>
            <td>Es el mecanismo primario del recién nacido y lactante menor de 6 meses. Depende de reflejos arcaicos (búsqueda, succión y deglución). Para una alimentación segura, el lactante debe coordinar de forma precisa estas tres funciones en un radio de fase específico (habitualmente 1:1:1 o 2:1:1), evitando la aspiración del alimento hacia la vía aérea.</td>
          </tr>
          <tr>
            <td><b>Mecanismo de Masticación y Maduración Sensoriomotriz</b></td>
            <td>Se activa a partir de los 6 meses con la desaparición del reflejo de extrusión y la aparición de movimientos laterales de la lengua y la mandíbula. Permite la transición de consistencias líquidas a semisólidas y sólidas. Es el pilar de los mecanismos modernos de alimentación autorregulada:</td>
          </tr>
          <tr>
            <td><b>Baby-Led Weaning (BLW)</b></td>
            <td>Mecanismo de autoalimentación guiado por el propio lactante, quien toma los alimentos sólidos con sus manos (inicialmente mediante agarre palmar) y los lleva a la boca, omitiendo la fase de papillas. Favorece la autorregulación del apetito y la saciedad, y estimula la motricidad fina.</td>
          </tr>
          <tr>
            <td><b>Baby-Led Introduction to SolidS (BLISS)</b></td>
            <td>Variante modificada del BLW orientada a mitigar los riesgos de anemia y atragantamiento. Exige que cada comida ofrezca un alimento rico en hierro de alta biodisponibilidad, un alimento densamente energético y piezas de texturas seguras (que puedan ser aplastadas con las encías o el paladar).</td>
          </tr>
          <tr>
            <td><b>Alimentación Tradicional con Cuchara</b></td>
            <td>Mecanismo pasivo-activo donde el cuidador ofrece alimentos de textura homogénea (purés, papillas) mediante un utensilio, requiriendo que el niño aprenda a sellar los labios alrededor de la cuchara para retirar el bolo alimenticio.</td>
          </tr>
        </tbody>
      </table>

      <h4>Mecanismos Instrumentales por Vía Oral (Transicionales y de Apoyo)</h4>
      <p>Utilizados en neonatos pretérmino, lactantes en transición terapéutica o aquellos con dificultades leves de acople, evitando el uso de biberones para proteger la lactancia materna.</p>
      <table>
        <thead>
          <tr>
            <th>Técnica / Mecanismo</th>
            <th>Descripción</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Mecanismo de Relactación / Suplementación al Pecho</b></td>
            <td>Consiste en un contenedor de leche (materna extraída o fórmula) conectado a una sonda delgada cuyo extremo libre se fija junto al pezón de la madre. Al succionar el pecho, el lactante estimula la producción endógena y recibe simultáneamente el suplemento, entrenando el mecanismo oral fisiológico.</td>
          </tr>
          <tr>
            <td><b>Técnica de Alimentación con Jeringa-Dedo</b></td>
            <td>Indicada en neonatos con succión débil o disfuncional. Se introduce el dedo meñique del cuidador (con la yema hacia el paladar duro) para activar el reflejo de succión; paralelamente se introduce una jeringa o sonda por la comisura labial para instilar el flujo de leche al ritmo del niño.</td>
          </tr>
          <tr>
            <td><b>Técnica del Vaso o Cuchara Transicional</b></td>
            <td>Recomendada por la OMS para alimentar recién nacidos o lactantes pequeños que no pueden ser amamantados directamente. El líquido se ofrece apoyando el borde del vaso o cuchara en el labio inferior, permitiendo que el neonato realice movimientos de "lapeo" o succión con la lengua, manteniendo el control del volumen ingerido.</td>
          </tr>
        </tbody>
      </table>

      <h4>Mecanismos por Vía Enteral Invasiva (Soporte Nutricional)</h4>
      <p>Indicados cuando la vía oral es anatómicamente inviable, neurológicamente insegura (alto riesgo de aspiración) o insuficiente para cubrir las demandas metabólicas, requiriendo un tubo digestivo remanente funcional.</p>
      <table>
        <thead>
          <tr>
            <th>Plazo</th>
            <th>Acceso</th>
            <th>Descripción</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Corto plazo (&lt; 4–6 semanas)</b></td>
            <td><b>Sonda Nasogástrica (SNG) / Orogástrica (SOG)</b></td>
            <td>El alimento se introduce directamente en la cámara gástrica mediante una sonda de material biocompatible (poliuretano o silicona) introducida por las fosas nasales o la cavidad oral (esta última preferente en neonatos por ser respiradores nasales obligados). Permite aprovechar la digestión fisiológica estomacal y el gradiente de acidez.</td>
          </tr>
          <tr>
            <td><b>Corto plazo (&lt; 4–6 semanas)</b></td>
            <td><b>Sonda Nasoduodenal (SND) / Nasoyeyunal (SNY)</b></td>
            <td>La sonda progresa más allá del píloro hacia la primera o segunda porción del intestino delgado. Está indicada de forma estricta en pacientes con gastroparesia grave, reflujo gastroesofágico severo con riesgo inminente de neumonía por aspiración, o episodios repetidos de vómitos intratables.</td>
          </tr>
          <tr>
            <td><b>Largo plazo (&gt; 4–6 semanas)</b></td>
            <td><b>Gastrostomía Quirúrgica o Endoscópica Percutánea (PEG)</b></td>
            <td>Acceso directo al estómago a través de la pared abdominal. Es el mecanismo de elección para soporte crónico en parálisis cerebral infantil, malformaciones craneofaciales o síndromes genéticos polimalformativos. Reduce el trauma mucoso nasal y mejora la calidad de vida y estética del paciente mediante el uso de botones gástricos de bajo perfil.</td>
          </tr>
          <tr>
            <td><b>Largo plazo (&gt; 4–6 semanas)</b></td>
            <td><b>Yeyunostomía Percutánea</b></td>
            <td>Acceso directo al yeyuno a través de la pared abdominal. Se reserva para casos donde el estómago está completamente inhabilitado por cirugías mayores, tumores, estenosis cáusticas o dismotilidad gástrica severa e irreversible.</td>
          </tr>
        </tbody>
      </table>

      <h4>Mecanismos por Vía Parenteral (Acceso Vascular)</h4>
      <p>Mecanismo de soporte crítico absoluto en el cual los nutrientes no pasan por el tubo digestivo, sino que se infunden directamente al torrente sanguíneo en forma de sustratos elementales.</p>
      <table>
        <thead>
          <tr>
            <th>Acceso</th>
            <th>Descripción</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Nutrición Parenteral Periférica (NPP)</b></td>
            <td>Infusión a través de venas de calibre superficial. Limitada por la osmolaridad de la solución para prevenir daño endotelial.</td>
          </tr>
          <tr>
            <td><b>Nutrición Parenteral Central (NPC)</b></td>
            <td>Infusión a través de catéteres venosos centrales (CVC) o catéteres centrales de inserción periférica (PICC), cuyos extremos se posicionan en la vena cava superior. Permite el uso de mezclas altamente osmolares e hiperconcentradas para cubrir fallas intestinales catastróficas (como el síndrome de intestino corto).</td>
          </tr>
        </tbody>
      </table>

      <h3>Fisiología de la lactancia materna</h3>
      <p>La lactancia materna exclusiva (LME) es el estándar de oro para la alimentación del lactante durante los primeros 6 meses de vida. Su composición dinámica se adapta a los requerimientos biológicos del niño a través de tres fases principales:</p>
      <ul>
        <li><b>Calostro (Días 1 a 5):</b> Fluido espeso y amarillento, de bajo volumen pero de alta densidad calórica y proteica. Destaca por su altísima concentración de inmunoglobulinas (principalmente IgA secretora), lactoferrina, leucocitos y factores de crecimiento celulares. Funciona como una "primera vacuna" que recubre la mucosa intestinal inmadura del recién nacido, protegiéndolo contra patógenos colonizadores.</li>
        <li><b>Leche de Transición (Días 2 a 14):</b> Se produce un aumento brusco en el volumen de secreción (alcanzando de 60 a 80 mL por toma). En esta fase disminuyen proporcionalmente las proteínas y las inmunoglobulinas, pero se incrementa la concentración de grasas, lactosa y calorías totales.</li>
        <li><b>Leche Madura (A partir del día 14):</b> Compuesta en un 88% por agua, cubre perfectamente las necesidades de hidratación. Aporta carbohidratos (predominantemente lactosa, que favorece la absorción de calcio y el desarrollo de la microbiota lactobacilar), grasas (incluyendo ácidos grasos poliinsaturados de cadena larga como el DHA, esenciales para la mielinización y el desarrollo retiniano) y proteínas altamente bioasimilables (alfa-lactoalbúmina).</li>
      </ul>
      <p><b>Beneficios Maternos:</b> Favorece la liberación de oxitocina, lo que estimula la contracción uterina posparto (previniendo hemorragias), acelera la recuperación del peso pregestacional y reduce significativamente el riesgo a largo plazo de padecer cáncer de mama y de ovario.</p>

      <h3>Lactancia artificial y transición a sólidos (beikost)</h3>
      <h4>Lactancia Artificial</h4>
      <p>Cuando la lactancia materna está contraindicada por razones médicas absolutas o no es factible, se recurre a fórmulas lácteas de inicio (etapa 1) o de continuación (etapa 2), adaptadas a partir de la leche de vaca.</p>
      <p><b>Regla de Preparación Estricta:</b> Para evitar trastornos hidroelectrolíticos (como la deshidratación hipernatrémica por sobreconcentración) o desnutrición (por dilución excesiva), la reconstitución estándar debe ser de 1 medida rasa de polvo por cada 30 mL (1 onza) de agua tibia previamente hervida (concentración aproximada al 13-14%).</p>
      <p><b>Esquema de Dosificación Volumétrica Estimada:</b></p>
      <table>
        <thead>
          <tr>
            <th>Edad</th>
            <th>Dosificación estimada</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>1 a 7 días</b></td>
            <td>8 tomas al día. Se inicia con volúmenes bajos, incrementando de 10 en 10 mL por día según la capacidad gástrica.</td>
          </tr>
          <tr>
            <td><b>2 semanas</b></td>
            <td>8 tomas al día de 70 a 90 mL por toma.</td>
          </tr>
          <tr>
            <td><b>2 meses</b></td>
            <td>7 tomas al día de 120 a 150 mL por toma.</td>
          </tr>
          <tr>
            <td><b>4 meses</b></td>
            <td>5 tomas al día de 180 a 200 mL por toma.</td>
          </tr>
          <tr>
            <td><b>Más de 5 meses</b></td>
            <td>4 tomas al día de 200 a 250 mL por toma.</td>
          </tr>
        </tbody>
      </table>

      <h4>Alimentación Complementaria (Beikost)</h4>
      <p>Inicia obligatoriamente a los 6 meses de vida. No debe postergarse ni adelantarse, ya que el lactante requiere hitos específicos de maduración psicomotora y fisiológica:</p>
      <ul>
        <li><b>Requisitos Clínicos:</b> Sostén cefálico estable, desaparición completa del reflejo de extrusión (tendencia a escupir los sólidos con la lengua), capacidad de mantener la bipedestación con apoyo y manifestación activa de interés por la comida.</li>
        <li><b>Esquema de Introducción:</b> Se inicia incorporando una comida principal (almuerzo) en forma de puré o papilla suave y homogénea que contenga verduras de sabor suave asociadas a una fuente de proteína animal (carne de vacuno magra, pollo o pavo). Posteriormente se añade el puré de frutas como postre. El agua libre debe ofrecerse de manera sistemática desde el inicio de los sólidos.</li>
      </ul>
      <p><b>Restricciones Críticas antes de los 12 meses:</b></p>
      <ul>
        <li><b>Miel de abejas:</b> Prohibida terminantemente por el riesgo de botulismo del lactante (debido a las esporas de <i>Clostridium botulinum</i> en un tubo digestivo inmaduro).</li>
        <li><b>Sal y Azúcares añadidos:</b> Evitar sobrecargar la función renal y prevenir la preferencia precoz por sabores hiperpalatables.</li>
        <li><b>Verduras de hoja verde (Espinacas, Acelgas):</b> Alto contenido de nitritos que pueden provocar metahemoglobinemia ("síndrome del bebé azul").</li>
      </ul>

      <h3>Malnutrición y enfoque clínico</h3>
      <h4>Malnutrición por Exceso: Obesidad Infantil</h4>
      <p>La obesidad infantil se reconoce actualmente como una enfermedad crónica multifactorial compleja. Su abordaje debe realizarse bajo el modelo socioecológico, el cual entiende que el peso del niño está determinado por múltiples capas de influencia: factores biológicos intrínsecos (genética, diabetes gestacional paterna), el microambiente familiar (hábitos alimentarios de los cuidadores, sedentarismo, tiempo de exposición a pantallas superior a lo recomendado) y determinantes macroambientales (acceso a alimentos ultraprocesados, políticas escolares de actividad física).</p>

      <h4>Malnutrición por Déficit: Falla de Medro o Estancamiento Ponderal</h4>
      <p>Se define como la incapacidad del lactante o niño pequeño para mantener una velocidad de crecimiento y ganancia de peso óptima para su edad y sexo. En contextos modernos, se asocia predominantemente a patologías orgánicas subyacentes (malabsorción, cardiopatías congénitas) o causas psicosociales (vulnerabilidad socioeconómica, negligencia o técnicas de alimentación deficientes).</p>
      <ol>
        <li>Peso para la Edad inferior o igual al Percentil 3 de forma persistente.</li>
        <li>Peso real inferior al 80% del peso ideal esperado para la talla.</li>
        <li>Evidencia gráfica en la curva de crecimiento de una caída de 2 o más líneas principales de percentiles de forma consecutiva.</li>
      </ol>
      <p><b>Nota en Desnutrición Grave:</b> En cuadros de desnutrición proteica pura (Kwashiorkor), el hallazgo de edema generalizado (por hipoalbuminemia severa y disminución de la presión oncótica) puede enmascarar la pérdida real de masa magra, simulando un peso falsamente normal.</p>

      <h3>Alergia a la proteína de la leche de vaca (APLV)</h3>
      <p>La APLV es la alergia alimentaria más prevalente en la infancia. Fisiopatológicamente se clasifica según su mecanismo inmunológico:</p>
      <ul>
        <li><b>Mediadas por IgE:</b> Aparición rápida de síntomas (desde minutos hasta 2 horas post-exposición). Clínicamente cursa con manifestaciones cutáneas (urticaria aguda, angioedema), respiratoria (sibilancias) o gastrointestinales agudas (vómitos explosivos). Existe un riesgo inminente de anafilaxia. El diagnóstico se apoya en el <i>Prick Test</i> cutáneo o en la cuantificación de IgE específica en suero.</li>
        <li><b>No Mediadas por IgE (Celulares):</b> Subagudas o crónicas (aparecen horas o días después). La entidad más frecuente es la proctocolitis alérgica, manifestada por deposiciones con hilos de sangre y mucosidad en un lactante que aparenta estar sano y con buen incremento ponderal. Otras formas incluyen la enteropatía por proteínas alimentarias y el síndrome FPIES (shock inducido por proteínas alimentarias). El diagnóstico es estrictamente clínico, fundamentado en la resolución de los síntomas tras la eliminación del alérgeno.</li>
      </ul>
      <p><b>Protocolo de Manejo Clínico:</b></p>
      <ul>
        <li><b>Paso 1 (Dieta de Exclusión):</b> Suspensión total de lácteos y derivados por un periodo de 2 a 4 semanas. Si el lactante recibe LME, la madre debe realizar una dieta de exclusión estricta de lácteos (suplementando a la madre con Calcio). Si el niño toma fórmula artificial, se indica el cambio inmediato a una Fórmula Extensamente Hidrolizada (FEH) (donde las proteínas lácteas están fragmentadas en péptidos pequeños no antigénicos). En casos severos que no responden a FEH, se prescriben fórmulas elementales basadas en aminoácidos libres.</li>
      </ul>

      <h3>Soporte nutricional especializado (logística de infusión)</h3>
      <p>Cuando se implementan los mecanismos enterales y parenterales descritos en el punto anterior, la administración clínica debe ajustarse a protocolos volumétricos y metabólicos estrictos:</p>

      <h4>Nutrición Enteral (NE)</h4>
      <ul>
        <li><b>Continua:</b> Infusión por bomba durante 12–24 horas. Indicada en yeyunostomías o sondas transpilóricas para optimizar la absorción de nutrientes, disminuir el residuo gástrico y evitar el síndrome de dumping intestinal.</li>
        <li><b>Intermitente / Bolos:</b> Administración mediante jeringa o por gravedad en un rango de 15 a 30 minutos, fraccionada de 4 a 8 veces al día. Imita el patrón fisiológico gástrico y se reserva de manera exclusiva para accesos estomacales (SNG o Gastrostomía).</li>
        <li><b>Complicaciones:</b> Desplazamiento u obstrucción de la sonda, lesiones mecánicas en la mucosa nasal, distensión abdominal y, en casos de gastrostomía, el síndrome de enterramiento del botón (<i>buried bumper syndrome</i>).</li>
      </ul>

      <h4>Nutrición Parenteral (NP)</h4>
      <p>Indicada de forma absoluta cuando el tracto gastrointestinal no es funcionante o requiere reposo absoluto por un periodo previsto mayor o igual a 5 días en el niño, o si la ingesta enteral es inferior al 50% durante más de 7 días.</p>
      <ul>
        <li><b>Proteínas (Aminoácidos):</b> Iniciando con 1.5 g/kg/día hasta alcanzar metas de 3.5 g/kg/día para promover el anabolismo.</li>
        <li><b>Lípidos:</b> Emulsiones lipídicas de tercera generación (SMOF: Soya, Triglicéridos de cadena media, Oliva y Pescado) de 2 a 4 g/kg/día, vigilando los niveles de triglicéridos plasmáticos.</li>
        <li><b>Vía Periférica:</b> Limitada a fórmulas con osmolaridad máxima entre 600 y 800 mOsm/L para evitar el riesgo inmediato de flebitis química y necrosis tisular.</li>
        <li><b>Vía Central:</b> Permite la infusión de soluciones hiperosmolares de hasta 1800 mOsm/L, posibilitando altas concentraciones de glucosa y nutrientes necesarios para cubrir demandas metabólicas elevadas.</li>
      </ul>

      <h3>Dietas vegetarianas y veganas en pediatría</h3>
      <p>Las sociedades científicas de pediatría coinciden en que una dieta basada en plantas puede ser nutrimentamente adecuada en la infancia, siempre y cuando esté rigurosamente planificada y supervisada por un especialista. Debido a la acelerada velocidad de crecimiento y al desarrollo neurológico, existen nutrientes críticos que deben ser monitorizados y suplementados:</p>
      <ul>
        <li><b>Vitamina B12 (Cobalamina):</b> Suplementación obligatoria e irremplazable en pacientes veganos y vegetarianos estrictos. El déficit de B12 en lactantes e infantes provoca anemia megaloblástica y daños neurológicos severos que pueden ser irreversibles (apatía, regresión en los hitos del desarrollo, hipotonía).</li>
        <li><b>Proteínas:</b> Debido a que las proteínas de origen vegetal poseen una menor digestibilidad y un perfil de aminoácidos limitante, se recomienda incrementar el aporte proteico total entre un 20% y un 30% en preescolares vegetarianos en comparación con los requerimientos de niños omnívoros.</li>
        <li><b>Otros Nutrientes bajo Alerta:</b> Vitamina D, Hierro no hemo (requiere asociarse con Vitamina C para mejorar su absorción), Zinc, Calcio y ácidos grasos Omega-3 (DHA).</li>
      </ul>

      <h3>Métricas de crecimiento: velocidad de ganancia ponderal diaria</h3>
      <p>Como herramienta fundamental en la consulta pediátrica, la evaluación del incremento diario del peso corporal permite pesquisar de forma precoz desviaciones en la curva nutricional. Los rangos de ganancia ponderal promedio esperados son los siguientes:</p>
      <table>
        <thead>
          <tr>
            <th>Intervalo</th>
            <th>Ganancia ponderal promedio</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>0 a 3 meses</b></td>
            <td>25 a 30 gramos/día</td>
          </tr>
          <tr>
            <td><b>3 a 6 meses</b></td>
            <td>17 a 18 gramos/día</td>
          </tr>
          <tr>
            <td><b>6 a 9 meses</b></td>
            <td>12 a 13 gramos/día</td>
          </tr>
          <tr>
            <td><b>9 a 12 meses</b></td>
            <td>9 a 10 gramos/día</td>
          </tr>
          <tr>
            <td><b>12 a 24 meses (1 a 2 años)</b></td>
            <td>7.5 gramos/día</td>
          </tr>
        </tbody>
      </table>
      <p><b>Nota de Estandarización:</b> Para la evaluación nutricional oficial en menores de 5 años, se deben emplear los patrones internacionales de crecimiento de la OMS 2006, los cuales establecen al lactante sano amamantado bajo condiciones óptimas como el modelo estándar de crecimiento y desarrollo de referencia.</p>
    `
  },
   'ped-2': {
    title: 'El recién nacido',
    html: `
      <h3>EL RECIÉN NACIDO</h3>
      <p>El recién nacido o neonato es el niño desde el nacimiento hasta los 28 días de vida. En este período crítico ocurren adaptaciones rápidas a la vida extrauterina: inicio de la respiración, cambios circulatorios, termorregulación y alimentación. La valoración oportuna permite reconocer la normalidad y detectar a tiempo las situaciones de riesgo. Este informe resume la clasificación, los métodos de estimación de la edad gestacional, el examen físico, la atención en sala de partos y los criterios de hospitalización y alta.</p>

      <h4>Adaptación a la vida extrauterina</h4>
      <table>
        <thead>
          <tr>
            <th>Sistema</th>
            <th>Cambio al nacer</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Respiratorio</b></td>
            <td>Se reabsorbe el líquido pulmonar, se expanden los alvéolos y el surfactante evita su colapso.</td>
          </tr>
          <tr>
            <td><b>Circulatorio</b></td>
            <td>Disminuye la resistencia pulmonar y se cierran funcionalmente el foramen oval y el conducto arterioso; el conducto venoso deja de tener flujo.</td>
          </tr>
          <tr>
            <td><b>Térmico</b></td>
            <td>Pierde calor por evaporación, conducción, convección y radiación. Produce calor sobre todo con la grasa parda.</td>
          </tr>
          <tr>
            <td><b>Metabólico</b></td>
            <td>Al cortarse el aporte placentario moviliza sus reservas de glucógeno; hay riesgo de hipoglucemia.</td>
          </tr>
          <tr>
            <td><b>Hepático y hematológico</b></td>
            <td>Hígado inmaduro y mayor destrucción de glóbulos rojos (ictericia fisiológica); poca vitamina K.</td>
          </tr>
          <tr>
            <td><b>Renal y digestivo</b></td>
            <td>Primera orina y expulsión del meconio; inicia la alimentación.</td>
          </tr>
          <tr>
            <td><b>Inmunológico</b></td>
            <td>Inmunidad inmadura; depende de la IgG materna y de la IgA de la leche.</td>
          </tr>
        </tbody>
      </table>

      <h4>Clasificación</h4>
      <ul>
        <li><b>Según la edad cronológica</b>
          <ul>
            <li><b>Neonatal precoz:</b> primeros 7 días (inmediato: primeras 24 horas; mediato: del día 2 al 7).</li>
            <li><b>Neonatal tardío:</b> del día 8 al 28.</li>
          </ul>
        </li>
        <li><b>Según la edad gestacional</b>
          <table>
            <thead>
              <tr>
                <th>Categoría</th>
                <th>Semanas</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>Pretérmino</b></td>
                <td>Menos de 37</td>
              </tr>
              <tr>
                <td><b>A término</b></td>
                <td>37 0/7 a 41 6/7</td>
              </tr>
              <tr>
                <td><b>Postérmino</b></td>
                <td>42 o más</td>
              </tr>
            </tbody>
          </table>
        </li>
        <li><b>Según el peso al nacer</b>
          <table>
            <thead>
              <tr>
                <th>Categoría</th>
                <th>Peso</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>Macrosómico</b></td>
                <td>4.000 g o más (algunos autores: más de 4.000 g)</td>
              </tr>
              <tr>
                <td><b>Peso adecuado</b></td>
                <td>2.500 a 3.999 g</td>
              </tr>
              <tr>
                <td><b>Bajo peso</b></td>
                <td>Menos de 2.500 g</td>
              </tr>
              <tr>
                <td><b>Muy bajo peso</b></td>
                <td>Menos de 1.500 g</td>
              </tr>
              <tr>
                <td><b>Extremadamente bajo peso</b></td>
                <td>Menos de 1.000 g</td>
              </tr>
            </tbody>
          </table>
        </li>
        <li><b>Según el peso para la edad gestacional</b>
          <p>Las curvas de Battaglia y Lubchenco relacionan el peso con la edad gestacional:</p>
          <ul>
            <li><b>PEG (pequeño):</b> por debajo del percentil 10.</li>
            <li><b>AEG (adecuado):</b> entre los percentiles 10 y 90.</li>
            <li><b>GEG (grande):</b> por encima del percentil 90.</li>
          </ul>
        </li>
        <li><b>Subclasificación del pretérmino (OMS)</b>
          <ul>
            <li><b>Extremadamente prematuro:</b> menos de 28 semanas.</li>
            <li><b>Muy prematuro:</b> 28 a menos de 32 semanas.</li>
            <li><b>Moderado a tardío:</b> 32 a menos de 37 semanas (tardío: 34 a 36 6/7).</li>
          </ul>
        </li>
      </ul>

      <h4>Estimación de la edad gestacional</h4>
      <ul>
        <li><b>Método de Capurro</b>
          <p><b>Capurro somático:</b> valora forma de la oreja, glándula mamaria, formación del pezón, textura de la piel y pliegues plantares. Semanas = (204 + puntos) / 7.</p>
          <p><b>Capurro somático-neurológico:</b> omite la formación del pezón y añade el signo de la bufanda y la caída de la cabeza. Semanas = (200 + puntos) / 7.</p>
          <p><b>Interpretación:</b> postérmino, 42 semanas o más; a término, 37 a 41 6/7; prematuro leve, 35 a 36 6/7; moderado, 32 a 34 6/7; extremo, menos de 32. Estos grupos pueden diferir de los de la OMS.</p>
        </li>
        <li><b>Método de Dubowitz</b>
          <p>Combina 11 criterios externos y 10 neurológicos. Es detallado, pero requiere más tiempo.</p>
        </li>
        <li><b>Nuevo Ballard</b>
          <p>Simplifica el Dubowitz a 6 signos neuromusculares (postura, ventana cuadrada, rebote del brazo, ángulo poplíteo, signo de la bufanda y talón-oreja) y 6 físicos (piel, lanugo, superficie plantar, mamas, ojos/orejas y genitales). Permite evaluar prematuros extremos.</p>
          <table>
            <thead>
              <tr>
                <th>Pts</th>
                <th>-10</th>
                <th>-5</th>
                <th>0</th>
                <th>5</th>
                <th>10</th>
                <th>15</th>
                <th>20</th>
                <th>25</th>
                <th>30</th>
                <th>35</th>
                <th>40</th>
                <th>45</th>
                <th>50</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>Sem</b></td>
                <td>20</td>
                <td>22</td>
                <td>24</td>
                <td>26</td>
                <td>28</td>
                <td>30</td>
                <td>32</td>
                <td>34</td>
                <td>36</td>
                <td>38</td>
                <td>40</td>
                <td>42</td>
                <td>44</td>
              </tr>
            </tbody>
          </table>
        </li>
      </ul>

      <h4>Examen físico</h4>
      <p>Se realiza en ambiente cálido, poco después del nacimiento (alrededor de la primera hora, ya estabilizado) y antes del alta.</p>
      <ul>
        <li><b>Signos vitales y medidas</b>
          <table>
            <thead>
              <tr>
                <th>Parámetro</th>
                <th>Valor de referencia en el recién nacido a término</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>Frecuencia cardíaca</b></td>
                <td>120 a 160 lpm (puede variar con el sueño o el llanto)</td>
              </tr>
              <tr>
                <td><b>Frecuencia respiratoria</b></td>
                <td>30 a 60 rpm</td>
              </tr>
              <tr>
                <td><b>Temperatura axilar</b></td>
                <td>36,5 a 37,5 °C</td>
              </tr>
              <tr>
                <td><b>Perímetro cefálico</b></td>
                <td>35 ± 2 cm</td>
              </tr>
              <tr>
                <td><b>Perímetro abdominal</b></td>
                <td>Similar o algo menor que el torácico</td>
              </tr>
            </tbody>
          </table>
          <p><b>Evaluación general y somatometría:</b> <b>Apariencia:</b> actividad, tono, postura y nivel de conciencia. <b>Signos vitales:</b> frecuencia cardíaca, respiratoria, temperatura y saturación de oxígeno. <b>Peso:</b> 2.500 a 3.999 g. <b>Talla:</b> 48 a 52 cm. <b>Perímetro cefálico:</b> 33 a 37 cm. <b>Perímetro torácico:</b> 30 a 35 cm. Es normal perder hasta 7 a 10 % del peso en los primeros días y recuperarlo hacia los 10 a 14 días.</p>
        </li>
        <li><b>Examen segmentario</b>
          <table>
            <thead>
              <tr>
                <th>Región</th>
                <th>Qué se evalúa o es habitual</th>
                <th>Signos de alarma o alteraciones</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>Piel</b></td>
                <td>Color rosado, vérnix, lanugo, turgencia. Benignos: eritema tóxico, melanocitosis dérmica (mancha mongólica), acrocianosis inicial</td>
                <td>Cianosis central, palidez, ictericia en las primeras 24 horas</td>
              </tr>
              <tr>
                <td><b>Cabeza</b></td>
                <td>Fontanelas, suturas, moldeamiento. <b>Caput succedaneum</b> (cruza suturas); <b>cefalohematoma</b> (no las cruza)</td>
                <td>Fontanela abombada o deprimida, micro o macrocefalia, hematoma que crece</td>
              </tr>
              <tr>
                <td><b>Ojos</b></td>
                <td>Simetría, reflejo rojo; edema palpebral transitorio</td>
                <td>Reflejo rojo ausente o blanco, micro o anoftalmía</td>
              </tr>
              <tr>
                <td><b>Nariz y boca</b></td>
                <td>Permeabilidad de coanas, paladar, simetría; <b>perlas de Epstein</b> benignas</td>
                <td>Atresia de coanas, labio y paladar hendidos</td>
              </tr>
              <tr>
                <td><b>Oídos</b></td>
                <td>Forma, tamaño e implantación</td>
                <td>Microtia, anotia, atresia del conducto, implantación baja</td>
              </tr>
              <tr>
                <td><b>Cuello y clavículas</b></td>
                <td>Cuello corto; movilidad, masas, palpación de clavículas</td>
                <td>Tortícolis, pterigion colli, fractura clavicular</td>
              </tr>
              <tr>
                <td><b>Tórax</b></td>
                <td>Respiración, auscultación, pulsos. La hipertrofia mamaria con secreción suele ser fisiológica</td>
                <td>Quejido, tiraje, soplo con síntomas, pulsos femorales débiles</td>
              </tr>
              <tr>
                <td><b>Abdomen</b></td>
                <td>Cilíndrico; cordón con 2 arterias y 1 vena</td>
                <td>Distensión, onfalitis, onfalocele, abdomen excavado (hernia diafragmática)</td>
              </tr>
              <tr>
                <td><b>Genitales y ano</b></td>
                <td>Meato urinario, descenso testicular, labios. La fimosis y la adherencia del prepucio son fisiológicas</td>
                <td>Ambigüedad genital, hipospadias, ano imperforado, heces por vagina</td>
              </tr>
              <tr>
                <td><b>Columna y extremidades</b></td>
                <td>Simetría, movilidad; maniobras de Ortolani y Barlow</td>
                <td>Displasia de cadera, polidactilia, sindactilia, defectos de columna</td>
              </tr>
              <tr>
                <td><b>Neurológico</b></td>
                <td>Postura en flexión, tono, llanto; reflejos de Moro, succión, búsqueda, prensión, marcha y Babinski</td>
                <td>Hipotonía, convulsiones, llanto débil o agudo, reflejos ausentes o asimétricos</td>
              </tr>
            </tbody>
          </table>
          <p><b>Piel según la madurez:</b></p>
          <table>
            <thead>
              <tr>
                <th>Pretérmino</th>
                <th>A término</th>
                <th>Postérmino</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Delgada, gelatinosa, venas visibles, lanugo y vérnix abundantes; ictericia más frecuente</td>
                <td>Rosada, más gruesa, lanugo escaso, restos de vérnix, leve edema o descamación</td>
                <td>Seca, suelta, agrietada, con descamación; puede tener tinte verdoso, amarronado o amarillento (meconio)</td>
              </tr>
            </tbody>
          </table>
          <p><b>Otros hallazgos frecuentes de la piel:</b> <b>Millium:</b> puntos blancos en nariz y mejillas, desaparecen solos. <b>Nevus simple (mancha salmón)</b> en párpados o nuca, benigno. <b>Hemangiomas y manchas en vino de Oporto:</b> requieren seguimiento o estudio.</p>
          <p><b>Cabeza y fontanelas:</b> <b>Fontanela anterior o bregmática:</b> romboidal; cierra entre los 9 y 18 meses. <b>Fontanela posterior u occipital:</b> triangular; cierra hacia las 6 a 8 semanas. <b>Anterior abombada:</b> hidrocefalia, hemorragia intracraneal, hematoma subdural o meningoencefalitis. <b>Deprimida:</b> deshidratación. <b>Muy grande:</b> osteogénesis imperfecta, hipotiroidismo congénito, entre otras. <b>Hemorragia subgaleal:</b> colección blanda y extensa que crece; es una urgencia.</p>
          <p><b>Ojos, nariz, oídos y boca:</b> <b>Ojos:</b> suelen estar edematosos y cerrados, con apertura espontánea. Evaluar hipotelorismo, hipertelorismo, epicanto (puede ser normal), miosis o midriasis, micro o macroftalmía, exoftalmos y anoftalmos. <b>Nariz:</b> forma, tamaño, permeabilidad y secreciones. Alteraciones: estenosis o atresia de coanas, tabique aplanado o desviado. <b>Oídos:</b> blandos y flexibles; el conducto estrecho dificulta la otoscopia. Buscar fositas y apéndices preauriculares. <b>Microtia:</b> grado 1, oreja pequeña casi normal; grado 2, parte de la anatomía reconocible; grado 3, pequeño rudimento; grado 4 (anotia), ausencia de oreja. <b>Boca:</b> tamaño, mandíbula, paladar y simetría. Buscar macrostomia, microstomia, micrognatia y fisura palatina (incompleta, unilateral o bilateral).</p>
          <p><b>Tórax y abdomen:</b> <b>Tórax:</b> estructura, musculatura, glándula mamaria, respiración, color y pulsos. Alteraciones: dextrocardia y hernia diafragmática. <b>Abdomen:</b> inspección, auscultación, palpación y percusión; descartar meteorismo, masas y onfalitis.</p>
          <p><b>Genitales:</b></p>
          <table>
            <thead>
              <tr>
                <th>Edad gestacional</th>
                <th>Longitud del pene</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>30 semanas</td>
                <td>2,1 a 2,9 cm</td>
              </tr>
              <tr>
                <td>34 semanas</td>
                <td>2,6 a 3,4 cm</td>
              </tr>
              <tr>
                <td>A término</td>
                <td>3,1 a 3,9 cm</td>
              </tr>
            </tbody>
          </table>
          <p><b>Masculino:</b> tamaño y configuración, posición del meato, testículos y escroto. Alteraciones: hipospadias, epispadias, criptorquidia, atresia uretral, hidrocele y hernia inguinoescrotal. <b>Femenino:</b> tamaño del clítoris, labios y orificios vaginal y uretral. Alteraciones: hiperplasia suprarrenal congénita, ausencia de apertura vaginal, fístula rectovaginal y sinequia de labios. El flujo blanquecino o un leve sangrado vaginal suelen ser hormonales.</p>
          <p><b>Reflejos primitivos:</b></p>
          <table>
            <thead>
              <tr>
                <th>Reflejo</th>
                <th>Cómo se obtiene y respuesta</th>
                <th>Desaparece aprox.</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>Moro</b></td>
                <td>Al dejar caer suavemente la cabeza hacia atrás (sostenida): abre los brazos y abraza</td>
                <td>4 a 6 meses</td>
              </tr>
              <tr>
                <td><b>Búsqueda</b></td>
                <td>Rozar la mejilla: gira la boca hacia el estímulo</td>
                <td>3 a 4 meses</td>
              </tr>
              <tr>
                <td><b>Succión</b></td>
                <td>Objeto en la boca: succiona</td>
                <td>Se vuelve voluntaria hacia los 4 meses</td>
              </tr>
              <tr>
                <td><b>Prensión palmar</b></td>
                <td>Presión en la palma: cierra la mano</td>
                <td>3 a 6 meses</td>
              </tr>
              <tr>
                <td><b>Prensión plantar</b></td>
                <td>Presión bajo los dedos: los flexiona</td>
                <td>9 a 12 meses</td>
              </tr>
              <tr>
                <td><b>Marcha</b></td>
                <td>Pies sobre superficie firme: da pasos</td>
                <td>2 meses</td>
              </tr>
              <tr>
                <td><b>Tónico cervical</b></td>
                <td>Girar la cabeza: extiende el brazo de ese lado y flexiona el contrario</td>
                <td>4 a 6 meses</td>
              </tr>
              <tr>
                <td><b>Babinski</b></td>
                <td>Estimular la planta: eleva el dedo gordo</td>
                <td>12 a 24 meses</td>
              </tr>
            </tbody>
          </table>
        </li>
        <li><b>Ictericia: zonas de Kramer</b>
          <table>
            <thead>
              <tr>
                <th>Zona</th>
                <th>Extensión</th>
                <th>Bilirrubina aproximada</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>Cabeza y cuello</td>
                <td>6 mg/dl</td>
              </tr>
              <tr>
                <td>2</td>
                <td>Tronco hasta el ombligo</td>
                <td>9 mg/dl</td>
              </tr>
              <tr>
                <td>3</td>
                <td>Desde el ombligo hasta las rodillas</td>
                <td>12 mg/dl</td>
              </tr>
              <tr>
                <td>4</td>
                <td>Brazos y piernas</td>
                <td>15 mg/dl</td>
              </tr>
              <tr>
                <td>5</td>
                <td>Palmas y plantas</td>
                <td>Más de 15 mg/dl</td>
              </tr>
            </tbody>
          </table>
          <p>La escala de Kramer es solo orientativa. La decisión de tratar requiere medir la bilirrubina (sérica o transcutánea) e interpretarla según las horas de vida, la edad gestacional y los factores de riesgo. Toda ictericia en las primeras 24 horas es patológica.</p>
        </li>
        <li><b>Micciones y evacuaciones</b>
          <p>La primera micción y la expulsión de meconio suelen ocurrir en las primeras 24 horas; su retraso debe evaluarse. Las heces pasan de meconio a transicionales y luego amarillas hacia el día 4 o 5. Hacia el día 6 se esperan 6 o más micciones diarias.</p>
          <table>
            <thead>
              <tr>
                <th>Día</th>
                <th>Micciones</th>
                <th>Deposiciones</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>1</td>
                <td>Meconio</td>
              </tr>
              <tr>
                <td>2</td>
                <td>1 a 2</td>
                <td>1 a 2, meconio</td>
              </tr>
              <tr>
                <td>3</td>
                <td>2 a 4</td>
                <td>1 a 2, meconio o transición</td>
              </tr>
              <tr>
                <td>4</td>
                <td>2 a 4</td>
                <td>2 a 4, transición</td>
              </tr>
              <tr>
                <td>5</td>
                <td>5 a 6</td>
                <td>2 a 4, transición o amarillas</td>
              </tr>
              <tr>
                <td>6</td>
                <td>Más de 6</td>
                <td>3 o más, amarillas</td>
              </tr>
            </tbody>
          </table>
          <p>Las cifras son orientativas y varían según la alimentación.</p>
        </li>
      </ul>

      <h4>Atención en sala de partos</h4>
      <ul>
        <li><b>Valoración inicial y cuidados de rutina</b>
          <p>Se responden tres preguntas: ¿es a término?, ¿tiene buen tono?, ¿respira o llora? Si el recién nacido está vigoroso:</p>
          <ul>
            <li>Secar, abrigar y colocar en contacto piel con piel con la madre.</li>
            <li>Diferir el pinzamiento del cordón al menos 60 segundos.</li>
            <li>No aspirar de forma rutinaria; solo si se sospecha obstrucción de la vía aérea.</li>
            <li>Iniciar la lactancia materna en la primera hora.</li>
            <li>Cuidar el cordón limpio y seco; usar clorhexidina en entornos de alta mortalidad neonatal o para reemplazar sustancias nocivas, según protocolo.</li>
            <li>Administrar vitamina K1 intramuscular: 1 mg si pesa 1.500 g o más; 0,5 mg si pesa menos.</li>
            <li>Aplicar profilaxis ocular según protocolo, identificar y tomar medidas antropométricas.</li>
            <li>Diferir el primer baño al menos 24 horas.</li>
          </ul>
        </li>
        <li><b>Test de Apgar</b>
          <p>Se aplica al minuto 1 y al minuto 5; si el puntaje es menor de 7, se repite cada 5 minutos hasta los 20 minutos. No se usa para decidir si iniciar la reanimación.</p>
          <table>
            <thead>
              <tr>
                <th>Signo</th>
                <th>0</th>
                <th>1</th>
                <th>2</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>Apariencia (color)</b></td>
                <td>Cianosis o palidez generalizada</td>
                <td>Cuerpo rosado, extremidades azules</td>
                <td>Completamente rosado</td>
              </tr>
              <tr>
                <td><b>Pulso</b></td>
                <td>Ausente</td>
                <td>Menos de 100 lpm</td>
                <td>100 lpm o más</td>
              </tr>
              <tr>
                <td><b>Gesto (respuesta a estímulos)</b></td>
                <td>Sin respuesta</td>
                <td>Mueca</td>
                <td>Llanto, tos o estornudo</td>
              </tr>
              <tr>
                <td><b>Actividad (tono)</b></td>
                <td>Flácido</td>
                <td>Alguna flexión</td>
                <td>Movimientos activos</td>
              </tr>
              <tr>
                <td><b>Respiración</b></td>
                <td>Ausente</td>
                <td>Lenta o irregular</td>
                <td>Buena, llanto fuerte</td>
              </tr>
            </tbody>
          </table>
          <p><b>Interpretación:</b> 7 a 10, buenas condiciones; 4 a 6, depresión moderada; 0 a 3, depresión severa.</p>
        </li>
        <li><b>Test de Silverman-Andersen</b>
          <p>Valora la dificultad respiratoria; a mayor puntaje, peor condición.</p>
          <table>
            <thead>
              <tr>
                <th>Signo</th>
                <th>0</th>
                <th>1</th>
                <th>2</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>Movimiento toracoabdominal</b></td>
                <td>Sincrónico</td>
                <td>Tórax inmóvil, abdomen se mueve</td>
                <td>Disociado (balanceo)</td>
              </tr>
              <tr>
                <td><b>Tiraje intercostal</b></td>
                <td>Ausente</td>
                <td>Leve</td>
                <td>Marcado</td>
              </tr>
              <tr>
                <td><b>Retracción xifoidea</b></td>
                <td>Ausente</td>
                <td>Leve</td>
                <td>Marcada</td>
              </tr>
              <tr>
                <td><b>Aleteo nasal</b></td>
                <td>Ausente</td>
                <td>Leve</td>
                <td>Marcado</td>
              </tr>
              <tr>
                <td><b>Quejido espiratorio</b></td>
                <td>Ausente</td>
                <td>Audible con estetoscopio</td>
                <td>Audible sin estetoscopio</td>
              </tr>
            </tbody>
          </table>
          <p><b>0:</b> sin dificultad; <b>1 a 3:</b> leve; <b>4 a 6:</b> moderada; <b>7 a 10:</b> severa.</p>
        </li>
        <li><b>Reanimación neonatal (AHA/AAP 2025)</b>
          <p><b>Pasos iniciales:</b> calor, secado, posición de la vía aérea y estimulación. Si hay apnea, respiración boqueante o frecuencia cardíaca menor de 100 lpm: <b>ventilación a presión positiva</b>, 30 a 60 por minuto, idealmente iniciada en el primer minuto. <b>Oxígeno inicial:</b> aire ambiente (21 %) en 35 semanas o más; en menores de 32 semanas, 30 % o más. Ajustar con oximetría. Verificar que la ventilación sea efectiva: el signo principal es el aumento de la frecuencia cardíaca. Si la frecuencia sigue por debajo de 60 lpm tras ventilación efectiva: <b>compresiones torácicas coordinadas (3:1)</b>, asegurar vía aérea y oxígeno al 100 %. Si persiste por debajo de 60 lpm: <b>adrenalina</b>, preferiblemente intravenosa o intraósea, según protocolo.</p>
        </li>
        <li><b>Alimentación, termorregulación y prevención</b>
          <p><b>Lactancia materna exclusiva y a demanda</b>, de 8 a 12 tomas al día. El calostro aporta anticuerpos. Mantener la cadena de calor: sala cálida, secado, gorro y contacto piel con piel. El <b>método canguro</b> beneficia al prematuro o de bajo peso. Vacunas <b>BCG</b> y <b>antihepatitis B</b> según el esquema nacional, idealmente en las primeras 24 horas. <b>Tamizajes:</b> metabólico, auditivo, visual (reflejo rojo) y de cardiopatías con oximetría. Dejar registro de la huella plantar o palmar, pulsera de identificación y datos de la madre.</p>
        </li>
        <li><b>Problemas frecuentes del recién nacido</b>
          <table>
            <thead>
              <tr>
                <th>Problema</th>
                <th>Claves para reconocerlo</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>Taquipnea transitoria</b></td>
                <td>Respiración rápida por retraso en reabsorber líquido pulmonar; más frecuente tras cesárea; mejora en 24 a 72 horas.</td>
              </tr>
              <tr>
                <td><b>Síndrome de dificultad respiratoria</b></td>
                <td>Déficit de surfactante, sobre todo en prematuros; quejido y tiraje progresivos.</td>
              </tr>
              <tr>
                <td><b>Aspiración de meconio</b></td>
                <td>Líquido amniótico teñido y dificultad respiratoria.</td>
              </tr>
              <tr>
                <td><b>Sepsis neonatal</b></td>
                <td>Mala alimentación, letargo, fiebre o hipotermia, apnea; es una urgencia.</td>
              </tr>
              <tr>
                <td><b>Hipoglucemia</b></td>
                <td>Glucemia menor de 45 mg/dl; temblores, letargo o ningún síntoma.</td>
              </tr>
              <tr>
                <td><b>Hipotermia</b></td>
                <td>Temperatura menor de 36,5 °C.</td>
              </tr>
              <tr>
                <td><b>Asfixia perinatal</b></td>
                <td>Depresión al nacer, acidosis y posible encefalopatía.</td>
              </tr>
              <tr>
                <td><b>Ictericia</b></td>
                <td>Fisiológica: aparece después de las 24 horas. Patológica: antes de las 24 horas, ascenso rápido o prolongada.</td>
              </tr>
              <tr>
                <td><b>Traumatismos del parto</b></td>
                <td>Fractura de clavícula, lesión del plexo braquial, cefalohematoma.</td>
              </tr>
            </tbody>
          </table>
        </li>
        <li><b>Signos de alarma</b>
          <ul>
            <li>No se alimenta o vomita todo; vómito verde.</li>
            <li>Respiración de 60 o más por minuto, quejido, tiraje o pausas.</li>
            <li>Temperatura de 37,5 °C o más, o menor de 35,5 °C.</li>
            <li>Convulsiones, letargo o se mueve solo al estimularlo.</li>
            <li>Cianosis, ictericia en el primer día o en palmas y plantas.</li>
            <li>Ombligo enrojecido o con pus; no orinar o no evacuar.</li>
          </ul>
        </li>
      </ul>

      <h4>Criterios de hospitalización</h4>
      <p>Varían según la institución. Entre los más usados:</p>
      <ul>
        <li>Prematuridad menor de 34 semanas o peso muy bajo (algunos protocolos usan menos de 1.700 g).</li>
        <li>Apgar bajo persistente a los 5 minutos o necesidad de reanimación avanzada.</li>
        <li>Dificultad respiratoria, cianosis o apnea.</li>
        <li>Riesgo o signos de infección, fiebre o hipotermia.</li>
        <li>Hipoglucemia u otros trastornos metabólicos.</li>
        <li>Ictericia en las primeras 24 horas o que requiera tratamiento.</li>
        <li>Malformaciones que comprometan la respiración, la alimentación o la circulación.</li>
        <li>Incompatibilidad Rh o de grupo con hemólisis, convulsiones, o retraso en orinar o evacuar con signos de alarma.</li>
      </ul>

      <h4>Criterios de alta</h4>
      <ul>
        <li>Al menos 24 horas de observación tras un parto sin complicaciones.</li>
        <li>Examen físico sin alteraciones que requieran manejo hospitalario y signos vitales estables.</li>
        <li>Alimentación efectiva y pérdida de peso dentro de lo esperado.</li>
        <li>Micción y evacuación de meconio.</li>
        <li>Sin ictericia precoz y con riesgo de hiperbilirrubinemia valorado.</li>
        <li>Revisión de serologías maternas (VDRL, VIH, hepatitis B, toxoplasmosis); si alguna es positiva, manejo iniciado y seguimiento.</li>
        <li>Tamizajes disponibles (metabólico, auditivo, cardiopatías por oximetría) y vacunas según el esquema nacional.</li>
        <li>Familia orientada en lactancia, cuidado del cordón, sueño boca arriba y signos de alarma, con control programado (día 3, días 7 a 14 y 6 semanas).</li>
      </ul>
    `
  },

'ped-3': {
    title: 'El lactante',
    html: `
           <p>Se define como lactante a la etapa del ciclo vital humano que comprende desde el fin del período neonatal (28 días de vida) hasta los 2 años de edad (24 meses). Es una época caracterizada por una notable velocidad de crecimiento físico, una rápida maduración de las funciones orgánicas y el desarrollo de habilidades motoras, cognitivas y sociales fundamentales.</p>

      <h3>Clasificación y Criterios Cronológicos</h3>
      <p>Para facilitar su abordaje clínico, nutricional y del desarrollo, la etapa se subdivide bajo criterios estrictamente cronológicos:</p>
      <ul>
        <li><b>Lactante Menor:</b> Desde los 29 días de nacido hasta los 11 meses y 29 días de edad.</li>
        <li><b>Lactante Mayor:</b> Desde los 12 meses (1 año) hasta los 23 meses y 29 días (2 años).</li>
      </ul>

      <h3>Importancia Sanitaria y Demográfica</h3>
      <p>El grupo de los lactantes representa uno de los sectores más vulnerables de la población. Desde el punto de vista sanitario y demográfico, la salud del lactante es el indicador más sensible del nivel de desarrollo, condiciones socioeconómicas y calidad de los servicios de salud de un país.</p>
      <p>Las intervenciones oportunas en esta etapa (como la lactancia materna exclusiva, la inmunización y el control de crecimiento y desarrollo) previenen secuelas a largo plazo y determinan la salud del adulto.</p>
      <ul>
        <li><b>El Indicador Demográfico de Oro: Tasa de Mortalidad Infantil (TMI):</b> La demografía utiliza la TMI como el termómetro del desarrollo de una sociedad e indica el número de defunciones de niños menores de un año por cada 1000 nacidos vivos. En Venezuela, las estimaciones ubican la tasa alrededor de las 20 a 23 muertes por cada 1000 nacidos vivos. Se calcula mediante la siguiente relación:</li>
      </ul>

      <h3>Epidemiología</h3>
      <p>La morbimortalidad en el lactante suele concentrarse en causas prevenibles, siendo sus principales causas:</p>
      <ol>
        <li><b>Infecciones Respiratorias Agudas (IRA):</b> Bronquiolitis, neumonías, resfriado común.</li>
        <li><b>Enfermedades Diarreicas Agudas (EDA):</b> De etiología viral (Rotavirus) o bacteriana, muy ligadas a la calidad del agua y la manipulación de alimentos durante la alimentación complementaria.</li>
        <li><b>Trastornos nutricionales:</b> Desnutrición aguda o crónica y anemias ferropénicas.</li>
      </ol>
      <p><b>Mortalidad:</b> Fuera del componente neonatal, la mortalidad en el lactante menor y mayor está fuertemente vinculada a las complicaciones de las neumonías graves, la deshidratación por diarreas y los estados de desnutrición severa que comprometen el sistema inmune.</p>

      <h3>Somatometria del lactante</h3>
      <p>La somatometría es la medición de las dimensiones físicas del cuerpo humano. En pediatría, son de gran importancia, ya que nos puede dar un inicio, si hay un buen desarrollo o un desarrollo deficiente de dicho lactante, las variables esenciales y sus dinámicas de crecimiento en el lactante son:</p>

      <table>
        <thead>
          <tr>
            <th>Variable</th>
            <th>Base / Al nacer</th>
            <th>Dinámica 1.er año</th>
            <th>Lactante Mayor (12-24 meses) y hitos clave</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Peso (P)</b><br><small>Indicador más sensible a cambios agudos</small></td>
            <td>Peso de nacimiento</td>
            <td>
              0-3 meses: 25 a 30 g/día (~800 - 900 g al mes).<br>
              3-6 meses: 20 g/día (~600 g al mes).<br>
              6-9 meses: 15 g/día (~400 - 500 g al mes).<br>
              9-12 meses: 10 g/día (~300 g al mes).
            </td>
            <td>
              Promedio 150 a 200 g/mes (~2 a 2.5 kg en total).<br>
              Duplica entre 4.° y 5.° mes; triplica a los 12 meses; cuadruplica a los 2 años.
            </td>
          </tr>
          <tr>
            <td><b>Talla / Longitud (T)</b><br><small>En decúbito supino con infantómetro; crecimiento lineal</small></td>
            <td>~50 cm</td>
            <td>
              1.er trimestre: ~9 cm.<br>
              2.º trimestre: ~7 cm.<br>
              3.er trimestre: ~5 cm.<br>
              4.° trimestre: 3 - 4 cm.<br>
              Total 1.er año: ~25 cm (~75 cm a los 12 meses).
            </td>
            <td>
              Gana unos 12 cm más en el 2.° año.<br>
              Duplica la talla del nacimiento aproximadamente a los 4 años.
            </td>
          </tr>
          <tr>
            <td><b>Perímetro Cefálico (PC)</b><br><small>Crecimiento cerebral y SNC</small></td>
            <td>34 - 35 cm</td>
            <td>
              0-3 meses: 2 cm/mes.<br>
              3-6 meses: 1 cm/mes.<br>
              6-12 meses: 0.5 cm/mes.<br>
              Total 1.er año: ~12 cm (~46-47 cm al año).
            </td>
            <td>
              Aumenta 2 a 3 cm en total (~0.2 cm/mes) hasta 49-50 cm. Suturas se consolidan y fontanelas cierran.
            </td>
          </tr>
        </tbody>
      </table>

      <h3>Peso, talla, E.C. tablas de fundacredesa</h3>
      <p>La evaluación antropométrica se fundamenta históricamente en los patrones de referencia por Fundacredesa (Fundación Centro de Estudios sobre Crecimiento y Desarrollo de la Población Venezolana), específicamente a través del Estudio Nacional de Crecimiento y Desarrollo Humanos de la República de Venezuela (Proyecto Venezuela) dirigido por el Dr. Hernán Méndez Castellano.</p>
      <table>
        <thead>
          <tr>
            <th>Indicador combinado</th>
            <th>Qué evalúa</th>
            <th>Interpretación clínica</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>1- Peso - Edad (P/E)</b></td>
            <td>Masa corporal en relación con la edad</td>
            <td>Indicador global para monitorizar la curva; no diferencia pérdida aguda de talla baja crónica.</td>
          </tr>
          <tr>
            <td><b>2- Talla - Edad (T/E)</b></td>
            <td>Crecimiento lineal en relación con la edad</td>
            <td>Su alteración indica desnutrición crónica o retraso en el crecimiento (desmedro).</td>
          </tr>
          <tr>
            <td><b>3- Peso - Talla (P/T)</b></td>
            <td>Peso en relación con la talla, independiente de la edad</td>
            <td>De elección para desnutrición aguda (emaciación) o exceso de peso (sobrepeso/obesidad).</td>
          </tr>
        </tbody>
      </table>
      <p>A diferencia de las tablas internacionales de la OMS que utilizan Desviaciones Estándar (Z-score), las tablas venezolanas de Fundacredesa se manejan tradicionalmente mediante Percentiles (P3, P10, P50, P90, P97).</p>
      <div class="caja caja-clave"><p>Criterio de Normalidad: Se considera el rango normal entre el Percentil 10 (P10) y el Percentil 90 (P90).</p></div>

      <h3>Superficie corporal (SC)</h3>
      <p>La determinación de la superficie corporal en el lactante es crítica en la clínica pediátrica para:</p>
      <ul>
        <li>Dosificación exacta de medicamentos de estrecho margen terapéutico (ej. quimioterápicos, ciertos antibióticos).</li>
        <li>Cálculo de planes de hidratación parenteral en deshidrataciones graves o grandes quemados.</li>
        <li>Ajuste de flujos de soporte ventilatorio o cardiovascular.</li>
      </ul>
      <p><b>Fórmulas de Cálculo:</b> Dado que los lactantes pesan menos de 10 kg en su gran mayoría durante el primer año, la fórmula estándar aplicada varía según el rango de peso.</p>

      <h3>Valoración de la maduración esquelética</h3>
      <p>La maduración ósea o esquelética es el mejor indicador de la edad biológica de un individuo. Permite evaluar si el desarrollo tisular guarda armonía con la Edad Cronológica (E.C.). En el lactante, el tejido óseo está predominantemente compuesto por cartílago. A medida que avanza la edad, aparecen los centros de osificación secundaria de manera predecible y ordenada.</p>
      <p><b>Método de Evaluación:</b> Radiografía de mano y muñeca izquierda (AP), complementada en los primeros meses con radiografía de rodilla o tobillo izquierdo. Comparación atlas-comparativa mediante el <b>Método de Greulich y Pyle</b> (retraso significativo sugiere hipotiroidismo congénito, desnutrición crónica severa o enfermedades sistémicas).</p>
      <table>
        <thead>
          <tr>
            <th>Núcleo / Centro de osificación</th>
            <th>Edad habitual de aparición</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>1. Hueso Grande (Capitatum)</b></td>
            <td>2 a 6 meses</td>
          </tr>
          <tr>
            <td><b>2. Hueso Ganchoso (Hamatum)</b></td>
            <td>2 a 7 meses (casi en paralelo)</td>
          </tr>
          <tr>
            <td><b>3. Epífisis distal del Radio</b></td>
            <td>12 a 24 meses (1.er a 2.° año)</td>
          </tr>
        </tbody>
      </table>

      <h3>EXAMEN FÍSICO Y HITOS DEL DESARROLLO POR MESES (1er A 24to MES)</h3>
      <table>
        <thead>
          <tr>
            <th>Etapa</th>
            <th>Signos vitales y antropometría</th>
            <th>Cambios antropométricos y función orgánica</th>
            <th>Examen físico y hallazgos</th>
            <th>Motor grueso / Motor fino</th>
            <th>Lenguaje / Socio-adaptativo</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>1er mes</b><br><small>Control inicial</small></td>
            <td>
              <b>Peso:</b> 25-30 g/día.<br>
              <b>Percentilos:</b> curva en HC.<br>
              <b>FR:</b> 20-40/min (abdominal, irregular).<br>
              <b>FC:</b> 120-140/min (arritmia sinusal).
            </td>
            <td>
              <b>Fontanela posterior:</b> cierre ~1 mes.<br>
              <b>Pulsos femorales:</b> presentes.<br>
              <b>Visceromegalias:</b> hígado, bazo y riñones (peloteo) palpables y conservados.<br>
              <b>Reflejos:</b> Moro, flexión palmar/plantar, reptación, succión, búsqueda, Babinski.
            </td>
            <td>
              <b>General y piel:</b> coloración, tejido celular subcutáneo, pelo, uñas, erupciones/hemangiomas.<br>
              <b>Cabeza y cuello:</b> suturas, fontanelas (auscultar shunts), reflejo rojo, rasgos menores, ganglios;  <b>boca:</b> muguet (sin otoscopia de rutina).<br>
              <b>Abd. y G.U.:</b> ombligo, hernias, testículos en bolsas.<br>
              <b>Osteoarticular:</b> raquis, fracturas/parálisis braquial, tortícolis por retracción del esternocleidomastoideo, caderas (Ortolani/Barlow, abducción).<br>
              <b>Hallazgos frecuentes:</b> ampollas por succión, adenitis BCG, mancha salmón, cólicos, constipación, dermatitis del pañal/seborreica, descamación, falsa hematuria, fimosis, fosita pilonidal, hernia inguinal/umbilical, hidrocele, hipo/estornudo, mancha mongólica, muguet, perlas de Epstein, regurgitación, secreción umbilical/vaginal, sudamina, testículos en ascensor, soplo funcional.
            </td>
            <td>
              <b>Motor grueso:</b> flexión, simetría, tónico cervical, en prono eleva mentón; Moro completo y simétrico.<br>
              <b>Visomotor:</b> fija y sigue hasta línea media, prensión palmar refleja, puños cerrados.
            </td>
            <td>
              <b>Lenguaje:</b> responde al sonido, gira cabeza, sonidos guturales.<br>
              <b>Socio-adaptativo:</b> mira a la cara, posible sonrisa social (típica 7.ª sem), voz materna, calma en brazos.
            </td>
          </tr>
          <tr>
            <td><b>2do mes</b></td>
            <td></td>
            <td>
              <b>Visión:</b> seguimiento de objetos y reacción a la luz.<br>
              <b>Caderas:</b> abducción; momento de pedir ecografía.
            </td>
            <td>
              <b>Cabeza y cuello:</b> suturas, fontanela anterior, reflejo rojo, ganglios, muguet (sin otoscopia de rutina).<br>
              <b>Osteoarticular:</b> raquis, fracturas/parálisis braquial, tortícolis ECM, caderas (Ortolani/Barlow, abducción).
            </td>
            <td>
              <b>Motor grueso:</b> Moro simétrico; suspensión ventral y prono levanta cabeza 45° (&gt;50%); retraso cefálico al sentar.<br>
              <b>Visomotor:</b> manos semiabiertas (75%), sigue hasta línea media (75%).
            </td>
            <td>
              <b>Lenguaje:</b> orienta a sonidos, prefiere voz materna, vocaliza.<br>
              <b>Socio-adaptativo:</b> sonrisa social no refleja (90%), movimientos/expresiones, mira a los ojos.
            </td>
          </tr>
          <tr>
            <td><b>3er mes</b></td>
            <td></td>
            <td>
              <b>Reflejos arcaicos:</b> desaparecen entre 3.° y 4.° mes; Babinski hasta el año.<br>
              <b>Caderas:</b> diagnóstico definitivo por ecografía.
            </td>
            <td>
              <b>Neuromuscular:</b> motilidad activa/pasiva, postura cefálica, tonicidad.<br>
              <b>Osteoarticular:</b> raquis, alineación pies/rodillas, abducción de caderas.
            </td>
            <td>
              <b>Motor grueso:</b> Moro se atenúa, línea media (&gt;75%), sostén cefálico (90%), «balconeo» en antebrazos.<br>
              <b>Visomotor:</b> manos semiabiertas (90%), seguimiento 180°, sonajero breve.
            </td>
            <td>
              <b>Lenguaje:</b> campanilla, voz materna, sonidos de alimentación/placer/displacer, risitas.<br>
<b>Socio-adaptativo:</b> sonríe a rostro/voz, movimientos corporales, carcajadas incipientes.<br><br><b>NO RIEN A CARCAJADAS</b>

            </td>
          </tr>
          <tr>
            <td><b>4to mes</b></td>
            <td>
              <b>Peso:</b> 20-25 g/día (o semanal).
            </td>
            <td>
              <b>Raquis:</b> alineación al iniciar sedestación.<br>
              <b>Dentición:</b> suele iniciar entre 5.° y 9.° mes (registrar orden).
            </td>
            <td>
              <b>Cabeza y cuello:</b> suturas, fontanela anterior, reflejo rojo, rasgos menores, ganglios, muguet (sin otoscopia de rutina).<br>
              <b>Osteoarticular:</b> pies/rodillas, caderas.
            </td>
            <td>
              <b>Motor grueso:</b> sostiene cabeza, acompaña al sentar, rola prono a supino, palanca con brazos, pelvis plana y eleva pies (~50%).<br>
              <b>Motor fino:</b> manos en línea media (75%), las mira (95%) y a la boca, prensión palmar torpe, golpea objetos.
            </td>
            <td>
              <b>Lenguaje:</b> calma al hablarle, matices, vocaliza, gritos, gira a voces, ríe a carcajadas.<br>
              <b>Socio-adaptativo:</b> carcajadas, prefiere padres, exige compañía a solas.
            </td>
          </tr>
          <tr>
            <td><b>5to mes</b></td>
            <td>
              <b>Peso:</b> 20-25 g/día (o semanal).
            </td>
            <td>
              <b>Dentición:</b> suele iniciar entre 5.° y 9.° mes (registrar orden).
            </td>
            <td></td>
            <td></td>
            <td></td>
          </tr>
          <tr>
            <td><b>6to mes</b></td>
            <td></td>
            <td>
              <b>Reflejo de extrusión:</b> desaparece.<br>
              <b>Alimentación mixta:</b> interés por comida de adultos.
            </td>
            <td>
              <b>Neuromuscular:</b> motilidad activa/pasiva, postura cefálica, tonicidad, Babinski.
            </td>
            <td>
              <b>Motor grueso:</b> rola prono-supino y supino-lateral (50%), palanca (&gt;85%), trípode (75%), suelta mano.<br>
              <b>Motor fino:</b> línea media/boca, prensión palmar voluntaria torpe, golpea, pasa mano a mano (90%).
            </td>
            <td>
              <b>Lenguaje:</b> calma, matices, vocaliza, gritos, voces conocidas.<br>
              <b>Socio-adaptativo:</b> desaparece reflejo de extrusión, carcajadas, prefiere padres, exige compañía, espejo (75%).
            </td>
          </tr>
          <tr>
            <td><b>7mo y 8vo mes</b></td>
            <td>
              <b>Peso:</b> 15-20 g/día.
            </td>
            <td>
              <b>Sedestación:</b> sin apoyo (90% a 8 m).<br>
              <b>Prensión:</b> cúbito-palmar; inicia pinza radial inferior.
            </td>
            <td>
              <b>Hallazgos frecuentes:</b> constipación, dermatitis del pañal, dermatitis seborreica, fimosis, hernia inguinal/umbilical, hidrocele, hipersecreción salival, mancha mongólica, muguet, sudamina, testículos en ascensor, soplo funcional.
            </td>
            <td>
              <b>Motor grueso:</b> sedestación sin apoyo (90% a 8 m), tira y busca con mirada, puede reptar.<br>
              <b>Motor fino:</b> prensión cúbito-palmar; inicia pinza radial inferior.
            </td>
            <td>
              <b>Lenguaje:</b> silabeo «da-da / ta-ta» (90% a 8 m), respuesta al «no», reconoce nombre/objetos («chupete»), matices.<br>
              <b>Socio-adaptativo:</b> escondidas, busca objeto (50% a 8 m), resiste quitar juguete, espejo, mira objeto nombrado.
            </td>
          </tr>
          <tr>
            <td><b>9no mes</b></td>
            <td></td>
            <td>
              <b>Bipedestación:</b> con apoyo.<br>
              <b>Prensión:</b> inicia pinza radial cubital.
            </td>
            <td>
              <b>Control:</b> examen físico del mes.
            </td>
            <td>
              <b>Motor grueso:</b> gatea, se para en pies/manos, se sujeta para ponerse de pie.<br>
              <b>Motor fino:</b> inicia pinza radial cubital.
            </td>
            <td>
              <b>Lenguaje:</b> silabeo «ma-ma / pa-pa», «no», nombre/objetos/personas, melodías y entonaciones.<br>
              <b>Socio-adaptativo:</b> escondidas, busca y da, resiste quitar juguete, tira para que recojan.
            </td>
          </tr>
          <tr>
            <td><b>10mo y 11vo mes</b></td>
            <td>
              <b>Peso:</b> 10-15 g/día.
            </td>
            <td>
              <b>Prensión:</b> pinza superior (75% a 10 m).
            </td>
            <td></td>
            <td>
              <b>Motor grueso:</b> camina sujeto a muebles y de la mano, se para solo, gatea.<br>
              <b>Motor fino:</b> pinza superior (75% a 10 m), vierte objeto de otro (25% a 10 m).
            </td>
            <td>
              <b>Lenguaje:</b> melodías/entonaciones, juegos sonoros, «¿Dónde está papá?», «¿querés?», órdenes sencillas, primeras palabras, mira al nombre.<br>
              <b>Personal-social:</b> aplaude, atiende, busca objetos, come con mano, escondidas.
            </td>
          </tr>
          <tr>
            <td><b>12vo mes</b></td>
            <td>
              <b>Peso:</b> 10-15 g/día (triplica peso al nacer; prematuros sin patología alcanzan parámetros de término).
            </td>
            <td>
              <b>Dentición:</b> 6-8 dientes (aceptable 2).<br>
              <b>Babinski:</b> fisiológico hasta 18-24 m.<br>
              <b>Marcha:</b> rotación interna/externa normal.
            </td>
            <td>
              <b>Cabeza y cuello:</b> fontanela anterior, reflejo rojo, ganglios, muguet (sin otoscopia de rutina).<br>
              <b>Neuromuscular:</b> motilidad, postura, tono, Babinski.<br>
              <b>Osteoarticular:</b> raquis, bipedestación/marcha.
            </td>
            <td>
              <b>Motor grueso:</b> &gt;95% se para, camina con apoyo/mano (&gt;75%), pocos pasos solos.<br>
              <b>Motor fino:</b> pinza digital superior, señala, entrega (&lt;75%), marca papel, mete objeto, intenta 2 cubos.
            </td>
            <td>
              <b>Lenguaje:</b> mamá/papá, jerigonza, órdenes simples.<br>
              <b>Socio-adaptativo:</b> imita, viene al llamado, ayuda a vestirse, taza, saluda, busca escondidos.
            </td>
          </tr>
          <tr>
            <td><b>15to mes</b><br><small>Consultas c/ 3 meses</small></td>
            <td>
              <b>Peso:</b> 2-3 kg/año.<br>
              <b>Talla:</b> 12 cm/año.<br>
              <b>PC:</b> +2 cm en 2.° año.<br>
              <b>FR:</b> 20-30/min.<br>
              <b>FC:</b> 80-140/min.
            </td>
            <td>
              <b>TCS:</b> disminuye paulatinamente.<br>
              <b>Dentición:</b> molares 10-16 m, caninos 16-20 m, 2.°s molares 20-30 m (registrar orden).<br>
              <b>Pulsos femorales:</b> presentes; rotación pies normal.
            </td>
            <td>
              <b>General:</b> coloración, TCS, anexos, postura.<br>
              <b>Cabeza y cuello:</b> fontanela anterior, reflejo rojo, alineación ocular, ganglios.<br>
              <b>CV y resp:</b> pulsos femorales, FR, FC.<br>
              <b>Osteoarticular:</b> raquis, rotación pies.<br>
              <b>Hallazgos frecuentes:</b> constipación, dermatitis del pañal/seborreica, escoliosis, fimosis, genu valgo/varo, hernia inguinal/umbilical, hidrocele, hipersecreción salival, mancha mongólica, metatarso aducto, muguet, pediculosis, pie plano, sudamina, testículos en ascensor, soplo funcional.
            </td>
            <td>
              <b>Motor grueso:</b> gatea escaleras arriba, camina solo (90%), agacha/levanta, patea pelota y sube silla (75%).<br>
              <b>Motor fino:</b> garabatea, taza, torre de 3 cubos, come solo, trasvasa.
            </td>
            <td>
              <b>Lenguaje:</b> 4-6 palabras sueltas, jerga inteligible, gestos, partes del cuerpo, órdenes, cuentos, cantos.<br>
              <b>Socio-adaptativo:</b> funcionalidad de objetos, imita hogar, límites, juego simbólico (~75%), da juguetes.
            </td>
          </tr>
          <tr>
            <td><b>18vo mes</b></td>
            <td></td>
            <td>
              <b>Marcha y destreza:</b> mayor estabilidad, carrera y manipulación bimanual.
            </td>
            <td>
              <b>Hallazgos frecuentes:</b> constipación, dermatitis del pañal, dermatitis seborreica, escoliosis, fimosis, genu valgo/varo, hernia inguinal/umbilical, hidrocele, hipersecreción salival, metatarso aducto, pediculosis, pie plano, testículos en ascensor, soplo funcional.
            </td>
            <td>
              <b>Motor grueso:</b> camina estable, corre/trepa, sube silla (90%), escalera con apoyo, patea (90%), agacha/levanta, arrastra, silla bajita.<br>
              <b>Motor fino:</b> cuchara/tenedor, garabatos (90%), trazo vertical, 4 cubos (50%), bolita/botella (90%), trazo simple.
            </td>
            <td>
              <b>Lenguaje:</b> ~15 palabras, nombra imágenes, 3 partes del cuerpo, órdenes, cuentos, frase rudimentaria (50%, ej. «nene agua»), onomatopeyas.<br>
              <b>Socio-adaptativo:</b> juego simbólico egocéntrico (80%), imita tareas, come solo (80%), besos ruidosos, ayuda a vestir/desvestir, acude.
            </td>
          </tr>
          <tr>
            <td><b>24to mes</b><br><small>Consultas c/ 6 meses</small></td>
            <td>
              <b>FC:</b> 80-120/min.
            </td>
            <td>
              <b>Abdomen:</b> hígado, bazo y riñones no deben palparse.<br>
              <b>Marcha y esfínteres:</b> coordinación de marcha; inicio de control de esfínteres.
            </td>
            <td>
              <b>Cabeza y cuello:</b> tamaño, forma, simetría, alineación ocular sin estrabismo, ganglios.<br>
              <b>CV:</b> pulsos femorales.<br>
              <b>Abdomen:</b> masas, hernias.<br>
              <b>Osteoarticular:</b> raquis, rotación pies normal, coordinación de marcha.
            </td>
            <td>
              <b>Motor grueso:</b> corre bien, sube/baja escalones con ayuda, tira pelota (~90%), recoge sin caer, trepa muebles.<br>
              <b>Motor fino:</b> cuchara/tenedor, trazo vertical/horizontal, torres 4-6 cubos, tren 4 cubos, abre puertas, pasa hojas 1 a 1, taza con 1 mano.
            </td>
            <td>
              <b>Lenguaje:</b> 2 pasos, ~50 palabras, frases de 3 palabras (75%), pronombres, cuentos cortos, nombre completo, «yo/mi/mío», habla solo, arriba-abajo.<br>
              <b>Socio-adaptativo:</b> juego paralelo, simbólico con muñeco, viste/cepilla con ayuda, recuerda escondites/experiencias, inicia control de esfínteres.
            </td>
          </tr>
        </tbody>
      </table>

      <h3>Características Hematológicas del Lactante</h3>
      <p>El desarrollo hematológico durante la etapa de lactante se caracteriza por una transición fisiológica dinámica desde los parámetros neonatales hacia los valores estables de la infancia. Al nacimiento, el neonato presenta una concentración elevada de eritrocitos y hemoglobina como mecanismo de adaptación a la hipoxia relativa uterina; sin embargo, con el inicio de la respiración aérea y el consecuente incremento en la saturación de oxígeno tisular, se suprime transitoriamente la secreción renal de eritropoyetina.</p>
      <p>Esta caída en la eritropoyesis, sumada a la menor vida media de los hematíes neonatales (60 a 90 días), condiciona un descenso progresivo de la concentración de hemoglobina que alcanza su nadir entre la sexta y la octava semana de vida, situándose en rangos de 10.5 a 11.5 g/dL, fenómeno catalogado como anemia fisiológica del lactante.</p>
      <p>Paralelamente, ocurre el reemplazo de la hemoglobina fetal (HbF), la cual posee una alta afinidad por el oxígeno pero una menor capacidad de entrega tisular, por la hemoglobina adulta (HbA), un proceso de sustitución que se completa de forma casi absoluta hacia el sexto mes de vida.</p>
      <p>Asimismo, los depósitos corporales de hierro elemental transferidos por la madre durante el tercer trimestre de la gestación sufren un agotamiento fisiológico entre el cuarto y el sexto mes, periodo en el cual la velocidad de crecimiento ponderal y la expansión del volumen intravascular exigen la incorporación de hierro exógeno mediante la alimentación complementaria o la suplementación profiláctica para prevenir la anemia ferropénica real.</p>
      <p>En lo concerniente a la serie blanca, el lactante mantiene una inversión de la fórmula leucocitaria con un claro predominio de la estirpe linfocitaria, la cual representa entre el 50% y 60% del total de los leucocitos circulantes, a diferencia del patrón neutrofílico característico del adulto.</p>

      <h3>Características inmunológicas del lactante</h3>
      <p>El sistema inmunológico del lactante se encuentra en un estado de maduración activa y exposición antigénica progresiva, transitando desde una inmunidad pasiva dependiente de la madre hacia el desarrollo de la competencia inmunológica propia. Durante la vida intrauterina, el feto recibe una transferencia transplacentaria masiva de inmunoglobulina G (IgG) materna, la cual confiere protección humoral inmediata durante las primeras semanas de vida extrauterina.</p>
      <p>No obstante, el catabolismo de estas proteínas genera una deplesión paulatina de la IgG materna, cuyo nivel mínimo se registra entre el tercer y el sexto mes de vida, coincidiendo con una fase en la que la síntesis de IgG endógena por parte de los linfocitos B del lactante es aún incipiente. Este periodo de vulnerabilidad inmunológica se denomina bache o brecha inmunológica fisiológica, y explica la susceptibilidad incrementada del lactante a padecer infecciones de las vías aéreas y del tracto gastrointestinal.</p>
      <p>Respecto a la síntesis de otras inmunoglobulinas, la inmunoglobulina M (IgM) es la primera en alcanzar concentraciones similares a las del adulto hacia el primer año de edad, mientras que la inmunoglobulina A (IgA), responsable de la inmunidad de barrera en las superficies mucosas, presenta una maduración sumamente lenta durante todo el periodo de lactante.</p>
      <p>Por consiguiente, la lactancia materna exclusiva ejerce un rol protector crítico al proveer de forma exógena IgA secretora, la cual tapiza la mucosa entérica e impide la adherencia y translocación de patógenos en un intestino con permeabilidad aumentada.</p>
      <p>La inmunidad celular también demuestra inmadurez funcional, caracterizada por una población predominante de linfocitos T vírgenes (naive) que requieren del estímulo de la vacunación sistemática y de las infecciones subclínicas para diferenciarse en células de memoria inmunológica efectoras.</p>

      <h3>Características Neurológicas del Lactante</h3>
      <p>El desarrollo del sistema nervioso central durante la etapa de lactante constituye el periodo de mayor velocidad de crecimiento macroscópico y remodelación sináptica de la vida posnatal, duplicando el peso cerebral al año de edad y alcanzando el 80% del volumen adulto hacia los veinticuatro meses. Este progreso está determinado por el proceso de mielinización axónica de las vías nerviosas, el cual incrementa la velocidad de conducción del impulso eléctrico y se rige por las leyes biológicas de la maduración céfalo-caudal y próximo-distal.</p>
      <p>De acuerdo con la ley céfalo-caudal, la mielinización progresa desde las estructuras superiores hacia las inferiores, permitiendo que el lactante adquiera secuencialmente el sostén cefálico a los tres meses, la sedestación independiente a los seis meses y la bipedestación con marcha autónoma alrededor del primer año de vida.</p>
      <p>En consonancia con la ley próximo-distal, el control motor se consolida desde el eje axial hacia las extremidades, posibilitando el paso de los movimientos globales del hombro al control fino de los dedos que culmina con la pinza digital superior hacia el décimo o duodécimo mes de vida extrauterina.</p>
      <p>Desde la perspectiva refleja, el lactante experimenta un proceso de corticalización progresiva. Al nacimiento, el comportamiento motor está supeditado a estructuras subcorticales y al tallo cerebral, manifestándose a través de los reflejos arcaicos o primitivos, tales como el reflejo de Moro, de succión y de prensión palmar.</p>
      <p>Entre el tercer y cuarto mes, la maduración de la corteza cerebral ejerce un efecto inhibitorio sobre estos arcaísmos, extinguiéndolos para dar paso a la actividad motora voluntaria e intencionada. La persistencia de estos reflejos más allá de los límites cronológicos establecidos denota una disfunción de la motoneurona superior, exceptuando el signo de Babinski, cuya positividad bilateral y simétrica puede persistir fisiológicamente hasta los dieciocho o veinticuatro meses debido a la mielinización tardía de la vía corticoespinal.</p>
      <p>Finalmente, esta etapa se define por una elevada plasticidad cerebral, caracterizada por una sinaptogénesis masiva seguida de un proceso de poda sináptica programada hacia los dos años, donde el cerebro elimina los circuitos neurales redundantes y optimiza las vías neuronales estimuladas por el entorno para consolidar las funciones cognitivas, conductuales y del lenguaje.</p>
    `
  },
  'ped-4': {
    title: 'Etapa preescolar',
    html: `
      <h3>ETAPA PREESCOLAR</h3>
      <p>La etapa preescolar es un período decisivo en el crecimiento y desarrollo del ser humano. El niño gana autonomía, perfecciona sus habilidades motoras, amplía su lenguaje y aprende a relacionarse con otros. Este informe describe su epidemiología, somatometría, examen físico, desarrollo y los principales cuidados preventivos.</p>

      <h4>Definición</h4>
      <p>En pediatría, la etapa preescolar comprende aproximadamente desde los 2 hasta los 5 años de edad (algunos autores la extienden hasta antes de cumplir los 6). Es una fase de transición en la que el niño busca activamente su independencia mientras consolida sus habilidades motoras, comunicativas, cognitivas y sociales.</p>

      <h4>Epidemiología</h4>
      <p>Estudia la frecuencia, distribución y factores determinantes de la salud y la enfermedad en los niños de esta edad. El preescolar se enferma con frecuencia porque su sistema inmunitario está en maduración y aumenta su contacto con otros niños; con cada exposición y con las vacunas va adquiriendo inmunidad.</p>

      <h4>Factores de riesgo</h4>
      <ul>
        <li>Asistencia a guarderías o centros de educación inicial.</li>
        <li>Exposición al humo de tabaco.</li>
        <li>Bajo nivel socioeconómico y hacinamiento.</li>
        <li>Esquema de vacunación incompleto.</li>
        <li>Malnutrición (por déficit o por exceso).</li>
        <li>Falta de agua potable y saneamiento adecuado.</li>
      </ul>

      <h4>Morbilidad</h4>
      <p>Entre los problemas de salud más comunes se encuentran:</p>
      <ul>
        <li><b>Respiratorios:</b> resfriado común, faringitis, bronquitis, sinusitis, neumonía y asma.</li>
        <li><b>Del oído:</b> otitis media y otalgia.</li>
        <li><b>Digestivos:</b> diarrea aguda y parasitosis intestinal.</li>
        <li><b>Urinarios:</b> infección de las vías urinarias.</li>
        <li><b>De la piel:</b> impétigo, escabiosis y otras infecciones.</li>
        <li><b>Nutricionales:</b> desnutrición, sobrepeso, obesidad y anemia por falta de hierro.</li>
        <li><b>Lesiones:</b> caídas, quemaduras, intoxicaciones y atragantamientos.</li>
      </ul>

      <h4>Mortalidad</h4>
      <p>Según la Organización Mundial de la Salud (OMS), las principales causas de muerte en los menores de 5 años son las complicaciones del parto prematuro, la asfixia o traumatismo al nacer, la neumonía, las anomalías congénitas, la diarrea y el paludismo. La prematuridad y la asfixia afectan sobre todo al recién nacido; después del primer año cobran mayor peso las enfermedades infecciosas y las lesiones (ahogamientos, accidentes de tránsito, quemaduras). La desnutrición agrava el riesgo de morir por infecciones.</p>

      <h4>Somatometría</h4>
      <p>Es la medición de los parámetros físicos o antropométricos del niño. Permite evaluar su crecimiento y estado nutricional y detectar alteraciones a tiempo.</p>

      <h4>Parámetros</h4>
      <ul>
        <li><b>Peso:</b> se mide con balanza calibrada, con ropa ligera y sin zapatos.</li>
        <li><b>Talla:</b> a partir de los 2 años se mide de pie, con tallímetro, con la cabeza, espalda, glúteos y talones alineados.</li>
        <li><b>Perímetro cefálico:</b> se mide con cinta no elástica, pasando sobre la glabela y la prominencia occipital.</li>
        <li><b>Circunferencia braquial:</b> se mide en el punto medio entre el acromion y el olécranon, con el brazo relajado.</li>
        <li><b>Índice de masa corporal (IMC):</b> peso (kg) dividido entre la talla en metros al cuadrado; se interpreta según edad y sexo.</li>
      </ul>

      <h4>Valores promedio orientativos (patrones OMS)</h4>
      <table>
        <thead>
          <tr>
            <th>Edad</th>
            <th>Peso niños (kg)</th>
            <th>Peso niñas (kg)</th>
            <th>Talla niños (cm)</th>
            <th>Talla niñas (cm)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>2 años</td>
            <td>12,2</td>
            <td>11,5</td>
            <td>87,1</td>
            <td>85,7</td>
          </tr>
          <tr>
            <td>3 años</td>
            <td>14,3</td>
            <td>13,9</td>
            <td>96,1</td>
            <td>95,1</td>
          </tr>
          <tr>
            <td>4 años</td>
            <td>16,3</td>
            <td>16,1</td>
            <td>103,3</td>
            <td>102,7</td>
          </tr>
          <tr>
            <td>5 años</td>
            <td>18,3</td>
            <td>18,2</td>
            <td>110,0</td>
            <td>109,4</td>
          </tr>
        </tbody>
      </table>

      <table>
        <thead>
          <tr>
            <th>Edad</th>
            <th>Perímetro cefálico niños (cm)</th>
            <th>Perímetro cefálico niñas (cm)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>2 años</td>
            <td>48,3</td>
            <td>47,2</td>
          </tr>
          <tr>
            <td>3 años</td>
            <td>49,5</td>
            <td>48,5</td>
          </tr>
          <tr>
            <td>4 años</td>
            <td>50,2</td>
            <td>49,3</td>
          </tr>
          <tr>
            <td>5 años</td>
            <td>50,7</td>
            <td>49,9</td>
          </tr>
        </tbody>
      </table>
      <p>Circunferencia braquial como tamizaje de desnutrición aguda (de 6 a 59 meses): menor de 11,5 cm indica desnutrición aguda grave y de 11,5 a menos de 12,5 cm, desnutrición aguda moderada. Una medida de 12,5 cm o más no descarta otras alteraciones nutricionales.</p>

      <h4>Ritmo de crecimiento</h4>
      <table>
        <thead>
          <tr>
            <th>Edad</th>
            <th>Aumento de peso</th>
            <th>Aumento de talla</th>
            <th>Perímetro cefálico</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>2 a 3 años</td>
            <td>2 a 3 kg por año</td>
            <td>8 a 9 cm por año</td>
            <td>Cerca de 1 cm por año</td>
          </tr>
          <tr>
            <td>3 a 5 años</td>
            <td>Cerca de 2 kg por año</td>
            <td>6 a 7 cm por año</td>
            <td>Menos de 1 cm por año</td>
          </tr>
        </tbody>
      </table>

      <h4>Referencias utilizadas en Venezuela</h4>
      <p>En Venezuela se emplean las gráficas del Instituto Nacional de Nutrición (INN), basadas en los patrones de la OMS (peso para la edad, talla para la edad y peso para la talla), y las tablas de Fundacredesa, con valores de referencia de la población venezolana. Cada medición debe compararse según edad y sexo, y es más útil el seguimiento en el tiempo que un valor aislado.</p>

      <h4>Examen físico</h4>
      <p>Debe realizarse en un ambiente tranquilo, con el niño acompañado de su representante y explicándole cada paso con palabras sencillas. Conviene dejar para el final lo que más molesta (oídos y boca).</p>

      <h4>Técnicas de exploración</h4>
      <ul>
        <li><b>Inspección:</b> observación del aspecto general, piel, postura, marcha, respiración y conducta.</li>
        <li><b>Palpación:</b> exploración con las manos de ganglios, abdomen, pulsos y temperatura de la piel.</li>
        <li><b>Percusión:</b> golpes suaves para valorar la sonoridad del tórax y el abdomen.</li>
        <li><b>Auscultación:</b> escucha con estetoscopio del corazón, pulmones y abdomen.</li>
      </ul>

      <h4>Signos vitales normales</h4>
      <table>
        <thead>
          <tr>
            <th>Signo vital (en reposo, despierto)</th>
            <th>2 años</th>
            <th>3 a 5 años</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Frecuencia cardíaca (lat/min)</td>
            <td>98 a 140</td>
            <td>80 a 120</td>
          </tr>
          <tr>
            <td>Frecuencia respiratoria (resp/min)</td>
            <td>24 a 40</td>
            <td>22 a 34</td>
          </tr>
          <tr>
            <td>Presión arterial (mmHg)</td>
            <td>86-106 / 42-63</td>
            <td>89-112 / 46-72</td>
          </tr>
          <tr>
            <td>Temperatura axilar (°C)</td>
            <td>36,0 a 37,4</td>
            <td>36,0 a 37,4</td>
          </tr>
        </tbody>
      </table>

      <h4>Exploración por regiones</h4>
      <ul>
        <li><b>Cabeza y cuello:</b> forma del cráneo, cabello, ganglios.</li>
        <li><b>Ojos:</b> agudeza visual, alineación ocular (descartar estrabismo).</li>
        <li><b>Oídos y audición:</b> tímpanos y respuesta a sonidos.</li>
        <li><b>Boca:</b> dentición temporal completa (20 dientes, hacia los 3 años), caries y amígdalas.</li>
        <li><b>Tórax:</b> ruidos respiratorios y cardíacos.</li>
        <li><b>Abdomen:</b> es normal cierta prominencia; descartar masas o visceromegalias.</li>
        <li><b>Genitales:</b> exploración respetando el pudor, con el representante presente.</li>
        <li><b>Extremidades y columna:</b> marcha, simetría y postura; pueden ser fisiológicos el genu valgo y el pie plano flexible.</li>
        <li><b>Piel:</b> lesiones, palidez, signos de infección o de maltrato.</li>
      </ul>

      <h4>Desarrollo</h4>
      <p>Durante los primeros 5 años el cerebro crece y madura a gran velocidad (a los 5 años alcanza alrededor del 90 % del tamaño adulto). Las edades señaladas son orientativas, pues cada niño tiene su propio ritmo.</p>

      <h4>Desarrollo motor grueso</h4>
      <ul>
        <li><b>2 años:</b> corre, patea una pelota y sube escalones con apoyo.</li>
        <li><b>3 años:</b> pedalea un triciclo, salta con ambos pies y sube escaleras alternando los pies.</li>
        <li><b>4 años:</b> salta en un pie, atrapa una pelota que rebota y maneja bien el triciclo.</li>
        <li><b>5 años:</b> hace equilibrio en un pie varios segundos, camina en línea apoyando talón y punta, y salta alternando los pies.</li>
      </ul>

      <h4>Desarrollo motor fino</h4>
      <table>
        <thead>
          <tr>
            <th>Edad</th>
            <th>Habilidades</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>2 años</td>
            <td>Manipula objetos pequeños con mayor precisión, usa la cuchara, pasa páginas y arma torres de cubos.</td>
          </tr>
          <tr>
            <td>3 años</td>
            <td>Copia un círculo, dibuja una persona con algunas partes y comienza a usar tijeras de punta roma.</td>
          </tr>
          <tr>
            <td>4 años</td>
            <td>Copia una cruz y comienza a copiar un cuadrado, corta en línea recta y se viste con poca ayuda.</td>
          </tr>
          <tr>
            <td>5 años</td>
            <td>Copia un triángulo, abotona, unta con un cuchillo y escribe algunas letras.</td>
          </tr>
        </tbody>
      </table>

      <h4>Desarrollo del lenguaje</h4>
      <table>
        <thead>
          <tr>
            <th>Edad</th>
            <th>Habilidades</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>2 años</td>
            <td>Usa al menos 50 palabras aproximadamente y une dos ("quiero agua"); señala partes del cuerpo.</td>
          </tr>
          <tr>
            <td>3 años</td>
            <td>Forma oraciones de tres palabras o más, usa plurales y pronombres; los extraños le entienden la mayor parte del tiempo.</td>
          </tr>
          <tr>
            <td>4 años</td>
            <td>Forma oraciones de cuatro o más palabras, nombra colores, sigue órdenes de varios pasos y disfruta rimas.</td>
          </tr>
          <tr>
            <td>5 años</td>
            <td>Cuenta hasta 10, narra historias, responde preguntas de "por qué" y comprende nociones de tiempo.</td>
          </tr>
        </tbody>
      </table>

      <h4>Desarrollo cognitivo</h4>
      <p>Según Jean Piaget, el preescolar se encuentra en la etapa preoperacional (de 2 a 7 años): desarrolla el pensamiento simbólico y el juego de imitación, muestra egocentrismo (le cuesta ver otro punto de vista), atribuye vida a los objetos (animismo) y aún no domina el razonamiento lógico.</p>

      <h4>Desarrollo personal y social</h4>
      <p>Es el conjunto de capacidades que permiten al niño establecer relaciones significativas; depende del afecto familiar, el ambiente, la escuela y la salud.</p>
      <ul>
        <li><b>2 años:</b> juega junto a otros niños, imita a los adultos y manifiesta su voluntad con rabietas.</li>
        <li><b>3 años:</b> comienza el juego compartido, se separa con más facilidad de sus padres y expresa emociones.</li>
        <li><b>4 años:</b> juega en grupo, representa roles y consuela a otros.</li>
        <li><b>5 años:</b> sigue reglas, respeta turnos, hace amigos y realiza tareas sencillas en el hogar.</li>
      </ul>

      <h4>Control de esfínteres</h4>
      <p>Suele iniciarse entre los 2 y 3 años, cuando el niño muestra señales de madurez. El control diurno se logra primero; la enuresis nocturna puede considerarse normal hasta los 5 años. No debe forzarse ni castigarse.</p>

      <h4>Cuidados y prevención</h4>
      <ul>
        <li><b>Alimentación:</b> variada, con frutas, verduras, proteínas, cereales y lácteos; 3 comidas y 2 meriendas; limitar azúcares, sal y ultraprocesados.</li>
        <li><b>Sueño:</b> de 11 a 14 horas a los 2 años y de 10 a 13 horas de 3 a 5 años, incluidas las siestas.</li>
        <li><b>Actividad física:</b> al menos 180 minutos diarios, repartidos en el día.</li>
        <li><b>Pantallas:</b> no más de 1 hora al día entre los 2 y 4 años; a los 5 años, limitar su uso.</li>
        <li><b>Vacunación:</b> revisar y completar el esquema nacional vigente, con sus refuerzos.</li>
        <li><b>Salud bucal:</b> cepillado dos veces al día con pasta fluorada y control odontológico.</li>
        <li><b>Higiene:</b> lavado de manos y consumo de agua segura.</li>
        <li><b>Accidentes:</b> supervisión constante; guardar medicamentos y químicos, proteger ventanas y depósitos de agua, evitar alimentos con riesgo de atragantamiento y usar silla de retención en vehículos.</li>
        <li><b>Control de niño sano:</b> cada 6 meses entre los 2 y 3 años y luego una vez al año, o según indique el pediatra.</li>
      </ul>

      <h4>Signos de alarma</h4>
      <p>Se debe consultar al pediatra ante:</p>
      <ul>
        <li>Pérdida de habilidades que ya había adquirido (a cualquier edad).</li>
        <li>No unir dos palabras a los 2 años.</li>
        <li>Lenguaje que no se entiende a los 4 años.</li>
        <li>No responder a su nombre o escaso contacto visual.</li>
        <li>Caídas muy frecuentes o dificultad para caminar o correr.</li>
        <li>Estancamiento o pérdida de peso, o crecimiento muy lento.</li>
        <li>Requieren atención urgente: dificultad para respirar, convulsiones, decaimiento marcado, incapacidad para beber o signos de deshidratación.</li>
      </ul>
    `
  },
  'ped-5': {
    title: 'Escolar',
    html: `
      <h3>Definición de la etapa escolar</h3>
      <p>Según la Organización Mundial de la Salud (OMS), la etapa escolar se define cronológicamente como el periodo que transcurre entre los 6 y los 11 años de edad. La OMS destaca las siguientes características clave para este grupo de edad:</p>
      <ul>
        <li><b>Desarrollo biopsicosocial:</b> Es una etapa de transición crucial caracterizada por un crecimiento físico lineal y constante, donde el niño adquiere una mayor autonomía, funciones cognitivas más complejas y un marcado desarrollo de sus responsabilidades individuales y sociales.</li>
        <li><b>Entorno y bienestar:</b> Al ser un período donde se intensifica la inserción en el sistema educativo formal, los organismos internacionales enfatizan la importancia de mantener un equilibrio saludable entre las exigencias académicas y el bienestar emocional, advirtiendo que la sobrecarga de deberes o tareas escolares puede llegar a generar estrés o interferir con su desarrollo recreativo natural.</li>
      </ul>

      <h3>Desarrollo antropométrico y corporal</h3>
      <p>Durante la etapa escolar, los cambios en la composición corporal y las dimensiones antropométricas son predecibles y reflejan un estado de salud general estable.</p>
      <p><b>Parámetros de Crecimiento Promedio:</b></p>
      <ul>
        <li><b>Peso:</b> El incremento de peso promedio es de 2 a 3.5 kg por año.</li>
        <li><b>Talla:</b> El crecimiento longitudinal promedio es de 5 a 6 cm por año.</li>
      </ul>

      <h4>Cambios en la Composición Corporal</h4>
      <ul>
        <li><b>Redistribución de la grasa:</b> Se produce una disminución progresiva de la grasa subcutánea en las extremidades, acumulándose gradualmente en el tronco.</li>
        <li><b>El «Rebote de Adiposidad»:</b> Ocurre normativamente entre los 5 y 7 años. Es el punto de inflexión donde el índice de Masa Corporal (IMC) llega a su mínimo y comienza a aumentar a expensas de la preparación para la pubertad. Un rebote de adiposidad antes de los 5 años es un predictor clínico fuerte de obesidad en la vida adulta.</li>
        <li><b>Desarrollo Músculo-Esquelético:</b> La masa muscular aumenta de forma paralela al crecimiento óseo.</li>
      </ul>

      <h4>Nutrición Esencial en el Escolar</h4>
      <p>La nutrición en el escolar no está destinada a sostener un crecimiento rápido, sino a garantizar el mantenimiento metabólico, el desarrollo intelectual y la actividad física, además de prevenir enfermedades crónicas (como diabetes mellitus tipo 2 e hipertensión) desde la infancia.</p>
      <p><b>Requerimientos Calóricos Generales:</b> Varían según la edad, el sexo y el nivel de actividad física:</p>
      <ul>
        <li><b>6 a 8 años:</b> ~1600 kcal/día.</li>
        <li><b>9 a 12 años:</b> ~1800 a 2200 kcal/día (los varones suelen requerir un ligero aporte mayor debido a la proporción de masa muscular).</li>
      </ul>
      <p><b>Distribución de Macronutrientes:</b> La Organización Mundial de la Salud (OMS) y las guías pediátricas recomiendan el siguiente balance:</p>
      <ul>
        <li><b>Carbohidratos:</b> 50% - 60%</li>
        <li><b>Grasas (Lípidos):</b> 25% - 35%</li>
        <li><b>Proteínas:</b> 10% - 15%</li>
      </ul>

      <h4>Micronutrientes Críticos</h4>
      <ul>
        <li><b>Calcio:</b> Fundamental para la mineralización ósea y el pico de masa ósea.</li>
        <li><b>Hierro:</b> Esencial para prevenir la anemia ferropénica, la cual afecta directamente la atención, la concentración y el rendimiento escolar.</li>
        <li><b>Vitamina D:</b> Factor indispensable para la absorción de calcio y la modulación del sistema inmune.</li>
      </ul>

      <h3>Valoración de la maduración ósea</h3>
      <p>La maduración ósea (o edad ósea) es el indicador más fiable de la madurez biológica de un individuo. A diferencia de la edad cronológica (los años que han pasado desde el nacimiento), la edad ósea evalúa el grado de desarrollo de los centros de osificación.</p>
      <p>El método estándar de oro consiste en la toma de una radiografía anteroposterior de la mano y muñeca izquierda (se elige la izquierda por estandarización y por ser la menos propensa a traumatismos en personas diestras). Los métodos de lectura más utilizados son:</p>
      <ul>
        <li><b>Método de Greulich y Pyle (Atlas):</b> Es el más rápido y utilizado en la clínica. Consiste en comparar visualmente la radiografía del paciente con un atlas de imágenes de referencia ordenadas por sexo y edad cronológica exacta hasta encontrar la máxima coincidencia estructural.</li>
        <li><b>Método de Tanner-Whitehouse (TW3):</b> Es un método numérico y más exacto. Evalúa de forma individualizada 20 huesos específicos de la mano y la muñeca (epífisis, carpo, radio y cúbito), asignándoles una puntuación según su estadio de maduración para obtener un puntaje final convertible en edad ósea.</li>
      </ul>

      <h4>Utilidad Clínica en el Escolar</h4>
      <ul>
        <li><b>Evaluación de Tallas Bajas:</b> Permite diferenciar un Retraso Constitucional del Crecimiento y Desarrollo (donde la edad ósea está retrasada pero el potencial de crecimiento sigue intacto) de una Talla Baja Familiar (donde la edad ósea coincide con la cronológica).</li>
        <li><b>Predicción de Talla Adulta:</b> Ayuda a estimar cuánto cartílago de crecimiento queda disponible antes del cierre de las epífisis.</li>
        <li><b>Diagnóstico de Trastornos Endocrinos:</b> Una edad ósea notablemente adelantada sugiere pubertad precoz o hipertiroidismo; una retrasada puede indicar hipotiroidismo, déficit de hormona de crecimiento o desnutrición crónica.</li>
      </ul>

      <h3>Hitos del Desarrollo Motriz</h3>
      <p>En la etapa escolar, el desarrollo motriz deja de centrarse en «aprender» los movimientos básicos para enfocarse en el perfeccionamiento, la coordinación, la fuerza y la especialización. Los movimientos se vuelven automatizados y fluidos.</p>
      <table>
        <thead>
          <tr>
            <th>Área</th>
            <th>Descripción y hitos</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Motricidad Gruesa (Coordinación Corporal General)</b></td>
            <td>
              <p><b>Equilibrio y Fuerza:</b> Logran un equilibrio dinámico excelente. Pueden saltar en un solo pie con los ojos cerrados, correr esquivando obstáculos y trepar con facilidad.</p>
              <p><b>Coordinación Óculo-Manual y Óculo-Podal:</b> Dominio de habilidades deportivas complejas como atrapar una pelota en movimiento con una sola mano, patear con dirección precisa, rebotar un balón o andar en bicicleta sin ruedas de apoyo (generalmente consolidado a los 6-7 años).</p>
              <p><b>Ritmo y Secuenciación:</b> Hacia los 9-10 años, muestran capacidades para actividades rítmicas complejas, danzas corporales coordinadas.</p>
            </td>
          </tr>
          <tr>
            <td><b>Motricidad Fina (Destreza Manual y Ojo-Mano)</b></td>
            <td>
              <p><b>Consolidación de la Escritura:</b> A los 6 años la pinza digital (pulgar-índice) está madura. Entre los 7 y 9 años, la escritura pasa de ser un acto motriz consciente.</p>
              <p><b>Manejo de Herramientas:</b> Uso preciso de tijeras siguiendo siluetas complejas, manejo correcto habilidades Instrumentales y</p>
              <p><b>Creativas:</b> Hacia los 10-12 años, la destreza fina es prácticamente igual a la de un adulto. Tienen la capacidad para realizar dibujos con perspectiva, modelados detallados.</p>
            </td>
          </tr>
        </tbody>
      </table>

      <h3>Desarrollo y trastornos del lenguaje</h3>
      <p>Los niños en edad escolar temprana deberían poder usar oraciones simples, pero completas, que contengan un promedio de 5 a 7 palabras. A medida que avanzan en la escuela primaria, la gramática y la pronunciación se normalizan. Los niños usan oraciones más complejas a medida que crecen. Los retrasos en el lenguaje pueden deberse a problemas de audición o inteligencia. Además, los niños que no pueden expresarse bien pueden ser más propensos a tener comportamientos agresivos o rabietas.</p>
      <p>Un niño de 6 años normalmente puede seguir una serie de 3 órdenes seguidas. A los 10 años, la mayoría de los niños pueden seguir 5 órdenes seguidas. Los niños que tienen dificultades en este aspecto pueden intentar disimularlo con insolencia o payasadas. Rara vez piden ayuda porque temen ser objeto de burlas.</p>

      <ul>
        <li><b>6-7 años y 11 meses:</b> Su vocabulario me permite hablar de acciones, describir lugares, entre otros. Entiende el significado de palabras nuevas. Conversa con personas adultas haciendo y respondiendo preguntas. Cuenta chistes, cuentos e historias. Disfruta mucho que le lean. Conoce todas las letras del alfabeto. Sabe leer libros y materiales apropiados para su edad. Escribe palabras (dictadas, copiadas o lo hace espontáneamente).</li>
        <li><b>8-10 años y 11 meses:</b> Entiende la información de los gráficos y las tablas. Comprende lo que lee. Puede resumir textos dejando lo más importante. Da su opinión sobre las posibles consecuencias de los hechos de una noticia.</li>
      </ul>

      <p>El desarrollo del lenguaje en el escolar (6 a 12 años) se caracteriza por la consolidación de las bases adquiridas en la etapa preescolar y el salto hacia la lectoescritura, mientras que los trastornos en esta etapa suelen ser más evidentes debido a las mayores exigencias académicas y sociales.</p>

      <h4>Desarrollo del Lenguaje en la Etapa Escolar</h4>
      <p>Aunque la mayoría de los hitos básicos se logran antes de los 5 años, el periodo escolar implica avances críticos:</p>
      <ul>
        <li><b>Hito Principal (6 años):</b> La adquisición y el aprendizaje de la lectoescritura. Este proceso refleja la madurez de las habilidades motrices finas y el desarrollo cognitivo, permitiendo al niño pasar del lenguaje oral al simbólico escrito.</li>
        <li><b>Comprensión y Uso:</b> A los 5-6 años, un niño ya debe ser capaz de mantener una conversación con más de tres intercambios, contestar preguntas sobre cuentos y relatar historias que incluyan al menos dos eventos.</li>
        <li><b>Articulación:</b> Se considera normal que persistan dificultades en la pronunciación del fonema /r/ (rotacismo) hasta los 7 años de edad.</li>
      </ul>

      <h4>Trastornos del Lenguaje y Habla en escolares</h4>
      <p>Los trastornos del lenguaje son alteraciones cualitativas y cuantitativas en el desarrollo de la comunicación. Se clasifican principalmente en:</p>
      <ul>
        <li><b>A. Trastorno del Desarrollo del Lenguaje (TDL):</b> Es el término recomendado específicamente para niños en etapa escolar cuando las alteraciones no son atribuibles a otra patología subyacente (como hipoacusia o discapacidad intelectual). Epidemiología: Tiene una prevalencia de entre el 7 y 14% en niños de 5 a 6 años, siendo ligeramente más frecuente en varones. Comorbilidades: Se asocia frecuentemente con trastornos de la lectoescritura (40%) y TDAH (20 a 35%). Tipos clínicos: Puede ser mixto (dificultad para entender y expresarse, con vocabulario limitado) o de predominio expresivo (buena comprensión pero baja inteligibilidad al combinar fonemas).</li>
        <li><b>B. Trastornos del Habla:</b>
          <ul>
            <li><b>Trastornos de la articulación:</b> Son las anomalías de origen motor más comunes. Incluyen omisiones, sustituciones o distorsiones de sonidos. Como se mencionó, si el problema es solo con la /r/, se espera hasta los 7 años antes de considerarlo patológico.</li>
            <li><b>Espasmofemia (Tartamudez):</b> Alteración del ritmo caracterizada por repeticiones o bloqueos. El 90% de los casos inicia antes de los 7 años. El 80% de los niños se recupera totalmente, mientras que el 20% persiste hasta la adultez.</li>
          </ul>
        </li>
        <li><b>C. Trastornos del Lenguaje Asociados a Otras Condiciones:</b> El lenguaje puede verse afectado secundariamente por:
          <ul>
            <li><b>Autismo (TEA):</b> En escolares, se manifiesta con ecolalia (repetir lo que oyen), habla monótona o robótica, y dificultades severas en la pragmática (uso social del lenguaje, chistes o metáforas).</li>
            <li><b>Discapacidad Intelectual:</b> Se sospecha si hay retraso en dos o más áreas del desarrollo. Estos niños suelen tener problemas de lenguaje y mayores dificultades en primero básico con las matemáticas y la lectoescritura.</li>
            <li><b>Déficit Sensorial:</b> La hipoacusia debe ser siempre descartada ante un niño con lenguaje ausente o alterado.</li>
          </ul>
        </li>
      </ul>

      <h4>Diagnóstico y manejo</h4>
      <p>En escolares se utiliza el WISC-V (Escala de Inteligencia de Wechsler) para evaluar la comprensión verbal y descartar si el problema de lenguaje es parte de un déficit intelectual. Requiere un enfoque multidisciplinario. Los niños con trastornos del lenguaje en distintos países pueden acceder a escuelas especiales de lenguaje hasta el kínder o ingresar a proyectos de integración en colegios normales. Intervención: El fonoaudiólogo es el profesional clave para las terapias de habla y lenguaje, trabajando en conjunto con neurología para descartar causas anatómicas o neurológicas.</p>

      <h3>WISC-V (Escala de Inteligencia de Wechsler)</h3>
      <p>La WISC-V (Escala de Inteligencia de Wechsler para Niños, Quinta Edición) es el instrumento clínico de aplicación individual más utilizado para evaluar la inteligencia y las capacidades cognitivas en niños y adolescentes de 6 a 16 años. Para entender los puntos fuertes y débiles de un niño, la escala divide la cognición en cinco grandes factores o índices, compuestos por diferentes subpruebas tangibles (juegos, cubos, acertijos, preguntas verbales):</p>

      <table>
        <thead>
          <tr>
            <th>Los 5 Índices Primarios</th>
            <th>Descripción y pruebas</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>1. Comprensión Verbal (ICV)</b></td>
            <td>Evalúa la capacidad del niño para acceder y aplicar el conocimiento verbal acumulado. Mide la formación de conceptos basados en palabras, el razonamiento verbal y la expresión conceptual. (Pruebas: Semejanzas, Vocabulario).</td>
          </tr>
          <tr>
            <td><b>2. Visoespacial (IVE)</b></td>
            <td>Mide la destreza para evaluar detalles visuales y entender relaciones en el espacio, integrar la información visoespacial y realizar síntesis de estímulos visuales abstractos. (Pruebas: Cubos, Puzles visuales).</td>
          </tr>
          <tr>
            <td><b>3. Razonamiento Fluido (IRF)</b></td>
            <td>Evalúa la habilidad para detectar la relación lógica subyacente entre objetos visuales y aplicar conceptos lógicos o matemáticos abstractos. Es la capacidad de resolver problemas nuevos de forma lógica sin depender de la educación previa. (Pruebas: Matrices, Balanzas).</td>
          </tr>
          <tr>
            <td><b>4. Memoria de Trabajo (IMT)</b></td>
            <td>Mide la capacidad para registrar, mantener en la mente y manipular activamente información visual o auditiva. Es fundamental para la atención, la concentración y el aprendizaje académico. (Pruebas: Dígitos, Span de dibujos).</td>
          </tr>
          <tr>
            <td><b>5. Velocidad de Procesamiento (IVP)</b></td>
            <td>Evalúa la rapidez y exactitud en la identificación visual, el escaneo y la toma de decisiones con estímulos visuales sencillos. Está muy vinculada a la eficiencia cerebral y la gestión del tiempo. (Pruebas: Claves, Búsqueda de símbolos).</td>
          </tr>
        </tbody>
      </table>

      <table>
        <thead>
          <tr>
            <th>Índices Secundarios (Para contextos específicos)</th>
            <th>Descripción</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>1. Razonamiento Cuantitativo (IRC)</b></td>
            <td>Habilidad con las matemáticas y la lógica numérica.</td>
          </tr>
          <tr>
            <td><b>2. Memoria de Trabajo Auditiva (IMTA)</b></td>
            <td>Capacidad para retener datos que se escuchan.</td>
          </tr>
          <tr>
            <td><b>3. No Verbal (INV)</b></td>
            <td>Una medida de la inteligencia general que minimiza la demanda de expresión verbal (muy útil para niños con trastornos del lenguaje, autismo o barreras idiomáticas).</td>
          </tr>
          <tr>
            <td><b>4. Capacidad General (ICG)</b></td>
            <td>Una medida de la inteligencia que excluye el impacto de la memoria de trabajo y la velocidad de procesamiento.</td>
          </tr>
          <tr>
            <td><b>5. Competencia Cognitiva (ICC)</b></td>
            <td>Evalúa la eficiencia con la que se procesa y manipula la información.</td>
          </tr>
        </tbody>
      </table>

      <p>La escala no se basa únicamente en dar un «número de CI», sino en servir de herramienta diagnóstica fundamental para:</p>
      <ul>
        <li>Identificar Altas Capacidades Intelectuales (superdotación).</li>
        <li>Diagnosticar Discapacidad Intelectual (retraso del desarrollo).</li>
        <li>Evaluar el perfil neuropsicológico en trastornos del neurodesarrollo como el TDAH, el Trastorno del Espectro Autista (TEA) o dificultades del aprendizaje (como la dislexia o discalculia), donde típicamente se observan caídas significativas en los índices de Memoria de Trabajo o Velocidad de Procesamiento en contraste con su razonamiento lógico.</li>
      </ul>

      <h3>Desarrollo psicosocial</h3>
      <p>El período escolar se caracteriza por un crecimiento físico más lento, dando paso a la consolidación de la autonomía, de la personalidad y de las habilidades emocionales y sociales.</p>

      <h4>Desarrollo Cognitivo en la Etapa Escolar (6-12 años) — Fundamentación Teórica (Jean Piaget)</h4>
      <p>La teoría del desarrollo cognitivo de Jean Piaget postula que el conocimiento no se adquiere de forma pasiva, sino a través de una reorganización progresiva de los procesos mentales. Este avance es impulsado por la interacción dinámica entre el individuo y su entorno, mediada por los mecanismos de asimilación (incorporación de nuevas experiencias a esquemas mentales preexistentes) y acomodación (modificación de dichos esquemas ante realidades novedosas), con el fin de alcanzar un estado de equilibrio cognitivo.</p>
      <p>El rango etario correspondiente a la etapa escolar coincide con la consolidación de las operaciones concretas (7 a 11-12 años). En este período, el pensamiento del niño transiciona desde el enfoque intuitivo y egocéntrico (característico de la etapa preoperacional) hacia un sistema basado en la lógica. No obstante, este razonamiento permanece supeditado a elementos tangibles, situaciones objetivas y realidades físicas inmediatas, careciendo aún de la capacidad para formular hipótesis puramente abstractas.</p>
      <ul>
        <li><b>Descentración:</b> Capacidad multidimensional para evaluar una situación o problema desde diferentes variables de forma simultánea, superando el sesgo perceptivo unilateral del infante menor.</li>
        <li><b>Reversibilidad:</b> Comprensión analítica de que las acciones físicas o los procesos aritméticos pueden invertirse para retornar a su estado original (ej. A + B = C; C - B = A).</li>
      </ul>

      <table>
        <thead>
          <tr>
            <th>Etapas del desarrollo cognoscitivo de Piaget</th>
            <th>Descripción</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Etapa sensoriomotora (0-2 años)</b></td>
            <td>Las niñas y los niños aprenden a través de los sentidos e interacción de los objetos. Se transita de las conductas reflejas a las acciones orientadas a metas. Logran la permanencia de los objetos, es decir saben que éstos siguen existiendo aunque estén fuera de la vista.</td>
          </tr>
          <tr>
            <td><b>Etapa preoperacional (2-7 años)</b></td>
            <td>Se desarrollan habilidades para simbolizar el mundo en la mente, utilizando palabras y símbolos. Sin embargo, su pensamiento es todavía muy egocéntrico lo que significa que tienen dificultades para entender las perspectivas de los demás.</td>
          </tr>
          <tr>
            <td><b>Operaciones concretas (7-12 años)</b></td>
            <td>Se desarrolla una comprensión más avanzada de las relaciones causa-efecto, la lógica y la conservación de objetos. Los niños también comienzan a comprender mejor las perspectivas de los demás y a pensar de manera menos egocéntrica.</td>
          </tr>
          <tr>
            <td><b>Operaciones formales (12... años)</b></td>
            <td>Se desarrolla la capacidad de pensar abstractamente y de razonar hipotéticamente. Los niños también comienzan a desarrollar habilidades para planificar y resolver problemas complejos.</td>
          </tr>
        </tbody>
      </table>

      <h4>Teoría de Selman: etapas del desarrollo moral y socialización</h4>
      <p>Basado en la literatura de desarrollo social aplicada a la etapa escolar, la teoría de Robert Selman sobre la adquisición de la perspectiva social plantea que la comprensión de la amistad evoluciona a través de estadios definidos por la capacidad del niño para entender los pensamientos y sentimientos de los demás. Según Selman, las amistades pasan de una asistencia unidireccional (4 a 9 años) a una cooperación bidireccional justa (6 a 12 años; típicamente entre los 9 y 12 años). En esta etapa, la amistad adquiere una importancia central y los niños piensan que será para siempre; ya no se basa simplemente en la proximidad física o el intercambio de juegos, sino que el escolar comienza a entender la relación como un proceso recíproco, donde existe una mayor preocupación por los sentimientos del otro, el apoyo mutuo y la capacidad de resolver conflictos a través de la negociación, en lugar de una simple sumisión o egoísmo.</p>
      <table>
        <thead>
          <tr>
            <th>Etapa del desarrollo moral según Selman</th>
            <th>Rango etario</th>
            <th>Descripción</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Etapa 0</b></td>
            <td>4 a 6 años</td>
            <td>Los niños son egocéntricos, piensan que su propio punto de vista es el único posible, que todos estarán de acuerdo con ello y juzgan según su Ley.</td>
          </tr>
          <tr>
            <td><b>Etapa 1</b></td>
            <td>6 a 8 años</td>
            <td>Los niños comprenden que otras personas pueden interpretar la situación de manera diferente al de ellos.</td>
          </tr>
          <tr>
            <td><b>Etapa 2</b></td>
            <td>8 a 10 años</td>
            <td>En esta etapa el niño desarrolla la conciencia recíproca. No solo sabe que las demás personas tienen otros puntos de vista, sino que comprende que los demás saben que ella tiene otro punto de vista.</td>
          </tr>
          <tr>
            <td><b>Etapa 3</b></td>
            <td>10 a 12 años</td>
            <td>Los niños pueden tener en cuenta la perspectiva de una tercera persona, teniendo en cuenta puntos de vista diferentes.</td>
          </tr>
          <tr>
            <td><b>Etapa 4</b></td>
            <td>Adolescencia o posterior</td>
            <td>Entienden la capacidad de asumir un rol, no siempre soluciona las disputas y algunos problemas no se resuelven con facilidad.</td>
          </tr>
        </tbody>
      </table>

      <h4>Lev Vygotsky: Teoría Sociocultural</h4>
      <p>La Teoría Sociocultural de Lev Vygotsky sostiene que el desarrollo cognitivo y el aprendizaje de los individuos son procesos fundamentalmente sociales. Postula que la mente se construye a través de la interacción con el entorno, la cultura y el uso del lenguaje. A diferencia de Piaget, que enfatizaba la maduración biológica individual, Vygotsky propone que el desarrollo cognitivo es, ante todo, un proceso social. El aprendizaje no es solo interno; ocurre mediante la interacción y el lenguaje. En la etapa escolar, la enseñanza debe ser colaborativa y guiada.</p>
      <ul>
        <li><b>Zona de Desarrollo Próximo (ZDP):</b> Es el concepto clave para el aula. Define la brecha entre lo que el niño puede hacer por sí solo y lo que puede lograr con la guía de un adulto o un compañero más capacitado.</li>
        <li><b>Andamiaje:</b> Se refiere al apoyo temporal que brindan los docentes o padres para ayudar al niño a completar una tarea. A medida que el escolar gana competencia, el andamiaje se retira gradualmente.</li>
      </ul>

      <h4>María Montessori: Pedagogía del «Ambiente Preparado»</h4>
      <p>El «Ambiente Preparado» es un pilar fundamental de la pedagogía Montessori. Es un espacio meticulosamente diseñado para ser accesible, seguro y estético. Promueve la independencia y el aprendizaje autodirigido de los niños, permitiéndoles explorar a su propio ritmo sin la intervención constante del adulto. Aunque más enfocada en la metodología educativa que en la psicología pura, su visión es altamente relevante para el escolar por su énfasis en la autonomía.</p>
      <ul>
        <li><b>Ambiente Preparado:</b> Montessori sostiene que el entorno del niño debe estar diseñado para permitirle la exploración libre y la autoeducación.</li>
        <li><b>La «Mente Consciente»:</b> En el escolar, Montessori describe un cambio hacia la razón, la abstracción y la imaginación. A esta edad, el niño ya no solo «absorbe» el entorno, sino que busca entender el porqué de las cosas y cómo funcionan las reglas sociales.</li>
      </ul>

      <h4>Sigmund Freud: Periodo de Latencia y etapas del desarrollo psicosexual</h4>
      <p>Desde la perspectiva psicoanalítica clásica, el escolar atraviesa una etapa de calma relativa denominada fase de latencia (aprox. de los 6 años hasta la pubertad):</p>
      <ul>
        <li><b>Desplazamiento de impulsos:</b> Durante esta fase, las pulsiones sexuales/libidinales pierden intensidad o se «adormecen». Esta energía se canaliza hacia actividades socialmente aceptadas y productivas: el aprendizaje escolar, las amistades, los deportes y el desarrollo de habilidades cognitivas.</li>
        <li><b>Socialización:</b> Es el momento en que el niño trasciende el núcleo familiar para integrar las normas del mundo externo (escuela, amigos, sociedad). Es una etapa crucial para fortalecer el «Superyó» (la conciencia moral) a través de la internalización de reglas sociales.</li>
      </ul>
      <table>
        <thead>
          <tr>
            <th>Etapa psicosexual (Freud)</th>
            <th>Edad</th>
            <th>Descripción</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>01. Etapa Oral</b></td>
            <td>0 - 1 año</td>
            <td>Placer en la boca: Succión y morder generan satisfacción.</td>
          </tr>
          <tr>
            <td><b>02. Etapa Anal</b></td>
            <td>1 - 3 años</td>
            <td>Control de esfínteres: Se asocia al orden y autonomía.</td>
          </tr>
          <tr>
            <td><b>03. Etapa Fálica</b></td>
            <td>3 - 6 años</td>
            <td>Descubrimiento de los genitales: Surge la curiosidad sexual.</td>
          </tr>
          <tr>
            <td><b>04. Etapa de Latencia</b></td>
            <td>6 - 12 años</td>
            <td>Reposo de la libido: Enfoque en el aprendizaje y socialización.</td>
          </tr>
          <tr>
            <td><b>05. Etapa Genital</b></td>
            <td>12 años en adelante</td>
            <td>Maduración sexual: Desarrollo de relaciones afectivas y sexuales.</td>
          </tr>
        </tbody>
      </table>

      <h4>Dinámica social, escuela y temores</h4>
      <p>La aceptación entre compañeros cobra mayor importancia durante la etapa escolar. Los niños pueden adoptar ciertas conductas para sentirse parte del grupo. Las amistades a esta edad suelen ser principalmente con personas del mismo sexo. De hecho, los niños más pequeños en edad escolar a menudo se refieren a las personas del sexo opuesto como «extrañas» o «horribles». Los niños se vuelven menos negativos con respecto al sexo opuesto a medida que se acercan a la adolescencia.</p>
      <p>Mentir, engañar y robar son ejemplos de comportamientos que los niños en edad escolar pueden experimentar mientras aprenden a desenvolverse dentro de las expectativas y normas impuestas por la familia, los amigos, la escuela y la sociedad.</p>
      <p>A los 5 años, la mayoría de los niños están listos para comenzar a aprender en un entorno escolar. Los primeros años se centran en aprender los fundamentos. En tercer grado, el enfoque se vuelve más complejo. La lectura se centra más en el contenido que en la identificación de letras y palabras. La capacidad de prestar atención es importante para el éxito tanto en la escuela como en casa. Un niño de 6 años debería poder concentrarse en una tarea durante al menos 15 minutos. A los 9 años, debería poder mantener la atención durante aproximadamente una hora.</p>
      <p>Es importante que el niño aprenda a afrontar el fracaso o la frustración sin perder la autoestima. Existen muchas causas de fracaso escolar, entre ellas:</p>
      <ul>
        <li>Discapacidades de aprendizaje, como la discapacidad de lectura.</li>
        <li>Factores estresantes, como el acoso escolar.</li>
        <li>Problemas de salud mental, como la ansiedad o la depresión.</li>
      </ul>
      <p><b>Manejo de temores:</b> Los miedos evolucionan; entre los 6 y 12 años predominan los temores a lo desconocido e incierto, «a todo y a nada», o al miedo de que le ocurra algo grave a ellos mismos o a sus seres cercanos.</p>

      <h3>Morbilidad y mortalidad</h3>
      <p>Este grupo etario presenta las tasas de mortalidad más bajas de la infancia, pero los riesgos son predominantemente externos.</p>
      <h4>Mortalidad</h4>
      <ul>
        <li><b>Trauma:</b> Los traumatismos (accidentes de tránsito, ahogamientos, caídas, etc.) constituyen la primera causa de mortalidad en niños mayores a un año, y la principal en toda América en el grupo de 5 a 14 años.</li>
        <li><b>Mortalidad Oncológica:</b> El cáncer representa la segunda causa de muerte en niños entre 5 y 15 años de edad, desplazado únicamente por los accidentes y traumas.</li>
      </ul>
      <h4>Morbilidad</h4>
      <ul>
        <li><b>Patología crónica:</b> Aumenta la prevalencia de asma, dermatitis atópica y TDAH.</li>
        <li><b>Malnutrición:</b> La obesidad escolar es una epidemia en aumento, relacionada con hábitos dietéticos y sedentarismo, y es precursora de síndrome metabólico temprano. Las cifras reflejan una alta malnutrición por exceso. El sobrepeso alcanza el 26,8% y la obesidad un 26,2% en la población escolar, siendo preocupante que un tercio de estos casos corresponda a obesidad grave.</li>
        <li><b>Morbilidad Infecciosa:</b> En las patologías comunes como la neumonía adquirida en la comunidad, en escolares y adolescentes predominan fuertemente las etiologías bacterianas.</li>
        <li><b>Salud Mental e Intoxicaciones:</b> Se ha evidenciado una tendencia alarmante a las intoxicaciones por intentos suicidas en escolares de 6 a 11 años, representando el 1,7% del total de consultas toxicológicas en menores de 12 años.</li>
      </ul>

          <h3>Examen Físico</h3>
      <p>El examen físico del escolar debe ser sistemático, respetando su mayor nivel de pudor y autonomía. Se debe hacer énfasis en la evaluación de los órganos de los sentidos (audición y visión), la dentición y el sistema músculo-esquelético. Se debe explicar el procedimiento al niño para disminuir la ansiedad. Debe realizarse siempre en presencia de sus padres o del cuidador que lo acompaña, respetando de manera estricta sus aprehensiones y pudor.</p>
      <p><b>Antropometría:</b> Registro preciso de peso, talla e IMC (z-score) para el seguimiento de curvas de crecimiento.</p>
      <table>
        <thead>
          <tr>
            <th>Tiempo del examen</th>
            <th>Hallazgos y maniobras</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Inspección</b></td>
            <td>
              <p><b>Aspecto General y Postura:</b> Se observa la actitud del niño, su estado higiénico, de hidratación, nutrición y simetría general.</p>
              <p><b>Patrón Respiratorio:</b> A diferencia del preescolar, el niño en etapa escolar pasa a tener un patrón respiratorio predominantemente torácico.</p>
              <p><b>Evaluación de la Piel y Faneras:</b> Inspección detallada buscando lesiones comunes de la edad como acné, acantosis nigricans (signo de resistencia a la insulina), nevos atípicos, cicatrices o lesiones autoagresivas.</p>
              <p><b>Cavidad Bucal:</b> Inspección directa para vigilar la erupción de la dentición permanente, presencia de caries o maloclusiones dentales.</p>
              <p><b>Columna Vertebral (Detección de Escoliosis):</b> Se realiza el Test de Adams a partir de los 5 a 6 años. Consiste en pedirle al niño que realice una flexión anterior del tronco (se incline hacia adelante con los brazos colgando) mientras el examinador inspecciona desde atrás la línea espinal para detectar gibas o asimetrías costales de forma precoz.</p>
              <p><b>Desarrollo Puberal (Escala de Tanner):</b> Hacia el final de la etapa escolar (9-12 años), se inspecciona el inicio de los caracteres sexuales secundarios: el botón mamario (telarquia) y vello púbico en niñas, y el aspecto de los genitales y vello púbico en niños.</p>
            </td>
          </tr>
          <tr>
            <td><b>Auscultación</b></td>
            <td>
              <p><b>Auscultación Cardíaca:</b> Evaluación rítmica de los focos cardíacos. La frecuencia cardíaca normal empieza a disminuir hacia rangos del adulto (por ejemplo, entre los 6 y 10 años oscila entre 70 y 100 lpm). Se descartan soplos patológicos.</p>
              <p><b>Auscultación Pulmonar:</b> Evaluación del murmullo vesicular simétrico en ambos campos pulmonares, asegurando la ausencia de ruidos sobreagregados (sibilancias o crepitantes).</p>
              <p><b>Auscultación Abdominal:</b> Verificación de la presencia normal de ruidos hidroaéreos (RHA).</p>
              <p><b>Presión Arterial:</b> Aunque utiliza un esfigmomanómetro, requiere la auscultación de los ruidos de Korotkoff. Debe registrarse anualmente a partir de los 3 años de edad utilizando brazaletes adecuados.</p>
            </td>
          </tr>
          <tr>
            <td><b>Palpación</b></td>
            <td>
              <p><b>Signos Vitales y Pulsos:</b> En niños mayores de 6 años se puede evaluar la temperatura bucal. Para controlar la frecuencia cardíaca, se prefiere la palpación de los pulsos radial y carotídeo.</p>
              <p><b>Cuello y Tiroides:</b> Es fundamental realizar la palpación del cuello en todos los controles para evaluar específicamente el tamaño y consistencia de la glándula tiroides, descartando bocios o nódulos.</p>
              <p><b>Abdomen:</b> Palpación superficial y profunda. A diferencia del lactante o preescolar, en el escolar sano el hígado y el bazo ya no deben ser palpables bajo el reborde costal en condiciones normales.</p>
              <p><b>Tórax y Genitales:</b> Palpación del choque de la punta cardíaca y descarte de ginecomastia en varones. En los niños se deben palpar los testículos para evaluar simetría, masas o descartar varicocele, hernias e hidrocele.</p>
            </td>
          </tr>
          <tr>
            <td><b>Percusión</b></td>
            <td>
              <p><b>Tórax:</b> Percusión digital de los campos pulmonares para confirmar la sonoridad pulmonar normal bilateral y delimitar la matidez cardíaca.</p>
              <p><b>Abdomen:</b> Percusión general para constatar el timpanismo abdominal fisiológico (por gases en el marco colónico) o delimitar matidez en hipocondrio derecho correspondiente al área hepática.</p>
            </td>
          </tr>
        </tbody>
      </table>

      <h3>Escala de Tanner</h3>
      <p>La pubertad es un proceso fisiológico que comienza con la activación del eje hipotálamo-hipófisis-gonadal. La Escala de Tanner (1962) permite estandarizar la maduración sexual. El objetivo es identificar desviaciones como pubertad precoz (&lt;8 años en niñas, &lt;9 en niños) o retraso puberal.</p>
      <table>
        <thead>
          <tr>
            <th>Estadio</th>
            <th>Mamas (Niñas)</th>
            <th>Genitales (Niños)</th>
            <th>Vello Pubiano</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>I</b></td>
            <td>Preadolescente (tejido solo pezón)</td>
            <td>Infantil</td>
            <td>Ausente</td>
          </tr>
          <tr>
            <td><b>II</b></td>
            <td>Botón mamario</td>
            <td>Aumento de tamaño testicular</td>
            <td>Vello fino, largo y escaso</td>
          </tr>
          <tr>
            <td><b>III</b></td>
            <td>Agrandamiento mama y areola</td>
            <td>Aumento longitud pene</td>
            <td>Oscuro, rizado, más abundante</td>
          </tr>
          <tr>
            <td><b>IV</b></td>
            <td>Elevación de areola y pezón</td>
            <td>Aumento de ancho de pene</td>
            <td>Características adultas (pero menos área)</td>
          </tr>
          <tr>
            <td><b>V</b></td>
            <td>Adulto (pezón proyectado)</td>
            <td>Adulto</td>
            <td>Distribución adulta (incluye cara interna muslos)</td>
          </tr>
        </tbody>
      </table>

      <h3>Tablas INN</h3>
      <p>Están adaptadas y estandarizadas con base en estudios nacionales (como el Proyecto Venezuela) para reflejar de forma más precisa el patrón de crecimiento y las características biológicas del niño venezolano en comparación con referencias exclusivamente internacionales. Permiten tanto al pediatra como a los sistemas de salud pública (como el SISVAN) unificar criterios para identificar desviaciones nutricionales (déficits o excesos) y aplicar intervenciones oportunas.</p>
      <p>A diferencia del lactante (donde el peso para la edad es prioritario), en la etapa escolar se utilizan principalmente dos indicadores de dimensión corporal cruzados:</p>
      <ul>
        <li><b>Peso para la Talla (P/T):</b> Mide la armonía corporal. Es el indicador por excelencia para evaluar el estado nutricional actual o agudo. Nos dice si el niño ha perdido peso recientemente.</li>
        <li><b>Talla para la Edad (T/E):</b> Mide el crecimiento lineal alcanzado. Es el indicador para evaluar el estado nutricional pasado o crónico. Nos dice cómo ha sido la historia nutricional a largo plazo.</li>
      </ul>
      <p>El INN utiliza un sistema de Percentiles (P) con los siguientes puntos de corte estándar para cada indicador:</p>
      <table>
        <thead>
          <tr>
            <th>Percentil (INN)</th>
            <th>Interpretación</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>&le; P3</b></td>
            <td>Zona de Déficit (Bajo peso o Talla baja).</td>
          </tr>
          <tr>
            <td><b>&gt; P3 a &lt; P10</b></td>
            <td>Zona Crítica o Riesgo de déficit.</td>
          </tr>
          <tr>
            <td><b>&gt; P10 a &lt; P90</b></td>
            <td>Zona de Normalidad.</td>
          </tr>
          <tr>
            <td><b>&gt; P90 a P97</b></td>
            <td>Zona de Sobrepeso (o Talla alta).</td>
          </tr>
          <tr>
            <td><b>&gt; P97</b></td>
            <td>Zona de Obesidad.</td>
          </tr>
        </tbody>
      </table>
    `
  },

    'ped-6': {
    title: 'El adolescente',
    html: `
      <p>Según la Organización Mundial de la Salud (OMS), un adolescente es una persona que se encuentra en la fase de desarrollo humano entre los 10 y los 19 años. Esta etapa marca la transición entre la niñez y la edad adulta y constituye un período crucial de transición humana que media entre la niñez y la edad adulta, caracterizado no solo por transformaciones biológicas aceleradas, sino también por profundas reconfiguraciones de índole psicológica, cognitiva y social. Para un análisis clínico y epidemiológico más preciso, este lapso se subdivide comúnmente en tres etapas diferenciadas:</p>
      <ul>
        <li><b>Adolescencia Temprana (10 a 13 años):</b> Fase caracterizada primordialmente por el inicio manifiesto de la pubertad, los cambios físicos rápidos y el despertar de las primeras inquietudes de independencia e imagen corporal.</li>
        <li><b>Adolescencia Media (14 a 16 años):</b> Momento en el que se acentúa el distanciamiento de la estructura familiar protectora, se consolida la relevancia del grupo de pares y se inicia la conformación activa de la identidad individual.</li>
        <li><b>Adolescencia Tardía (17 a 19 años):</b> Etapa que marca la transición final hacia la adultez, con una mayor estabilidad emocional, el desarrollo del pensamiento lógico-formal completo y la estructuración de proyectos de vida a largo plazo.</li>
      </ul>

      <h3>Morbi-mortalidad del adolescente en Venezuela y perfil epidemiológico</h3>
      <p>A pesar de la percepción generalizada de que la adolescencia representa la etapa biológica más saludable del ciclo vital, los indicadores epidemiológicos revelan una vulnerabilidad singular ante determinantes conductuales y ambientales. La transición hormonal y social expone a este grupo a riesgos específicos:</p>
      <ul>
        <li><b>Morbilidad en Adolescentes:</b>
          <ul>
            <li><b>Embarazo en adolescentes:</b> Venezuela mantiene una de las tasas más altas de embarazo adolescente en la región de América Latina, lo que incrementa el riesgo de complicaciones obstétricas, partos prematuros y abortos inseguros.</li>
            <li><b>Desnutrición y salud mental:</b> El déficit nutricional crónico y la deserción escolar afectan el desarrollo integral, mientras que los trastornos de ansiedad y depresión han aumentado debido al estrés socioeconómico.</li>
            <li><b>Infecciones de transmisión sexual (ITS):</b> La escasez de programas de educación sexual sistemática y de métodos anticonceptivos accesibles incide en el aumento de las ITS en este grupo.</li>
          </ul>
        </li>
        <li><b>Mortalidad en Adolescentes:</b>
          <ul>
            <li><b>Causas violentas:</b> Los homicidios y las muertes por armas de fuego o intervenciones policiales representan la primera causa de muerte en jóvenes y adolescentes varones de 15 a 19 años.</li>
            <li><b>Accidentes y suicidios:</b> Los accidentes de tránsito y el aumento de los casos de suicidio debido a la depresión y la falta de redes de apoyo psicosocial ocupan un porcentaje significativo de la mortalidad en esta etapa.</li>
          </ul>
        </li>
      </ul>
      <table>
        <thead>
          <tr>
            <th>Indicador</th>
            <th>Componentes Principales (Morbilidad)</th>
            <th>Causas Prevalentes (Mortalidad)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Salud Mental y Lesiones</b></td>
            <td>Trastornos afectivos (depresión mayor, ansiedad generalizada), ideación suicida y secuelas de traumatismos no intencionados.</td>
            <td>Suicidio y autolesiones (segunda causa global de muerte en jóvenes), y lesiones derivadas de accidentes de tránsito.</td>
          </tr>
          <tr>
            <td><b>Salud Sexual y Reproductiva</b></td>
            <td>Infecciones de Transmisión Sexual (ITS) de alta incidencia (VPH, Clamidia, VIH) y secuelas de abortos inseguros.</td>
            <td>Complicaciones directas derivadas del embarazo, parto y puerperio en adolescentes femeninas de 15 a 19 años.</td>
          </tr>
          <tr>
            <td><b>Violencia y Entorno Social</b></td>
            <td>Trastornos de la conducta por exposición a entornos hostiles, violencia intrafamiliar y dinámicas de pandillas.</td>
            <td>Homicidios y agresiones físicas armadas (con una marcada desproporción epidemiológica hacia el sexo masculino).</td>
          </tr>
          <tr>
            <td><b>Nutrición y Metabolismo</b></td>
            <td>Malnutrición por exceso (obesidad y síndrome metabólico) o por déficit severo (anemia ferropénica y trastornos alimentarios).</td>
            <td>Complicaciones médicas indirectas asociadas a desórdenes alimentarios crónicos y falta de acceso a servicios básicos.</td>
          </tr>
        </tbody>
      </table>

      <h4>Importancia Estratégica de la Intervención</h4>
      <p>La relevancia de priorizar este grupo etario radica en tres pilares fundamentales:</p>
      <ul>
        <li><b>Consolidación de hábitos de vida:</b> La mayoría de las conductas determinantes de la salud del adulto (como el tabaquismo, sedentarismo, patrones nutricionales y adicciones) se estructuran firmemente durante este período.</li>
        <li><b>Ventana de prevención oportuna:</b> Permite mitigar de manera costo-efectiva la aparición temprana de patologías crónicas no transmisibles (hipertensión, diabetes, cardiopatías) en fases posteriores del desarrollo.</li>
      </ul>

      <h3>Signos vitales del adolescente</h3>
      <table>
        <thead>
          <tr>
            <th>Parámetro</th>
            <th>Rango de referencia</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Frecuencia Cardíaca</b></td>
            <td>60-100 latidos por minuto</td>
          </tr>
          <tr>
            <td><b>Frecuencia Respiratoria</b></td>
            <td>12-20 respiraciones por minuto</td>
          </tr>
          <tr>
            <td><b>Presión Arterial</b></td>
            <td>Aproximadamente 100/60 mmHg hasta 120/80 mmHg</td>
          </tr>
          <tr>
            <td><b>Temperatura Corporal</b></td>
            <td>36,5 °C a 37,5 °C</td>
          </tr>
          <tr>
            <td><b>Saturación de Oxígeno</b></td>
            <td>95% a 99%</td>
          </tr>
        </tbody>
      </table>

      <h3>Variaciones anatomo-fisiológicas en los adolescentes</h3>
      <p>Las variaciones anatomo-fisiológicas en los adolescentes son los cambios rápidos en el tamaño del cuerpo y en el funcionamiento de los órganos causados por las hormonas durante la pubertad. El crecimiento y desarrollo durante la adolescencia se orquesta bajo un estricto control neuroendocrino. El hito fisiológico maestro es la reactivación del Eje Hipotálamo-Hipófisis-Gonadal (HHG), el cual incrementa la secreción pulsátil de la Hormona Liberadora de Gonadotropinas (GnRH). Esto estimula la síntesis de la Hormona Luteinizante (LH) y la Hormona Foliculoestimulante (FSH), que finalmente actúan sobre las gónadas para producir testosterona o estradiol.</p>

           <h4>En los Hombres</h4>
      <table>
        <thead>
          <tr>
            <th>Categoría</th>
            <th>Subcategoría / Aspecto</th>
            <th>Descripción</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td rowspan="5"><b>Cambios Anatómicos</b></td>
            <td><b>Crecimiento Corporal — Aumento de Estatura</b></td>
            <td>Los varones suelen experimentar un crecimiento acelerado en estatura, que generalmente ocurre entre los 12 y 16 años. Este crecimiento puede ser más pronunciado que en las chicas.</td>
          </tr>
          <tr>
            <td><b>Crecimiento Corporal — Fases del crecimiento en varones</b></td>
            <td>
              <ul>
                <li><b>Inicio del estirón:</b> Comienza generalmente entre los 12 y 13 años.</li>
                <li><b>Pico de máximo crecimiento:</b> Ocurre alrededor de los 14 años, cuando pueden crecer de 7 a 10 centímetros en un solo año.</li>
                <li><b>Fase de desaceleración:</b> El ritmo disminuye progresivamente después de los 16 años.</li>
                <li><b>Cierre de cartílagos:</b> El crecimiento longitudinal se detiene por completo entre los 18 y 21 años, cuando los cartílagos de crecimiento se fusionan.</li>
              </ul>
            </td>
          </tr>
          <tr>
            <td><b>Crecimiento Corporal — Cambios en Proporciones Corporales</b></td>
            <td>Se observa un ensanchamiento de los hombros y una reducción de la cintura, lo que contribuye a una apariencia más musculosa y masculina.</td>
          </tr>
          <tr>
            <td><b>Desarrollo de Órganos Genitales</b></td>
            <td>
              <ul>
                <li><b>Crecimiento de los Testículos:</b> Los testículos comienzan a crecer y a descender al escroto, lo que suele iniciar entre los 9 y 14 años.</li>
                <li><b>Aumento del Tamaño del Pene:</b> El pene experimenta un crecimiento tanto en longitud como en grosor durante la adolescencia.</li>
                <li><b>Desarrollo del Escroto:</b> La piel del escroto se oscurece y se vuelve más arrugada.</li>
              </ul>
            </td>
          </tr>
          <tr>
            <td><b>Desarrollo Muscular y Piel / Vello Corporal</b></td>
            <td>
              <ul>
                <li><b>Aumento de Masa Muscular:</b> La testosterona promueve el desarrollo muscular, lo que resulta en un aumento significativo de la masa y la fuerza muscular.</li>
                <li><b>Cambio en la Distribución de Grasa:</b> La grasa corporal tiende a redistribuirse, disminuyendo en áreas como las caderas y aumentando en el abdomen y el pecho.</li>
                <li><b>Vello Facial y Corporal:</b> Aparece vello en la cara (barba, bigote), axilas, pecho, abdomen y otras áreas del cuerpo.</li>
                <li><b>Acné:</b> La piel puede volverse más grasa debido a un aumento en la actividad de las glándulas sebáceas, lo que puede llevar a problemas como el acné.</li>
              </ul>
            </td>
          </tr>
          <tr>
            <td rowspan="3"><b>Cambios Fisiológicos</b></td>
            <td><b>Cambios Endocrinos</b></td>
            <td><b>Aumento de Hormonas Sexuales:</b> La producción de testosterona aumenta significativamente, lo que desencadena muchos de los cambios físicos y emocionales asociados con la adolescencia.</td>
          </tr>
          <tr>
            <td><b>Sistema Cardiovascular</b></td>
            <td>
              <ul>
                <li><b>Aumento del Tamaño del Corazón:</b> Puede aumentar de tamaño para adaptarse al crecimiento corporal y al aumento de la actividad física.</li>
                <li><b>Cambios en Frecuencia Cardíaca y Presión Arterial:</b> Puede haber variaciones en la frecuencia cardíaca y la presión arterial durante esta etapa de crecimiento.</li>
              </ul>
            </td>
          </tr>
          <tr>
            <td><b>Desarrollo del Sistema Reproductivo</b></td>
            <td>
              <ul>
                <li><b>Producción de Espermatozoides:</b> La espermatogénesis comienza, lo que significa que el varón puede empezar a producir espermatozoides.</li>
                <li><b>Erecciones Nocturnas y Emisiones Seminales:</b> Son respuestas fisiológicas normales que ocurren debido a la maduración sexual.</li>
              </ul>
            </td>
          </tr>
          <tr>
            <td><b>Cambios Psicológicos y Cognitivos</b></td>
            <td><b>Neurodesarrollo</b></td>
            <td>Aunque no son cambios anatómicos o fisiológicos directos, el desarrollo cerebral durante la adolescencia afecta el comportamiento, la toma de decisiones, las emociones y las relaciones sociales.</td>
          </tr>
        </tbody>
      </table>

          <h4>En las Mujeres</h4>
      <table>
        <thead>
          <tr>
            <th>Categoría</th>
            <th>Subcategoría / Aspecto</th>
            <th>Descripción</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td rowspan="5"><b>Cambios Anatómicos</b></td>
            <td><b>Crecimiento Corporal</b></td>
            <td>
              <ul>
                <li><b>Aumento de Estatura:</b> Las chicas suelen experimentar un crecimiento acelerado en estatura, que generalmente ocurre entre los 10 y 14 años, más temprano que en los varones.</li>
                <li><b>Cambios en Proporciones Corporales:</b> Ensanchamiento de las caderas y aumento en la grasa corporal en áreas como los senos, las caderas y los muslos, contribuyendo a una figura más femenina.</li>
              </ul>
            </td>
          </tr>
          <tr>
            <td><b>Desarrollo de Órganos Genitales</b></td>
            <td>
              <ul>
                <li><b>Crecimiento de los Senos:</b> El desarrollo mamario es uno de los primeros signos de la pubertad en las chicas, puede comenzar entre los 8 y 13 años, pasando por varias etapas de desarrollo durante la adolescencia.</li>
                <li><b>Desarrollo de los Genitales Externos:</b> Los labios mayores y menores pueden aumentar de tamaño y cambiar de forma durante la pubertad.</li>
              </ul>
            </td>
          </tr>
          <tr>
            <td><b>Menstruación</b></td>
            <td><b>Inicio del Ciclo Menstrual:</b> La menarquia, o primer período menstrual, generalmente ocurre entre los 9 y 16 años, marcando el inicio de la capacidad reproductiva.</td>
          </tr>
          <tr>
            <td><b>Cambios en la Piel y el Vello Corporal</b></td>
            <td>
              <ul>
                <li><b>Vello Corporal y Facial:</b> Aparece vello en áreas como las axilas y el pubis; la cantidad y la distribución del vello pueden variar entre individuos.</li>
                <li><b>Acné:</b> La piel puede volverse más grasa debido a un aumento en la actividad de las glándulas sebáceas, lo que puede llevar a problemas como el acné.</li>
              </ul>
            </td>
          </tr>
          <tr>
            <td><b>Desarrollo Esquelético</b></td>
            <td>
              <ul>
                <li><b>Crecimiento de Huesos:</b> Los huesos largos, como los del brazo y la pierna, crecen rápidamente, aunque generalmente el crecimiento en altura se detiene antes que en los varones.</li>
                <li><b>Aumento de Densidad Ósea:</b> Los estrógenos juegan un papel crucial en el desarrollo y mantenimiento de la densidad ósea.</li>
              </ul>
            </td>
          </tr>
          <tr>
            <td rowspan="3"><b>Cambios Fisiológicos</b></td>
            <td><b>Cambios Endocrinos</b></td>
            <td>
              <ul>
                <li><b>Aumento de Hormonas Sexuales:</b> La producción de estrógenos y progesterona aumenta significativamente, desencadenando muchos de los cambios físicos y emocionales asociados con la adolescencia.</li>
                <li><b>Regulación del Ciclo Menstrual:</b> El ciclo menstrual se establece y puede ser irregular al principio, pero tiende a regularizarse con el tiempo.</li>
              </ul>
            </td>
          </tr>
          <tr>
            <td><b>Sistema Reproductivo</b></td>
            <td>
              <ul>
                <li><b>Desarrollo del Útero y Ovarios:</b> Los ovarios aumentan de tamaño y maduran, permitiendo la ovulación y producción de óvulos.</li>
                <li><b>Producción de Hormonas:</b> Los ovarios comienzan a producir estrógenos y progesterona, fundamentales para el ciclo menstrual y el desarrollo sexual.</li>
              </ul>
            </td>
          </tr>
          <tr>
            <td><b>Sistema Cardiovascular</b></td>
            <td>
              <ul>
                <li><b>Cambios en Frecuencia Cardíaca y Presión Arterial:</b> Puede haber variaciones durante esta etapa de crecimiento.</li>
                <li><b>Aumento del Tamaño del Corazón:</b> Puede aumentar ligeramente de tamaño para adaptarse al crecimiento corporal.</li>
              </ul>
            </td>
          </tr>
          <tr>
            <td><b>Cambios Psicológicos y Cognitivos</b></td>
            <td><b>Neurodesarrollo</b></td>
            <td>Aunque no son cambios anatómicos o fisiológicos directos, el desarrollo cerebral durante la adolescencia afecta el comportamiento, la toma de decisiones, las emociones y las relaciones sociales.</td>
          </tr>
        </tbody>
      </table>

      <h3>Maduración ósea en los adolescentes</h3>
      <p>La maduración ósea es un proceso crucial en el desarrollo de los adolescentes, ya que está directamente relacionado con el crecimiento y la formación del esqueleto. Este proceso implica cambios en la estructura y composición del hueso a medida que el individuo pasa de la niñez a la adultez. Representa el indicador clínico más fidedigno para determinar la verdadera edad biológica de un individuo, la cual muchas veces discrepa de la edad cronológica; su determinación es estándar mediante el análisis de una radiografía anteroposterior de la mano y muñeca izquierda, empleando atlas de referencia validados como los métodos de Greulich &amp; Pyle o el de Tanner-Whitehouse (TW3).</p>
      <ul>
        <li><b>1. Fases del Crecimiento Óseo:</b>
          <ul>
            <li><b>a. Infancia y Niñez Temprana:</b> Durante esta etapa, el crecimiento óseo es rápido. Los huesos son principalmente cartilaginosos y se van mineralizando a medida que el niño crece. El crecimiento se produce principalmente en las placas de crecimiento (fisis) ubicadas en los extremos de los huesos largos.</li>
            <li><b>b. Pubertad:</b> La pubertad marca un período de crecimiento acelerado conocido como «estirón puberal». Este fenómeno es impulsado por el aumento de hormonas sexuales (estrógenos en las chicas y testosterona en los chicos). En esta fase, hay un aumento significativo en la producción de hormonas del crecimiento, lo que contribuye al alargamiento de los huesos y al aumento de la densidad ósea.</li>
          </ul>
        </li>
        <li><b>2. Hormonas Implicadas en la Maduración Ósea:</b>
          <ul>
            <li><b>Hormona del Crecimiento (GH):</b> Estimula el crecimiento de los huesos y tejidos. Su producción aumenta durante la pubertad.</li>
            <li><b>Estrógenos y Testosterona:</b> Estas hormonas no solo promueven el crecimiento, sino que también juegan un papel importante en la maduración de las placas de crecimiento. Los estrógenos, en particular, son cruciales para el cierre de las fisis (tanto en hombres como en mujeres), lo que determina la altura final del individuo.</li>
            <li><b>Hormonas Tiroideas:</b> También son importantes para el crecimiento normal y el desarrollo óseo.</li>
          </ul>
        </li>
        <li><b>3. Proceso de Osificación:</b>
          <ul>
            <li><b>Osificación Endocondral:</b> Este es el proceso mediante el cual el cartílago hialino se convierte en hueso. Durante la adolescencia, las placas de crecimiento se convierten en hueso esponjoso y finalmente en hueso compacto.</li>
            <li><b>Osificación Intramembranosa:</b> Se refiere a la formación de hueso directamente a partir del tejido conectivo, como ocurre en el cráneo y la clavícula.</li>
          </ul>
        </li>
        <li><b>4. Cierre de las Placas de Crecimiento:</b> La maduración ósea culmina con el cierre de las placas de crecimiento, que ocurre al final de la adolescencia. Este proceso varía entre individuos y puede verse influenciado por factores genéticos, nutricionales y hormonales. Una vez que las placas de crecimiento se cierran, el crecimiento en altura se detiene de forma irreversible, y los huesos alcanzan su longitud definitiva.</li>
        <li><b>5. Importancia de la Nutrición y Estilo de Vida:</b> Una dieta rica en calcio y vitamina D es esencial para una adecuada mineralización ósea durante la adolescencia. La actividad física regular, especialmente ejercicios de carga como correr o levantar pesas, también estimula la formación ósea y mejora la densidad mineral ósea.</li>
        <li><b>6. Consecuencias de una Maduración Ósea Inadecuada:</b> La falta de nutrientes adecuados o problemas hormonales pueden llevar a condiciones como la osteoporosis juvenil o trastornos del crecimiento. Un desarrollo óseo inadecuado puede resultar en fracturas más frecuentes y problemas posturales.</li>
      </ul>

      <h3>Escalas de la maduración sexual en adolescentes (Tanner)</h3>
      <p>Los estadios de Tanner (o escala de Tanner) son una clasificación médica que mide el grado de maduración sexual y el desarrollo físico de los niños y adolescentes durante la pubertad. Esta escala fue creada por el pediatra británico James Tanner y divide el proceso en cinco etapas (desde el estadio 1, que es totalmente infantil o prepúber, hasta el estadio 5, que corresponde a la madurez adulta). El médico observa y clasifica características sexuales secundarias y primarias: en las niñas, el desarrollo de las mamas (senos) y la aparición del vello púbico; en los niños, el crecimiento de los genitales (pene y testículos) y la aparición del vello púbico.</p>
      <table>
        <thead>
          <tr>
            <th>Estadio</th>
            <th>Desarrollo Mamario (Telarquia — Sexo Femenino)</th>
            <th>Desarrollo de Genitales (Sexo Masculino)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Estadio I</b></td>
            <td><b>M1:</b> Mama prepuberal o infantil; existe únicamente elevación del pezón sin tejido glandular palpable.</td>
            <td><b>G1:</b> Volumen y morfología testicular infantil (volumen menor a 4 ml). Pene de dimensiones acordes a la niñez.</td>
          </tr>
          <tr>
            <td><b>Estadio II</b></td>
            <td><b>M2:</b> Aparición del brote o botón mamario; se aprecia una pequeña sobreelevación de la mama y la areola, con aumento del diámetro areolar.</td>
            <td><b>G2:</b> Agrandamiento inicial del escroto y de los testículos (volumen entre 4 y 6 ml). La piel del escroto se adelgaza, se enrojece y modifica su textura.</td>
          </tr>
          <tr>
            <td><b>Estadio III</b></td>
            <td><b>M3:</b> Mayor crecimiento y elevación de la mama y la areola, confundiéndose ambos contornos en un solo plano.</td>
            <td><b>G3:</b> Crecimiento manifiesto del pene, principalmente en longitud. Mayor elongación y desarrollo de los testículos (volumen de 6 a 12 ml).</td>
          </tr>
          <tr>
            <td><b>Estadio IV</b></td>
            <td><b>M4:</b> Proyección de la areola y el pezón, los cuales se elevan por encima del nivel del resto del cuerpo mamario, formando un doble montículo.</td>
            <td><b>G4:</b> Aumento ostensible del diámetro y longitud del pene, con notable desarrollo del glande. El escroto se pigmenta intensamente y los testículos siguen creciendo (12 a 15 ml).</td>
          </tr>
          <tr>
            <td><b>Estadio V</b></td>
            <td><b>M5:</b> Configuración de mama adulta madura; la areola se retrae y se integra perfectamente al contorno general de la mama, proyectándose solo el pezón.</td>
            <td><b>G5:</b> Genitales externos con morfología, dimensiones y características correspondientes a la edad adulta (volumen testicular superior a 15 ml).</td>
          </tr>
        </tbody>
      </table>
         
      <aside class="nota-clinica">
        <h4>Nota clínica importante</h4>
        <p>La menarquia (primera menstruación) se considera un evento tardío dentro de la secuencia puberal de la mujer. Suele presentarse de manera característica entre 1.5 y 2.5 años posterior a la aparición del botón mamario (Telarquia), coincidiendo por lo general con un estadio Tanner IV de desarrollo mamario.</p>
      </aside>


           <h4>Desarrollo personal-social en los adolescentes</h4>
      <p>El desarrollo personal-social en los adolescentes es un proceso complejo que abarca una serie de cambios emocionales, sociales y cognitivos. Durante esta etapa, que generalmente se sitúa entre los 10 y 19 años, los jóvenes experimentan una búsqueda de identidad, establecen relaciones más profundas y comienzan a asumir mayores responsabilidades.</p>

      <table>
        <thead>
          <tr>
            <th>Área del desarrollo</th>
            <th>Componente</th>
            <th>Descripción</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td rowspan="2"><b>Búsqueda de Identidad</b></td>
            <td><b>Formación de la Identidad</b></td>
            <td>La adolescencia es una etapa crítica para la formación de la identidad. Los adolescentes exploran diferentes roles, valores y creencias para definir quiénes son. Esto puede incluir la exploración de la identidad de género, la orientación sexual, la cultura y las creencias religiosas.</td>
          </tr>
          <tr>
            <td><b>Autoestima y Autoconcepto</b></td>
            <td>La percepción que tienen los adolescentes de sí mismos puede fluctuar durante esta etapa. La autoestima puede verse afectada por factores como la aceptación social, el rendimiento académico y las comparaciones con sus pares. Un autoconcepto positivo es esencial para su bienestar emocional.</td>
          </tr>
          <tr>
            <td rowspan="3"><b>Relaciones Interpersonales</b></td>
            <td><b>Amistades</b></td>
            <td>Las relaciones con amigos adquieren una gran importancia en esta etapa. Los adolescentes tienden a formar grupos de iguales donde comparten intereses y experiencias. Estas amistades pueden ofrecer apoyo emocional y ser un espacio para experimentar la intimidad.</td>
          </tr>
          <tr>
            <td><b>Relaciones Familiares</b></td>
            <td>A medida que los adolescentes buscan independencia, las dinámicas familiares pueden cambiar. Pueden surgir conflictos entre el deseo de autonomía y las expectativas familiares. Sin embargo, el apoyo familiar sigue siendo crucial para el desarrollo emocional.</td>
          </tr>
          <tr>
            <td><b>Atracción Romántica</b></td>
            <td>La adolescencia es también un periodo donde surgen las primeras relaciones románticas. Estas experiencias son importantes para el desarrollo emocional y social, ya que enseñan sobre la intimidad, la confianza y el compromiso.</td>
          </tr>
          <tr>
            <td rowspan="2"><b>Desarrollo Emocional</b></td>
            <td><b>Regulación Emocional</b></td>
            <td>Los adolescentes a menudo experimentan emociones intensas y fluctuantes debido a cambios hormonales y situaciones sociales. Aprender a gestionar estas emociones es fundamental para su desarrollo personal. Esto incluye habilidades como la empatía, la resiliencia y la resolución de conflictos.</td>
          </tr>
          <tr>
            <td><b>Identificación de Emociones</b></td>
            <td>Los adolescentes deben aprender a identificar y comprender sus propias emociones, así como las de los demás. Esto es esencial para establecer relaciones saludables y comunicarse efectivamente.</td>
          </tr>
          <tr>
            <td rowspan="2"><b>Desarrollo Social</b></td>
            <td><b>Interacción Social</b></td>
            <td>Los adolescentes desarrollan habilidades sociales a través de interacciones con sus pares, familiares y adultos. Aprenden sobre normas sociales, comunicación efectiva y cómo trabajar en grupo.</td>
          </tr>
          <tr>
            <td><b>Participación Cívica</b></td>
            <td>Muchos adolescentes comienzan a involucrarse en actividades comunitarias o causas sociales. Esto no solo les ayuda a desarrollar un sentido de responsabilidad social, sino que también les permite explorar sus valores y creencias.</td>
          </tr>
          <tr>
            <td rowspan="2"><b>Desarrollo Cognitivo</b></td>
            <td><b>Pensamiento Crítico</b></td>
            <td>Durante la adolescencia, los jóvenes desarrollan habilidades de pensamiento crítico y reflexivo. Comienzan a cuestionar normas y valores establecidos, lo que puede llevar a un mayor sentido de autonomía en su toma de decisiones.</td>
          </tr>
          <tr>
            <td><b>Toma de Decisiones</b></td>
            <td>La capacidad para tomar decisiones se vuelve más compleja. Los adolescentes deben aprender a considerar las consecuencias de sus acciones y a evaluar diferentes opciones.</td>
          </tr>
          <tr>
            <td><b>Influencia de Factores Externos</b></td>
            <td><b>Medios de Comunicación y Tecnología</b></td>
            <td>La exposición a las redes sociales y otros medios puede influir significativamente en la autoimagen y las relaciones interpersonales de los adolescentes. Es importante que aprendan a navegar estos entornos digitales de manera saludable.</td>
          </tr>
        </tbody>
      </table>
      </ul>

        <h3>Problemas críticos en el adolescente</h3>
      <p>La interacción entre la inmadurez biológica del lóbulo prefrontal (encargado de la inhibición de impulsos y valoración del riesgo a largo plazo) y un entorno social desfavorable puede dar origen a crisis de gran repercusión social y médica:</p>

      <h4>Madres Adolescentes (Embarazo Adolescente)</h4>
      <p> La maternidad adolescente se refiere a las mujeres jóvenes que quedan embarazadas y dan a luz antes de los 20 años. Constituye un problema de salud pública de carácter prioritario con implicaciones bidireccionales; este fenómeno puede ser resultado de diversas causas, incluyendo la falta de educación sexual, la presión social, la pobreza y el acceso limitado a métodos anticonceptivos.</p>
      <p><b>Complicaciones Médicas / Salud Física y Mental:</b> Mayor propensión a desarrollar trastornos hipertensivos del embarazo (preeclampsia, eclampsia), anemia materna severa, restricción del crecimiento intrauterino, partos pretérmino y desproporción cefalopélvica por inmadurez anatómica de la pelvis ósea. Además, pueden experimentar ansiedad, depresión y estrés debido a la presión de ser madres a una edad temprana.</p>
      <p><b>Impacto Educativo y Socioeconómico:</b> Se asocia estrechamente con la deserción del sistema escolar formal, la perpetuación de círculos de pobreza intergeneracional, subempleo crónico y dependencia económica extrema, limitando sus oportunidades laborales futuras.</p>
      <p><b>Estigmatización Social:</b> Muchas madres adolescentes enfrentan juicios y estigmas por parte de la sociedad, lo que puede afectar su autoestima y su bienestar emocional.</p>
      <p><b>Recursos Limitados:</b> A menudo, estas jóvenes carecen de apoyo adecuado (financiero, emocional y social), lo que puede dificultar su capacidad para cuidar de sí mismas y de sus hijos.</p>

      <h4>Drogadicción en la Adolescencia</h4>
      <p> La drogadicción en la adolescencia se refiere al uso problemático de sustancias psicoactivas (vapeadores, nicotina, alcohol, marihuana, derivados cannábicos, sustancias de diseño, drogas recreativas y medicamentos recetados). Esta problemática es común en muchos países y puede ser impulsada por factores como la presión de grupo o problemas emocionales o familiares.</p>
      <p><b>Vulnerabilidad Neurológica y Salud Física/Mental:</b> El cerebro adolescente, en pleno proceso de poda sináptica y mielinización, es altamente susceptible al daño neurocognitivo estructural derivado de sustancias químicas, alterando permanentemente los circuitos de recompensa y memoria. El consumo de drogas puede tener efectos devastadores en la salud física (daños a órganos, problemas respiratorios) y mental (trastornos de ansiedad, depresión), y la adicción también puede interferir con el desarrollo cognitivo.</p>
      <p><b>Rendimiento Académico:</b> Deterioro marcado del rendimiento académico, deserción escolar y conflictos familiares severos.</p>
      <p><b>Problemas Legales:</b> La implicación en actividades ilegales relacionadas con el consumo o la distribución de drogas puede resultar en problemas legales y consecuencias penales.</p>
      <p><b>Relaciones Interpersonales:</b> La drogadicción puede dañar las relaciones familiares y sociales, llevando al aislamiento, conflictos con amigos y familiares, o conductas sexuales desprotegidas bajo el influjo de las sustancias.</p>

      <h4>Abandono del Hogar</h4>
      <p> El abandono del hogar se refiere a la situación en que un adolescente deja su hogar familiar, ya sea por decisión propia o porque se siente forzado a hacerlo debido a conflictos familiares, abuso, negligencia, rechazo explícito a la identidad u orientación sexual del joven, o desestructuración del núcleo familiar por adicciones parentales.</p>
      <p><b>Inseguridad y Vulnerabilidad:</b> Exposición inmediata a la habitabilidad en la calle, captación por redes de delincuencia organizada o redes de explotación laboral y sexual, violencia, abuso y ausencia total de protección sanitaria.</p>
      <p><b>Falta de Recursos:</b> Muchos adolescentes no tienen acceso a recursos básicos como comida, refugio o atención médica, lo que puede llevar a desnutrición clínica y problemas físicos y mentales.</p>
      <p><b>Dificultades Emocionales:</b> Puede generar sentimientos profundos de soledad, rechazo y desesperanza, contribuyendo a problemas como la depresión y la ansiedad.</p>
      <p><b>Problemas de Integración Social:</b> Dificultades para integrarse en nuevas comunidades o entornos sociales, lo que puede perpetuar su aislamiento.</p>
          </ul>
        </li>
      </ul>
    `
 },
  'ped-7': {
    title: 'Inmunizaciones',
    html: `
      <h3>INMUNIZACIONES EN PEDIATRÍA</h3>
      <p><b>Niñas y niños de 0 a 9 años y adolescentes de 10 a 19 años.</b> La inmunización es una de las intervenciones de salud pública más exitosas y costo-efectivas. En pediatría es fundamental porque el sistema inmunitario del niño está en maduración y las vacunas lo preparan para defenderse antes de exponerse a enfermedades graves. En Venezuela se aplica a través del Programa Ampliado de Inmunizaciones (PAI). Este informe resume los conceptos básicos y los esquemas de vacunación en la infancia y la adolescencia.</p>

      <h4>Conceptos básicos</h4>
      <p><b>Inmunización:</b> proceso por el que una persona se hace resistente a una enfermedad, por contacto con ella o mediante la administración de anticuerpos o vacunas. <b>Vacuna:</b> preparado con microorganismos atenuados o inactivados, o con partes de ellos, que induce una respuesta inmunitaria protectora. <b>Antígeno:</b> sustancia que el sistema inmunitario reconoce como extraña y que desencadena una respuesta específica. <b>Anticuerpo:</b> proteína producida por las células plasmáticas (linfocitos B activados) para neutralizar un antígeno.</p>

      <h4>Funciones de las vacunas</h4>
      <ul>
        <li>Estimular la producción de anticuerpos y la respuesta de los linfocitos T.</li>
        <li>Crear memoria inmunológica para responder más rápido ante una nueva exposición.</li>
        <li>Prevenir la enfermedad o sus formas graves, sus complicaciones y la muerte.</li>
        <li>Generar inmunidad de grupo, que protege a quienes no pueden vacunarse.</li>
        <li>Controlar, eliminar o erradicar enfermedades (por ejemplo, la viruela fue erradicada).</li>
      </ul>

      <h4>Tipos de inmunidad</h4>
      <p>La <b>inmunidad innata</b> es la defensa con la que se nace (piel, mucosas, fagocitos, complemento); es rápida, inespecífica y sin memoria. La <b>inmunidad adquirida o adaptativa</b> es específica, tarda más y deja memoria; puede ser humoral (linfocitos B y anticuerpos) o celular (linfocitos T).</p>
      <table>
        <thead>
          <tr>
            <th>Inmunidad adquirida</th>
            <th>Natural</th>
            <th>Artificial</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Activa (duradera, deja memoria)</b></td>
            <td>Después de padecer la infección</td>
            <td>Vacunas</td>
          </tr>
          <tr>
            <td><b>Pasiva (temporal, sin memoria)</b></td>
            <td>Anticuerpos por la placenta y la leche materna</td>
            <td>Inmunoglobulinas y antitoxinas</td>
          </tr>
        </tbody>
      </table>

      <h4>Clasificación de las vacunas</h4>
      <table>
        <thead>
          <tr>
            <th>Tipo</th>
            <th>Características</th>
            <th>Ejemplos</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Vivas atenuadas</b></td>
            <td>Germen debilitado; respuesta fuerte y duradera. No se indican en inmunosupresión grave ni embarazo.</td>
            <td>BCG, SRP, polio oral, rotavirus, fiebre amarilla, varicela</td>
          </tr>
          <tr>
            <td><b>Inactivadas</b></td>
            <td>Germen muerto; suelen requerir varias dosis y refuerzos.</td>
            <td>Polio inyectable (VPI), hepatitis A, influenza inyectable, rabia, tos ferina de células enteras</td>
          </tr>
          <tr>
            <td><b>Toxoides</b></td>
            <td>Toxina inactivada; la defensa se dirige contra la toxina.</td>
            <td>Difteria, tétanos</td>
          </tr>
          <tr>
            <td><b>Subunidades, recombinantes y conjugadas</b></td>
            <td>Usan solo una parte del germen (proteína o azúcar).</td>
            <td>Hepatitis B, VPH, Hib, neumococo conjugado, meningococo, tos ferina acelular</td>
          </tr>
          <tr>
            <td><b>ARN mensajero y vectores virales</b></td>
            <td>Dan a las células la instrucción para fabricar un antígeno.</td>
            <td>COVID-19</td>
          </tr>
        </tbody>
      </table>

      <h4>Esquema de 0 a 9 años</h4>
      <table>
        <thead>
          <tr>
            <th>Edad</th>
            <th>Vacuna (dosis)</th>
            <th>Previene</th>
            <th>Vía y sitio</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Recién nacido</b></td>
            <td><b>BCG</b> (única, 0,05 ml)</td>
            <td>Formas graves de tuberculosis</td>
            <td>Intradérmica, brazo derecho</td>
          </tr>
          <tr>
            <td><b>Recién nacido (primeras 24 h)</b></td>
            <td><b>Hepatitis B</b> (dosis neonatal, 0,5 ml)</td>
            <td>Transmisión perinatal de hepatitis B</td>
            <td>Intramuscular (IM), muslo</td>
          </tr>
          <tr>
            <td><b>2 y 4 meses</b></td>
            <td><b>Pentavalente</b> (1.ª y 2.ª; 0,5 ml) y <b>polio inyectable VPI</b> (1.ª y 2.ª; 0,5 ml)</td>
            <td>Difteria, tétanos, tos ferina, hepatitis B, Hib y poliomielitis</td>
            <td>IM, muslo</td>
          </tr>
          <tr>
            <td><b>2 y 4 meses</b></td>
            <td><b>Rotavirus</b> (1.ª y 2.ª; oral: 1,5 ml la de 2 dosis y 2 ml la de 3 dosis) y <b>neumococo conjugado</b> (1.ª y 2.ª; 0,5 ml)</td>
            <td>Diarrea grave; neumonía, meningitis y otitis</td>
            <td>Oral; IM</td>
          </tr>
          <tr>
            <td><b>6 meses</b></td>
            <td><b>Pentavalente</b> (3.ª; 0,5 ml) y <b>polio oral bOPV</b> (3.ª de polio; 2 gotas). <b>Rotavirus</b> 3.ª solo si es la vacuna de 3 dosis (2 ml).</td>
            <td>Las mismas enfermedades</td>
            <td>IM; oral</td>
          </tr>
          <tr>
            <td><b>6 y 7 meses</b></td>
            <td><b>Influenza</b> (2 dosis la primera vez, con 4 semanas de intervalo; luego anual según norma; generalmente 0,5 ml desde los 6 meses; algunas marcas usan 0,25 ml entre los 6 y 35 meses, como aparece en el PDF)</td>
            <td>Influenza</td>
            <td>IM</td>
          </tr>
          <tr>
            <td><b>12 meses</b></td>
            <td><b>SRP</b> (1.ª; 0,5 ml), <b>neumococo</b> (refuerzo; 0,5 ml), <b>fiebre amarilla</b> (única; 0,5 ml)</td>
            <td>Sarampión, rubéola, parotiditis; neumococo; fiebre amarilla</td>
            <td>Subcutánea (SC); IM; SC</td>
          </tr>
          <tr>
            <td><b>18 meses</b></td>
            <td><b>Pentavalente</b> (0,5 ml) y <b>polio</b> (1.er refuerzo; bOPV 2 gotas o VPI 0,5 ml)</td>
            <td>Difteria, tétanos, tos ferina, polio y otras</td>
            <td>IM; oral/IM</td>
          </tr>
          <tr>
            <td><b>4 a 6 años</b></td>
            <td><b>DPT</b> (0,5 ml) y <b>polio</b> (2.º refuerzo; bOPV 2 gotas o VPI 0,5 ml); <b>SRP</b> (2.ª dosis; 0,5 ml)</td>
            <td>Difteria, tétanos, tos ferina, polio, sarampión, rubéola, parotiditis</td>
            <td>IM, deltoides; oral/IM; SC</td>
          </tr>
        </tbody>
      </table>
      <p><b>Nota:</b> la segunda dosis de SRP puede adelantarse (la Sociedad Venezolana de Puericultura y Pediatría, SVPP, la ha recomendado entre los 18 y 24 meses). El rotavirus tiene límite de edad: según el producto, la serie debe completarse antes de las 24 o 32 semanas. En el sector privado se usan combinaciones como la hexavalente (incluye VPI y tos ferina acelular). La disponibilidad puede variar.</p>

      <h4>Esquema en la adolescencia (10 a 19 años)</h4>
      <table>
        <thead>
          <tr>
            <th>Vacuna</th>
            <th>Dosis y edad</th>
            <th>Vía y sitio</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Toxoide tetánico-diftérico (dT)</b></td>
            <td>Refuerzo a los 10–11 años. Si el esquema está incompleto: 0, 1 mes y 6–12 meses. Luego cada 10 años. Dosis: <b>0,5 ml</b>.</td>
            <td>IM, deltoides</td>
          </tr>
          <tr>
            <td><b>VPH</b></td>
            <td>Desde los 9–10 años. Esquema público: dosis única en niñas de 10 años. La SVPP recomienda incluir a ambos sexos y más dosis según la edad. Dosis: <b>0,5 ml</b>.</td>
            <td>IM, deltoides</td>
          </tr>
          <tr>
            <td><b>Hepatitis B</b></td>
            <td>Si no fue vacunado: 3 dosis (0, 1 y 6 meses). <b>0,5 ml con la presentación pediátrica; el límite de edad para pasar a 1 ml cambia según el fabricante.</b></td>
            <td>IM, deltoides</td>
          </tr>
          <tr>
            <td><b>SR o SRP</b></td>
            <td>Sin antecedente: 2 dosis con 4 semanas de intervalo. Incompleto: 1 dosis. Dosis: <b>0,5 ml</b>.</td>
            <td>SC, brazo</td>
          </tr>
          <tr>
            <td><b>Influenza</b></td>
            <td>Anual, sobre todo con factores de riesgo. Generalmente <b>0,5 ml</b> (algunas marcas usan 0,25 ml entre 6 y 35 meses).</td>
            <td>IM, deltoides</td>
          </tr>
          <tr>
            <td><b>Fiebre amarilla</b></td>
            <td>Dosis única si no la recibió antes, según zona de riesgo o viaje. Dosis: <b>0,5 ml</b>.</td>
            <td>SC, brazo</td>
          </tr>
          <tr>
            <td><b>Embarazadas</b></td>
            <td><b>dTpa</b> (<b>0,5 ml</b>) desde la semana 20; <b>influenza</b> (generalmente <b>0,5 ml</b>) en cualquier trimestre. No aplicar SR/SRP.</td>
            <td>IM, deltoides</td>
          </tr>
        </tbody>
      </table>

      <h4>Contraindicaciones y precauciones</h4>
      <p><b>Contraindicaciones verdaderas:</b> anafilaxia a una dosis previa o a algún componente de la vacuna; vacunas vivas en inmunodeficiencia grave o embarazo; rotavirus ante antecedente de invaginación intestinal o inmunodeficiencia combinada grave; componente de tos ferina ante encefalopatía en los 7 días posteriores a una dosis previa. <b>Precaución:</b> ante una enfermedad aguda moderada o grave, con o sin fiebre, se pospone la vacuna hasta la mejoría. <b>Falsas contraindicaciones (sí se puede vacunar):</b> resfriado, diarrea leve o febrícula; tratamiento con antibióticos; lactancia materna y desnutrición; prematuridad (se vacuna según la edad cronológica; la BCG espera a que pese 2 kg); alergia leve al huevo para SRP e influenza.</p>

      <h4>Reacciones posteriores a la vacunación</h4>
      <p>La mayoría son leves y pasan en 1 a 3 días: dolor, enrojecimiento o induración en el sitio, fiebre e irritabilidad. La BCG deja una pequeña úlcera y luego una cicatriz. Son signos de alarma la dificultad para respirar, hinchazón de cara o labios, convulsiones, llanto inconsolable por más de 3 horas o fiebre muy alta. Todo evento supuestamente atribuible a la vacunación o inmunización (ESAVI) debe atenderse y notificarse.</p>

      <h4>Aspectos prácticos</h4>
      <p><b>Cadena de frío:</b> la mayoría de las vacunas se conservan entre 2 °C y 8 °C en el nivel local; algunas, como las que contienen toxoides o hepatitis B, nunca deben congelarse. Se pueden aplicar varias vacunas el mismo día en sitios distintos. Un esquema atrasado no se reinicia: se completa con las dosis que faltan. En cada consulta se debe revisar la tarjeta de vacunación y orientar a la familia.</p>
    `
  },
     'ped-8': {
    title: 'Intoxicaciones en el niño',
    html: `
      <h3>INTOXICACIONES EN EL NIÑO</h3>

      <h4>Conceptos básicos</h4>
      <ul>
        <li><b>Tóxico:</b> sustancia natural o sintética capaz de provocar daño celular, disfunción orgánica o la muerte al interactuar con un organismo.</li>
        <li><b>Toxina:</b> veneno de origen biológico sintetizado por seres vivos (bacterias, hongos, plantas o animales).</li>
        <li><b>Intoxicación:</b> cuadro clínico de efectos adversos o sistémicos desencadenado por la exposición a un tóxico a través de cualquier vía.</li>
      </ul>

      <h4>Clasificación de los tóxicos</h4>
      <ul>
        <li><b>Por su naturaleza:</b> químicos, biológicos y físicos.</li>
        <li><b>Por su órgano diana:</b> hepatotóxicos, nefrotóxicos, neurotóxicos, entre otros.</li>
        <li><b>Por su efecto:</b> venenosos, irritantes o corrosivos, cancerígenos y mutagénicos.</li>
      </ul>

      <h4>Frecuencia en urgencias</h4>
      <p>Aproximadamente 1 de cada 250 a 300 consultas en urgencias pediátricas se debe a la exposición a una sustancia potencialmente tóxica.</p>

      <h4>Vías de penetración</h4>
      <ul>
        <li><b>Digestiva:</b> ingestión directa o por alimentos y agua contaminados. Es la más frecuente.</li>
        <li><b>Respiratoria:</b> absorción por las vías aéreas y los alvéolos hacia la sangre.</li>
        <li><b>Cutánea y mucosa:</b> absorción o lesión local de epidermis, dermis e hipodermis.</li>
        <li><b>Parenteral:</b> inyecciones, mordeduras y picaduras.</li>
      </ul>

          <h4>Toxicocinética</h4>
      <ul>
        <li><b>Absorción:</b> paso del tóxico desde el sitio de exposición hacia la circulación sistémica. Los mecanismos principales son <b>difusión pasiva</b> (la más frecuente, a favor de gradiente y dependiente de liposolubilidad/ionización), <b>transporte activo</b> (mediado por transportadores, saturable y con gasto de ATP), <b>filtración</b> (a través de poros/canales para moléculas pequeñas hidrosolubles) y <b>endocitosis/pinocitosis</b> (vesículas para partículas o macromoléculas). Condicionada por vía de entrada, superficie de intercambio y efecto de primer paso hepático/intestinal.</li>
        <li><b>Distribución:</b> transporte del tóxico por la sangre hacia órganos y tejidos, influido por el flujo sanguíneo, la unión a proteínas plasmáticas (p. ej., albúmina; solo la fracción libre es difusible/activa) y la afinidad tisular. Puede ocurrir acumulación o secuestro en reservorios (p. ej., tejido adiposo para lipofílicos, hueso para metales pesados o proteínas tisulares), lo que prolonga su semivida y puede generar toxicidad tardía ante movilización.</li>
        <li><b>Biotransformación / Metabolismo (principalmente hepático):</b> modificación química para facilitar la excreción; puede producir detoxificación o bioactivación (metabolitos más reactivos o tóxicos).
          <ul>
            <li><b>Fase I (funcionalización):</b> expone o introduce grupos funcionales mediante oxidación, reducción o hidrólisis; destaca el sistema citocromo P450 (CYP450).</li>
            <li><b>Fase II (conjugación):</b> acopla moléculas endógenas (p. ej., glucurónido, sulfato, glutatión, acetato) para aumentar la hidrosolubilidad.</li>
            <li><b>Fase III (transporte/modificación terminal):</b> exportación activa de metabolitos (y fármacos/tóxicos intactos) mediante transportadores de membrana (p. ej., P-gp, MRP/BCRP) hacia bilis, orina o sangre para su aclaramiento.</li>
          </ul>
        </li>
        <li><b>Eliminación / Excreción:</b> salida definitiva del tóxico y sus metabolitos.
          <ul>
            <li><b>Principal:</b> renal (filtración glomerular, secreción tubular activa y reabsorción tubular).</li>
            <li><b>Secundarias:</b> biliar (con posible circulación enterohepática que retrasa la salida), fecal (fracción no absorbida más secreción biliar/intestinal) y pulmonar (gases y compuestos volátiles).</li>
            <li><b>Menores / accesorias:</b> sudor, saliva, lágrimas y leche materna (relevante por exposición neonatal).</li>
          </ul>
        </li>
      </ul>

      <h4>Tipos de intoxicación según la causa</h4>
      <table>
        <thead>
          <tr>
            <th>Tipo</th>
            <th>Descripción</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Accidentales</b></td>
            <td>No intencionales; predominan en menores de 6 años por exploración y curiosidad.</td>
          </tr>
          <tr>
            <td><b>Iatrogénicas</b></td>
            <td>Errores de dosis o de administración: confundir mg con ml, repetir dosis, usar fármacos de adultos. Mayor riesgo en neonatos y lactantes.</td>
          </tr>
          <tr>
            <td><b>Ambientales</b></td>
            <td>Monóxido de carbono, plomo, mercurio, plaguicidas y humo de tabaco. El plomo puede dañar el sistema nervioso de forma silenciosa.</td>
          </tr>
          <tr>
            <td><b>Rurales y endémicas</b></td>
            <td>Organofosforados, herbicidas, rodenticidas, animales y plantas venenosas, metales en el agua.</td>
          </tr>
          <tr>
            <td><b>Sociales</b></td>
            <td>Alcohol, cannabis, inhalantes y otras drogas en adolescentes.</td>
          </tr>
          <tr>
            <td><b>Intencionales</b></td>
            <td>Intentos de suicidio (sobre todo adolescentes) o administración por terceros con intención de dañar.</td>
          </tr>
          <tr>
            <td><b>Profesionales</b></td>
            <td>Por exposición laboral, por ejemplo en trabajo infantil o adolescente.</td>
          </tr>
        </tbody>
      </table>

      <h4>Intoxicaciones más frecuentes según la edad</h4>
      <table>
        <thead>
          <tr>
            <th>Edad</th>
            <th>Tóxicos principales</th>
            <th>Características</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Menores de 5 años</b></td>
            <td>Psicofármacos (benzodiacepinas), paracetamol, anticatarrales, detergentes, cáusticos, cosméticos, plaguicidas</td>
            <td>Accidental, en el hogar; ligero predominio en varones</td>
          </tr>
          <tr>
            <td><b>6 a 12 años</b></td>
            <td>Fármacos y productos del hogar; errores de dosificación</td>
            <td>Menos frecuente; juego o imitación</td>
          </tr>
          <tr>
            <td><b>13 a 18 años</b></td>
            <td>Benzodiacepinas y analgésicos; alcohol y cannabis</td>
            <td>Intencional (más en mujeres) o recreativa</td>
          </tr>
          <tr>
            <td><b>Cualquier edad</b></td>
            <td>Monóxido de carbono</td>
            <td>Braseros, calentadores defectuosos, vehículos en garajes cerrados</td>
          </tr>
        </tbody>
      </table>

      <h4>Manifestaciones clínicas</h4>
      <table>
        <thead>
          <tr>
            <th>Sistema</th>
            <th>Agudas</th>
            <th>Crónicas</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Piel y mucosas</b></td>
            <td>Eritema, urticaria, quemaduras, ampollas, sudoración</td>
            <td>Cambios de pigmentación, queratosis, lesiones premalignas</td>
          </tr>
          <tr>
            <td><b>Digestivo</b></td>
            <td>Náuseas, vómitos, dolor, diarrea, hematemesis, colitis hemorrágica</td>
            <td>Hepatomegalia, ictericia, fibrosis, malabsorción, anemia</td>
          </tr>
          <tr>
            <td><b>Respiratorio</b></td>
            <td>Tos, disnea, broncoespasmo, broncorrea, edema pulmonar, apnea</td>
            <td>Bronquitis crónica, fibrosis pulmonar</td>
          </tr>
          <tr>
            <td><b>Cardiovascular</b></td>
            <td>Bradicardia o taquicardia, arritmias, hiper o hipotensión, colapso</td>
            <td>Hipertensión, cardiomiopatía, enfermedad vascular periférica</td>
          </tr>
          <tr>
            <td><b>Nervioso</b></td>
            <td>Somnolencia, confusión, delirium, convulsiones, parálisis, coma</td>
            <td>Neuropatía, déficit cognitivo, encefalopatía, trastornos psiquiátricos</td>
          </tr>
        </tbody>
      </table>

      <h4>Principales toxíndromes</h4>
      <table>
        <thead>
          <tr>
            <th>Toxíndrome</th>
            <th>Signos</th>
            <th>Causas y tratamiento</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Colinérgico</b></td>
            <td>Miosis, sudoración, salivación, broncorrea, bradicardia, vómitos, diarrea</td>
            <td>Organofosforados y carbamatos. Atropina</td>
          </tr>
          <tr>
            <td><b>Anticolinérgico</b></td>
            <td>Midriasis, piel seca y roja, fiebre, taquicardia, retención urinaria, delirium</td>
            <td>Antihistamínicos, atropínicos. Soporte, benzodiacepinas</td>
          </tr>
          <tr>
            <td><b>Simpaticomimético</b></td>
            <td>Midriasis, sudoración, taquicardia, hipertensión, agitación, fiebre</td>
            <td>Cocaína, anfetaminas, descongestionantes. Benzodiacepinas, enfriamiento</td>
          </tr>
          <tr>
            <td><b>Opioide</b></td>
            <td>Miosis, depresión respiratoria, coma</td>
            <td>Opioides. Naloxona</td>
          </tr>
          <tr>
            <td><b>Sedante-hipnótico</b></td>
            <td>Somnolencia, hipotonía, hiporreflexia, depresión respiratoria</td>
            <td>Benzodiacepinas, barbitúricos, alcohol. Soporte</td>
          </tr>
          <tr>
            <td><b>Extrapiramidal</b></td>
            <td>Rigidez, temblor, distonías</td>
            <td>Metoclopramida, antipsicóticos. Biperideno</td>
          </tr>
        </tbody>
      </table>

      <h4>Diagnóstico</h4>
      <p><b>Anamnesis:</b> qué sustancia y en qué presentación; cantidad máxima posible; vía de exposición y tiempo transcurrido; circunstancia (accidental o intencional) y dónde estaba guardado el producto; medidas ya realizadas (vómito inducido, líquidos) y síntomas; antecedentes (enfermedades, alergias, medicamentos en casa, episodios previos). Pedir que traigan el envase o una muestra. <b>Examen físico:</b> signos vitales, saturación de oxígeno, temperatura y glucemia capilar; valorar conciencia (Glasgow), pupilas, piel, mucosas, olor del aliento y exploración por sistemas. <b>Paraclínicos:</b> laboratorio (hematología, glucosa, electrolitos, urea, creatinina, función hepática, gases, lactato y anión gap); toxicológicos (niveles de paracetamol, salicilatos, etanol o hierro; drogas de abuso según sospecha, interpretando con cautela); electrocardiograma (fármacos cardiotóxicos, arritmias o dolor torácico); imágenes (radiografía o ecografía según aspiración, cuerpos radiopacos o complicaciones).</p>

      <h4>Manejo inicial</h4>
      <p>Primero se valora el <b>Triángulo de Evaluación Pediátrica</b> (apariencia, trabajo respiratorio y circulación cutánea) y luego el <b>ABCDE</b>. Se trata al paciente antes que al tóxico.</p>
      <table>
        <thead>
          <tr>
            <th>Paso</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>A. Vía aérea</b></td>
            <td>Permeabilizar; intubar si hay depresión neurológica o lesión de vía aérea.</td>
          </tr>
          <tr>
            <td><b>B. Respiración</b></td>
            <td>Oxígeno o ventilación asistida.</td>
          </tr>
          <tr>
            <td><b>C. Circulación</b></td>
            <td>Acceso venoso; solución fisiológica 20 ml/kg si hay shock; monitorizar arritmias.</td>
          </tr>
          <tr>
            <td><b>D. Neurológico</b></td>
            <td>Tratar hipoglucemia y convulsiones (benzodiacepinas); naloxona si se sospecha opioide.</td>
          </tr>
          <tr>
            <td><b>E. Exposición</b></td>
            <td>Retirar ropa, lavar con abundante agua, corregir temperatura.</td>
          </tr>
        </tbody>
      </table>
         <p><b>Descontaminación:</b></p>
      <ul>
        <li><b>Piel:</b> retirar la ropa y lavar con agua y jabón (personal con protección).</li>
        <li><b>Ojos:</b> irrigar con agua o solución fisiológica al menos 15 a 20 minutos.</li>
        <li><b>Inhalación:</b> retirar al niño del ambiente y administrar oxígeno.</li>
        <li><b>Carbón activado:</b> 1 g/kg (máximo 50 g), idealmente en la primera hora y con vía aérea protegida o conciencia conservada.</li>
        <li><b>No sirve o está contraindicado (PHAILS):</b> plaguicidas, hidrocarburos, ácidos y álcalis, hierro y metales, litio, solventes (en intoxicación grave por plaguicidas puede valorarlo el toxicólogo).</li>
        <li><b>Lavado gástrico:</b> ya no se usa de rutina.</li>
        <li><b>No se debe:</b> inducir el vómito, dar leche o «neutralizantes», ni usar jarabe de ipecacuana.</li>
        <li><b>Monitorización y apoyo:</b> mantener monitorización continua y consultar con toxicología.</li>
      </ul>

      <h4>Antídotos</h4>
      <table>
        <thead>
          <tr>
            <th>Tóxico</th>
            <th>Antídoto</th>
            <th>Dosis y observaciones</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Paracetamol</b></td>
            <td><b>N-acetilcisteína</b></td>
            <td>Con ingesta mayor de 150 mg/kg o nivel sobre la línea de tratamiento del nomograma de Rumack-Matthew (desde las 4 h). Oral: 140 mg/kg y luego 70 mg/kg cada 4 h por 17 dosis. IV: 150 mg/kg en 1 h, 50 mg/kg en 4 h y 100 mg/kg en 16 h (ajustar volumen al peso).</td>
          </tr>
          <tr>
            <td><b>Organofosforados</b></td>
            <td><b>Atropina</b></td>
            <td>0,02 a 0,05 mg/kg IV; repetir cada 5 a 10 min, duplicando si es necesario, hasta secar las secreciones bronquiales. Luego mantenimiento. No guiarse solo por las pupilas.</td>
          </tr>
          <tr>
            <td><b>Organofosforados</b></td>
            <td><b>Pralidoxima</b></td>
            <td>25 a 50 mg/kg IV lento (máximo 2 g), junto con atropina.</td>
          </tr>
          <tr>
            <td><b>Opioides</b></td>
            <td><b>Naloxona</b></td>
            <td>Parcial: 0,01 mg/kg (máx. 0,4 mg). Completa: 0,1 mg/kg (máx. 2 mg). Repetir cada 2 a 3 min; vigilar reaparición de síntomas.</td>
          </tr>
          <tr>
            <td><b>Benzodiacepinas</b></td>
            <td><b>Flumazenil</b></td>
            <td>0,01 mg/kg (máx. 0,2 mg); repetir cada minuto hasta 0,05 mg/kg o 1 mg. No es de rutina. Contraindicado con antidepresivos tricíclicos, epilepsia o uso crónico de benzodiacepinas.</td>
          </tr>
          <tr>
            <td><b>Metanol y etilenglicol</b></td>
            <td><b>Fomepizol (o etanol)</b></td>
            <td>15 mg/kg de carga, luego 10 mg/kg cada 12 h.</td>
          </tr>
          <tr>
            <td><b>Tricíclicos y bloqueadores de sodio</b></td>
            <td><b>Bicarbonato de sodio</b></td>
            <td>1 a 2 mEq/kg IV si el QRS está ensanchado o hay arritmia. También se usa en salicilatos.</td>
          </tr>
          <tr>
            <td><b>Hierro</b></td>
            <td><b>Deferoxamina</b></td>
            <td>15 mg/kg/h IV en casos graves.</td>
          </tr>
          <tr>
            <td><b>Plomo, arsénico, mercurio</b></td>
            <td><b>Quelantes (dimercaprol, EDTA, succímero)</b></td>
            <td>Según el metal y sus niveles.</td>
          </tr>
          <tr>
            <td><b>Monóxido de carbono</b></td>
            <td><b>Oxígeno al 100 %</b></td>
            <td>Mascarilla con reservorio; valorar cámara hiperbárica. La pulsioximetría común puede dar falsos normales.</td>
          </tr>
          <tr>
            <td><b>Rodenticidas anticoagulantes</b></td>
            <td><b>Vitamina K1</b></td>
            <td>Según el INR.</td>
          </tr>
          <tr>
            <td><b>Mordedura de serpiente</b></td>
            <td><b>Suero antiofídico</b></td>
            <td>Según la gravedad del envenenamiento, no según el peso. Inmovilizar; sin torniquete ni incisiones.</td>
          </tr>
        </tbody>
      </table>

           <h4>Situaciones especiales</h4>
      <ul>
        <li><b>Cáusticos:</b> no inducir vómito, no dar carbón ni pasar sonda a ciegas; dejar en ayuno y valorar endoscopia en las primeras 12 a 24 horas.</li>
        <li><b>Hidrocarburos:</b> el principal riesgo es la neumonitis por aspiración; no inducir vómito, observar y hacer radiografía de tórax.</li>
        <li><b>Intoxicación alimentaria:</b> lo principal es hidratar; sales de rehidratación oral (no son un antídoto): 10 ml/kg por cada evacuación y 2 a 5 ml/kg por cada vómito, sin superar 150 ml/kg/día; ondansetrón según protocolo ante vómitos persistentes, con precaución si hay riesgo de QT prolongado; vigilar signos de deshidratación y alarma.</li>
        <li><b>Intoxicación intencional:</b> además del manejo médico, no dejar solo al adolescente y solicitar valoración por salud mental antes del alta.</li>
      </ul>

      <h4>Prevención</h4>
      <p>Guardar medicamentos y productos químicos bajo llave, fuera del alcance y de la vista; mantenerlos en su envase original (nunca en botellas de refresco) y preferir envases con cierre de seguridad; dosificar con jeringa o medidor según el peso y no llamar «caramelo» a las medicinas; revisar braseros y calentadores y ventilar los ambientes; educar a padres, cuidadores y adolescentes y tener a mano los teléfonos de emergencia.</p>
    `
  },
  'ped-9': {
    title: 'Accidentes en pediatría',
    html: `
      <h3>ACCIDENTES EN PEDIATRÍA</h3>

      <h4>Generalidades</h4>
      <p>Un accidente es un suceso eventual que altera el orden regular de las cosas y puede causar lesiones. En niños y adolescentes la mayoría son prevenibles, por lo que en medicina se prefieren los términos <b>lesiones no intencionales</b> o <b>lesiones prevenibles</b>.</p>
      <ul>
        <li><b>Según el agente:</b> mecánicos (caídas, golpes, tránsito), térmicos (líquidos calientes, fuego, frío), químicos (contacto, ingestión o inhalación de tóxicos) y eléctricos (cables, enchufes, arco voltaico).</li>
        <li><b>Según el sitio:</b>
          <ul>
            <li><b>Hogar:</b> predomina en menores de 5 años (caídas, quemaduras, intoxicaciones, atragantamiento y ahogamiento).</li>
            <li><b>Escuela:</b> caídas, choques, heridas con útiles y lesiones deportivas.</li>
            <li><b>Vía pública:</b> suelen asociarse a mayor gravedad (atropellos, choques y caídas de bicicleta o patines).</li>
            <li><b>Recreación:</b> ahogamiento, caídas de columpios o toboganes y deportes sin protección.</li>
          </ul>
        </li>
        <li><b>Según la edad:</b> lactante (caídas, asfixia y quemaduras); preescolar (intoxicaciones, quemaduras e inmersión); escolar (caídas y tránsito); adolescente (tránsito y conductas de riesgo).</li>
      </ul>

      <h4>Evaluación inicial</h4>
      <p>El <b>Triángulo de Evaluación Pediátrica (TEP)</b> permite reconocer en segundos al niño con compromiso fisiológico grave:</p>
      <ul>
        <li><b>Apariencia:</b> tono, interacción, consuelo, mirada y llanto o lenguaje. Refleja oxigenación y perfusión cerebral; su alteración indica disfunción del SNC y suele anteceder a cambios evidentes en la escala de Glasgow.</li>
        <li><b>Trabajo respiratorio:</b> ruidos anormales, tiraje, aleteo nasal y posición.</li>
        <li><b>Circulación cutánea:</b> palidez, piel marmórea y cianosis. Evalúa función cardíaca y perfusión periférica.</li>
      </ul>
      <p>En el trauma se aplica la secuencia <b>XABCDE</b>:</p>
      <ul>
        <li><b>X:</b> control de hemorragia exanguinante.</li>
        <li><b>A:</b> vía aérea permeable con protección cervical.</li>
        <li><b>B:</b> ventilación y oxigenación.</li>
        <li><b>C:</b> circulación y acceso vascular (venoso o intraóseo).</li>
        <li><b>D:</b> estado neurológico (Glasgow/escala pediátrica y pupilas; indagar tóxicos/fármacos).</li>
        <li><b>E:</b> exposición completa con prevención activa de la hipotermia.</li>
      </ul>

      <h4>Quemaduras</h4>
      <p>Son lesiones por transferencia de energía a los tejidos: físicas (calor, frío, electricidad, radiación), químicas (ácidos y álcalis) o biológicas (picaduras/envenenamientos). En el niño pequeño predominan las escaldaduras por líquidos calientes.</p>
      <p><b>Fisiopatología local:</b> zona central de coagulación (necrosis irreversible), zona intermedia de estasis (potencialmente recuperable según perfusión e infección) y zona periférica de hiperemia.</p>
      <p><b>Respuesta sistémica:</b> en quemaduras extensas aumenta la permeabilidad capilar con edema, hipovolemia, riesgo de shock, hipermetabolismo, lesión orgánica y sepsis.</p>
      <table>
        <thead>
          <tr>
            <th>Clasificación (Benaim / Profundidad)</th>
            <th>Equivalencia / Capas</th>
            <th>Clínica habitual</th>
            <th>Evolución / Conducta general</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Tipo A (1.er grado)</b></td>
            <td>Epidérmica</td>
            <td>Eritema y dolor, sin ampollas</td>
            <td>Cura ~7 días; no entra en %SCQ para reanimación</td>
          </tr>
          <tr>
            <td><b>Tipo AB-A (2.º superficial)</b></td>
            <td>Dérmica superficial (papilar)</td>
            <td>Ampollas, fondo rojo/húmedo, muy dolorosa</td>
            <td>Cura ~14–21 días; puede profundizarse si se infecta</td>
          </tr>
          <tr>
            <td><b>Tipo AB-B (2.º profundo)</b></td>
            <td>Dérmica profunda (reticular)</td>
            <td>Fondo pálido o moteado, menor sensibilidad</td>
            <td>Riesgo de secuelas; puede requerir escarectomía/injerto</td>
          </tr>
          <tr>
            <td><b>Tipo B (3.er grado)</b></td>
            <td>Espesor total o mayor</td>
            <td>Blanquecina, apergaminada o carbonizada, indolora</td>
            <td>Escarectomía, injerto o colgajos según profundidad</td>
          </tr>
        </tbody>
      </table>
      <p><b>Extensión (%SCQ):</b> la gráfica de Lund-Browder es la más precisa por ajustar según edad. La regla de los 9 adaptada al lactante sirve como aproximación rápida (cabeza 18 %, cada brazo 9 %, tronco anterior/posterior 18 % c/u, cada pierna 14 %; regla mnemotécnica orientativa: compensar el menor porcentaje en miembros inferiores respecto al adulto). La palma del paciente (incluyendo dedos) equivale aproximadamente al 1 % SCQ para lesiones pequeñas o irregulares.</p>

      <div class="burn-diagram-wrap" style="margin:14px 0;padding:12px;border:1px solid rgba(148,163,184,0.35);border-radius:12px;background:rgba(15,23,42,0.04);">
        <svg viewBox="0 0 460 250" width="100%" role="img" aria-label="Diagrama pediátrico de superficie corporal quemada en lactante" style="max-width:520px;display:block;margin:0 auto;font-family:system-ui,sans-serif;">
          <!-- Vista anterior (lactante) -->
          <text x="115" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Anterior (Lactante)</text>
          <circle cx="115" cy="56" r="24" fill="#fde68a" stroke="#0f172a" stroke-width="2"/>
          <text x="115" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">18%</text>
          <rect x="85" y="84" width="60" height="72" rx="10" fill="#fed7aa" stroke="#0f172a" stroke-width="2"/>
          <text x="115" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">18%</text>
          <rect x="61" y="88" width="20" height="62" rx="8" fill="#bfdbfe" stroke="#0f172a" stroke-width="2"/>
          <text x="71" y="123" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">9%</text>
          <rect x="149" y="88" width="20" height="62" rx="8" fill="#bfdbfe" stroke="#0f172a" stroke-width="2"/>
          <text x="159" y="123" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">9%</text>
          <rect x="87" y="160" width="24" height="72" rx="8" fill="#bbf7d0" stroke="#0f172a" stroke-width="2"/>
          <text x="99" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">14%</text>
          <rect x="119" y="160" width="24" height="72" rx="8" fill="#bbf7d0" stroke="#0f172a" stroke-width="2"/>
          <text x="131" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">14%</text>

          <!-- Vista posterior (lactante) -->
          <text x="345" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Posterior (Lactante)</text>
          <circle cx="345" cy="56" r="24" fill="#fde68a" stroke="#0f172a" stroke-width="2"/>
          <text x="345" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">18%</text>
          <rect x="315" y="84" width="60" height="72" rx="10" fill="#fed7aa" stroke="#0f172a" stroke-width="2"/>
          <text x="345" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">18%</text>
          <rect x="291" y="88" width="20" height="62" rx="8" fill="#bfdbfe" stroke="#0f172a" stroke-width="2"/>
          <text x="301" y="123" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">9%</text>
          <rect x="379" y="88" width="20" height="62" rx="8" fill="#bfdbfe" stroke="#0f172a" stroke-width="2"/>
          <text x="389" y="123" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">9%</text>
          <rect x="317" y="160" width="24" height="72" rx="8" fill="#bbf7d0" stroke="#0f172a" stroke-width="2"/>
          <text x="329" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">14%</text>
          <rect x="349" y="160" width="24" height="72" rx="8" fill="#bbf7d0" stroke="#0f172a" stroke-width="2"/>
          <text x="361" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">14%</text>
        </svg>
      </div>

      <ul>
        <li><b>Primeros auxilios:</b> retirar de la fuente, enfriar con agua corriente fresca/templada (evitando hielo directo, pastas, aceites o romper ampollas), retirar prendas/objetos no adheridos y cubrir con apósito limpio evitando hipotermia.</li>
        <li><b>Reanimación hídrica:</b> se calcula sobre %SCQ de 2.º y 3.er grado (excluyendo eritema simple). La fórmula clásica de Parkland es <b>4 mL × kg × %SCQ</b> de cristaloides balanceados (p. ej., Ringer lactato), con rangos contemporáneos de consenso que pueden ser menores según protocolo y titulación; la mitad se infunde en las primeras 8 h desde el evento y el resto en las siguientes 16 h. En pediatría, el aporte de mantenimiento (p. ej., Holliday-Segar) y el uso de glucosa en lactantes deben individualizarse y titularse según diuresis objetivo (~1 mL/kg/h en &lt;30 kg; ~0,5 mL/kg/h en mayores) y estado hemodinámico para evitar sobrecarga.</li>
        <li><b>Medidas complementarias:</b> analgesia escalonada, profilaxis antitetánica según antecedente, curas estériles y soporte nutricional temprano. No se indican antibióticos sistémicos profilácticos de rutina.</li>
        <li><b>Criterios de referencia/ingreso o unidad especializada:</b> extensión moderada/severa (p. ej., ≥10 % SCQ en pediatría según guía), espesor total, zonas especiales (cara, manos, pies, genitales, periné, grandes articulaciones), quemaduras circunferenciales, eléctricas de alto voltaje, químicas, inhalación, comorbilidad o sospecha de maltrato.</li>
      </ul>

      <h4>Electrocución</h4>
      <p>Lesión por paso de corriente eléctrica; se clasifica en bajo voltaje (&lt;1.000 V, frecuente en el hogar) o alto voltaje (≥1.000 V).</p>
      <ul>
        <li><b>Mecanismos:</b> lesión celular directa, efectos indirectos (tetania muscular, arritmias, paro), calor por resistencia tisular, quemaduras por arco/llama o puntos de entrada/salida y trauma asociado a caída o proyección.</li>
        <li><b>Manifestaciones:</b> alteraciones del ritmo y conducción, rabdomiólisis con lesión renal aguda, síndrome compartimental, fracturas/luxaciones, lesiones oculares tardías y quemaduras comisurales por mordedura de cable (con riesgo de sangrado tardío de la arteria labial al desprenderse la escara, típicamente entre 1 y 3 semanas). La piel superficial puede subestimar el daño profundo.</li>
        <li><b>Manejo:</b> cortar la fuente eléctrica antes del contacto directo; aplicar ABC/RCP y monitorización ECG. Solicitar laboratorios dirigidos (electrolitos, función renal, CK, troponina, gases, tira/sedimento urinario para mioglobina) e imágenes según trauma. Hidratación guiada por diuresis (mayor objetivo si hay mioglobinuria). La protección gástrica no es obligatoria en exposiciones leves aisladas; se reserva para pacientes críticos, quemaduras extensas o con factores de riesgo según protocolo.</li>
      </ul>

      <h4>Traumatismos</h4>
      <p>Alteraciones estructurales o funcionales por fuerzas externas. En el politraumatismo grave destaca la <b>tríada letal</b> (hipotermia, acidosis metabólica y coagulopatía), que se retroalimenta con el sangrado.</p>
      <p><b>Manejo:</b> secuencia XABCDE, compresión directa/torniquete si aplica, inmovilización espinal selectiva y control térmico. En shock hemorrágico, priorizar control de sangrado y hemoderivados/protocolo transfusional temprano; limitar el volumen excesivo de cristaloides (p. ej., bolos cautelosos de 10 mL/kg si se emplean, reevaluando respuesta) para no agravar la coagulopatía dilucional. Considerar ácido tranexámico en hemorragia significativa dentro de las primeras 3 horas según protocolo pediátrico. Recordar que la hipotensión es un signo tardío de descompensación en niños.</p>

      <h4>Traumatismo craneoencefálico (TCE)</h4>
      <p>Alteración de la función cerebral o evidencia de lesión estructural por fuerza mecánica. Es causa relevante de morbimortalidad en mayores de 1 año (con epidemiología variable según región/nivel de desarrollo); caídas predominan en menores y tránsito/deportes en mayores. En lactantes con lesiones incompatibles con el relato, descartar maltrato.</p>
      <ul>
        <li><b>Susceptibilidad pediátrica:</b> relación cabeza/cuerpo mayor, musculatura cervical proporcionalmente débil, hueso más maleable y mayor contenido hídrico cerebral.</li>
        <li><b>Clínica:</b> desde asintomático o cefalea/vómitos hasta alteración de conciencia, convulsiones o focalidad; en lactantes pueden predominar irritabilidad, rechazo de tomas o abombamiento fontanelar.</li>
        <li><b>Clasificación (Glasgow / pediátrica):</b> leve (13–15), moderado (9–12) y grave (≤8).</li>
        <li><b>Diagnóstico por imagen:</b> la TC craneal sin contraste es el estudio de elección en urgencias; la radiografía simple de cráneo no se recomienda de rutina. Las reglas tipo PECARN están diseñadas principalmente para TCE leve (GCS 14–15) para discriminar cuándo observar vs. realizar TC según edad (&lt;2 años vs. ≥2 años) y factores de riesgo (p. ej., alteración mental, signos de fractura palpable/base de cráneo, hematoma no frontal en lactante, vómitos repetidos, mecanismo de alta energía).</li>
        <li><b>Manejo:</b> observación vigilada (p. ej., 4–6 h o más según criterio clínico/regla), analgesia que no comprometa la evaluación (paracetamol; evitar AINE en fase aguda si hay riesgo hemorrágico/sangrado activo), sin anticonvulsivos profilácticos de rutina salvo indicación específica. En TCE grave: asegurar vía aérea, normoventilación/evitar hipoxia e hipotensión, cabecera elevada (~30°), normotermia, terapia hiperosmolar (solución salina hipertónica o manitol según protocolo) ante signos de hipertensión intracraneal y valoración neuroquirúrgica.</li>
        <li><b>Signos de alarma al alta:</b> vómitos persistentes/en aumento, somnolencia difícil de revertir o irritabilidad marcada, cefalea progresiva, convulsiones, déficit focal, otorrea/rinorrea o cambios conductuales.</li>
      </ul>

      <h4>Aspiración de cuerpo extraño (OVACE)</h4>
      <p>Más frecuente entre 1 y 3 años (alimentos duros/redondos, monedas, piezas pequeñas). Sospechar ante inicio súbito de tos, atragantamiento, estridor o sibilancias focales.</p>
      <ul>
        <li><b>Obstrucción parcial (tos efectiva):</b> estimular la tos y observar; no realizar golpes ni barridos a ciegas.</li>
        <li><b>Obstrucción completa:</b>
          <ul>
            <li><b>&lt;1 año:</b> 5 palmadas interescapulares alternadas con 5 compresiones torácicas (no compresiones abdominales).</li>
            <li><b>≥1 año:</b> maniobras de desobstrucción según guías vigentes (compresiones abdominales/torácicas alternadas con palmadas interescapulares según protocolo).</li>
          </ul>
        </li>
        <li><b>Pérdida de conciencia:</b> activar emergencias e iniciar RCP (revisando la cavidad oral solo si el objeto es visible para extraerlo, sin barrido a ciegas).</li>
        <li><b>Estudios:</b> una radiografía de tórax normal no descarta el diagnóstico; ante sospecha persistente, indicar broncoscopia. Las pilas de botón en esófago constituyen una emergencia absoluta por necrosis licuefactiva rápida.</li>
      </ul>

      <h4>Lesiones por inmersión</h4>
      <p>Deterioro respiratorio primario por sumersión o inmersión; causa importante de mortalidad infantil prevenible.</p>
      <ul>
        <li><b>Prehospitalario:</b> rescate seguro, apertura de vía aérea y ventilación/RCP inmediata. En esquemas de rescate acuático/asfixia se emplean ventilaciones de rescate iniciales antes de compresiones cuando está indicado; no realizar maniobras abdominales para drenar agua. Proteger columna cervical solo si hay mecanismo compatible (clavado, trauma).</li>
        <li><b>Urgencias:</b> ABCDE, oxigenoterapia/soporte ventilatorio, corrección de hipoglucemia y alteraciones ácido-base/electrolíticas, recalentamiento controlado (objetivo inicial &gt;35 °C y normotermia progresiva) y tratamiento del shock si coexiste. Evaluar siempre; los pacientes asintomáticos requieren observación hospitalaria/en urgencias (habitualmente varias horas, p. ej., 6–8 h según protocolo) por riesgo de deterioro respiratorio tardío.</li>
      </ul>

      <h4>Intoxicaciones</h4>
      <p>Causadas por fármacos, productos de limpieza, pesticidas o gases. Priorizar estabilización ABCDE, identificación precisa del agente (hora, dosis, vía) y consulta temprana con centro toxicológico. No inducir el vómito. El carbón activado y los antídotos específicos se indican solo tras valorar ventana temporal, vía aérea y perfil del tóxico.</p>

      <h4>Prevención</h4>
      <ul>
        <li><b>Hogar:</b> cerraduras/seguros en gabinetes de medicamentos y químicos, protectores de enchufes y ventanas, barandas/puertas en escaleras, mangos de ollas hacia adentro.</li>
        <li><b>Alimentación y atragantamiento:</b> cortar alimentos en trozos seguros, comer sentado y evitar piezas pequeñas en menores.</li>
        <li><b>Agua:</b> supervisión continua sin distracciones, cercado perimetral con cierre automático, recipientes tapados y chaleco salvavidas homologado.</li>
        <li><b>Tránsito:</b> sistemas de retención infantil acordes a peso/talla, plaza trasera, casco y educación vial.</li>
        <li><b>Entorno escolar/deportivo:</b> superficies seguras, equipo de protección y capacitación en primeros auxilios.</li>
      </ul>
    `
  },

  'ped-10': {
    title: 'Síndrome diarreico y deshidratación',
    html: `
      <h3>SÍNDROME DIARREICO</h3>
      <p><b>OMS:</b> Deposición de 3 o más deposiciones sueltas o líquidas en un periodo de 24 horas (o con una frecuencia mayor que la habitual para la persona). <b>Nelson tratado de pediatría:</b> Disminución en la consistencia de las deposiciones y/o un aumento en su frecuencia, superando los patrones normales según la edad.</p>

      <h4>Epidemiología</h4>
      <p><b>Mortalidad global:</b> Representa la 3.ª causa principal de muerte en niños de 1 a 59 meses en el mundo (aproximadamente 443.000 a 450.000 muertes anuales). <b>Morbilidad:</b> Se estiman 1.700 millones de episodios de enfermedad diarreica al año en menores de 5 años.</p>
      <p><b>Distribución por agentes (Etiología):</b> <b>Viral (70%-80%):</b> Principal causa de gastroenteritis aguda; Rotavirus es el agente con mayor riesgo de deshidratación grave (especialmente antes de la vacuna), seguido de Norovirus (principal causante de brotes institucionales) y Adenovirus entérico. <b>Bacteriana (10%-20%):</b> Escherichia coli (ETEC, EPEC, EHEC), Campylobacter jejuni, Salmonella enterica y Shigella spp. (asociada a cuadros disentéricos). <b>Parasitaria (&lt;10%):</b> Giardia lamblia y Cryptosporidium parvum (relevantes en entornos con agua no potable e inmunocomprometidos).</p>

      <h4>Factores de riesgo</h4>
      <p>Se dividen según las características del paciente (huésped) y de su entorno (ambientales/conductuales).</p>
      <p><b>Factores del huésped:</b> <b>Edad:</b> Mayor susceptibilidad y gravedad en lactantes menores de 2 años debido a la inmadurez de su sistema inmune y mayor tasa de recambio hídrico. <b>Estado nutricional:</b> La desnutrición proteico-calórica y la deficiencia de Zinc aumentan la severidad, duración y frecuencia de las diarreas (formando un ciclo vicioso). <b>Alimentación:</b> Ausencia de lactancia materna exclusiva durante los primeros 6 meses (se pierde el efecto protector de la IgA secretora y oligosacáridos de la leche humana). <b>Estado inmunitario:</b> Esquema de vacunación incompleto (ausencia de vacuna contra Rotavirus) e inmunodeficiencias primarias o secundarias.</p>
      <p><b>Factores ambientales y conductuales:</b> <b>Saneamiento deficiente:</b> Falta de acceso a agua potable y eliminación inadecuada de excretas (fecalismo al aire libre). <b>Higiene:</b> Lavado inadecuado o ausente de manos antes de preparar alimentos, comer o después de ir al baño/cambiar pañales. <b>Manipulación de alimentos:</b> Almacenamiento a temperatura ambiente de alimentos cocinados o contaminación cruzada en la cocina. <b>Hacinamiento:</b> Contacto cercano en guarderías, colegios o viviendas multifamiliares.</p>

      <h4>Métodos de transmisión</h4>
      <p>La vía principal de transmisión es la fecal-oral, mediante los siguientes mecanismos: <b>Agua contaminada:</b> Ingesta de agua no tratada o hirviendo con presencia de materia fecal humana o animal. <b>Alimentos contaminados:</b> Consumo de leche no pasteurizada, carnes mal cocidas, o frutas y verduras lavadas con agua contaminada. <b>Contacto directo persona a persona:</b> Transmisión rápida a través de manos contaminadas con deposiciones, muy frecuente en lactantes y preescolares. <b>Fómites:</b> Juguetes, biberones, utensilios de cocina o pañaleras contaminados donde los virus (como Rotavirus) pueden sobrevivir varias horas o días. <b>Vectores mecánicos:</b> Moscas u otros insectos que transportan patógenos desde las excretas hacia los alimentos descubiertos.</p>

      <h4>Etiología</h4>
      <p>Se divide en causas infecciosas responsables de más del 80-90% de los casos agudos y no infecciosas.</p>
      <p><b>Infecciosas — Virus (causa más frecuente en lactantes y niños pequeños; 70%-80% de diarrea aguda acuosa):</b> <b>Rotavirus:</b> Históricamente la causa más común y grave de diarrea deshidratante en &lt;2 años (ha disminuido gracias a la vacunación). Clínica: Comienzo brusco, fiebre alta, vómitos repetidos (fase emética de 24-48 h) seguidos de diarrea acuosa, abundante, explosiva, sin sangre ni moco, de color amarillento; gran riesgo de deshidratación e hipernatremia. <b>Norovirus:</b> Causa principal de brotes epidémicos en guarderías, escuelas y comunidades. Clínica: Cuadro de inicio agudo con vómitos predominantes (a menudo más llamativos que la diarrea), febrícula o fiebre moderada, dolor abdominal tipo cólico; duración corta (24-72 horas). <b>Adenovirus entérico (Serotipos 40 y 41):</b> Clínica: Diarrea acuosa de inicio más gradual pero más prolongada (puede durar de 7 a 14 días), con fiebre de bajo grado y vómitos menos intensos. <b>Astrovirus y Sapovirus:</b> Clínica: Cuadros más leves de gastroenteritis acuosa, autolimitados (3-5 días), principalmente en lactantes.</p>
      <p><b>Infecciosas — Bacterias (10%-20%; más frecuentes en países en desarrollo, época cálida y niños mayores; mecanismos enterotóxicos, citotóxicos o invasivos):</b> <b>Escherichia coli (Diferentes patotipos):</b> ECET (Enterotoxigénica): «Diarrea del viajero», producción de enterotoxinas (LT/ST); clínica: diarrea acuosa profusa, dolor abdominal y deshidratación, sin sangre ni leucocitos fecales. ECEH/ECEC (Enterohemorrágica/Productora de toxina Shiga): Serotipo O157:H7; clínica: inicia como diarrea acuosa que evoluciona a colitis hemorrágica con dolor abdominal intenso y poco o nada de fiebre; complicación crítica: Síndrome Urémico Hemolítico (SUH). ECEP (Enteropatógena): Causa importante en lactantes &lt;6 meses en guarderías; clínica: diarrea acuosa persistente con moco, vómitos y mala absorción. ECEI (Enteroinvasiva): Clínica: cuadro similar a la shigelosis (diarrea con sangre, moco, pujo y tenesmo). <b>Shigella (S. sonnei, S. flexneri, S. dysenteriae):</b> Clínica: Síndrome disentérico típico; diarrea invasiva con deposiciones de escaso volumen compuestas por sangre, moco y pus, acompañada de fiebre alta, pujo, tenesmo rectal y dolor abdominal cólico; puede causar convulsiones febriles o neurotoxicidad (toxina Shiga). <b>Salmonella enterica (no tifoidea):</b> Transmisión por aves, huevos, leche no pasteurizada o mascotas (reptiles); clínica: gastroenteritis aguda con fiebre, dolor periumbilical y deposiciones de consistencia variable (desde acuosas hasta mucoides con hilos de sangre), verdosas y de mal olor. <b>Campylobacter jejuni:</b> Asociado a consumo de carne de ave mal cocida o leche no pasteurizada; clínica: pródromo de fiebre, cefalea y mialgias, seguido de dolor abdominal severo (que puede simular apendicitis aguda) y diarrea fétida, a menudo hemorrágica. <b>Yersinia enterocolitica:</b> Clínica: Diarrea acuosa o mucohemorrágica con adenitis mesentérica (pseudoapendicitis), fiebre y dolor en fosa ilíaca derecha. <b>Clostridioides difficile:</b> Asociado al uso previo de antibióticos de amplio espectro; clínica: diarrea acuosa con moco, distensión abdominal y leucocitosis; puede evolucionar a colitis pseudomembranosa.</p>
      <p><b>Infecciosas — Parásitos (más comunes en diarreas subagudas, persistentes o crónicas):</b> <b>Giardia duodenalis (lamblia):</b> Transmisión fecal-oral, agua contaminada o guarderías; clínica: diarrea esteatorreica (deposiciones pastosas/líquidas, amarillentas, grasosas y fétidas), distensión abdominal, meteorismo, eructos con olor a huevo podrido y pérdida de peso (síndrome de malabsorción). <b>Entamoeba histolytica:</b> Clínica: Amebiasis intestinal / Disentería amebiana; diarrea progresiva con abundante moco y sangre («jarabe de grosella»), cólicos abdominales intensos y pujo, habitualmente con poca o nula fiebre. <b>Cryptosporidium parvum:</b> Frecuente en lactantes, niños en guarderías y pacientes inmunocomprometidos; clínica: diarrea acuosa profusa, dolor abdominal y pérdida de peso; en inmunocompetentes es autolimitada (1-2 semanas) y en inmunodeficientes puede ser grave y persistente.</p>
      <p><b>No infecciosa:</b> Suelen manifestarse como diarrea persistente o crónica (&gt;14 días), aunque algunas pueden simular un episodio agudo. <b>Dietéticas / Alérgicas:</b> Alergia a las proteínas de la leche de vaca (APLV) u otros alimentos (soja, huevo); trasgresiones alimentarias (exceso de jugos de frutas ricos en fructosa/sorbitol —«diarrea crónica inespecífica del lactante»—). <b>Malabsortivas / Metabólicas:</b> Intolerancia secundaria a la lactosa (por daño en el ribete en cepillo tras una gastroenteritis aguda), Enfermedad Celíaca, Fibrosis Quística. <b>Anatómicas / Quirúrgicas:</b> Síndrome de intestino corto; apendicitis aguda o intususcepción intestinal (la diarrea puede presentarse como síntoma atípico inicial). <b>Farmacológicas:</b> Efecto secundario de antibióticos (alteración de la microbiota o efecto procinético como la eritromicina). <b>Enfermedad Inflamatoria Intestinal (EII):</b> Enfermedad de Crohn o Colitis Ulcerosa (de inicio en escolares/adolescentes).</p>

      <h4>Clasificación</h4>
      <p>Tanto la Organización Mundial de la Salud (OMS) como el Manual Nelson de Pediatría organizan la diarrea pediátrica bajo enfoques complementarios. La OMS prioriza el diagnóstico y triaje clínico operativo en salud pública, mientras que Nelson agrega la caracterización fisiopatológica e integral para la práctica clínica y hospitalaria.</p>
      <p><b>Clasificación según la OMS:</b> Divide las enfermedades diarreicas en dos ejes: tipos clínicos y grado de deshidratación. <b>Tipos clínicos (evolución y aspecto):</b> Diarrea líquida (acuosa) aguda (inicia de forma repentina y dura menos de 14 días; principal peligro: deshidratación masiva), Diarrea con sangre / Disentería (presencia visible de sangre en heces; mayor peligro: daño invasivo/citotóxico a la mucosa colónica, sepsis y desnutrición) y Diarrea persistente (inicia como episodio agudo y dura 14 días o más; mayor peligro: complicaciones nutricionales y deterioro del estado ponderal). <b>Grado de deshidratación (triaje operativo):</b> Deshidratación grave (al menos 2 signos de: letargo/inconsciencia, ojos hundidos, incapacidad para beber/bebe mal, pliegue cutáneo que regresa muy lentamente ≥ 2 segundos), Algún grado de deshidratación / Moderada (al menos 2 signos de: inquietud/irritabilidad, ojos hundidos, bebe con avidez/sediento, pliegue cutáneo que regresa lentamente) y Sin deshidratación / Leve-Ausente (no hay signos suficientes para clasificarla como moderada o grave).</p>
      <p><b>Clasificación según el Nelson — Duración:</b> Aguda (&lt; 14 días, frecuentemente &lt; 7 días), Persistente (14 días a 29 días de evolución que inició como episodio agudo) y Crónica (≥ 30 días o &gt; 4 semanas de evolución continua o recurrente).</p>
      <p><b>Clasificación según el Nelson — Mecanismo fisiopatológico:</b></p>
      <table>
        <thead>
          <tr>
            <th>Mecanismo</th>
            <th>Fisiopatología</th>
            <th>Características clínicas</th>
            <th>Ejemplo típico</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Secretora</b></td>
            <td>Aumento activo de secreción de Cl y agua o inhibición de reabsorción de Na</td>
            <td>Voluminosas y muy acuosas; persistentes con el ayuno; brecha osmótica fecal normal</td>
            <td>Toxina del vibrio, rotavirus</td>
          </tr>
          <tr>
            <td><b>Osmótica</b></td>
            <td>Presencia de solutos no absorbibles en la luz intestinal que atraen agua</td>
            <td>Heces ácidas con eritema perianal; cede con el ayuno; brecha osmótica fecal elevada &gt;100 mOsm/kg</td>
            <td>Intolerancia a la lactosa, laxantes, ingesta de jugos</td>
          </tr>
          <tr>
            <td><b>Invasiva / Inflamatoria</b></td>
            <td>Destrucción de enterocitos e inflamación de la mucosa por invasión o citotoxinas</td>
            <td>Heces de escaso volumen con sangre, moco y leucocitos; acompañada de fiebre, pujo y tenesmo</td>
            <td>Shigella, Campylobacter, Salmonella</td>
          </tr>
          <tr>
            <td><b>Malabsortiva</b></td>
            <td>Alteración en la anatomía o función del ribete en cepillo o enzimas</td>
            <td>Heces voluminosas fétidas, con contenido graso (esteatorrea) o restos fecales sin digerir</td>
            <td>Enf. celíaca, fibrosis quística, giardiasis</td>
          </tr>
          <tr>
            <td><b>Motora</b></td>
            <td>Tránsito intestinal acelerado o enlentecido</td>
            <td>Deposiciones no digeridas postprandiales; mantiene adecuado crecimiento</td>
            <td>Diarrea crónica, sx de intestino irritable</td>
          </tr>
        </tbody>
      </table>
      <p><b>Clasificación según el Nelson — Etiología o causa primaria:</b> 1. Infecciosas: Virales (70-80%), bacterianas (10-20%) y parasitarias. 2. No infecciosas: Alimentarias/Alérgicas (APLV), transgresiones dietéticas, fármacos (antibióticos), anatómicas o Enfermedad Inflamatoria Intestinal (EII).</p>

      <h4>Deshidratación</h4>
      <p>La deshidratación en pediatría es la pérdida rápida de agua y electrólitos en el organismo, provocada frecuentemente por gastroenteritis aguda (diarrea y vómitos), pérdidas respiratorias, renales o cutáneas. <b>Nelson / AEPED:</b> Expresión clínica de un balance negativo de agua y solutos, traducido en una reducción aguda del peso corporal total. <b>OMS:</b> Estado de depleción de agua e iones provocado por deposiciones líquidas o vómitos frecuentes, dividido operativamente en Planes A, B y C.</p>
      <p><b>Gravedad clínica (porcentaje de pérdida de peso):</b></p>
      <table>
        <thead>
          <tr>
            <th>Grado</th>
            <th>Pérdida en lactantes (&lt;10 kg)</th>
            <th>Pérdida en niños mayores</th>
            <th>Manifestaciones clínicas</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Leve</b></td>
            <td>&lt; 5% (50 mL/kg)</td>
            <td>&lt; 3% (30 mL/kg)</td>
            <td>Mucosas ligeramente secas, sed presente, diuresis conservada.</td>
          </tr>
          <tr>
            <td><b>Moderada</b></td>
            <td>5%-10% (50-100 mL/kg)</td>
            <td>3%-6% (30-60 mL/kg)</td>
            <td>Irritabilidad, ojos/fontanela hundidos, pliegue cutáneo positivo (&lt;2s), oliguria.</td>
          </tr>
          <tr>
            <td><b>Grave</b></td>
            <td>&gt; 10% (&gt;100 mL/kg)</td>
            <td>&gt; 6%-9% (&gt;60 mL/kg)</td>
            <td>Letargo o coma, pliegue cutáneo lento (&gt;2s), llenado capilar &gt;3s, hipotensión, shock.</td>
          </tr>
        </tbody>
      </table>
      <p><b>Niveles de sodio sérico (osmolaridad):</b> <b>Isotónica o isonatrémica (Na+ = 130-150 mEq/L):</b> La más frecuente (~65-70% de los casos); pérdida proporcional de agua y sodio; afecta principalmente el espacio extracelular. <b>Hipotónica u hiponatrémica (Na+ &lt; 130 mEq/L):</b> ~10-15% de los casos; mayor pérdida de sodio que de agua, con paso de agua del espacio extracelular al intracelular; mayor riesgo de hipotensión temprana, shock y convulsiones por edema cerebral. <b>Hipertónica u hipernatrémica (Na+ &gt; 150 mEq/L):</b> ~15-20% de los casos; mayor pérdida de agua que de solutos, saliendo agua de las células hacia el espacio extracelular (deshidratación intracelular); produce piel «pastosa», fiebre de origen central, irritabilidad marcada e hiperreflexia.</p>

      <h4>Fisiología del sistema digestivo</h4>
      <p><b>Ingestión y secreción:</b> Entrada de alimentos sólidos y líquidos por la cavidad oral. Se secretan diariamente unos 7 a 9 litros de líquidos a la luz del tubo digestivo: Saliva (1,5 L/día, glándulas parótidas, submandibulares y sublinguales), Jugo gástrico (2,0 L/día, HCl, pepsinógeno y factor intrínseco), Bilis (0,5-1,0 L/día, sales biliares y bicarbonato), Jugo pancreático (1,5 L/día, amilasa, lipasa, tripsinógeno y bicarbonato) y Secreción intestinal (1,0 L/día, moco y electrólitos de las criptas de Lieberkühn). Tubo gastrointestinal: faringe, esófago, estómago, intestino delgado (duodeno, yeyuno e íleon), intestino grueso (ciego, colon, recto) y canal anal; estructuras accesorias: dientes, lengua, glándulas salivales, hígado, vesícula biliar y páncreas.</p>
      <p><b>Mezcla y propulsión (motilidad gastrointestinal):</b> Control neuromuscular por el Sistema Nervioso Entérico (SNE) mediante el Plexo Mientérico de Auerbach. Movimientos: Propulsión (peristaltismo en dirección aboral) y Segmentación (contracciones locales no propulsivas que mezclan el quimo con enzimas).</p>
      <p><b>Digestión mecánica y química:</b> Mecánica: masticación y ondas de mezclado/trituración gástrica. Química (hidrólisis): Carbohidratos (amilasa salival y pancreática), Proteínas (HCl, pepsina, tripsina, quimiotripsina y carboxipeptidasas) y Lípidos (emulsión por sales biliares, lipasa pancreática y colipasa).</p>
      <p><b>Absorción:</b> Predomina en duodeno y yeyuno (válvulas conniventes, vellosidades y microvellosidades). Se absorben monosacáridos, aminoácidos, di/tripéptidos, ácidos grasos, monoglicéridos y, sin digestión previa, agua, electrólitos (Na+, K+, Cl-), vitaminas y colesterol. Transporte: hidrosolubles por vía portal al hígado; lípidos como quilomicrones por vasos quilíferos linfáticos.</p>
      <p><b>Defecación y excreción:</b> Formación de heces en el intestino grueso por reabsorción de agua y electrólitos. Composición: residuos no digeribles, bacterias, células descamadas, moco y estercobilina. Evacuación por reflejo de distensión rectal, esfínter anal interno (involuntario) y externo (voluntario).</p>

      <h4>Fisiopatología por agentes etiológicos</h4>
      <p><b>Daño viral (Rotavirus, Calicivirus, Astrovirus, Adenovirus):</b> Contacto directo con microvellosidades de duodeno y yeyuno, con destrucción y descamación del epitelio de los enterocitos, pérdida masiva de la capacidad absortiva y liberación excesiva de líquido intracelular y nutrientes no digeridos hacia la luz intestinal.</p>
      <p><b>Patogénesis de Escherichia coli (5 patotipos):</b> <b>EPEC (Enteropatogénica):</b> Induce reordenamientos del citoesqueleto en forma de «pedestal», alterando la morfología epitelial y borrando microvellosidades. <b>ETEC (Enterotoxigénica):</b> Adherencia e inyección de enterotoxinas, con necrosis/muerte celular y salida ininterrumpida de agua y electrólitos. <b>EHEC (Enterohemorrágica):</b> Sintetiza toxinas (como toxina Shiga) con absorción sistémica, daño endotelial e invasión vascular, produciendo diarrea disentérica. <b>EAEC (Enteroagregativa):</b> Agregados en «ladrillos apilados» sobre microvellosidades que bloquean físicamente la absorción e inyectan toxinas. <b>EIEC (Enteroinvasiva):</b> Invade activamente el citoplasma del enterocito, causa muerte celular y migra a células contiguas con lesiones locales y sistémicas.</p>

      <h4>Clasificación fisiopatológica (desarrollo)</h4>
      <p><b>Diarrea osmótica:</b> Solutos no absorbibles en la luz que atraen agua y ceden con el ayuno. Ejemplo (intolerancia a la lactosa): la lactosa no digerida llega al colon, es fermentada por la microbiota a ácidos grasos de cadena corta y CO₂, creando un gradiente hiperosmolar y diarrea ácida. <b>Diarrea secretora:</b> Alteración activa del transporte iónico y acuaporinas por enterotoxinas (Vibrio cholerae, E. coli, Shigella, Salmonella), bombeando líquido hacia la luz; persiste en ayuno. <b>Diarrea por alteración de la motilidad:</b> Hipertensión/aceleración del tránsito que reduce el contacto con la mucosa y provoca pérdida de macronutrientes; no cesa con el ayuno. <b>Diarrea inflamatoria (exudativa / colitis):</b> Pérdida de integridad mucosa, inflamación y úlceras con exudación de moco, sangre o pus; persiste en ayuno.</p>

      <h4>Evaluación clínica</h4>
      <p>Se apoya en anamnesis detallada y examen físico cefalocaudal minucioso para identificar deshidratación, descartar abdomen agudo quirúrgico y detectar signos de alarma.</p>
      <p><b>Anamnesis:</b></p>
      <table>
        <thead>
          <tr>
            <th>Aspecto</th>
            <th>Evaluación</th>
            <th>Orientación diagnóstica</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Características de las heces</b></td>
            <td>Frecuencia, volumen, consistencia, sangre, moco, pus o restos alimenticios</td>
            <td>Acuosas profusas: viral (Rotavirus, Norovirus) o bacteriana secretora (E. coli ET). Con moco/sangre (disentería): Shigella, Campylobacter, Salmonella o E. histolytica.</td>
          </tr>
          <tr>
            <td><b>Vómitos asociados</b></td>
            <td>Frecuencia, contenido (alimentario, gástrico, bilioso, fecaloide) y relación con tomas</td>
            <td>Incoercibles: riesgo de fracaso de rehidratación oral. Biliosos: alarma (obstrucción intestinal/vólvulo).</td>
          </tr>
          <tr>
            <td><b>Síntomas acompañantes</b></td>
            <td>Fiebre, tenesmo, pujos, dolor abdominal, irritabilidad o somnolencia</td>
            <td>Fiebre alta + dolor agudo: invasivo/inflamatorio sistémico. Pujos/tenesmo: afectación rectal/colónica.</td>
          </tr>
          <tr>
            <td><b>Ingesta de líquidos y diuresis</b></td>
            <td>Cantidad aceptada, sed y tiempo desde último pañal mojado o micción</td>
            <td>Diuresis &lt;1 mL/kg/h o &gt;6 h sin orinar: marcador precoz de hipoperfusión/deshidratación.</td>
          </tr>
          <tr>
            <td><b>Epidemiología y entorno</b></td>
            <td>Guarderías, agua no potable, carnes mal cocidas, viajes o antibióticos recientes</td>
            <td>Orienta a patógenos específicos (p. ej., C. difficile posantibióticos, E. coli O157:H7).</td>
          </tr>
        </tbody>
      </table>
      <p><b>Examen físico — Triángulo de evaluación pediátrica:</b> Primera impresión sin tocar al paciente: 1. Apariencia (tono, reactividad, consolabilidad, mirada y llanto); 2. Trabajo respiratorio (taquipnea sin tiraje puede compensar acidosis metabólica); 3. Circulación cutánea (palidez, cutis marmorata o cianosis).</p>
      <p><b>Signos vitales:</b> Peso corporal (1 kg perdido ≈ 1 L de agua), Frecuencia cardíaca (taquicardia es el primer signo compensatorio), Tensión arterial (hipotensión es tardía/shock descompensado) y Frecuencia respiratoria (taquipnea o respiración de Kussmaul por acidosis metabólica).</p>
      <p><b>Semiología de la deshidratación:</b> <b>Estado neurológico y lactancia:</b> Leve (alerta, activo), Moderada (irritable, inquieto, sediento/bebe ávidamente), Grave (letárgico, somnoliento, hipotónico, no puede beber o inconsciente). <b>Fontanela anterior (&lt;18 meses):</b> Normal (normotensa, al ras); anormal (con latido o deprimida/hundida). <b>Segmento facial / mucosas:</b> Ojos hundidos (enoftalmos), ausencia/disminución de lágrimas; mucosa oral y lengua húmedas, secas o «pastosas». <b>Piel y tejido subcutáneo:</b> Signo del pliegue cutáneo en pared abdominal lateral (inmediato, lento &lt;2 s en moderada, muy lento &gt;2 s en grave; piel «pastosa» o acartonada en hipernatremia). <b>Cardiovascular y periferia:</b> Llenado capilar (&lt;2 s normal, 2-3 s moderado, &gt;3 s shock/grave), pulsos periféricos y temperatura distal.</p>
      <p><b>Abdomen:</b> Inspección (distensión por meteorismo/íleo o excavado en desnutrición/deshidratación grave), Auscultación (ruidos hidroaéreos aumentados en hiperperistaltismo o abolidos/disminuidos en íleo/peritonitis), Palpación (suave, defensa, rigidez o Blumberg para descartar patología quirúrgica) y Región perianal (eritema del pañal por heces ácidas, fisuras o abscesos).</p>
      <p><b>Escala OMS:</b></p>
      <table>
        <thead>
          <tr>
            <th>Parámetro semiológico</th>
            <th>Sin deshidratación</th>
            <th>Deshidratación leve / moderada</th>
            <th>Deshidratación grave</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Condición / Apariencia</b></td>
            <td>Alerta, normal</td>
            <td>Irritable, inquieto</td>
            <td>Letárgico, inconsciente</td>
          </tr>
          <tr>
            <td><b>Ojos</b></td>
            <td>Normales</td>
            <td>Algo hundidos</td>
            <td>Muy hundidos y secos</td>
          </tr>
          <tr>
            <td><b>Lágrimas</b></td>
            <td>Presentes</td>
            <td>Disminuidas / Ausentes</td>
            <td>Ausentes</td>
          </tr>
          <tr>
            <td><b>Boca y lengua</b></td>
            <td>Húmedas</td>
            <td>Secas</td>
            <td>Muy secas / acartonadas</td>
          </tr>
          <tr>
            <td><b>Sed</b></td>
            <td>Bebida normal</td>
            <td>Sediento, bebe con avidez</td>
            <td>Bebe mal o no es capaz de beber</td>
          </tr>
          <tr>
            <td><b>Signo del pliegue</b></td>
            <td>Recuperación inmediata</td>
            <td>Recuperación &lt; 2 segundos</td>
            <td>Recuperación muy lenta (&gt; 2s)</td>
          </tr>
          <tr>
            <td><b>Plan de manejo</b></td>
            <td>PLAN A</td>
            <td>PLAN B</td>
            <td>PLAN C</td>
          </tr>
        </tbody>
      </table>
      <p><b>Signos de alarma:</b> Vómitos biliosos o fecaloides; dolor abdominal severo a la palpación / abdomen en tabla; alteración marcada del estado de conciencia (letargo, coma, convulsiones); llenado capilar &gt; 3 segundos o pulso filiforme/ausente; evacuaciones francamente sanguinarias masivas; lactantes menores de 2 a 3 meses con fiebre alta.</p>
      <p><b>Escala de Gorelick:</b> Herramienta rápida y validada (Marc H. Gorelick, Pediatrics, 1997) que evalúa 4 variables (llenado capilar &gt;2 s, lágrimas disminuidas/ausentes, mucosa oral/lengua seca, estado general anormal; 0 normal, +1 alterado):</p>
      <table>
        <thead>
          <tr>
            <th>Puntaje total</th>
            <th>Grado de deshidratación</th>
            <th>Déficit de pérdida de peso estimado</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>0 puntos</td>
            <td>Sin deshidratación</td>
            <td>&lt; 5%</td>
          </tr>
          <tr>
            <td>1 a 2 puntos</td>
            <td>Deshidratación leve - moderada</td>
            <td>5% - 9% (según tabla original transcrita: 5% - 90% por error tipográfico del PDF)</td>
          </tr>
          <tr>
            <td>3 a 4 puntos</td>
            <td>Deshidratación grave</td>
            <td>&gt; 10%</td>
          </tr>
        </tbody>
      </table>

      <h4>Diagnóstico</h4>
      <p>El diagnóstico es eminentemente clínico; los estudios de laboratorio e imágenes no son rutinarios y se reservan para casos graves o complicados. <b>Anamnesis y examen físico:</b> Caracterizar heces, vómitos, tolerancia oral, diuresis, signos de deshidratación y escalas (Gorelick o CDS) para elegir Plan A, B o C. <b>Pruebas sanguíneas y metabólicas:</b> Gasometría (acidosis metabólica), electrólitos Na+ y K+, BUN/creatinina, glicemia, hematología y PCR/PCT. <b>Coprología:</b> pH y sustancias reductoras (diarrea osmótica), moco/leucocitos fecales, coprocultivo/antígenos/PCR (en disentería, brotes, inmunocomprometidos o sin mejoría a los 7 días), parasitológico (si persiste &gt;14 días). <b>Estudios de imagen (Rx / ecografía abdominal):</b> Solo ante sospecha de invaginación intestinal, íleo paralítico o abdomen agudo quirúrgico.</p>

      <h4>Manejo y tratamiento</h4>
      <p>Las guías internacionales (OMS, ESPGHAN, AAP, NICE) establecen que el tratamiento nutricional e hídrico es la pauta principal.</p>
      <p><b>Plan A — Prevención en el hogar (sin deshidratación):</b> Prevenir deshidratación y mantener estado nutricional. SRO de baja osmolaridad (245 mOsm/L, Na+ 75 mEq/L): &lt;2 años 50-100 mL tras cada evacuación líquida o vómito; &gt;2 años 100-200 mL. Continuar lactancia materna o dieta habitual sin restricciones; evitar jugos azucarados, refrescos o bebidas deportivas.</p>
      <p><b>Plan B — Rehidratación oral (deshidratación leve a moderada):</b> SRO 50-100 mL/kg en 3-4 horas, fraccionado cada 2-5 minutos (cuchara, jeringa o vaso). Si hay vómitos, suspender 10 min y reiniciar más lento. Reevaluar a las 4 horas: si remite, pasar a Plan A; si persiste, repetir Plan B o valorar sonda nasogástrica (gastroclisis); si empeora, pasar a Plan C.</p>
      <p><b>Plan C — Rehidratación intravenosa (deshidratación grave / shock):</b> Indicado en shock hipovolémico, alteración de conciencia o fracaso de vía oral. <b>Fase 1 (reanimación):</b> Cristaloide isotónico (SS 0,9% o Ringer Lactato), bolos de 10-20 mL/kg IV en 15-20 min (máx. 60 mL/kg). <b>Fase 2 (mantenimiento y déficit):</b> Holliday-Segar (&lt;10 kg: 100 mL/kg/día; 11-20 kg: 1.000 mL + 50 mL/kg sobre 10; &gt;20 kg: 500 mL o 1.500 mL + 20 mL/kg sobre 20) más déficit estimado (100 mL/kg en 24 h; en hipernatrémica, 48-72 h).</p>
      <p><b>Tratamiento farmacológico:</b> <b>Zinc (OMS/UNICEF):</b> Regeneración epitelial e inmunidad celular por 10-14 días (&lt;6 meses: 10 mg/día; &gt;6 meses: 20 mg/día). <b>Antieméticos:</b> Ondansetrón dosis única oral en vómitos persistentes que impiden Plan B (8-15 kg: 2 mg; 15-30 kg: 4 mg; &gt;30 kg: 8 mg; alternativa 0,15 mg/kg; evitar dosis repetidas y prohibido en sospecha de abdomen agudo quirúrgico). Metoclopramida/domperidona desaconsejados. <b>Antidiarreicos / antisecretores:</b> Racecadotrilo (1,5 mg/kg c/8 h VO, máx. 7 días). Loperamida estrictamente contraindicada en niños. <b>Probióticos:</b> Evidencia moderada/recomendación débil (Lactobacillus rhamnosus GG, Saccharomyces boulardii, Lactobacillus reuteri DSM 17938).</p>
      <table>
        <thead>
          <tr>
            <th>Indicación / Patógeno</th>
            <th>Fármaco de elección</th>
            <th>Alternativa</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Shigelosis (Shigella spp.)</b></td>
            <td>Azitromicina 10-12 mg/kg/día VO (1 vez/día x 3 días)</td>
            <td>Ceftriaxona 50-80 mg/kg/día IV/IM x 3 días</td>
          </tr>
          <tr>
            <td><b>Campilobacteriosis (C. jejuni)</b></td>
            <td>Azitromicina 10 mg/kg/día VO (1 vez/día x 3 días)</td>
            <td>Eritromicina 40 mg/kg/día VO dividido c/6h x 5 días</td>
          </tr>
          <tr>
            <td><b>Salmonelosis (no tifoidea en riesgo)</b></td>
            <td>Ceftriaxona 50-100 mg/kg/día IV (x 7-10 días)</td>
            <td>Ciprofloxacina 20-30 mg/kg/día VO dividido c/12h</td>
          </tr>
          <tr>
            <td><b>Giardiasis (G. lamblia)</b></td>
            <td>Metronidazol 15-30 mg/kg/día VO dividido c/8h x 5-7 días</td>
            <td>Tinidazol o Nitazoxanida</td>
          </tr>
        </tbody>
      </table>
    `
  },
  'ped-11': {
    title: 'Infecciones respiratorias agudas',
    html: `
         <p>Las <b>Infecciones Respiratorias Agudas (IRA)</b> son un conjunto de enfermedades infecciosas del tracto respiratorio de inicio súbito, evolución aguda y duración menor a 15 días. En la infancia, entre el <b>70 % y el 80 %</b> de los casos tienen etiología viral, aunque participan bacterias y otros agentes. Constituyen el motivo de consulta pediátrica más frecuente a escala mundial y se clasifican según su localización anatómica (vías respiratorias superiores o inferiores).</p>

      <h4>Epidemiología de las IRA en Venezuela</h4>
      <p>El análisis epidemiológico nacional se apoya en reportes oficiales (como el sistema de vigilancia <b>EPI-12</b>), estudios de referencia (como los del Instituto Nacional de Higiene Rafael Rangel) y series académicas/científicas. Cuando se citan cifras históricas o estimaciones locales, conviene identificar el boletín o año de corte correspondiente.</p>
      <ul>
        <li><b>Morbilidad:</b> se mantienen como el primer motivo de consulta ambulatoria y de notificación obligatoria. En series históricas del sistema EPI-12, las IRA suelen representar una fracción mayoritaria de los eventos notificados (en torno al <b>55–60 %</b> en reportes citados en el documento). Los grupos más afectados son los menores de 5 años —con especial vulnerabilidad en lactantes menores de 1 año— y los adultos mayores. En pediatría, las infecciones de vías altas concentran la gran mayoría de las consultas ambulatorias.</li>
        <li><b>Distribución geográfica:</b> el mayor volumen absoluto suele concentrarse en entidades con mayor densidad poblacional y factores ambientales asociados (hacinamiento, cambios bruscos de temperatura, contaminación), como Zulia, Miranda, Carabobo, Aragua y Distrito Capital.</li>
        <li><b>Mortalidad:</b> aunque las infecciones altas suelen ser autolimitadas, las infecciones respiratorias bajas (especialmente neumonía y bronconeumonía) figuran entre las principales causas infecciosas de mortalidad. Entre los factores agravantes descritos en el entorno local destacan la desnutrición/malnutrición, la exposición a humo (tabaco o biomasa/leña) y las limitaciones operativas de oxígeno o antimicrobianos en centros periféricos.</li>
        <li><b>Incidencia y etiología:</b> por su carácter agudo, se prioriza la incidencia sobre la prevalencia. En lactantes con bronquiolitis, el <b>virus sincitial respiratorio (VSR)</b> es el patógeno aislado con mayor frecuencia, acompañado por influenza, parainfluenza y adenovirus; en neumonía bacteriana típica destaca <i>Streptococcus pneumoniae</i>.</li>
      </ul>

      <h4>Infecciones de las vías respiratorias superiores (IVRS)</h4>
      <p>Afectan las estructuras por encima de la laringe (delimitación anatómica habitual a nivel de las cuerdas vocales).</p>
      <ul>
        <li><b>Resfriado común (rinofaringitis aguda):</b> inflamación difusa de mucosas nasales y faríngeas, predominio viral (rinovirus como agente más frecuente; también coronavirus, influenza, parainfluenza y adenovirus). Cursa con rinorrea (que puede volverse mucopurulenta sin implicar necesariamente sobreinfección bacteriana), congestión, estornudos, tos irritativa y fiebre variable. Manejo sintomático (hidratación, lavado nasal con solución fisiológica, antipiréticos); no requiere antibióticos.</li>
        <li><b>Otitis media aguda (OMA):</b> exudado en oído medio con signos agudos de inflamación local, a menudo tras un cuadro viral con disfunción de la trompa de Eustaquio. Patógenos bacterianos frecuentes: <i>Streptococcus pneumoniae</i>, <i>Haemophilus influenzae</i> (no tipificable) y <i>Moraxella catarrhalis</i>. Clínica: otalgia (irritabilidad/llanto o llevarse la mano al oído en lactantes), fiebre y posible otorrea si hay perforación. Diagnóstico con otoscopia.</li>
        <li><b>Faringitis, faringoamigdalitis y amigdalitis:</b> diferencian el compromiso mucoso faríngeo, amigdalino o ambos. La mayoría son virales (adenovirus, enterovirus, Epstein-Barr); entre las bacterianas, <i>Streptococcus pyogenes</i> (EBHGA) es el patógeno clave a descartar según edad y criterios clínicos.</li>
      </ul>

      <h4>Infecciones de las vías respiratorias inferiores (IVRI)</h4>
      <p>Comprometen las vías aéreas por debajo de las cuerdas vocales y el parénquima pulmonar.</p>
      <ul>
        <li><b>Vía aérea superior-central (estridor inspiratorio):</b>
          <ul>
            <li><b>Epiglotitis aguda (supraglotitis):</b> emergencia bacteriana de progresión rápida con riesgo de obstrucción total. Históricamente ligada a <i>Haemophilus influenzae</i> tipo b (reducida con vacunación); también estreptococos o <i>S. aureus</i>. Clínica clásica: disnea, disfagia, disfonía y sialorrea (<b>«4 D»</b>), posición en trípode. Evitar manipular la faringe sin equipo inmediato de vía aérea.</li>
            <li><b>Laringitis aguda / laringotraqueobronquitis (crup viral):</b> obstrucción subglótica, predominantemente por virus parainfluenza. Tos perruna/metálica, estridor inspiratorio y disfonía, a menudo de predominio nocturno.</li>
            <li><b>Traqueítis bacteriana:</b> infección invasiva con exudado purulento traqueal (frecuente <i>S. aureus</i> o <i>S. pneumoniae</i>), con curso tóxico y respuesta limitada a medidas de crup simple.</li>
          </ul>
        </li>
        <li><b>Vía aérea conductora inferior:</b>
          <ul>
            <li><b>Bronquitis aguda:</b> inflamación autolimitada de bronquios mayores (predominio viral; solapamiento clínico con hiperreactividad/asma).</li>
            <li><b>Bronquiolitis aguda:</b> primer episodio de sibilancias en menores de 2 años tras pródromo catarral, con predominio de VSR. Taquipnea, sibilancias, crepitantes, tiraje y riesgo de apneas en lactantes pequeños.</li>
          </ul>
        </li>
        <li><b>Parénquima pulmonar:</b>
          <ul>
            <li><b>Neumonía adquirida en la comunidad (NAC):</b> infección alveolar/intersticial extrahospitalaria cuya orientación terapéutica depende de edad, gravedad y hallazgos clínico-radiológicos.</li>
          </ul>
        </li>
      </ul>

      <h4>Principales agentes patógenos</h4>
      <ul>
        <li><b><i>Streptococcus pneumoniae</i>:</b> patógeno bacteriano principal en NAC típica, OMA y sinusitis aguda.</li>
        <li><b><i>Haemophilus influenzae</i>:</b> cepas encapsuladas tipo b (Hib, reducidas por inmunización) asociadas a cuadros invasivos; cepas no tipificables (NTHi) frecuentes en OMA y sinusitis.</li>
        <li><b><i>Staphylococcus aureus</i>:</b> menos común en consulta ambulatoria, pero relevante en formas graves/necrotizantes, neumatoceles o empiema (p. ej., post-influenza).</li>
        <li><b>Otros:</b> <i>Streptococcus pyogenes</i> (faringoamigdalitis), <i>Moraxella catarrhalis</i> y atípicos (<i>Mycoplasma pneumoniae</i>, <i>Chlamydophila pneumoniae</i>). Virus: VSR, rinovirus, adenovirus, influenza A/B y parainfluenza.</li>
      </ul>

      <h4>Frecuencia según grupo etario</h4>
      <ul>
        <li><b>Neonatos (0–28 días):</b> cuadros aislados menos habituales; suelen integrarse en sepsis neonatal por transmisión vertical (<i>Streptococcus agalactiae</i>, bacilos gramnegativos entéricos como <i>E. coli</i> o <i>Klebsiella</i>, <i>Listeria</i>; virus como VHS o CMV son menos frecuentes).</li>
        <li><b>Lactantes menores (1–3 meses):</b> transición entre patógenos perinatales y comunitarios; considerar neumonía afebril del lactante (<i>Chlamydia trachomatis</i>, <i>Ureaplasma urealyticum</i>), <i>Bordetella pertussis</i> y ascenso de VSR/rinovirus.</li>
        <li><b>Lactantes mayores y preescolares (4 meses–4 años):</b> mayor carga de morbilidad; predominio viral (VSR, parainfluenza, influenza, adenovirus, rinovirus, metapneumovirus) y sobreinfecciones/NAC por neumococo, NTHi o <i>S. aureus</i>.</li>
        <li><b>Escolares y adolescentes (5–14 años):</b> menor frecuencia relativa de bronquiolitis; mayor peso de atípicos (<i>Mycoplasma pneumoniae</i>, <i>Chlamydophila pneumoniae</i>) en NAC y <i>S. pyogenes</i> en faringoamigdalitis.</li>
      </ul>

      <h4>Signos clínicos y de peligro general</h4>
      <ul>
        <li><b>Frecuencia respiratoria (FR):</b> parámetro sensible de compromiso pulmonar; debe contarse en reposo durante un minuto completo. Cortes orientativos de taquipnea (OMS/AIEPI): <b>≥60 rpm</b> en &lt;2 meses, <b>≥50 rpm</b> en 2–11 meses y <b>≥40 rpm</b> en 12–59 meses.</li>
        <li><b>Tiraje subcostal:</b> retracción de la pared torácica inferior en inspiración; traduce mayor trabajo respiratorio y orienta a afectación de vía baja.</li>
        <li><b>Tos:</b> orienta por su timbre (seca/irritativa en vía alta; perruna/metálica en crup; productiva o en accesos/paroxística en bronquitis, neumonía o tos ferina).</li>
        <li><b>Dificultad respiratoria:</b> graduar según músculos accesorios y signos de fatiga (aleteo nasal, tirajes múltiples, quejido espiratorio, disociación toraco-abdominal).</li>
        <li><b>Estridor vs. sibilancias:</b> el estridor es típicamente inspiratorio (vía extratorácica/superior); las sibilancias son agudas y predominantemente espiratorias (bronquiolos/vía intratorácica).</li>
        <li><b>Signos de peligro y comorbilidad:</b> rechazo al alimento o incapacidad para beber/lactar (riesgo de deshidratación y agotamiento), letargia/somnolencia o dificultad para despertar, convulsiones, cianosis y desnutrición grave (factor mayor de mortalidad por menor reserva muscular e inmunidad). <b>Nota sobre fiebre:</b> la temperatura elevada de inicio brusco puede acompañar a cuadros bacterianos, pero la fiebre no distingue por sí sola entre etiología viral y bacteriana.</li>
      </ul>

      <h4>Clasificación según edad y gravedad (enfoque AIEPI/OMS)</h4>
      <ul>
        <li><b>Menores de 2 meses:</b> no se divide la neumonía en leve/grave; cualquier compromiso relevante se trata como <b>enfermedad muy grave / neumonía grave</b> (FR ≥60 rpm, tiraje subcostal marcado o signos de peligro), con derivación/hospitalización urgente. Si solo hay síntomas altos sin taquipnea ni signos de peligro, corresponde <b>no es neumonía</b> (manejo ambulatorio y educación).</li>
        <li><b>2 meses a 4 años (hasta 59 meses):</b>
          <ul>
            <li><b>Enfermedad muy grave:</b> signos generales de peligro, cianosis central o estridor en reposo → estabilización y traslado/UCI.</li>
            <li><b>Neumonía grave:</b> tiraje subcostal (con o sin taquipnea) → hospitalización y terapia parenteral.</li>
            <li><b>Neumonía (no grave):</b> taquipnea para la edad sin tiraje ni signos de peligro → manejo ambulatorio con control en 48–72 h.</li>
            <li><b>No es neumonía:</b> sin taquipnea, sin tiraje ni signos de peligro → manejo sintomático.</li>
          </ul>
        </li>
      </ul>

      <h4>Tratamiento según clasificación</h4>
      <ul>
        <li><b>Manejo sintomático ambulatorio (no es neumonía):</b> lactancia materna/hidratación, aseo nasal con solución fisiológica al 0,9 %, antipiréticos si hay malestar o fiebre (paracetamol/acetaminofén). Evitar antibióticos y no usar antitusígenos, antihistamínicos ni descongestionantes sistémicos en menores de 4 años por falta de beneficio y riesgo de toxicidad.</li>
        <li><b>Antibioticoterapia ambulatoria (neumonía no grave, 2 meses–4 años):</b> amoxicilina oral en dosis altas por 3–5 días según protocolo; macrólidos (p. ej., azitromicina/claritromicina) como alternativa por alergia o sospecha de atípicos según contexto. Reevaluación obligatoria a las 48–72 h.</li>
        <li><b>Referencia / estabilización prehospitalaria:</b> dosis inicial de antibiótico parenteral si aplica por protocolo antes del traslado (p. ej., ampicilina o ceftriaxona), oxígeno suplementario, control térmico y permeabilidad de vía aérea.</li>
        <li><b>Manejo hospitalario:</b> posición semifowler (≈30°), monitorización continua (SatO₂, FR, FC), oxigenoterapia titulada (objetivo habitual SatO₂ ≥92 % salvo metas específicas), soporte hídrico cauteloso (evitando sobrecarga/edema pulmonar; NPO si hay distrés severo o riesgo de aspiración) y antibióticos IV empíricos según edad y cobertura sospechada (p. ej., ampicilina + aminoglucósido/gentamicina en &lt;2 meses; ampicilina/penicilina o ceftriaxona en ≥2 meses según vacunación/resistencia; cobertura anti-<i>S. aureus</i> como oxacilina o vancomicina si hay necrosis o empiema).</li>
      </ul>

      <table>
        <thead>
          <tr>
            <th>Medicamento</th>
            <th>Vía</th>
            <th>Indicación</th>
            <th>Dosis pediátrica de referencia</th>
            <th>Frecuencia / Duración</th>
            <th>Observaciones</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Paracetamol / Acetaminofén</b></td>
            <td>VO / Rectal</td>
            <td>Fiebre o malestar</td>
            <td>10–15 mg/kg/dosis</td>
            <td>Cada 6 h (PRN)</td>
            <td>Respetar dosis máxima diaria según peso/edad</td>
          </tr>
          <tr>
            <td><b>Amoxicilina</b></td>
            <td>VO</td>
            <td>Neumonía no grave (2 m–4 a)</td>
            <td>80–90 mg/kg/día</td>
            <td>Dividida c/8–12 h (3–5 días)</td>
            <td>Control obligatorio a las 48–72 h</td>
          </tr>
          <tr>
            <td><b>Azitromicina</b></td>
            <td>VO</td>
            <td>Alternativa macrólida</td>
            <td>Día 1: 10 mg/kg; Días 2–5: 5 mg/kg/día</td>
            <td>1 vez/día (5 días)</td>
            <td>Verificar QT/interacciones</td>
          </tr>
          <tr>
            <td><b>Claritromicina</b></td>
            <td>VO</td>
            <td>Alternativa macrólida</td>
            <td>~15 mg/kg/día</td>
            <td>Dividida c/12 h (5–10 días)</td>
            <td>Ajustar según presentación/guía</td>
          </tr>
          <tr>
            <td><b>Ampicilina (pre-traslado)</b></td>
            <td>IM / IV</td>
            <td>Dosis inicial antes de referencia</td>
            <td>50 mg/kg</td>
            <td>Dosis única previa al traslado</td>
            <td>No retrasar reanimación ni traslado</td>
          </tr>
          <tr>
            <td><b>Ceftriaxona (pre-traslado)</b></td>
            <td>IM / IV</td>
            <td>Dosis inicial antes de referencia</td>
            <td>50–80 mg/kg</td>
            <td>Dosis única previa al traslado</td>
            <td>No mezclar con soluciones con calcio</td>
          </tr>
          <tr>
            <td><b>Ampicilina (&lt;2 meses)</b></td>
            <td>IV</td>
            <td>Empírico hospitalario</td>
            <td>100–200 mg/kg/día</td>
            <td>Dividida según edad/protocolo</td>
            <td>Asociar aminoglucósido</td>
          </tr>
          <tr>
            <td><b>Amikacina</b></td>
            <td>IV</td>
            <td>Cobertura gramnegativa (&lt;2 m)</td>
            <td>15 mg/kg/día</td>
            <td>Según protocolo/función renal</td>
            <td>Vigilar función renal y ototoxicidad</td>
          </tr>
          <tr>
            <td><b>Gentamicina</b></td>
            <td>IV</td>
            <td>Alternativa (&lt;2 meses)</td>
            <td>~5–7,5 mg/kg/día (según edad)</td>
            <td>Según protocolo local</td>
            <td>Ajustar en prematuridad/falla renal</td>
          </tr>
          <tr>
            <td><b>Ampicilina (≥2 meses)</b></td>
            <td>IV</td>
            <td>Neumonía grave (vacunación al día)</td>
            <td>150–200 mg/kg/día</td>
            <td>Cada 6 h</td>
            <td>Rotar a VO al mejorar y tolerar</td>
          </tr>
          <tr>
            <td><b>Penicilina cristalina</b></td>
            <td>IV</td>
            <td>Neumonía grave (esquema al día)</td>
            <td>200 000 UI/kg/día</td>
            <td>Cada 4–6 h</td>
            <td>Descartar alergia a betalactámicos</td>
          </tr>
          <tr>
            <td><b>Ceftriaxona (hospitalaria)</b></td>
            <td>IV</td>
            <td>Neumonía grave (no vacunado / resistencia)</td>
            <td>50–80 mg/kg/día</td>
            <td>Cada 12–24 h</td>
            <td>Valorar cobertura adicional si hay empiema</td>
          </tr>
          <tr>
            <td><b>Oxacilina</b></td>
            <td>IV</td>
            <td>Sospecha <i>S. aureus</i> (no MRSA)</td>
            <td>200 mg/kg/día</td>
            <td>Dividida c/6 h</td>
            <td>Valorar vancomicina si hay MRSA</td>
          </tr>
          <tr>
            <td><b>Vancomicina</b></td>
            <td>IV</td>
            <td>Sospecha <i>S. aureus</i> resistente / grave</td>
            <td>40–60 mg/kg/día</td>
            <td>Dividida c/6–8 h</td>
            <td>Guiar por niveles/AUC y función renal</td>
          </tr>
        </tbody>
      </table>
    `
  },
  'ped-12': {
    title: 'Enfermedades eruptivas de la infancia',
    html: `
      <p>Las <b>enfermedades eruptivas de la infancia</b> (o exantemáticas de la infancia) son un grupo de procesos infecciosos —en su mayoría virales, aunque también bacterianos o mediados por toxinas— que cursan con exantema (erupción cutánea), con frecuencia acompañado de fiebre, compromiso mucoso o síntomas sistémicos. Históricamente se ordenaron de forma numérica (de la 1.ª a la 6.ª enfermedad), pero hoy su abordaje prioriza la etiología, la morfología lesional y el estado vacunal.</p>
      <p>Las entidades se clasifican en virales clásicas y exantemáticas (sarampión, rubéola, varicela, exantema súbito, eritema infeccioso y mononucleosis infecciosa) y bacteriana mediada por toxinas (fiebre escarlatina).</p>

      <h4>Epidemiología en Venezuela</h4>
      <p>A nivel nacional, la vigilancia de enfermedades inmunoprevenibles y febriles eruptivas depende del Ministerio del Poder Popular para la Salud (MPPS, fichas y boletines EPI-12) y de la coordinación regional con la OPS/OMS. En el caso del sarampión, Venezuela perdió su estatus de eliminación tras el brote iniciado en 2017, restableció transmisión endémica en 2018, la interrumpió en agosto de 2019 (SE 33, tras 7 054 casos confirmados y 80 defunciones acumuladas en la serie reportada) y obtuvo la reverificación de eliminación en 2023. Para rubéola y síndrome de rubéola congénita, la circulación autóctona se mantiene bajo vigilancia estricta de casos febriles eruptivos.</p>

      <h4>Agentes etiológicos y patogenia</h4>
      <table>
        <thead>
          <tr>
            <th>Enfermedad</th>
            <th>Agente etiológico</th>
            <th>Mecanismo patogénico principal</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Sarampión</b></td>
            <td>Virus del sarampión (<i>Morbillivirus</i>, ARN)</td>
            <td>Entrada respiratoria, replicación linfoide, viremia primaria y secundaria, inmunosupresión transitoria y vasculitis o daño epitelial.</td>
          </tr>
          <tr>
            <td><b>Rubéola</b></td>
            <td>Virus de la rubéola (<i>Rubivirus</i>, ARN)</td>
            <td>Replica en nasofaringe y ganglios regionales; viremia con vasculitis leve y riesgo transplacentario en gestantes.</td>
          </tr>
          <tr>
            <td><b>Varicela</b></td>
            <td>Virus varicela-zóster (VVZ, herpesvirus ADN)</td>
            <td>Inoculación respiratoria o conjuntival, viremia con tropismo cutáneo (balonización y vesiculación intraepidérmica) y latencia ganglionar.</td>
          </tr>
          <tr>
            <td><b>Exantema súbito</b></td>
            <td>Herpesvirus humano 6 (HHV-6; menos HHV-7)</td>
            <td>Transmisión respiratoria o salival en lactantes; viremia febril que aclara al aparecer el exantema por respuesta inmune.</td>
          </tr>
          <tr>
            <td><b>Eritema infeccioso</b></td>
            <td>Parvovirus B19 (ADN)</td>
            <td>Tropismo por precursores eritroides medulares; fase exantemática mediada por complejos inmunes (riesgo de aplasia o hidrops fetal).</td>
          </tr>
          <tr>
            <td><b>Fiebre escarlatina</b></td>
            <td><i>Streptococcus pyogenes</i> (exotoxinas pirógenas/eritrogénicas)</td>
            <td>Faringoamigdalitis o infección cutánea con liberación de toxinas que causan eritema difuso y descamación.</td>
          </tr>
          <tr>
            <td><b>Mononucleosis</b></td>
            <td>Virus de Epstein-Barr (VEB, HHV-4)</td>
            <td>Infección de epitelio faríngeo y linfocitos B; intensa respuesta de linfocitos T citotóxicos (exantema favorecido por aminopenicilinas).</td>
          </tr>
        </tbody>
      </table>

      <h4>Manifestaciones clínicas compartidas</h4>
      <p>La fiebre, el malestar general y algún grado de exantema cutáneo aparecen en casi todas estas entidades, por lo que no sirven por sí solos para diferenciarlas. Asimismo, las adenopatías cervicales y la odinofagia o faringitis son frecuentes en rubéola, escarlatina y mononucleosis, mientras que las sobreinfecciones bacterianas secundarias o el compromiso neurológico son complicaciones transversales que hay que vigilar.</p>

      <h4>Sarampión</h4>
      <ul>
        <li><b>Síntomas y evolución:</b> pródromo de 3–5 días con fiebre alta (39–40 °C), tos seca, coriza, conjuntivitis con fotofobia y <b>manchas de Koplik</b> en mucosa yugal. El exantema es maculopapular eritematoso, morbiliforme (confluente), de inicio retroauricular o frontal con progresión cefalocaudal; dura ~5–6 días y deja descamación fina pardusca. Puede complicarse con otitis media, neumonía, laringotraqueobronquitis, diarrea, encefalitis o panencefalitis esclerosante subaguda.</li>
        <li><b>Diagnóstico:</b> sospecha clínico-epidemiológica ante fiebre, exantema maculopapular y al menos una de las <b>«3 C»</b> (tos, coriza, conjuntivitis) con vacunación incompleta o nexo. Confirmación por IgM específica en suero (idealmente entre los días 4 y 28 del exantema) y RT-PCR o aislamiento viral en hisopado faríngeo/nasofaríngeo u orina; el hemograma suele mostrar leucopenia con linfopenia.</li>
      </ul>

      <h4>Rubéola</h4>
      <ul>
        <li><b>Síntomas y evolución:</b> pródromo leve o ausente en niños (con posibles artralgias en mayores). Exantema maculopapular rosado, más tenue y menos confluente que el del sarampión, con diseminación cefalocaudal rápida que aclara en ~3 días. Destacan las adenopatías dolorosas retroauriculares, cervicales posteriores y suboccipitales, y a veces <b>manchas de Forchheimer</b> en paladar blando.</li>
        <li><b>Diagnóstico:</b> difícil de precisar solo por la clínica, por lo que pesa el estado vacunal y el contexto gestacional. Se confirma con IgM anti-rubéola (o seroconversión/aumento de IgG en muestras pareadas) y RT-PCR en exudado nasofaríngeo u orina.</li>
      </ul>

      <h4>Varicela</h4>
      <ul>
        <li><b>Síntomas y evolución:</b> fiebre moderada, malestar y cefalea, a veces simultáneos al brote. Exantema muy pruriginoso de distribución centrípeta (tronco, cuero cabelludo y mucosas) con polimorfismo lesional en distintos estadios simultáneos (mácula, pápula, vesícula en <b>«gota de rocío sobre pétalo de rosa»</b>, pústula y costra). Entre sus complicaciones figuran sobreinfección cutánea, ataxia cerebelosa, neumonía, encefalitis y síndrome de Reye si se usa aspirina.</li>
        <li><b>Diagnóstico:</b> habitualmente clínico en cuadros típicos. En casos atípicos, graves o inmunocomprometidos se indica PCR de líquido vesicular o raspado de base de lesión.</li>
      </ul>

      <h4>Exantema súbito (roséola infantil / 6.ª enfermedad)</h4>
      <ul>
        <li><b>Síntomas y evolución:</b> en lactantes de 6–24 meses produce fiebre alta súbita (39–40,5 °C) de 3–5 días con buen estado general relativo (riesgo de convulsión febril) y ocasionales <b>manchas de Nagayama</b>. Al ceder bruscamente la fiebre aparece un exantema rosado, maculopapular o morbiliforme, no pruriginoso, en tronco, de duración fugaz (1–2 días).</li>
        <li><b>Diagnóstico:</b> orientado por la secuencia clínica de fiebre alta seguida de exantema al defervescer. Los estudios de laboratorio no suelen ser necesarios; puede verse leucopenia con linfocitosis relativa, reservando PCR o serología de HHV-6 para inmunocomprometidos o cuadros atípicos.</li>
      </ul>

      <h4>Eritema infeccioso (megaloeritema / 5.ª enfermedad)</h4>
      <ul>
        <li><b>Síntomas y evolución:</b> comienza con eritema malar intenso (<b>«mejillas abofeteadas»</b>) y palidez peribucal, seguido 1–4 días después por un exantema maculopapular con aclaramiento central en patrón reticular o en encaje en tronco y extremidades. Puede reaparecer de forma transitoria ante calor, sol, ejercicio o estrés, y en mayores asociar artralgias.</li>
        <li><b>Diagnóstico:</b> principalmente clínico por el patrón facial y reticular. En gestantes, crisis aplásica o anemia crónica se solicitan IgM e IgG anti-parvovirus B19, PCR viral en sangre y hemograma (buscando reticulocitopenia).</li>
      </ul>

      <h4>Fiebre escarlatina (escarlatina estreptocócica)</h4>
      <ul>
        <li><b>Síntomas y evolución:</b> fiebre alta, odinofagia o faringoamigdalitis, cefalea, vómitos y adenopatías cervicales anteriores sin tos ni coriza prominentes. El exantema es micropapular difuso y áspero (<b>«papel de lija»</b>), con <b>líneas de Pastia</b> en pliegues, <b>triángulo de Filatov</b>, <b>lengua aframbuesada</b> y descamación laminar tardía en yemas, palmas y plantas.</li>
        <li><b>Diagnóstico:</b> prueba rápida de antígeno estreptocócico (RADT) o cultivo faríngeo para confirmar <i>S. pyogenes</i> (cultivo si RADT es negativa en niños). El hemograma y los reactantes (leucocitosis con neutrofilia, PCR/VSG) son de apoyo y no sustituyen la prueba microbiológica.</li>
      </ul>

      <h4>Mononucleosis infecciosa</h4>
      <ul>
        <li><b>Síntomas y evolución:</b> fiebre prolongada, faringitis exudativa, adenopatías (sobre todo cervicales posteriores) y fatiga intensa, junto con edema palpebral, petequias palatinas y hepatoesplenomegalia (riesgo de rotura esplénica ante trauma). El exantema es variable y se desencadena con frecuencia tras amoxicilina o ampicilina.</li>
        <li><b>Diagnóstico:</b> hemograma con linfocitosis y más de 10 % de linfocitos atípicos, con elevación leve de transaminasas. En pediatría, los anticuerpos heterófilos tienen baja sensibilidad en menores de 4 años, por lo que se prefiere el perfil VEB (VCA IgM e IgG positivas con EBNA negativa en infección aguda).</li>
      </ul>

      <h4>Hallazgos paraclínicos diagnósticos</h4>
      <p>De forma transversal, la confirmación microbiológica o serológica se reserva para vigilancia epidemiológica obligatoria (sarampión y rubéola), cuadros atípicos, pacientes inmunocomprometidos, embarazadas expuestas o sospecha de complicaciones. El hemograma orienta hacia patrón viral (leucopenia/linfocitosis o linfocitos atípicos) o bacteriano (leucocitosis con neutrofilia), mientras que los frotis, cultivos y pruebas moleculares permiten aislar el agente causal cuando la clínica no es concluyente.</p>

      <h4>Diagnósticos diferenciales (entre EEI y con otras erupciones)</h4>
      <p>Entre las propias EEI, distinguir sarampión de rubéola exige valorar la intensidad del pródromo catarral y la fiebre; frente a escarlatina, la textura rugosa y el foco faríngeo estreptocócico ayudan a separarla; frente a exantema súbito, la defervescencia al aparecer el brote es clave.</p>
      <p>Frente a otras enfermedades eruptivas, deben considerarse enterovirus (incluida enfermedad mano-pie-boca), arbovirosis endémicas en Venezuela (dengue, chikungunya, Zika), exantemas medicamentosos (farmacodermias), urticaria, enfermedad de Kawasaki (fiebre prolongada, conjuntivitis no exudativa, cambios labiales o linguales, exantema polimorfo), síndrome de shock tóxico y, de forma prioritaria por urgencia vital, meningococemia o sepsis ante petequias o púrpura que no blanquean a la vitropresión.</p>

      <h4>Tratamiento: general y específico</h4>
      <p><b>Tratamiento general:</b> hidratación adecuada y control sintomático de la fiebre (paracetamol/acetaminofén en rangos pediátricos; evitar salicilatos en niños por riesgo de síndrome de Reye). Higiene cutánea, aislamiento respiratorio o de contacto según el agente y notificación obligatoria ante sospecha de sarampión o rubéola.</p>
      <p><b>Tratamiento específico (por entidad):</b></p>
      <ul>
        <li><b>Sarampión:</b> soporte y vitamina A oral (ver tabla). Tratar sobreinfecciones bacterianas según foco.</li>
        <li><b>Rubéola y exantema súbito:</b> manejo sintomático y de soporte; sin antiviral de rutina.</li>
        <li><b>Eritema infeccioso:</b> soporte en inmunocompetentes; transfusión o inmunoglobulina intravenosa solo en crisis aplásica o anemia persistente.</li>
        <li><b>Varicela:</b> cuidados locales y control del prurito; si está indicado antiviral en grupos de riesgo o formas graves, aciclovir oral o IV (ver tabla).</li>
        <li><b>Fiebre escarlatina:</b> primera línea amoxicilina oral o penicilina V oral; alternativa IM penicilina benzatínica; en alergia a penicilina, cefalexina (sin anafilaxia), azitromicina o claritromicina (ver tabla).</li>
        <li><b>Mononucleosis infecciosa:</b> reposo, analgesia y evitar amoxicilina/ampicilina; corticoides sistémicos solo si hay obstrucción aérea o citopenias graves.</li>
      </ul>

      <table>
        <thead>
          <tr>
            <th>Entidad</th>
            <th>Fármaco / Esquema de referencia</th>
            <th>Vía y pauta orientativa</th>
            <th>Duración / Precaución</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Sarampión</b></td>
            <td>Vitamina A</td>
            <td>VO: 50 000 UI (&lt;6 m), 100 000 UI (6–11 m), 200 000 UI (≥12 m)</td>
            <td>1 vez/día × 2 días; evitar toxicidad</td>
          </tr>
          <tr>
            <td><b>Varicela</b></td>
            <td>Aciclovir</td>
            <td>VO 20 mg/kg c/6 h (máx. 800 mg) o IV 10 mg/kg c/8 h</td>
            <td>5–7 d VO (indicada); 7–10 d IV (inmunocomprometidos)</td>
          </tr>
          <tr>
            <td><b>Escarlatina</b></td>
            <td>Amoxicilina / Penicilina V</td>
            <td>VO: amoxicilina 50 mg/kg/día (1–2 tomas)</td>
            <td>10 días (erradicación estreptocócica)</td>
          </tr>
          <tr>
            <td><b>Escarlatina (alergia)</b></td>
            <td>Azitromicina / Claritromicina</td>
            <td>VO según esquema de guía (o cefalexina si no anafilaxia)</td>
            <td>5 d azitromicina; 10 d claritromicina/cefalexina</td>
          </tr>
          <tr>
            <td><b>Mononucleosis</b></td>
            <td>Corticosteroides (solo si complicación)</td>
            <td>Reservados a obstrucción aérea o citopenias graves</td>
            <td>No de rutina; evitar aminopenicilinas</td>
          </tr>
        </tbody>
      </table>
    `
  },

  'ped-13': {
    title: 'Difteria, tétanos, poliomielitis, tos ferina y parotiditis',
    html: `
      <h3>DIFTERIA</h3>
      <p>La difteria es una enfermedad infecciosa causada por la bacteria Corynebacterium diphtheria, que infecta principalmente la garganta y las vías respiratorias superiores, y produce una toxina que afecta a otros órganos. La enfermedad tiene un inicio agudo y las principales características son dolor de garganta, fiebre baja y glándulas inflamadas en el cuello, y la toxina puede, en casos graves, causar miocarditis o neuropatía periférica. La toxina difteria hace que una membrana de tejido muerto se acumule sobre la garganta y las amígdalas, dificultando la respiración y la deglución. La enfermedad se transmite a través del contacto físico directo o de la inhalación de las secreciones aerosolizadas por tos o estornudos de individuos infectados.</p>

      <h4>Agentes etiológicos</h4>
      <p>Las corinebacterias son bacilos grampositivos aerobios, no encapsulados, no formadores de esporas, principalmente no móviles y pleomórficos.</p>
      <ul>
        <li><b>Especies principales y transmisión</b>
          <ul>
            <li><b>Corynebacterium diphtheriae:</b> es, con diferencia, el agente aislado con mayor frecuencia en la difteria.</li>
            <li><b>C. ulcerans toxigénica:</b> puede causar mastitis en el ganado e infecciones respiratorias en animales, y transmitirse al ser humano por contacto estrecho con secreciones. Produce cuadros cutáneos y respiratorios clínicamente indistinguibles de la difteria. La transmisión persona a persona es posible, aunque no está bien establecida.</li>
          </ul>
        </li>
        <li><b>Aislamiento y diferenciación</b>
          <ul>
            <li><b>Medios selectivos:</b> agar sangre con cistina-telurito (corregido de concistina-telurito) o agar Tinsdale. Inhiben microorganismos competidores; al reducirse por C. diphtheriae, generan colonias negro/grisáceas.</li>
            <li><b>Diferenciación entre especies:</b> se apoya en la actividad de la ureasa (C. ulcerans es ureasa positiva).</li>
            <li><b>Biotipos asociados a difteria:</b> mitis, intermedius, belfanti y gravis, diferenciados por morfología colonial, hemólisis y reacciones de fermentación.</li>
          </ul>
        </li>
        <li><b>Toxigenicidad y diagnóstico</b>
          <ul>
            <li><b>Origen de la toxina:</b> la capacidad de C. diphtheriae o C. ulcerans para producir toxina diftérica proviene de la adquisición de un corinebacteriófago lisogénico que codifica el gen de la toxina.</li>
            <li><b>Confirmación:</b> test de Elek modificado (inmunoprecipitación en agar), solo o combinado con PCR para detectar el gen de la toxina.</li>
          </ul>
        </li>
      </ul>

      <h4>FISIOPATOLOGÍA Y PATOGENIA</h4>
      <p>Tanto las cepas toxigénicas como las no toxigénicas de C. diphtheriaecausan infecciones cutáneas y de las mucosas y, en raras ocasiones, pueden provocar enfermedades invasivas, como endocarditis y bacteriemia. El organismo suele permanecer en las capas superficiales de las lesiones cutáneas o de la mucosa de las vías respiratorias, induciendo una reacción inflamatoria local. La principal virulencia del organismo reside en su capacidad para producir una potente exotoxina polipeptídica, la toxina diftérica, que inhibe la síntesis proteica y provoca la necrosis tisular local y la consiguiente respuesta inflamatoria local. Durante los primeros días de infección respiratoria (normalmente en la faringe), se crea un denso coágulo necrótico de microorganismos, células epiteliales,fibrina, leucocitos y eritrocitos, inicialmente de color blanco y que progresa hasta que se convierte en una pseudomembrana adherente gris-marrón con aspecto de cuero (diphtheria significa «cuero» en griego). Retirar dicha membrana es difícil, y bajo ella se observa una submucosa sangrante y edematosa. La parálisis del paladar y de la hipofaringe es un efecto local precoz de la toxina diftérica. La absorción de la toxina puede dar lugar a manifestaciones sistémicas: necrosis de los túbulos renales, trombocitopenia, miocardiopatía y desmielinización. Dado que estas dos últimas complicaciones pueden aparecer entre 2 y 10 semanas después de la infección mucocutánea, se sospecha que en algunos casos la fisiopatología está mediada inmunológicamente.</p>
      <p>El gen tox, que codifica la exotoxina, se introduce en las cepas de C. diphtheríae mediante un bacteriófago lisogénico(¡3-fago). Son necesarios dos pasos para que se secrete el producto activo del gen: escisión proteolítica de la secuencia adelantada de la proteína tox durante la secreción desde la pared bacteriana. 2) escisión de la molécula de la toxina en dos polipéptidos (A y B) que permanecen unidos mediante un enlace disulfuro. Existen tres regiones funcionales en la molécula de toxina, una región de unión al receptor, una región de translocación en la subunidad B y una región catalítica en la subunidad A. El receptor de la toxina es el factor de crecimiento epidérmico de unión a la heparina, que está presente en la superficie de muchas células eucariotas, fundamentalmente en el corazón y en las células nerviosas; su presencia explica los síntomas cardíacos y neurológicos que se observan en los pacientes con difteria grave. La región de la translocación se inserta en la membrana endosomal y facilita el movimiento de la región catalítica hacia el citosol tras la unión de la toxina a la célula del organismo anfitrión. La subunidad A finaliza entonces la síntesis de proteínas de dicha célula al inactivar el factor de elongación 2 (EF-2), un factor necesario para el movimiento de las nuevas cadenas peptídicas que se están formando en los ribosomas. Debido a que el recambio de EF-2 es muy lento y a que sólo existe alrededor de una molécula por ribosoma en cada célula, se ha estimado que una única molécula de exotoxina puede inactivar todo el contenido de EF-2 en una célula para interrumpir por completo la síntesis de proteínas en la célula del organismo anfitrión. La síntesis de la toxina está regulada por un elemento codificado en un cromosoma, el represor de la toxina diftérica (DTxR). Esta proteína, que se activa en presencia de concentraciones elevadas de hierro, se puede unir al operador del gen de la toxina y evitar la producción de la misma.</p>

      <h4>MANIFESTACIONES CLÍNICAS</h4>
      <p>Las manifestaciones de la infección por C. diphtheriae dependen de la localización anatómica de la lesión, del estado inmunitario del huésped y de la producción y la distribución sistémica de la toxina. Aunque el 98% de las infecciones se producen en las vías respiratorias, otras localizaciones incluyen la mucosa cutánea, conjuntival, auricular y vaginal.</p>
      <ul>
        <li><b>Difería en vías respiratirias:</b> La faringe o las amígdalas son la localización más frecuente de la infección en las vías respiratorias (75-94%), seguida de la laringe (25%). Aunque tradicionalmente se ha considerado que el periodo de incubación es de 2 a 5 días (intervalo de 1 a 10 días), los nuevos datos sugieren que la mediana de tiempo desde la infección hasta el inicio de los síntomas prodrómicos es de solo 1,4 días. Se estima que el 80% de los casos sintomáticos no tratados evolucionan a difteria membranosa en una media de 2-3 días tras la aparición de los síntomas. En la difteria amigdalar y faríngea, el dolor de garganta es el síntoma precoz universal. Solo la mitad de los pacientes tienen fiebre, y menos presentan disfagia, ronquera, malestar general o cefalea. La inyección faríngea leve va seguida de la formación de una membrana amigdalar unilateral o bilateral, que puede extenderse hasta afectar a la úvula (lo que puede causar parálisis mediada por toxinas), el paladar blando, la orofaringe posterior, la hipofaringe o las áreas glóticas. El edema de tejidos blandos subyacente y las adenopatías pueden ofrecer un aspecto de cuello de toro. El grado de extensión local se correlaciona directamente con la postración profunda, el aspecto de cuello de toro y la mortalidad causada por el compromiso de las vías respiratorias o las complicaciones mediadas por toxinas. En los lactantes, la infección de las fosas nasales anteriores es más frecuente y provoca una rinitis serosanguinolenta, purulenta y erosiva con formación de membranas. Es característica la ulceración poco profunda de la nariz externa y del labio superior. Los pacientes con difteria laríngea corren un riesgo importante de asfixia debido al edema local de los tejidos blandos y a la obstrucción de las vías respiratorias por la membrana diftérica. Esta progresión de la obstrucción de las vías respiratorias en la infección laríngea en las 1-2 semanas siguientes al inicio de los síntomas es responsable del 60-65% de las muertes en general. El establecimiento de una vía respiratoria artificial y la resección de las pseudomembranas son medidas que salvan la vida, pero los problemas obstructivos posteriores son frecuentes y las complicaciones sistémicas tóxicas, inevitables.</li>
        <li><b>Difteria cutánea:</b> La difteria cutánea clásica es una infección indolente y no progresiva caracterizada por una úlcera superficial ectímica que no se cura, con una membrana gris-marrón. Las infecciones cutáneas diftéricas no siempre pueden diferenciarse del impétigo estreptocócico o estafilocócico y, con frecuencia, estas afecciones coexisten. En la mayoría de los casos, un proceso primario, como dermatosis, laceraciones, quemaduras, mordeduras o impétigo, es infectado secundariamente por C. diphtheriae. Las extremidades suelen estar más afectadas que el tronco o la cabeza. Son típicos el dolor, la inflamación, el eritema y el exudado. La hiperestesia o la hipoestesia local son raras. En una minoría de pacientes con difteria cutánea se produce colonización de las vías respiratorias o infección sintomática con complicaciones tóxicas.</li>
        <li><b>Infecciones en otras localizaciones:</b> C. diphtheriae puede causar infecciones mucocutáneas en otras localizaciones, como el oído (otitis externa), el ojo (conjuntivitis purulenta y ulcerosa) y el tracto genital (vulvovaginitis purulenta y ulcerosa). El contexto clínico, la ulceración, la formación de membranas y el sangrado submucoso ayudan a diferenciar la difteria de otras causas bacterianas y virales. Se han descrito casos raros de septicemia, que son casi siempre mortales. Se pueden producir casos esporádicos de endocarditis y, en varios países, ha habido casos agrupados en consumidores de drogas por vía parenteral; la puerta de entrada es probablemente la piel, y casi todas las cepas son no toxigénicas. También se han observado casos esporádicos de artritis piógena, sobre todo por cepas no toxigénicas, en adultos y en niños. Los difteroides aislados en localizaciones estériles no deben considerarse de forma rutinaria contaminantes sin un cuidadoso estudio del contexto clínico.</li>
      </ul>

      <h4>DIAGNÓSTICOS DIFERENCIALES</h4>
      <ul>
        <li>faringitis exudativa por streptococcus pyogenes</li>
        <li>el virus de Epstein-Barr</li>
        <li>síndrome de Lemierre</li>
        <li>epiglotitis bacteriana</li>
        <li>laringotraqueobronquitis vírica grave</li>
        <li>traqueítis estafilocócica o estreptocócica</li>
      </ul>

      <h4>Laboratorios</h4>
      <ul>
        <li>Prueba de elek</li>
        <li>PCR</li>
        <li>Cultivo</li>
        <li>Hematologia Completa</li>
        <li>Electrolitos sericos</li>
      </ul>

      <h4>TRATAMIENTO</h4>
      <p>El tratamiento antibiótico se indica para interrumpir laproducción de toxina, tratar la infecciólocalizada y prevenir la transmisión del microorganismo a las personas cercanas. Aunque C. diphtheriae suele ser sensible a varios agentes in vitro, incluidas la penicilinas, la eritromicina, la clindamicina, la rifampicina y la tetraciclina, solo se recomienda la eritromicina o la penicilina para el tratamiento. La eritromicina es ligeramente superior a la penicilina para la erradicación de la portación nasofaríngea. La resistencia a la eritromicina es frecuente en poblaciones en las que el fármaco se ha utilizado ampliamente, y también se han notificado casos de resistencia a la penicilina. El tratamiento adecuado es eritromicina (40-50 mg/kg/día divididos cada 6 horas por vía oral [v.o.] o intravenosa [i.v.]; máximo 2 g/día), penicilina G cristalina acuosa (150.000- 250.000 unidades/kg/día divididas cada 6 h por vía i.v. o intramuscular [i.m.], hasta 2-3 millones de unidades/día), o penicilina procaína (300.000 unidades cada 12 h por vía i.m. para los que pesen ≤10 kg; 600.000 unidades cada 12 h por vía i.m. para los que pesen >10 kg) durante 14 días. Una vez tolerados los medicamentos orales, puede utilizarse eritromicina oral (v. dosificación anteriormente) o penicilina V (50 mg/kg/día, divididos cada 6 h, máximo 2 g al día) durante el resto del tratamiento. El tratamiento antibiótico no sustituye a la terapia con antitoxina. Algunos pacientes con difteria cutánea han sido tratados durante 7- 10 días. La eliminación del organismo debe documentarse mediante resultados negativos de al menos dos cultivos sucesivos de muestras de nariz y garganta (o piel) obtenidas con un intervalo de al menos 24 horas, recogidas 24 horas después de finalizar el tratamiento antimicrobiano. El tratamiento con eritromicina debe repetirse si en alguno de los cultivos aparece C. diphtheriae. Los individuos no tratados con antibióticos, incluidos aquellos con infección sintomática o asintomática, permanecen colonizados por C. diphtheriae durante una media de 18,5 días, con un 5% que permanece colonizado más de 48 días. Con tratamiento antibiótico, eliminan la colonización por C. diphtheriae en una media de 5,2 días, reduciendo la duración de la infecciosidad en 2 semanas.</p>

      <h4>PREVENCIÓN</h4>
      <p>la difteria en los niños se basa en el esquema gratuito del Programa Ampliado de Inmunizaciones (PAI) del Ministerio del Poder Popular para la Salud (MPPS), disponible en ambulatorios y hospitales públicos. Este contempla la aplicación de la vacuna pentavalente (difteria, tétanos, tos ferina, Haemophilus influenzae tipo b y hepatitis B) en tres dosis a los 2, 4 y 6 meses de edad, seguida de un refuerzo a los 18 meses (pentavalente o DPT) y otro refuerzo con DPT entre los 4 y 6 años antes del ingreso escolar. Posteriormente, en la adolescencia se recomienda un refuerzo (preferiblemente con dTpa a los 11–12 años según la Sociedad Venezolana de Puericultura y Pediatría, o Td en el esquema PAI) y luego cada 10 años; además, si un niño tiene el esquema atrasado, no se reinicia desde cero, sino que se aplica un esquema de alcance según su edad.</p>

      <h3>TÉTANOS</h3>
      <p>El tétanos es una enfermedad grave que se contrae al exponerse a las esporas de la bacteria Clostridium tetani (C. tetani), que vive en el suelo, la saliva, el polvo y el estiércol. La bacteria puede entrar en el cuerpo a través de cortes profundos, heridas o quemaduras que afectan al sistema nervioso. La infección provoca contracciones musculares dolorosas, especialmente en los músculos de la mandíbula y el cuello, y se conoce comúnmente como «trismo».</p>

      <h4>Etiología</h4>
      <p>C. tetani es un bacilo esporulador móvil de gran tamaño (0,5 a 1,7 x 2,1 a 18,1 (mm). El microorganismo produce esporas terminales redondeadas que le dan el aspecto de una baqueta tiene dificultades para crecer debido a su gran sensibilidad a la toxicidad del oxígeno y, cuando se detecta su desarrollo en medios de agar, aparece generalmente formando una película sobre la superficie de los mismos en lugar de colonias discretas. Las bacterias tienen actividad proteolítica, aunque son incapaces de fermentar hidratos de carbono.</p>

      <h4>FISIOPATOLOGÍA Y PATOGENIA</h4>
      <p>El tétanos se desarrolla típicamente cuando las esporas (introducidas por una lesión traumática) germinan, se multiplican y sintetizan toxina tetánica. El gen de la toxina se encuentra en un plásmido y esta se produce únicamente por la célula vegetativa, no por la espora, siendo liberada tras la fase de replicación vegetativa bajo condiciones anaerobias. Una herida infectada con un potencial de oxidorreducción muy bajo proporciona, por tanto, un ambiente ideal para la transición de la espora al estado de crecimiento vegetativo. Tras la muerte y lisis de las bacterias vegetativas, se libera la tetanospasmina (cuya función para los clostridios en el suelo donde suelen encontrarse es desconocida). Dado que *C. tetani* no es un microorganismo invasivo, sus células vegetativas productoras de toxina permanecen en el lugar de penetración de la herida, la cual puede mostrar cambios inflamatorios locales y una flora bacteriana mixta.</p>
      <p>La toxina tetánica es una proteína simple de 150 kDa formada por una cadena pesada (100 kDa) y otra ligera (50 kDa) unidas por un enlace disulfuro único. La cadena pesada (cadena B) contiene los dominios de unión e internalización: se fija a los disialogangliósidos (GD2 y GD1b) en la membrana neuronal de la unión neuromuscular, mientras que su dominio de translocación facilita el movimiento de la proteína hacia el interior de la neurona. Tras penetrar en el nervio motor por endocitosis, la toxina pasa al citoplasma de la motoneurona α por transporte axónico retrógrado facilitado por dineínas (con una velocidad registrada de 3,4 mm/h en el nervio ciático), hasta abandonar la motoneurona en la médula espinal y penetrar en las interneuronas medulares inhibitorias vecinas.</p>
      <p>La enorme potencia de la toxina tetánica es de naturaleza enzimática: su cadena ligera de 50 kDa (cadena A) es una endoproteasa que contiene zinc y cuyo sustrato es la sinaptobrevina, una proteína esencial del complejo de acoplamiento que permite la fusión de la vesícula sináptica con la membrana neuronal terminal. Incluso a dosis bajas, la escisión de la sinaptobrevina inhibe la exocitosis de los neurotransmisores glicina y ácido γ-aminobutírico (GABA) en las interneuronas inhibidoras. Al bloquear la inhibición normal de los músculos antagonistas de la cual dependen los movimientos voluntarios coordinados, los músculos afectados experimentan una contracción máxima (aspecto que dio origen al término *trismo*). Además, la neurotransmisión en las uniones neuromusculares del sistema nervioso autónomo también se vuelve inestable, desencadenando una «tormenta autonómica».</p>

      <h4>MANIFESTACIONES CLÍNICAS</h4>
      <p>El tétanos se produce con mayor frecuencia de modo generalizado, pero también puede darse de modo localizado. El periodo de incubación suele ser de 2-14 días, pero puede prolongarse a varios meses después de la herida.</p>
      <p>El trismo (espasmo de los músculos maseteros o mandíbula encajada) es el primer síntoma en cerca de la mitad de los casos en el tétanos generalizado.</p>
      <p>Los síntomas iniciales son cefalea, inquietud e irritabilidad, seguidos a menudo por rigidez, dificultades para masticar, disfagia y espasmo muscular cervical.</p>
      <p>La denominada sonrisa sardónica del tétanos (risus sardonicus) se debe a espasmos intratables de los músculos faciales y bucales. Cuando la parálisis se extiende a los músculos del abdomen, la región lumbar, la cadera y el muslo, el paciente puede adoptar una postura arqueada de hiperextensión corporal extrema, u opistótonos, con la cabeza y los talones doblados hacia atrás y el cuerpo arqueado hacia delante.</p>
      <p>En casos graves, solo la cabeza y los talones del paciente tocan la superficie de apoyo Es frecuente la fiebre, que en ocasiones puede alcanzar los 40 °C, y está producida por la gran cantidad de energía metabólica que consumen los músculos espásticos. Los efectos neurovegetativos más destacados son: taquicardia, anomalías del ritmo cardiaco, hipertensión lábil, diaforesis y vasoconstricción cutánea. La parálisis tetánica suele acentuarse en la primera semana, se estabiliza en la segunda y mejora de forma gradual en las siguientes 4 semanas.</p>
      <ul>
        <li><b>Tétanos neonatal:</b> El tétanos generalizado del lactante, suele manifestarse a los 3-12 días del nacimiento. Se presenta en forma de una dificultad progresiva para alimentarse (para succionar y deglutir), hambre y llanto consiguientes. Son características la parálisis o disminución de los movimientos, la rigidez al tacto y los espasmos, con o sin opistótonos. El muñón umbilical, que es normalmente el portal de entrada para el microorganismo, puede retener restos de suciedad, excrementos, sangre coagulada o suero, o bien puede parecer relativamente normal.</li>
        <li><b>Tétanos localizados:</b> provoca espasmos dolorosos de los músculos vecinos a la zona herida y puede preceder a un tétanos generalizado. <b>Tétanos cefálico</b> es una forma poco frecuente de tétanos localizado que afecta a la musculatura bulbar y los nervios craneales (en particular el VII par craneal) como consecuencia de heridas o cuerpos extraños en la cabeza, las fosas nasales o la cara. También puede asociarse a una otitis media crónica. El tétanos cefálico se caracteriza por retracción palpebral, desvío de la mirada, trismo, sonrisa sardónica y parálisis espástica de la lengua y la musculatura faríngea, y puede parecerse a un accidente cerebrovascular.</li>
      </ul>

      <h4>DIAGNÓSTICO</h4>
      <p>El caso típico es el de un paciente no inmunizado que ha nacido o ha sufrido una herida en las 2 semanas precedentes, presenta trismo, disfagia, rigidez muscular generalizada y espasmos y conserva el sensorio.</p>
      <p>Los análisis de los estudios rutinarios de laboratorio suelen ser normales. Puede observarse una leucocitosis periférica a causa de una infección bacteriana secundaria de la herida o inducida por la tensión de los espasmos tetánicos mantenidos.</p>
      <p>El análisis del líquido cefalorraquídeo es normal, aunque las intensas contracciones musculares pueden elevar la presión intracraneal. Las enzimas musculares séricas (creatina cinasa, aldolasa) pueden estar elevadas.</p>
      <p>Ni el electroencefalograma ni el electromiograma registran un patrón característico, aunque la electromiografía puede mostrar una descarga continua en subunidades motoras y acortamiento, o ausencia del intervalo de silencio normalmente observado tras del potencial de acción. No se dispone fácilmente de un ensayo para determinar los niveles de antitoxinas, aunque un nivel de antitoxinas en suero de 0,01 UI/ml o mayor se considera generalmente protector y hace menos probable el diagnóstico de tetanos. C. tetani no es siempre visible en la tinción de Gram del material de la herida y solo se aísla en cultivo en aproximadamente el 30% de los casos.</p>
      <p>La prueba de la espátula es una prueba diagnóstica simple que consiste en tocar la orofaringe con una espátula o un depresor lingual. Normalmente esta maniobra provocará un reflejo nauseoso, ya que el paciente trata de expulsar la espátula (prueba negativa). Si hay tétanos, los pacientes desarrollan un espasmo reflejo de los músculos maseteros y muerden la espátula (prueba positiva). Se considera que esta maniobra diagnóstica a pie de cama tiene una alta sensibilidad y especificidad.</p>

      <h4>DIAGNÓSTICOS DIFERENCIALES</h4>
      <ul>
        <li>Absceso dental o periamigdalino: causan trismo por dolor e inflamación localizada, sin espasmos generalizados.</li>
        <li>Intoxicación por estricnina: muy similar, pero con relajación completa entre espasmos e inicio mucho más rápido.</li>
        <li>Distonías por fármacos (metoclopramida, antipsicóticos): espasmos faciales o cervicales que ceden rápido con anticolinérgicos (biperideno/difenhidramina).</li>
        <li>Meningitis / encefalitis: fiebre, rigidez de nuca y alteración de la conciencia (LCR alterado), sin trismo típico.</li>
        <li>Rabia: espasmos y disautonomía acompañados de hidrofobia/aerofobia y alteración mental.</li>
        <li>Hipocalcemia (tetania): espasmos carpopedales y signos de Chvostek/Trousseau; calcio sérico bajo.</li>
        <li>Síndrome neuroléptico maligno: rigidez e inestabilidad autonómica con fiebre alta, sensorio alterado y CPK elevada.</li>
      </ul>

      <h4>TRATAMIENTO</h4>
      <p>Para tratar el tétanos hay que erradicar C. tetani, corregir las condiciones de la herida que puedan favorecer su replicación anaerobia, neutralizar toda la toxina tetánica accesible, controlar las convulsiones y la respiración, prescribir medidas paliativas y de mantenimiento y, por último, prevenir las recidivas. A menudo hay que proceder a la resección y el desbridamiento quirúrgicos de la herida para eliminar los cuerpos extraños o el tejido desvitalizado que han creado las condiciones anaerobias para el desarrollo bacteriano necesarias para la replicación vegetativa. La cirugía se debe realizar sin demora, después de administrar inmunoglobulina antitetánica (IGT) humana y antibióticos.</p>
      <p>La toxina tetánica ya no se puede neutralizar con inmunoglobulina tetánica (IGT) cuando empieza a ascender por los axones hacia la médula espinal. Sin embargo, la IGT debe administrarse lo antes posible, con el objetivo de neutralizar la toxina que se difunde desde la herida hacia la circulación antes de que se pueda fijar a grupos musculares distantes.</p>
      <p>No se ha establecido la dosis óptima de IGT. La mayoría de los expertos consideran que una única inyección intramuscular (i.m.) de 500 unidades de IGT es suficiente para neutralizar la toxina tetánica sistémica; aunque algunos expertos han recomendado dosis de hasta 3.000-6.000 unidades, no parecen conferir mejores resultados. La infiltración de parte de la dosis de IGT en la herida ya no está recomendada por el Red Book Committee de la American Academy of Pediatrics, y la dosis completa puede administrarse i.m. Si no se dispone de IGT, puede considerarse el uso de inmunoglobulina humana intravenosa (a una dosis de 200- 400 mg/kg)</p>
      <p>El metronidazol oral (o intravenoso) (30 mg/kg/día administrados cada 6 horas; dosis máxima, 4 g/día) disminuye el número de formas vegetativas de C. tetani y se considera actualmente el antibiótico de elección. La penicilina G parenteral (100.000 U/kg/día administradas cada 4-6 horas, con un máximo diario de 12 millones de unidades) es una alternativa de tratamiento.</p>
      <p>Se recomienda un tratamiento antimicrobiano de una duración total de 7-10 días</p>

      <h4>PREVENCIÓN</h4>
      <p>El tétanos es una enfermedad total y fácilmente prevenible. Un título de anticuerpos séricos de ≥0,01 unidades/ml se considera protector.</p>
      <p>La inmunización activa debe comenzar en la lactancia con la vacuna combinada de toxoide diftérico, toxoide tetánico y tos ferina acelular (DTPa) a los 2, los 4, los 6 y los 15-18 meses de edad, y continuar con una dosis de recuerdo a los 4-6 años de edad (DTPa) y a los 11-12 años (Tdpa); posteriormente, a intervalos de 10 años durante el resto de la vida adulta con toxoide tetánico y diftérico reducido (Td). La recuperación del tétanos no confiere inmunidad protectora permanente, por lo que se recomienda la inmunización en aquellas personas que hayan sobrevivido a una infección documentada. La inmunización de las mujeres con toxoide tetánico previene el tétanos neonatal, y las mujeres embarazadas deben recibir una dosis de toxoides de difteria y tos ferina reducidos (Tdpa) en cada embarazo, preferiblemente entre las semanas 27 y 36 de la gestación.</p>

      <h3>POLIOMIELITIS</h3>
      <p>La poliomielitis, o comúnmente llamada polio, es una enfermedad altamente contagiosa ocasionada por el virus de la poliomielitis.</p>
      <p>Los poliovirus son virus ARN de cadena positiva sin cubierta que pertenecen a la familia Picornaviridae, del género Enterovirus, de la especie de enterovirus C e incluyen tres serotipos distintos desde el punto de vista antigénico (tipos 1, 2 y 3). Los poliovirus se diseminan desde el aparato digestivo hasta elsistema nervioso central (SNC), donde causan meningitis aséptica y poliomielitis o polio. Estos virus son extraordinariamente resistentes y conservan su infectividad durante varios días a temperatura ambiente.</p>
      <p>El ser humano es el único reservorio conocido de los poliovirus, que se diseminan por vía fecal-oral. Se han aislado poliovirus en las heces desde más de 2 semanas antes de la parálisis hasta varias semanas después del comienzo de los síntomas.</p>

      <h4>FISIOPATOLOGÍA Y PATOGENIA</h4>
      <p>Los poliovirus infectan las células mediante su adsorción al receptor del poliovirus (CD155) determinado genéticamente. El virus penetra en la célula, pierde su cubierta y libera ARN vírico. El ARN se traduce para producir proteínas responsables de la replicación del ARN, el cierre de la síntesis de proteínas de la célula huésped y la síntesis de los elementos estructurales que componen la cápside. Las partículas víricas maduras se producen al cabo de 6-8 horas y se liberan mediante lisis celular.</p>
      <p>Una vez que entran en contacto con el huésped, los poliovirus de tipo salvaje y los de la vacuna penetran a través del sistema gastrointestinal. Los estudios recientes en primates no humanos demuestran que los lugares principales de replicación están en las células epiteliales CD155+ que tapizan la mucosa del folículo amigdalino y del intestino delgado, así como los macrófagos o células dendríticas en el folículo amigdalino y los parches de Peyer. Se infectan los ganglios linfáticos regionales y se produce una viremia primaria al cabo de 2-3 días. El virus coloniza múltiples sitios, entre ellos el sistema reticuloendotelial, los depósitos de grasa parda y el músculo esquelético. Es probable que los poliovirus de tipo salvaje accedan al SNC por medio de los nervios periféricos. Las cepas de poliovirus vacunales no se replican en el SNC, lo que explica la seguridad de la vacuna viva atenuada</p>

      <h4>MANIFESTACIONES CLÍNICAS</h4>
      <p>Se suele considerar que el periodo de incubación de los poliovirus, desde el contacto hasta los síntomas clínicos iniciales, es de 8-12 días, con un intervalo de 5-35 días. Las infecciones por poliovirus de tipos alvaje pueden seguir varios modelos evolutivos: infección asintomática (que ocurre en el 90-95% de los casos y no produce enfermedad ni secuelas), poliomielitis abortiva, poliomielitis no paralítica o poliomielitis paralítica. La parálisis, si se produce, aparece 3-8 días después de los síntomas iniciales.</p>
      <p>Las manifestaciones clínicas de la polio paralítica provocada por las cepas del virus salvaje o de la vacuna son comparables, aunque no se conoce la incidencia de la poliomielitis abortiva y no paralítica en la poliomielitis asociada a la vacuna.</p>
      <ul>
        <li><b>Poliomielitis abortiva:</b> En alrededor del 5% de los pacientes se produce un síndrome inespecífico de tipo pseudogripal 1-2 semanas después de la infección, que se denomina poliomielitis abortiva. La fiebre, el malestar general, la anorexia y la cefalea son características notorias, y pueden existir dolor de garganta y dolor abdominal o muscular. Los vómitos aparecen de forma irregular. La enfermedad es breve (no más de 2-3 días). La exploración física puede resultar normal o revelar una faringitis inespecífica, dolor a la palpación abdominal o muscular y debilidad. La recuperación es completa y no se producen signos neurológicos ni secuelas.</li>
        <li><b>Poliomielitis no paralítica:</b> Alrededor del 1% de todos los pacientes infectados con el poliovirus de tipo salvaje presenta signos de la poliomielitis abortiva, como una cefalea más intensa, náuseas y vómitos, así como dolor y rigidez de nuca, el tronco y los miembros. Son frecuentes la parálisis transitoria de la vejiga y el estreñimiento. Alrededor de dos tercios de esos niños pasan por un breve interludio asintomático, entre la primera fase (enfermedad menor) y la segunda fase (enfermedad del SNC o enfermedad mayor). La rigidez de nuca y de columna proporciona la base para el diagnóstico de la poliomielitis no paralítica durante la segunda fase. En las primeras fases, los reflejos son normalmente activos y permanecen así a menos que sobrevenga una parálisis. Los cambios en los reflejos, ya sean aumentados o disminuidos, pueden preceder a la debilidad entre 12 y 24 horas. Los reflejos superficiales, cremastéricos y abdominales, y los de los músculos espinales y glúteos, suelen ser los primeros en disminuir. Estos últimos pueden desaparecer antes que los abdominales y los cremastéricos. En general, los cambios de los reflejos tendinosos profundos ocurren 8-24 horas después de la disminución de los superficiales e indican una parálisis inminente de las extremidades. Cuando esta se da no hay reflejos tendinosos. En la poliomielitis no se producen alteraciones sensitivas.</li>
        <li><b>Poliomielitis paralítica:</b> La poliomielitis paralítica se desarrolla en aproximadamente el 0,1% de las personas infectadas por el poliovirus, causando 3 síndromes clínicamente reconocibles que representan un continuo de infección diferenciado únicamente por las partes del SNC más gravemente afectadas. Se trata de:
          <ul>
            <li><b>La poliomielitis paralítica espinal:</b> Puede ser la segunda fase de una enfermedad bifásica, cuya primera fase corresponde a la poliomielitis abortiva. El paciente parece mejorar durante 2-5 días, pero a continuación aparecen cefalea intensa, fiebre y exacerbación de los síntomas sistémicos previos. Existe dolor muscular intenso y es posible que aparezcan anomalías sensitivas y motoras (p. ej., parestesias, hiperestesias, fasciculaciones y espasmos). En la exploración física, la distribución de la parálisis suele ser desigual. Puede haber una afectación de músculos únicos, múltiples o de grupos musculares. Al cabo de 1-2 días aparece parálisis o paresia flácida asimétrica. La afectación de una pierna es la más frecuente, seguida de la afectación de un brazo. En las extremidades suelen afectarse más las zonas proximales que las distales. Para detectar la debilidad muscular ligera, muchas veces es necesario aplicar una pequeña resistencia en oposición al grupo muscular que se explora. En este punto, la exploración puede revelar rigidez de nuca, hipersensibilidad muscular, reflejos tendinosos profundos inicialmente hiperactivos (durante un periodo breve), seguidos por abolición o disminución, y paresia o parálisis flácida. En la forma espinal existe debilidad de algunos músculos del cuello, el abdomen, el tronco, el diafragma, el tórax o las extremidades. La sensibilidad suele estar intacta; las anomalías sensitivas, si existen, sugieren una enfermedad distinta a la poliomielitis.</li>
            <li><b>2) La poliomielitis bulbar:</b> Puede aparecer como una entidad clínica aislada, sin afectación aparente de la médula espinal. Sin embargo, la infección es un proceso continuo, y la clasificación de la enfermedad como bulbar solo implica un predominio de las manifestaciones clínicas relacionadas con disfunción de los pares craneales y los centros bulbares. Las manifestaciones clínicas observadas en la poliomielitis bulbar con dificultad respiratoria (aparte de la parálisis de los músculos extraoculares, faciales y masticatorios) comprenden: 1) tono nasal de la voz o el llanto, causado por debilidad delpaladar y la faringe (se aprecia sobre todo al pronunciar palabras con consonantes oclusivas de articulación palatal o velar, como «cuco» o «coco») 2) incapacidad para deglutir con suavidad, lo que origina acumulación de saliva en la faringe e indica una inmovilidad parcial (para confirmar la inmovilidad, se sujeta la laringe suavemente y se pide al paciente que degluta) 3) acumulación de las secreciones faríngeas, lo que puede causar respiraciones irregulares, que aparecen interrumpidas y anómalas hasta el punto de producir la impresión falsa de debilidad intercostal o diafragmática 4)ausencia de tos efectiva, demostrada por esfuerzos constantes para aclararse la garganta 5) regurgitación nasal de saliva y líquidos, como resultado de la parálisis del paladar, con imposibilidad de separar la orofaringe de la nasofaringe durante la deglución 6) desviación del paladar, la úvula o la lengua; 7) afectación de los centros vitales en el bulbo, que se manifiesta por irregularidad de la frecuencia, la profundidad y el ritmo de la respiración, alteraciones cardiovasculares, entre ellas cambios de la presión arterial (en especial, hipertensión), enrojecimiento y moteado alternantes de la piel y arritmias cardiacas, así como variaciones rápidas de la temperatura corporal; 8) parálisis de una o ambas cuerdas vocales, que causa disfonía, afonía y, en último término, asfixia, a menos que se reconozca mediante laringoscopia y se realice una traqueotomía, 9) signo de la cuerda, que consisteen una angulación aguda entre el mentón y la laringe, causada por debilidad de los músculos hioideos (el hueso hioides se desplaza hacia atrás y estrecha la embocadura hipofaríngea)</li>
            <li><b>3) La polioencefalitis:</b> Es una forma infrecuente de la enfermedad, en la que se ven gravemente afectados los centros superiores del encéfalo. Se pueden observar crisis comiciales, coma y parálisis espástica con hiperreflexia. Es frecuente apreciar irritabilidad, desorientación, somnolencia y temblor grueso, con parálisis simultánea o posterior de nervios periféricos o pares craneales. hipoxia y la hipercapnia causadas por ventilación inadecuada debida a insuficiencia respiratoria pueden producir desorientación sin verdadera encefalitis. Las manifestaciones son comunes a las de las encefalitis de cualquier causa y solo pueden atribuirse a los poliovirus tras realizar el diagnóstico vírico específico o si se acompañan de parálisis flácida.</li>
          </ul>
        </li>
        <li><b>Poliomielitis paralítica con insuficiencia ventilatoria:</b> Se debe a la suma de varios factores que provocan insuficiencia ventilatoria con hipoxia e hipercapnia. Puede afectar a otros muchos sistemas. Puesto que la insuficiencia respiratoria puede aparecer con rapidez, es esencial que se realice una evaluación clínica estrecha y continuada. A pesar de la debilidad de los músculos respiratorios, el paciente puede responder con un esfuerzo respiratorio tan intenso (asociado con ansiedad y miedo) que puede inducir hiperventilación al comienzo, que causa alcalosis respiratoria. Tal esfuerzo es agotador y contribuye a la insuficiencia respiratoria</li>
      </ul>

      <h4>DIAGNÓSTICO</h4>
      <p>La poliomielitis debe considerarse en cualquier niño no vacunado, o vacunado de forma incompleta, con una enfermedad paralítica.</p>
      <p>La Organización Mundial de la Salud (OMS) recomienda confirmar el diagnóstico de laboratorio de la poliomielitis mediante aislamiento e identificación de los poliovirus en heces, con identificación específica de las cepas vacunal y de tipo salvaje. En los casos en los que se sospeche una parálisis flácida aguda, se deben recoger dos muestras fecales separadas 24-48 horas, tan pronto como sea posible una vez que se sospecha el diagnóstico de poliomielitis. Las concentraciones de poliovirus en las heces son elevadas en la primera semana después del comienzo de la parálisis, que es el momento óptimo para recoger las muestras de heces. Los poliovirus se pueden aislar en el 80-90% de los pacientes con enfermedad aguda, mientras que menos del 20% de ellos elimina virus a las 3-4 semanas del inicio de la parálisis. Puesto que la mayoría de los niños con poliomielitis espinal o bulboespinal tiene estreñimiento, se pueden usar cánulas rectales para obtener muestras; lo ideal es recoger un mínimo de 8-10 gramos de heces. Desde los laboratorios capacitados para aislar poliovirus.</p>
      <p>Las pruebas serológicas demuestran la seroconversión o un aumento de cuatro veces o más en los títulos de anticuerpos desde la fase aguda de la enfermedad hasta 3-6 semanas después.</p>

      <h4>DIAGNÓSTICOS DIFERENCIALES</h4>
      <p>parálisis flácida aguda (PFA), incluye principalmente el síndrome de Guillain-Barré (SGB), mielitis transversa, infecciones por otros enterovirus (no polio) y virus del Nilo Occidental</p>

      <h4>TRATAMIENTO</h4>
      <p>Puesto que no existen fármacos antivirales específicos para la poliomielitis, el tratamiento es de soporte. Sin embargo, el pocapavir (un inhibidor de la cápside) y el V-7404 (un inhibidor de la proteasa 3C delenterovirus) se están desarrollando potencialmente para su uso combinado en el tratamiento delpoliovirus y otras infecciones por enterovirus.</p>

      <h4>PREVENCIÓN</h4>
      <p>La vacunación es el único método eficaz para prevenir la poliomielitis. Las medidas higiénicas ayudan a limitar la diseminación de la infección entre los niños pequeños, pero la inmunización es necesaria para controlar la transmisión en todos los grupos de edad. Se ha demostrado la eficacia tanto de la vacuna de poliovirus inactivado (VPI), cuyos métodos de producción han mejorado respecto de los que se usaban al principio y que a veces se denomina VPI potenciada, como de la vacuna con virus vivos atenuados administrada por vía oral (VPO), para prevenir la infección por poliovirus y la poliomielitis paralítica.</p>
      <p>Ambas vacunas inducen la producción de anticuerpos frente a las tres cepas de poliovirus. La VPI induce títulos séricos más elevados de anticuerpos IgG, pero la VPO asocia un aumento significativo de la inmunidad mediante IgA en la mucosa de la orofaringe y el tracto gastrointestinal, lo que limita la replicación de las cepas salvajes de poliovirus en esos lugares. La transmisión de los virus salvajes por diseminación fecal está limitada en los receptores de VPO. La inmunogenicidad de la VPI no se ve afectada por la presencia de anticuerpos maternos, y la VPI carece de efectos adversos. La vacuna con virus vivos puede experimentar una reversión a la neurovirulencia cuando se multiplica en el tracto gastrointestinal humano, y puede causar PPAV en los niños vacunados o en sus contactos.</p>

      <h3>TOS FERINA</h3>
      <p>La tos ferina es una infección aguda de las vías respiratorias; el término pertussis (tos intensa) es preferible al de tos quintosa, porque la mayoría de los pacientes no presentan la «quinta» o «canto del gallo»</p>

      <h4>FISIOPATOLOGÍA Y PATOGENIA</h4>
      <p>Bordetella es un pequeño cocobacilo gramnegativo muy exigente que solo coloniza epitelios ciliados. Los mecanismos exactos de la sintomatología de la enfermedad no se conocen. Las diferentes especies comparten un elevado grado de homología en el ADN entre los genes relacionados con la virulencia. Tan solo B. pertussis expresa la toxina de la tos ferina o toxina pertussis (TP), que es la proteína más virulenta. La TP tiene numerosos efectos biológicos demostrados (p. ej., sensibilidad a la histamina, secreción de insulina, disfunción leucocitaria). Aunque la inyección de TP en animales de experimentación provoca una linfocitosis inmediata mediante el desvío de los linfocitos para que permanezcan en el compartimento intravascular, no produce tos. La TP parece tener un papel central, aunque no exclusivo, en la patogenia. B. pertussis produce otras sustancias activas biológicamente, muchas de las cuales se supone que participan en la enfermedad y en la inmunidad frente a ella. Tras la inhalación de las gotitas de aerosol, la hemaglutinina filamentosa, algunos aglutinógenos (en especial las fimbrias [Fim] tipo 2 y tipo 3) y la proteína de 69 kDa denominada pertactina (Prn) son importantes elementos de anclaje a las células del epitelio respiratorio ciliado. La citotoxina traqueal, la adenilato ciclasa y la TP parecen inhibir la eliminación del microorganismo.</p>
      <p>Se cree que la citotoxina traqueal, el factor dermonecrótico y la adenilato ciclasa son, en su mayoría, responsables del daño epitelial local que da lugar a los síntomas respiratorios y facilita la absorción de TP. Después de la infección y la vacunación, se producen respuestas inmunitarias humorales y celulares. Los anticuerpos frente a la TP neutralizan la toxina, y los anticuerpos frente a Prn estimulan la opsonofagocitosis. Tanto la enfermedad como la DTP parecen provocar una respuesta inmunitaria celular y de anticuerpos (Th1), mientras que la DTPa y la Tdpa producen respuestas anticuerpo dominantes (Th2).</p>

      <h4>MANIFESTACIONES CLÍNICAS</h4>
      <p>Es una enfermedad prolongada que se divide en tres estadios: catarral, paroxístico y de convalecencia. El estadio catarral (1-2 semanas) comienza de forma insidiosa tras un periodo de incubación de 3-12 días, con síntomas inespecíficos como congestión y rinorrea, acompañados de forma variable de febrícula, estornudos, epífora e inyección conjuntival</p>

      <h4>DIAGNÓSTICOS DIFERENCIALES</h4>
      <p>Incluye infecciones virales (virus sincitial respiratorio, adenovirus, influenza, parainfluenza) y bacterianas (Mycoplasma pneumoniae, Chlamydia pneumoniae), especialmente en fases iniciales.</p>

      <h4>TRATAMIENTO</h4>
      <p>Los lactantes de &lt;3 meses con sospecha de tos ferina son hospitalizados habitualmente, al igual que muchos pacientes de 3-6 meses de edad (a menos que los paroxismos presenciados no sean graves) y pacientes de cualquier edad si desarrollan cualquier complicación importante. Los lactantes que hayan sido prematuros tienen riesgo elevado de enfermedad grave y potencialmente mortal, y los niños con una alteración cardiaca, pulmonar, muscular o neurológica subyacente presentan un riesgo superior de una mala evolución después de la lactancia. En la tabla 243.1 se muestran las advertencias en la evaluación y el cuidado de los lactantes con tos ferina. Los fines específicos de la hospitalización son: 1) valorar la progresión de la enfermedad y la probabilidad de que se produzcan complicaciones potencialmente mortales en el acmé de la enfermedad 2) maximizar la nutrición, 3) prevenir o tratar las complicaciones 4) formar a los padres sobre la historia natural de la enfermedad y los cuidados en el domicilio. El ritmo cardiaco, la frecuencia respiratoria y la pulsioximetría del paciente se monitorizan de manera continua y con sistemas de alarma, para que el personal presencie y grabe algún paroxismo. El registro detallado del historial tusígeno del paciente y de los hábitos de alimentación, de los vómitos y del cambio de peso es útil para valorar la gravedad de la enfermedad</p>
      <p>La azitromicina es el fármaco de elección en todos los grupos de edad, para el tratamiento o para la profilaxis postexposición</p>

      <h4>PREVENCIÓN</h4>
      <p>la prevención de la tos ferina en los niños se basa en el esquema gratuito del Programa Ampliado de Inmunizaciones (PAI) del Ministerio del Poder Popular para la Salud (MPPS), disponible en ambulatorios y hospitales públicos. Este contempla la aplicación de la vacuna pentavalente (que incluye el componente contra Bordetella pertussis, además de difteria, tétanos, Haemophilus influenzae tipo b y hepatitis B) en tres dosis a los 2, 4 y 6 meses de edad, seguida de un refuerzo a los 18 meses (pentavalente o DPT) y otro refuerzo con DPT entre los 4 y 6 años antes del ingreso escolar. Posteriormente, la Sociedad Venezolana de Puericultura y Pediatría (SVPP) recomienda un refuerzo con dTpa en la adolescencia (preferiblemente a los 11–12 años) y la vacunación con dTpa en cada embarazo para proteger al recién nacido mediante el paso de anticuerpos maternos antes de que inicie su propio esquema; además, si un niño tiene el esquema atrasado, no se reinicia desde cero, sino que se aplica un esquema de alcance según su edad</p>

      <h3>PAROTIDITIS</h3>
      <p>La parotiditis es una infección aguda autolimitada que antaño era frecuente, pero que ahora es infrecuente en los países en los que la vacunación está muy extendida. Se caracteriza por la presencia de fiebre, tumefacción e hipersensibilidad dolorosa unilateral o bilateral de las parótidas, y la aparición frecuente de meningoencefalitis y orquitis. pertenece a la familia Paramyxoviridae y al género Rubulavirus. Es un virus de ARN monocatenario no segmentado de sentido negativo encapsulado en una envoltura lipoproteica que posee siete proteínas estructurales. Dos glucoproteínas de superficie, HN (hemaglutinina-neuraminidasa) y F (fusión), median la absorción del virus en las células del huésped y su penetración en ellas, respectivamente. Ambas estimulan la producción de anticuerpos protectores. El virus de la parotiditis solo presenta un serotipo con hasta 12 genotipos conocidos, y el ser humano es el único huésped natural.</p>
      <p>La parotiditis se contagia de persona a persona mediante gotitas respiratorias. El virus aparece en la saliva desde 7 días antes hasta 7 días después del inicio de la tumefacción parotídea. El periodo de máxima infecciosidad es desde 1-2 días antes hasta 5 días después de la tumefacción parotídea. La excreción vírica antes del inicio de los síntomas y en personas infectadas asintomáticas dificulta los esfuerzos para contener la infección en las poblaciones vulnerables.</p>
      <p>El riesgo de contagio del virus aumenta cuanto más prolongado y estrecho sea el contacto de una persona con otra que tenga paperas.</p>

      <h4>FISIOPATOLOGÍA Y PATOGENIA</h4>
      <p>Tiene como objetivos las glándulas salivales, el sistema nervioso central (SNC), el páncreas, los testículos y, en menor medida, la glándula tiroides, los ovarios, el corazón, los riñones, el hígado y la sinovial articular.</p>
      <p>Después de la infección se produce una replicación vírica inicial en el epitelio de las vías respiratorias altas. La infección se propaga a los ganglios linfáticos adyacentes por el drenaje linfático y se produce la viremia, que propaga el virus a los tejidos diana, incluidas las meninges, las glándulas salivales, el páncreas, los testículos y los ovarios. El virus provoca la necrosis de las células infectadas y se asocia a un infiltrado inflamatorio linfocítico. Los conductos de las glándulas salivales están revestidos con un epitelio necrótico, y el intersticio se infiltra con linfocitos. La tumefacción tisular en los testículos puede provocar infartos isquémicos focales. El líquido. cefalorraquídeo (LCR) suele mostrar pleocitosis mononuclear, incluso en personas sin signos clínicos de meningitis.</p>

      <h4>MANIFESTACIONES CLÍNICAS</h4>
      <p>El periodo de incubación de la parotiditis es de 12-25 días, pero suele ser de 16-18 días. La infección por el virus de la parotiditis puede dar lugar a una presentación clínica que oscila desde un estado asintomático (en la era de la pre vacunación, entre el 15 y el 24% de las infecciones eran asintomáticas; en la era posterior a la de la vacunación, es difícil medir con precisión las estimaciones) o con síntomas inespecíficos a una enfermedad típica asociada a parotiditis, con o sin complicaciones en otros sistemas.</p>
      <p>El caso típico se presenta con un pródromo de 1-2 días en forma de fiebre, cefalea, vómitos y mialgias. A continuación, aparece la parotiditis, que puede ser unilateral al principio, pero que en el 70% de los casos se hace bilateral . La glándula parótida duele con la palpación. La parotiditis puede estar precedida o acompañada de otalgia homolateral. La ingestión de alimentos o líquidos amargos o ácidos puede incrementar el dolor en la región parotídea. A medida que la tumefacción progresa, el ángulo de la mandíbula se borra y el lóbulo de la oreja puede desplazarse en sentido superolateral .</p>
      <p>El orificio del conducto de Stenon puede aparecer enrojecido y edematoso. La tumefacción parotídea alcanza su grado máximo en unos 3 días y se reduce en unos 7 días. La fiebre desaparece en 3-5 días, junto con los demás síntomas. Es infrecuente que aparezca un exantema morbiliforme. Las glándulas salivales submandibulares también pueden estar afectadas o aumentar de tamaño sin que exista tumefacción parotídea. También puede haber edema esternal debido a obstrucción linfática. Los síntomas en los individuos vacunados son los mismos, pero tienden a ser menos graves y la parotiditis puede estar ausente.</p>

      <h4>DIAGNÓSTICOS DIFERENCIALES</h4>
      <p>Se ha demostrado que los virus parainfluenza 1 y 3, gripe A, citomegalovirus, virus de Epstein-Barr, enterovirus, virus de la coriomeningitis linfocítica y el VIH provocan parotiditis. La parotiditis purulenta, por lo general causada por Staphylococcus aureus, es unilateral, muy dolorosa a la palpación y se asocia a leucocitosis. En ella puede haber un exudado purulento por el conducto de Stenon. La adenitis submandibular o cervical anterior debida a una gran variedad de patógenos también puede confundirse con una parotiditis. Otras causas no infecciosas de tumefacción parotídea son la obstrucción del conducto de Stenon, las colagenosis vasculares (síndrome de Sjögren, lupus eritematoso sistémico), las enfermedades inmunológicas, los tumores y los fármacos.</p>

      <h4>TRATAMIENTO</h4>
      <p>La parotiditis viral no tiene un tratamiento específico ni antiviral, ya que es una infección autolimitada que el sistema inmunitario resuelve en unos 7 a 10 días (los antibióticos no son eficaces contra el virus). El manejo es únicamente de sostén para aliviar los síntomas y vigilar complicaciones: incluye analgésicos y antipiréticos (como paracetamol o ibuprofeno), compresas tibias o frías sobre la región inflamada, buena hidratación y dieta blanda evitando alimentos ácidos o cítricos que estimulen la salivación y aumenten el dolor, además de reposo y aislamiento respiratorio.</p>

      <h4>PREVENCIÓN</h4>
      <p>La principal medida de prevención es la vacunación sistemática con la vacuna triple viral (SRP: sarampión, rubéola y parotiditis), que en el esquema infantil suele aplicarse en dos dosis (generalmente a los 12 meses y un refuerzo entre los 4 y 6 años). De forma complementaria, ante un caso sospechoso o confirmado se indica el aislamiento por gotículas hasta 5 días después del inicio de la inflamación parotídea, evitar compartir utensilios o bebidas, y mantener medidas básicas de higiene como el lavado frecuente de manos y cubrirse al toser o estornudar.</p>
    `
  },
  'dlc-holliday-segar': {
    title: 'Fórmula de Holliday-Segar',
    html: `
      <h3>FÓRMULA DE HOLLIDAY-SEGAR (4-2-1 / 100-50-20)</h3>
      <ul>
        <li><b>Definición:</b> ecuación empírica usada en pediatría para estimar los requerimientos basales de líquidos de mantenimiento de un paciente a partir de su peso corporal (regla 4-2-1 por hora o 100-50-20 por día).</li>
        <li><b>Fundamento y función:</b> cálculo estándar que aproxima las pérdidas basales de agua (orina, heces y pérdidas insensibles por piel y respiración) en condiciones metabólicas habituales; sirve como punto de partida para planificar hidratación basal (oral o intravenosa) evitando tanto la deshidratación como la sobrecarga hídrica.</li>
        <li><b>Cálculo por tramos (24 h):</b> 100 mL/kg/día para los primeros 10 kg, sumar 50 mL/kg/día por los siguientes 10 kg (11 a 20 kg) y sumar 20 mL/kg/día por cada kilogramo adicional por encima de 20 kg.</li>
        <li><b>Equivalencia horaria rápida:</b> 4 mL/kg/h para los primeros 10 kg, 2 mL/kg/h para los siguientes 10 kg y 1 mL/kg/h por cada kg extra.</li>
        <li><b>Ejemplo práctico:</b> un niño de 15 kg requiere (10 × 100) + (5 × 50) = 1 250 mL/día (unos 52 mL/h).</li>
        <li><b>Aplicaciones clínicas:</b> hospitalización pediátrica, urgencias, rehidratación de mantenimiento tras corregir déficits agudos, soporte cuando no hay tolerancia oral plena y referencia base en quemados.</li>
        <li><b>Precauciones y ajustes:</b> no es una cifra rígida; en neonatos o prematuros, cardiopatías, insuficiencia renal, SIADH, meningitis, neumonía grave o fiebre/hipermetabolismo suele requerirse restricción o ajuste de volumen y electrolitos.</li>
      </ul>

      <table>
        <thead>
          <tr>
            <th>Tramo de peso</th>
            <th>Regla diaria (Holliday-Segar)</th>
            <th>Regla horaria (4-2-1)</th>
            <th>Ejemplo acumulado (24 h)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Primeros 10 kg (0–10 kg)</b></td>
            <td>100 mL/kg/día</td>
            <td>4 mL/kg/h</td>
            <td>Hasta 1 000 mL/día (40 mL/h)</td>
          </tr>
          <tr>
            <td><b>Siguientes 10 kg (11–20 kg)</b></td>
            <td>+50 mL/kg/día</td>
            <td>+2 mL/kg/h</td>
            <td>Hasta 1 500 mL/día (60 mL/h)</td>
          </tr>
          <tr>
            <td><b>Cada kg adicional (&gt;20 kg)</b></td>
            <td>+20 mL/kg/día</td>
            <td>+1 mL/kg/h</td>
            <td>1 500 mL + 20 mL × (kg − 20)</td>
          </tr>
        </tbody>
      </table>
    `
  },  
'dlc-wood-downes-ferres': {
    title: 'Escala de Wood-Downes-Ferrés',
    html: `
      <h3>ESCALA DE WOOD-DOWNES-FERRÉS</h3>
      <p>La escala de Wood-Downes-Ferrés es una modificación clínica de la escala de Wood-Downes utilizada para estimar la gravedad de la bronquiolitis aguda sin depender de gases arteriales. Suma 6 parámetros con un rango total de 0 a 14 puntos.</p>

      <h4>Tabla de puntuación</h4>
      <table>
        <thead>
          <tr>
            <th>Parámetro</th>
            <th>0 puntos</th>
            <th>1 punto</th>
            <th>2 puntos</th>
            <th>3 puntos</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Sibilancias</b></td>
            <td>No</td>
            <td>Final de la espiración</td>
            <td>Toda la espiración</td>
            <td>Inspiración y espiración</td>
          </tr>
          <tr>
            <td><b>Tiraje</b></td>
            <td>No</td>
            <td>Subcostal / intercostal inferior</td>
            <td>Lo anterior + supraclavicular + aleteo nasal</td>
            <td>Lo anterior + intercostal superior + supraesternal</td>
          </tr>
          <tr>
            <td><b>Entrada de aire</b></td>
            <td>Buena, simétrica</td>
            <td>Regular, simétrica</td>
            <td>Muy disminuida</td>
            <td>Tórax silente (ausencia de sibilancias)</td>
          </tr>
          <tr>
            <td><b>Cianosis</b></td>
            <td>No</td>
            <td>Sí</td>
            <td>—</td>
            <td>—</td>
          </tr>
          <tr>
            <td><b>Frecuencia respiratoria</b></td>
            <td>&lt; 30 rpm</td>
            <td>31–45 rpm</td>
            <td>46–60 rpm</td>
            <td>&gt; 60 rpm</td>
          </tr>
          <tr>
            <td><b>Frecuencia cardíaca</b></td>
            <td>&lt; 120 lpm</td>
            <td>&gt; 120 lpm</td>
            <td>—</td>
            <td>—</td>
          </tr>
        </tbody>
      </table>

      <h4>Interpretación orientativa</h4>
      <ul>
        <li><b>1–3 puntos:</b> crisis o dificultad respiratoria leve.</li>
        <li><b>4–7 puntos:</b> moderada (suele requerir observación estrecha, soporte y valorar ingreso según contexto/factores de riesgo).</li>
        <li><b>8–14 puntos:</b> grave (alto riesgo de insuficiencia respiratoria; valorar unidad de cuidados intensivos pediátricos).</li>
      </ul>
    `
  },
  'dlc-kanawati-mclaren': {
    title: 'Índice de Kanawati y McLaren',
    html: `
      <h3>ÍNDICE DE KANAWATI Y MCLAREN</h3>
      <p><b>Evaluación antropométrica rápida del estado nutricional pediátrico.</b> El Índice de Kanawati y McLaren es un indicador antropométrico simplificado diseñado para la evaluación del estado nutricional y la detección precoz de desnutrición proteico-calórica en lactantes y niños en edad preescolar y escolar temprana. Su principal valor clínico radica en que no requiere conocer la edad exacta del paciente, lo que lo convierte en una herramienta ideal para tamizajes en salud comunitaria o zonas rurales.</p>

      <h4>Ecuación matemática</h4>
      <p><b>Fórmula del índice:</b> IKM = Perímetro Braquial (cm) ÷ Perímetro Cefálico (cm). Nota: En algunas variantes de campo se utiliza el Perímetro Torácico en el denominador, aunque la norma estándar utiliza el Cefálico.</p>

      <h4>Criterios de clasificación nutricional</h4>
      <table>
        <thead>
          <tr>
            <th>Valor del índice (IKM)</th>
            <th>Clasificación nutricional</th>
            <th>Significado clínico</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>&gt; 0.31</b></td>
            <td>Eutrófico / Normal</td>
            <td>Masa muscular y reserva adiposa adecuadas para la estructura ósea.</td>
          </tr>
          <tr>
            <td><b>0.28–0.31</b></td>
            <td>Desnutrición Leve</td>
            <td>Déficit incipiente de masa magra/grasa; requiere seguimiento nutricional.</td>
          </tr>
          <tr>
            <td><b>0.25–0.279</b></td>
            <td>Desnutrición Moderada</td>
            <td>Compromiso moderado de reservas tisulares; requiere intervención dietética.</td>
          </tr>
          <tr>
            <td><b>&lt; 0.25</b></td>
            <td>Desnutrición Grave</td>
            <td>Atrofia muscular e hipoplasia de tejido graso severa; alto riesgo de morbimortalidad.</td>
          </tr>
        </tbody>
      </table>

      <h4>Técnica de medición y procedimiento</h4>
      <ol>
        <li>
          <b>Perímetro Braquial (PB)</b>
          <ul>
            <li><b>Posición:</b> Brazo izquierdo relajado, colgando libremente.</li>
            <li><b>Punto medio:</b> Medir entre el acromion (hombro) y el olecranon (codo).</li>
            <li><b>Ajuste:</b> Colocar la cinta métrica inextensible sin ejercer presión sobre la piel.</li>
          </ul>
        </li>
        <li>
          <b>Perímetro Cefálico (PC)</b>
          <ul>
            <li><b>Referencia:</b> Rodear la cabeza con la cinta pasando por el punto máximo del occipucio.</li>
            <li><b>Frontal:</b> Pasar por encima de la cresta supraorbitaria (entrecejo/cejas).</li>
            <li><b>Lectura:</b> Ajustar firmemente para comprimir el cabello y registrar el valor máximo en cm.</li>
          </ul>
        </li>
      </ol>

      <h4>Ventajas en salud pública pediátrica</h4>
      <p>Al basarse en la relación proporcional entre un segmento dependiente de la masa muscular (PB) y un segmento con crecimiento óseo más estable (PC), el índice es prácticamente independiente de la edad entre los 3 meses y los 4 años. Esto evita sesgos comunes causados por la falta de registros de nacimiento o imprecisiones en la fecha de nacimiento del infante.</p>
    `
  },
});
