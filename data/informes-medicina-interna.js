/* ===== INFORMES DE MEDICINA INTERNA =====
   Cada informe: 'clave': { title: '...', html: `...` }
   Este archivo se suma al objeto global "informes" (ver index.html). */
window.informes = window.informes || {};
Object.assign(window.informes, {

 'mi-1': {
  title: 'Hipertensión arterial (2026)',
  html: `
    <p>La hipertensión arterial (HTA) es una enfermedad crónica caracterizada por la elevación persistente de la presión arterial (PA) en las arterias sistémicas, constituyendo el principal factor de riesgo modificable para la morbilidad y mortalidad cardiovascular y por todas las causas a nivel mundial.</p>
    <p>Epidemiológicamente afecta a cerca de 1.400 millones de adultos (prevalencia del 30–40%), desplazándose actualmente su mayor carga y mortalidad hacia países de ingresos bajos y medios, donde las tasas de control adecuado (&lt;140/90 mmHg) apenas alcanzan el 20%. Las guías actuales demuestran que el riesgo cardiovascular aumenta de forma continua y log-lineal desde cifras tan bajas como <b>110/70 mmHg</b> (o incluso 90 mmHg sistólica).</p>
    <p>La guía de la Sociedad Europea de Cardiología (ESC) 2024 se titula <i>Manejo de la presión arterial elevada y la hipertensión</i> (omitiendo "arterial" para evitar confusión con la hipertensión pulmonar).</p>

    <h2>Clasificación de la presión arterial</h2>
    <p>Las guías actuales abandonan las antiguas categorías de "presión arterial (PA) óptima", "normal", "normal-alta" e "hipertensión arterial (HTA) grado 3". Tanto la Sociedad Internacional de Hipertensión (ISH) 2026 como la Sociedad Europea de Cardiología (ESC) 2024 simplifican la clasificación en categorías orientadas directamente a la decisión terapéutica, introduciendo el concepto clave de <b>presión arterial (PA) elevada</b>.</p>
    <table>
      <thead>
        <tr>
          <th>Categoría</th>
          <th>Sociedad Internacional de Hipertensión (ISH) 2026 (presión arterial [PA] consulta estandarizada)</th>
          <th>Sociedad Europea de Cardiología (ESC) 2024 (presión arterial [PA] consulta estandarizada)</th>
          <th>Automedición de la presión arterial (AMPA) (domicilio)</th>
          <th>Monitorización ambulatoria de la presión arterial (MAPA) 24 horas</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Presión arterial (PA) normal / no elevada</b></td>
          <td>&lt;130 <b>y</b> &lt;80 mmHg</td>
          <td>&lt;120 <b>y</b> &lt;70 mmHg</td>
          <td>&lt;120/70 mmHg</td>
          <td>&lt;115/65 mmHg</td>
        </tr>
        <tr>
          <td><b>Presión arterial (PA) elevada</b></td>
          <td>130–139 <b>y/o</b> 80–89 mmHg</td>
          <td>120–139 <b>y/o</b> 70–89 mmHg</td>
          <td>120–134 / 70–84 mmHg (Sociedad Europea de Cardiología [ESC])<br>130–134 / 80–84 mmHg (Sociedad Internacional de Hipertensión [ISH])</td>
          <td>115–129 / 65–79 mmHg (Sociedad Europea de Cardiología [ESC])<br>125–129 / 75–79 mmHg (Sociedad Internacional de Hipertensión [ISH])</td>
        </tr>
        <tr>
          <td><b>Hipertensión grado 1</b></td>
          <td>140–159 <b>y/o</b> 90–99 mmHg</td>
          <td><b>Hipertensión:</b> ≥140 <b>y/o</b> ≥90 mmHg <i>(no subdivide grados 1, 2 y 3 para el diagnóstico base)</i></td>
          <td>≥135 <b>y/o</b> ≥85 mmHg</td>
          <td>≥130 <b>y/o</b> ≥80 mmHg</td>
        </tr>
        <tr>
          <td><b>Hipertensión grado 2</b></td>
          <td>≥160 <b>y/o</b> ≥100 mmHg</td>
          <td><i>(Incluida dentro de ≥140/90 mmHg)</i></td>
          <td>≥135 <b>y/o</b> ≥85 mmHg</td>
          <td>≥130 <b>y/o</b> ≥80 mmHg</td>
        </tr>
      </tbody>
    </table>
    <p><b>Nota sobre fenotipos especiales:</b> La <b>hipertensión arterial (HTA) sistólica aislada</b> (≥140/&lt;90 mmHg) predomina en mayores de 60 años por rigidez de grandes arterias (presión de pulso ≥60 mmHg), pero también es el fenotipo más común en niños, adolescentes y adultos muy jóvenes. Asimismo, se exige diferenciar la <b>hipertensión arterial (HTA) de bata blanca</b> (elevada en consulta, normal fuera de ella; presente en 10–30% de pacientes) y la <b>hipertensión arterial (HTA) enmascarada</b> (normal en consulta, elevada en domicilio/monitorización ambulatoria de la presión arterial [MAPA]; conlleva un riesgo cardiovascular casi idéntico a la hipertensión arterial [HTA] sostenida).</p>

    <h2>Etiología y fisiopatología</h2>
    <p>Alrededor del <b>90%</b> de los casos corresponden a <b>hipertensión arterial (HTA) esencial o primaria</b> (de herencia poligénica y etiología multifactorial), mientras que el <b>10%</b> restante corresponde a <b>hipertensión arterial (HTA) secundaria</b> (aunque con los cribados actuales su detección real es mayor, especialmente en menores de 40 años).</p>
    <p>Desde el punto de vista hemodinámico (ecuación de Poiseuille / ley de Ohm hidráulica: presión arterial [PA] = gasto cardíaco [GC] × resistencias vasculares periféricas [RVP]), la elevación sostenida de la presión arterial (PA) requiere un aumento del gasto cardíaco (GC), un incremento de las resistencias vasculares periféricas (RVP) o la coexistencia de ambos. En las fases iniciales (especialmente en adultos jóvenes con circulación hipercinética) suele predominar un aumento del gasto cardíaco (GC) por hiperactividad adrenérgica y expansión discreta de volumen, mientras que con la evolución crónica el gasto cardíaco (GC) tiende a normalizarse y el trastorno queda fijado por una elevación persistente de las resistencias vasculares periféricas (RVP) debida a vasoconstricción funcional y remodelado estructural arteriolar.</p>
    <p>La fisiopatología integra cuatro ejes principales que actúan en cascada y se retroalimentan entre sí:</p>

    <h3>Mecanismos renales y teoría de la curva presión-natriuresis</h3>
    <p>En condiciones fisiológicas, un aumento de la presión arterial (PA) eleva la presión de perfusión renal, inhibe la reabsorción tubular de sodio y agua, y aumenta la natriuresis hasta normalizar la volemia y la presión arterial (PA) (ganancia infinita del riñón). En el hipertenso existe un <b>desplazamiento hacia la derecha de la curva presión-natriuresis</b>, de modo que el riñón requiere cifras tensionales más altas para excretar la misma carga de sodio.</p>
    <ul>
      <li><b>Heterogeneidad nefronal e isquemia microvascular:</b> La vasoconstricción de la arteriola aferente (mediada por angiotensina II, catecolaminas y endotelina) genera poblaciones de nefronas isquémicas que hipersecretan renina y retienen sodio, frente a nefronas hiperfiltrantes que sufren hipertensión intraglomerular.</li>
      <li><b>Sensibilidad a la sal y transporte tubular:</b> Alteraciones genéticas o adquiridas en transportadores tubulares (como el cotransportador de sodio y cloro [Na⁺/Cl⁻] sensible a tiazidas o el canal epitelial de sodio [ENaC]) favorecen la retención hidrosalina, la expansión del líquido extracelular y el aumento de la precarga.</li>
    </ul>

    <h3>Mecanismos neurohumorales</h3>
    <ul>
      <li><b>Hiperactividad del sistema nervioso simpático (SNS):</b> El incremento del tono simpático central y periférico eleva la frecuencia y contractilidad cardíaca (β₁), induce vasoconstricción arteriolar y venosa (α₁), y estimula la liberación de renina en las células yuxtaglomerulares (β₁). A esto se suma una <b>disfunción o reajuste (<i>resetting</i>) de los barorreceptores</b> arteriales del seno carotídeo y cayado aórtico, que pierden sensibilidad y pasan a defender cifras de presión arterial (PA) más altas como si fueran normales.</li>
      <li><b>Sistema renina-angiotensina-aldosterona (SRAA) sistémico y tisular:</b> La <b>angiotensina II</b> (actuando sobre receptores de angiotensina II tipo 1 [AT₁]) es un potente vasoconstrictor arteriolar directo, potencia la liberación de noradrenalina en terminaciones simpáticas, estimula la sed y la secreción de hormona antidiurética o vasopresina (ADH), promueve la hipertrofia y fibrosis cardiovascular, y estimula la corteza suprarrenal para liberar <b>aldosterona</b>.</li>
      <li><b>Aldosterona y sistemas contrarreguladores:</b> La aldosterona incrementa la reabsorción de sodio y excreción de potasio en el túbulo colector, pero también ejerce efectos no genómicos proinflamatorios y profibróticos vasculares. Paralelamente, existe una insuficiencia relativa de sistemas vasodilatadores y natriuréticos como los <b>péptidos natriuréticos (péptido natriurético auricular [ANP] y péptido natriurético cerebral [BNP])</b>, el sistema calicreína-cinina (bradicinina) y las prostaglandinas renales (prostaglandina E₂ [PGE₂], prostaciclina [PGI₂]).</li>
    </ul>

    <h3>Mecanismos vasculares, endoteliales e inmunológicos</h3>
    <ul>
      <li><b>Disfunción endotelial:</b> El estrés de cizallamiento (<i>shear stress</i>) alterado y el estrés oxidativo (generación excesiva de especies reactivas de oxígeno vía nicotinamida adenina dinucleótido fosfato [NADPH] oxidasa) inactivan el <b>óxido nítrico (NO)</b> endotelial y reducen su biodisponibilidad. Se pierde el equilibrio vasodilatador y predominan factores constrictores derivados del endotelio como la <b>endotelina-1 (ET-1)</b>, el tromboxano A₂ y la angiotensina II local.</li>
      <li><b>Remodelado vascular y rigidez arterial:</b> En las arteriolas de resistencia se produce inicialmente un <b>remodelado eutrófico hacia adentro</b> (reordenamiento de células musculares lisas alrededor de una luz más estrecha sin aumento neto de masa, aumentando la relación pared/luz) que luego evoluciona a <b>remodelado hipertrófico</b>. En las grandes arterias elásticas (aorta y ramas principales), la fragmentación de elastina, el depósito de colágeno y la calcificación aumentan la <b>rigidez arterial</b> y la velocidad de onda de pulso, haciendo que la onda reflejada retorne prematuramente durante la sístole en lugar de la diástole (elevando la presión arterial sistólica y la presión de pulso, y reduciendo la perfusión coronaria diastólica).</li>
      <li><b>Inflamación vascular de bajo grado:</b> La activación inmune innata y adaptativa (infiltración perivascular y renal de linfocitos T y macrófagos con liberación de citocinas como interleucina-6 [IL-6], factor de necrosis tumoral alfa [TNF-α] e interleucina-17 [IL-17]) perpetúa la disfunción endotelial, la fibrosis y la retención renal de sodio.</li>
    </ul>

    <h3>Factores genéticos, ambientales y metabólicos</h3>
    <ul>
      <li><b>Base poligénica y epigenética:</b> Múltiples polimorfismos (genes del angiotensinógeno, enzima convertidora de angiotensina [ECA], receptores adrenérgicos y transportadores renales) confieren susceptibilidad basal que se expresa ante factores ambientales.</li>
      <li><b>Factores conductuales y metabólicos:</b> El exceso dietético de sodio combinado con déficit de potasio, la <b>obesidad visceral</b> (que activa el sistema nervioso simpático [SNS] y el sistema renina-angiotensina-aldosterona [SRAA] mediante adipocinas e hiperinsulinemia con resistencia a la insulina), el sedentarismo, el consumo de alcohol, los trastornos del sueño (especialmente la apnea obstructiva del sueño por hipoxia intermitente) y el estrés psicosocial crónico aceleran todos los mecanismos anteriores.</li>
    </ul>

    <h3>Causas principales de hipertensión arterial secundaria</h3>
    <p>Aldosteronismo primario (5–10% general, hasta 20% en hipertensión arterial [HTA] resistente; más del 60% cursan sin hipopotasemia), síndrome de apnea obstructiva del sueño (SAOS, 20%), enfermedad parenquimatosa renal (5–10%), enfermedad renovascular (2–5%; displasia fibromuscular en mujeres jóvenes y aterosclerosis en mayores) e inducida por fármacos o sustancias (antiinflamatorios no esteroideos [AINE], anticonceptivos combinados, glucocorticoides, simpaticomiméticos, inhibidores de angiogénesis).</p>

    <h2>Clínica y daño orgánico mediado por hipertensión</h2>
    <p>La hipertensión arterial (HTA) es esencialmente <b>asintomática</b> ("el asesino silencioso"); síntomas clásicos descritos en libros antiguos como cefalea occipital matutina o epistaxis carecen de sensibilidad diagnóstica y suelen asociarse a complicaciones o causas secundarias. Las manifestaciones clínicas derivan del <b>daño orgánico mediado por hipertensión (DOMH)</b>, que representa la fase subclínica intermedia entre el factor de riesgo y el evento cardiovascular establecido.</p>
    <table>
      <thead>
        <tr>
          <th>Órgano diana</th>
          <th>Alteraciones fisiopatológicas y daño orgánico mediado por hipertensión (DOMH) subclínico</th>
          <th>Evaluación diagnóstica recomendada</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Corazón</b></td>
          <td>Hipertrofia ventricular izquierda (HVI), dilatación auricular izquierda, disfunción diastólica, fibrosis miocárdica. Progresa a cardiopatía isquémica, fibrilación auricular e insuficiencia cardíaca (con fracción de eyección preservada [ICFEp] / con fracción de eyección reducida [ICFEr]).</td>
          <td><b>Electrocardiograma (ECG) de 12 derivaciones</b> (Sokolow-Lyon SV₁ + RV₅ ≥35 mm; Cornell &gt;28 mm hombres / &gt;20 mm mujeres). <b>Ecocardiografía</b> (estándar de oro para masa ventricular y función diastólica).</td>
        </tr>
        <tr>
          <td><b>Riñón</b></td>
          <td>Hipertensión intraglomerular, nefroangioesclerosis, albuminuria y descenso progresivo de la filtración.</td>
          <td><b>Creatinina sérica, tasa de filtración glomerular estimada (TFGe)</b> (ecuación Chronic Kidney Disease Epidemiology Collaboration [CKD-EPI] 2021 sin ajuste racial; daño orgánico mediado por hipertensión [DOMH] si &lt;60 mL/min/1,73 m²) y <b>ratio albúmina/creatinina (RAC)</b> en primera orina de la mañana (≥30 mg/g).</td>
        </tr>
        <tr>
          <td><b>Cerebro</b></td>
          <td>Microangiopatía cerebral, hiperintensidades de sustancia blanca, infartos lacunares silentes, microhemorragias y atrofia. Progresa a ictus isquémico/hemorrágico y demencia vascular.</td>
          <td><b>Resonancia magnética (RM) cerebral</b> (si hay signos neurológicos o deterioro cognitivo) y evaluación cognitiva (Mini-Mental).</td>
        </tr>
        <tr>
          <td><b>Vasos sanguíneos</b></td>
          <td>Disfunción endotelial, remodelado arteriolar, placas ateroscleróticas y pérdida de distensibilidad aórtica.</td>
          <td><b>Velocidad de onda de pulso (VOP)</b> carótida-femoral &gt;10 m/s, ecografía carotídea/femoral (placa &gt;1,5 mm) e <b>índice tobillo-brazo (ITB)</b> &lt;0,90.</td>
        </tr>
        <tr>
          <td><b>Ojos</b></td>
          <td>Vasoconstricción arteriolar, cruces arteriovenosos, hemorragias en llama, exudados algodonosos y edema de papila.</td>
          <td><b>Oftalmoscopia (fondo de ojo):</b> obligatoria en sospecha de emergencia hipertensiva, hipertensión arterial (HTA) maligna y pacientes diabéticos.</td>
        </tr>
      </tbody>
    </table>

    <h2>Diagnóstico y evaluación clínica</h2>
    <p>Las guías actuales prohíben el diagnóstico basado en mediciones casuales en consulta. Se exige la <b>medición estandarizada de la presión arterial (PA) en consulta (sOBP)</b>: paciente en reposo 3–5 minutos, espalda apoyada, pies en el suelo sin cruzar piernas, brazo desnudo apoyado a la altura del corazón, manguito validado acorde al perímetro braquial, sin haber fumado ni ingerido cafeína en los 30 minutos previos. Se realizan <b>3 mediciones</b> separadas por 1 minuto y se promedian <b>las 2 últimas</b>.</p>
    <ul>
      <li><b>Confirmación diagnóstica:</b> Se recomienda confirmar siempre mediante <b>automedición de la presión arterial (AMPA)</b> (2 tomas mañana y tarde durante 3–7 días, excluyendo el primer día) o <b>monitorización ambulatoria de la presión arterial (MAPA) de 24 horas</b> (lecturas cada 15–30 min de día y 30–60 min de noche; requiere <b>≥70%</b> de lecturas válidas). De no ser accesibles, se requieren 2 a 3 visitas en consulta. Solo se diagnostica en una sola visita si la presión arterial (PA) es <b>≥180/110 mmHg con evidencia de daño orgánico mediado por hipertensión (DOMH) o emergencia</b>.</li>
      <li><b>Paraclínicos básicos iniciales:</b> Hemograma, glucosa en ayunas (y hemoglobina glucosilada [HbA1c]), perfil lipídico completo, sodio, potasio, calcio, creatinina con tasa de filtración glomerular estimada (TFGe), ácido úrico, hormona estimulante de la tiroides (TSH), uroanálisis con ratio albúmina/creatinina (RAC) y electrocardiograma (ECG) de 12 derivaciones.</li>
    </ul>

    <h2>Crisis hipertensivas y elevación aguda de la presión arterial</h2>
    <p>Los textos clásicos dividen las crisis hipertensivas (presión arterial [PA] ≥180/120 mmHg) en <i>emergencia hipertensiva</i> y <i>urgencia hipertensiva</i>. <b>Las guías actuales (Sociedad Internacional de Hipertensión [ISH] 2026, Sociedad Europea de Cardiología [ESC] 2024 y la Declaración Científica de la Asociación Estadounidense del Corazón [AHA] sobre Manejo de Presión Arterial Elevada en Cuidados Agudos) eliminan los términos "crisis hipertensiva" y "urgencia hipertensiva"</b>.</p>

    <h3>Algoritmo de clasificación en el paciente hospitalizado o cuidados agudos</h3>
    <p>Cuando un paciente hospitalizado presenta <b>presión arterial (PA) elevada (presión arterial sistólica [PAS] ≥130 mmHg o presión arterial diastólica [PAD] ≥80 mmHg)</b>, se estratifica según la magnitud de las cifras y la presencia de lesión orgánica aguda:</p>
    <p><b>Presión arterial marcadamente elevada</b> <i>(antes "crisis hipertensiva")</i>: <b>presión arterial sistólica (PAS) &gt;180 mmHg o presión arterial diastólica (PAD) &gt;110–120 mmHg</b>. Se divide estrictamente según el estado de los órganos diana:</p>
    <ul>
      <li><b>Con daño de órgano blanco nuevo o en empeoramiento → Emergencia hipertensiva:</b> Elevación grave de la presión arterial (PA) (habitualmente ≥180/120 mmHg, aunque no exige un umbral rígido) asociada a lesión orgánica aguda y progresiva (retina, cerebro, corazón, grandes arterias o riñón). Incluye la <b>hipertensión arterial (HTA) maligna</b> (retinopatía grado III–IV con hemorragias/exudados bilaterales o papiledema), <b>encefalopatía hipertensiva</b>, <b>microangiopatía trombótica hipertensiva</b>, ictus, síndrome coronario agudo, edema agudo de pulmón, disección aórtica y preeclampsia grave/eclampsia. Requiere ingreso en unidad de cuidados intensivos (UCI) y descenso titulado con fármacos intravenosos.</li>
      <li><b>Sin daño de órgano blanco nuevo o en empeoramiento → Tensión arterial (TA) marcadamente elevada asintomática</b> <i>(antes "urgencia hipertensiva")</i>: Pacientes con presión arterial sistólica (PAS) &gt;180 o presión arterial diastólica (PAD) &gt;110–120 mmHg sin lesión orgánica aguda. <b>No requieren ingreso en unidad de cuidados intensivos (UCI) ni antihipertensivos intravenosos o sublinguales de rescate</b>; se manejan reinstaurando o ajustando la medicación oral de mantenimiento con descenso gradual en días (máximo 1 semana) para evitar hipoperfusión cerebral o renal.</li>
      <li><b>Presión arterial no marcadamente elevada:</b> <b>Presión arterial sistólica (PAS) ≤180 mmHg y presión arterial diastólica (PAD) ≤110 mmHg</b> (dentro del rango ≥130/80 mmHg). Su clasificación corresponde a <b>hipertensión arterial asintomática</b>, muy prevalente en hospitalización por factores reactivos (dolor, ansiedad, retención urinaria, abstinencia o suspensión de fármacos habituales). Tampoco justifica tratamiento parenteral agudo; la conducta es tratar el desencadenante y optimizar el esquema oral previo al egreso.</li>
    </ul>

    <h3>Manejo específico de las emergencias hipertensivas</h3>
    <table>
      <thead>
        <tr>
          <th>Presentación clínica</th>
          <th>Tiempo y objetivo de reducción</th>
          <th>Fármacos de primera línea</th>
          <th>Alternativas</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Hipertensión arterial (HTA) maligna</b> (con o sin microangiopatía)</td>
          <td>En <b>varias horas</b>: reducir la presión arterial media (PAM) un <b>20–25%</b></td>
          <td><b>Labetalol</b> o <b>nicardipino</b> intravenoso (i.v.)</td>
          <td>Nitroprusiato, urapidilo</td>
        </tr>
        <tr>
          <td><b>Encefalopatía hipertensiva</b></td>
          <td><b>Inmediato</b>: reducir la presión arterial media (PAM) un <b>20–25%</b></td>
          <td><b>Labetalol</b> o <b>nicardipino</b> intravenoso (i.v.)</td>
          <td>Nitroprusiato</td>
        </tr>
        <tr>
          <td><b>Ictus isquémico agudo</b></td>
          <td>Si presión arterial (PA) &gt;220/120 mmHg (sin trombólisis) o &gt;185/110 mmHg (candidato a trombólisis): en <b>1 hora</b> reducir la presión arterial media (PAM) un <b>15%</b></td>
          <td><b>Labetalol</b> o <b>nicardipino</b> intravenoso (i.v.)</td>
          <td>Nitroprusiato</td>
        </tr>
        <tr>
          <td><b>Hemorragia cerebral aguda</b></td>
          <td>Si presión arterial sistólica (PAS) &gt;180 mmHg: descenso <b>inmediato</b> a <b>presión arterial sistólica (PAS) 140–160 mmHg</b> (nunca bajar &gt;70 mmHg en la 1.ª hora si presión arterial sistólica [PAS] ≥220)</td>
          <td><b>Labetalol</b> o <b>nicardipino</b> intravenoso (i.v.)</td>
          <td>Urapidilo</td>
        </tr>
        <tr>
          <td><b>Evento coronario agudo</b></td>
          <td><b>Inmediato</b>: llevar <b>presión arterial sistólica (PAS) &lt;140 mmHg</b></td>
          <td><b>Nitroglicerina</b> + <b>labetalol</b> intravenoso (i.v.)</td>
          <td>Urapidilo</td>
        </tr>
        <tr>
          <td><b>Edema agudo de pulmón</b></td>
          <td><b>Inmediato</b>: llevar <b>presión arterial sistólica (PAS) &lt;140 mmHg</b></td>
          <td><b>Nitroprusiato</b> o <b>nitroglicerina</b> + <b>diurético de asa</b></td>
          <td>Urapidilo + diurético de asa</td>
        </tr>
        <tr>
          <td><b>Disección aórtica aguda</b></td>
          <td><b>Inmediato</b>: llevar <b>presión arterial sistólica (PAS) &lt;120 mmHg</b> y <b>frecuencia cardíaca (FC) &lt;60 latidos por minuto (lpm)</b></td>
          <td><b>Esmolol</b> + <b>nitroprusiato</b> (o nitroglicerina / nicardipino)</td>
          <td>Labetalol o metoprolol</td>
        </tr>
        <tr>
          <td><b>Preeclampsia grave / eclampsia / síndrome de hemólisis, elevación de enzimas hepáticas y plaquetopenia (HELLP)</b></td>
          <td><b>Inmediato</b>: llevar <b>presión arterial (PA) &lt;160/105 mmHg</b></td>
          <td><b>Labetalol</b> o <b>nicardipino</b> intravenoso (i.v.) + <b>sulfato de magnesio</b></td>
          <td>Hidralazina intravenosa (i.v.), nifedipino oral</td>
        </tr>
      </tbody>
    </table>

    <h2>Esquema de tratamiento actualizado y dosificación</h2>

    <h3>Medidas no farmacológicas</h3>
    <p>Constituyen la base en todos los pacientes:</p>
    <ul>
      <li><b>Restricción de sodio:</b> Máximo <b>5 g de sal/día</b> (2 g de sodio, equivalente a 1 cucharadita rasa).</li>
      <li><b>Aumento de potasio:</b> Incrementar ingesta en <b>0,5–1,0 g/día</b> mediante dieta (frutas, verduras, legumbres) o sustitutos de sal enriquecidos en potasio (75% cloruro de sodio [NaCl] / 25% cloruro de potasio [KCl]), vigilando potasio sérico en enfermedad renal crónica (ERC).</li>
      <li><b>Patrón dietético y bebidas:</b> Dieta de enfoque dietético para detener la hipertensión (DASH) o mediterránea, limitar azúcares libres a &lt;10% de la ingesta calórica, evitar alcohol (límite máximo absoluto &lt;100 g/semana o ≤2 bebidas estándar/semana) y cese total de tabaco/vapeo.</li>
      <li><b>Actividad física:</b> Ejercicio aeróbico moderado ≥150 min/semana (≥30 min, 5–7 días/semana) complementado con ejercicios de fuerza dinámicos o isométricos 2–3 veces/semana.</li>
      <li><b>Control ponderal:</b> Índice de masa corporal (IMC) saludable (20–25 kg/m²), circunferencia abdominal &lt;94 cm en hombres y &lt;80 cm en mujeres, o índice cintura/talla &lt;0,5.</li>
    </ul>

    <h3>Umbrales de inicio y metas terapéuticas</h3>
    <ul>
      <li><b>Hipertensión (≥140/90 mmHg):</b> Iniciar tratamiento farmacológico <b>de inmediato</b> junto a cambios de estilo de vida (la Sociedad Internacional de Hipertensión [ISH] 2026 permite 3 meses de estilo de vida solo si es grado 1 sin factores de riesgo, daño orgánico mediado por hipertensión [DOMH] ni comorbilidades; la Sociedad Europea de Cardiología [ESC] 2024 indica inicio farmacológico inmediato en toda hipertensión arterial [HTA] confirmada).</li>
      <li><b>Presión arterial (PA) elevada (130–139 / 80–89 mmHg):</b> Iniciar fármacos tras 3 meses de estilo de vida si el paciente presenta <b>alto riesgo cardiovascular</b>: enfermedad cardiovascular establecida, enfermedad renal crónica (ERC) moderada-grave (tasa de filtración glomerular estimada [TFGe] &lt;60 o albuminuria ≥30 mg/g), diabetes mellitus, hipercolesterolemia familiar, daño orgánico mediado por hipertensión (DOMH) o riesgo calculado a 10 años <b>≥10%</b> (escalas SCORE2 / SCORE2-OP / SCORE2-LAC).</li>
    </ul>
    <p><b>Metas de control (en un plazo máximo de 3 meses):</b></p>
    <ul>
      <li><b>Meta óptima (Sociedad Europea de Cardiología [ESC] 2024 y Sociedad Internacional de Hipertensión [ISH] 2026):</b> <b>Presión arterial sistólica (PAS) 120–129 mmHg</b> y <b>presión arterial diastólica (PAD) 70–79 mmHg</b> (&lt;130/80 mmHg en consulta y domicilio; &lt;125/75 mmHg en monitorización ambulatoria de la presión arterial [MAPA] de 24 horas), siempre que sea bien tolerada.</li>
      <li><b>Meta esencial (entornos de bajos recursos - Sociedad Internacional de Hipertensión [ISH] 2026):</b> <b>&lt;140/90 mmHg</b>.</li>
      <li><b>Pacientes especiales:</b> En mayores de ≥85 años, fragilidad moderada-grave, hipotensión ortostática sintomática o esperanza de vida &lt;3 años, individualizar con metas más laxas (<b>&lt;140 mmHg</b> o "tan baja como sea razonablemente posible").</li>
    </ul>

    <h3>Algoritmo escalonado de tratamiento farmacológico</h3>
    <p>Se abandona el inicio en monoterapia escalonada para la mayoría de hipertensos y <b>los betabloqueantes dejan de ser primera línea general</b>, reservándose para indicaciones específicas (insuficiencia cardíaca, angina, post-infarto, control de frecuencia en fibrilación auricular o embarazo). Se prioriza el uso de <b>combinaciones en un solo comprimido (SPC)</b> administradas en una sola toma diaria (preferiblemente en la mañana o en el horario que garantice mejor adherencia).</p>
    <ul>
      <li><b>Paso 1 (terapia dual a dosis bajas/estándar):</b> Inhibidor de la enzima convertidora de angiotensina (IECA) (o antagonista de los receptores de angiotensina II [ARA-II]) <b>+</b> bloqueador de los canales de calcio dihidropiridínico (BCC-DHP) <i>(preferido)</i>, o bien inhibidor de la enzima convertidora de angiotensina (IECA) / antagonista de los receptores de angiotensina II (ARA-II) + diurético tiazídico o símil-tiazida <i>(preferido en edema, intolerancia a bloqueadores de los canales de calcio [BCC], signos tempranos de insuficiencia cardíaca [IC] o post-ictus)</i>. En pacientes afrodescendientes: preferir bloqueador de los canales de calcio (BCC) + tiazida o antagonista de los receptores de angiotensina II (ARA-II) + bloqueador de los canales de calcio (BCC) / tiazida. <i>Nota:</i> La monoterapia inicial solo se reserva para pacientes con <b>presión arterial (PA) elevada (130–139/80–89 mmHg)</b>, mayores de 85 años o pacientes frágiles.</li>
      <li><b>Paso 2 (terapia dual a dosis plenas o triple a dosis bajas):</b> Escalar a dosis máximas toleradas de la combinación dual o pasar directamente a <b>triple terapia a dosis bajas</b>: inhibidor de la enzima convertidora de angiotensina (IECA) / antagonista de los receptores de angiotensina II (ARA-II) + bloqueador de los canales de calcio dihidropiridínico (BCC-DHP) + diurético tiazídico/símil-tiazida.</li>
      <li><b>Paso 3 (triple terapia a dosis plenas):</b> Inhibidor de la enzima convertidora de angiotensina (IECA) / antagonista de los receptores de angiotensina II (ARA-II) + bloqueador de los canales de calcio dihidropiridínico (BCC-DHP) + diurético tiazídico/símil-tiazida a dosis máximas recomendadas. (Si la tasa de filtración glomerular estimada [TFGe] es &lt;30 mL/min/1,73 m², sustituir tiazida convencional por <b>clortalidona</b> o un <b>diurético de asa</b> como furosemida o torasemida).</li>
      <li><b>Paso 4 (hipertensión resistente verdadera — cuarto fármaco):</b> Se define como presión arterial (PA) ≥140/90 mmHg pese a 3 fármacos a dosis máximas (incluyendo diurético), tras descartar pseudorresistencia (mala técnica, falta de adherencia, efecto bata blanca) y causas secundarias.
        <ul>
          <li><b>Primera elección:</b> <b>Espironolactona</b> a dosis bajas (si potasio [K⁺] &lt;4,5 mmol/L y tasa de filtración glomerular estimada [TFGe] ≥30 mL/min/1,73 m²).</li>
          <li><b>Alternativas si hay intolerancia (ginecomastia) o hiperpotasemia:</b> Eplerenona, amilorida, betabloqueante (bisoprolol), alfabloqueante (doxazosina), acción central (clonidina) o vasodilatador directo (hidralazina).</li>
          <li><b>Nuevas clases terapéuticas (Sociedad Internacional de Hipertensión [ISH] 2026 / Sociedad Europea de Cardiología [ESC] 2024):</b> Inhibidores de la aldosterona sintasa (<b>baxdrostat</b>, <b>lorundrostat</b>), antagonistas duales de receptores de endotelina (<b>aprocitentan</b>), antagonistas de receptores de mineralocorticoides (ARM) no esteroideos (<b>finerenona</b> en enfermedad renal crónica [ERC], <b>esaxerenona</b>) y terapia de ácido ribonucleico pequeño de interferencia (siRNA) contra angiotensinógeno (<b>zilebesiran</b>, inyección semestral). En centros expertos, considerar <b>denervación renal por catéter</b> si la tasa de filtración glomerular estimada (TFGe) es &gt;40 mL/min/1,73 m².</li>
        </ul>
      </li>
    </ul>

    <h3>Posología y dosis habituales de referencia</h3>
    <p><i>(Nota: Las guías de la Sociedad Internacional de Hipertensión [ISH] 2026 y la Sociedad Europea de Cardiología [ESC] 2024 establecen los algoritmos por clase terapéutica; las dosis estándar detalladas a continuación corresponden a la posología clínica habitual para adultos con función renal conservada).</i></p>
    <table>
      <thead>
        <tr>
          <th>Clase farmacológica</th>
          <th>Fármaco</th>
          <th>Dosis inicial habitual</th>
          <th>Dosis máxima habitual</th>
          <th>Frecuencia y observaciones clave</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Inhibidores de la enzima convertidora de angiotensina (IECA)</b></td>
          <td><b>Enalapril</b><br><b>Ramipril</b><br><b>Lisinopril</b><br><b>Perindopril</b></td>
          <td>5–10 mg<br>2,5–5 mg<br>10 mg<br>4–5 mg</td>
          <td>40 mg<br>10 mg<br>40 mg<br>8–10 mg</td>
          <td>Cada 12–24 h<br>Cada 24 h<br>Cada 24 h<br>Cada 24 h <i>(contraindicados en embarazo, estenosis renal bilateral o potasio [K⁺] &gt;5,5)</i></td>
        </tr>
        <tr>
          <td><b>Antagonistas de los receptores de angiotensina II (ARA-II)</b></td>
          <td><b>Losartán</b><br><b>Valsartán</b><br><b>Telmisartán</b><br><b>Candesartán</b><br><b>Olmesartán</b></td>
          <td>50 mg<br>80 mg<br>40 mg<br>8 mg<br>20 mg</td>
          <td>100 mg<br>320 mg<br>80 mg<br>32 mg<br>40 mg</td>
          <td>Cada 12–24 h<br>Cada 24 h<br>Cada 24 h <i>(vida media larga)</i><br>Cada 24 h<br>Cada 24 h <i>(nunca combinar inhibidor de la enzima convertidora de angiotensina [IECA] + antagonista de los receptores de angiotensina II [ARA-II])</i></td>
        </tr>
        <tr>
          <td><b>Bloqueadores de los canales de calcio dihidropiridínicos (BCC-DHP)</b></td>
          <td><b>Amlodipino</b><br><b>Nifedipino</b> (liberación prolongada [LP])</td>
          <td>5 mg<br>30 mg</td>
          <td>10 mg<br>60–90 mg</td>
          <td>Cada 24 h<br>Cada 24 h <i>(liberación prolongada; seguro en embarazo)</i></td>
        </tr>
        <tr>
          <td><b>Diuréticos tiazídicos y símiles</b></td>
          <td><b>Hidroclorotiazida</b><br><b>Clortalidona</b><br><b>Indapamida</b></td>
          <td>12,5–25 mg<br>12,5–25 mg<br>1,25–1,5 mg</td>
          <td>50 mg<br>25–50 mg<br>2,5 mg</td>
          <td>Cada 24 h (mañana)<br>Cada 24 h <i>(mayor potencia y vida media)</i><br>Cada 24 h <i>(menor impacto metabólico)</i></td>
        </tr>
        <tr>
          <td><b>Antagonistas de receptores de mineralocorticoides (ARM) (cuarta línea)</b></td>
          <td><b>Espironolactona</b><br><b>Eplerenona</b></td>
          <td>25 mg<br>25–50 mg</td>
          <td>50 mg<br>100 mg</td>
          <td>Cada 24 h <i>(vigilar potasio [K⁺] y creatinina)</i><br>Cada 12–24 h <i>(sin efectos antiandrogénicos)</i></td>
        </tr>
        <tr>
          <td><b>Betabloqueantes</b> <i>(indicaciones específicas)</i></td>
          <td><b>Bisoprolol</b><br><b>Carvedilol</b><br><b>Nebivolol</b><br><b>Labetalol</b> (oral)</td>
          <td>2,5–5 mg<br>6,25 mg c/12 h<br>5 mg<br>100 mg c/12 h</td>
          <td>10 mg<br>25 mg c/12 h<br>10 mg<br>1.200–2.400 mg/d</td>
          <td>Cada 24 h<br>Cada 12 h <i>(bloqueo α₁ y β)</i><br>Cada 24 h <i>(vasodilatador vía óxido nítrico [NO])</i><br>Cada 8–12 h <i>(primera línea en embarazo)</i></td>
        </tr>
        <tr>
          <td><b>Fármacos parenterales (emergencias)</b></td>
          <td><b>Labetalol</b> intravenoso (i.v.)<br><b>Nicardipino</b> intravenoso (i.v.)<br><b>Nitroglicerina</b> intravenosa (i.v.)<br><b>Nitroprusiato</b> intravenoso (i.v.)<br><b>Esmolol</b> intravenoso (i.v.)</td>
          <td>Bolo 20 mg en 2 min<br>5 mg/h en perfusión<br>5 mcg/min<br>0,3–0,5 mcg/kg/min<br>Bolo 500 mcg/kg</td>
          <td>Hasta 300 mg total<br>15 mg/h<br>200 mcg/min<br>10 mcg/kg/min<br>Perfusión 50–300 mcg/kg/min</td>
          <td>Repetir bolos 20–80 mg c/10 min o perfusión 0,5–2 mg/min<br>Aumentar 2,5 mg/h cada 5–15 min<br>Titular cada 5 min<br>Máximo 10 min a dosis tope (riesgo de toxicidad por cianuro)<br>Ultracorto; ideal en disección aórtica</td>
        </tr>
      </tbody>
    </table>
  `
},

'mi-2': {
  title: 'Infarto agudo en miocardio (2026)',
  html: `

       <p>El <b>infarto agudo de miocardio (IAM)</b> se define fisiopatológicamente como la necrosis o muerte celular de los cardiomiocitos provocada por una isquemia miocárdica aguda sostenida. Clínicamente, el diagnóstico exige detectar una <b>curva ascendente y/o descendente de troponinas cardíacas (cTn)</b> preferiblemente de alta sensibilidad (<b>troponinas cardíacas de alta sensibilidad [hs-cTn]</b>), acompañado de al menos uno de los siguientes criterios de isquemia aguda:</p>
    <ul>
      <li>Síntomas clínicos de isquemia miocárdica.</li>
      <li>Cambios electrocardiográficos isquémicos nuevos o presumiblemente nuevos (alteraciones del segmento ST, inversión de ondas T o bloqueo de rama izquierda de nueva aparición con correlación clínica).</li>
      <li>Desarrollo de ondas Q patológicas en el electrocardiograma (ECG).</li>
      <li>Evidencia por imagen de pérdida nueva de miocardio viable o alteración regional nueva de la motilidad parietal (acinesia/discinesia).</li>
      <li>Identificación de un trombo coronario mediante angiografía o autopsia.</li>
    </ul>

    <h3>Clasificación universal de los 5 tipos de infarto</h3>
    <p><b>Tipo 1 (aterotrombótico espontáneo):</b> Causado por la disrupción aguda de una placa aterosclerótica (rotura de la cápsula fibrosa, erosión endotelial o nódulos calcificados) con formación de un trombo intraluminal parcial o totalmente oclusivo y/o microembolización distal. Representa el <b>90% de los síndromes coronarios agudos con elevación del segmento ST (SCACEST)</b> y el <b>50–80% de los síndromes coronarios agudos sin elevación del segmento ST (SCASEST)</b>.</p>
    <p><b>Tipo 2 (desequilibrio oferta/demanda):</b> Necrosis miocárdica secundaria a un desbalance entre el aporte y el consumo miocárdico de oxígeno <b>sin</b> rotura aguda de placa ni trombosis. Puede ocurrir sobre estenosis coronarias fijas previas o en vasos sin enfermedad obstructiva (espasmo coronario, disfunción microvascular, taquiarritmias sostenidas, crisis hipertensiva, hipotensión/shock, anemia grave o hipoxemia). La mayoría cursa como síndrome coronario agudo sin elevación del segmento ST (SCASEST).</p>
    <p><b>Tipo 3 (muerte súbita cardíaca):</b> Pacientes que sufren muerte cardíaca precedida por síntomas sugestivos de isquemia y cambios electrocardiográficos (ECG) presuntamente isquémicos o fibrilación ventricular, pero fallecen antes de poder obtener muestras sanguíneas o antes de que los biomarcadores se eleven en sangre.</p>
    <p><b>Tipo 4 (relacionado con intervención coronaria percutánea [ICP]):</b></p>
    <ul>
      <li><i>4a:</i> Infarto agudo de miocardio (IAM) periprocedimiento asociado a la intervención coronaria percutánea (ICP) (detectado ≤48 horas tras el procedimiento).</li>
      <li><i>4b:</i> Infarto agudo de miocardio (IAM) secundario a trombosis del <i>stent</i>.</li>
      <li><i>4c:</i> Infarto agudo de miocardio (IAM) secundario a reestenosis intra-<i>stent</i>.</li>
    </ul>
    <p><b>Tipo 5 (relacionado con cirugía de revascularización coronaria [CABG]):</b> Infarto agudo de miocardio (IAM) periprocedimiento detectado ≤48 horas tras la cirugía de puente aortocoronario.</p>

    <h2>Fisiopatología</h2>
    <p>La acumulación progresiva de lipoproteínas de baja densidad oxidadas (LDL-ox) en la íntima arterial recluta monocitos que se diferencian en macrófagos espumosos y linfocitos T. Esta inflamación crónica libera citocinas proinflamatorias (interleucina-1 beta [IL-1β], interleucina-6 [IL-6], factor de necrosis tumoral alfa [TNF-α]) y <b>metaloproteinasas de matriz (MMPs)</b> que degradan el colágeno de la cápsula fibrosa, mientras inducen apoptosis de las células musculares lisas vasculares. El resultado es un núcleo lipídico necrótico grande cubierto por una cápsula fibrosa fina y frágil.</p>
    <p>Ante el estrés hemodinámico (cizallamiento vascular o picos hipertensivos matutinos), la cápsula fibrosa se fisura o el endotelio se erosiona. Esto expone el colágeno subendotelial, el factor de von Willebrand (vWF) y el <b>factor tisular (FT)</b> del núcleo necrótico al torrente sanguíneo.</p>
    <p>Las plaquetas se adhieren vía receptores glucoproteína Ib-IX-V (GPIb-IX-V) (al factor de von Willebrand [vWF]) y glucoproteína VI (GPVI) (al colágeno), se degranulan liberando <b>tromboxano A₂ (TXA₂)</b> y <b>difosfato de adenosina (ADP)</b> (que actúa sobre receptores <b>P2Y₁₂</b>), y sufren un cambio conformacional en sus receptores de integrina <b>glucoproteína IIb/IIIa (GP IIb/IIIa)</b>, permitiendo la agregación plaquetaria cruzada mediante puentes de fibrinógeno. El factor tisular (FT) activa el factor VIIa, desencadenando la generación explosiva de <b>trombina (factor IIa)</b>, que convierte el fibrinógeno en una malla estable de fibrina y retroalimenta la activación plaquetaria.</p>
    <p>La mayor incidencia de infarto agudo de miocardio (IAM) ocurre en las primeras horas de la mañana debido al pico fisiológico de cortisol y catecolaminas, aumento de la agregabilidad plaquetaria, incremento del tono α-adrenérgico vasoconstrictor y disminución de la actividad fibrinolítica endógena (aumento del inhibidor del activador del plasminógeno-1 [PAI-1]).</p>

    <h3>Fisiopatología diferencial: SCASEST vs. SCACEST</h3>
    <p><b>Síndrome coronario agudo sin elevación del segmento ST (SCASEST) (oclusión parcial / subendocárdica):</b> El trombo es rico en plaquetas ("trombo blanco") y <b>no ocluye totalmente</b> la luz del vaso epicárdico (o lo hace de forma intermitente). Se produce una caída crítica del flujo distal y <b>microembolización</b> de agregados plaquetarios hacia la microcirculación intramiocárdica. Como el subendocardio soporta la mayor tensión parietal durante la sístole y recibe perfusión casi exclusivamente en diástole, es la capa más vulnerable: sufre <b>isquemia subendocárdica</b> (infradesnivel del segmento ST) y micronecrosis focal (infarto agudo de miocardio sin elevación del segmento ST [IAMSEST]) o isquemia sin necrosis detectable (angina inestable). Además, la disfunción endotelial reduce el óxido nítrico (NO) y favorece vasoconstricción paradójica mediada por tromboxano A₂ (TXA₂) y serotonina.</p>
    <p><b>Síndrome coronario agudo con elevación del segmento ST (SCACEST) (oclusión total / transmural):</b> La rotura de placa genera un trombo oclusivo rico en fibrina y eritrocitos ("trombo rojo") que interrumpe por completo el flujo anterógrado (flujo trombólisis en el infarto de miocardio [TIMI] 0). Esto provoca <b>isquemia transmural inmediata</b> de todo el espesor de la pared irrigada (elevación del segmento ST).</p>

    <h3>Cascada metabólica intracelular y fenómeno de frente de onda</h3>
    <p>Al cesar la fosforilación oxidativa mitocondrial en segundos, el cardiomiocito recurre a la glucólisis anaerobia. El trifosfato de adenosina (ATP) cae drásticamente y se acumulan <b>lactato, hidrogeniones (H⁺) y adenosina</b>. La adenosina estimula las terminaciones nociceptivas aferentes cardíacas (fibras C y fibras A delta [Aδ]), generando dolor anginoso.</p>
    <p>La acidosis intracelular activa el intercambiador sodio/hidrógeno (Na⁺/H⁺), elevando el sodio (Na⁺) intracelular, lo que a su vez invierte el intercambiador sodio/calcio (Na⁺/Ca²⁺) y paraliza las bombas calcio-adenosina trifosfatasa (Ca²⁺-ATPasa) del retículo sarcoplásmico (SERCA) dependientes de trifosfato de adenosina (ATP). La sobrecarga citosólica de calcio (Ca²⁺) activa proteasas (calpaínas), fosfolipasas y endonucleasas, y abre el <b>poro de transición de permeabilidad mitocondrial (mPTP)</b>, conduciendo a edema celular, rotura del sarcolema (liberación de troponinas a la circulación) y necrosis oncótica.</p>
    <p>La necrosis no es instantánea; avanza de forma exponencial desde el <b>subendocardio hacia el epicardio</b>:</p>
    <ul>
      <li><b>45 minutos:</b> ~35% del área en riesgo sufre necrosis irreversible.</li>
      <li><b>3 horas:</b> ~65% de necrosis.</li>
      <li><b>6 horas:</b> ~75% de necrosis.</li>
    </ul>
    <p><i>Determinantes del tamaño final del infarto:</i> Masa ventricular irrigada por el vaso culpable, presencia de circulación colateral previa, demanda miocárdica de oxígeno (O₂) durante la oclusión y precocidad de la reperfusión.</p>
    <p><b>Consecuencias mecánicas y remodelado:</b> Disfunción contráctil reversible post-isquémica a pesar de haber restaurado el flujo sanguíneo (por estrés oxidativo de reperfusión y desensibilización al calcio). <b>Hibernación miocárdica:</b> Hipocontractilidad adaptativa crónica ante hipoperfusión persistente en miocardio aún viable. La expansión del segmento necrótico adelgaza la pared infartada, mientras que la sobrecarga de volumen y presión activa el sistema renina-angiotensina-aldosterona (SRAA) y el sistema nervioso simpático (SNS), induciendo hipertrofia excéntrica de los segmentos no infartados, dilatación cavitaria, disfunción sistólica progresiva e <b>insuficiencia cardíaca (IC)</b>.</p>

    <h2>Cuadro clínico</h2>
    <p><b>Epidemiología del dolor torácico en urgencias:</b> Solo alrededor del <b>15%</b> de los pacientes que consultan por dolor torácico agudo tienen un infarto agudo de miocardio (IAM) confirmado, el <b>5%</b> presenta angina inestable y otro <b>5%</b> otra cardiopatía aguda; en el <b>75%</b> restante el origen no es cardíaco.</p>
    <p><b>Presentación típica:</b> Dolor o malestar retroesternal opresivo, constrictivo o urente, prolongado (<b>&gt;20 minutos</b> en reposo), de mayor intensidad que la angina estable y que <b>no cede</b> con el reposo ni completamente con nitratos sublinguales. Suele irradiarse al brazo izquierdo (borde cubital), ambos brazos, cuello, mandíbula, hombros o epigastrio.</p>
    <p><b>Equivalentes anginosos y disparidades:</b> La isquemia intensa puede manifestarse con diaforesis fría, náuseas, vómitos, disnea súbita, debilidad extrema o síncope, incluso en ausencia de dolor torácico típico. Estos síntomas atípicos o sin dolor torácico son significativamente más frecuentes en <b>mujeres</b> (quienes suelen presentarse en promedio 10 años más tarde que los hombres), <b>adultos mayores</b> y pacientes con <b>diabetes mellitus (DM)</b> (por neuropatía autonómica cardíaca).</p>
    <p><b>Hallazgos en la exploración física (orientación topográfica):</b></p>
    <ul>
      <li><i>Infarto anterior:</i> Predomina la descarga simpática/adrenérgica con <b>taquicardia e hipertensión arterial (HTA)</b>.</li>
      <li><i>Infarto inferior:</i> Predomina la hipertonía vagal (reflejo de Bezold-Jarisch) con <b>bradicardia sinusal e hipotensión arterial</b>.</li>
      <li><i>Infarto de ventrículo derecho (asociado al 30–50% de los infartos inferiores):</i> Tríada clásica de <b>hipotensión arterial, ingurgitación yugular (signo de Kussmaul) y campos pulmonares limpios</b> (ausencia de crepitantes).</li>
    </ul>
    <p><b>Auscultación:</b> <b>Cuarto ruido cardíaco (R₄)</b> por pérdida de distensibilidad ventricular; <b>tercer ruido cardíaco (R₃)</b> con ritmo de galope y estertores crepitantes bibasales si existe fallo ventricular izquierdo (clasificación de Killip-Kimball II–IV); o un <b>soplo holosistólico apical nuevo</b> por disfunción isquémica o rotura del músculo papilar (insuficiencia mitral aguda).</p>

    <h2>Síndrome coronario agudo sin elevación del ST (SCASEST)</h2>
    <p>La angina inestable (AI) y el infarto de miocardio sin elevación del segmento ST (IAMSEST) comparten fisiopatología y abordaje inicial, diferenciándose por la presencia de necrosis miocárdica detectable mediante troponinas.</p>

    <h3>Diagnóstico de SCASEST</h3>

    <h4>Electrocardiograma (ECG) de 12 derivaciones en ≤10 minutos</h4>
    <p><b>Hallazgos diagnósticos (guías del Colegio Estadounidense de Cardiología [ACC] y la Asociación Estadounidense del Corazón [AHA] 2025):</b> Infradesnivel horizontal o descendente del segmento ST <b>≥0,5 mm</b> en ≥2 derivaciones contiguas, inversión de ondas T <b>&gt;1 mm</b> en ≥2 derivaciones contiguas con onda R prominente (relación onda R/onda S [R/S] &gt;1), o elevación transitoria del segmento ST. Un electrocardiograma (ECG) inicial normal o con cambios inespecíficos <b>no descarta</b> un síndrome coronario agudo sin elevación del segmento ST (SCASEST); deben realizarse electrocardiogramas (ECG) seriados si persisten los síntomas. Si hay infradesnivel aislado del segmento ST ≥0,5 mm en derivaciones V₁–V₃, deben colocarse <b>derivaciones posteriores (V₇–V₉)</b> para descartar un síndrome coronario agudo con elevación del segmento ST (SCACEST) posterior verdadero por oclusión de la arteria circunfleja.</p>

    <h4>Biomarcadores de necrosis</h4>
    <p>Las troponinas cardíacas de alta sensibilidad (hs-cTn) deben solicitarse de inmediato al ingreso. Si la muestra inicial no es diagnóstica, se repite a las <b>1–2 horas</b> para <b>troponinas cardíacas de alta sensibilidad (hs-cTn)</b> (o a las <b>3–6 horas</b> si se usa troponina convencional) para evaluar la curva dinámica ("delta"):</p>
    <ul>
      <li><i>Infarto agudo de miocardio sin elevación del segmento ST (IAMSEST):</i> Al menos un valor &gt;percentil 99 con patrón ascendente o descendente.</li>
      <li><i>Angina inestable:</i> Troponinas seriadas normales (&lt;percentil 99) con clínica altamente sugestiva.</li>
    </ul>

    <h4>Estratificación de riesgo y estrategia invasiva</h4>
    <p>Se evalúa mediante las escalas Registro Global de Eventos Coronarios Agudos (GRACE) 2.0 y Trombólisis en el Infarto de Miocardio (TIMI):</p>
    <ul>
      <li><i>Muy alto riesgo / inestable</i> (shock cardiogénico, edema agudo de pulmón, angina refractaria, inestabilidad hemodinámica o arritmias ventriculares sostenidas como taquicardia ventricular [TV] o fibrilación ventricular [FV]): <b>Estrategia invasiva inmediata (&lt;2 horas)</b>.</li>
      <li><i>Alto riesgo</i> (puntuación Registro Global de Eventos Coronarios Agudos [GRACE] &gt;140, ascenso pronunciado de troponinas o cambios dinámicos del segmento ST): <b>Estrategia invasiva temprana (&lt;24 horas)</b>.</li>
      <li><i>Riesgo intermedio</i> (puntuación Registro Global de Eventos Coronarios Agudos [GRACE] 109–140, sin síntomas activos y troponinas estables/en descenso): <b>Estrategia invasiva antes del alta (&lt;72 horas)</b>.</li>
      <li><i>Bajo riesgo</i> (Registro Global de Eventos Coronarios Agudos [GRACE] &lt;109, Trombólisis en el Infarto de Miocardio [TIMI] &lt;2, troponinas negativas): Estrategia invasiva selectiva guiada por pruebas no invasivas de detección de isquemia o angiotomografía coronaria (CCTA) antes del alta.</li>
    </ul>

    <h3>Tratamiento farmacológico inicial del SCASEST</h3>
    <p><b>Antiagregación plaquetaria dual (DAPT):</b></p>
    <ul>
      <li><b>Ácido acetilsalicílico (aspirina):</b> Dosis de carga de <b>162–325 mg</b> (masticada, sin cubierta entérica para absorción rápida), seguida de mantenimiento de <b>75–100 mg/día</b>.</li>
      <li><b>Inhibidor oral del receptor P2Y₁₂:</b> <i>De elección (clase 1):</i> <b>Ticagrelor</b> (carga <b>180 mg</b>, mantenimiento <b>90 mg cada 12 horas [c/12 h]</b>) o <b>prasugrel</b> (carga <b>60 mg</b>, mantenimiento <b>10 mg/día</b> —o 5 mg/día si peso &lt;60 kg o edad ≥75 años—; <b>contraindicado</b> si hay antecedente de ictus o accidente isquémico transitorio [AIT] previo y debe administrarse tras conocer la anatomía coronaria en intervención coronaria percutánea [ICP]). <i>Alternativa:</i> <b>Clopidogrel</b> (carga <b>300–600 mg</b>, mantenimiento <b>75 mg/día</b>) cuando ticagrelor o prasugrel no estén disponibles, no se toleren o exista alto riesgo hemorrágico.</li>
    </ul>
    <p><b>Anticoagulación parenteral (clase 1 hasta la revascularización):</b></p>
    <ul>
      <li><b>Heparina no fraccionada (HNF):</b> Bolo intravenoso (IV) de <b>60 UI/kg</b> (máximo 4.000 UI) + infusión de <b>12 UI/kg/h</b> (máximo 1.000 UI/h) ajustada a tiempo de tromboplastina parcial activada (TTPa) de 60–80 s (preferida si va a intervención coronaria percutánea [ICP] temprana).</li>
      <li><b>Enoxaparina:</b> <b>1 mg/kg subcutánea (SC) cada 12 horas</b> (ajustar a 1 mg/kg cada 24 horas [c/24 h] si la tasa de filtración glomerular [TFG] es &lt;30 mL/min).</li>
      <li><b>Fondaparinux:</b> <b>2,5 mg subcutánea (SC) cada 24 horas</b> (mayor seguridad hemorrágica si no se planea estrategia invasiva temprana, pero <b>no</b> debe usarse como único anticoagulante durante intervención coronaria percutánea [ICP] por riesgo de trombosis de catéter).</li>
    </ul>
    <p><b>Terapia antiisquémica, analgésica y estabilizadora:</b></p>
    <ul>
      <li><b>Oxígeno suplementario:</b> Solo si la saturación de oxígeno (SatO₂) es &lt;90% (meta &gt;90%). La administración rutinaria con saturación de oxígeno (SatO₂) &gt;90% es perjudicial o sin beneficio (vasoconstricción coronaria y estrés oxidativo).</li>
      <li><b>Nitroglicerina:</b> <b>0,3–0,4 mg sublingual</b> cada 5 min (máximo 3 dosis) o infusión intravenosa (IV) (iniciando a 10 μg/min) si persiste el dolor, hay hipertensión arterial (HTA) o edema pulmonar. <i>Contraindicaciones absolutas:</i> Presión arterial sistólica (PAS) &lt;90 mmHg, caída &gt;30 mmHg respecto a basal, sospecha de <b>infarto de ventrículo derecho</b> o uso reciente de inhibidores de la fosfodiesterasa tipo 5 (PDE-5) (12 h para avanafilo, 24 h para sildenafilo/vardenafilo, 48 h para tadalafilo).</li>
      <li><b>Morfina intravenosa (IV):</b> <b>2–4 mg intravenosa (IV)</b> (repetible cada 5–15 min) reservada exclusivamente para dolor refractario a nitratos (puede retrasar la absorción gastrointestinal de los inhibidores del receptor P2Y₁₂ orales). <i>Evitar antiinflamatorios no esteroideos (AINEs) no aspirínicos</i> por riesgo de rotura cardíaca y eventos cardiovasculares adversos mayores (MACE).</li>
      <li><b>Betabloqueantes orales:</b> Iniciar en las primeras <b>&lt;24 horas</b> (por ejemplo, metoprolol, bisoprolol o carvedilol a dosis bajas) en pacientes estables sin signos de insuficiencia cardíaca aguda (Killip-Kimball II–IV), riesgo de shock cardiogénico, bradicardia grave o bloqueo auriculoventricular (AV) de 2.º–3.º grado.</li>
      <li><b>Estatinas de alta intensidad (clase 1):</b> <b>Atorvastatina 40–80 mg/día</b> o <b>rosuvastatina 20–40 mg/día</b> desde el ingreso (efecto pleiotrópico antiinflamatorio y estabilizador de placa, además de reducir el colesterol de lipoproteínas de baja densidad [LDL-C] &gt;50%).</li>
    </ul>
    <p><b>Carga antiisquémica:</b></p>
    <ul>
      <li><b>Clopidogrel:</b> 300 mg (antiagregante plaquetario, potencia el efecto de la aspirina).</li>
      <li><b>Aspirina:</b> 325 mg (antiagregante plaquetario).</li>
      <li><b>Enoxaparina:</b> 1 mg/kg (anticoagulante, reduce eventos trombóticos).</li>
      <li><b>Estatina:</b> Atorvastatina 40–80 mg (estabiliza placa de ateroma).</li>
    </ul>

    <h2>Síndrome coronario agudo con elevación del ST (SCACEST)</h2>
    <p>El <b>síndrome coronario agudo con elevación del segmento ST (SCACEST)</b> es una emergencia tiempo-dependiente producida por la <b>oclusión trombótica completa y persistente</b> de una arteria coronaria epicárdica.</p>

    <h3>Criterios electrocardiográficos diagnósticos en ≤10 minutos</h3>
    <p>Elevación nueva o presumiblemente nueva del segmento ST medida en el <b>punto J</b> en <b>≥2 derivaciones anatómicamente contiguas</b>:</p>
    <ul>
      <li><b>Derivaciones V₂–V₃:</b> Hombres ≥40 años: <b>≥2,0 mm</b>; hombres &lt;40 años: <b>≥2,5 mm</b>; mujeres (cualquier edad): <b>≥1,5 mm</b>.</li>
      <li><b>Resto de derivaciones (incluyendo V₇–V₉ posteriores y V₃R–V₄R derechas):</b> <b>≥1,0 mm</b>.</li>
    </ul>
    <p><i>Nota clave:</i> Ante el hallazgo electrocardiográfico de síndrome coronario agudo con elevación del segmento ST (SCACEST), <b>se activa de inmediato la terapia de reperfusión sin esperar el resultado de las troponinas</b>.</p>

    <h3>Estrategias de reperfusión</h3>
    <p><b>Angioplastia coronaria percutánea primaria (ICPp):</b> Indicada en todo paciente con síndrome coronario agudo con elevación del segmento ST (SCACEST) de <b>&lt;12 horas</b> de evolución (y razonable entre <b>12 y 24 horas</b> si persiste isquemia o el área en riesgo es extensa). Metas de tiempo: tiempo primer contacto médico (PCM)-a-dispositivo <b>≤90 minutos</b> en centros con hemodinamia, o <b>≤120 minutos</b> si requiere traslado desde un hospital sin sala de hemodinamia. Abordaje ideal: acceso <b>radial</b> sobre el femoral (reduce sangrado mayor, complicaciones vasculares y mortalidad), acompañado de aspirina + prasugrel o ticagrelor + anticoagulación (heparina no fraccionada [HNF] o bivalirudina).</p>
    <p><b>Fibrinólisis farmacológica (estrategia farmacoinvasiva):</b> Indicada cuando el paciente consulta en un hospital sin hemodinamia en las primeras <b>&lt;12 horas</b> desde el inicio de los síntomas y el tiempo estimado de traslado para angioplastia coronaria percutánea primaria (ICPp) supera los <b>120 minutos</b> (siempre que no existan contraindicaciones). Meta puerta-aguja: <b>≤30 minutos</b>. Fármacos fibrinoespecíficos de elección: <b>tenecteplase (TNK-tPA)</b> en bolo intravenoso (IV) único ajustado al peso (30–50 mg), <b>alteplase (tPA)</b> en infusión de 90 min, o <b>reteplase (rPA)</b>. Terapia antitrombótica coadyuvante: aspirina (162–325 mg) + <b>clopidogrel</b> (carga <b>300 mg</b> si ≤75 años; <b>75 mg</b> sin carga si &gt;75 años; <i>no</i> usar prasugrel ni ticagrelor concurrentemente con el fibrinolítico) + <b>enoxaparina</b> (bolo intravenoso [IV] 30 mg seguido a los 15 min de 1 mg/kg subcutánea [SC] cada 12 horas [c/12 h] si &lt;75 años; sin bolo intravenoso [IV] y 0,75 mg/kg subcutánea [SC] cada 12 horas [c/12 h] si ≥75 años). Traslado obligado a centro con intervención coronaria percutánea (ICP): si falla la reperfusión a los 60–90 min (resolución del segmento ST &lt;50% en cara anterior o &lt;70% en cara inferior, persistencia del dolor o inestabilidad), realizar <b>intervención coronaria percutánea (ICP) de rescate inmediata</b>; si la fibrinólisis es exitosa, realizar angiografía coronaria sistemática temprana entre las <b>2 y 24 horas</b> posteriores.</p>

    <h2>Síndrome coronario crónico (SCC): angina estable</h2>
    <p>Es la manifestación clínica más frecuente de la cardiopatía isquémica crónica. Se caracteriza por episodios transitorios y predecibles de isquemia miocárdica desencadenados por un aumento de la demanda de oxígeno (ejercicio físico, estrés emocional, frío o comidas copiosas) sobre una <b>estenosis coronaria fija</b> causada por una placa aterosclerótica estable (cápsula fibrosa gruesa, sin trombosis aguda).</p>

    <h3>Diferenciación técnica: angina estable vs. angina inestable</h3>
    <table>
      <thead>
        <tr>
          <th>Característica clínica</th>
          <th>Angina estable (síndrome coronario crónico [SCC])</th>
          <th>Angina inestable (síndrome coronario agudo sin elevación del segmento ST [SCASEST])</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Sustrato fisiopatológico</b></td>
          <td>Placa aterosclerótica estable con estenosis luminal fija (&gt;70%).</td>
          <td>Disrupción aguda de placa con trombo suboclusivo dinámico.</td>
        </tr>
        <tr>
          <td><b>Desencadenante / umbral</b></td>
          <td>Esfuerzo físico o estrés emocional; umbral constante y predecible.</td>
          <td>Aparece en <b>reposo</b>, ante mínimos esfuerzos o patrón <i>in crescendo</i>.</td>
        </tr>
        <tr>
          <td><b>Duración del episodio</b></td>
          <td>Corta: <b>2 a 10 minutos</b>.</td>
          <td>Prolongada: <b>&gt;20 minutos</b>.</td>
        </tr>
        <tr>
          <td><b>Respuesta a nitratos / reposo</b></td>
          <td>Alivio rápido y completo en &lt;5 minutos.</td>
          <td>Respuesta incompleta, transitoria o refractaria.</td>
        </tr>
        <tr>
          <td><b>Troponinas (troponinas cardíacas de alta sensibilidad [hs-cTn])</b></td>
          <td>Normales.</td>
          <td>Normales (&lt;percentil 99), pero con alto riesgo de progresar a infarto agudo de miocardio (IAM).</td>
        </tr>
      </tbody>
    </table>

    <h3>Factores de riesgo cardiovascular</h3>
    <p><b>Modificables:</b></p>
    <ul>
      <li>Hipertensión arterial (HTA) (estrés mecánico endotelial).</li>
      <li>Dislipidemia (colesterol de lipoproteínas de baja densidad [LDL-C] elevado, triglicéridos altos, colesterol de lipoproteínas de alta densidad [HDL-C] bajo).</li>
      <li>Diabetes mellitus (DM) (glicosilación avanzada y disfunción microvascular).</li>
      <li>Tabaquismo (estrés oxidativo, inflamación y vasoespasmo).</li>
      <li>Obesidad visceral/abdominal.</li>
      <li>Sedentarismo.</li>
      <li>Dieta aterogénica.</li>
      <li>Estrés psicosocial crónico.</li>
    </ul>
    <p><b>No modificables:</b></p>
    <ul>
      <li>Edad (hombres &gt;45 años, mujeres &gt;55 años).</li>
      <li>Sexo masculino (el riesgo en mujeres se equipara tras la menopausia).</li>
      <li>Antecedentes familiares de enfermedad coronaria prematura (familiar de 1.º grado hombre &lt;55 años o mujer &lt;65 años) y predisposición genética.</li>
    </ul>

    <h3>Manejo farmacológico del síndrome coronario crónico</h3>
    <ul>
      <li><b>1. Betabloqueantes cardioselectivos (1.ª línea):</b> <b>Bisoprolol</b> (iniciar 1,25–2,5 mg/día, titular hasta 10 mg/día) o metoprolol succinato. Reducen frecuencia cardíaca (FC), contractilidad y presión arterial (PA), disminuyendo el consumo miocárdico de oxígeno (O₂) y prolongando el tiempo de perfusión diastólica (objetivo de frecuencia cardíaca [FC] en reposo: <b>55–60 latidos por minuto [lpm]</b>).</li>
      <li><b>2. Calcioantagonistas (alternativa o combinación):</b> Amlodipino (dihidropiridínico) o diltiazem/verapamilo (no dihidropiridínicos, si hay contraindicación a betabloqueantes).</li>
      <li><b>3. Nitratos de acción corta (rescate):</b> <b>Nitroglicerina 0,4–0,5 mg sublingual</b> al inicio del dolor o de forma profiláctica 5 minutos antes de un esfuerzo predecible.</li>
    </ul>
    <p><b>Para prevención de infarto agudo de miocardio (IAM) y muerte súbita:</b></p>
    <ul>
      <li><b>Antiagregación:</b> <b>Aspirina 75–100 mg/día</b> de por vida (o clopidogrel 75 mg/día si hay intolerancia).</li>
      <li><b>Hipolipemiantes de alta intensidad:</b> <b>Atorvastatina 40–80 mg/día</b> o <b>rosuvastatina 20–40 mg/día</b> (meta de colesterol de lipoproteínas de baja densidad [LDL-C] &lt;55 mg/dL en muy alto riesgo; añadir ezetimibe o inhibidores de la proproteína convertasa subtilisina/kexina tipo 9 [PCSK9] si no se alcanza la meta).</li>
      <li><b>Inhibidores de la enzima convertidora de angiotensina (IECA) / antagonistas de los receptores de angiotensina II (ARA-II):</b> Indicados especialmente si coexisten hipertensión arterial (HTA), diabetes mellitus (DM), enfermedad renal crónica (ERC) o fracción de eyección del ventrículo izquierdo (FEVI) &lt;40%.</li>
    </ul>

    <h2>Prevención secundaria post-alta y complicaciones agudas</h2>
    <p><b>Complicaciones agudas:</b></p>
    <ul>
      <li><b>Eléctricas:</b> Fibrilación ventricular (FV)/taquicardia ventricular (TV) (causa principal de muerte extrahospitalaria en las primeras horas), fibrilación auricular (FA) <i>de novo</i> y bloqueos auriculoventriculares (AV).</li>
      <li><b>Mecánicas (3–7 días post-infarto agudo de miocardio [IAM]):</b> Rotura de pared libre (taponamiento cardíaco y disociación electromecánica), rotura del tabique interventricular (comunicación interventricular con soplo holosistólico rudo paraesternal) y rotura de músculo papilar (edema agudo de pulmón fulminante por insuficiencia mitral aguda).</li>
      <li><b>Pericarditis:</b> Temprana (1–3 días post-infarto de miocardio [IM] transmural) o tardía/autoinmune (<b>síndrome de Dressler</b>, semanas después).</li>
    </ul>
    <p><b>Pilares al egreso hospitalario:</b></p>
    <ul>
      <li><b>Ecocardiograma transtorácico</b> previo al alta para evaluar fracción de eyección del ventrículo izquierdo (FEVI), descartar trombo intraventricular y complicaciones mecánicas.</li>
      <li><b>Antiagregación plaquetaria dual (DAPT) por 12 meses</b> como estrategia estándar (en pacientes con alto riesgo de sangrado puede desescalarse o pasar a monoterapia con ticagrelor tras 1–3 meses post-intervención coronaria percutánea [ICP]).</li>
      <li><b>Inhibidores del sistema renina-angiotensina-aldosterona (SRAA) (inhibidores de la enzima convertidora de angiotensina [IECA] / antagonistas de los receptores de angiotensina II [ARA-II])</b> y <b>antagonistas del receptor mineralocorticoide (ARM) (eplerenona/espironolactona)</b> si la fracción de eyección del ventrículo izquierdo (FEVI) es &lt;40% con síntomas de insuficiencia cardíaca (IC) o diabetes mellitus (DM).</li>
      <li><b>Control lipídico estricto:</b> Reevaluar perfil lipídico en ayunas a las <b>4–8 semanas</b> del alta (meta de colesterol de lipoproteínas de baja densidad [LDL-C] &lt;55 mg/dL).</li>
      <li><b>Rehabilitación cardíaca</b> estructurada (clase 1) y <b>vacunación anual contra influenza</b> (clase 1, reduce eventos cardiovasculares adversos mayores [MACE] y mortalidad cardiovascular).</li>
    </ul>

    <h3>Oclusión miocárdica (OMI) vs. no oclusión miocárdica (NOMI)</h3>
    <p>El enfoque <b>oclusión miocárdica (OMI)</b> y <b>no oclusión miocárdica (NOMI)</b> clasifica el infarto según exista o no <b>oclusión coronaria aguda</b> (y necesidad de reperfusión emergente), en lugar de depender exclusivamente de cumplir los umbrales clásicos de elevación del segmento ST.</p>
    <p><b>Oclusión miocárdica (OMI):</b> Infarto por oclusión coronaria aguda, con o sin criterios clásicos de infarto de miocardio con elevación del segmento ST (STEMI). Obliga a buscar <b>equivalentes o signos precoces de oclusión</b> en el electrocardiograma (ECG): <i>ondas T hiperagudas</i>, <i>patrón de de Winter</i>, <i>isquemia posterior</i> (infradesnivel en V₁–V₃ con confirmación en V₇–V₉), <i>cambios recíprocos</i> (como depresión en derivación aVL en oclusión inferior) o <i>criterios de Sgarbossa</i> en bloqueo de rama izquierda del haz de His (BRIHH) o marcapasos.</p>
    <p><b>No oclusión miocárdica (NOMI):</b> Infarto sin oclusión coronaria aguda en el momento de la evaluación (lesión no oclusiva, microembolización, vasoespasmo o desbalance oferta/demanda). El manejo prioriza estabilización médica y estrategia invasiva según estratificación de riesgo.</p>
  `
},

'mi-3': {
  title: 'Insuficiencia cardíaca congestiva (2026)',
  html: `
  
    <p>La <b>insuficiencia cardíaca (IC)</b> es un síndrome clínico complejo, progresivo y multisistémico originado por cualquier anomalía estructural o funcional del llenado ventricular o de la eyección sanguínea. Desde el punto de vista hemodinámico, se define como la incapacidad del corazón para bombear un gasto cardíaco (GC = volumen sistólico [VS] × frecuencia cardíaca [FC]) acorde a los requerimientos metabólicos de los tejidos periféricos en reposo o durante el ejercicio, o por lograrlo únicamente a expensas de una elevación patológica de las presiones de llenado intracardíacas y venosas retrógradas.</p>

    <h2>Clasificaciones</h2>

    <h3>Clasificación hemodinámica clínica de Stevenson (Nohria-Stevenson)</h3>
    <p>Evalúa a pie de cama la presencia de <b>congestión</b> (ortopnea, ingurgitación yugular [IY], crepitantes, edemas, ascitis) y la <b>perfusión periférica</b> (temperatura distal, relleno capilar, presión de pulso, estado mental, diuresis) para guiar la terapia inmediata:</p>
    <table>
      <thead>
        <tr>
          <th>Perfil de Stevenson</th>
          <th>Denominación clínica</th>
          <th>Congestión</th>
          <th>Perfusión periférica</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Perfil A</b></td>
          <td><b>Caliente y seco</b> <i>(compensado)</i></td>
          <td>Ausente</td>
          <td>Adecuada</td>
        </tr>
        <tr>
          <td><b>Perfil B</b></td>
          <td><b>Caliente y húmedo</b> <i>(más frecuente, ~70%)</i></td>
          <td><b>Presente</b></td>
          <td>Adecuada</td>
        </tr>
        <tr>
          <td><b>Perfil L</b></td>
          <td><b>Frío y seco</b> <i>(hipovolémico)</i></td>
          <td>Ausente</td>
          <td><b>Disminuida</b></td>
        </tr>
        <tr>
          <td><b>Perfil C</b></td>
          <td><b>Frío y húmedo</b> <i>(peor pronóstico)</i></td>
          <td><b>Presente</b></td>
          <td><b>Disminuida</b></td>
        </tr>
      </tbody>
    </table>
    <p><i>(Su equivalente invasivo mediante catéter de Swan-Ganz es la <b>clasificación de Forrester</b>, que cruza el índice cardíaco [punto de corte 2,2 L/min/m²] con la presión capilar pulmonar [punto de corte 18 mmHg]).</i></p>

    <h3>Clasificación funcional de la NYHA</h3>
    <p>Es una escala dinámica que evalúa la limitación sintomática durante la actividad física:</p>
    <table>
      <thead>
        <tr>
          <th>Clase funcional</th>
          <th>Criterio clínico</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Clase I</b></td>
          <td>Sin limitación de la actividad física habitual; el ejercicio ordinario no causa disnea ni fatiga.</td>
        </tr>
        <tr>
          <td><b>Clase II</b></td>
          <td>Ligera limitación; asintomático en reposo, pero la actividad física ordinaria provoca síntomas.</td>
        </tr>
        <tr>
          <td><b>Clase III</b></td>
          <td>Marcada limitación; asintomático en reposo, pero esfuerzos menores a los ordinarios desencadenan síntomas.</td>
        </tr>
        <tr>
          <td><b>Clase IV</b></td>
          <td>Incapacidad para realizar cualquier actividad sin molestias; síntomas presentes incluso en reposo.</td>
        </tr>
      </tbody>
    </table>

    <h3>Estadios evolutivos (ACC/AHA y guía ESC 2026)</h3>
    <p>Es una clasificación unidireccional que refleja la progresión anatómica y clínica de la enfermedad:</p>
    <table>
      <thead>
        <tr>
          <th>Estadio</th>
          <th>Denominación</th>
          <th>Características definitorias</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Estadio A</b></td>
          <td><b>En riesgo de insuficiencia cardíaca (IC)</b></td>
          <td>Factores de riesgo (hipertensión arterial [HTA], diabetes mellitus tipo 2 [DM2], obesidad, cardiotóxicos) sin cardiopatía estructural, sin síntomas ni biomarcadores elevados.</td>
        </tr>
        <tr>
          <td><b>Estadio B</b></td>
          <td><b>Pre-insuficiencia cardíaca (Pre-IC)</b></td>
          <td>Asintomático, pero con evidencia de cardiopatía estructural, disfunción ventricular o elevación persistente de péptidos natriuréticos/troponinas.</td>
        </tr>
        <tr>
          <td><b>Estadio C</b></td>
          <td><b>Insuficiencia cardíaca (IC) sintomática</b></td>
          <td>Cardiopatía estructural asociada a síntomas o signos actuales o previos de insuficiencia cardíaca (IC).</td>
        </tr>
        <tr>
          <td><b>Estadio D</b></td>
          <td><b>Insuficiencia cardíaca (IC) avanzada</b></td>
          <td>Síntomas graves refractarios (Nueva York Heart Association [NYHA] III–IV) pese a terapia óptima, candidatos a asistencia mecánica, trasplante o cuidados paliativos.</td>
        </tr>
      </tbody>
    </table>

    <h3>Clasificación por fracción de eyección (actualización ESC 2026)</h3>
    <p>La guía de la Sociedad Europea de Cardiología (ESC) 2026 simplifica la clasificación eliminando la antigua categoría intermedia (41–49%) y unificando dos grandes fenotipos:</p>
    <table>
      <thead>
        <tr>
          <th>Fenotipo</th>
          <th>Criterio de fracción de eyección del ventrículo izquierdo (FEVI)</th>
          <th>Criterios complementarios</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Insuficiencia cardíaca (IC) con fracción de eyección del ventrículo izquierdo (FEVI) reducida (ICFEr)</b></td>
          <td><b>Fracción de eyección del ventrículo izquierdo (FEVI) &lt;50%</b></td>
          <td>Síntomas y/o signos típicos de insuficiencia cardíaca (IC). Incluye el subgrupo de <b>insuficiencia cardíaca (IC) con fracción de eyección del ventrículo izquierdo (FEVI) mejorada</b> cuando la fracción de eyección del ventrículo izquierdo (FEVI) sube ≥10 puntos porcentuales hasta &gt;40%.</td>
        </tr>
        <tr>
          <td><b>Insuficiencia cardíaca (IC) con fracción de eyección del ventrículo izquierdo (FEVI) preservada (ICFEp)</b></td>
          <td><b>Fracción de eyección del ventrículo izquierdo (FEVI) &gt;50%</b> <i>(sin descenso previo &lt;50%)</i></td>
          <td>Síntomas y/o signos típicos + evidencia objetiva de disfunción diastólica/estructural + péptidos natriuréticos elevados.</td>
        </tr>
      </tbody>
    </table>

    <h2>Fisiopatología</h2>

    <h3>Deterioro de la mecánica ventricular</h3>
    <p>El punto de partida de la insuficiencia cardíaca (IC) es la pérdida de la eficiencia de los determinantes de la función ventricular. En la disfunción sistólica, la pérdida de cardiomiocitos funcionales (como ocurre tras un infarto) o el deterioro en el manejo intracelular del calcio (menor recaptación por la bomba calcio-adenosina trifosfatasa [Ca²⁺-ATPasa] del retículo sarcoplásmico [SERCA2a] hacia el retículo sarcoplásmico) desplaza la curva de Frank-Starling hacia abajo y hacia la derecha. Inicialmente, el incremento del volumen telediastólico (precarga) estira las fibras miocárdicas para sostener el volumen sistólico; sin embargo, en el miocardio insuficiente la curva se aplana, de modo que sobrecargas adicionales de volumen dejan de mejorar el gasto cardíaco (GC) y se transmiten retrógradamente hacia la aurícula izquierda y los capilares pulmonares.</p>
    <p>Paralelamente, la poscarga y el estrés de la pared ventricular se rigen por la <b>ley de Laplace</b> (estrés parietal [σ] = [presión intraventricular (P) × radio de la cavidad (r)] / [2 × espesor parietal (h)]), donde el estrés parietal (σ) es directamente proporcional a la presión intraventricular (P) y al radio de la cavidad (r), e inversamente proporcional al doble del espesor parietal (2h). Ante sobrecargas crónicas de presión (hipertensión arterial [HTA] o estenosis aórtica), el miocardio desarrolla hipertrofia concéntrica mediante replicación de sarcómeros en paralelo para incrementar el grosor (h) y normalizar el estrés; sin embargo, este engrosamiento vuelve rígida la pared ventricular y compromete tanto la relajación activa (dependiente de trifosfato de adenosina [ATP]) como la distensibilidad pasiva (por fibrosis intersticial), originando la <b>disfunción diastólica</b>. Por el contrario, ante sobrecargas de volumen o pérdida contráctil extensa, predomina la hipertrofia excéntrica (sarcómeros en serie) y la dilatación progresiva (r), lo que dispara el estrés parietal, incrementa el consumo miocárdico de oxígeno (MVO₂) y dilata el anillo valvular mitral generando insuficiencia mitral funcional.</p>

    <h3>Activación neurohormonal y remodelado adverso</h3>
    <p>La caída del gasto cardíaco (GC) efectivo y de la presión de perfusión renal activa sistemas neurohormonales que inicialmente buscan sostener la presión arterial (PA) y la volemia, pero cuya activación crónica resulta cardiotóxica y perpetúa el deterioro:</p>
    <ul>
      <li><b>Sistema nervioso simpático (SNS):</b> La descarga de barorreceptores arteriales eleva la noradrenalina circulante. A corto plazo aumenta la contractilidad y la frecuencia cardíaca (FC) (receptores β₁) y produce vasoconstricción (receptores α₁), pero crónicamente provoca desensibilización y regulación a la baja de los receptores β₁, arritmogénesis por sobrecarga intracelular de calcio (Ca²⁺), muerte súbita y necrosis o apoptosis directa de cardiomiocitos.</li>
      <li><b>Sistema renina-angiotensina-aldosterona (SRAA):</b> La hipoperfusión de la arteriola aferente renal, el estímulo β₁ y la menor llegada de cloruro de sodio (NaCl) a la mácula densa activan la cascada. La <b>angiotensina II</b> produce potente vasoconstricción arteriolar (elevando la poscarga), estrés oxidativo e hipertrofia celular; por su parte, la <b>aldosterona</b> promueve la retención renal de sodio y agua (con excreción de potasio [K⁺] y magnesio [Mg²⁺]) e induce fibrosis miocárdica y vascular perivascular.</li>
      <li><b>Arginina-vasopresina (ADH) y endotelina-1:</b> La liberación no osmótica de hormona antidiurética o vasopresina (ADH) activa receptores V₁ (vasoconstricción) y receptores V₂ renales (inserción de acuaporinas-2), favoreciendo la retención de agua libre y la <b>hiponatremia dilucional</b>, un marcador clásico de mal pronóstico. La endotelina-1 amplifica la vasoconstricción sistémica y pulmonar.</li>
      <li><b>Péptidos natriuréticos (péptido natriurético auricular [ANP], péptido natriurético cerebral [BNP], péptido natriurético tipo C [CNP]):</b> Secretados por distensión auricular y ventricular, ejercen efectos contrarreguladores beneficiosos (natriuresis, diuresis, vasodilatación e inhibición del sistema renina-angiotensina-aldosterona [SRAA] y del sistema nervioso simpático [SNS]), pero en la insuficiencia cardíaca (IC) progresiva se desarrolla resistencia renal a su acción y degradación acelerada por la enzima <b>neprilisina</b>.</li>
    </ul>
    <p>Todo este entorno impulsa el <b>remodelado ventricular adverso</b>, proceso mediante el cual la degradación de la matriz extracelular por metaloproteinasas y la fibrosis de reemplazo transforman la geometría elíptica eficiente del ventrículo izquierdo en una cavidad esférica disfuncional. En el caso particular de la <b>insuficiencia cardíaca (IC) con fracción de eyección del ventrículo izquierdo (FEVI) preservada (ICFEp)</b>, el eje fisiopatológico es un estado inflamatorio sistémico inducido por comorbilidades (obesidad, hipertensión arterial [HTA], diabetes mellitus [DM], enfermedad renal crónica [ERC]) que genera disfunción endotelial microvascular coronaria, caída de óxido nítrico (NO) y guanosín monofosfato cíclico (GMPc), hipofosforilación de la proteína sarcomérica <b>titina</b> (aumentando su rigidez) y fibrosis intersticial difusa.</p>

    <h2>Etiología y factores precipitantes</h2>

    <h3>Causas subyacentes principales</h3>
    <ul>
      <li><b>Cardiopatía isquémica:</b> Primera causa de insuficiencia cardíaca (IC) con fracción de eyección del ventrículo izquierdo (FEVI) reducida (infarto de miocardio [IM] previo, cicatriz fibrosa o miocardio hibernado).</li>
      <li><b>Cardiopatía hipertensiva:</b> Primera causa de insuficiencia cardíaca (IC) con fracción de eyección del ventrículo izquierdo (FEVI) preservada, secundaria a hipertrofia concéntrica de larga evolución y rigidez diastólica.</li>
      <li><b>Enfermedad de Chagas:</b> Etiología fundamental y endémica en Latinoamérica y Venezuela; produce miocarditis crónica fibrosante, afectación biventricular, aneurisma apical y trastornos avanzados de la conducción.</li>
      <li><b>Miocardiopatías:</b> Formas dilatadas (genéticas, alcohólicas, periparto o inducidas por quimioterápicos como antraciclinas y trastuzumab), hipertróficas y restrictivas infiltrativas (como la amiloidosis cardíaca).</li>
      <li><b>Valvulopatías:</b> Estenosis aórtica severa, insuficiencia mitral o aórtica crónica y secuelas reumáticas.</li>
      <li><b>Estados de alto gasto:</b> Anemia severa crónica, tirotoxicosis, fístulas arteriovenosas sistémicas y déficit severo de tiamina (beriberi).</li>
    </ul>

    <h3>Factores precipitantes de descompensación</h3>
    <p>Ante un episodio agudo debe investigarse sistemáticamente el desencadenante siguiendo la regla nemotécnica <b>CHAMPIT</b>:</p>
    <ul>
      <li>Síndrome <b>C</b>oronario agudo.</li>
      <li>Emergencia <b>H</b>ipertensiva.</li>
      <li><b>A</b>rritmias (especialmente fibrilación auricular [FA] con respuesta ventricular rápida).</li>
      <li>Complicaciones <b>M</b>ecánicas agudas.</li>
      <li>Embolia <b>P</b>ulmonar.</li>
      <li><b>I</b>nfecciones (neumonía, sepsis).</li>
      <li><b>T</b>aponamiento cardíaco.</li>
    </ul>
    <p>A ellos se añaden causas cotidianas de enorme frecuencia clínica como la transgresión dietética de sal o líquidos, el abandono terapéutico y el uso de fármacos retenedores de sodio o depresores miocárdicos (antiinflamatorios no esteroideos [AINEs], corticosteroides, glitazonas o calcioantagonistas no dihidropiridínicos).</p>

    <h2>Síntomas y signos</h2>
    <p>La clínica expresa la combinación variable entre <b>congestión retrógrada</b> (pulmonar y sistémica) y <b>bajo gasto anterógrado</b> (hipoperfusión tisular):</p>

    <h3>Manifestaciones izquierdas (congestión pulmonar y bajo gasto)</h3>
    <ul>
      <li><b>Disnea de esfuerzo:</b> Síntoma más frecuente y sensible, causado por el incremento de la presión venocapilar pulmonar.</li>
      <li><b>Ortopnea:</b> Disnea en decúbito supino que obliga al paciente a dormir con varias almohadas, debida a la redistribución de volumen desde las extremidades y el lecho esplácnico hacia el tórax.</li>
      <li><b>Disnea paroxística nocturna (DPN):</b> Crisis súbita de ahogo que despierta al paciente 1 a 3 horas tras conciliar el sueño, acompañada en ocasiones de sibilancias por edema peribronquial ("asma cardíaca").</li>
      <li><b>Bendopnea:</b> Aparición de disnea en los primeros 30 segundos al inclinarse hacia adelante (por ejemplo, al atarse los zapatos) por elevación brusca de las presiones de llenado.</li>
      <li><b>Síntomas de hipoperfusión:</b> Fatiga extrema, debilidad muscular, oliguria diurna con <b>nicturia</b> (mejoría relativa de la perfusión renal en decúbito) y confusión o somnolencia en adultos mayores.</li>
      <li><b>Hallazgos físicos izquierdos:</b> Estertores crepitantes húmedos bibasales (que ascienden en el edema agudo de pulmón), <b>tercer ruido cardíaco (R₃ / galope protodiastólico)</b> por llenado rápido sobre un ventrículo dilatado, cuarto ruido cardíaco (R₄) en ventrículos rígidos, choque de punta desplazado lateralmente, piel fría con llenado capilar lento (&gt;2 s) y respiración periódica de Cheyne-Stokes en estadios avanzados.</li>
    </ul>

    <h3>Manifestaciones derechas (congestión venosa sistémica)</h3>
    <ul>
      <li><b>Ingurgitación yugular (IY) a 45° y reflujo hepatoyugular positivo:</b> Constituyen los signos físicos más específicos de sobrecarga de volumen y elevación de la presión venosa central (PVC &gt;8 cmH₂O).</li>
      <li><b>Edema periférico:</b> Simétrico, blando, frío, indoloro y con <b>fóvea</b> (signo de Godet), de distribución gravitacional (maleolar/pretibial en ambulantes y sacro en encamados).</li>
      <li><b>Hepatomegalia congestiva:</b> Borde hepático liso y doloroso por distensión de la cápsula de Glisson (hepatalgia de esfuerzo), que en evolución crónica conduce a cirrosis cardíaca.</li>
      <li><b>Congestión esplácnica y serosas:</b> Saciedad precoz, anorexia, plenitud posprandial, náuseas, ascitis y derrame pleural (clásicamente bilateral o de predominio derecho).</li>
    </ul>

    <h2>Abordaje diagnóstico</h2>
    <p>Ante la sospecha clínica, el estudio diagnóstico se apoya en pruebas complementarias escalonadas:</p>
    <ul>
      <li><b>Electrocardiograma (ECG) de 12 derivaciones:</b> Rara vez es normal; permite identificar ondas Q de necrosis, hipertrofia ventricular, fibrilación auricular (FA) y bloqueos de rama (especialmente el <b>bloqueo de rama izquierda del haz de His [BRIHH] ≥130–150 ms</b>, clave para indicar resincronización).</li>
      <li><b>Radiografía de tórax:</b> Muestra cardiomegalia (índice cardiotorácico &gt;0,50), redistribución vascular hacia los vértices (cefalización de flujo), edema intersticial (líneas B de Kerley), infiltrado alveolar en "alas de mariposa" y derrame pleural.</li>
      <li><b>Péptidos natriuréticos (péptido natriurético cerebral [BNP] / propéptido natriurético cerebral N-terminal [NT-proBNP]):</b> Poseen un altísimo valor predictivo negativo para descartar insuficiencia cardíaca (IC). En el ámbito ambulatorio se consideran sugestivos un péptido natriurético cerebral (BNP) ≥35 pg/mL o un propéptido natriurético cerebral N-terminal (NT-proBNP) ajustado por edad: ≥125 pg/mL (&lt;50 años), ≥250 pg/mL (50–74 años) y ≥500 pg/mL (≥75 años). En urgencias, la insuficiencia cardíaca (IC) aguda se excluye con propéptido natriurético cerebral N-terminal (NT-proBNP) &lt;300 pg/mL o péptido natriurético cerebral (BNP) &lt;100 pg/mL. La obesidad reduce falsamente sus valores, mientras que la edad avanzada, la enfermedad renal crónica (ERC) y la fibrilación auricular (FA) los elevan.</li>
      <li><b>Ecocardiografía transtorácica (ETT):</b> Estudio de elección para confirmar el diagnóstico y definir la etiología. Determina la fracción de eyección del ventrículo izquierdo (FEVI), volúmenes ventriculares, espesores parietales, función del ventrículo derecho (excursión sistólica del plano del anillo tricuspídeo [TAPSE]), función valvular, presión sistólica de la arteria pulmonar (PSAP) y criterios de disfunción diastólica (relación E/e' &gt;9–14 y volumen indexado de aurícula izquierda &gt;34 mL/m²).</li>
      <li><b>Laboratorio integral y estudios específicos:</b> Hemograma, electrolitos séricos, creatinina, cociente albúmina/creatinina urinaria, perfil hepático, hormona estimulante de la tiroides (TSH), hemoglobina glucosilada (HbA1c) y <b>perfil férrico</b> (ferritina y saturación de transferrina [TSAT] &lt;20%). Según la sospecha etiológica se solicitan resonancia magnética cardíaca o coronariografía.</li>
    </ul>

    <h2>Manejo terapéutico</h2>

    <h3>Medidas generales y no farmacológicas</h3>
    <ul>
      <li><b>Autocuidado y dieta:</b> Control diario del peso corporal en ayunas (un aumento &gt;2 kg en 2–3 días alerta retención hídrica), restricción moderada de sodio (&lt;5 g/día de sal común) y restricción hídrica (1,5–2 L/día) únicamente en fases avanzadas o hiponatremia severa.</li>
      <li><b>Estilo de vida y prevención:</b> Abstinencia absoluta de alcohol y tabaco, programas de rehabilitación cardíaca con ejercicio aeróbico regular en pacientes estables y vacunación antigripal, antineumocócica y contra COVID-19.</li>
    </ul>

    <h3>Tratamiento farmacológico de la insuficiencia cardíaca (IC) crónica</h3>
    <p>El manejo actual abandona el escalonamiento lento y exige instaurar de forma precoz y simultánea (o en secuencia rápida, titulando cada 1 a 2 semanas) los pilares que reducen mortalidad y hospitalizaciones:</p>
    <ul>
      <li><b>Inhibidores del sistema renina-angiotensina-aldosterona (SRAA) / neprilisina (insuficiencia cardíaca con fracción de eyección del ventrículo izquierdo reducida [ICFEr]):</b> <b>Sacubitrilo/valsartán (inhibidor del receptor de angiotensina y de la neprilisina [ARNI])</b> o <b>inhibidores de la enzima convertidora de angiotensina (IECA)</b> (enalapril, ramipril) —o antagonistas de los receptores de angiotensina II (ARA-II) si hay intolerancia—. El inhibidor del receptor de angiotensina y de la neprilisina (ARNI) potencia los péptidos natriuréticos endógenos y requiere 36 horas de lavado tras suspender un inhibidor de la enzima convertidora de angiotensina (IECA) para prevenir angioedema.</li>
      <li><b>Betabloqueantes (insuficiencia cardíaca con fracción de eyección del ventrículo izquierdo reducida [ICFEr]):</b> <b>Bisoprolol, carvedilol, metoprolol succinato o nebivolol</b>, iniciados en pacientes estables y euvolémicos para antagonizar la toxicidad simpática, prevenir arritmias y promover el remodelado inverso.</li>
      <li><b>Antagonistas del receptor de mineralocorticoides — ARM (insuficiencia cardíaca con fracción de eyección del ventrículo izquierdo reducida [ICFEr] e insuficiencia cardíaca con fracción de eyección del ventrículo izquierdo preservada [ICFEp]):</b> <b>Espironolactona o eplerenona</b> en insuficiencia cardíaca con fracción de eyección del ventrículo izquierdo reducida (ICFEr), y <b>finerenona o espironolactona</b> en insuficiencia cardíaca con fracción de eyección del ventrículo izquierdo preservada (ICFEp), para frenar la fibrosis miocárdica y vascular bajo monitorización de potasio y función renal.</li>
      <li><b>Inhibidores del cotransportador de sodio-glucosa tipo 2 (SGLT2) (insuficiencia cardíaca con fracción de eyección del ventrículo izquierdo reducida [ICFEr] e insuficiencia cardíaca con fracción de eyección del ventrículo izquierdo preservada [ICFEp]):</b> <b>Dapagliflozina o empagliflozina</b>, indicados en todo el espectro de fracción de eyección del ventrículo izquierdo (FEVI) (con o sin diabetes mellitus [DM]) por su efecto natriurético osmótico, nefroprotector y de mejora energética miocárdica.</li>
      <li><b>Diuréticos de asa y terapias adicionales:</b> <b>Furosemida o torasemida</b> en dosis mínima eficaz para mantener la euvolemia. Se añaden terapias específicas según el perfil del paciente: hierro intravenoso (IV) si existe déficit (saturación de transferrina [TSAT] &lt;20%), <b>ivabradina</b> si persiste ritmo sinusal con frecuencia cardíaca (FC) ≥70 latidos por minuto (lpm) y fracción de eyección del ventrículo izquierdo (FEVI) &lt;35% pese a betabloqueantes, <b>digoxina</b> para control sintomático o de frecuencia en fibrilación auricular (FA), <b>vericiguat</b> tras descompensación reciente y <b>semaglutida o tirzepatida</b> en insuficiencia cardíaca con fracción de eyección del ventrículo izquierdo preservada (ICFEp) asociada a obesidad.</li>
    </ul>

    <h3>Dispositivos implantables</h3>
    <ul>
      <li><b>Desfibrilador automático implantable (DAI):</b> Indicado en prevención primaria de muerte súbita en pacientes sintomáticos (Nueva York Heart Association [NYHA] II–III) con fracción de eyección del ventrículo izquierdo (FEVI) &lt;35% tras al menos 3 meses de terapia médica óptima y esperanza de vida superior a 1 año.</li>
      <li><b>Terapia de resincronización cardíaca (TRC):</b> Marcapasos biventricular indicado en pacientes sintomáticos con fracción de eyección del ventrículo izquierdo (FEVI) &lt;35%, ritmo sinusal y asincronía ventricular (<b>bloqueo de rama izquierda del haz de His [BRIHH] con QRS ≥150 ms</b>, o 130–149 ms como segunda línea).</li>
    </ul>

    <h3>Abordaje de la insuficiencia cardíaca (IC) descompensada en urgencias</h3>
    <ul>
      <li><b>Soporte inicial:</b> Oxigenoterapia solo si saturación periférica de oxígeno (SpO₂) &lt;90% y ventilación mecánica no invasiva precoz (presión positiva continua en las vías respiratorias [CPAP] / presión positiva en dos niveles en las vías respiratorias [BiPAP]) en el edema agudo de pulmón con distrés respiratorio.</li>
      <li><b>Descongestión (perfil caliente y húmedo):</b> Administración de <b>furosemida intravenosa (IV)</b> (40 mg en vírgenes de diurético o el doble de su dosis oral diaria habitual), evaluando respuesta precoz con sodio urinario a las 2 horas (≥70 mmol/L) o diuresis a las 6 horas (≥100 mL/h). Ante respuesta insuficiente se duplica la dosis de asa y se añade bloqueo secuencial de la nefrona con <b>acetazolamida intravenosa (IV) (500 mg)</b> o tiazidas, asociando nitroglicerina intravenosa (IV) si la presión arterial sistólica (PAS) es &gt;110 mmHg.</li>
      <li><b>Soporte hemodinámico (perfil frío y húmedo):</b> Uso de inotrópicos (<b>dobutamina</b>, <b>milrinona</b> o <b>levosimendan</b>) y vasopresores (<b>noradrenalina</b> si la presión arterial sistólica [PAS] es &lt;90 mmHg con hipoperfusión orgánica) antes de forzar la diuresis. Antes del alta hospitalaria debe verificarse la descongestión completa, instaurar los cuatro pilares orales (incluyendo el inhibidor del cotransportador de sodio-glucosa tipo 2 [iSGLT2] intrahospitalario) y programar control clínico en las primeras 6 semanas.</li>
    </ul>
  `
},

 'mi-4': {
    title: 'PERICARDITIS Y ENDOCARDITIS',
    html: `
    <h2>PERICARDITIS</h2>

    <h3>Anatomía del pericardio</h3>
    <p>El pericardio (del griego peri, "alrededor", y kardia, "corazón") es un saco fibroseroso cerrado que rodea y protege al corazón y a la raíz de los grandes vasos. Clínicamente, se describe como una estructura en forma de cono o frasco con la base apoyada en el diafragma y el vértice apuntando hacia el cuello. Anatómicamente, la literatura médica lo divide de forma estricta en dos componentes o capas: el pericardio fibroso (externo) y el pericardio seroso (interno).</p>
    <ul>
      <li><strong>Pericardio fibroso (la capa externa):</strong> Es una lámina de tejido conectivo denso, grueso e inextensible. Sus funciones principales son evitar el estiramiento excesivo del corazón ante una sobrecarga de volumen aguda, protegerlo de infecciones del mediastino y mantenerlo fijo en su posición anatómica.</li>
      <li><strong>Pericardio seroso (la capa interna):</strong> Es una membrana delgada y transparente formada por una sola capa de células mesoteliales. Se compone a su vez de dos hojas que forman un circuito continuo (como un globo desinflado en el que hunden un puño):
        <ul>
          <li><strong>Hoja parietal:</strong> Está íntimamente adherida a la cara interna del pericardio fibroso.</li>
          <li><strong>Hoja visceral (epicardio):</strong> Tapiza directamente la superficie externa del miocardio (músculo cardíaco) y la grasa subepicárdica. Es la capa que vemos al observar el corazón desnudo.</li>
        </ul>
      </li>
      <li><strong>Cavidad / espacio pericárdico y líquido pericárdico:</strong> Entre la hoja parietal y la hoja visceral del pericardio seroso queda un espacio virtual llamado cavidad pericárdica. En condiciones normales, esta cavidad contiene entre 15 y 50 ml de un ultrafiltrado plasmático claro y lubricante. Este líquido disminuye la fricción generada por los movimientos de contracción (sístole) y relajación (diástole) del corazón.</li>
      <li><strong>Senos pericárdicos:</strong> (También llamados recesos o reflejos pericárdicos) son espacios, conductos o fondos de saco ciegos que se forman dentro de la cavidad pericárdica. Se originan en la vida embrionaria debido al plegamiento del tubo cardíaco. Anatomopatológica y quirúrgicamente, se definen como los puntos exactos donde el pericardio seroso pasa de ser hoja parietal (la que tapiza la pared) a convertirse en hoja visceral o epicardio (la que tapiza el músculo), doblándose alrededor de las raíces de los grandes vasos sanguíneos.
        <ul>
          <li><strong>Seno transverso (Theile):</strong> Es un túnel abierto situado en la base del corazón que separa las arterias (delante) de las venas (detrás).</li>
          <li><strong>Seno oblicuo (Haller):</strong> Es una bolsa ciega detrás de la aurícula izquierda, rodeada por la llegada de las venas pulmonares.</li>
        </ul>
      </li>
    </ul>

    <h3>Definición y clasificación (SEC y AHA)</h3>
    <p>Se define formalmente como un síndrome inflamatorio que afecta al pericardio. El pericardio es una estructura en forma de saco, compuesta por dos capas delgadas de tejido fibroso (la capa visceral y la capa parietal), que envuelve, fija y protege al corazón de infecciones o fricciones con otros órganos del tórax. Cuando este saco se inflama, las capas se vuelven rugosas y rozan dolorosamente entre sí con cada latido cardíaco. La SEC y la AHA organizan la clasificación de la pericarditis desde tres perspectivas clínicas fundamentales: según el tiempo de evolución (temporal), según la causa (etiológica) y según el tipo de líquido acumulado (patológica).</p>

    <h4>1. Temporal (según el tiempo de evolución)</h4>
    <p>Es la clasificación más utilizada en el día a día hospitalario, basada en la duración de los síntomas y la presencia de recaídas.</p>
    <table>
      <thead>
        <tr>
          <th>Tipo</th>
          <th>Duración / Característica</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Pericarditis aguda</strong></td>
          <td>Es el primer episodio de inflamación pericárdica. Por definición, tiene una duración menor a 4–6 semanas.</td>
        </tr>
        <tr>
          <td><strong>Pericarditis incesante</strong></td>
          <td>El paciente experimenta síntomas continuos que duran más de 4–6 semanas pero menos de 3 meses, sin lograr una remisión o curación completa a pesar de recibir tratamiento.</td>
        </tr>
        <tr>
          <td><strong>Pericarditis recurrente</strong></td>
          <td>Se diagnostica cuando el paciente sufre un nuevo brote de inflamación tras haber estado completamente curado y sin síntomas del primer episodio durante un intervalo de al menos 4–6 semanas.</td>
        </tr>
        <tr>
          <td><strong>Pericarditis crónica</strong></td>
          <td>Es una inflamación persistente y continua que se prolonga por más de 3 meses. Puede evolucionar a pericarditis constrictiva (el pericardio se vuelve rígido).</td>
        </tr>
      </tbody>
    </table>

    <h4>2. Etiológica (según la causa)</h4>
    <p>Las guías dividen las causas en dos grandes grupos. En el mundo occidental, más del 80–90% de los casos comunitarios pertenecen al grupo "no infeccioso/viral".</p>
    <ul>
      <li><strong>A. Infecciosas:</strong>
        <ul>
          <li><strong>Virales (las más comunes):</strong> Enterovirus (Coxsackie A y B, Echovirus), Adenovirus, Citomegalovirus, VIH e influenza.</li>
          <li><strong>Bacterianas (purulentas):</strong> Infecciones graves por <em>Staphylococcus aureus</em>, <em>Streptococcus pneumoniae</em>, <em>Neisseria meningitidis</em>.</li>
          <li><strong>Tuberculosa:</strong> Causada por <em>Mycobacterium tuberculosis</em> (muy prevalente en países en vías de desarrollo o pacientes con inmunosupresión).</li>
          <li><strong>Fúngicas y parasitarias:</strong> Extremadamente raras (ej. <em>Candida</em> spp., <em>Histoplasma</em>), confinadas casi exclusivamente a pacientes gravemente inmunocomprometidos.</li>
        </ul>
      </li>
      <li><strong>B. No infecciosas:</strong>
        <ul>
          <li><strong>Idiopática:</strong> Casos en los que no se logra identificar la causa exacta tras los estudios convencionales (la mayoría se presumen de origen viral no documentado).</li>
          <li><strong>Autoinmunes y sistémicas:</strong> Secundarias a Lupus Eritematoso Sistémico (LES), Artritis Reumatoide, Esclerodermia o Vasculitis.</li>
          <li><strong>Neoplásica (tumoral):</strong> Por invasión de tumores primarios o metastásicos (cáncer de pulmón, mama, linfomas o leucemias).</li>
          <li><strong>Urémica:</strong> Ocurre en pacientes con insuficiencia renal terminal debido a la acumulación de toxinas en la sangre que irritan el pericardio.</li>
          <li><strong>Post-daño miocárdico:</strong> Inflamación desencadenada tras un infarto de miocardio (temprana o tardía —Síndrome de Dressler—) o después de una cirugía cardíaca.</li>
          <li><strong>Traumática o yatrógena:</strong> Golpes directos en el tórax o perforaciones accidentales durante cateterismos.</li>
          <li><strong>Inducida por fármacos:</strong> Reacciones raras a medicamentos como la hidralazina o la isoniacida.</li>
        </ul>
      </li>
    </ul>

    <h4>3. Patológica / Clínico-morfológica</h4>
    <p>Evalúa la naturaleza del líquido o el estado físico de las capas del pericardio mediante estudios de imagen (Ecocardiograma o Resonancia Magnética). También se clasifica por el tipo de líquido: serosa, fibrinosa, purulenta o hemorrágica.</p>
    <ul>
      <li><strong>Pericarditis seca (fibrinosa):</strong> Las capas están inflamadas y frotan entre sí (generando el característico roce pericárdico), pero no hay acumulación de líquido.</li>
      <li><strong>Pericarditis con derrame (exudativa):</strong> Hay presencia de líquido acumulado en el saco. Según el análisis del líquido se subclasifica en:
        <ul>
          <li><strong>Serofibrinosa:</strong> Líquido claro con proteínas (típica de virus o idiopática).</li>
          <li><strong>Hemorrágica:</strong> Líquido con sangre (sugiere fuertemente cáncer, tuberculosis o trauma).</li>
          <li><strong>Purulenta:</strong> Líquido espeso lleno de pus y bacterias.</li>
        </ul>
      </li>
      <li><strong>Pericarditis constrictiva:</strong> Es la complicación crónica más temida. El pericardio inflamado de forma prolongada se cicatriza, se engrosa y se calcifica, transformándose en una "coraza rígida" que no deja que el corazón se llene de sangre correctamente.</li>
    </ul>

    <h3>Fisiopatología y taponamiento cardíaco</h3>
    <p>En condiciones normales, el pericardio es una membrana semipermeable. El líquido pericárdico normal (15 a 50 mL) se mantiene en equilibrio gracias a la presión hidrostática y al drenaje linfático. Cuando ocurre un estímulo patológico (inflamación por virus, invasión de células tumorales, acumulación de toxinas urémicas o ruptura de un vaso sanguíneo), se desencadenan dos mecanismos:</p>
    <ul>
      <li><strong>Hiperemia y exudación:</strong> La inflamación dilata los capilares del pericardio, volviéndolos extremadamente permeables. Esto permite el paso masivo de plasma, proteínas y células inflamatorias hacia el espacio pericárdico.</li>
      <li><strong>Fallo del drenaje linfático:</strong> El líquido se produce a una velocidad mucho mayor de la que los canales linfáticos locales son capaces de reabsorber, iniciando la acumulación.</li>
    </ul>
    <p>El pericardio fibroso tiene una propiedad física limitada llamada distensibilidad (la capacidad de estirarse ante una presión). La relación entre el volumen de líquido acumulado y la presión que este ejerce dentro del saco no es lineal, sino exponencial, y depende críticamente del tiempo:</p>
    <ul>
      <li><strong>Acumulación lenta:</strong> El pericardio se hipertrofia y estira, se adapta. Puede albergar más de 1 litro de líquido sin elevar la presión interna. El paciente está estable.</li>
      <li><strong>Acumulación rápida:</strong> Si entran bruscamente apenas 150 a 200 mL (trauma, perforación), el pericardio rígido no se estira. La presión interna se dispara inmediatamente.</li>
    </ul>
    <p>Cuando la presión del líquido del derrame supera la presión de llenado de las cavidades derechas del corazón (que son delgadas y manejan baja presión), el líquido las aplasta físicamente: primero se hunde la aurícula derecha; luego se colapsa el ventrículo derecho, impidiendo que el corazón se llene de sangre durante la diástole.</p>
    <p>Dado que el corazón está atrapado en una "coraza" de agua rígida que no permite que el volumen total del corazón aumente, las cavidades derecha e izquierda se ven obligadas a competir por el espacio interno. Esto se conoce como interdependencia ventricular y explica el mecanismo del <strong>Pulso Paradójico</strong> durante la respiración:</p>
    <ul>
      <li><strong>Inspiración:</strong> Al respirar profundo, la presión negativa del tórax succiona sangre hacia el lado derecho del corazón, llenando la aurícula y el ventrículo derecho.</li>
      <li><strong>El desplazamiento del tabique:</strong> Como el ventrículo derecho no puede expandirse hacia afuera debido a la presión del derrame, la sangre acumulada empuja por la fuerza el tabique interventricular hacia la izquierda.</li>
      <li><strong>Consecuencia en el lado izquierdo:</strong> Al abombarse el tabique hacia el ventrículo izquierdo, este queda severamente comprimido y reduce su capacidad para albergar sangre.</li>
      <li><strong>Caída de la presión:</strong> El ventrículo izquierdo bombea menos sangre hacia la aorta con ese latido, lo que provoca una caída de la presión arterial sistólica mayor a 10 mmHg durante la inspiración (Pulso Paradójico).</li>
    </ul>
    <p><strong>Taponamiento cardíaco:</strong> Es la acumulación rápida de líquido o sangre en el saco pericárdico, lo que comprime el corazón e impide su llenado adecuado. Los síntomas incluyen dolor torácico, hipotensión, taquicardia y disnea, con alta mortalidad si no se trata. En el EKG presenta 3 hallazgos clásicos: taquicardia sinusal, bajos voltajes y alternancia eléctrica.</p>

    <h3>Clínica de la pericarditis aguda</h3>
    <ul>
      <li><strong>A. El dolor torácico característico (pleurítico-pericárdico):</strong> Es el síntoma principal (presente en más del 85–90% de los casos) y tiene un comportamiento tan específico que permite diferenciarlo de un infarto. Es agudo, punzante (como una puñalada) y localizado en el centro del pecho o hacia el lado izquierdo. Típicamente se propaga hacia los bordes del músculo trapecio (el cuello y la parte superior de los hombros) porque el nervio frénico, que pasa junto al pericardio, comparte raíces nerviosas con esa zona de la piel. Con los cambios de postura empeora notablemente al acostarse boca arriba (decúbito supino), al respirar profundo o al toser, y se alivia de forma inmediata al sentarse e inclinarse hacia adelante (posición conocida en medicina como <em>plegaria mahometana</em>).</li>
      <li><strong>B. El roce pericárdico:</strong> A la auscultación se escucha un ruido rudo, áspero, similar al frotar dos piezas de cuero seco o caminar sobre nieve crujiente. Es el sonido del contacto mecánico directo entre las capas parietal y visceral del pericardio, las cuales han perdido su lubricación normal y están cubiertas de fibrina debido a la inflamación. Es un ruido cambiante e intermitente.</li>
      <li><strong>C. Síntomas generales:</strong> Dependiendo de la causa (habitualmente viral), el cuadro suele acompañarse de fiebre de bajo grado (febrícula), tos seca, dolores musculares y malestar generalizado en los días previos.</li>
    </ul>

    <h3>Diagnóstico y exámenes de laboratorio</h3>
    <p>En la pericarditis el diagnóstico es fundamentalmente clínico y electrocardiográfico. Los exámenes de laboratorio en esta patología se solicitan con dos objetivos principales: confirmar el estado inflamatorio sistémico y descartar que exista daño asociado en el músculo cardíaco (miopericarditis).</p>
    <p><strong>Diagnóstico clínico (La Regla de 2 de 4):</strong> Las guías dictan que se establece el diagnóstico formal de pericarditis aguda ante la presencia de al menos 2 de los 4 criterios estándar (dolor torácico característico, roce pericárdico, cambios en el EKG y derrame pericárdico).</p>
    <ul>
      <li><strong>A. Marcadores de inflamación sistémica (reactantes de fase aguda):</strong>
        <ul>
          <li><strong>Proteína C Reactiva (PCR) de alta sensibilidad y Velocidad de Sedimentación Globular (VSG):</strong> Se encuentran elevadas en la gran mayoría de los pacientes debido al proceso inflamatorio subyacente. Las guías enfatizan que la PCR no solo sirve para el ingreso; su normalización secuencial es el indicador definitivo para decidir cuándo retirar o empezar a disminuir gradualmente los antiinflamatorios (AINEs). Si la PCR sigue alta, el tratamiento no se debe suspender para evitar una recidiva (pericarditis recurrente).</li>
          <li><strong>Leucocitosis (hemograma):</strong> Es frecuente encontrar una elevación moderada de los glóbulos blancos con predominio de neutrófilos o linfocitos, consistente con una respuesta a una infección viral o idiopática.</li>
        </ul>
      </li>
      <li><strong>B. Marcadores de daño miocárdico:</strong>
        <ul>
          <li><strong>Troponinas cardíacas (I o T) o CK-MB:</strong> Es un examen obligatorio en todo paciente con pericarditis. Dado que el pericardio está pegado al músculo cardíaco (miocardio), la inflamación puede extenderse superficialmente hacia él. Si las troponinas están elevadas, el diagnóstico cambia a <strong>Miopericarditis</strong>. Esto obliga al médico a ingresar al paciente para monitorización continua y a prohibirle realizar actividad física extenuante por un mínimo de 3 a 6 meses para prevenir arritmias.</li>
        </ul>
      </li>
      <li><strong>C. Función de órganos y perfil metabólico:</strong>
        <ul>
          <li><strong>Creatinina y Nitrógeno Ureico en Sangre (BUN):</strong> Es vital para descartar una pericarditis urémica secundaria a una insuficiencia renal grave. Las toxinas acumuladas en la sangre irritan el pericardio; si este es el caso, el tratamiento requiere diálisis, no antiinflamatorios comunes.</li>
          <li><strong>Pruebas de función hepática (transaminasas):</strong> Se solicitan como control basal, ya que el tratamiento de primera línea (Aspirina a dosis altas o AINEs como el Ibuprofeno) se metaboliza en el hígado y puede ser hepatotóxico.</li>
        </ul>
      </li>
      <li><strong>Laboratorios específicos (si no responde a AINEs y colchicina, hay datos de alarma como fiebre alta &gt;38 °C, inmunosupresión, o se vuelve crónico):</strong>
        <ul>
          <li><strong>Estudios autoinmunes:</strong> Si se sospecha de Lupus (LES) o Artritis Reumatoide, se solicitan Anticuerpos Antinucleares (ANA), anticuerpos anti-ADN de doble cadena y Factor Reumatoide.</li>
          <li><strong>Función tiroidea:</strong> Medición de TSH, ya que el hipotiroidismo severo es una causa metabólica conocida de derrame pericárdico mixematoso.</li>
          <li><strong>Sospecha de tuberculosis (TBC):</strong> Especialmente en zonas endémicas o pacientes con VIH. Se solicita la prueba de Mantoux (PPD) o ensayos de liberación de interferón gamma (IGRA).</li>
          <li><strong>Cultivos y PCR del líquido pericárdico:</strong> Si el paciente progresa a taponamiento y se realiza una pericardiocentesis, el líquido se envía a laboratorio para tinción de Gram, cultivos bacterianos y pruebas moleculares de ADN viral o bacteriano para identificar el germen exacto.</li>
        </ul>
      </li>
    </ul>

    <h3>Tratamiento (SEC y AHA)</h3>
    <p>La SEC y la AHA abordan el tratamiento de la pericarditis aguda dividiendo de forma estricta las causas no infecciosas (idiopáticas y virales —las cuales se manejan bajo el mismo esquema antiinflamatorio— o asociadas a enfermedades sistémicas) de las causas infecciosas bacterianas o micóticas, que constituyen emergencias médicas críticas.</p>

    <h4>1. Tratamiento de la pericarditis no infecciosa (idiopática, viral o autoinmune)</h4>
    <p>Es la presentación más común (más del 80–90% de los casos comunitarios). El objetivo principal es detener la inflamación del pericardio para aliviar el dolor y prevenir las recurrencias. Las guías establecen un esquema combinado obligatorio:</p>
    <ul>
      <li><strong>A. Esquema de primera línea (doble terapia):</strong>
        <ul>
          <li><strong>1. Antiinflamatorios No Esteroideos (AINEs) o Aspirina:</strong> Se elige uno de los siguientes fármacos (la Aspirina es la de elección si el paciente ha tenido un infarto de miocardio reciente):
            <ul>
              <li><strong>Ibuprofeno:</strong> Dosis de ataque: 600 mg cada 8 horas vía oral (total: 1800 mg/día) durante 1 a 2 semanas. Pauta de descenso: una vez que los síntomas desaparecen y la Proteína C Reactiva (PCR) se normaliza, se disminuye la dosis de forma gradual (ej. bajar 200–400 mg cada 3 días) hasta suspender.</li>
              <li><strong>Aspirina (Ácido Acetilsalicílico):</strong> Dosis de ataque: 750 mg a 1000 mg cada 8 horas vía oral (total: 2.25 a 3 gramos/día) durante 1 a 2 semanas. Pauta de descenso: disminuir progresivamente de 250 mg a 500 mg cada 3 a 4 días.</li>
              <li><strong>Indometacina (alternativa secundaria):</strong> 25 mg a 50 mg cada 8 horas.</li>
            </ul>
          </li>
          <li><strong>2. Colchicina (el pilar antirrecurrencial):</strong> Las guías de la SEC y la AHA exigen añadir colchicina a los AINEs, ya que reduce a la mitad el riesgo de que la pericarditis vuelva a aparecer (pericarditis recurrente). No requiere dosis de carga. Pacientes con peso &gt; 70 kg: 0.5 mg dos veces al día (cada 12 horas) durante 3 meses. Pacientes con peso &lt; 70 kg (o intolerancia digestiva): 0.5 mg una vez al día (cada 24 horas) durante 3 meses.</li>
          <li><strong>Protección gástrica obligatoria:</strong> Debido a las dosis tan altas de AINEs o Aspirina, es mandatorio asociar un inhibidor de la bomba de protones, como Omeprazol 20 mg a 40 mg una vez al día, durante todo el tiempo que dure el tratamiento antiinflamatorio.</li>
        </ul>
      </li>
      <li><strong>B. Esquema de segunda línea (corticoides):</strong>
        <ul>
          <li><strong>Corticosteroides (Prednisona):</strong> Se reservan únicamente si los AINEs y la colchicina están contraindicados, si el paciente no respondió a ellos, o si la pericarditis es secundaria a una enfermedad autoinmune (como el Lupus). Dosis: 0.25 mg a 0.50 mg por cada kg de peso al día vía oral (habitualmente entre 15 mg y 25 mg al día). Advertencia de las guías: las dosis altas de corticoides al inicio aumentan el riesgo de cronificar la enfermedad. El descenso debe ser sumamente lento y prolongado (puede durar meses).</li>
        </ul>
      </li>
    </ul>

    <h4>2. Tratamiento de la pericarditis infecciosa (bacteriana, purulenta o micótica)</h4>
    <p>La pericarditis purulenta (causada por bacterias como <em>S. aureus</em>, <em>S. pneumoniae</em> o <em>Neisseria meningitidis</em>) es una condición grave con alta mortalidad que no se trata con antiinflamatorios comunes. Su abordaje es una emergencia médica intensiva combinada:</p>
    <ul>
      <li><strong>A. Tratamiento quirúrgico / invasivo (obligatorio):</strong> <strong>Pericardiocentesis o Ventana Pericárdica:</strong> Es el primer paso y es mandatorio. Se introduce una aguja o se realiza una incisión quirúrgica para drenar por completo el pus de la cavidad pericárdica. Esto evita el taponamiento cardíaco (que el corazón se colapse por la presión del líquido) y permite tomar muestras para cultivar la bacteria.</li>
      <li><strong>B. Tratamiento antibiótico empírico (vía intravenosa):</strong> Mientras se esperan los resultados del cultivo del líquido pericárdico, las guías recomiendan iniciar de inmediato terapia antibiótica intravenosa de amplio espectro combinada por un mínimo de 3 a 4 semanas:
        <ul>
          <li><strong>Vancomicina:</strong> Dirigido contra <em>Staphylococcus aureus</em> (incluyendo cepas MRSA resistentes). Dosis: 15 a 20 mg/kg por vía intravenosa cada 8 a 12 horas (ajustando la dosis según los niveles en sangre y la función del riñón).</li>
          <li><strong>Cefalosporina de 3ra o 4ta generación (para cubrir bacterias gramnegativas):</strong> Ceftriaxona: 1 a 2 gramos por vía intravenosa cada 12 horas. O bien: Ceftacidima o Cefepima (2 gramos intravenosos cada 8 horas) si se sospecha de <em>Pseudomonas aeruginosa</em>.</li>
          <li><strong>Si se sospecha de bacterias anaerobias</strong> (procedentes de infecciones abdominales o de la boca), se añade: Metronidazol: 500 mg por vía intravenosa cada 8 horas.</li>
        </ul>
      </li>
      <li><strong>C. Caso especial: pericarditis tuberculosa:</strong> Muy prevalente en países en vías de desarrollo o pacientes inmunosuprimidos (VIH). Su tratamiento consiste en: terapia antituberculosa estándar (Rifampicina + Isoniazida + Pirazinamida + Etambutol) en las dosis de esquemas nacionales durante 6 meses, más uso coadyuvante de Prednisona (las guías sí avalan el uso de corticoides en dosis altas al inicio: 1 a 2 mg/kg/día durante las primeras semanas, disminuyendo gradualmente, ya que ha demostrado reducir drásticamente el riesgo de que el pericardio se cicatrice y se vuelva rígido —Pericarditis Constrictiva—).</li>
    </ul>

    <hr>

    <h2>ENDOCARDITIS</h2>

    <h3>Anatomía del endocardio</h3>
    <p>Se define como una membrana delgada, lisa, transparente y brillante que tapiza por completo el interior de las aurículas, los ventrículos, los tabiques cardíacos y las válvulas. Su función principal es crear una barrera perfectamente lisa para que la sangre fluya sin resistencia y no se formen coágulos. Se divide en tres capas microscópicas:</p>
    <ul>
      <li><strong>1. El endotelio:</strong> Es la capa superficial que está en contacto directo con la sangre. Está formado por un epitelio plano simple (una sola hilera de células aplanadas y muy unidas entre sí). Este endotelio es una continuación directa del endotelio que reviste el interior de los grandes vasos sanguíneos que entran y salen del corazón (como la aorta, la arteria pulmonar y las venas cavas). Sus células secretan sustancias que regulan la contracción del músculo de abajo y evitan que las plaquetas se adhieran.</li>
      <li><strong>2. La capa subendotelial:</strong> Ubicada justo debajo del endotelio, está compuesta por tejido conjuntivo denso pero delgado. Contiene una gran cantidad de fibras de colágeno y fibras elásticas, además de algunas células de músculo liso. Esta capa le otorga al endocardio la elasticidad necesaria para estirarse y recuperar su forma cada vez que el corazón se llena y se vacía de sangre.</li>
      <li><strong>3. La capa subendocárdica (la más profunda):</strong> Es la capa de tejido conjuntivo laxo que une el endocardio al miocardio. Es una zona de vital importancia clínica debido a lo que alberga en su interior:
        <ul>
          <li><strong>Vasos sanguíneos y nervios:</strong> Aquí viaja la microcirculación que nutre al propio endocardio.</li>
          <li><strong>El sistema de conducción eléctrica:</strong> En los ventrículos, esta capa contiene las Fibras de Purkinje, que son células musculares cardíacas especializadas en la conducción rápida de los impulsos eléctricos para que los ventrículos se contraigan de manera coordinada.</li>
        </ul>
      </li>
    </ul>
    <p>El endocardio no solo tapiza las paredes lisas del corazón; cuando llega a las válvulas cardíacas (mitral, tricúspide, aórtica y pulmonar), la membrana se repliega sobre sí misma para revestirlas. Las válvulas son, en esencia, pliegues del endocardio duplicado que contienen en su centro una lámina de tejido conectivo denso (llamada lámina fibrosa). Dado que las válvulas no tienen vasos sanguíneos propios en su espesor (son avasculares), las células del endocardio valvular se nutren exclusivamente por difusión pasiva, es decir, absorbiendo el oxígeno y los nutrientes directamente de la sangre que pasa rozándolas. Esto explica por qué si una bacteria se pega a una válvula, al cuerpo le cuesta tanto llevar defensas sanguíneas a esa zona exacta.</p>

    <h3>Definición y antecedentes (Sociedad Española de Cardiología)</h3>
    <p>La endocarditis infecciosa (EI) es una enfermedad inflamatoria, exudativa y proliferativa del endocardio, que afecta más frecuentemente a las valvas, producida por gran variedad de microorganismos. Las lesiones más frecuentes son las verrugas o vegetaciones que se forman y crecen a través de la colonización por gérmenes de agregados de fibrina y plaquetas, el denominado trombo fibrinoplaquetario. En la gran mayoría de los casos, estos fenómenos se originan a partir de pequeñas lesiones del endotelio causadas por alteraciones hemodinámicas o presencia de material extraño intracavitario (prótesis, etc.).</p>
    <p>Bouillaud empleó los términos de endocardio y endocarditis en 1835, pero fue Osler, desde 1835, quien estudió ampliamente la enfermedad. En 1940 fue tratado el primer paciente con penicilina, y desde entonces se han ido produciendo mejoras en los aspectos clínicos, microbiológicos, diagnósticos y terapéuticos, con mejoría del pronóstico de la enfermedad.</p>

    <h3>Fisiopatología (cuatro fases consecutivas fundamentales)</h3>
    <p>Se describe como una secuencia de eventos hemodinámicos, inmunológicos y microbiológicos perfectamente enlazados. Para fines de estudio, el desarrollo de la Endocarditis Infecciosa (EI) se divide en cuatro fases consecutivas fundamentales:</p>
    <ul>
      <li><strong>1. Lesión endotelial y turbulencia hemodinámica:</strong> Un flujo de sangre con dinámica alterada, originado por una cardiopatía congénita, estenosis o insuficiencia valvular, golpea con fuerza el endocardio. Este traumatismo crónico lesiona las células endoteliales y expone el colágeno del tejido conjuntivo subyacente.</li>
      <li><strong>2. Formación de la Endocarditis Trombótica No Bacteriana (ETNB):</strong> Al exponerse el colágeno, el cuerpo activa una cascada de coagulación localizada en un intento de reparar la zona. Se depositan plaquetas y fibrina, formando un microtrombo estéril sobre la válvula. Hasta este punto, el paciente tiene una lesión llamada ETNB, pero aún no tiene una infección activa.</li>
      <li><strong>3. Bacteriemia y adherencia bacteriana:</strong> Debido a un factor externo (manipulación dental, traumatismos mucosos, catéteres o el uso de drogas por vía parenteral), microorganismos ingresan al torrente sanguíneo. Las bacterias que causan EI expresan unas proteínas de superficie llamadas adhesinas (como las proteínas de unión a la fibronectina en <em>Staphylococcus aureus</em>), que les permiten "engancharse" magníficamente a la red de fibrina y plaquetas del trombo estéril.</li>
      <li><strong>4. Maduración de la vegetación y biofilm:</strong> Una vez adheridos, los microorganismos se multiplican velozmente y estimulan una mayor agregación plaquetaria y depósito de fibrina por parte del huésped. Esto sepulta a las colonias bacterianas bajo capas sucesivas de coágulo, creando un <em>biofilm</em> o biopelícula aislante que impide la llegada de los leucocitos del sistema inmune y dificulta la penetración de los antibióticos.</li>
    </ul>

    <h3>Etiología y factores de riesgo</h3>
    <p>La etiología de la endocarditis abarca el estudio de las causas, los factores predisponentes y las vías de entrada que permiten a un agente patógeno (o a un proceso estéril) originar la enfermedad. Se dividen en dos grupos: la infecciosa (con amplia diferencia la más común) y la no infecciosa (estéril).</p>
    <ul>
      <li><strong>1. Etiología infecciosa (microbiológica) (&gt;95% de los casos clínicos):</strong> Los microorganismos que colonizan el tejido cardíaco son, en su mayoría, bacterias de la microbiota normal del cuerpo humano que logran deslocalizarse:
        <ul>
          <li><strong>Bacterias grampositivas (80–90% de los casos):</strong> <em>Staphylococcus aureus</em> (causa principal a nivel global; agente clásico en infecciones adquiridas en el hospital/nosocomiales, pacientes con catéteres intravenosos y usuarios de drogas por vía parenteral); <em>Streptococcus</em> (Grupo Viridans: causante clásico en la comunidad, proviene de la cavidad oral y coloniza válvulas previamente dañadas); <em>Enterococcus faecalis</em> (asociado a infecciones o manipulaciones del tracto genitourinario y gastrointestinal, especialmente en pacientes ancianos).</li>
          <li><strong>Bacterias gramnegativas de difícil aislamiento:</strong> El Grupo HACEK (<em>Haemophilus</em>, <em>Aggregatibacter</em>, <em>Cardiobacterium</em>, <em>Eikenella</em>, <em>Kingella</em>), bacterias comensales de la bucofaringe de crecimiento lento.</li>
          <li><strong>Gérmenes atípicos (intracelulares):</strong> Microorganismos que causan la llamada "endocarditis con hemocultivo negativo", como <em>Coxiella burnetii</em> (Fiebre Q) y <em>Bartonella</em> spp.</li>
          <li><strong>Hongos:</strong> Principalmente <em>Candida</em> spp. y <em>Aspergillus</em> spp. Afectan a pacientes críticamente enfermos con nutrición parenteral prolongada, inmunosuprimidos o tras cirugías de recambio valvular.</li>
        </ul>
      </li>
      <li><strong>4. No infecciosa (estéril):</strong> Corresponde a la formación de vegetaciones compuestas exclusivamente por fibrina y plaquetas, sin participación de agentes vivos:
        <ul>
          <li><strong>Hipercoagulabilidad sistémica (Endocarditis Marántica):</strong> Se desencadena en pacientes con enfermedades consumitivas terminales, síndromes paraneoplásicos o cánceres avanzados (especialmente adenocarcinomas mucinosos de páncreas o pulmón) que activan de forma generalizada la cascada de coagulación.</li>
          <li><strong>Mediación autoinmune (Endocarditis de Libman-Sacks):</strong> Causada por el depósito de complejos antígeno-anticuerpo e inflamación local en pacientes con Lupus Eritematoso Sistémico (LES) o Síndrome Antifosfolípido (SAF).</li>
        </ul>
      </li>
      <li><strong>Factores de riesgo y poblaciones predisponentes:</strong>
        <ul>
          <li><strong>A. Factores cardíacos:</strong> Prótesis valvulares (mecánicas o biológicas, carecen de vascularización y defensas biológicas directas); Cardiopatía Reumática Crónica (causa mayor en regiones en vías de desarrollo por cicatrices valvulares de fiebre reumática previa); Cardiopatías Congénitas (persistencia del conducto arterioso, comunicación interventricular, válvula aórtica bicúspide); Patología valvular degenerativa (prolapso de válvula mitral con insuficiencia y estenosis aórtica calcificada del anciano).</li>
          <li><strong>B. Factores no cardíacos:</strong> Uso de drogas por vía parenteral (UDVP: altera inmunidad local y lesiona mecánicamente válvulas derechas, clásicamente la tricúspide); Dispositivos intracardíacos implantados (cables de marcapasos endocárdicos o desfibriladores automáticos implantables CDI); Inmunosupresión crónica (VIH avanzado, hemodiálisis crónica o terapias oncológicas).</li>
          <li><strong>Vías de entrada más frecuentes:</strong> Cavidad oral (procedimientos dentales invasivos, extracciones, sangrado crónico por enfermedad periodontal severa —vía principal de estreptococos); Piel y acceso vascular (heridas abiertas, quemaduras infectadas, punción con agujas contaminadas, catéteres venosos centrales en hospitalizados —vía principal de estafilococos); Tracto gastrointestinal y genitourinario (infecciones urinarias crónicas, cirugías prostáticas, colonoscopias o perforaciones intestinales —asociadas a enterococos y <em>Streptococcus gallolyticus</em> en contexto de cáncer de colon).</li>
        </ul>
      </li>
    </ul>

    <h3>Clasificación según la AHA y la ESC/SEC</h3>
    <table>
      <thead>
        <tr>
          <th>Eje de clasificación</th>
          <th>Subtipos / Categorías</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Localización y sustrato anatómico</strong></td>
          <td>
            <strong>EVNI</strong> (válvula nativa izquierda: mitral o aórtica)<br>
            <strong>EVPI</strong> (válvula protésica izquierda: mecánica o biológica) &mdash; <em>Temprana</em> (&lt;1 año de cirugía, suele asociarse a contaminación en quirófano por <em>S. epidermidis</em> o <em>S. aureus</em>) o <em>Tardía</em> (&gt;1 año de cirugía, comportamiento y gérmenes similares a válvula nativa)<br>
            <strong>Endocarditis derecha</strong> (válvulas tricúspide o pulmonar; clásica en UDVP o catéteres venosos centrales)<br>
            <strong>Asociada a dispositivos intracardíacos</strong> (cables de marcapasos, CDI o sistemas de asistencia ventricular)
          </td>
        </tr>
        <tr>
          <td><strong>Modo de adquisición (epidemiológica)</strong></td>
          <td>
            <strong>Adquirida en la comunidad</strong> (germen común: <em>Streptococcus viridans</em>)<br>
            <strong>Asociada a la asistencia sanitaria</strong> &mdash; <em>Nosocomial</em> (síntomas &gt;48 h tras ingreso) o <em>No nosocomial</em> (ambulatorio con contacto médico estrecho: hemodiálisis, quimioterapia o cuidados de enfermería domiciliarios en los últimos 30 días)<br>
            <strong>Asociada a Usuarios de Drogas por Vía Parenteral (UDVP)</strong>
          </td>
        </tr>
      </tbody>
    </table>

    <h3>Clínica</h3>
    <p>La AHA y la SEC enfatizan que la presentación clínica depende de la agresividad del germen. Las vegetaciones pueden fragmentarse o generar respuestas inmunológicas en cualquier parte del cuerpo, por lo que la enfermedad no se limita al corazón, sino que se presenta como una enfermedad sistémica multiorgánica.</p>
    <ul>
      <li><strong>Síntomas generales e infecciosos:</strong> Manifestación más común pero inespecífica. <strong>Fiebre</strong> (80–90%): en la variante aguda (por <em>S. aureus</em>) es alta, héctica (con picos) y con escalofríos; en la subaguda (por <em>S. viridans</em>) es febrícula prolongada de semanas con sudoración nocturna. <strong>Síndrome constitucional:</strong> pérdida de peso inexplicable, anorexia, malestar general, fatiga extrema y artromialgias que suelen confundirse con un cuadro gripal crónico.</li>
      <li><strong>Manifestaciones cardíacas (daño tisular local):</strong> <strong>Soplos cardíacos</strong> (soplo nuevo o cambio de uno preexistente en 80–85%; todo paciente con fiebre de origen desconocido y soplo de insuficiencia valvular mitral o aórtica debe considerarse sospechoso hasta demostrar lo contrario); <strong>Insuficiencia Cardíaca (IC)</strong> (complicación cardíaca más frecuente y grave: disnea de esfuerzo a reposo y edema en piernas por destrucción valvular o rotura de cuerdas tendinosas); <strong>Trastornos de la conducción (arritmias)</strong> (si un absceso perivalvular invade el sistema eléctrico, sospechar ante bloqueo auriculoventricular AV nuevo en EKG).</li>
      <li><strong>Fenómenos vasculares (embolias sépticas):</strong> Ocurren cuando fragmentos de la vegetación se desprenden (20–50% de pacientes). <strong>Afectación del SNC</strong> (embolia sistémica más devastadora: ACV isquémico súbito, crisis convulsivas o encefalopatía séptica); <strong>Manifestaciones extracardíacas</strong> (infartos esplénicos con dolor en cuadrante superior izquierdo o infartos renales con dolor lumbar y hematuria); <strong>Lesiones de Janeway</strong> (manchas pequeñas, planas, rojas o hemorrágicas, no dolorosas en palmas y plantas; microémbolos sépticos); <strong>Embolismos pulmonares sépticos</strong> (exclusivos de endocarditis derecha/tricúspide: dolor pleurítico, hemoptisis y disnea por focos de neumonía necrotizante).</li>
      <li><strong>Fenómenos inmunológicos:</strong> Por depósito de complejos antígeno-anticuerpo circulantes en pequeños vasos. <strong>Nódulos de Osler</strong> (nódulos subcutáneos sobreelevados, violáceos y altamente dolorosos en yemas de dedos de manos o pies); <strong>Manchas de Roth</strong> (visibles en fondo de ojo: hemorragias retinianas con centro pálido o blanquecino por cúmulo de fibrina); <strong>Glomerulonefritis por inmunocomplejos</strong> (oliguria e hipertensión arterial); <strong>Hemorragias "en astilla"</strong> (líneas oscuras, delgadas y longitudinales debajo de las uñas por vasculitis capilar).</li>
    </ul>

    <h3>Diagnóstico (Criterios de Duke Modificados y PILARES)</h3>
    <p>La Sociedad Europea de Cardiología / Sociedad Española de Cardiología insisten en que el diagnóstico nunca debe basarse en un solo hallazgo, sino en la integración de tres pilares fundamentales: clínica, microbiología e imagen multimodal, aplicando los Criterios de Duke Modificados.</p>
    <ul>
      <li><strong>Regla de los tres cultivos (microbiología):</strong> Extraer 3 juegos de hemocultivos (cada juego incluye un frasco aerobio y uno anaerobio) de sitios de punción venosa diferentes, sin importar la fiebre (bacteriemia continua, no esperar picos febriles) y espaciados al menos 30 a 60 minutos. Prohibido extraerlos a través de catéteres intravenosos ya existentes (riesgo de contaminación con piel). En <strong>endocarditis con cultivo negativo</strong> (negativos tras 48 h con alta sospecha), realizar pruebas serológicas o de RCP (Reacción en Cadena de la Polimerasa) para gérmenes atípicos intracelulares (<em>Coxiella burnetii</em>, <em>Bartonella</em> spp., <em>Chlamydia</em>).</li>
      <li><strong>Criterio de imagen (ecocardiografía y técnicas avanzadas):</strong>
        <ul>
          <li><strong>Ecocardiograma Transtorácico (ETT):</strong> Primera línea ante cualquier sospecha; rápido y no invasivo, pero con sensibilidad limitada (~60–70%), sobre todo en obesos, enfermedad pulmonar o válvulas protésicas.</li>
          <li><strong>Ecocardiograma Transesofágico (ETE):</strong> Obligatorio si el ETT es negativo con alta sospecha, en válvula protésica o dispositivo (marcapasos), o si el ETT fue positivo y se sospechan complicaciones locales (abscesos). Sensibilidad &gt;90–95%.</li>
          <li><strong>Imagen multimodal (Criterio Mayor si el ecocardiograma deja dudas):</strong> <strong>Tomografía Computarizada (TC) Cardíaca</strong> (ideal para destrucción anatómica perivalvular: abscesos, fístulas o seudoaneurismas); <strong>PET/TC con 18F-FDG o SPECT/TC con leucocitos marcados</strong> (detecta alta actividad metabólica o inflamatoria; muy útil para confirmar infecciones en válvulas protésicas o cables de marcapasos).</li>
        </ul>
      </li>
      <li><strong>Criterio clínico e inmunológico:</strong> Predisposición (cardiopatía previa, uso de drogas), fiebre persistente y manifestaciones periféricas vasculares e inmunológicas (nódulos de Osler, manchas de Roth, lesiones de Janeway, infartos sépticos).</li>
    </ul>
    <table>
      <thead>
        <tr>
          <th>Categoría (Durack / Duke)</th>
          <th>Criterios y conducta</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>ENDOCARDITIS DEFINITIVA</strong></td>
          <td>Se cumple con <strong>2 Criterios Mayores</strong>, O <strong>1 Criterio Mayor y 3 Menores</strong>, O <strong>5 Criterios Menores</strong> (también si histología o cultivo de vegetación en quirófano confirma bacterias). Se confirma y se mantiene antibiótico prolongado.</td>
        </tr>
        <tr>
          <td><strong>ENDOCARDITIS POSIBLE</strong></td>
          <td>Se cumple con <strong>1 Criterio Mayor y 1 Menor</strong>, O <strong>3 Criterios Menores</strong>. "Zona gris": mantener antibióticos empíricos y repetir Ecocardiograma Transesofágico (ETE) en 3 a 7 días.</td>
        </tr>
        <tr>
          <td><strong>ENDOCARDITIS RECHAZADA</strong></td>
          <td>Se descarta si hay un diagnóstico alternativo firme que explique todo el cuadro, los síntomas desaparecen por completo con antibióticos en 4 días o menos, o no hay evidencia de infección en cirugía o autopsia tras &lt;4 días de tratamiento antibiótico.</td>
        </tr>
      </tbody>
    </table>

    <h3>Tratamiento (AHA y ESC/SEC)</h3>
    <p>El tratamiento de la endocarditis infecciosa y no infecciosa es radicalmente distinto. En la infecciosa el objetivo es erradicar una biopelícula bacteriana resistente incrustada en tejido avascular (válvulas), por lo que debe ser intravenoso, bactericida y prolongado (de 4 a 6 semanas); en la no infecciosa el objetivo es frenar la cascada de coagulación o la respuesta autoinmune que genera trombos estériles.</p>

    <h4>1. Endocarditis infecciosa: esquema antibiótico empírico inicial</h4>
    <p>Se inicia de inmediato en pacientes críticamente enfermos o en cuanto se terminan de extraer los 3 juegos de hemocultivos, sin esperar los resultados del laboratorio.</p>
    <ul>
      <li><strong>A. Válvula nativa (paciente comunitario y estable) &mdash; contra <em>Streptococcus</em> spp., <em>Staphylococcus aureus</em> y <em>Enterococcus</em> spp.:</strong>
        <ul>
          <li><strong>Ampicilina:</strong> 2 g IV cada 4 horas (12 g/día). Pilar bactericida contra <em>Streptococcus</em> y <em>Enterococcus</em>, excelente penetración endocárdica y valvular.</li>
          <li><strong>Cloxacilina / Oxacilina:</strong> 2 g IV cada 4 horas (12 g/día). Cobertura óptima contra <em>Staphylococcus aureus</em> sensible a meticilina (MSSA).</li>
          <li><strong>Gentamicina:</strong> 3 mg/kg/día IV en una sola dosis diaria. Aminoglucósido por sinergia con betalactámicos (debilitan pared bacteriana y facilitan acción sobre ribosoma), acelerando eliminación de estreptococos y enterococos.</li>
        </ul>
      </li>
      <li><strong>B. Válvula protésica o infección nosocomial (adquirida en hospital) &mdash; contra gérmenes intrahospitalarios agresivos y MRSA:</strong>
        <ul>
          <li><strong>Vancomicina:</strong> 15 a 20 mg/kg IV cada 8 a 12 horas (niveles valle en sangre 15–20 mcg/mL). Elección contra MRSA y estafilococos coagulasa negativos (<em>S. epidermidis</em>) en prótesis.</li>
          <li><strong>Rifampicina:</strong> 300 a 600 mg IV u oral cada 8 horas (900–1800 mg/día). Penetra el <em>biofilm</em> de prótesis y destruye bacterias "durmientes". <strong>Nota crítica:</strong> iniciar 3 a 5 días después de Vancomicina, una vez que la bacteriemia haya limpiado, para evitar resistencia rápida a Rifampicina.</li>
          <li><strong>Gentamicina:</strong> 3 mg/kg/día IV (cada 8 h o dosis única según función renal). Potencia acción bactericida de vancomicina contra estafilococos y cubre bacilos gramnegativos intrahospitalarios.</li>
        </ul>
      </li>
    </ul>

    <h4>2. Indicaciones de cirugía de emergencia / urgencia (EI)</h4>
    <p>Las guías de la AHA y la SEC recalcan que el antibiótico por sí solo fracasa en el 40–50% de los casos, requiriendo cirugía de recambio valvular si se cumplen estos criterios fisiopatológicos:</p>
    <ul>
      <li><strong>Insuficiencia cardíaca:</strong> Destrucción de la válvula que causa edema pulmonar o shock cardiogénico (indicación número uno de cirugía).</li>
      <li><strong>Infección no controlada:</strong> Fiebre persistente y hemocultivos positivos tras 7–10 días de antibióticos adecuados, o complicaciones locales (abscesos perivalvulares, fístulas o bloqueos cardíacos).</li>
      <li><strong>Prevención de embolias:</strong> Vegetaciones persistentes &gt;10 mm tras uno o más eventos embólicos, o vegetaciones gigantes &gt;30 mm de forma aislada por altísimo riesgo de infarto cerebral.</li>
    </ul>

    <h4>3. Endocarditis no infecciosa (estéril)</h4>
    <ul>
      <li><strong>Endocarditis Marántica (Trombótica No Bacteriana):</strong> Típica de cánceres avanzados (adenocarcinomas) o hipercoagulabilidad extrema. <strong>Heparina de Bajo Peso Molecular (HBPM)</strong> —ej. Enoxaparina: 1 mg/kg SC cada 12 horas (anticoagulación plena)— para frenar la cascada de coagulación y reducir embolias cerebrales/sistémicas. No se prefieren anticoagulantes orales tradicionales (como Warfarina) en contexto de cáncer por su inestabilidad.</li>
      <li><strong>Endocarditis de Libman-Sacks (asociada a Lupus Eritematoso Sistémico):</strong> Anticoagulación si hay eventos embólicos o Síndrome Antifosfolípido asociado (Warfarina con INR objetivo 2.0–3.0 o Heparina), más tratamiento de enfermedad de base con <strong>corticoides e inmunosupresores</strong> (Prednisona en dosis variables ajustadas por reumatología, combinada con terapias biológicas o micofenolato) para apagar la inflamación autoinmune y evitar deformidad valvular irreversible.</li>
    </ul>
  `
  },

'mi-5': {
  title: 'Neumonía (NAC, NIH y NAVM)',
  html: `
    <p>La <b>neumonía</b> es un proceso inflamatorio agudo del parénquima pulmonar (alvéolos y bronquiolos terminales) ocasionado por la invasión y multiplicación de un agente infeccioso. Desde el punto de vista clínico-epidemiológico se clasifica según el escenario de adquisición, ya que esto determina el espectro microbiológico, la resistencia antimicrobiana y el pronóstico:</p>
    <ul>
      <li><b>Neumonía adquirida en la comunidad (NAC) o extrahospitalaria:</b> Aquella que aparece en pacientes no hospitalizados o dentro de las primeras 48 horas tras el ingreso. Presenta una incidencia anual en adultos de 1,6 a 13,4 casos por cada 1.000 habitantes, elevándose notablemente en mayores de 65 años, varones, fumadores, alcohólicos y pacientes con enfermedad pulmonar obstructiva crónica (EPOC), diabetes mellitus (DM), cardiopatías, hepatopatía crónica o infección por virus de la inmunodeficiencia humana (VIH). Representa la primera causa de muerte de origen infeccioso, con mortalidad &lt;2% en manejo ambulatorio, 10–15% en hospitalizados y hasta 30% en pacientes que requieren unidad de cuidados intensivos (UCI).</li>
      <li><b>Neumonía intrahospitalaria (NIH) y asociada a ventilación mecánica (NAVM):</b> La neumonía intrahospitalaria (NIH) se desarrolla a partir de las 48 horas del ingreso hospitalario sin haber estado incubándose al momento de la admisión. La neumonía asociada a ventilación mecánica (NAVM) es el subgrupo que surge después de 48 horas de la intubación endotraqueal. Constituye la segunda infección nosocomial más frecuente, incrementa más de 8 veces el riesgo de muerte y alcanza mortalidades de hasta 36% en unidad de cuidados intensivos (UCI).</li>
    </ul>
    <p><i>(Nota de actualización: la antigua categoría de "neumonía asociada a los cuidados de la salud" [HCAP] fue eliminada de las guías actuales).</i></p>

    <h2>Patogenia y fisiopatología</h2>

    <h3>Mecanismos de llegada y defensas pulmonares</h3>
    <p>En condiciones fisiológicas, las vías aéreas subglóticas se mantienen estériles gracias a barreras anatómicas (filtración nasal, reflejo glótico y tusígeno), el aclaramiento mucociliar, péptidos antimicrobianos, inmunoglobulinas (inmunoglobulina A [IgA] secretora) y los <b>macrófagos alveolares</b>. Los microorganismos superan estas barreras a través de cuatro vías principales:</p>
    <ul>
      <li><b>Microaspiración de secreciones orofaríngeas:</b> Es el mecanismo más frecuente para las bacterias típicas. Aunque la orofaringe sana alberga flora comensal estable (y transitoriamente <i>Streptococcus pneumoniae</i> o <i>Haemophilus influenzae</i>), en ancianos, enfermos crónicos u hospitalizados (hasta 75% en los primeros 3–5 días) se produce colonización por bacilos gramnegativos (BGN) debido a cambios en el epitelio y enzimas salivales.</li>
      <li><b>Inhalación de aerosoles infectados:</b> Vía habitual para virus respiratorios, microorganismos atípicos (<i>Mycoplasma</i>, <i>Chlamydophila</i>, <i>Legionella</i>), hongos y <i>Mycobacterium tuberculosis</i>.</li>
      <li><b>Inoculación directa y biopelículas (en neumonía asociada a ventilación mecánica [NAVM]):</b> El tubo endotraqueal anula el cierre glótico, permite la filtración de secreciones subglóticas alrededor del balón de sellado y favorece la formación de biopelículas (<i>biofilms</i>) bacterianas en su luz interna que se desprenden hacia los alvéolos con la ventilación o aspiración.</li>
      <li><b>Diseminación hematógena o contigüidad:</b> Menos común; ocurre desde focos sépticos distantes (endocarditis derecha, infecciones de catéter) o infecciones subdiafragmáticas/pleurales.</li>
    </ul>

    <h3>Anatomía patológica y fisiopatología del intercambio gaseoso</h3>
    <p>Cuando el inóculo microbiano supera la capacidad fagocítica del macrófago alveolar, este libera citocinas quimiotácticas (interleucina-1 [IL-1], factor de necrosis tumoral alfa [TNF-α], interleucina-8 [IL-8]) que reclutan masivamente <b>polimorfonucleares neutrófilos</b> y producen exudación de proteínas plasmáticas hacia el espacio alveolar. En la neumonía lobar clásica (neumocócica), este proceso atraviesa histológicamente cuatro fases: <b>congestión</b> (vasodilatación y exudado seroso rico en bacterias), <b>hepatización roja</b> (exudado fibrinoso con abundantes neutrófilos y eritrocitos), <b>hepatización gris</b> (lisis de eritrocitos y predominio de fibrina y macrófagos) y <b>resolución</b> (digestión enzimática y reabsorción del exudado). Patógenos virulentos como <i>Staphylococcus aureus</i>, <i>Klebsiella pneumoniae</i> y anaerobios pueden provocar necrosis tisular y cavitación (absceso pulmonar).</p>
    <p>Fisiopatológicamente, la ocupación de los alvéolos por exudado inflamatorio impide su ventilación mientras mantienen su perfusión capilar, generando un <b>efecto <i>shunt</i> intrapulmonar (cortocircuito derecha-izquierda)</b>. Este trastorno de la relación ventilación/perfusión (V̇/Q̇ = 0) origina <b>hipoxemia</b> refractaria al oxígeno suplementario puro, la cual estimula los quimiorreceptores periféricos desencadenando <b>hiperventilación refleja, taquipnea y alcalosis respiratoria</b> inicial.</p>

    <h2>Etiología</h2>
    <p>Aunque en cerca del 50% de las neumonías adquiridas en la comunidad (NAC) no se logra aislar el agente causal con métodos convencionales, el uso de plataformas moleculares (reacción en cadena de la polimerasa [PCR] múltiple) ha revelado una alta frecuencia de etiología viral y coinfecciones virus-bacteria (14–20%). A continuación se detallan los agentes infecciosos ordenados de mayor a menor frecuencia clínica según su grupo biológico:</p>

    <h3>Agentes bacterianos</h3>
    <table>
      <thead>
        <tr>
          <th>Orden</th>
          <th>Agente bacteriano</th>
          <th>Contexto epidemiológico</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>1</b></td>
          <td><i>Streptococcus pneumoniae</i></td>
          <td><b>Agente #1 en neumonía adquirida en la comunidad (NAC)</b> en cualquier grupo etario y gravedad (~30% de casos con etiología definida).</td>
        </tr>
        <tr>
          <td><b>2</b></td>
          <td><i>Haemophilus influenzae</i></td>
          <td>Muy frecuente en ancianos, fumadores y pacientes con <b>enfermedad pulmonar obstructiva crónica (EPOC)</b> (2–11%); líder bacteriano en estudios moleculares actuales.</td>
        </tr>
        <tr>
          <td><b>3</b></td>
          <td><i>Mycoplasma pneumoniae</i></td>
          <td><b>Agente atípico #1</b>, especialmente en adultos jóvenes, poblaciones cerradas y brotes epidémicos cada 3–4 años (1–37%).</td>
        </tr>
        <tr>
          <td><b>4</b></td>
          <td><i>Chlamydophila pneumoniae</i></td>
          <td>Patógeno atípico endémico/epidémico (4–19%); frecuente coinfección con bacterias típicas.</td>
        </tr>
        <tr>
          <td><b>5</b></td>
          <td><i>Staphylococcus aureus</i> <i>(SAMS / SARM)</i></td>
          <td>Sobreinfección <b>post-influenza</b>, usuarios de drogas intravenosas (IV), ancianos en residencias, diabéticos y causa mayor de <b>neumonía intrahospitalaria (NIH) / neumonía asociada a ventilación mecánica (NAVM)</b>.</td>
        </tr>
        <tr>
          <td><b>6</b></td>
          <td><i>Klebsiella pneumoniae</i></td>
          <td>Enterobacteria frecuente en <b>neumonía intrahospitalaria (NIH) / neumonía asociada a ventilación mecánica (NAVM)</b>, alcohólicos, diabéticos y ancianos institucionalizados; produce necrosis y esputo en "jalea de grosella".</td>
        </tr>
        <tr>
          <td><b>7</b></td>
          <td><i>Pseudomonas aeruginosa</i></td>
          <td>Protagonista en <b>neumonía intrahospitalaria (NIH) / neumonía asociada a ventilación mecánica (NAVM)</b>, shock séptico, <b>bronquiectasias</b>, fibrosis quística, malnutrición y uso previo de antibióticos/corticoides.</td>
        </tr>
        <tr>
          <td><b>8</b></td>
          <td><i>Legionella pneumophila</i></td>
          <td>Causa 6–8% de neumonía adquirida en la comunidad (NAC) (esporádica o brotes por torres de refrigeración/agua); afecta fumadores, ancianos e inmunodeprimidos; cursa con hiponatremia y diarrea.</td>
        </tr>
        <tr>
          <td><b>9</b></td>
          <td><i>Escherichia coli</i></td>
          <td>Enterobacteria relevante en <b>neumonía intrahospitalaria (NIH)</b>, ancianos institucionalizados, pacientes con comorbilidades crónicas y bacteriemia de origen urinario/abdominal.</td>
        </tr>
        <tr>
          <td><b>10</b></td>
          <td><i>Acinetobacter baumannii</i></td>
          <td>Patógeno nosocomial crítico en <b>neumonía asociada a ventilación mecánica (NAVM)</b> y unidades de cuidados intensivos (UCI) con altas tasas de multirresistencia (MDR/XDR).</td>
        </tr>
        <tr>
          <td><b>11</b></td>
          <td><i>Enterobacter cloacae / aerogenes</i></td>
          <td>Bacilo gramnegativo entérico implicado en <b>neumonía intrahospitalaria (NIH) / neumonía asociada a ventilación mecánica (NAVM)</b> y pacientes con exposición previa a betalactámicos.</td>
        </tr>
        <tr>
          <td><b>12</b></td>
          <td><b>Anaerobios orales</b> (<i>Prevotella</i>, <i>Fusobacterium</i>, <i>Peptostreptococcus</i>)</td>
          <td>Macroaspiración en alcoholismo, deterioro del estado de conciencia, mala higiene dental o disfagia (neumonía necrosante/absceso).</td>
        </tr>
        <tr>
          <td><b>13</b></td>
          <td><i>Moraxella catarrhalis</i></td>
          <td>Diplococo gramnegativo productor de betalactamasas; causa relevante en exacerbaciones infecciosas y neumonía en pacientes con <b>enfermedad pulmonar obstructiva crónica (EPOC)</b>.</td>
        </tr>
        <tr>
          <td><b>14</b></td>
          <td><i>Coxiella burnetii</i></td>
          <td>Zoonosis por inhalación de aerosoles de ganado ovino/bovino/caprino; cursa con neumonía atípica y hepatitis granulomatosa.</td>
        </tr>
        <tr>
          <td><b>15</b></td>
          <td><i>Mycobacterium tuberculosis</i></td>
          <td>Diagnóstico diferencial obligatorio en cuadros subagudos (&gt;1–2 semanas), cavitación apical y zonas endémicas.</td>
        </tr>
      </tbody>
    </table>

    <h3>Agentes virales</h3>
    <table>
      <thead>
        <tr>
          <th>Orden</th>
          <th>Agente viral</th>
          <th>Contexto epidemiológico</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>1</b></td>
          <td><b>Virus influenza A y B</b></td>
          <td>Principal causa viral epidémica estacional (otoño-invierno); predispone fuertemente a sobreinfección precoz por <i>Streptococcus pneumoniae</i> y <i>Staphylococcus aureus</i>.</td>
        </tr>
        <tr>
          <td><b>2</b></td>
          <td><b>SARS-CoV-2</b></td>
          <td>Causa mayor de neumonía viral pandémica/endémica con infiltrados bilaterales en vidrio deslustrado y riesgo trombótico/síndrome de distrés respiratorio agudo (SDRA).</td>
        </tr>
        <tr>
          <td><b>3</b></td>
          <td><b>Rinovirus humano</b></td>
          <td>Altísima frecuencia en paneles moleculares de neumonía adquirida en la comunidad (NAC) en adultos y niños, frecuentemente como coinfección con bacterias.</td>
        </tr>
        <tr>
          <td><b>4</b></td>
          <td><b>Virus respiratorio sincitial (VRS)</b></td>
          <td>Segunda causa viral en lactantes y causa muy relevante de neumonía grave en adultos mayores de 65 años e inmunodeprimidos.</td>
        </tr>
        <tr>
          <td><b>5</b></td>
          <td><b>Metaneumovirus humano (hMPV)</b></td>
          <td>Similar al virus respiratorio sincitial (VRS); afecta niños pequeños, ancianos y pacientes con enfermedad pulmonar obstructiva crónica (EPOC) o cardiopatías.</td>
        </tr>
        <tr>
          <td><b>6</b></td>
          <td><b>Virus parainfluenza (tipos 1, 2, 3 y 4)</b></td>
          <td>Causa frecuente de laringotraqueobronquitis y neumonía en niños, ancianos y trasplantados.</td>
        </tr>
        <tr>
          <td><b>7</b></td>
          <td><b>Adenovirus</b></td>
          <td>Brotes en poblaciones cerradas (reclutas, residencias); puede causar neumonía necrosante grave y conjuntivitis/faringitis asociada.</td>
        </tr>
        <tr>
          <td><b>8</b></td>
          <td><b>Coronavirus estacionales endémicos</b> (<i>OC43</i>, <i>229E</i>, <i>NL63</i>, <i>HKU1</i>)</td>
          <td>Infecciones respiratorias altas que evolucionan a neumonía en ancianos y pacientes con comorbilidad cardiopulmonar.</td>
        </tr>
        <tr>
          <td><b>9</b></td>
          <td><b>Bocavirus humano (HBoV)</b></td>
          <td>Detectado principalmente en población pediátrica con sibilancias y bronconeumonía.</td>
        </tr>
        <tr>
          <td><b>10</b></td>
          <td><b>Enterovirus</b> (<i>Coxsackievirus</i>, <i>Echovirus</i>)</td>
          <td>Neumonía intersticial en lactantes, niños y huéspedes inmunocomprometidos durante meses cálidos.</td>
        </tr>
        <tr>
          <td><b>11</b></td>
          <td><b>Citomegalovirus (CMV)</b></td>
          <td><b>Neumonía oportunista crítica</b> en trasplantados de órgano sólido/médula ósea y pacientes con virus de la inmunodeficiencia humana (VIH) avanzado (linfocitos CD4 &lt;50/μL).</td>
        </tr>
        <tr>
          <td><b>12</b></td>
          <td><b>Virus varicela-zóster (VVZ)</b></td>
          <td>Complicación más grave de la varicela en <b>adultos</b>, fumadores y embarazadas; deja calcificaciones nodulares residuales.</td>
        </tr>
        <tr>
          <td><b>13</b></td>
          <td><b>Virus herpes simple (VHS-1)</b></td>
          <td>Traqueobronquitis y neumonía necrosante en pacientes grandes quemados, intubados prolongadamente o inmunodeprimidos.</td>
        </tr>
        <tr>
          <td><b>14</b></td>
          <td><b>Virus del sarampión</b></td>
          <td>Neumonía de células gigantes (de Hecht) o sobreinfección bacteriana en no vacunados y desnutridos.</td>
        </tr>
        <tr>
          <td><b>15</b></td>
          <td><b>Hantavirus</b> (<i>virus Sin Nombre</i>, <i>Andes</i>)</td>
          <td>Síndrome cardiopulmonar por hantavirus tras inhalar excretas de roedores silvestres; edema pulmonar no cardiogénico fulminante.</td>
        </tr>
      </tbody>
    </table>

    <h3>Agentes fúngicos</h3>
    <table>
      <thead>
        <tr>
          <th>Orden</th>
          <th>Agente fúngico</th>
          <th>Huésped</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>1</b></td>
          <td><i>Pneumocystis jirovecii</i></td>
          <td><b>Neumonía oportunista clásica</b> en virus de la inmunodeficiencia humana (VIH) con linfocitos CD4 &lt;200/μL o corticoterapia crónica; hipoxemia severa con infiltrado intersticial bilateral y lactato deshidrogenasa (LDH) elevada.</td>
        </tr>
        <tr>
          <td><b>2</b></td>
          <td><i>Aspergillus fumigatus</i> <i>(y otras spp.)</i></td>
          <td>Aspergilosis pulmonar invasiva en neutropénicos graves, leucemia aguda, trasplantados y pacientes críticos con gripe grave o COVID-19 (signo del halo/semiluna).</td>
        </tr>
        <tr>
          <td><b>3</b></td>
          <td><i>Histoplasma capsulatum</i></td>
          <td>Micosis endémica (cuevas, guano de murciélagos/aves; endémica en Venezuela y América); simula tuberculosis miliar o cavitaria.</td>
        </tr>
        <tr>
          <td><b>4</b></td>
          <td><i>Cryptococcus neoformans / gattii</i></td>
          <td>Inhalación de excretas de palomas o eucaliptos; nódulos pulmonares o neumonía difusa con alto tropismo meníngeo en inmunodeprimidos.</td>
        </tr>
        <tr>
          <td><b>5</b></td>
          <td><i>Coccidioides immitis / posadasii</i></td>
          <td>Endémica en zonas áridas/semiáridas de América (en Venezuela: Lara, Falcón, Zulia); produce "fiebre del valle" y nódulos/cavidades.</td>
        </tr>
        <tr>
          <td><b>6</b></td>
          <td><i>Paracoccidioides brasiliensis</i></td>
          <td>Endémica en Sudamérica y Venezuela (trabajadores rurales); infiltrados bilaterales en "alas de mariposa" con lesiones mucocutáneas concomitantes.</td>
        </tr>
        <tr>
          <td><b>7</b></td>
          <td><i>Candida spp.</i> <i>(C. albicans, C. glabrata)</i></td>
          <td>Colonizante habitual de vía aérea (no suele causar neumonía primaria por aspiración), pero causa neumonía hematógena en candidemia invasiva.</td>
        </tr>
        <tr>
          <td><b>8</b></td>
          <td><b>Mucorales</b> (<i>Rhizopus</i>, <i>Mucor</i>)</td>
          <td>Mucormicosis pulmonar angioinvasiva con infartos hemorrágicos y signo del "halo inverso" en diabéticos cetoacidóticos y neutropénicos.</td>
        </tr>
        <tr>
          <td><b>9</b></td>
          <td><i>Blastomyces dermatitidis</i></td>
          <td>Endémica en Norteamérica; neumonía crónica consolidativa que imita neoplasia pulmonar o tuberculosis, con diseminación cutánea/ósea.</td>
        </tr>
        <tr>
          <td><b>10</b></td>
          <td><i>Talaromyces marneffei</i></td>
          <td>Endémica del Sudeste Asiático; neumonía y infección diseminada en pacientes con virus de la inmunodeficiencia humana (VIH) avanzado.</td>
        </tr>
      </tbody>
    </table>

    <h3>Agentes parasitarios</h3>
    <table>
      <thead>
        <tr>
          <th>Orden</th>
          <th>Agente parasitario</th>
          <th>Mecanismo de afectación pulmonar</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>1</b></td>
          <td><i>Ascaris lumbricoides</i></td>
          <td><b>Causa #1 de síndrome de Löeffler</b> (neumonitis eosinofílica transitoria por migración larvaria transpulmonar con infiltrados migratorios).</td>
        </tr>
        <tr>
          <td><b>2</b></td>
          <td><i>Strongyloides stercoralis</i></td>
          <td>Migración larvaria pulmonar y <b>síndrome de hiperinfección</b> mortal con hemorragia alveolar y sepsis por bacilos gramnegativos (BGN) en pacientes tratados con corticoides.</td>
        </tr>
        <tr>
          <td><b>3</b></td>
          <td><b>Uncinarias</b> (<i>Ancylostoma duodenale</i>, <i>Necator americanus</i>)</td>
          <td>Neumonitis eosinofílica transitoria durante la fase de migración larvaria alveolocapilar.</td>
        </tr>
        <tr>
          <td><b>4</b></td>
          <td><i>Toxoplasma gondii</i></td>
          <td>Neumonitis intersticial necrosante por reactivación en pacientes con virus de la inmunodeficiencia humana (VIH) avanzado (linfocitos CD4 &lt;100/μL) o trasplante de progenitores hematopoyéticos.</td>
        </tr>
        <tr>
          <td><b>5</b></td>
          <td><i>Entamoeba histolytica</i></td>
          <td>Absceso pulmonar amebiano (generalmente en lóbulo inferior derecho) por rotura transdiafragmática de un absceso hepático amebiano; esputo achocolatado.</td>
        </tr>
        <tr>
          <td><b>6</b></td>
          <td><i>Paragonimus westermani</i> <i>(y especies americanas)</i></td>
          <td>Duela pulmonar adquirida por ingesta de cangrejos/crustáceos de agua dulce crudos; produce hemoptisis crónica e infiltrados cavitarios que simulan tuberculosis (TBC).</td>
        </tr>
        <tr>
          <td><b>7</b></td>
          <td><i>Echinococcus granulosus</i></td>
          <td>Hidatidosis pulmonar (quiste hidatídico); puede permanecer asintomático o romperse hacia bronquios provocando vómica salada y signo del "camalote".</td>
        </tr>
        <tr>
          <td><b>8</b></td>
          <td><i>Plasmodium falciparum</i></td>
          <td>Edema pulmonar no cardiogénico / síndrome de distrés respiratorio agudo (SDRA) grave por secuestro microvascular de eritrocitos parasitados e inflamación endotelial en malaria grave.</td>
        </tr>
        <tr>
          <td><b>9</b></td>
          <td><i>Schistosoma mansoni / haematobium</i></td>
          <td>Neumonitis aguda (fiebre de Katayama) durante la migración de esquistosómulas y <i>cor pulmonale</i> crónico por embolización de huevos.</td>
        </tr>
        <tr>
          <td><b>10</b></td>
          <td><i>Cryptosporidium parvum</i></td>
          <td>Afectación traqueobronquial y pulmonar oportunista rara en pacientes con inmunodeficiencia celular extrema (síndrome de inmunodeficiencia adquirida [SIDA] avanzado).</td>
        </tr>
      </tbody>
    </table>

    <h2>Cuadro clínico</h2>
    <p>La presentación clínica depende de la interacción entre la virulencia del patógeno y la respuesta inmunitaria del huésped:</p>
    <ul>
      <li><b>Síntomas típicos:</b> Fiebre con escalofríos, tos (90%), expectoración purulenta o herrumbrosa (66%), disnea (66%), dolor torácico de características pleuríticas (50%) y esputo hemoptoico (15%).</li>
      <li><b>Presentación en inmunodeprimidos:</b> Frecuentemente cursa <b>sin fiebre</b> y sin síntomas respiratorios floridos, debutando como síndrome confusional agudo, deterioro del nivel de conciencia, caídas o descompensación de una patología crónica de base (insuficiencia cardíaca [IC] o diabetes mellitus [DM]).</li>
      <li><b>Exploración física:</b> Taquipnea (signo más precoz y sensible en el anciano), taquicardia, fiebre y estertores crepitantes localizados. Los signos clásicos de <b>condensación pulmonar</b> (matidez a la percusión, aumento de las vibraciones vocales, soplo tubárico y egofonía/pectoriloquia áfona) solo se hallan en un tercio de los pacientes hospitalizados.</li>
      <li><b>Sospecha de neumonía intrahospitalaria (NIH) / neumonía asociada a ventilación mecánica (NAVM):</b> Aparición de secreciones traqueobronquiales purulentas después de 48 horas del ingreso junto a fiebre (≥38 °C), leucocitosis/leucopenia, infiltrados radiológicos nuevos o progresivos y, en pacientes ventilados, deterioro sostenido de la oxigenación (caída de la presión parcial de oxígeno en sangre arterial / fracción inspirada de oxígeno [PaO₂/FiO₂] o necesidad de aumentar fracción inspirada de oxígeno [FiO₂] o presión positiva al final de la espiración [PEEP]).</li>
    </ul>

    <h2>Clasificaciones y escalas pronósticas</h2>

    <h3>Escalas CURB-65 y CRB-65 (estratificación de riesgo en neumonía adquirida en la comunidad [NAC])</h3>
    <p>Evalúan la mortalidad a los 30 días y deciden el lugar de tratamiento. Cada parámetro presente suma <b>1 punto</b> (confusión aguda; urea &gt;7 mmol/L o nitrógeno ureico en sangre [BUN] &gt;19 mg/dL; frecuencia respiratoria [FR] ≥30 respiraciones por minuto [rpm]; presión arterial sistólica [PAS] &lt;90 mmHg o diastólica [PAD] ≤60 mmHg; edad ≥65 años):</p>
    <table>
      <thead>
        <tr>
          <th>Puntuación CURB-65</th>
          <th>Mortalidad a 30 días</th>
          <th>Nivel de riesgo y lugar de manejo recomendado</th>
          <th>Puntuación CRB-65 (sin urea)</th>
          <th>Conducta en atención primaria</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>0–1 puntos</b></td>
          <td>0,7%–3,2%</td>
          <td><b>Bajo riesgo:</b> Tratamiento ambulatorio domiciliario (si saturación periférica de oxígeno [SpO₂] &gt;90% y sin comorbilidad inestable).</td>
          <td><b>0 puntos</b></td>
          <td>Tratamiento domiciliario.</td>
        </tr>
        <tr>
          <td><b>2 puntos</b></td>
          <td>13,0%</td>
          <td><b>Riesgo intermedio:</b> Ingreso hospitalario convencional (sala general) o vigilancia estrecha corta.</td>
          <td><b>1–2 puntos</b></td>
          <td>Derivación hospitalaria / valoración urgente.</td>
        </tr>
        <tr>
          <td><b>3–5 puntos</b></td>
          <td>17,0%–57,0%</td>
          <td><b>Alto riesgo:</b> Hospitalización urgente y valoración de ingreso en <b>unidad de cuidados intensivos (UCI)</b> (especialmente si ≥4 puntos).</td>
          <td><b>3–4 puntos</b></td>
          <td>Hospitalización urgente / unidad de cuidados intensivos (UCI).</td>
        </tr>
      </tbody>
    </table>

    <h3>Índice de gravedad de la neumonía (PSI / escala de Fine)</h3>
    <p>Evalúa 20 variables demográficas, comorbilidades, hallazgos físicos y analíticos/radiológicos, agrupando a los pacientes en 5 clases de riesgo a 30 días:</p>
    <table>
      <thead>
        <tr>
          <th>Clase de riesgo índice de gravedad de la neumonía (PSI)</th>
          <th>Puntuación total</th>
          <th>Mortalidad a 30 días</th>
          <th>Conducta clínica</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Clase I</b></td>
          <td>&lt;50 años, sin comorbilidades ni signos de alarma</td>
          <td>0,1%</td>
          <td>Tratamiento ambulatorio.</td>
        </tr>
        <tr>
          <td><b>Clase II</b></td>
          <td>≤70 puntos</td>
          <td>0,6%</td>
          <td>Tratamiento ambulatorio.</td>
        </tr>
        <tr>
          <td><b>Clase III</b></td>
          <td>71–90 puntos</td>
          <td>0,9%–2,8%</td>
          <td>Observación hospitalaria breve (48–72 h) o manejo ambulatorio supervisado.</td>
        </tr>
        <tr>
          <td><b>Clase IV</b></td>
          <td>91–130 puntos</td>
          <td>8,2%–9,3%</td>
          <td><b>Ingreso hospitalario convencional.</b></td>
        </tr>
        <tr>
          <td><b>Clase V</b></td>
          <td>&gt;130 puntos</td>
          <td>27,0%–29,2%</td>
          <td><b>Ingreso hospitalario / unidad de cuidados intensivos (UCI).</b></td>
        </tr>
      </tbody>
    </table>

    <h3>Criterios de gravedad de la Sociedad Torácica Estadounidense y la Sociedad de Enfermedades Infecciosas de Estados Unidos (ATS/IDSA) para ingreso en unidad de cuidados intensivos (UCI) (neumonía adquirida en la comunidad [NAC] grave)</h3>
    <p>Se indica ingreso directo en unidad de cuidados intensivos (UCI) ante la presencia de <b>1 criterio mayor</b> o <b>≥3 criterios menores</b>:</p>
    <table>
      <thead>
        <tr>
          <th>Categoría</th>
          <th>Criterios clínicos, analíticos y radiológicos</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Criterios mayores</b> <i>(basta con 1)</i></td>
          <td>1. Necesidad de ventilación mecánica invasiva.<br>2. Shock séptico con necesidad de vasopresores.</td>
        </tr>
        <tr>
          <td><b>Criterios menores</b> <i>(se requieren ≥3)</i></td>
          <td>1. Frecuencia respiratoria (FR) ≥30 respiraciones por minuto (rpm).<br>2. Cociente presión parcial de oxígeno en sangre arterial / fracción inspirada de oxígeno (PaO₂/FiO₂) ≤250.<br>3. Infiltrados multilobares.<br>4. Confusión / desorientación.<br>5. Uremia (nitrógeno ureico en sangre [BUN] ≥20 mg/dL).<br>6. Leucopenia (&lt;4.000 células/mm³).<br>7. Trombocitopenia (&lt;100.000 plaquetas/mm³).<br>8. Hipotermia (&lt;36 °C).<br>9. Hipotensión que requiere reanimación intensiva con fluidos.</td>
        </tr>
      </tbody>
    </table>

    <h3>Clasificación de riesgo en neumonía intrahospitalaria (NIH) / neumonía asociada a ventilación mecánica (NAVM)</h3>
    <table>
      <thead>
        <tr>
          <th>Grupo de riesgo neumonía intrahospitalaria (NIH) / neumonía asociada a ventilación mecánica (NAVM)</th>
          <th>Criterios definitorios</th>
          <th>Patógenos esperados</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Bajo riesgo de multidrogorresistencia (MDR) y mortalidad (&gt;15%)</b></td>
          <td>Sin antibióticos en los últimos 90 días, estancia hospitalaria previa &lt;5 días, sin shock séptico y unidad con baja resistencia (&lt;25%).</td>
          <td><i>Streptococcus pneumoniae</i>, <i>Haemophilus influenzae</i>, <i>Staphylococcus aureus</i> sensible a meticilina (SAMS) y enterobacterias no resistentes.</td>
        </tr>
        <tr>
          <td><b>Alto riesgo de multidrogorresistencia (MDR) y/o mortalidad (&gt;15%)</b></td>
          <td>Antibióticos intravenosos (IV) en últimos 90 días, hospitalización ≥5 días, shock séptico, síndrome de distrés respiratorio agudo (SDRA)/diálisis previa o unidad con alta tasa de resistencia (≥25%).</td>
          <td><i>Pseudomonas aeruginosa</i>, <i>Acinetobacter baumannii</i>, enterobacterias productoras de betalactamasas de espectro extendido (BLEE)/carbapenemasas y <i>Staphylococcus aureus</i> resistente a meticilina (SARM).</td>
        </tr>
      </tbody>
    </table>

    <h2>Diagnóstico y estudios complementarios</h2>
    <ul>
      <li><b>Radiografía de tórax (posteroanterior [PA] y lateral):</b> Imprescindible para confirmar el diagnóstico mediante la demostración de un infiltrado parenquimatoso de nueva aparición (patrón alveolar con broncograma aéreo, bronconeumónico multifocal o intersticial), además de detectar derrame pleural, cavitación o afectación multilobar.</li>
      <li><b>Analítica sanguínea y biomarcadores:</b> Hemograma (leucocitosis con desviación izquierda, o leucopenia &lt;4.000/μL como signo de gravedad), bioquímica renal/hepática, electrolitos, pulsioximetría y gasometría arterial (si saturación periférica de oxígeno [SpO₂] &lt;92%). La <b>proteína C reactiva (PCR)</b> y la <b>procalcitonina (PCT)</b> apoyan el origen bacteriano y sirven para monitorizar respuesta y acortar de forma segura la duración antibiótica.</li>
      <li><b>Estudios microbiológicos en neumonía adquirida en la comunidad (NAC) hospitalizada / grave:</b>
        <ul>
          <li><b>Hemocultivos (2 sets antes de antibióticos):</b> Positivos en 5–14%, con alto valor pronóstico y especificidad.</li>
          <li><b>Antigenuria rápida:</b> Detecta polisacárido C de <i>Streptococcus pneumoniae</i> (sensibilidad 50–80%, especificidad &gt;90%) y <i>Legionella pneumophila</i> serogrupo 1 (sensibilidad 70–90%, especificidad ~100%), manteniendo positividad incluso tras iniciar antibióticos.</li>
          <li><b>Tinción de Gram y cultivo de esputo:</b> Útil en muestras válidas (&gt;25 polimorfonucleares y &lt;10 células epiteliales por campo).</li>
          <li><b>Biología molecular (reacción en cadena de la polimerasa [PCR] múltiple en panel respiratorio):</b> Detección rápida (2–4 h) de virus (influenza, SARS-CoV-2, virus respiratorio sincitial [VRS]) y bacterias/genes de resistencia.</li>
          <li><b>Toracocentesis diagnóstica:</b> Obligatoria ante todo derrame pleural significativo para descartar empiema o derrame paraneumónico complicado (pH &lt;7,20, glucosa &lt;40 mg/dL, lactato deshidrogenasa [LDH] &gt;1.000 U/L o Gram/cultivo positivo).</li>
        </ul>
      </li>
      <li><b>Diagnóstico microbiológico en neumonía intrahospitalaria (NIH) / neumonía asociada a ventilación mecánica (NAVM):</b> Cultivo cuantitativo de aspirado traqueal (punto de corte ≥10⁶ unidades formadoras de colonias por mililitro [UFC/mL]), lavado broncoalveolar (≥10⁴ UFC/mL) o catéter telescopado protegido (≥10³ UFC/mL).</li>
    </ul>

    <h2>Tratamiento y prevención</h2>

    <h3>Tratamiento empírico de la neumonía adquirida en la comunidad (NAC)</h3>
    <p>La antibioticoterapia debe iniciarse de forma inmediata tras el diagnóstico, con una duración estándar de <b>5 días</b> en pacientes que alcanzan estabilidad clínica (afebriles ≥48 h, estables hemodinámicamente y saturación periférica de oxígeno [SpO₂] &gt;90%), prolongándose a 7–14 días en infecciones por <i>Legionella</i>, <i>Staphylococcus aureus</i>, <i>Pseudomonas aeruginosa</i> o complicaciones (empiema/absceso):</p>
    <ul>
      <li><b>Paciente ambulatorio sano (sin comorbilidades ni riesgo de resistencia):</b> <b>Amoxicilina</b> oral 1 g cada 8 horas (o doxiciclina/macrólido solo en áreas con baja resistencia neumocócica &lt;25%).</li>
      <li><b>Paciente ambulatorio con comorbilidades (enfermedad pulmonar obstructiva crónica [EPOC], cardiopatía, diabetes mellitus [DM], hepatopatía, enfermedad renal crónica [ERC]) o uso reciente de antibióticos:</b> <b>Amoxicilina-ácido clavulánico</b> (875/125 mg cada 8 horas) o cefuroxima, <b>asociado a un macrólido</b> (azitromicina 500 mg/día o claritromicina 500 mg cada 12 horas) o doxiciclina; como alternativa en monoterapia, una <b>fluoroquinolona respiratoria</b> (levofloxacino 750 mg/día o moxifloxacino 400 mg/día).</li>
      <li><b>Hospitalización en sala convencional:</b> <b>Cefalosporina de tercera generación</b> (ceftriaxona 1–2 g/24 h intravenosa [IV] o cefotaxima 1 g/6–8 h intravenosa [IV]) o amoxicilina-clavulánico intravenosa (IV), <b>siempre asociada a un macrólido</b> (azitromicina 500 mg/día); alternativa: levofloxacino o moxifloxacino en monoterapia. <i>(Nota: en neumonía aspirativa comunitaria ya no se recomienda añadir cobertura antianaeróbica específica de rutina salvo absceso pulmonar o empiema).</i></li>
      <li><b>Neumonía adquirida en la comunidad (NAC) grave (ingreso en unidad de cuidados intensivos [UCI]):</b> Ceftriaxona 2 g/24 h intravenosa (IV) (o cefotaxima 2 g/6–8 h intravenosa [IV]) <b>asociada obligatoriamente a un macrólido intravenoso (IV)</b> (azitromicina) o a una fluoroquinolona respiratoria. Si existe shock séptico o necesidad de ventilación mecánica en neumonía bacteriana grave, añadir <b>hidrocortisona intravenosa (IV) (200 mg/día)</b> durante 4–7 días.</li>
      <li><b>Coberturas especiales según factores de riesgo:</b>
        <ul>
          <li><i>Sospecha de Pseudomonas aeruginosa:</i> Piperacilina-tazobactam (4,5 g/6–8 h intravenosa [IV]), cefepima (2 g/8–12 h intravenosa [IV]), meropenem o imipenem + ciprofloxacino/levofloxacino o macrólido.</li>
          <li><i>Sospecha de Staphylococcus aureus resistente a meticilina (SARM) (o coinfección grave post-influenza):</i> Añadir <b>linezolid</b> (600 mg/12 h intravenosa [IV]) o <b>vancomicina</b> (15–20 mg/kg/8–12 h intravenosa [IV]).</li>
          <li><i>Época epidémica de gripe:</i> Añadir <b>oseltamivir</b> (75 mg/12 h oral) hasta descartar influenza por reacción en cadena de la polimerasa (PCR).</li>
        </ul>
      </li>
    </ul>

    <h3>Tratamiento empírico de la neumonía intrahospitalaria (NIH) y neumonía asociada a ventilación mecánica (NAVM)</h3>
    <p>Duración estándar: <b>7–8 días</b>:</p>
    <ul>
      <li><b>Bajo riesgo de multidrogorresistencia (MDR) y mortalidad (&lt;15%):</b> Monoterapia con <b>ceftriaxona</b> (2 g/24 h), <b>levofloxacino</b> (750 mg/24 h), <b>moxifloxacino</b> (400 mg/24 h) o <b>ertapenem</b> (1 g/24 h).</li>
      <li><b>Alto riesgo de multidrogorresistencia (MDR) sin shock séptico:</b> Monoterapia con agente antipseudomónico activo frente a &gt;90% de los bacilos gramnegativos (BGN) locales (<b>piperacilina-tazobactam</b>, <b>cefepima</b>, <b>ceftazidima</b>, <b>meropenem</b> o <b>imipenem</b>).</li>
      <li><b>Alto riesgo de multidrogorresistencia (MDR) con shock séptico:</b> <b>Doble cobertura antipseudomónica</b> (un betalactámico antipseudomónico + una fluoroquinolona [ciprofloxacino/levofloxacino] o un aminoglucósido [amikacina]) <b>más vancomicina o linezolid</b> si existe riesgo de <i>Staphylococcus aureus</i> resistente a meticilina (SARM) (prevalencia en unidad &gt;25%). Ante carbapenemasas o multirresistencia extrema se emplean <b>ceftazidima/avibactam</b>, <b>ceftolozano/tazobactam</b>, <b>meropenem/vaborbactam</b> o <b>ceftobiprol</b>.</li>
    </ul>

    <h3>Prevención</h3>
    <ul>
      <li><b>En neumonía adquirida en la comunidad (NAC):</b> Abandono del tabaco y alcohol, higiene bucodental, vacunación anual <b>antigripal</b> y vacunación <b>antineumocócica</b> (vacuna conjugada 20-valente en dosis única, o pauta secuencial conjugada 13/15-valente seguida de polisacárida 23-valente en mayores de 65 años y pacientes con comorbilidades o inmunodepresión).</li>
      <li><b>En neumonía asociada a ventilación mecánica (NAVM):</b> Higiene estricta de manos, elevación de la cabecera de la cama a 30–45°, control continuo de la presión del neumotaponamiento (20–30 cmH₂O), tubos endotraqueales con aspiración subglótica continua, higiene oral con clorhexidina (0,12–0,2%), evitar cambios programados de tubuladuras y protocolos diarios de reducción de sedación para extubación precoz.</li>
    </ul>
  `
},

'mi-6': {
  title: 'Enfermedad pulmonar obstructiva crónica (GOLD 2026)',
  html: `
      <p>La <b>enfermedad pulmonar obstructiva crónica (EPOC)</b> se define como una afección pulmonar heterogénea caracterizada por síntomas respiratorios crónicos (disnea, tos, producción de esputo y exacerbaciones) debidos a anomalías de las vías respiratorias (bronquitis, bronquiolitis) y/o de los alvéolos (enfisema) que provocan una obstrucción persistente, a menudo progresiva, del flujo de aire. La enfermedad pulmonar obstructiva crónica (EPOC) se establece únicamente cuando existe limitación crónica del flujo aéreo no del todo reversible; la bronquitis crónica sin obstrucción espirométrica no se incluye dentro de la definición de enfermedad pulmonar obstructiva crónica (EPOC).</p>
    <p>A nivel epidemiológico, la enfermedad pulmonar obstructiva crónica (EPOC) representa un problema de salud pública de primer orden, con más de 10 millones de personas afectadas solo en Estados Unidos, donde figura entre las principales causas de mortalidad, y con un peso creciente a escala global. Su carga clínica y económica depende en gran medida de la frecuencia de las exacerbaciones y de las comorbilidades asociadas, destacando el estrecho vínculo bidireccional con la enfermedad cardiovascular (especialmente durante y tras las exacerbaciones agudas).</p>

    <h2>Patogenia</h2>

    <h3>Mecanismos patogénicos y factores de riesgo</h3>
    <p>La limitación persistente del flujo de aire deriva de la combinación variable entre la <b>obstrucción de las vías respiratorias finas</b> (≤2 mm de diámetro) y la <b>destrucción enfisematosa del parénquima</b>. En la patogenia del enfisema intervienen cuatro fenómenos interrelacionados: exposición crónica a irritantes/humo del tabaco con reclutamiento de células inflamatorias a los espacios aéreos distales; liberación de proteinasas elastolíticas que degradan la matriz extracelular; muerte de células epiteliales y endoteliales por estrés oxidativo y alteración de vías como la diana de rapamicina en mamíferos (mTOR) y marcadores de envejecimiento celular; y reparación ineficaz de la elastina y de la arquitectura alveolar.</p>
    <p>La <b>hipótesis elastasa: antielastasa</b> explica cómo el desequilibrio entre proteasas (elastasa de neutrófilos, metaloproteinasas de matriz como metaloproteinasa de matriz 12 [MMP-12]) y antiproteasas (como la <b>alfa-1 antitripsina [α₁-antitripsina]</b>) favorece la proteólisis tisular. Los oxidantes del humo activan macrófagos y células epiteliales (con inactivación de la histona desacetilasa 2, activación del factor nuclear kappa B [NF-κB], liberación de interleucina-8 [IL-8], factor de necrosis tumoral alfa [TNF-α] y CXCL-7/IP-10), reclutan neutrófilos y linfocitos T CD8+, generan productos de degradación de elastina quimiotácticos en asa de retroalimentación y alteran la depuración mucociliar y la fagocitosis, manteniendo incluso inflamación persistente tras cesar el tabaco y participando mecanismos autoinmunitarios en fases avanzadas.</p>
    <p>La guía de la Iniciativa Global para la Enfermedad Pulmonar Obstructiva Crónica (GOLD) 2026 amplía el espectro etiológico de la enfermedad pulmonar obstructiva crónica (EPOC) más allá del tabaquismo clásico, reconociendo múltiples trayectorias o "taxotipos" según los factores predisponentes:</p>
    <ul>
      <li><b>Enfermedad pulmonar obstructiva crónica (EPOC) determinada genéticamente:</b> Deficiencia de alfa-1 antitripsina (variantes en <i>SERPINA1</i>, destacando el fenotipo PiZ y alelos S/Z, con cribado recomendado al menos una vez en la vida en todo paciente con enfermedad pulmonar obstructiva crónica [EPOC]) y otras variantes genéticas combinadas (como loci en <i>HHIP</i>, <i>FAM13A</i> o receptores nicotínicos).</li>
      <li><b>Enfermedad pulmonar obstructiva crónica (EPOC) por desarrollo pulmonar anormal:</b> Eventos en etapas tempranas de la vida, como prematuridad, bajo peso al nacer o exposición prenatal/infantil al humo de tabaco.</li>
      <li><b>Enfermedad pulmonar obstructiva crónica (EPOC) por causas medioambientales:</b> Humo de tabaco (activo, pasivo, cigarrillos electrónicos/vaporizadores y cannabis), exposición prolongada a combustibles de biomasa en interiores, contaminación atmosférica, humo de incendios y exposiciones laborales (minería de carbón u oro, polvos orgánicos/inorgánicos).</li>
      <li><b>Enfermedad pulmonar obstructiva crónica (EPOC) asociada a infecciones o asma:</b> Infecciones respiratorias en la infancia, tuberculosis, infección por virus de la inmunodeficiencia humana (VIH) y antecedentes de asma (especialmente asma en la infancia).</li>
    </ul>

    <h3>Anatomía patológica y fisiopatología</h3>
    <p>En las <b>vías aéreas de calibre grueso</b> se observa hipertrofia de glándulas mucosas e hiperplasia/metaplasia de células caliciformes (asociadas a tos y esputo crónicos, sin ser las responsables directas de la obstrucción crónica del flujo aéreo), metaplasia escamosa e hipertrofia del músculo liso. En las <b>vías aéreas finas</b> (≤2 mm), sitio principal del aumento de resistencia, ocurren metaplasia caliciforme con pérdida de células secretoras de surfactante, inflamación/fibrosis bronquiolar y pérdida de anillos elásticos peribronquiolares que facilitan el colapso espiratorio precoz. En el <b>parénquima pulmonar</b>, el enfisema destruye tabiques alveolares y conductos: el <b>enfisema centroacinar</b> predomina en lóbulos superiores y se asocia al tabaquismo, mientras que el <b>enfisema panacinar</b> afecta de forma difusa el acino con predilección por lóbulos inferiores y se asocia al déficit grave de alfa-1 antitripsina.</p>
    <p>Funcionalmente, la pérdida de retracción elástica y el aumento de resistencia espiratoria reducen el volumen espiratorio forzado en el primer segundo (FEV₁) y el cociente FEV₁/FVC, con excavación de la rama espiratoria de la curva flujo-volumen en fases iniciales y atrapamiento aéreo progresivo (aumento del volumen residual [VR] y del cociente VR/CPT, con hiperinsuflación y elevación de la capacidad pulmonar total [CPT] en fases avanzadas). La hiperinsuflación aplana el diafragma, acorta sus fibras musculares, reduce la zona de aposición toracoabdominal y aumenta la tensión diafragmática necesaria según la ley de Laplace (presión [P] = [2 × tensión (T)] / radio [r]), incrementando el trabajo respiratorio. El intercambio gaseoso se altera principalmente por <b>desigualdad ventilación/perfusión (V̇/Q̇)</b> (con cortocircuitos mínimos), por lo que la presión parcial de oxígeno en sangre arterial (PaO₂) suele mantenerse próxima a lo normal hasta caídas marcadas del volumen espiratorio forzado en el primer segundo (FEV₁) y responde a aumentos moderados de la fracción inspirada de oxígeno (FiO₂), mientras que la hipercapnia (presión parcial de dióxido de carbono en sangre arterial [PaCO₂] &gt;45 mmHg) y la hipertensión pulmonar con <i>cor pulmonale</i> suelen aparecer en obstrucciones muy graves (volumen espiratorio forzado en el primer segundo [FEV₁] &lt;25–30% del predicho) e hipoxemia crónica.</p>

    <h2>Cuadro clínico</h2>
    <p>Los síntomas cardinales de evolución insidiosa son la <b>disnea progresiva de esfuerzo</b>, la <b>tos crónica</b> (que puede ser intermitente o productiva) y la <b>producción de esputo</b>, a menudo acompañados de sibilancias recurrentes y exacerbaciones. La disnea limita especialmente las tareas que exigen mantener los brazos a la altura o por encima del hombro, y en fases avanzadas aparece ante mínimos esfuerzos o actividades básicas cotidianas.</p>
    <p>En la exploración física inicial puede no haber hallazgos llamativos, mientras que en estadios más avanzados se observan espiración prolongada, sibilancias espiratorias, signos de hiperinsuflación ("tórax en tonel", hiperresonancia a la percusión, descenso diafragmático), uso de músculos accesorios, postura en "trípode", cianosis o movimiento paradójico costal inspiratorio (<b>signo de Hoover</b>). Los fenotipos clásicos de <i>"resoplador rosado"</i> (enfisema predominante, delgado, sin cianosis en reposo) y <i>"obeso cianótico"</i> (bronquitis predominante) suelen superponerse y no permiten diferenciar con fiabilidad ambos componentes solo con la clínica. En enfermedad avanzada puede presentarse consunción/caquexia (asociada a mal pronóstico y mediada por citocinas como el factor de necrosis tumoral alfa [TNF-α] y menor ingesta), mientras que el <b>hipocratismo digital</b> no es propio de la enfermedad pulmonar obstructiva crónica (EPOC) y obliga a descartar neoplasia pulmonar.</p>

    <h2>Clasificaciones y estratificación (GOLD 2026 y exacerbaciones)</h2>

    <h3>A. Gravedad de la limitación al flujo aéreo (GOLD 1–4)</h3>
    <p>Tras confirmar la obstrucción en la espirometría postbroncodilatador (cociente FEV₁/FVC &lt;0,70; repetir si el valor está en el límite), la intensidad de la limitación del flujo aéreo se clasifica según el porcentaje del volumen espiratorio forzado en el primer segundo (FEV₁) predicho:</p>
    <table>
      <thead>
        <tr>
          <th>Grado GOLD</th>
          <th>Parámetro espirométrico postbroncodilatador (FEV₁/FVC &lt;0,70)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>GOLD 1 (leve)</b></td>
          <td>Volumen espiratorio forzado en el primer segundo (FEV₁) &gt;80% del valor predicho</td>
        </tr>
        <tr>
          <td><b>GOLD 2 (moderada)</b></td>
          <td>50% &lt; volumen espiratorio forzado en el primer segundo (FEV₁) &lt;80% del valor predicho</td>
        </tr>
        <tr>
          <td><b>GOLD 3 (grave)</b></td>
          <td>30% &lt; volumen espiratorio forzado en el primer segundo (FEV₁) &lt;50% del valor predicho</td>
        </tr>
        <tr>
          <td><b>GOLD 4 (muy grave)</b></td>
          <td>Volumen espiratorio forzado en el primer segundo (FEV₁) &lt;30% del valor predicho (o &lt;50% con insuficiencia respiratoria crónica)</td>
        </tr>
      </tbody>
    </table>

    <h3>Evaluación combinada de síntomas y riesgo de exacerbaciones (GOLD ABE)</h3>
    <p>La estrategia terapéutica inicial y de seguimiento se apoya en la carga sintomática evaluada mediante la escala modificada del Consejo de Investigación Médica (mMRC) (disnea significativa si mMRC ≥2) o el cuestionario de evaluación de la enfermedad pulmonar obstructiva crónica (CAT) (impacto medio-alto si CAT ≥10, en escala de 0 a 40) y en el historial de exacerbaciones moderadas o graves en el año previo:</p>
    <table>
      <thead>
        <tr>
          <th>Grupo GOLD</th>
          <th>Exacerbaciones moderadas/graves en el último año</th>
          <th>Carga de síntomas (mMRC / CAT)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Grupo A</b></td>
          <td>0 o 1 exacerbación moderada (sin hospitalizaciones por exacerbación)</td>
          <td>mMRC 0–1 y CAT &lt;10</td>
        </tr>
        <tr>
          <td><b>Grupo B</b></td>
          <td>0 o 1 exacerbación moderada (sin hospitalizaciones por exacerbación)</td>
          <td>mMRC ≥2 o CAT ≥10</td>
        </tr>
        <tr>
          <td><b>Grupo E</b></td>
          <td>≥2 exacerbaciones moderadas o ≥1 exacerbación grave (hospitalización)</td>
          <td>Independiente del nivel de síntomas</td>
        </tr>
      </tbody>
    </table>

    <h3>Clasificación de severidad de las exacerbaciones (propuesta de Roma / GOLD 2026)</h3>
    <p>Una exacerbación de enfermedad pulmonar obstructiva crónica (EPOC) se define como un empeoramiento de la disnea, tos y/o esputo en &lt;14 días, asociado a aumento de la inflamación local y sistémica:</p>
    <table>
      <thead>
        <tr>
          <th>Severidad</th>
          <th>Criterios clínicos, analíticos y gasométricos</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Leve</b> <i>(por defecto)</i></td>
          <td>Disnea en escala visual analógica (EVA) &lt;5; frecuencia respiratoria (FR) &lt;24 respiraciones por minuto (rpm); frecuencia cardíaca (FC) &lt;95 latidos por minuto (lpm); saturación de oxígeno (SatO₂) en reposo ≥92% (o variación &lt;3% sobre su basal habitual); proteína C reactiva (PCR) &lt;10 mg/L.</td>
        </tr>
        <tr>
          <td><b>Moderada</b> <i>(al menos 3 de 5)</i></td>
          <td>Escala visual analógica (EVA) de disnea ≥5; frecuencia respiratoria (FR) ≥24 respiraciones por minuto (rpm); frecuencia cardíaca (FC) ≥95 latidos por minuto (lpm); saturación de oxígeno (SatO₂) &lt;92% (o caída &gt;3% sobre su basal); proteína C reactiva (PCR) ≥10 mg/L. En gases arteriales puede haber hipoxemia (presión parcial de oxígeno en sangre arterial [PaO₂] ≤60 mmHg) y/o hipercapnia (presión parcial de dióxido de carbono en sangre arterial [PaCO₂] &gt;45 mmHg), <b>sin acidosis</b>.</td>
        </tr>
        <tr>
          <td><b>Severa</b></td>
          <td>Criterios de gravedad clínica/analítica anteriores acompañados en gasometría arterial de <b>nuevo inicio o empeoramiento de hipercapnia y acidosis</b> (presión parcial de dióxido de carbono en sangre arterial [PaCO₂] &gt;45 mmHg y pH &lt;7,35).</td>
        </tr>
      </tbody>
    </table>

    <h2>Diagnóstico y estudios complementarios</h2>
    <ul>
      <li><b>Espirometría forzada pre- y postbroncodilatador:</b> Prueba obligatoria para confirmar la limitación crónica del flujo aéreo mediante un cociente FEV₁/FVC &lt;0,70 tras broncodilatación (con seguimiento y repetición si el resultado está cercano al umbral).</li>
      <li><b>Volúmenes pulmonares y capacidad de difusión (DLCO):</b> Permiten cuantificar el atrapamiento aéreo (aumento del volumen residual [VR] y de la capacidad pulmonar total [CPT]) y evaluar la pérdida de superficie alveolar de intercambio gaseoso característica del enfisema (disminución de la capacidad de difusión de monóxido de carbono [DLCO]).</li>
      <li><b>Gasometría arterial y pulsioximetría:</b> Indicada para evaluar oxigenación y ventilación (pH, presión parcial de oxígeno en sangre arterial [PaO₂], presión parcial de dióxido de carbono en sangre arterial [PaCO₂]), especialmente si la saturación de oxígeno (SatO₂) es &lt;92% o ante sospecha de exacerbación moderada/grave o insuficiencia ventilatoria (presión parcial de dióxido de carbono en sangre arterial [PaCO₂] &gt;45 mmHg).</li>
      <li><b>Imagen torácica:</b> La <b>radiografía de tórax</b> ayuda a excluir diagnósticos alternativos o detectar comorbilidades (neumonía, insuficiencia cardíaca [IC], neumotórax, derrame) y puede mostrar signos de hiperinsuflación o bullas; la <b>tomografía axial computarizada (TAC) de tórax</b> es más sensible para confirmar enfisema, detectar bronquiectasias, evaluar nódulos/cáncer de pulmón o valorar opciones intervencionistas/quirúrgicas.</li>
      <li><b>Biomarcadores y cribado genético:</b> El <b>recuento de eosinófilos en sangre</b> orienta la probabilidad de respuesta a corticoides inhalados (ICS); la <b>proteína C reactiva (PCR)</b> y la <b>procalcitonina (PCT)</b> apoyan la restricción racional de antibióticos en exacerbaciones; y se recomienda realizar <b>alfa-1 antitripsina [α₁-antitripsina] sérica</b> al menos una vez en la vida a todo paciente con enfermedad pulmonar obstructiva crónica (EPOC) (confirmando genotipo/fenotipo PI si está disminuida).</li>
    </ul>

    <h3>Tratamiento no farmacológico y prevención (GOLD 2026)</h3>
    <ul>
      <li><b>Cesación tabáquica (esencial en todos los grupos):</b> Es la intervención con mayor impacto en frenar el descenso acelerado del volumen espiratorio forzado en el primer segundo (FEV₁); combina asesoramiento conductual con terapia de reemplazo de nicotina o fármacos como vareniclina o bupropión (los cigarrillos electrónicos no se respaldan como terapia aprobada de deshabituación).</li>
      <li><b>Vacunación:</b> Vacunación anual contra <b>influenza</b>, vacunación contra <b>COVID-19</b>, vacuna antineumocócica conjugada (<b>PCV-20 o PCV-21</b> en dosis única según los Centros para el Control y la Prevención de Enfermedades [CDC]), vacuna contra el <b>virus respiratorio sincitial (VRS)</b> (en ≥60 años y/o con enfermedad cardíaca o pulmonar crónica), <b>Tdap</b> (si no se vacunó en la adolescencia) y vacuna contra <b>herpes zóster</b> (en &gt;50 años según los Centros para el Control y la Prevención de Enfermedades [CDC]).</li>
      <li><b>Rehabilitación pulmonar y actividad física:</b> El entrenamiento físico combinado con educación y autocuidado mejora la disnea, la tolerancia al ejercicio, la calidad de vida y reduce hospitalizaciones en todos los estadios.</li>
      <li><b>Oxigenoterapia a largo plazo y soporte ventilatorio:</b> El oxígeno domiciliario prolongado mejora la supervivencia en <b>hipoxemia arterial crónica grave en reposo</b> (presión parcial de oxígeno en sangre arterial [PaO₂] ≤55 mmHg o saturación de oxígeno [SaO₂] &lt;88%, o presión parcial de oxígeno en sangre arterial [PaO₂] &gt;55 a &lt;60 mmHg con <i>cor pulmonale</i> o policitemia), reevaluándose a los 60–90 días; no se prescribe de forma rutinaria en desaturación moderada aislada o inducida por esfuerzo. En hipercapnia crónica grave tras hospitalización por insuficiencia respiratoria aguda, la ventilación no invasiva (VMNI) domiciliaria puede reducir mortalidad y reingresos.</li>
      <li><b>Intervenciones quirúrgicas/broncoscópicas y cuidados paliativos:</b> La cirugía de reducción de volumen pulmonar (LVRS), técnicas broncoscópicas o el trasplante pulmonar se reservan para casos seleccionados avanzados refractarios, junto con cuidados paliativos para el control sintomático en estadios terminales.</li>
    </ul>

    <h3>Farmacoterapia inicial de la EPOC estable (GOLD 2026)</h3>
    <p>La selección inicial se guía por el grupo <b>ABE</b> y debe individualizarse verificando técnica inhalatoria, adherencia, disponibilidad, coste y comorbilidades:</p>
    <ul>
      <li><b>Grupo A:</b> <b>Un broncodilatador</b> (agonista beta-2 de acción larga [LABA] o antagonista muscarínico de acción larga [LAMA], según respuesta sintomática).</li>
      <li><b>Grupo B:</b> <b>Combinación LABA + LAMA</b> (preferentemente en un solo inhalador para mejorar adherencia y eficacia).</li>
      <li><b>Grupo E:</b> <b>LABA + LAMA</b> (en un solo inhalador); considerar <b>LABA + LAMA + corticoide inhalado (ICS)</b> de entrada si el recuento de <b>eosinófilos en sangre es ≥300 células/μL</b>.</li>
    </ul>

    <h3>Seguimiento y escalado farmacológico</h3>
    <p>Si el paciente persiste con síntomas o exacerbaciones pese al tratamiento inicial, se revisa primero la adherencia, la técnica de inhalación y las comorbilidades antes de escalar:</p>
    <ul>
      <li><b>Si predomina la disnea persistente:</b> Escalar de monoterapia a <b>LABA + LAMA</b> (en un solo inhalador), cambiar de dispositivo/molécula o intensificar rehabilitación/medidas no farmacológicas (pudiendo considerarse fármacos como <b>ensifentrina</b> [inhibidor dual de fosfodiesterasa 3 y 4 (PDE3/PDE4)] según disponibilidad).</li>
      <li><b>Si persisten exacerbaciones (≥1 moderada o grave/año):</b>
        <ul>
          <li>Con eosinófilos en sangre <b>≥300 células/μL</b> (o ≥100 células/μL en pacientes ya en LABA/LAMA con exacerbaciones recurrentes): escalar a <b>triple terapia (LABA + LAMA + ICS)</b> en un solo inhalador.</li>
          <li>Con eosinófilos <b>&lt;100 células/μL</b>: el beneficio de añadir corticoide inhalado (ICS) es bajo y se asocia a mayor riesgo de neumonía, por lo que se priorizan estrategias sin corticoide inhalado (optimizar LABA + LAMA; considerar <b>roflumilast</b> si el volumen espiratorio forzado en el primer segundo [FEV₁] es &lt;50% y hay bronquitis crónica, o <b>azitromicina</b> en exfumadores con exacerbaciones pese a terapia óptima, vigilando efectos adversos).</li>
        </ul>
      </li>
      <li>En pacientes seleccionados con bronquitis crónica y/o fenotipo eosinofílico con exacerbaciones persistentes pese a triple terapia, las guías contemplan <b>terapia biológica</b> (como <b>dupilumab</b> o <b>mepolizumab</b> según indicación y perfil clínico).</li>
    </ul>

    <h3>Manejo de las exacerbaciones agudas</h3>
    <ul>
      <li><b>Broncodilatadores de acción corta:</b> <b>Agonista beta-2 de acción corta (SABA)</b> (por ejemplo, salbutamol) con o sin <b>antagonista muscarínico de acción corta (SAMA)</b> (bromuro de ipratropio) como broncodilatadores iniciales por inhalador con cámara o nebulización, iniciando o manteniendo broncodilatadores de larga duración tan pronto como se estabilice el cuadro.</li>
      <li><b>Corticosteroides sistémicos:</b> Mejoran el volumen espiratorio forzado en el primer segundo (FEV₁) y la oxigenación, acortan la estancia hospitalaria y reducen recaídas precoces; habitualmente por <b>5 días</b> (vigilando hiperglucemia).</li>
      <li><b>Antibióticos:</b> Indicados cuando existen signos clínicos de infección bacteriana (por ejemplo, esputo purulento/aumento de volumen y disnea) o en exacerbaciones moderadas/severas según criterio clínico, con una duración habitual de <b>5 días</b>.</li>
      <li><b>Oxígeno y ventilación no invasiva (VMNI):</b> Titular oxígeno (O₂) suplementario (objetivo de saturación alrededor de 88–92% evitando hiperoxia innecesaria, vigilando gases arteriales en cuadros moderados/severos). La <b>ventilación no invasiva (VMNI)</b> es el soporte ventilatorio de elección inicial en la exacerbación con <b>insuficiencia respiratoria aguda hipercápnica/acidótica</b> (presión parcial de dióxido de carbono en sangre arterial [PaCO₂] &gt;45 mmHg, pH &lt;7,35) sin contraindicaciones absolutas, reduciendo la necesidad de intubación y la mortalidad; no se recomiendan las metilxantinas por su perfil de toxicidad.</li>
    </ul>

    <h3>Fármacos inhalados para el tratamiento de la EPOC (GOLD 2026)</h3>
    <table>
      <thead>
        <tr>
          <th>Grupo farmacológico</th>
          <th>Principio activo</th>
          <th>Presentación</th>
          <th>Dosis recomendada</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>SABA</b> <i>(agonistas β₂ de acción corta)</i></td>
          <td><b>Salbutamol</b></td>
          <td>Inhalador en cartucho presurizado (ICP) 100 μg/inh</td>
          <td><b>200 μg cada 4–6 horas</b></td>
        </tr>
        <tr>
          <td><b>SABA</b> <i>(agonistas β₂ de acción corta)</i></td>
          <td><b>Terbutalina</b></td>
          <td>Turbuhaler® 500 μg/inh (polvo seco [PS])</td>
          <td><b>500 μg cada 4–6 horas</b></td>
        </tr>
        <tr>
          <td><b>LABA</b> <i>(agonistas β₂ de acción larga)</i></td>
          <td><b>Salmeterol</b></td>
          <td>Inhalador en cartucho presurizado (ICP) 25 μg/inh; Accuhaler® 50 μg/inh (polvo seco [PS])</td>
          <td><b>50 μg cada 12 horas</b></td>
        </tr>
        <tr>
          <td><b>LABA</b> <i>(agonistas β₂ de acción larga)</i></td>
          <td><b>Formoterol</b></td>
          <td>Inhalador en cartucho presurizado (ICP) 12 μg/inh; Turbuhaler® 9 μg/inh (polvo seco [PS]); Aerolizer® 12 μg/inh (polvo seco [PS])</td>
          <td><b>9–12 μg cada 12 horas</b></td>
        </tr>
        <tr>
          <td><b>LABA</b> <i>(agonistas β₂ de acción larga)</i></td>
          <td><b>Indacaterol</b></td>
          <td>Breezhaler® 150 μg o 300 μg/inh (polvo seco [PS])</td>
          <td><b>150 μg cada 24 horas</b></td>
        </tr>
        <tr>
          <td><b>LABA</b> <i>(agonistas β₂ de acción larga)</i></td>
          <td><b>Olodaterol</b></td>
          <td>Respimat® 2,5 μg/inh (niebla)</td>
          <td><b>5 μg cada 24 horas</b></td>
        </tr>
        <tr>
          <td><b>SAMA</b> <i>(anticolinérgicos de acción corta)</i></td>
          <td><b>Bromuro de ipratropio</b></td>
          <td>Inhalador en cartucho presurizado (ICP) 20 μg/inh</td>
          <td><b>20–40 μg cada 6–8 horas</b></td>
        </tr>
        <tr>
          <td><b>LAMA</b> <i>(anticolinérgicos de acción larga)</i></td>
          <td><b>Umeclidinio</b></td>
          <td>Ellipta® 55 μg/inh (polvo seco [PS])</td>
          <td><b>55 μg cada 24 horas</b></td>
        </tr>
        <tr>
          <td><b>LAMA</b> <i>(anticolinérgicos de acción larga)</i></td>
          <td><b>Bromuro de tiotropio</b></td>
          <td>Respimat® 2,5 μg/inh (niebla); Handihaler® y Glenmark® 18 μg/inh (polvo seco [PS]); Zonda® 10 μg/inh (polvo seco [PS])</td>
          <td><b>5 μg cada 24 horas (Respimat®); 18 μg cada 24 horas (polvo seco [PS])</b></td>
        </tr>
        <tr>
          <td><b>LAMA</b> <i>(anticolinérgicos de acción larga)</i></td>
          <td><b>Aclidinio</b></td>
          <td>Genuair® 340 μg/inh (polvo seco [PS])</td>
          <td><b>340 μg cada 24 horas</b></td>
        </tr>
        <tr>
          <td><b>LAMA</b> <i>(anticolinérgicos de acción larga)</i></td>
          <td><b>Glicopirronio</b></td>
          <td>Breezhaler® 50 μg/inh (polvo seco [PS])</td>
          <td><b>50 μg cada 24 horas</b></td>
        </tr>
        <tr>
          <td><b>LABA / LAMA</b> <i>(combinación en un dispositivo)</i></td>
          <td><b>Umeclidinio / vilanterol</b></td>
          <td>Ellipta® 55/22 μg/inh (polvo seco [PS])</td>
          <td><b>55/22 μg cada 24 horas</b></td>
        </tr>
        <tr>
          <td><b>LABA / LAMA</b> <i>(combinación en un dispositivo)</i></td>
          <td><b>Aclidinio / formoterol</b></td>
          <td>Genuair® 340/12 μg/inh (polvo seco [PS])</td>
          <td><b>340/12 μg cada 24 horas</b></td>
        </tr>
        <tr>
          <td><b>LABA / LAMA</b> <i>(combinación en un dispositivo)</i></td>
          <td><b>Glicopirronio / indacaterol</b></td>
          <td>Breezhaler® 110/50 μg/inh (polvo seco [PS])</td>
          <td><b>110/50 μg cada 24 horas</b></td>
        </tr>
        <tr>
          <td><b>LABA / LAMA</b> <i>(combinación en un dispositivo)</i></td>
          <td><b>Tiotropio / olodaterol</b></td>
          <td>Respimat® 2,5/2,5 μg/inh (niebla)</td>
          <td><b>5/5 μg cada 24 horas</b></td>
        </tr>
        <tr>
          <td><b>LABA / corticoide inhalado (CI)</b> <i>(combinación en un dispositivo)</i></td>
          <td><b>Vilanterol / furoato de fluticasona</b></td>
          <td>Ellipta® 92/22 μg/inh (polvo seco [PS])</td>
          <td><b>92/22 μg cada 24 horas</b></td>
        </tr>
        <tr>
          <td><b>LABA / corticoide inhalado (CI)</b> <i>(combinación en un dispositivo)</i></td>
          <td><b>Formoterol / budesonida</b></td>
          <td>Turbuhaler®, Spiromax®, Easyhaler® y Forspiro® (4,5/160 y 9/320 μg/inh polvo seco [PS]); también 320/9 μg según presentación</td>
          <td><b>9/320 μg cada 12 horas (o 320/9 μg 1 o 2 veces/día)</b></td>
        </tr>
        <tr>
          <td><b>LABA / corticoide inhalado (CI)</b> <i>(combinación en un dispositivo)</i></td>
          <td><b>Salmeterol / propionato de fluticasona</b></td>
          <td>Accuhaler® y Forspiro® 50/500 μg/inh (polvo seco [PS])</td>
          <td><b>50/500 μg cada 12 horas</b></td>
        </tr>
        <tr>
          <td><b>LABA / corticoide inhalado (CI)</b> <i>(combinación en un dispositivo)</i></td>
          <td><b>Formoterol / propionato de fluticasona</b></td>
          <td>Inhalador en cartucho presurizado (ICP) 5/50, 5/125 y 10/250 μg</td>
          <td><b>10/250 μg 1 o 2 veces/día</b></td>
        </tr>
        <tr>
          <td><b>LABA / corticoide inhalado (CI)</b> <i>(combinación en un dispositivo)</i></td>
          <td><b>Indacaterol / furoato de mometasona</b></td>
          <td>Breezhaler® 125/62,5, 125/127 y 125/260 μg</td>
          <td><b>125/260 μg cada 24 horas</b></td>
        </tr>
        <tr>
          <td><b>LABA / corticoide inhalado (CI)</b> <i>(combinación en un dispositivo)</i></td>
          <td><b>Formoterol / beclometasona</b></td>
          <td>Nexthaler® (polvo seco [PS]) e inhalador en cartucho presurizado (ICP) Modulite® 100/6 μg/inh</td>
          <td><b>200/12 μg cada 12 horas</b></td>
        </tr>
        <tr>
          <td><b>SABA + SAMA</b> <i>(combinación en un dispositivo)</i></td>
          <td><b>Salbutamol / ipratropio</b></td>
          <td>Inhalador en cartucho presurizado (ICP) 2,5 mg/0,5 mg</td>
          <td><b>2,5/0,5 mg cada 6–8 horas</b></td>
        </tr>
        <tr>
          <td><b>SAMA + corticoide inhalado (CI)</b> <i>(combinación en un dispositivo)</i></td>
          <td><b>Salbutamol / beclometasona</b></td>
          <td>Inhalador en cartucho presurizado (ICP) 100/50 μg</td>
          <td><b>100/50 μg cada 4–6 horas</b></td>
        </tr>
        <tr>
          <td><b>LABA / LAMA / corticoide inhalado (CI)</b> <i>(triple terapia en un dispositivo)</i></td>
          <td><b>Fluticasona / umeclidinio / vilanterol</b></td>
          <td>Ellipta® 92/55/22 μg/inh (polvo seco [PS])</td>
          <td><b>92/55/22 μg cada 24 horas</b></td>
        </tr>
        <tr>
          <td><b>LABA / LAMA / corticoide inhalado (CI)</b> <i>(triple terapia en un dispositivo)</i></td>
          <td><b>Beclometasona / formoterol / glicopirronio</b></td>
          <td>Inhalador en cartucho presurizado (ICP) y Nexthaler® (polvo seco [PS]) 88/5/9 μg/inh</td>
          <td><b>88/5/9 μg cada 12 horas</b></td>
        </tr>
        <tr>
          <td><b>LABA / LAMA / corticoide inhalado (CI)</b> <i>(triple terapia en un dispositivo)</i></td>
          <td><b>Budesonida / formoterol / glicopirronio</b></td>
          <td>Inhalador en cartucho presurizado (ICP) 160/5/7,2 μg/inh</td>
          <td><b>160/5/7,2 μg cada 12 horas</b></td>
        </tr>
      </tbody>
    </table>

    <h3>Otros fármacos del seguimiento según GOLD 2026</h3>
    <table>
      <thead>
        <tr>
          <th>Fármaco / categoría</th>
          <th>Indicación y pauta / detalle en la guía</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Azitromicina</b></td>
          <td><b>En exfumadores con exacerbaciones pese a terapia óptima: 250 mg/día o 500 mg 3 días/semana</b></td>
        </tr>
        <tr>
          <td><b>Roflumilast</b></td>
          <td><b>Inhibidor selectivo de fosfodiesterasa 4 (PDE4) considerado en pacientes con volumen espiratorio forzado en el primer segundo (FEV₁) &lt;50% y bronquitis crónica</b></td>
        </tr>
        <tr>
          <td><b>Terapia biológica</b></td>
          <td><b>Dupilumab (si bronquitis crónica) y mepolizumab en casos seleccionados con exacerbaciones persistentes</b></td>
        </tr>
      </tbody>
    </table>
  `
},

'mi-7': {
  title: 'Asma (GINA 2026)',
  html: `
 
    <p>El <b>asma</b> es una enfermedad heterogénea caracterizada generalmente por inflamación crónica de las vías respiratorias, definida por antecedentes de síntomas respiratorios que varían en tiempo e intensidad junto con limitación variable del flujo aéreo espiratorio. En las personas con asma se observa un tipo especial de inflamación de las vías respiratorias que las hace más sensibles a diversos elementos desencadenantes que ocasionan una estenosis excesiva, con la disminución consecuente del flujo de aire y la aparición de sibilancias y disnea sintomáticas. El estrechamiento de las vías respiratorias por lo regular es reversible, pero en algunas personas con asma crónica la obstrucción es irreversible.</p>

    <h3>Prevalencia y mortalidad</h3>
    <p>El asma es una de las enfermedades crónicas más frecuentes del mundo y afecta a cerca de 300 millones de personas. En los últimos 30 años ha aumentado su prevalencia en los países industrializados, aunque ahora parece haberse estabilizado en torno al 10–12% en adultos y 15% en niños, mientras que en los países en vías de desarrollo se observa un incremento vinculado a la mayor urbanización, acompañado de mayor atopia y sensibilización a alérgenos ambientales (como el ácaro <i>Dermatophagoides pteronyssinus</i>, epitelios de animales y pólenes).</p>
    <p>Puede aparecer a cualquier edad (con pico máximo alrededor de los 3 años); en la infancia es aproximadamente el doble de frecuente en varones que en mujeres, y en la vida adulta se equipara en ambos sexos. Aunque muchos niños dejan de mostrar síntomas durante la adolescencia, el cuadro puede reaparecer en la edad adulta (especialmente si los síntomas fueron persistentes o más graves), y en los adultos la remisión definitiva es rara. La mortalidad por asma es relativamente baja y ha descendido en muchos países desarrollados con el uso generalizado de corticosteroides inhalados (ICS); los principales factores de riesgo de muerte asmática incluyen el tratamiento inadecuado con uso frecuente de broncodilatadores inhalados a demanda, el incumplimiento de los corticosteroides inhalados (ICS) y los antecedentes de hospitalización por asma casi letal.</p>

    <h2>Factores de riesgo y desencadenantes</h2>

    <h3>Clasificación de factores y desencadenantes</h3>
    <table>
      <thead>
        <tr>
          <th>Factores endógenos</th>
          <th>Factores ambientales</th>
          <th>Elementos desencadenantes</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Predisposición genética</td>
          <td>Alérgenos en espacios cerrados</td>
          <td>Alérgenos</td>
        </tr>
        <tr>
          <td>Atopia</td>
          <td>Alérgenos en espacios abiertos</td>
          <td>Infecciones virales de las vías respiratorias altas</td>
        </tr>
        <tr>
          <td>Hipersensibilidad de las vías respiratorias</td>
          <td>Sensibilizantes de origen laboral</td>
          <td>Ejercicio e hiperventilación</td>
        </tr>
        <tr>
          <td>Sexo</td>
          <td>Tabaquismo pasivo</td>
          <td>Aire frío</td>
        </tr>
        <tr>
          <td>Etnia</td>
          <td>Infecciones de vías respiratorias</td>
          <td>Dióxido de azufre y gases irritantes</td>
        </tr>
        <tr>
          <td>Obesidad</td>
          <td>Alimentación</td>
          <td>Fármacos (bloqueadores beta [β], ácido acetilsalicílico)</td>
        </tr>
        <tr>
          <td>—</td>
          <td>Infecciones virales a edad muy temprana</td>
          <td>Estrés</td>
        </tr>
        <tr>
          <td>—</td>
          <td>Acetaminofén (paracetamol)</td>
          <td>Irritantes (aerosoles domésticos y humos de pinturas)</td>
        </tr>
      </tbody>
    </table>

    <h3>Factores de riesgo clave</h3>
    <ul>
      <li><b>Atopia y alérgenos:</b> Factor predisponente más importante (presente en &gt;80% de los pacientes con asma junto con rinitis o dermatitis alérgica), mediado por inmunoglobulina E (IgE) específica frente a proteínas con actividad de proteasa (ácaros <i>Dermatophagoides</i>, epitelios de mascotas, cucarachas, pólenes y hongos).</li>
      <li><b>Predisposición genética:</b> Trastorno poligénico con alta concordancia en gemelos; destacan variantes en el <b>cromosoma 5q</b> (vinculadas a linfocitos T cooperadores tipo 2 [T<sub>H</sub>2] e interleucinas 4, 5, 9 y 13 [IL-4, IL-5, IL-9, IL-13]), genes como <i>ADAM-33</i> y <i>DPP-10</i>, y polimorfismos del receptor beta-2 (β₂) (como Arg-Gly-16).</li>
      <li><b>Infecciones e hipótesis de la higiene:</b> Las infecciones tempranas por virus respiratorio sincitial (VRS) se asocian al desarrollo de asma; según la hipótesis de la higiene, la menor exposición microbiana infantil favorece la persistencia del perfil T<sub>H</sub>2 frente a una respuesta T<sub>H</sub>1 protectora.</li>
      <li><b>Obesidad y alimentación:</b> Un índice de masa corporal (IMC) &gt;30 kg/m² incrementa el riesgo y dificulta el control por mecanismos mecánicos y adipocinas proinflamatorias; también se han descrito asociaciones epidemiológicas con dietas bajas en antioxidantes (vitaminas A, C, D, selenio, magnesio, omega-3) y el uso de paracetamol en la infancia.</li>
      <li><b>Exposición laboral y contaminación:</b> Más de 300 agentes ocupacionales (como diisocianato de tolueno o harina de panadería) explican el 5–20% del asma en adultos; el humo de tabaco (sobre todo materno) y los óxidos de nitrógeno en interiores aumentan el riesgo.</li>
      <li><b>Asma intrínseca (no atópica):</b> Cerca del 10% de los casos; comienza en la edad adulta con pruebas cutáneas e inmunoglobulina E (IgE) sérica normales, pero tiende a ser más grave, asociarse a pólipos nasales y mostrar producción local de inmunoglobulina E (IgE) en la mucosa respiratoria (posiblemente por superantígenos estafilocócicos).</li>
    </ul>

    <h3>Elementos desencadenantes</h3>
    <p>Cuando estos estímulos provocan síntomas frecuentes, reflejan un control insuficiente de la enfermedad y la necesidad de ajustar el tratamiento preventivo:</p>
    <ul>
      <li><b>Infecciones virales:</b> Rinovirus, virus respiratorio sincitial (VRS) y coronavirus son los desencadenantes más frecuentes de exacerbaciones graves, facilitados por una menor producción epitelial de interferones tipo 1.</li>
      <li><b>Alérgenos inhalados:</b> Activan mastocitos sensibilizados con inmunoglobulina E (IgE), generando broncoconstricción inmediata (respuesta temprana) seguida de edema e infiltración de eosinófilos y neutrófilos (respuesta tardía); la ruptura de granos de polen durante tormentas puede desencadenar crisis severas ("asma de las tormentas").</li>
      <li><b>Ejercicio y factores físicos:</b> La hiperventilación deshidrata y eleva la osmolaridad de la mucosa, desgranulando mastocitos; el broncoespasmo suele aparecer o empeorar <b>al finalizar el ejercicio</b> (sobre todo en aire frío y seco) y remite en unos 30 minutos. La risa, los perfumes intensos y los cambios bruscos de clima actúan por mecanismos similares.</li>
      <li><b>Fármacos:</b> Los <b>bloqueadores beta (β)</b> (incluso selectivos o en colirios como timolol) están contraindicados por riesgo de broncoconstricción grave o mortal; el <b>ácido acetilsalicílico</b> y otros antiinflamatorios no esteroideos (AINEs) pueden precipitar crisis en individuos sensibles.</li>
      <li><b>Factores laborales, ambientales y otros:</b> Los síntomas ocupacionales empeoran en el lugar de trabajo y mejoran los fines de semana o vacaciones; ozono, dióxido de azufre y óxidos de nitrógeno irritan la vía aérea; el <b>estrés</b> activa reflejos broncoconstrictores colinérgicos; los cambios <b>hormonales</b> (caída premenstrual de progesterona o disfunción tiroidea) y los sulfitos alimentarios pueden agravar síntomas, mientras que el <b>reflujo gastroesofágico</b> es frecuente aunque rara vez dispara crisis directas.</li>
    </ul>

    <h2>Fisiopatología</h2>

    <h3>Patología y remodelación de las vías respiratorias</h3>
    <p>La mucosa de las vías respiratorias bajas presenta infiltración por eosinófilos y linfocitos T activados junto con activación de mastocitos mucosos, sin comprometer el parénquima pulmonar. La inflamación se asocia a <b>remodelación</b> estructural: engrosamiento de la membrana basal por depósito subepitelial de colágeno (tipos III y V mediado por factor de crecimiento transformante beta [TGF-β]), desprendimiento y friabilidad epitelial (con exposición de terminaciones nerviosas sensitivas), edema y vasodilatación/angiogénesis (mediada por factor de crecimiento del endotelio vascular [VEGF]), hipertrofia/hiperplasia del músculo liso bronquial (por factor de crecimiento derivado de plaquetas [PDGF] y endotelina-1), hiperplasia de células caliciformes y glándulas submucosas, e hipersecreción mucosa con tapones espesos (muy prominentes en el asma mortal). El inicio oportuno de corticosteroides inhalados (ICS) atenúa la inflamación y ayuda a prevenir la remodelación irreversible.</p>

    <h3>Inflamación, mediadores e hiperreactividad (AHR)</h3>
    <ul>
      <li><b>Células inflamatorias y estructurales:</b> Los <b>mastocitos</b> liberan histamina, prostaglandina D₂ y cisteinil-leucotrienos ante estímulos alérgicos (vía inmunoglobulina E [IgE]) u osmóticos/físicos; las <b>células dendríticas</b> captan alérgenos y, bajo influencia de la linfopoyetina estromal tímica (TSLP) epitelial, impulsan la diferenciación hacia linfocitos T cooperadores tipo 2 (T<sub>H</sub>2); los <b>linfocitos T<sub>H</sub>2</b> (interleucinas 4, 5 y 13 [IL-4, IL-5, IL-13]) y las <b>células linfoides innatas tipo 2 (ILC2)</b> (reguladas por interleucinas 25 y 33 [IL-25, IL-33]) sostienen la inflamación eosinofílica, mientras que los <b>neutrófilos</b> predominan en subtipos graves y exacerbaciones, y las <b>células epiteliales, fibroblastos y músculo liso</b> participan activamente en la liberación de mediadores.</li>
      <li><b>Mediadores y fisiología:</b> Histamina, prostaglandina D₂ y cisteinil-leucotrienos provocan broncoconstricción, extravasación microvascular y secreción mucosa, junto con citocinas (interleucinas 4, 5, 13, 1β [IL-4, IL-5, IL-13, IL-1β], factor de necrosis tumoral alfa [TNF-α], linfopoyetina estromal tímica [TSLP]), quimiocinas (eotaxina/CCL11, CCL17/TARC, CCL22/MDC), marcadores de estrés oxidativo (8-isoprostano, etano), óxido nítrico (NO) inducible epitelial y factores de transcripción (factor nuclear kappa B [NF-κB], proteína activadora-1 [AP-1], GATA-3).</li>
      <li><b>Hiperreactividad de las vías respiratorias (AHR) y gases sanguíneos:</b> La broncoconstricción, el edema, la hipersecreción y el cierre prematuro de vías periféricas reducen el volumen espiratorio forzado en el primer segundo (FEV₁), el cociente FEV₁/FVC y el flujo espiratorio máximo (PEF), produciendo hiperinsuflación y aumento del volumen residual. La desigualdad ventilación/perfusión (V̇/Q̇) genera hipoxemia con hipocapnia inicial por hiperventilación; una <b>presión parcial de dióxido de carbono en sangre arterial (PaCO₂) normal o elevada</b> durante una crisis traduce fatiga muscular e insuficiencia respiratoria inminente. La hiperreactividad (AHR) se evidencia ante estímulos directos (histamina, metacolina) o indirectos (ejercicio, aire frío, alérgenos).</li>
    </ul>

    <h2>Manifestaciones clínicas, diagnóstico y diagnóstico diferencial</h2>

    <h3>Síntomas y hallazgos clínicos</h3>
    <p>Se caracterizan por episodios variables en el tiempo e intensidad de <b>sibilancias, disnea, opresión torácica y tos</b>, a menudo de predominio nocturno o de madrugada, o desencadenados tras cesar el ejercicio, por aire frío, risa, irritantes o infecciones virales; puede presentarse como <b>asma tusígena</b> con tos seca predominante y estar precedida por pródromos (prurito submentoniano, molestias interescapulares o sensación de opresión/ansiedad). En las crisis se auscultan sibilancias espiratorias difusas, mientras que fuera de ellas la exploración suele ser normal. Según la Guía Global para el Asma (GINA) 2026, disminuyen la probabilidad de asma la tos productiva crónica aislada, la disnea con mareo o parestesias, el dolor torácico aislado, la disnea con estridor inspiratorio o las sibilancias unilocalizadas.</p>

    <h3>Confirmación diagnóstica (principio de GINA 2026: "evaluar antes de tratar")</h3>
    <p>Requiere <b>síntomas respiratorios variables característicos</b> más <b>evidencia objetiva de limitación variable del flujo aéreo espiratorio</b> (espirometría de elección o registro seriado de flujo espiratorio máximo [PEF], tomando el mejor de 3 intentos con el mismo dispositivo) mediante al menos uno de los siguientes criterios:</p>
    <ul>
      <li><b>Prueba broncodilatadora (BD) positiva</b> (10–15 min tras 200–400 μg de salbutamol, suspendiendo agonistas beta-2 de acción corta [SABA] ≥4 h y agonistas beta-2 de acción larga [LABA]/antagonistas muscarínicos de acción larga [LAMA] 24–48 h): incremento del volumen espiratorio forzado en el primer segundo (FEV₁) o capacidad vital forzada (FVC) <b>≥12% y ≥200 mL</b> en adultos (mayor certeza si ≥15% y ≥400 mL) o incremento del flujo espiratorio máximo (PEF) ≥20%; en niños (6–17 años), incremento del volumen espiratorio forzado en el primer segundo (FEV₁) ≥12% del predicho o del flujo espiratorio máximo (PEF) ≥15%.</li>
      <li><b>Variabilidad diurna del flujo espiratorio máximo (PEF)</b> (2 semanas, dos veces al día): amplitud media diaria <b>&gt;10% en adultos</b> o <b>&gt;13% en niños</b>.</li>
      <li><b>Respuesta a 4 semanas de corticosteroides inhalados (ICS)</b> (fuera de infección respiratoria): aumento del volumen espiratorio forzado en el primer segundo (FEV₁) ≥12% y ≥200 mL (o flujo espiratorio máximo [PEF] ≥20%) en adultos, o del volumen espiratorio forzado en el primer segundo (FEV₁) ≥12% del predicho (o flujo espiratorio máximo [PEF] ≥15%) en niños.</li>
      <li><b>Prueba de provocación bronquial positiva:</b> caída del volumen espiratorio forzado en el primer segundo (FEV₁) ≥20% con metacolina o histamina (PC₂₀), caída ≥15% con hiperventilación eucápnica, solución salina hipertónica o manitol, o caída &gt;10% y 200 mL tras ejercicio en adultos (&gt;12% del predicho o caída del flujo espiratorio máximo [PEF] &gt;15% en niños).</li>
      <li><b>Variabilidad entre consultas:</b> variación del volumen espiratorio forzado en el primer segundo (FEV₁) ≥12% y ≥200 mL en adultos (≥12% en niños) entre visitas.</li>
    </ul>

    <h3>Biomarcadores Tipo 2, estudios complementarios y diagnóstico diferencial</h3>
    <ul>
      <li><b>Biomarcadores Tipo 2 y pruebas complementarias:</b> La Guía Global para el Asma (GINA) 2026 incluye la <b>fracción espirada de óxido nítrico (FeNO)</b> (≥50 ppb en adultos/adolescentes o &gt;35 ppb en niños apoya inflamación Tipo 2, aunque valores bajos no descartan asma y varían con el ritmo circadiano y el uso de corticosteroides inhalados [ICS]) y el <b>recuento de eosinófilos en sangre</b>; las pruebas cutáneas (<i>prick test</i>) o inmunoglobulina E (IgE) específica identifican atopia, y la radiografía o tomografía computarizada (TC) de alta resolución de tórax se reservan para descartar diagnósticos alternativos o complicaciones. Si el paciente ya recibe corticosteroides inhalados (ICS) sin confirmación previa y el volumen espiratorio forzado en el primer segundo (FEV₁) es &gt;70%, se plantea reducir la dosis en 25–50% con plan escrito y reevaluar en 2–4 semanas; si el volumen espiratorio forzado en el primer segundo (FEV₁) es &lt;70%, se considera escalar 1–2 meses o derivar a especialista.</li>
      <li><b>Diagnóstico diferencial:</b> Obstrucción laríngea o de vía aérea superior (estridor inspiratorio, amputación de asas en curva flujo-volumen), obstrucción endobronquial localizada/cuerpo extraño (sibilancias focales o unilaterales), disfunción de cuerdas vocales / obstrucción laríngea inducible, insuficiencia ventricular izquierda ("asma cardíaca"), bronquitis eosinofílica no asmática, vasculitis/neumonías eosinofílicas (como granulomatosis eosinofílica con poliangeítis) y enfermedad pulmonar obstructiva crónica (EPOC) o solapamiento asma-EPOC (ACO).</li>
    </ul>

    <h2>Tratamiento del asma (GINA 2026)</h2>

    <h3>Manejo escalonado en adultos y adolescentes (≥12 años)</h3>
    <ul>
      <li><b>Vía 1 (preferida — terapia MART con ICS-formoterol):</b>
        <ul>
          <li><b>Escalones 1 y 2:</b> Dosis baja de combinación de corticosteroide inhalado y formoterol (ICS-formoterol) a demanda según necesidad.</li>
          <li><b>Escalón 3:</b> Dosis baja de ICS-formoterol de mantenimiento y rescate (MART).</li>
          <li><b>Escalón 4:</b> Dosis media de ICS-formoterol de mantenimiento y rescate (MART).</li>
          <li><b>Escalón 5:</b> Añadir antagonista muscarínico de acción larga (LAMA) (tiotropio, umeclidinio o glicopirronio), evaluar fenotipo Tipo 2 (eosinófilos, fracción espirada de óxido nítrico [FeNO], inmunoglobulina E [IgE]) y considerar <b>terapia biológica</b> (anti-IgE [omalizumab], anti-IL-5/5R [mepolizumab, reslizumab, benralizumab], anti-IL-4Rα [dupilumab] o anti-TSLP [tezepelumab]) o dosis altas de ICS-formoterol.</li>
        </ul>
      </li>
      <li><b>Vía 2 (alternativa cuando MART no es viable o el paciente está estable sin exacerbaciones):</b>
        <ul>
          <li><b>Escalón 1:</b> Dosis baja de corticosteroide inhalado (ICS) cada vez que se use un agonista beta-2 de acción corta (SABA) (en inhaladores combinados o separados; la Guía Global para el Asma [GINA] ya no recomienda monoterapia con SABA sin ICS ni LABA sin ICS).</li>
          <li><b>Escalón 2:</b> Dosis baja diaria de corticosteroide inhalado (ICS) de mantenimiento + SABA (o ICS-SABA) a demanda.</li>
          <li><b>Escalón 3:</b> Dosis baja de combinación de corticosteroide inhalado y agonista beta-2 de acción larga (ICS-LABA) de mantenimiento + SABA (o ICS-SABA) a demanda.</li>
          <li><b>Escalón 4:</b> Dosis media/alta de ICS-LABA de mantenimiento + SABA (o ICS-SABA) a demanda.</li>
          <li><b>Escalón 5:</b> Añadir LAMA, fenotipificar y añadir terapia biológica (o corticosteroide oral a dosis mínima como último recurso).</li>
        </ul>
      </li>
    </ul>
    <p>Como controladores complementarios o específicos según el caso se contemplan los antagonistas de receptores de leucotrienos (LTRA, como montelukast o zafirlukast, vigilando posibles efectos neuropsiquiátricos) y la inmunoterapia con alérgenos (subcutánea o sublingual [SLIT] en sensibilización a ácaros del polvo doméstico con rinitis alérgica y exacerbaciones pese a ICS con volumen espiratorio forzado en el primer segundo [FEV₁] &gt;70%), siempre verificando técnica inhalatoria, adherencia, comorbilidades y un plan de acción escrito.</p>

    <h3>Evaluación del control en las últimas 4 semanas</h3>
    <table>
      <thead>
        <tr>
          <th>Característica</th>
          <th>Bien controlada</th>
          <th>Parcialmente controlada</th>
          <th>No controlada</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Síntomas diurnos</b></td>
          <td>Ninguno (≤2/semana)</td>
          <td>&gt;2/semana</td>
          <td rowspan="5">3 o más características de asma parcialmente controlada</td>
        </tr>
        <tr>
          <td><b>Restricción de actividades</b></td>
          <td>Ninguna</td>
          <td>Cualquiera</td>
        </tr>
        <tr>
          <td><b>Síntomas nocturnos / despertar</b></td>
          <td>Ninguno</td>
          <td>Cualquiera</td>
        </tr>
        <tr>
          <td><b>Necesidad de rescate (SABA)</b></td>
          <td>Ninguna (≤2/semana)</td>
          <td>&gt;2/semana</td>
        </tr>
        <tr>
          <td><b>Función pulmonar (PEF o FEV₁)</b></td>
          <td>Normal</td>
          <td>&lt;80% del predicho o mejor valor personal</td>
        </tr>
      </tbody>
    </table>

    <h3>Crisis asmática / asma grave aguda</h3>
    <ul>
      <li><b>Oxigenoterapia y broncodilatadores:</b> Titular oxígeno para saturación arterial (SaO₂) de <b>93–95%</b> en adultos/adolescentes (94–98% en niños); administrar dosis repetidas de <b>agonista beta-2 de acción corta (SABA)</b> (salbutamol 4–10 inhalaciones con cámara espaciadora cada 20 min la primera hora o nebulizado) y añadir <b>bromuro de ipratropio</b> inhalado en crisis moderadas a graves.</li>
      <li><b>Corticosteroides sistémicos y magnesio:</b> Administrar corticosteroide sistémico en la primera hora (prednisona oral 40–50 mg o hidrocortisona/metilprednisolona intravenosa [IV] si hay intolerancia oral o gravedad extrema; ciclos de 5–7 días en adultos); en crisis graves (volumen espiratorio forzado en el primer segundo [FEV₁] &lt;25–30%) o sin respuesta inicial, considerar <b>sulfato de magnesio intravenoso (IV)</b> 2 g en infusión de 20 minutos.</li>
      <li><b>Precauciones y soporte avanzado:</b> Evitar aminofilina intravenosa (IV) de rutina, sedantes y antibióticos sin infección bacteriana demostrada; vigilar signos de alarma (incapacidad para hablar, agotamiento, cianosis, "tórax silente" o presión parcial de dióxido de carbono en sangre arterial [PaCO₂] normal/elevada) e iniciar ventilación mecánica invasiva si hay deterioro o insuficiencia respiratoria inminente.</li>
    </ul>
  `
},

  'mi-8': {
    title: 'DIABETES MELLITUS I Y II',
    html: `
          <h4 style="text-transform:uppercase; font-size:1.05rem; font-weight:700; margin:14px 0 3px 0; line-height:1.25;">QUE ES EL PÁNCREAS</h4>
          <p style="margin:0 0 12px 0;">Es un órgano accesorio del sistema digestivo, donde se comporta como una glándula exocrina que segrega enzimas que ayudan a la digestión. Por otro lado, el páncreas produce hormonas que regulan los niveles de insulina y glucagón, por lo que también es una glándula endocrina. Es un órgano retroperitoneal que consta de cinco partes y un sistema interno de conductos.</p>

          <h4 style="text-transform:uppercase; font-size:1.05rem; font-weight:700; margin:14px 0 3px 0; line-height:1.25;">PARTES DEL PÁNCREAS</h4>
          <p style="margin:0 0 12px 0;">Este órgano parenquimatoso se divide en cinco partes anatómicas principales: la cabeza, el proceso unciforme, el cuello, cuerpo y cola.</p>

          <h4 style="text-transform:uppercase; font-size:1.05rem; font-weight:700; margin:14px 0 3px 0; line-height:1.25;">FISIOLOGIA DEL PANCREAS</h4>
          <p style="margin:0 0 10px 0;"><strong>Exocrino:</strong> Las glándulas exocrinas sintetizan enzimas digestivas pancreáticas inactivas (zimógenos), los cuales se liberan en los sistemas glandular y de conductos pancreáticos. Al llegar al duodeno, los zimógenos son activados por enzimas proteolíticas, transformándose en peptidasas, amilasas, lipasas y nucleasas activas que cumplen el rol de seguir digiriendo los alimentos que ingresan al intestino delgado desde el estómago.</p>
          <p style="margin:0 0 10px 0;"><strong>Endocrino:</strong> El páncreas, además de poseer funciones digestivas, secreta dos hormonas, la insulina y el glucagón, que son esenciales para la regulación del metabolismo de la glucosa, los lípidos y las proteínas.</p>
          <p style="margin:0 0 8px 0;">El páncreas humano cuenta con 1 a 2 millones de islotes de Langerhans. los islotes se organizan en torno a pequeños capilares, hacia los que vierten sus hormonas, y contienen tres tipos fundamentales de células, alfa (α), beta (β) y delta (δ), que se diferencian entre sí por sus características morfológicas y de tinción.</p>
          <table border="1" cellpadding="6" cellspacing="0" style="width:100%; border-collapse:collapse; margin:0 0 10px 0;">
            <thead>
              <tr>
                <th>Tipo celular</th>
                <th>Proporción / Ubicación</th>
                <th>Secreción / Función</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Células β</strong></td>
                <td>Casi el 60% de las células de los islotes (sobre todo en el centro)</td>
                <td>Secretan insulina y amilina (hormona liberada en paralelo con la insulina, de función no bien conocida; inhibe la secreción de insulina)</td>
              </tr>
              <tr>
                <td><strong>Células α</strong></td>
                <td>Casi el 25% del total</td>
                <td>Secretan glucagón</td>
              </tr>
              <tr>
                <td><strong>Células δ</strong></td>
                <td>Cerca del 10%</td>
                <td>Secretan somatostatina (inhibe la secreción de insulina y glucagón)</td>
              </tr>
              <tr>
                <td><strong>Célula PP</strong></td>
                <td>Menor cantidad</td>
                <td>Produce una hormona de función incierta denominada polipéptido pancreático</td>
              </tr>
            </tbody>
          </table>
          <p style="margin:0 0 12px 0;">Las relaciones íntimas entre estos tipos celulares de los islotes de Langerhans facilitan la comunicación intercelular y el control directo de la secreción de algunas de las hormonas. Por ejemplo, la insulina inhibe la secreción de glucagón; la amilina inhibe la secreción de insulina y la somatostatina inhibe la secreción de insulina y glucagon.</p>

          <h4 style="text-transform:uppercase; font-size:1.05rem; font-weight:700; margin:14px 0 3px 0; line-height:1.25;">INSULINA</h4>
          <p style="margin:0 0 10px 0;">La insulina es una hormona esencial de naturaleza proteica, secretada por el páncreas endocrino, que actúa como el principal regulador del metabolismo energético del organismo. Su función primordial es la gestión de la abundancia de energía, promoviendo el almacenamiento de los nutrientes sobrantes y el crecimiento tisular.</p>
          <p style="margin:0 0 12px 0;">se compone de dos cadenas de aminoácidos, unidas entre sí por enlaces disulfuro. Cuando se separan las dos cadenas, desaparece la actividad funcional de la molécula de insulina.</p>

          <h4 style="text-transform:uppercase; font-size:1.05rem; font-weight:700; margin:14px 0 3px 0; line-height:1.25;">SÍNTESIS Y FISIOLOGÍA DE LA INSULINA</h4>
          <p style="margin:0 0 10px 0;">La insulina se sintetiza inicialmente como preproinsulina en los ribosomas del retículo endoplásmico, transformándose luego en proinsulina mediante el desdoblamiento de sus cadenas peptídicas. En el aparato de Golgi, la mayor parte se escinde en insulina (cadenas A y B unidas por puentes disulfuro) y péptido C, liberándose ambos en cantidades equimolares. Clínicamente, medir el péptido C permite evaluar la reserva pancreática real en pacientes que ya reciben insulina externa. Una vez en sangre, la insulina circula libre con una vida media de 6 minutos y es degradada principalmente por la insulinasa en el hígado y los riñones en un lapso de 10 a 15 minutos.</p>
          <p style="margin:0 0 10px 0;">La insulina actúa uniéndose a un receptor tetramérico con actividad tirosina cinasa, activando una cascada de señalización (IRS) que transloca transportadores de glucosa a la membrana en músculo y grasa. De forma inmediata aumenta la captación de potasio y aminoácidos, mientras que a largo plazo regula la transcripción de ADN para el almacenamiento energético.</p>
          <p style="margin:0 0 10px 0;">Su secreción en la célula beta inicia con la entrada de glucosa y su metabolismo a ATP, lo que cierra los canales de potasio y despolariza la membrana. Esto abre los canales de calcio, cuyo influjo provoca la exocitosis de las vesículas de insulina. El proceso es estimulado por hiperglucemia, aminoácidos e incretinas, e inhibido por el ayuno, somatostatina y actividad alfa-adrenérgica.</p>
          <p style="margin:0 0 10px 0;">Cuando la glucemia en ayunas es normal, de 80 a 90 mg/100 dl, el ritmo de secreción de insulina es mínimo, del orden de 25 ng/min/kg de peso corporal, con una actividad fisiológica muy discreta. Sin embargo, si la glucemia aumenta de forma repentina hasta dos o tres veces el valor normal y se mantiene así, la secreción de insulina experimentará un gran ascenso en dos etapas:</p>
          <p style="margin:0 0 10px 0;"><strong>1. Primera fase: Liberación inmediata (3 a 5 minutos)</strong><br>
          Al subir la glucemia, el páncreas libera rápidamente la insulina que ya tenía fabricada y almacenada en sus vesículas. Esta secreción alcanza un pico casi 10 veces mayor al normal, pero es breve; a los 5-10 minutos, los niveles descienden porque se agotan las reservas "listas para usar".</p>
          <p style="margin:0 0 12px 0;"><strong>2. Segunda fase: Secreción sostenida (15 minutos a 3 horas)</strong><br>
          Unos 15 minutos después, la secreción vuelve a subir y alcanza una meseta aún más alta que la inicial. Este aumento se mantiene por horas y se debe a dos factores: la liberación de insulina que estaba en reserva profunda y, lo más importante, la activación de los sistemas enzimáticos para sintetizar y liberar insulina nueva.</p>

          <h4 style="text-transform:uppercase; font-size:1.05rem; font-weight:700; margin:14px 0 3px 0; line-height:1.25;">QUE ES EL GLUCAGÓN Y SU FUNCIÓN</h4>
          <p style="margin:0 0 10px 0;">El glucagón es una hormona secretada por las células α de los islotes de Langerhans cuando disminuye la glucemia y cumple varias funciones diametralmente opuestas a las de la insulina. La más importante de ellas consiste en elevar la concentración sanguínea de glucosa, efecto contrario al de la insulina.</p>
          <p style="margin:0 0 10px 0;">Los principales efectos del glucagón sobre el metabolismo de la glucosa consisten en:<br>
          1) degradación del glucógeno hepático (glucogenólisis)<br>
          2) Aumento de la gluconeogenia hepática.<br>
          Estos dos efectos aumentan mucho la disponibilidad de glucosa hacia los demás órganos.</p>
          <p style="margin:0 0 12px 0;">El descenso de la glucemia desde un valor normal de ayuno de aproximadamente 90 mg/100 ml de sangre hasta cifras hipoglucémicas aumenta varias veces la concentración plasmática de glucagón. En cambio, el incremento de la glucemia hasta valores de hiperglucemia reduce el glucagón del plasma. Por consiguiente, durante la hipoglucemia se sintetizan grandes cantidades de glucagón; este incrementa a su vez la producción hepática de glucosa y actúa como factor corrector importante de la hipoglucemia.</p>

          <h4 style="text-transform:uppercase; font-size:1.05rem; font-weight:700; margin:14px 0 3px 0; line-height:1.25;">TRANSPORTADORES DE INSULINA</h4>
          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Familia GLUT (transporte pasivo)</h4>
          <p style="margin:0 0 6px 0;">Son transportadores de difusión facilitada que no consumen energía y mueven la glucosa a favor de un gradiente de concentración. Los más importantes clínicamente son:</p>
          <table border="1" cellpadding="6" cellspacing="0" style="width:100%; border-collapse:collapse; margin:0 0 10px 0;">
            <thead>
              <tr>
                <th>Transportador</th>
                <th>Localización</th>
                <th>Característica / Función</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>GLUT-1</strong></td>
                <td>Casi todos los tejidos, especialmente glóbulos rojos y barrera hematoencefálica</td>
                <td>Mantiene la entrada basal de glucosa al cerebro</td>
              </tr>
              <tr>
                <td><strong>GLUT-2</strong></td>
                <td>Hígado, células beta del páncreas y riñón</td>
                <td>Bidireccional (permite que el hígado suelte glucosa a la sangre) y de baja afinidad; solo se activa cuando hay mucha glucosa (sensor de glucosa)</td>
              </tr>
              <tr>
                <td><strong>GLUT-3</strong></td>
                <td>Principalmente en las neuronas</td>
                <td>Afinidad altísima, asegurando que el cerebro reciba glucosa incluso cuando los niveles en sangre son muy bajos</td>
              </tr>
              <tr>
                <td><strong>GLUT-4</strong></td>
                <td>Músculo esquelético y tejido adiposo</td>
                <td>El más importante. Único dependiente de insulina: al unirse la insulina a su receptor, viaja del interior de la célula a la membrana para dejar pasar la glucosa</td>
              </tr>
            </tbody>
          </table>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Familia SGLT (transporte activo)</h4>
          <p style="margin:0 0 6px 0;">Estos son cotransportadores de Sodio-Glucosa que usan energía (transporte activo secundario) para meter glucosa en contra de un gradiente.</p>
          <table border="1" cellpadding="6" cellspacing="0" style="width:100%; border-collapse:collapse; margin:0 0 12px 0;">
            <thead>
              <tr>
                <th>Transportador</th>
                <th>Localización</th>
                <th>Función</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>SGLT-1</strong></td>
                <td>Intestino delgado</td>
                <td>Responsable de absorber la glucosa de la comida que ingieres</td>
              </tr>
              <tr>
                <td><strong>SGLT-2</strong></td>
                <td>Túbulo contorneado proximal del riñón</td>
                <td>Se encarga de reabsorber el 90% de la glucosa que se filtra para que no se pierda por la orina</td>
              </tr>
            </tbody>
          </table>

          <h4 style="text-transform:uppercase; font-size:1.05rem; font-weight:700; margin:14px 0 3px 0; line-height:1.25;">DIABETES SEGÚN EL ADA 2026</h4>
          <p style="margin:0 0 12px 0;">La diabetes mellitus es un grupo de trastornos metabólicos del metabolismo de los carbohidratos en los que la glucosa se subutiliza como fuente de energía y se produce en exceso debido a una gluconeogénesis y glucogenólisis inadecuadas, lo que resulta en hiperglucemia.</p>

          <h4 style="text-transform:uppercase; font-size:1.05rem; font-weight:700; margin:14px 0 3px 0; line-height:1.25;">EPIDEMIOLOGÍA</h4>
          <p style="margin:0 0 10px 0;">La realidad epidemiológica de Venezuela en el contexto de la ADA 2026 y los reportes de la región SACA muestra un panorama complejo donde el trastorno metabólico se ha visto agravado por factores socioeconómicos únicos. Según los datos integrados de la Federación Internacional de Diabetes y estudios locales como el EVESV (Estudio de Vida Saludable en Venezuela), la prevalencia de diabetes en adultos se sitúa aproximadamente en un 12.3%, lo que coloca al país por encima del promedio regional de SACA. Esta cifra representa a más de 2.5 millones de personas conviviendo con la enfermedad.</p>
          <p style="margin:0 0 10px 0;">La mortalidad asociada a la diabetes en el país ha mostrado una tendencia ascendente, consolidándose como una de las primeras cinco causas de muerte diagnosticada. Esto se debe principalmente a las complicaciones cardiovasculares y renales que surgen por la falta de continuidad en el tratamiento farmacológico, especialmente con las nuevas terapias que la ADA prioriza para la protección de órganos. Además, la incidencia de diabetes tipo 2 en menores de 30 años ha crecido de forma alarmante en la última década, reflejando un cambio drástico en el perfil epidemiológico nacional que antes se centraba en adultos mayores.</p>
          <p style="margin:0 0 12px 0;">Finalmente, el componente de la diabetes no diagnosticada en Venezuela alcanza niveles preocupantes, estimándose que cerca de un 40% de los afectados desconocen su condición hasta que presentan una complicación aguda como el pie diabético o una crisis hiperglucémica.</p>

          <h4 style="text-transform:uppercase; font-size:1.05rem; font-weight:700; margin:14px 0 3px 0; line-height:1.25;">CLASIFICACIÓN DE LA DIABETES MELLITUS SEGÚN ADA 2026</h4>
          <ul style="margin:0 0 12px 0;">
            <li>
              <h4 style="font-size:1.05rem; font-weight:700; margin:4px 0 2px 0; line-height:1.25;">Diabetes Tipo 1</h4>
              <p style="margin:0 0 8px 0;">Se caracteriza por la destrucción autoinmune de las células beta del páncreas, lo que conduce a una deficiencia absoluta de insulina. Generalmente ocurre en niños y adultos jóvenes, aunque puede aparecer a cualquier edad. Estos pacientes dependen de la administración externa de insulina de por vida para sobrevivir y evitar la cetoacidosis.</p>
            </li>
            <li>
              <h4 style="font-size:1.05rem; font-weight:700; margin:4px 0 2px 0; line-height:1.25;">Diabetes Tipo 2</h4>
              <p style="margin:0 0 8px 0;">Es la forma más común y representa la gran mayoría de los casos a nivel mundial. Se debe a una pérdida progresiva de la secreción adecuada de insulina de las células beta, que ocurre frecuentemente en el contexto de una resistencia a la insulina en los tejidos periféricos (músculo, hígado y grasa). Está fuertemente asociada con la obesidad, el sedentarismo y factores genéticos.</p>
            </li>
            <li>
              <h4 style="font-size:1.05rem; font-weight:700; margin:4px 0 2px 0; line-height:1.25;">Tipos específicos de diabetes por otras causas</h4>
              <p style="margin:0 0 4px 0;">Esta es una categoría amplia que incluye casos menos comunes pero muy específicos:</p>
              <ul style="margin:0 0 8px 0;">
                <li>Síndromes de diabetes monogénica: Como la diabetes neonatal o la diabetes de tipo MODY (Maturity-Onset Diabetes of the Young), que son causadas por mutaciones en un solo gen.
                  <ul>
                    <li><strong>MODY 1:</strong> Gen afectado HNF4A (Factor Nuclear del Hepatocito 4-Alfa).</li>
                    <li><strong>MODY 2:</strong> Gen afectado GCK (Glucocinasa).</li>
                    <li><strong>MODY 3:</strong> Gen afectado: HNF1A (Factor Nuclear del Hepatocito 1-Alfa).</li>
                  </ul>
                </li>
                <li>Enfermedades del páncreas exocrino: Por ejemplo, la fibrosis quística, la pancreatitis crónica o la extirpación quirúrgica del páncreas.</li>
                <li>Diabetes inducida por fármacos o químicos: Especialmente por el uso de glucocorticoides (esteroides), tratamientos para el VIH/SIDA o después de un trasplante de órganos.</li>
                <li>Endocrinopatías: Exceso de hormonas que se oponen a la insulina, como en el síndrome de Cushing o la acromegalia.</li>
              </ul>
            </li>
            <li>
              <h4 style="font-size:1.05rem; font-weight:700; margin:4px 0 2px 0; line-height:1.25;">Diabetes Mellitus Gestacional (DMG)</h4>
              <p style="margin:0 0 8px 0;">Es aquella que se diagnostica por primera vez durante el segundo o tercer trimestre del embarazo, siempre que no sea una diabetes claramente preexistente (tipo 1 o tipo 2 previa). Se debe a que las hormonas de la placenta bloquean la acción de la insulina, creando una resistencia que el páncreas de la madre no logra compensar. Generalmente desaparece tras el parto, pero aumenta el riesgo de desarrollar tipo 2 en el futuro.</p>
            </li>
            <li>
              <h4 style="font-size:1.05rem; font-weight:700; margin:4px 0 2px 0; line-height:1.25;">Diabetes tipo 5</h4>
              <p style="margin:0;">La Diabetes Tipo 5, reconocida formalmente por la FID en 2025,antes conocida como diabetes mellitus relacionada con la malnutrición (DMRM), reclasifica la antigua diabetes relacionada con la malnutrición como una entidad autónoma vinculada a la desnutrición crónica y disparidades socioeconómicas.</p>
            </li>
          </ul>

          <h4 style="text-transform:uppercase; font-size:1.05rem; font-weight:700; margin:14px 0 3px 0; line-height:1.25;">PATOGENIA Y FISIOPATOLOGÍA</h4>
          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Diabetes Mellitus Tipo 1</h4>
          <p style="margin:0 0 10px 0;">La DM tipo 1 es una destrucción autoinmune selectiva de las células beta mediada por linfocitos T citotóxicos y citocinas (TNF-alpha, IL-1), que deja intactas a las células alfa y delta. El proceso suele iniciarse por un disparador ambiental en individuos genéticamente predispuestos, provocando una insulitis (infiltración linfocitaria) que conduce a la atrofia celular. Los síntomas clínicos aparecen solo cuando se ha destruido entre el 70% y 80% de la masa celular.</p>
          <p style="margin:0 0 10px 0;">El diagnóstico y la predicción de riesgo dependen de la detección de autoanticuerpos específicos: Anti-Insulina, Anti-GAD, Anti-IA2 y Anti-ZnT8. Es crucial notar que estos anticuerpos no causan el daño, sino que sirven como marcadores de las proteínas atacadas. Existe además una variante idiopática (común en ascendencia africana o asiática) con deficiencia de insulina y tendencia a la cetosis, pero sin marcadores inmunitarios detectables.</p>
          <p style="margin:0 0 10px 0;">Los estándares 2026 priorizan evitar la glucotoxicidad desde el inicio para preservar la función residual. Mantener niveles mínimos de Péptido C se asocia directamente con un menor riesgo de complicaciones vasculares e hipoglucemias graves, protegiendo el pequeño porcentaje de células que sobreviven al ataque inicial.</p>
          <p style="margin:0 0 12px 0;"><strong>Variantes genéticas predisponentes:</strong> HLA-DR3 / HLA-DQ2, HLA-DR4 / HLA-DQ8, INS, PTPN22, CTLA-4, IL2RA</p>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Diabetes Mellitus tipo 2</h4>
          <p style="margin:0 0 10px 0;">Se asocia a obesidad (85%). La resistencia a la insulina y su secreción anormal son los pilares del desarrollo de la DM tipo 2, donde generalmente la resistencia precede a los defectos de secreción. La enfermedad se manifiesta sólo cuando la producción de insulina es insuficiente para compensar dicha resistencia. Este proceso es impulsado fundamentalmente por factores ambientales modificables, como el sedentarismo y el consumo crónico de dietas hipercalóricas, que actúan sobre la susceptibilidad genética para inducir el fallo metabólico. De acuerdo con los Estándares de la ADA 2026, la DM2 se define como una pérdida progresiva de la secreción de insulina de las células beta en un contexto de resistencia. Existen variaciones étnicas notables, donde los latinoamericanos presentan mayor resistencia insulínica, mientras que las poblaciones de Asia desarrollan la enfermedad a edades tempranas y con menor IMC debido a una disfunción predominante de las células beta. En las fases iniciales, la tolerancia a la glucosa es normal gracias a una hiperinsulinemia compensatoria; sin embargo, al agotarse la capacidad de los islotes, aparece la intolerancia a la glucosa posprandial y, finalmente, la diabetes manifiesta con hiperglucemia en ayunas.</p>
          <p style="margin:0 0 10px 0;">La incapacidad de la insulina para ejercer su acción biológica desencadena una cascada de alteraciones interdependientes en los órganos clave del metabolismo energético.</p>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Anomalías metabólicas</h4>
          <p style="margin:0 0 10px 0;"><strong>Resistencia a la Insulina e Inflamación:</strong> El defecto principal ocurre a nivel post-receptor en el músculo esquelético, agravado por la acumulación de lípidos y estrés oxidativo mitocondrial. La obesidad visceral dispara un estado de inflamación crónica de bajo grado al elevar ácidos grasos libres (FFA) y citoquinas proinflamatorias (TNF-alfa, IL-6), mientras reduce la adiponectina. Este ambiente hostil daña tanto el endotelio vascular como las células beta, estableciendo a la DM2 como una patología cardiovascular desde su origen.</p>
          <p style="margin:0 0 10px 0;"><strong>Disfunción de la Célula beta y Defecto de Incretinas:</strong> La secreción de insulina declina progresivamente tras una compensación inicial fallida, perdiéndose primero la fase rápida de secreción. La masa celular beta se reduce hasta un 50% debido a la glucotoxicidad, lipotoxicidad y depósitos de amiloide. A esto se suma el defecto de las incretinas, donde la acción disminuida de GLP-1 y GIP impide la secreción adecuada de insulina y la supresión del glucagón posprandial.</p>
          <p style="margin:0 0 12px 0;"><strong>Implicación Hepática, Lipídica y Renal:</strong> La resistencia hepática impide suprimir la gluconeogénesis, elevando la glucemia en ayunas y favoreciendo la esteatosis y la dislipidemia aterogénica (aumenta VLDL, disminuye HDL). Fundamentalmente, la ADA 2026 destaca la disfunción renal por SGLT2, donde el riñón reabsorbe patológicamente la glucosa en lugar de excretarla, perpetuando la hiperglucemia. Este eje renal y el de las incretinas son hoy los objetivos prioritarios para la protección orgánica global.</p>

          <h4 style="text-transform:uppercase; font-size:1.05rem; font-weight:700; margin:14px 0 3px 0; line-height:1.25;">MANIFESTACIONES CLÍNICAS</h4>
          <p style="margin:0 0 10px 0;">La Diabetes Mellitus es una entidad predominantemente asintomática, cuyo diagnóstico en el 50% de los casos constituye un hallazgo incidental en analíticas de rutina. El cuadro clínico no es intrínseco a la patología, sino que representa la manifestación de un estado de hiperglucemia crítica; por ello, la ausencia de síntomas no excluye el daño orgánico progresivo ni la necesidad de tamizaje en poblaciones con IMC &gt; 25 o edad &gt; 35 años.</p>
          <p style="margin:0 0 10px 0;">Fisiopatológicamente, los síntomas del síndrome cardinal dependen del umbral renal de glucosa (aprox. 180 mg/dL). Al superar esta cifra, la glucosuria induce una diuresis osmótica responsable de la poliuria y polidipsia secundaria. Asimismo, el déficit de acción insulínica genera un balance energético negativo que deriva en polifagia y pérdida ponderal por catabolismo de depósitos lipídicos y proteicos.</p>
          <p style="margin:0 0 12px 0;">Clínicamente, el espectro se divide en tres categorías: la presentación metabólica, caracterizada por la presencia de “las 4 P” y astenia, que en casos de insulinopenia severa progresa a crisis hiperglucémicas (cetoacidosis o estado hiperosmolar); la presentación no metabólica, donde la sospecha diagnóstica surge por infecciones recurrentes (balanitis, vulvovaginitis), nicturia o alteraciones en la cicatrización; y la presentación asintomática, que es la forma más común de detección en la práctica clínica actual.</p>

          <h4 style="text-transform:uppercase; font-size:1.05rem; font-weight:700; margin:14px 0 3px 0; line-height:1.25;">ESTADIFICACIÓN DE LA DIABETES MELLITUS TIPO 1 SEGÚN ADA 2026</h4>
          <table border="1" cellpadding="6" cellspacing="0" style="width:100%; border-collapse:collapse; margin:0 0 12px 0;">
            <thead>
              <tr>
                <th>Estadio</th>
                <th>Características</th>
                <th>Criterios diagnósticos / Definición</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Estadio 1</strong></td>
                <td>Autoinmunidad de los islotes. Normoglucemia. Presintomático.</td>
                <td>Múltiples autoanticuerpos de los islotes. A1C normal. Sin IGT o IFG.</td>
              </tr>
              <tr>
                <td><strong>Estadio 2</strong></td>
                <td>Autoinmunidad de los islotes (generalmente múltiples). Disglucemia. Presintomático.</td>
                <td>
                  Disglucemia definida por:<br>
                  &bull; <strong>IFG:</strong> FPG 100–125 mg/dL (5,6–6,9 mmol/L) o<br>
                  &bull; <strong>IGT:</strong> PG a las 2 h 140–199 mg/dL (7,8–11,0 mmol/L) o<br>
                  &bull; <strong>A1C:</strong> 5,7–6,4% (39–47 mmol/mol) o aumento ≥10% en la A1C.
                </td>
              </tr>
              <tr>
                <td><strong>Estadio 3</strong></td>
                <td>Autoinmunidad de los islotes, Hiperglucemia manifiesta, Sintomático</td>
                <td>Los anticuerpos pueden desaparecer, Diabetes según criterios estándar.</td>
              </tr>
            </tbody>
          </table>

          <h4 style="text-transform:uppercase; font-size:1.05rem; font-weight:700; margin:14px 0 3px 0; line-height:1.25;">PREDIABETES</h4>
          <p style="margin:0 0 12px 0;">Prediabetes es el término utilizado para identificar niveles de glucosa o HbA1c que no cumplen los criterios para la diabetes, pero que se encuentran en un rango intermedio entre la normoglucemia y la diabetes. Las personas con prediabetes se definen por la presencia de glucemia basal alterada (GBA) y/o intolerancia a la glucosa (ITG) y/o HbA1c de 5,7–6,4% (39–47 mmol/mol). La prediabetes es un factor de riesgo significativo para la progresión a diabetes, así como para enfermedades cardiovasculares y otros resultados cardiometabólicos. La prediabetes se asocia con obesidad (especialmente obesidad abdominal o visceral), dislipidemia con triglicéridos altos y/o colesterol HDL bajo, e hipertensión.</p>

          <h4 style="text-transform:uppercase; font-size:1.05rem; font-weight:700; margin:14px 0 3px 0; line-height:1.25;">DIAGNÓSTICO GENERAL DE LA DIABETES MELLITUS SEGÚN EL ADA 2026</h4>
          <p style="margin:0 0 6px 0;">La diabetes se puede diagnosticar en función de los criterios de HbA1c o de glucosa plasmática. Los criterios de glucosa plasmática incluyen la glucosa plasmática en ayunas (GPA), la glucosa plasmática a las 2 horas (GP2h) durante una prueba de tolerancia oral a la glucosa (PTOG) de 75 g, o la glucosa aleatoria acompañada de síntomas clásicos de hiperglucemia (p. ej., poliuria, polidipsia y pérdida de peso inexplicable) o crisis hiperglucémicas (es decir, cetoacidosis diabética [CAD] y/o estado hiperosmolar hiperglucémico [EHH]).</p>
          <table border="1" cellpadding="6" cellspacing="0" style="width:100%; border-collapse:collapse; margin:0 0 10px 0;">
            <tbody>
              <tr>
                <td><strong>HbA1c ≥6,5 %</strong> (≥48 mmol/mol). La prueba debe realizarse en un laboratorio utilizando un método certificado por NGSP y estandarizado según el ensayo DCCT.</td>
              </tr>
              <tr>
                <td><strong>Glucemia en ayunas ≥126 mg/dL (≥7,0 mmol/L)</strong>. El ayuno se define como la ausencia de ingesta calórica durante al menos 8 horas.</td>
              </tr>
              <tr>
                <td><strong>Glucemia a las 2 horas ≥200 mg/dL (≥11,1 mmol/L)</strong> durante la OGTT. La prueba debe realizarse según lo descrito por la OMS, utilizando una carga de glucosa que contenga el equivalente a 75 g de glucosa anhidra disuelta en agua.</td>
              </tr>
              <tr>
                <td>En una persona con síntomas clásicos de hiperglucemia o crisis hiperglucémica, se considera <strong>glucemia plasmática aleatoria ≥200 mg/dL (≥11,1 mmol/L).</strong> Se considera aleatoria a cualquier momento del día, independientemente del tiempo transcurrido desde la última comida.</td>
              </tr>
            </tbody>
          </table>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">HbA1c</h4>
          <p style="margin:0 0 6px 0;">La prueba de A1c mide tu nivel de glucosa (azúcar) en sangre promedio durante los últimos dos o tres meses. Las ventajas de recibir un diagnóstico de esta manera es que no tienes que ayunar ni beber nada. La diabetes se diagnostica con una A1c mayor o igual al 6,5 %.</p>
          <table border="1" cellpadding="6" cellspacing="0" style="width:100%; border-collapse:collapse; margin:0 0 10px 0;">
            <thead>
              <tr><th>Result</th><th>A1C</th></tr>
            </thead>
            <tbody>
              <tr><td>Normal</td><td>menos de 5.7%</td></tr>
              <tr><td>Prediabetes</td><td>5.7% a 6.4%</td></tr>
              <tr><td>Diabetes</td><td>6.5% o más</td></tr>
            </tbody>
          </table>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Glucosa plasmática en ayunas (FPG)</h4>
          <p style="margin:0 0 6px 0;">Esta prueba mide tus niveles de glucosa (azúcar) en sangre en ayunas. En ayunas significa no comer ni beber nada (excepto agua) durante al menos 8 horas antes de la prueba. Esta prueba generalmente se realiza a primera hora de la mañana, antes del desayuno.</p>
          <p style="margin:0 0 6px 0;">La diabetes se diagnostica cuando el nivel de glucosa (azúcar) en sangre en ayunas es superior o igual a 126 mg/dl.</p>
          <table border="1" cellpadding="6" cellspacing="0" style="width:100%; border-collapse:collapse; margin:0 0 10px 0;">
            <thead>
              <tr><th>Resultado</th><th>Glucosa plasmática en ayunas (FPG)</th></tr>
            </thead>
            <tbody>
              <tr><td>Normal</td><td>menor que 100 mg/dL</td></tr>
              <tr><td>Prediabetes</td><td>100 mg/dL a 125 mg/dL</td></tr>
              <tr><td>Diabetes</td><td>126 mg/dL o más</td></tr>
            </tbody>
          </table>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Prueba de tolerancia oral a la glucosa (OGTT, por sus siglas en inglés)</h4>
          <p style="margin:0 0 6px 0;">La prueba de tolerancia oral a la glucosa (OGTT, por sus siglas en inglés) es una prueba de dos horas que analiza tus niveles de glucosa (azúcar) en sangre antes y dos horas después de tomar una bebida dulce especial. Esta prueba le indica al médico la manera en que tu cuerpo procesa el azúcar.</p>
          <p style="margin:0 0 6px 0;">La diabetes se diagnostica cuando el nivel de glucosa (azúcar) en sangre es superior o igual a 200 mg/dl a las 2 horas.</p>
          <table border="1" cellpadding="6" cellspacing="0" style="width:100%; border-collapse:collapse; margin:0 0 10px 0;">
            <thead>
              <tr><th>Resultado</th><th>Prueba de tolerancia oral a la glucosa (OGTT)</th></tr>
            </thead>
            <tbody>
              <tr><td>Normal</td><td>menor que 140 mg/dL</td></tr>
              <tr><td>Prediabetes</td><td>140 mg/dL a 199 mg/dL</td></tr>
              <tr><td>Diabetes</td><td>200 mg/dL o más</td></tr>
            </tbody>
          </table>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Prueba aleatoria (también llamada casual) de glucosa plasmática</h4>
          <p style="margin:0 0 12px 0;">Esta prueba es un análisis de sangre que se hace en cualquier momento del día en que tengas síntomas graves de diabetes. La diabetes se diagnostica cuando el nivel de glucosa (azúcar) en sangre es superior o igual a 200 mg/dl.</p>

          <h4 style="text-transform:uppercase; font-size:1.05rem; font-weight:700; margin:14px 0 3px 0; line-height:1.25;">DIAGNÓSTICO DE LA DIABETES MELLITUS TIPO 1</h4>
          <p style="margin:0 0 10px 0;">El cribado de Diabetes Tipo 1 presintomática se fundamenta en la detección de autoanticuerpos contra la insulina (IAA), la descarboxilasa del ácido glutámico (GADA), el antígeno de los islotes 2 (IA-2A) o el transportador de zinc 8 (ZnT8A). Según la ADA 2026, esta intervención debe ofrecerse de forma prioritaria a individuos con antecedentes familiares de primer grado de DM1 o riesgo genético documentado. La identificación de estos marcadores permite la clasificación en Estadio 1 (normoglucemia) o Estadio 2 (disglucemia) o para las fases críticas.</p>
          <p style="margin:0 0 10px 0;"><strong>Niños &lt; 3 años:</strong> Pruebas cada 6 meses durante 3 años, luego anualmente por 3 años más. hasta el 50% de los niños que dan positivo para un solo anticuerpo pueden volver a ser negativos en el seguimiento. Cualquier primer resultado positivo se confirma con una segunda prueba en un plazo de 3 meses antes de dar un diagnóstico de riesgo definitivo.</p>
          <p style="margin:0 0 10px 0;"><strong>Niños y adolescentes (3-18 años):</strong> Pruebas anuales. Se puede considerar suspender tras 3 años si no hay progresión.</p>
          <p style="margin:0 0 10px 0;"><strong>Adultos:</strong> Cada 3 años, o anual si hay factores adicionales (otra enfermedad autoinmune o familiar de primer grado).</p>
          <p style="margin:0 0 10px 0;">Los pacientes con múltiples autoanticuerpos confirmados que aún no presentan hiperglucemia diagnóstica poseen un riesgo elevado de progresión y deben ser remitidos a centros especializados para estadificación metabólica y posible inclusión en ensayos de prevención.</p>
          <p style="margin:0 0 12px 0;">La presencia de un único autoanticuerpo IA-2A se considera un factor de riesgo independiente y agresivo, exigiendo un monitoreo equivalente al de los pacientes con positividad múltiple. Para otros casos de autoanticuerpo único, se indica el seguimiento serológico cada 6 meses a 3 años para vigilar la persistencia o la seroconversión a positividad múltiple. Finalmente, en adultos con fenotipos atípicos (pérdida de peso involuntaria, cetoacidosis o requerimiento temprano de insulina), se recomiendan pruebas estandarizadas de autoanticuerpos para diferenciar la DM1 o Diabetes Autoinmune Latente del Adulto de la diabetes tipo 2.</p>

          <h4 style="text-transform:uppercase; font-size:1.05rem; font-weight:700; margin:14px 0 3px 0; line-height:1.25;">DIAGNÓSTICO DE LA DIABETES MELLITUS TIPO 2</h4>
          <p style="margin:0 0 6px 0;">En adultos asintomáticos se debe realizar una evaluación del riesgo de prediabetes y diabetes tipo 2 mediante la valoración de los factores de riesgo o el uso de una calculadora de riesgo validada. Se debe considerar la realización de pruebas de prediabetes o diabetes tipo 2 en personas asintomáticas en adultos de cualquier edad con sobrepeso u obesidad que presenten uno o más factores de riesgo.</p>
          <table border="1" cellpadding="6" cellspacing="0" style="width:100%; border-collapse:collapse; margin:0 0 10px 0;">
            <thead>
              <tr><th>Criterios para la detección de diabetes o prediabetes en adultos asintomáticos</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <ul>
                    <li>Familiar de primer grado con diabetes</li>
                    <li>Raza, etnia y ascendencia de alto riesgo (por ejemplo, afroamericano, latino, nativo americano, asiático-americano)</li>
                    <li>Antecedentes de enfermedad cardiovascular</li>
                    <li>Hipertensión (≥130/80 mmHg o en tratamiento para la hipertensión)</li>
                    <li>Nivel de colesterol HDL &lt;35 mg/dL (&lt;0,9 mmol/L) y/o nivel de triglicéridos &gt;250 mg/dL (&gt;2,8 mmol/L)</li>
                    <li>Personas con síndrome de ovario poliquístico</li>
                    <li>inactividad física</li>
                    <li>Otras afecciones clínicas asociadas con la resistencia a la insulina (por ejemplo, obesidad severa, acantosis nigricans, enfermedad hepática esteatósica asociada con disfunción metabólica)</li>
                  </ul>
                </td>
              </tr>
              <tr><td>2. Las personas con prediabetes (A1C ≥5,7% [≥39 mmol/mol], IGT o IFG) deben someterse a pruebas anualmente.</td></tr>
              <tr><td>3. Las personas diagnosticadas con diabetes gestacional deben someterse a pruebas al menos cada 1 a 3 años.</td></tr>
              <tr><td>4. Para todas las demás personas, las pruebas deben comenzar a los 35 años.</td></tr>
              <tr><td>5. Si los resultados son normales, las pruebas deben repetirse a intervalos mínimos de 3 años, considerando la posibilidad de realizar pruebas con mayor frecuencia según los resultados iniciales y el nivel de riesgo.</td></tr>
            </tbody>
          </table>

          <p style="margin:0 0 6px 0;">Se debe considerar la detección precoz de prediabetes o diabetes tipo 2 basada en el riesgo después del inicio de la pubertad o después de los 10 años de edad, lo que ocurra primero, en niños y adolescentes con sobrepeso (IMC ≥ percentil 85) u obesidad (IMC ≥ percentil 95) y que presenten uno o más factores de riesgo de diabetes.</p>
          <table border="1" cellpadding="6" cellspacing="0" style="width:100%; border-collapse:collapse; margin:0 0 10px 0;">
            <thead>
              <tr><th>Detección precoz de diabetes tipo 2 o prediabetes en niños y adolescentes asintomáticos en un entorno clínico, basada en el riesgo.</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <ul>
                    <li>Antecedentes maternos de diabetes o diabetes gestacional durante la gestación del niño</li>
                    <li>Antecedentes familiares de diabetes tipo 2 en un familiar de primer o segundo grado</li>
                    <li>Raza, etnia y ascendencia de alto riesgo</li>
                    <li>Signos de resistencia a la insulina o afecciones asociadas con la resistencia a la insulina (acantosis nigricans, hipertensión, dislipidemia, síndrome de ovario poliquístico, peso al nacer grande o pequeño para la edad gestacional)</li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>

          <p style="margin:0 0 10px 0;">En personas a las que se les prescriben Estatinas, diuréticos tiazídicos, antipsicóticos de segunda generación e inhibidores de la proteasa (VIH), realizar una prueba de detección de prediabetes y diabetes al inicio del estudio y repetirla entre 12 y 16 semanas después del inicio del tratamiento o antes, si está clínicamente indicado, y anualmente a partir de entonces.</p>
          <p style="margin:0 0 10px 0;">Las personas con VIH deben someterse a pruebas de detección de diabetes y prediabetes mediante una prueba de glucemia en ayunas antes de iniciar la terapia antirretroviral, al cambiar de terapia antirretroviral y entre 3 y 6 meses después de iniciar o cambiar la terapia antirretroviral. Si los resultados de la prueba inicial son normales, se debe controlar la glucemia en ayunas anualmente.</p>
          <p style="margin:0 0 4px 0;">Aunque no se ha validado prospectivamente, el enfoque AABBCC es una herramienta útil para ayudar a distinguir la diabetes tipo 1 de la tipo 2:</p>
          <ul style="margin:0 0 12px 0;">
            <li><strong>A</strong>ge (Edad) (por ejemplo, para personas &lt;35 años, considerar diabetes tipo 1);</li>
            <li><strong>A</strong>utoimmunity (autoinmunidad) (por ejemplo, antecedentes personales o familiares de enfermedad autoinmune o síndromes autoinmunes poliglandulares);</li>
            <li><strong>B</strong>ody habitus (Constitución corporal) (por ejemplo, IMC &lt;25 kg/m2 ) ;</li>
            <li><strong>B</strong>ackground (Antecedentes) (por ejemplo, antecedentes familiares de diabetes tipo 1);</li>
            <li><strong>C</strong>ontrol (el término preferido es “objetivo”, es decir, la incapacidad de alcanzar los objetivos glucémicos con terapias no insulínicas);</li>
            <li><strong>C</strong>omorbilidades (por ejemplo, el tratamiento con inhibidores de puntos de control inmunitarios para el cáncer puede causar diabetes autoinmune aguda)</li>
          </ul>

          <h4 style="text-transform:uppercase; font-size:1.05rem; font-weight:700; margin:14px 0 3px 0; line-height:1.25;">MANEJO TERAPÉUTICO SEGÚN EL ADA 2026</h4>
          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">DM Tipo 1</h4>
          <p style="margin:0 0 10px 0;">el tratamiento esencial para la diabetes tipo 1 es el reemplazo insulínico intensivo, ya que la ausencia de función de las células beta obliga a imitar mecánicamente al páncreas para prevenir complicaciones fatales como la cetoacidosis diabética y el catabolismo tisular. La evidencia acumulada desde estudios históricos como el DCCT demuestra que mantener una hemoglobina glicosilada cercana al 7% mediante múltiples inyecciones diarias o bombas de infusión reduce a la mitad las complicaciones microvasculares a largo plazo, aunque esto conlleva un riesgo intrínseco más alto de hipoglucemia que debe ser gestionado con precisión. En la actualidad, los estándares de la ADA 2026 priorizan el uso de análogos de insulina sobre las insulinas humanas tradicionales (NPH y Regular) debido a que los análogos ofrecen perfiles de acción más planos y predecibles, lo que minimiza los episodios de glucosa baja y el aumento de peso no deseado.</p>
          <p style="margin:0 0 10px 0;">Para el cálculo de la dosis, se establece un rango inicial típico de 0.4 a 0.5 unidades por kilogramo de peso al día en adultos estables, donde aproximadamente el 50% se destina a la insulina basal y el resto se distribuye en bolos prandiales para cubrir las comidas. Es fundamental que el paciente reciba educación continua para ajustar estas dosis no solo según los carbohidratos, sino también considerando la ingesta de grasas, proteínas, la actividad física prevista y el manejo de días de enfermedad. Además, la tecnología se ha convertido en el estándar de atención, recomendando la monitorización continua de glucosa (MCG) y, preferiblemente, los sistemas de administración automatizada de insulina (AID), los cuales integran sensores y algoritmos para ajustar la infusión en tiempo real, mejorando significativamente el tiempo en rango y la calidad de vida del individuo.</p>
          <p style="margin:0 0 10px 0;">Finalmente, el plan de manejo no es estático, sino que debe ser reevaluado por el equipo médico cada 3 a 6 meses para ajustar las dosis según el costo, la complejidad y las necesidades cambiantes del paciente, como la pubertad o el embarazo. Aunque las innovaciones como la insulina inhalada o las formulaciones de acción ultrarrápida ofrecen mayor flexibilidad posprandial, el principio rector sigue siendo la personalización del tratamiento para alcanzar las metas glucémicas minimizando el riesgo de hipoglucemia clínicamente relevante.</p>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Primera opción de tratamiento</h4>
          <p style="margin:0 0 10px 0;"><strong>Análogos de Acción Prolongada (Basales):</strong> Se utilizan para cubrir las necesidades metabólicas de 24 horas. Los más comunes son Glargina (Lantus, Toujeo), Detemir (Levemir) y Degludec (Tresiba). Estos se prefieren porque no tienen un "pico" pronunciado, lo que reduce drásticamente las hipoglucemias nocturnas.</p>
          <p style="margin:0 0 10px 0;"><strong>Análogos de Acción Rápida y Ultrarrápida (Prandiales):</strong> Se utilizan para cubrir las comidas o corregir hiperglicemias. Los más comunes son Lispro (Humalog), Aspart (NovoLog) y Glulisina (Apidra). También existen versiones de acción aún más veloz como Fiasp o Lyumjev, que se pueden administrar incluso después de empezar a comer.</p>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Segunda opción de tratamiento</h4>
          <p style="margin:0 0 10px 0;"><strong>Insulina Humana de Acción Intermedia (NPH):</strong> Conocida comúnmente como "insulina lechosa". Se utiliza como basal, pero a diferencia de los análogos, tiene un pico de acción marcado entre las 4 y 8 horas después de su aplicación. Esto obliga al paciente a tener horarios de comida muy rígidos para coincidir con ese pico y evitar hipoglucemias.</p>
          <p style="margin:0 0 10px 0;"><strong>Insulina Humana de Acción Corta (Regular o Cristalina):</strong> Es la insulina rápida clásica. Su inicio de acción es más lento que el de los análogos (30 a 60 minutos), por lo que el paciente debe inyectarse con mucha antelación antes de ingerir alimentos para evitar picos de glucosa postprandiales.</p>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Técnica de administración de insulina</h4>
          <p style="margin:0 0 10px 0;">La administración debe ser estrictamente subcutánea; la vía intramuscular es errática y causa hipoglucemia. Se recomiendan agujas de 4 mm para asegurar el depósito en tejido graso y minimizar riesgos en cualquier fenotipo. Es vital la rotación sistemática de los sitios (abdomen, muslo, glúteo, brazo) para prevenir la lipohipertrofia, la cual altera la absorción y genera variabilidad glucémica. El personal de salud debe realizar una exploración física de estas zonas en cada consulta.</p>
          <p style="margin:0 0 10px 0;"><strong>Inyección:</strong> Método manual mediante viales con jeringas o plumas precargadas. Requiere la selección o aspiración de la dosis antes de la punción en el tejido celular subcutáneo.</p>
          <p style="margin:0 0 10px 0;"><strong>Inserción de parche:</strong> Dispositivos adhesivos sin tubuladuras externas. Incluyen parches de bolo para comidas o bombas de tasa fija para insulina basal, conectadas mediante una cánula interna al tejido subcutáneo.</p>
          <p style="margin:0 0 10px 0;"><strong>Set de infusión:</strong> Componente de los sistemas de infusión continua (CSII) y automatizados (AID). Un catéter conecta la bomba externa con una cánula de teflón o acero bajo la piel para entregas precisas y programadas.</p>
          <p style="margin:0 0 10px 0;"><strong>Inhalación oral:</strong> Insulina humana en polvo seco administrada vía pulmonar. Se absorbe rápidamente en los alvéolos, funcionando como una alternativa de acción rápida (prandial) que evita el uso de agujas.</p>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">DM TIPO 2</h4>
          <p style="margin:0 0 10px 0;">"El manejo de la DM2 en 2026 no es una receta fija; es un acuerdo entre médico y paciente que considera el costo, la capacidad de cumplimiento y la etapa de la vida (niñez vs. vejez), priorizando la calidad de vida sobre la simple normalización de los valores de laboratorio."</p>
          <p style="margin:0 0 10px 0;">El manejo glucémico en la diabetes tipo 2 debe ser un proceso integral y centrado en la persona que combine educación, cambios en el estilo de vida y farmacoterapia inmediata tras el diagnóstico. La elección del tratamiento se guía por las comorbilidades del paciente, priorizando agentes que reduzcan el riesgo cardiovascular y renal (como iSGLT2 o AR-GLP1) en individuos con enfermedades establecidas o alto riesgo. El control del peso se establece como un objetivo terapéutico independiente debido a sus múltiples beneficios metabólicos y hepáticos, prefiriéndose fármacos de alta eficacia como la tirzepatida o la semaglutida para este fin.</p>
          <p style="margin:0 0 10px 0;">La metformina se mantiene como la base del tratamiento por su seguridad, bajo costo y eficacia, aunque su uso exige vigilar la función renal (contraindicada con TFGe &lt;30) y los niveles de vitamina B12 para prevenir neuropatías. Cuando la Hemoglobina Glicosilada supera la meta individualizada por un 1.5%, se recomienda iniciar directamente una terapia combinada para evitar la inercia terapéutica. En casos de hiperglucemia grave (glucosa ≥300 mg/dL o HbA1c &gt;10%) o presencia de síntomas catabólicos como pérdida de peso, la insulina es el tratamiento de elección inicial para revertir la toxicidad de la glucosa, permitiendo una simplificación posterior del esquema una vez alcanzada la estabilidad metabólica.</p>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Biguanidas</h4>
          <h4 style="font-size:1.05rem; font-weight:700; margin:6px 0 2px 0; line-height:1.25;">Metformina</h4>
          <ul style="margin:0 0 6px 0;">
            <li><strong>Dosis inicial:</strong> 500 mg una vez al día con la cena (para reducir efectos gástricos).</li>
            <li><strong>Dosis máxima:</strong> 2000 mg a 2550 mg al día.</li>
            <li><strong>Regla Renal:</strong> <strong>TFGe &gt;45:</strong> Dosis plena.
              <ul>
                <li><strong>TFGe 30-45:</strong> Reducir dosis al 50% (no iniciar en pacientes nuevos).</li>
                <li><strong>TFGe &lt;30:</strong> <strong>SUSPENDER</strong> (Riesgo de acidosis láctica).</li>
              </ul>
            </li>
          </ul>
          <p style="margin:0 0 10px 0;"><strong>Mecanismo de acción:</strong> Las biguanidas reducen la producción hepática de glucosa al inhibir la gluconeogénesis y la glucogenólisis. Su mecanismo activa la vía AMPK para oxidar ácidos grasos y favorece la translocación de transportadores GLUT4, optimizando así la captación de glucosa en los tejidos periféricos.</p>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Sulfonilureas</h4>
          <p style="margin:0 0 8px 0;"><strong>Gliclazida:</strong> 30 mg/día y si la glucemia se controla utilizar como mantenimiento; si no, aumentar a 60, 90 ó 120 mg/día de modo progresivo, con un intervalo mín. de 1 mes en cada incremento de dosis (excepto si la glucemia no se reduce después de 2 sem, se puede aumentar al final de 2ª sem de tto.); máx.: 120 mg/día</p>
          <h4 style="font-size:1.05rem; font-weight:700; margin:6px 0 2px 0; line-height:1.25;">Glibenclamida</h4>
          <p style="margin:0 0 4px 0;"><strong>Dosis inicial:</strong> 2.5 mg a 5 mg al día.</p>
          <p style="margin:0 0 4px 0;"><strong>Dosis máxima:</strong> 15 mg a 20 mg al día (aunque pasar de 10 mg suele dar más efectos secundarios que beneficios).</p>
          <p style="margin:0 0 4px 0;"><strong>Administración:</strong> 30 minutos antes del desayuno (o dividida antes de almuerzo). Prohibida en adultos mayores y pacientes con falla renal (TFGe &lt;60) debido a sus metabolitos activos.</p>
          <p style="margin:0 0 10px 0;"><strong>Mecanismo de acción:</strong> son secretagogos que se unen al receptor SUR1 en las células beta del páncreas. Al bloquear los canales de potasio (K ATP), provocan una despolarización que abre los canales de calcio (Ca^2+), forzando la exocitosis de insulina. Al actuar de forma independiente a la glucosa, tienen un alto riesgo de hipoglucemia y ganancia de peso.</p>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Meglitinidas</h4>
          <p style="margin:0 0 6px 0;">El mecanismo de acción es el mismo que las sulfonilureas solo que este grupo actua mas rapido.</p>
          <h4 style="font-size:1.05rem; font-weight:700; margin:6px 0 2px 0; line-height:1.25;">Repaglinida</h4>
          <p style="margin:0 0 4px 0;"><strong>Dosis:</strong> 0.5 mg, 1 mg o 2 mg.</p>
          <p style="margin:0 0 4px 0;"><strong>Administración:</strong> Se toma 15 a 30 minutos antes de cada comida principal. Si el paciente no come, no se toma la pastilla.</p>
          <p style="margin:0 0 8px 0;">Es la preferida en pacientes con falla renal, ya que el 90% se elimina por la bilis (heces) y muy poco por el riñón.</p>
          <h4 style="font-size:1.05rem; font-weight:700; margin:6px 0 2px 0; line-height:1.25;">Nateglinida</h4>
          <p style="margin:0 0 4px 0;"><strong>Dosis:</strong> 60 mg o 120 mg.</p>
          <p style="margin:0 0 10px 0;"><strong>Administración:</strong> Inmediatamente antes de las comidas (1 a 10 minutos antes).</p>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Inhibidores del DPP-4</h4>
          <h4 style="font-size:1.05rem; font-weight:700; margin:6px 0 2px 0; line-height:1.25;">Sitagliptina</h4>
          <p style="margin:0 0 4px 0;">OD, con o sin alimentos. Su dosis depende estrictamente de cómo funcionen los riñones (Tasa de Filtración Glomerular - TFGe):</p>
          <ul style="margin:0 0 8px 0;">
            <li><strong>Función Renal Normal (TFGe &gt; 45):</strong> 100 mg al día.</li>
            <li><strong>Falla Renal Moderada (TFGe 30 a 45):</strong> 50 mg al día.</li>
            <li><strong>Falla Renal Grave o Diálisis (TFGe &lt; 30):</strong> 25 mg al día.</li>
          </ul>
          <h4 style="font-size:1.05rem; font-weight:700; margin:6px 0 2px 0; line-height:1.25;">Linagliptina</h4>
          <p style="margin:0 0 4px 0;">OD, 5mg, no depende de la funcion renal porque su metabolismo es casi exclusivamente hepatico.</p>
          <p style="margin:0 0 10px 0;"><strong>Mecanismo de acción:</strong> bloquean a la enzima (DPP-4) para que el GLP-1 dure más tiempo vivo (trabajan a través de la via de las incretinas, razón por la cual no se administra junto a los AR GLP-1).</p>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Inhibidores del alfa-glucosidasa</h4>
          <h4 style="font-size:1.05rem; font-weight:700; margin:6px 0 2px 0; line-height:1.25;">Acarbosa</h4>
          <p style="margin:0 0 4px 0;">Es el fármaco de referencia. Se debe tomar con el primer bocado de las comidas principales.</p>
          <ul style="margin:0 0 8px 0;">
            <li><strong>Dosis Inicial:</strong> Se recomienda empezar con 25 mg (media tableta de 50 mg) tres veces al día para acostumbrar al intestino.</li>
            <li><strong>Dosis de Mantenimiento:</strong> Lo habitual es 50 mg tres veces al día.</li>
            <li><strong>Dosis Máxima:</strong> 100 mg tres veces al día.</li>
          </ul>
          <h4 style="font-size:1.05rem; font-weight:700; margin:6px 0 2px 0; line-height:1.25;">Miglitol</h4>
          <p style="margin:0 0 4px 0;">Este se absorbe en el intestino, pero se dosifica de forma muy similar.</p>
          <ul style="margin:0 0 6px 0;">
            <li><strong>Dosis Inicial:</strong> 25 mg tres veces al día al inicio de cada comida principal.</li>
            <li><strong>Dosis de Mantenimiento:</strong> Tras 4 a 8 semanas, se sube a 50 mg tres veces al día. Esta es la dosis donde la mayoría de los pacientes logran el control del pico de azúcar.</li>
            <li><strong>Dosis Máxima:</strong> 100 mg tres veces al día.</li>
          </ul>
          <p style="margin:0 0 10px 0;"><strong>Mecanismo de acción:</strong> Reducen la hiperglucemia posprandial al inhibir de forma competitiva y reversible las enzimas del borde en cepillo intestinal. Esto retrasa la digestión y absorción de carbohidratos complejos, disminuyendo el pico de glucosa tras las comidas sin producir hipoglucemias por sí mismos.</p>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Terapia combinada</h4>
          <p style="margin:0 0 10px 0;">Un punto crítico es que antes de escalar a insulina basal, se debe priorizar el inicio de un GLP-1 por su perfil de seguridad y eficacia similar o superior a la insulina, pero con menor riesgo de hipoglucemia. Si el paciente ya requiere insulina, combinarla con un GLP-1 ofrece mayor durabilidad en el tratamiento y control de peso que usar insulina sola. Es importante recordar que nunca se deben combinar GLP-1 con inhibidores de DPP-4, ya que no aportan beneficio extra. Finalmente, el plan debe ser dinámico, permitiendo la desintensificación o retiro de fármacos si hay hipoglucemias, pérdida de peso significativa por cambios de vida o problemas de costos, priorizando siempre mantener aquellos medicamentos que ofrecen beneficios cardiovasculares y renales.</p>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Terapia para reducir la glucosa en personas con enfermedad cardiovascular o factores de riesgo de enfermedad cardiovascular</h4>
          <p style="margin:0 0 8px 0;">El tratamiento actual prioriza la protección orgánica sobre el control glucémico. En pacientes con ASCVD (enfermedad cardiovascular), Insuficiencia Cardíaca (IC) o ERC (enfermedad renal), es mandatorio el uso de Inhibidores de SGLT2 o Agonistas de GLP-1 con beneficio demostrado. Estas terapias deben indicarse independientemente de la HbA1c o del uso previo de Metformina, incluso en pacientes controlados, para reducir la mortalidad y eventos graves.</p>
          <p style="margin:0 0 10px 0;">En casos de Obesidad e IC con fracción de eyección preservada, se prefieren los GLP-1 o Agonistas duales GIP/GLP-1 (Tirzepatida) por su impacto en la sintomatología. Los datos del ensayo GRADE confirman la superioridad de estos agentes sobre las Sulfonilureas e Inhibidores de DPP-4, incluso en etapas tempranas de la enfermedad, consolidando un modelo de preservación funcional sistémica frente al enfoque tradicional glucocéntrico.</p>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Inhibidor del cotransportador de sodio-glucosa tipo 2 (iSGLT2)</h4>
          <p style="margin:0 0 6px 0;"><strong>Empagliflozina (Jardiance):</strong> 10 mg o 25 mg una vez al día. (10 mg ya protegen el riñón y corazón).<br>
          <strong>Dapagliflozina (Forxiga):</strong> 10 mg una vez al día.</p>
          <p style="margin:0 0 6px 0;">Se pueden iniciar con <strong>TFGe &gt;20</strong>. Si la filtración cae por debajo de 45, pierden su poder para bajar el azúcar, pero se dejan por protección renal/cardíaca.</p>
          <p style="margin:0 0 10px 0;"><strong>Mecanismo de acción:</strong> actúan en el riñón bloqueando la reabsorción de glucosa y sodio en el túbulo contorneado proximal, lo que obliga al cuerpo a eliminar el exceso de azúcar y sal a través de la orina. Este proceso de glucosuria y natriuresis no solo reduce los niveles de glucemia en sangre, sino que también disminuye la presión dentro del glomérulo y la precarga cardíaca.</p>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Terapia para reducir la glucosa en personas con enfermedad renal crónica</h4>
          <p style="margin:0 0 8px 0;">En pacientes con DM2 y ERC, los iSGLT2 y GLP-1 (como Semaglutida) son terapia de primera línea por su beneficio directo en la reducción de mortalidad y progresión renal.</p>
          <p style="margin:0 0 10px 0;">Respecto a la Metformina, su uso está limitado por la función renal: no debe iniciarse si la TFGe es &lt;45; si el paciente ya la toma, se debe reducir la dosis al cruzar ese umbral y suspenderse definitivamente si la TFGe cae por debajo de 30. A diferencia de los nuevos fármacos, la metformina, la insulina y las sulfonilureas no ofrecen protección renal y aumentan el riesgo de hipoglucemia en etapas avanzadas de insuficiencia renal, exigiendo ajustes estrictos.</p>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Terapia para reducir la glucosa en personas con obesidad y enfermedad hepatica</h4>
          <p style="margin:0 0 8px 0;">El manejo de la diabetes en 2026 prioriza el control de la obesidad y la enfermedad hepática (MASH) mediante el uso de semaglutida y pioglitazona, cuya combinación reduce eficazmente la grasa y la inflamación del hígado. Dado que la pérdida de peso es un objetivo crítico, fármacos de alta potencia como la tirzepatida y la semaglutida se consolidan como las opciones de primera línea, dejando a la metformina y los iSGLT2 como terapias complementarias de efecto neutro.</p>
          <p style="margin:0 0 10px 0;">Por el contrario, se recomienda restringir el uso de insulina y sulfonilureas por su tendencia a aumentar el peso corporal. En casos de obesidad severa donde el tratamiento farmacológico resulte insuficiente para alcanzar las metas metabólicas, la cirugía bariátrica se ratifica como la intervención más efectiva y definitiva para el control integral de la enfermedad.</p>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">AR GLP-1</h4>
          <p style="margin:0 0 4px 0;"><strong>Semaglutida Inyectable (Ozempic):</strong></p>
          <ul style="margin:0 0 8px 0;">
            <li>Mes 1: <strong>0.25 mg</strong> semanal.</li>
            <li>Mes 2: <strong>0.5 mg</strong> semanal.</li>
            <li>Mes 3+: <strong>1 mg</strong> semanal (Dosis máxima estándar en DM2).</li>
          </ul>
          <p style="margin:0 0 4px 0;"><strong>Semaglutida Oral (Rybelsus):</strong></p>
          <ul style="margin:0 0 8px 0;">
            <li>Mes 1: <strong>3 mg</strong> diarios.</li>
            <li>Mes 2: <strong>7 mg</strong> diarios.</li>
            <li>Mes 3+: <strong>14 mg</strong> diarios.</li>
          </ul>
          <p style="margin:0 0 8px 0;"><strong>Liraglutida (Victoza):</strong> Inyectable diaria. Inicia en 0.6 mg, sube a 1.2 mg y máximo 1.8 mg.</p>
          <p style="margin:0 0 8px 0;"><strong>Mecanismo de acción:</strong> imitan a la hormona natural incretina: estimulan la secreción de insulina sólo cuando el azúcar sube y frenan la liberación de glucagón. Además, retrasan el vaciado del estómago y actúan en el cerebro para reducir el apetito, logrando un control glucémico potente con pérdida de peso.</p>
          <p style="margin:0 0 6px 0;"><strong>Pioglitazona:</strong> 15 mg a 30 mg una vez al día. (Tiazolidinedionas)</p>
          <p style="margin:0 0 12px 0;"><strong>Mecanismo de acción:</strong> actuar como un sensibilizador de la insulina: se une a los receptores nucleares PPAR-gamma en el tejido adiposo, el músculo y el hígado, lo que hace que las células respondan mucho mejor a la insulina que produce el cuerpo, reduciendo la producción de glucosa en el hígado y mejorando su captación en los tejidos.</p>

          <h4 style="text-transform:uppercase; font-size:1.05rem; font-weight:700; margin:14px 0 3px 0; line-height:1.25;">RECOMENDACIONES EN EL MANEJO DE LA DIABETES MELLITUS</h4>
          <p style="margin:0 0 10px 0;">La optimización de los comportamientos saludables según los estándares 2026 se fundamenta en la Educación y Apoyo para el Autocontrol de la Diabetes (DSMES), centrada en la modificación de variables metabólicas mediante intervenciones no farmacológicas. El clínico debe promover la adherencia a un plan nutricional individualizado que priorice la densidad de nutrientes y el control de la carga glucémica, junto con la implementación de un régimen de actividad física regular (ejercicio aeróbico y de resistencia) para mejorar la sensibilidad a la insulina y la captación de glucosa periférica vía GLUT4.</p>
          <p style="margin:0 0 12px 0;">Es imperativo integrar el monitoreo glucémico (preferiblemente mediante MCG) como una herramienta de retroalimentación biológica para que el paciente identifique la respuesta posprandial a distintos sustratos energéticos. Asimismo, se debe fomentar la higiene del sueño y el manejo del estrés crónico, dado su impacto en el eje hipotálamo-hipofisario-adrenal y la liberación de cortisol, lo cual antagoniza la acción de la insulina. La intervención debe dirigirse a mitigar la inercia terapéutica, asegurando que los cambios en el estilo de vida se traduzcan en una reducción medible de la hemoglobina glicosilada (HbA1c) y del riesgo cardiovascular global.</p>

          <h4 style="text-transform:uppercase; font-size:1.05rem; font-weight:700; margin:14px 0 3px 0; line-height:1.25;">OBJETIVOS GLUCÉMICOS</h4>
          <p style="margin:0 0 10px 0;">El objetivo estándar de HbA1c es &lt;7% para adultos no embarazadas, siempre que se alcance sin comprometer la calidad de vida ni inducir hipoglucemias graves. En pacientes que utilizan Monitoreo Continuo de Glucosa (MCG), el parámetro principal es mantener un Tiempo en Rango (70–180 mg/dL) superior al 70%.</p>
          <p style="margin:0 0 10px 0;">Para garantizar la seguridad, el tiempo por debajo de 70 mg/dL debe ser menor al 4% (menos del 1% en adultos mayores), mientras que el tiempo en niveles críticos menores a 54 mg/dL debe ser inferior al 1%. Si no se cumplen estos márgenes de seguridad, es obligatorio modificar el esquema terapéutico o disminuir su intensidad de inmediato.</p>
          <p style="margin:0 0 10px 0;">Es posible establecer metas más estrictas, como una HbA1c &lt;6.5%, en individuos con excelente estado funcional, alta expectativa de vida y bajo riesgo de hipoglucemia. Por el contrario, se deben aplicar objetivos menos exigentes en pacientes con fragilidad, comorbilidades graves o limitaciones cognitivas, donde los riesgos del tratamiento superan los beneficios clínicos.</p>
          <p style="margin:0 0 8px 0;">Los objetivos glucémicos deben reevaluarse en cada consulta basándose en criterios individualizados para optimizar los resultados metabólicos y reducir la carga del tratamiento.</p>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Categorías de pacientes y metas (A1C y MCG)</h4>
          <table border="1" cellpadding="6" cellspacing="0" style="width:100%; border-collapse:collapse; margin:0 0 12px 0;">
            <thead>
              <tr>
                <th>Categoría de paciente</th>
                <th>Metas (A1C y MCG)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Salud óptima y baja carga de tratamiento</strong></td>
                <td>Se busca una A1C &lt;6.5%. Es para pacientes jóvenes o recién diagnosticados con excelente funcionalidad.</td>
              </tr>
              <tr>
                <td><strong>La mayoría de los adultos</strong></td>
                <td>El estándar de A1C &lt;7.0%. Requiere un Tiempo en Rango (TIR) &gt;70%, con menos del 4% del tiempo en hipoglucemia (&lt;70 mg/dL).</td>
              </tr>
              <tr>
                <td><strong>Adultos mayores sanos</strong></td>
                <td>La meta se flexibiliza ligeramente a una A1C &lt;7.5%, priorizando un envejecimiento activo sin riesgos de caídas por hipoglucemia.</td>
              </tr>
              <tr>
                <td><strong>Salud compleja o intermedia</strong></td>
                <td>Meta de A1C &lt;8.0%. El TIR baja al &gt;50% y se vuelve mucho más estricto con la hipoglucemia (permitiendo menos del 1% del tiempo bajo 70 mg/dL).</td>
              </tr>
              <tr>
                <td><strong>Salud muy compleja / Fin de vida</strong></td>
                <td>Sin objetivo de A1C. El único fin clínico es evitar la hiperglucemia sintomática y prevenir cualquier episodio de hipoglucemia.</td>
              </tr>
            </tbody>
          </table>

          <h4 style="text-transform:uppercase; font-size:1.05rem; font-weight:700; margin:14px 0 3px 0; line-height:1.25;">PREVENCIÓN DE LA DM 2 Y ABORDAJE DE LA PREDIABETES</h4>
          <p style="margin:0 0 12px 0;">La prevención de la diabetes en 2026 exige una pérdida de peso del 7% mediante déficit calórico y 150 minutos de ejercicio semanal, sumado al monitoreo anual del paciente. Se recomienda el uso preventivo de metformina en grupos de alto riesgo (IMC &gt; 35 o menores de 60 años) y el control de la presión y lípidos; en casos de obesidad severa, es imperativo escalar a fármacos de alta potencia o cirugía metabólica para frenar el debut de la enfermedad.</p>

          <h4 style="text-transform:uppercase; font-size:1.05rem; font-weight:700; margin:14px 0 3px 0; line-height:1.25;">COMPLICACIONES DE LA DM</h4>
          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Agudas</h4>
          <h4 style="font-size:1.05rem; font-weight:700; margin:6px 0 2px 0; line-height:1.25;">Cetoacidosis diabética (CAD)</h4>
          <p style="margin:0 0 8px 0;">Es una complicación metabólica aguda y potencialmente mortal que se caracteriza por la tríada clínica de hiperglucemia (&gt;250 mg/dL), acidosis metabólica (pH &lt;7.30 o bicarbonato &lt;18 mEq/L) y cetosis (presencia de cetonas en sangre u orina).. Clínicamente, el abordaje se centra en la administración de insulina para frenar la cetogénesis (La insulinoterapia solo debe iniciarse cuando el nivel de potasio sérico sea de 3,5 mmol/L o superior. Si el potasio sérico está por debajo de este límite, la administración de insulina agravará la hipopotasemia al desplazar el potasio al espacio intracelular). se administra 0,1 UI/kg/h VEV y la reposición de volumen.</p>
          <h4 style="font-size:1.05rem; font-weight:700; margin:6px 0 2px 0; line-height:1.25;">Estado hiperglucémico hiperosmolar (EHH)</h4>
          <p style="margin:0 0 10px 0;">A diferencia de la CAD, en el EHH existe una deficiencia relativa de insulina; hay suficiente cantidad para evitar la lipólisis y la formación de cetonas, pero no la suficiente para permitir el control de la glucemia. La fisiopatología se centra en una hiperglucemia extrema (frecuentemente &gt;600 mg/dL) que genera una diuresis osmótica masiva, llevando a una deshidratación profunda y a una hiperosmolaridad plasmática (&gt;320 mOsm/kg). El abordaje prioritario en el EHH es la rehidratación agresiva y gradual para restaurar el volumen intravascular y el aclaramiento renal de glucosa. La insulina suele requerirse en dosis menores que en la CAD (0,05UI/kg/h despues de la reposicion de liquidos), y el riesgo principal es el edema cerebral si se baja la osmolaridad demasiado rápido.</p>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Hipoglucemia y clasificación ADA 2026</h4>
          <p style="margin:0 0 6px 0;">La hipoglucemia es la complicación aguda más frecuente derivada del tratamiento farmacológico, ocurriendo cuando los niveles de glucosa plasmática descienden por debajo de los umbrales de seguridad biológica. Según el estándar ADA 2026, se clasifica en tres niveles:</p>
          <table border="1" cellpadding="6" cellspacing="0" style="width:100%; border-collapse:collapse; margin:0 0 10px 0;">
            <thead>
              <tr>
                <th>Nivel</th>
                <th>Criterio / Definición</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Nivel 1</strong></td>
                <td>Glucosa &lt;70 mg/dL pero &gt; 54 mg/dL, que sirve como umbral de alerta para tratamiento</td>
              </tr>
              <tr>
                <td><strong>Nivel 2</strong></td>
                <td>Glucosa &lt;54 mg/dL, indicando una hipoglucemia clínicamente significativa con riesgo de daño neuroglucopénico</td>
              </tr>
              <tr>
                <td><strong>Nivel 3</strong></td>
                <td>Evento grave caracterizado por alteración del estado mental o físico que requiere asistencia externa, sin importar el valor numérico. El manejo estándar sigue la regla de los 15 (15g de carbohidratos rápidos y reevaluar en 15 min), pero en niveles 2 o 3 se debe recurrir al glucagón o dextrosa intravenosa.</td>
              </tr>
            </tbody>
          </table>

          <h4 style="font-size:1.05rem; font-weight:700; margin:8px 0 2px 0; line-height:1.25;">Crónicas</h4>
          <table border="1" cellpadding="6" cellspacing="0" style="width:100%; border-collapse:collapse; margin:0;">
            <thead>
              <tr>
                <th>Tipo de complicación</th>
                <th>Descripción y manejo</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Microvasculares</strong></td>
                <td>(retinopatía, nefropatía y neuropatía) Surgen por estrés oxidativo y productos de glicación (AGEs) que dañan los capilares. El tamizaje es anual (fondo de ojo, uACR y monofilamento). El tratamiento obligatorio para frenar la nefropatía son los iSGLT2 y los IECA/ARA-II, que reducen la presión dentro del glomérulo.</td>
              </tr>
              <tr>
                <td><strong>Macrovasculares</strong></td>
                <td>La aterosclerosis es la mayor causa de muerte. El enfoque 2026 exige "protección cardiometabólica" con ar-GLP1 e iSGLT2 para evitar infartos. Es no negociable mantener la presión bajo 130/80 mmHg y usar estatinas de alta intensidad.</td>
              </tr>
              <tr>
                <td><strong>Pie Diabético</strong></td>
                <td>Causado por la tríada: neuropatía (no siente), isquemia (no sana) e infección. El protocolo exige revisión diaria, prueba anual con monofilamento de 10g y, ante úlceras, realizar descarga mecánica (quitar peso), desbridamiento y antibióticos.</td>
              </tr>
            </tbody>
          </table>
        `
  },

'mi-9': {
  title: 'Enfermedad de chagas (tripanosomosis americana)',
  html: `
      <p>Es una zoonosis producida por el parásito protozoario <i><b>Trypanosoma cruzi</b></i>, exclusiva del continente americano. La infección se caracteriza por una fase aguda inicial leve (frecuentemente febril) que suele resolverse de manera espontánea, tras la cual la mayoría de los pacientes permanece de por vida en una fase crónica asintomática con parasitemia oculta y anticuerpos detectables. Sin embargo, entre el <b>10% y el 30%</b> de los infectados crónicos desarrolla manifestaciones cardíacas o digestivas graves que conllevan alta morbilidad y mortalidad.</p>

    <h2>Epidemiología y transmisión</h2>
    <p><i>Trypanosoma cruzi</i> (<i>T. cruzi</i>) circula entre mamíferos salvajes, domésticos y seres humanos desde el sur de Estados Unidos hasta el sur de Argentina. Se estima que alrededor de <b>8 millones de personas</b> padecen infección crónica y unas <b>14.000 mueren cada año</b>, lo que la convierte en la parasitosis más importante de Latinoamérica. El riesgo epidemiológico se concentra en zonas rurales y viviendas rústicas (de adobe, madera o piedra) donde anida el vector, aunque los programas de control vectorial y el tamizaje serológico en bancos de sangre han reducido drásticamente la transmisión en países del Cono Sur (Uruguay, Chile, Brasil y Argentina). En pacientes inmunocomprometidos (como aquellos con síndrome de inmunodeficiencia adquirida [sida]), la infección crónica puede reactivarse de forma aguda manifestándose típicamente con abscesos cerebrales.</p>
    <table>
      <thead>
        <tr>
          <th>Mecanismo de transmisión</th>
          <th>Descripción y características </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Vectorial (principal)</b></td>
          <td>Insectos hematófagos triatominos (<i>Triatoma</i> sp., conocidos como <b>chipos</b>, vinchucas o redúvidos). Al alimentarse, excretan tripomastigotes metacíclicos en sus heces, los cuales penetran a través de laceraciones en la piel, mucosas o conjuntiva.</td>
        </tr>
        <tr>
          <td><b>Transfusional y trasplantes</b></td>
          <td>Transfusión de sangre o trasplante de órganos provenientes de donantes infectados (prácticamente eliminada en países con tamizaje sistemático).</td>
        </tr>
        <tr>
          <td><b>Congénita (vertical)</b></td>
          <td>Transmisión de la madre infectada al feto <i>in utero</i> (vía transplacentaria).</td>
        </tr>
        <tr>
          <td><b>Oral y accidental</b></td>
          <td>Consumo de alimentos o bebidas contaminados con heces del vector infectado, así como accidentes de laboratorio.</td>
        </tr>
      </tbody>
    </table>

    <h2>Fisiopatología e histopatología</h2>
    <p>La base patológica de la enfermedad crónica radica en la <b>persistencia del parásito y la inflamación crónica concomitante</b> en los tejidos diana.</p>
    <ul>
      <li><b>Fase aguda (sitio de entrada y diseminación):</b> En el punto de inoculación se observa invasión parasitaria dentro de leucocitos y células subcutáneas, acompañada de edema intersticial, infiltración linfocítica e hiperplasia reactiva de los ganglios regionales. Posteriormente, los parásitos se diseminan por vía linfática y hematógena hacia los músculos (incluido el miocardio) y las células ganglionares, formando conjuntos intracelulares replicativos denominados <b>pseudoquistes</b>.</li>
      <li><b>Fase crónica (daño orgánico establecido):</b>
        <ul>
          <li><b>Corazón (órgano más afectado):</b> Se produce adelgazamiento de las paredes ventriculares, hipertrofia biventricular, <b>aneurismas apicales</b> y trombos murales. Microscópicamente destacan la infiltración linfocítica diseminada, fibrosis intersticial difusa y atrofia de miocitos, junto con daño selectivo del sistema de conducción (predominantemente en la rama derecha y el fascículo anterior izquierdo del haz de His).</li>
          <li><b>Tubo digestivo:</b> El esófago y el colon sufren diversos grados de dilatación debido a lesiones inflamatorias focales y a una <b>reducción considerable de las neuronas del plexo mientérico</b>.</li>
        </ul>
      </li>
    </ul>

    <h2>Manifestaciones clínicas y diagnóstico</h2>
    <p>El curso clínico se divide en una etapa aguda inicial y una etapa crónica que puede permanecer silente o evolucionar a daño orgánico.</p>
    <table>
      <thead>
        <tr>
          <th>Fase evolutiva</th>
          <th>Manifestaciones clínicas principales</th>
          <th>Métodos diagnósticos de elección</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Fase aguda</b> <i>(inicia ≥1 semana postinfección; dura 4–8 semanas)</i></td>
          <td><b>Signos de puerta de entrada:</b> <b>Chagoma</b> (nódulo eritematoso edematoso indurado en piel con adenopatía local) o <b>signo de Romaña</b> (edema palpebral y periocular unilateral indoloro si entra por conjuntiva).<br><b>Cuadro sistémico:</b> Fiebre, malestar general, anorexia, edema facial y de miembros inferiores, linfadenopatía generalizada y hepatoesplenomegalia.<br><b>Complicaciones raras:</b> Miocarditis aguda grave (principal causa de muerte en esta fase) y meningoencefalitis (sobre todo en menores de 2 años).</td>
          <td><b>Demostración directa del parásito</b> (la serología no es útil en esta etapa):<br>1. Examen microscópico en fresco de sangre anticoagulada o capa leucocítica (parásitos móviles).<br>2. Frotis sanguíneo grueso o delgado con tinción de Giemsa.<br>3. Microhematocrito con naranja de acridina.<br>4. <b>Reacción en cadena de la polimerasa (PCR):</b> Muy útil cuando los métodos parasitológicos directos son negativos (especialmente en chagas congénito).</td>
        </tr>
        <tr>
          <td><b>Fase crónica indeterminada</b></td>
          <td>Paciente totalmente asintomático tras la resolución espontánea de la fase aguda, con parasitemia oculta.</td>
          <td><b>Detección de anticuerpos inmunoglobulina G (IgG) específicos</b> contra <i>Trypanosoma cruzi</i> (<i>T. cruzi</i>). Debido al riesgo de falsos positivos (por otras parasitosis o enfermedades autoinmunes), la Organización Mundial de la Salud (OMS) exige aplicar <b>al menos dos técnicas serológicas con distintos antígenos</b> (por ejemplo, ensayo por inmunoabsorción ligado a enzimas [ELISA], inmunofluorescencia, radioinmunoprecipitación [RIPA] confirmatoria).</td>
        </tr>
        <tr>
          <td><b>Fase crónica sintomática</b> <i>(años o décadas después)</i></td>
          <td><b>Cardiopatía chagásica:</b> Bloqueo de rama derecha del haz de His, bloqueos auriculoventriculares (AV)/intraventriculares, extrasístoles ventriculares, taqui/bradiarritmias, insuficiencia cardíaca biventricular (predominio derecho) y tromboembolias sistémicas o cerebrales. Causas principales de muerte: <b>muerte súbita</b>, insuficiencia cardíaca congestiva y apoplejía.<br><b>Megaesófago:</b> Disfagia, odinofagia, dolor torácico, regurgitación, neumonitis por broncoaspiración nocturna, pérdida de peso y caquexia.<br><b>Megacolon:</b> Dolor abdominal, estreñimiento crónico, fecalomas, obstrucción intestinal, vólvulo y septicemia.</td>
          <td>Misma confirmación serológica con <b>dos pruebas de distinto principio antigénico</b>, complementada con estudios de extensión orgánica (electrocardiograma [ECG], ecocardiograma, estudios contrastados o endoscópicos digestivos).</td>
        </tr>
      </tbody>
    </table>

    <h2>Tratamiento</h2>
    <p>El tratamiento etiológico dispone únicamente de dos fármacos tripanocidas (<b>benznidazol</b> y <b>nifurtimox</b>), cuya eficacia parasitológica es alta en infecciones agudas o recientes pero disminuye notablemente en la fase crónica establecida, además de presentar frecuentes efectos adversos.</p>
    <table>
      <thead>
        <tr>
          <th>Fármaco</th>
          <th>Indicaciones y eficacia</th>
          <th>Esquema posológico</th>
          <th>Efectos adversos frecuentes</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Benznidazol</b></td>
          <td>Tasa de curación del <b>90%</b> en recién nacidos con infección congénita tratados antes del primer año de vida.</td>
          <td><b>Adultos:</b> 5 mg/kg/día por vía oral (VO) por <b>60 días</b>.<br><b>Niños:</b> 5–10 mg/kg/día por vía oral (VO) por <b>60 días</b>.<br><i>(Dividido en 2 o 3 tomas diarias).</i></td>
          <td>Eritema cutáneo, neuropatía periférica y, rara vez, granulocitopenia.</td>
        </tr>
        <tr>
          <td><b>Nifurtimox</b></td>
          <td>Reduce la duración de los síntomas, la parasitemia y la mortalidad aguda (curación parasitológica cercana al <b>70%</b> en fase aguda).</td>
          <td><b>Adultos:</b> 8–10 mg/kg/día por vía oral (VO).<br><b>Adolescentes:</b> 12,5–15 mg/kg/día por vía oral (VO).<br><b>Niños (1–10 años):</b> 15–20 mg/kg/día por vía oral (VO).<br><i>(Dividido en 4 dosis iguales durante <b>90 a 120 días</b>).</i></td>
          <td><b>Digestivos:</b> Anorexia, náuseas, vómitos, pérdida de peso, dolor abdominal.<br><b>Neurológicos:</b> Inquietud, desorientación, insomnio, movimientos involuntarios, parestesias, polineuritis y convulsiones (reversibles al reducir o suspender).</td>
        </tr>
      </tbody>
    </table>

    <h3>Criterios de selección de pacientes para tratamiento etiológico</h3>
    <ul>
      <li><b>Indicaciones absolutas:</b> Todos los casos en <b>fase aguda</b>, infecciones congénitas, reactivaciones en inmunocomprometidos, infecciones recientes y <b>toda persona infectada hasta los 18 años de edad</b>.</li>
      <li><b>Adultos en fase crónica:</b> Se recomienda tratar a adultos menores de 50 años en fase crónica indeterminada o con cardiopatía leve a moderada, aunque la evidencia sobre la detención de la progresión clínica es menos concluyente que en jóvenes. (Los azoles antimicóticos actuales no han demostrado eficacia clínica suficiente para sustituirlos).</li>
      <li><b>Manejo de complicaciones crónicas:</b> Los pacientes con afección cardíaca o digestiva establecida requieren seguimiento por subespecialistas. En la cardiopatía grave se emplean fármacos para insuficiencia cardíaca, implantación de <b>marcapasos</b> para bradiarritmias/bloqueos avanzados y <b>trasplante cardíaco</b> en miocardiopatía terminal (con excelente supervivencia postrasplante debido a que la lesión suele restringirse al corazón).</li>
    </ul>
  `
},

  'mi-10': {
    title: 'VIH (VIRUS DE INMUNODEFICIENCIA HUMANA)',
    html: `
    <h3>Concepto general</h3>
    <p>La historia natural de la infección por el virus de la inmunodeficiencia humana (VIH-1) consiste en una <strong>primoinfección</strong>, asintomática o desapercibida en más de la mitad de los casos, seguida de un <strong>período de latencia clínica de varios años</strong> en el que el virus sigue replicándose de forma activa en diversos compartimentos y está presente en la sangre periférica.</p>
    <p>En el siguiente período, la mayoría de los pacientes desarrollan infecciones oportunistas o neoplasias como consecuencia de una profunda inmunodepresión caracterizada fundamentalmente por un déficit de linfocitos T CD4+. Esta fase o período final se denomina síndrome de inmunodeficiencia adquirida (sida).</p>
    <ul>
      <li><strong>VIH:</strong> Es un retrovirus que ataca el sistema inmunitario, específicamente los linfocitos T CD4+, debilitando la vigilancia contra infecciones y neoplasias.</li>
      <li><strong>SIDA (Síndrome de Inmunodeficiencia Adquirida):</strong> Es la etapa más avanzada de la infección, definida por la presencia de infecciones oportunistas o un recuento de CD4 inferior a 200 células/mm³.</li>
    </ul>

    <h3>Historia</h3>
    <h4>Origen del virus</h4>
    <p>Los científicos creen que el VIH se originó a partir de un virus propio de los chimpancés en África Occidental durante la década de 1930, y que se transmitió inicialmente a los humanos mediante la transferencia de sangre durante la caza. A lo largo de las décadas, el virus se propagó por África y otras partes del mundo.</p>
    <p>Sin embargo, no fue hasta principios de la década de 1980, cuando se empezaron a reportar a los médicos casos raros de neumonía, cáncer y otras enfermedades, que el mundo tomó conciencia del VIH y el SIDA.</p>
    <h4>Línea de tiempo</h4>
    <table>
      <thead>
        <tr>
          <th>Año</th>
          <th>Hito</th>
          <th>Descripción</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>1981</strong></td>
          <td>El descubrimiento</td>
          <td>En Estados Unidos comienzan a reportarse tasas inusualmente altas de formas raras de neumonía y cáncer en hombres jóvenes homosexuales. La enfermedad se denomina inicialmente Inmunodeficiencia Relacionada con la Homosexualidad (GRID, por sus siglas en inglés) porque se cree que solo afecta a hombres homosexuales. Para finales de año, también se reportan casos en usuarios de drogas inyectables.</td>
        </tr>
        <tr>
          <td><strong>1982</strong></td>
          <td>El primer caso de SIDA</td>
          <td>La enfermedad se denomina Síndrome de Inmunodeficiencia Adquirida (SIDA). Canadá reporta su primer caso de SIDA en marzo. Se sabe que la infección puede transmitirse sexualmente y ser causada por el VIH. Se han reportado casos en personas que recibieron transfusiones de sangre.</td>
        </tr>
        <tr>
          <td><strong>1983</strong></td>
          <td>Las mujeres pueden infectarse</td>
          <td>Se descubre que las mujeres pueden infectarse con el VIH a través de relaciones sexuales heterosexuales.</td>
        </tr>
        <tr>
          <td><strong>1986</strong></td>
          <td>De madre a hijo</td>
          <td>Se descubre que el VIH puede transmitirse de madre a hijo a través de la lactancia materna.</td>
        </tr>
        <tr>
          <td><strong>1987</strong></td>
          <td>Medicamento antirretroviral</td>
          <td>La Administración de Alimentos y Medicamentos de Estados Unidos (FDA) aprueba el primer fármaco antirretroviral, el AZT.</td>
        </tr>
        <tr>
          <td><strong>1988</strong></td>
          <td>Día Mundial del SIDA</td>
          <td>El primer Día Mundial del SIDA se celebra el 1 de diciembre de 1988.</td>
        </tr>
        <tr>
          <td><strong>2010</strong></td>
          <td>Progresión del VIH</td>
          <td>La Dra. Kelly McDonald, investigadora financiada por CANFAR, presenta una nueva vacuna candidata contra el VIH que puede reducir, y en algunos casos prevenir, la progresión de la infección por VIH.</td>
        </tr>
        <tr>
          <td><strong>2012</strong></td>
          <td>PrEP</td>
          <td>La FDA aprueba la profilaxis preexposición (PrEP), un fármaco preventivo contra el VIH, para personas con alto riesgo de infección por VIH.</td>
        </tr>
      </tbody>
    </table>

    <h3>Epidemiología</h3>
    <h4>Datos y cifras a nivel mundial (OMS/OPS, 07/2025)</h4>
    <p>El VIH continúa siendo uno de los mayores problemas para la salud pública mundial: se ha cobrado ya más de 44,1 millones de vidas y se sigue transmitiendo en todos los países del mundo.</p>
    <ul>
      <li><strong>Personas infectadas:</strong> Se calcula que a finales de 2024 había 40,8 millones de personas infectadas por este virus, el 65 % en la Región de África de la OMS.</li>
      <li><strong>Mortalidad:</strong> En 2024 fallecieron alrededor de 630 000 personas por causas relacionadas con el VIH y 1,3 millones contrajeron el virus. Desde 2010, las muertes relacionadas con el VIH se han reducido en un 51 %, desde 1,3 millones.</li>
    </ul>
    <p>Aunque la infección por el VIH no tiene cura, el acceso creciente a la prevención, el diagnóstico, el tratamiento y la atención eficaces tanto de esta infección como de las infecciones oportunistas la ha convertido en un problema de salud que, a pesar de ser crónico, se puede tratar para poder llevar una vida larga y saludable.</p>
    <p>Cascada de atención en 2024, de todas las personas con VIH:</p>
    <table>
      <thead>
        <tr>
          <th>Indicador</th>
          <th>Porcentaje</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Conocía su estado</strong></td>
          <td>87 %</td>
        </tr>
        <tr>
          <td><strong>Recibía TAR (tratamiento antirretroviral)</strong></td>
          <td>77 %</td>
        </tr>
        <tr>
          <td><strong>Tenía la carga vírica suprimida</strong></td>
          <td>73 %</td>
        </tr>
      </tbody>
    </table>
    <h4>Estimaciones de ONUSIDA, 2024, en Venezuela</h4>
    <table>
      <thead>
        <tr>
          <th>Indicador</th>
          <th>Hombres</th>
          <th>Mujeres</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Personas que viven con VIH</strong></td>
          <td>71,7 %</td>
          <td>28,3 %</td>
          <td>110.000</td>
        </tr>
        <tr>
          <td><strong>Nuevas infecciones en 2024</strong></td>
          <td>5.600</td>
          <td>2.100</td>
          <td>7.700</td>
        </tr>
      </tbody>
    </table>
    <p>Además, aproximadamente 2.900 niños, niñas y adolescentes viven con VIH en Venezuela.</p>

    <h3>Etiología</h3>
    <table>
      <thead>
        <tr>
          <th>Nivel taxonómico</th>
          <th>Clasificación</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Familia</strong></td>
          <td>Retroviridae</td>
        </tr>
        <tr>
          <td><strong>Subfamilia</strong></td>
          <td>Orthoretrovirinae</td>
        </tr>
        <tr>
          <td><strong>Género</strong></td>
          <td>Lentivirus</td>
        </tr>
      </tbody>
    </table>
    <ul>
      <li><strong>Genoma:</strong> Son virus RNA (9,7 kb) diploides, monocatenarios y de polaridad positiva.</li>
      <li><strong>Envoltura:</strong> Presentan una cápside recubierta por una envoltura lipídica derivada de la célula hospedadora, donde se hallan presentes las glucoproteínas de codificación vírica (gp120 y gp41) que interaccionan con los receptores de la célula diana.</li>
      <li><strong>Transcriptasa inversa:</strong> Gracias a la codificación de una transcriptasa inversa característica o retrotranscriptasa, que da nombre a la familia, es capaz de integrarse en el genoma de la célula hospedadora, fase necesaria para su posterior transcripción y formación de los nuevos viriones.</li>
      <li><strong>Poder citolítico:</strong> A diferencia del resto de retrovirus humanos (virus oncogénicos), los HIV poseen un marcado poder citolítico.</li>
    </ul>

    <h3>Tipos de VIH</h3>
    <h4>VIH-1</h4>
    <p>Es el responsable de la pandemia mundial y el más virulento. Según la organización benéfica de concientización sobre el VIH Avert, cerca del 95 por ciento de las personas que viven con VIH tienen VIH-1.</p>
    <ul>
      <li><strong>Grupos:</strong> En la actualidad, el HIV-1 se clasifica en cuatro grupos distintos: M, N, O y P (este último, un único aislado descrito).</li>
      <li><strong>Grupo M:</strong> Es el más prevalente y se subdivide en nueve subtipos adicionales (A-D, F-H, J-K) y diversas formas recombinantes entre los diferentes subtipos.</li>
      <li><strong>Tropismo:</strong> Se basa fundamentalmente en la interacción de las glucoproteínas de la envoltura (gp120 y gp41) con la molécula CD4, presente en la superficie de los linfocitos T colaboradores y en células del sistema mononuclear fagocítico, y un correceptor (CCR5 o CXCR4) perteneciente a la familia de receptores de quimiocinas presentes en la superficie linfocitaria.</li>
    </ul>
    <h4>VIH-2</h4>
    <p>Confinado principalmente a África Occidental; tiene una progresión más lenta y menor transmisibilidad. Se divide en los subtipos A y B. A veces, se pueden combinar diferentes subtipos para formar un subtipo completamente nuevo.</p>
    <p>Estos subtipos son más o menos comunes en diversas partes del mundo, pero todos los subtipos del VIH-1 y todos los subtipos del VIH-2 generalmente se consideran de la misma manera.</p>
    <h4>VIH-1 vs. VIH-2</h4>
    <table>
      <thead>
        <tr>
          <th>Característica</th>
          <th>VIH-1</th>
          <th>VIH-2</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Distribución</strong></td>
          <td>Responsable de la pandemia mundial (cerca del 95 % de las personas con VIH)</td>
          <td>Confinado principalmente a África Occidental</td>
        </tr>
        <tr>
          <td><strong>Virulencia y progresión</strong></td>
          <td>Es el más virulento</td>
          <td>Progresión más lenta</td>
        </tr>
        <tr>
          <td><strong>Transmisibilidad</strong></td>
          <td>Mayor</td>
          <td>Menor</td>
        </tr>
        <tr>
          <td><strong>Clasificación</strong></td>
          <td>Grupos M, N, O y P; el grupo M se subdivide en nueve subtipos (A-D, F-H, J-K)</td>
          <td>Subtipos A y B</td>
        </tr>
      </tbody>
    </table>
    <p>Si bien el VIH-1 y el VIH-2 son ambos retrovirus que pueden tener efectos similares en el cuerpo humano, genéticamente son diferentes: un estudio de 2008 reveló que los genomas de los dos virus solo tenían una identidad de secuencia del 55 por ciento.</p>
    <p><em>Dato clave:</em> Esto significa que no todas las pruebas y tratamientos funcionan por igual para ambos tipos de VIH.</p>

    <h3>Transmisión</h3>
    <p>El VIH puede transmitirse por 5 vías diferentes:</p>
    <ol>
      <li><strong>Contacto sexual sin protección:</strong> Relaciones sexuales sin preservativo.</li>
      <li><strong>Exposición a sangre infectada:</strong> Por compartir agujas y/o jeringas (contaminadas con sangre de un portador de VIH) para la administración de drogas, o por exposición a sangre y sus derivados.</li>
      <li><strong>Recepción de tejidos trasplantados:</strong> Transmisión a través de tejidos de un donante infectado.</li>
      <li><strong>Transmisión vertical (perinatal):</strong> De la madre al bebé durante el embarazo o el parto, con un riesgo de transmisión materno-fetal de 13-40 %.</li>
      <li><strong>Exposición laboral:</strong> Sexual y en personal de salud.</li>
    </ol>
    <h4>Factores asociados con el aumento de las tasas de diseminación</h4>
    <ul>
      <li>Pobreza y violencia sexual.</li>
      <li>Educación y conciencia sexual limitadas en relación con el VIH.</li>
      <li>Sistemas de salud que no brindan acceso a las pruebas de VIH y a los antirretrovirales.</li>
      <li>Estigmatización, criminalización y discriminación de las personas con VIH.</li>
    </ul>

    <h3>Factores de riesgo</h3>
    <p>Pacientes con conductas de riesgo para infección por VIH:</p>
    <ul>
      <li>Hombres que tienen relaciones sexuales con otros hombres.</li>
      <li>Usuarios de drogas inyectables.</li>
      <li>Personas que intercambian sexo por dinero o drogas.</li>
      <li>Parejas sexuales de personas infectadas por VIH, bisexuales o de usuarios de drogas inyectables.</li>
      <li>Violación.</li>
    </ul>

    <h3>Fisiopatología</h3>
    <p>La infección por VIH se caracteriza por una destrucción progresiva del sistema inmunitario, mediada principalmente por la pérdida de linfocitos T CD4+, lo que conduce a una inmunodeficiencia grave e infecciones oportunistas.</p>

    <h4>Estructura del virus</h4>
    <p>El VIH es un virus esférico de unos 100-120 nm. Su estructura es la base de su patogenicidad:</p>
    <ul>
      <li><strong>Envoltura:</strong> Bicapa lipídica con espículas de glucoproteínas gp120 (unión) y gp41 (fusión).</li>
      <li><strong>Cápside (p24):</strong> Contiene dos copias de ARN monocatenario y las enzimas esenciales.</li>
    </ul>
    <p>Componentes que identifica el esquema del virión, de afuera hacia adentro:</p>
    <table>
      <thead>
        <tr>
          <th>Componente</th>
          <th>Ubicación / función</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Membrana lipídica</strong></td>
          <td>Cubierta externa del virión, derivada de la célula hospedadora.</td>
        </tr>
        <tr>
          <td><strong>gp120 (proteína de atraque)</strong></td>
          <td>Espícula de superficie que se une al receptor CD4.</td>
        </tr>
        <tr>
          <td><strong>gp41 (glucoproteína transmembrana)</strong></td>
          <td>Atraviesa la membrana y media la fusión con la célula.</td>
        </tr>
        <tr>
          <td><strong>Matriz y cápside</strong></td>
          <td>Capas proteicas internas que rodean al material genético (codificadas por <em>gag</em>).</td>
        </tr>
        <tr>
          <td><strong>Nucleocápside y genoma vírico (ARN)</strong></td>
          <td>Contienen las dos copias de ARN monocatenario.</td>
        </tr>
        <tr>
          <td><strong>Transcriptasa inversa, integrasa y proteasa</strong></td>
          <td>Enzimas esenciales alojadas en el interior del virión (codificadas por <em>pol</em>).</td>
        </tr>
        <tr>
          <td><strong>Vif, Vpr, Nef y p7</strong></td>
          <td>Otras proteínas virales señaladas en el esquema del virión.</td>
        </tr>
      </tbody>
    </table>
    <h4>Genes principales</h4>
    <ul>
      <li><strong>gag:</strong> Codifica las proteínas de la matriz y de la cápside.</li>
      <li><strong>pol:</strong> Codifica la transcriptasa inversa, la integrasa y la proteasa.</li>
      <li><strong>env:</strong> Codifica las glucoproteínas de la envoltura.</li>
    </ul>

    <h4>Ciclo de replicación viral</h4>
    <p>Conceptos previos para entender el ciclo:</p>
    <ul>
      <li><strong>GP120:</strong> Proteína que está en la superficie del VIH. Su función es unirse al receptor CD4 de los linfocitos T (también puede usar correceptores como CCR5 o CXCR4).</li>
      <li><strong>GP41:</strong> Se activa después de que GP120 se une a CD4, y funde la membrana del virus con la célula, permitiendo que el virus entre.</li>
      <li><strong>Provirus:</strong> Copia de ADN de un genoma de ARN viral insertada de forma estable en un cromosoma de la célula huésped, generalmente durante una infección retroviral.</li>
    </ul>
    <p>Pasos del ciclo, en orden:</p>
    <ol>
      <li><strong>Enlace (Binding):</strong> La gp120 se une al receptor CD4 del linfocito. Esto provoca un cambio conformacional que permite la unión a un correceptor: CCR5 (predominante en fases iniciales y macrófagos) o CXCR4 (asociado a progresión rápida y linfocitos T).</li>
      <li><strong>Fusión:</strong> La gp41 se inserta en la membrana celular, permitiendo la entrada del núcleo viral al citoplasma.</li>
      <li><strong>Transcripción inversa:</strong> La transcriptasa inversa convierte el ARN viral en ADN bicatenario. Es un proceso propenso a errores, lo que explica la alta tasa de mutación y resistencia.</li>
      <li><strong>Integración:</strong> El ADN viral viaja al núcleo y, mediante la integrasa, se inserta en el genoma del huésped. En este punto, el virus se denomina provirus.</li>
      <li><strong>Transcripción y traducción:</strong> La maquinaria de la célula produce ARN mensajero viral y cadenas largas de poliproteínas.</li>
      <li><strong>Ensamblaje:</strong> Las proteínas y el ARN migran a la superficie celular.</li>
      <li><strong>Gemación y maduración:</strong> El virus sale de la célula. La proteasa corta las cadenas largas de proteínas, permitiendo que el virión se vuelva infeccioso. Sin este paso, el virus es inmaduro y no puede infectar otras células.</li>
    </ol>
    <p>En el esquema del ciclo, el recorrido se observa así: penetración viral → transcripción reversa → ingreso al núcleo → integración → transcripción → ensamblaje viral → migración a la membrana celular → gemación → virión de HIV inmaduro → HIV maduro. Las referencias del esquema distinguen el RNA viral, el DNA proviral, el DNA de la célula huésped, la transcriptasa reversa, la integrasa, la proteasa y las proteínas estructurales del HIV.</p>

    <h3>Células diana y reservorios</h3>
    <p>El virus infecta principalmente células que expresan el receptor CD4:</p>
    <ul>
      <li><strong>Linfocitos T CD4+:</strong> Son la fuente principal de producción viral.</li>
      <li><strong>Macrófagos y monocitos:</strong> Actúan como reservorios y transportadores del virus hacia órganos como el cerebro.</li>
      <li><strong>Células microgliales (SNC):</strong> El VIH infecta el sistema nervioso central temprano en la enfermedad.</li>
      <li><strong>Reservorios latentes:</strong> Algunos linfocitos T infectados entran en estado de reposo, portando el provirus sin replicarlo activamente. Estos reservorios persisten de por vida, incluso con tratamiento exitoso.</li>
    </ul>

    <h3>Dinámica de la infección y respuesta inmunitaria</h3>
    <p>El HIV-1 prolifera de forma continua desde el momento en que infecta a un paciente. Cabe distinguir tres fases:</p>
    <table>
      <thead>
        <tr>
          <th>Fase</th>
          <th>Duración</th>
          <th>Características</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Precoz o aguda (primoinfección)</strong></td>
          <td>Varias semanas</td>
          <td>Primeros 30 días tras el contagio; se habla de infección reciente durante los primeros 180 días.</td>
        </tr>
        <tr>
          <td><strong>Intermedia o crónica</strong></td>
          <td>Varios años</td>
          <td>Replicación vírica activa con latencia clínica. Si el diagnóstico se hace a partir de los 180 días del contagio, ya se considera infección crónica.</td>
        </tr>
        <tr>
          <td><strong>Final o de crisis</strong></td>
          <td>—</td>
          <td>Corresponde clínicamente a lo que se denomina sida.</td>
        </tr>
      </tbody>
    </table>

    <h4>Fase precoz, infección aguda o primoinfección</h4>
    <p>Suele denominarse infección aguda (primoinfección) al período que transcurre entre el contagio del HIV-1 y los primeros 30 días, e infección reciente a los primeros 180 días. Cuando el paciente se diagnostica a partir de los 180 días del contagio, ya se considera que tiene una infección crónica.</p>
    <ul>
      <li><strong>Cuadro clínico:</strong> La primoinfección puede ser asintomática o presentar un síndrome mononucleósico (aproximadamente en el 40 %-90 % de los casos, aunque es fácil que pase desapercibido o se confunda con otro trastorno), acompañado generalmente por una erupción cutánea.</li>
      <li><strong>Antígeno p24 y carga vírica:</strong> Durante la primoinfección se puede detectar en el plasma el antígeno del HIV-1 (p24) y se pueden alcanzar concentraciones muy altas de viriones circulantes (millones), cuya presencia puede demostrarse a través de la cuantificación de copias de RNA-HIV-1 por mL de plasma (carga vírica), entre 2-3 semanas después del contagio.</li>
      <li><strong>Anticuerpos:</strong> Con el tiempo aparecen los diferentes tipos de anticuerpos (entre 1-3 meses después del contagio) con escasa capacidad neutralizante, y se reduce la concentración de virus circulante debido, fundamentalmente, a la acción de los linfocitos T CD8+ citotóxicos.</li>
      <li><strong>Siembra masiva:</strong> Se produce en los órganos linfoides, especialmente en el tejido linfoide asociado al intestino (GALT), donde ocurre una depleción profunda y temprana de linfocitos T CD4+.</li>
      <li><strong>Inmunodepresión transitoria:</strong> A lo largo de este proceso agudo puede haber una inmunodepresión transitoria.</li>
    </ul>
    <h4>Respuestas inmunes humorales y celulares</h4>
    <ul>
      <li><strong>Humoral:</strong> Los anticuerpos contra el VIH suelen poder identificarse algunas semanas después de la infección primaria, pero no pueden resolver completamente la infección como resultado del surgimiento de formas mutadas de VIH no controlables por los anticuerpos anti-VIH actuales del paciente.</li>
      <li><strong>Celular:</strong> La inmunidad celular es una forma de control más importante para los altos niveles de viremia (generalmente más de 10<sup>6</sup> copias/mL) al principio. Pero la rápida mutación de los antígenos virales que son atacados por la citotoxicidad mediada por linfocitos impide el control del VIH, excepto en un porcentaje muy bajo de pacientes.</li>
    </ul>

    <h4>Fase intermedia o crónica</h4>
    <p>En esta fase, que generalmente dura varios años, persiste la proliferación vírica. En casi todos los pacientes es posible detectar y cuantificar la carga vírica. En el plasma se alcanza un nivel de equilibrio que depende de la tasa de producción vírica (en el tejido linfático fundamentalmente) y de la de destrucción por parte del sistema inmunitario.</p>
    <ul>
      <li><strong>Clínica:</strong> Los pacientes suelen estar asintomáticos, con o sin adenopatías, y pueden presentar trombocitopenia (sobre todo en usuarios de drogas) o trastornos neurológicos centrales o periféricos.</li>
      <li><strong>Progresión:</strong> La probabilidad actuarial de que la infección dejada a su evolución natural progrese hacia estadios más avanzados se aproxima al 50 %-80 % a los 7-10 años de producida la infección.</li>
      <li><strong>Carga vírica:</strong> Expresión cuantitativa de la cantidad de partículas de ARN del virus de la inmunodeficiencia humana (VIH) presentes en la sangre periférica.</li>
    </ul>

    <h4>Fase final o de crisis</h4>
    <p>El incremento de la actividad replicativa del virus coincide clínicamente con la aparición de una intensa alteración del estado general y consunción (<em>wasting syndrome</em>), de infecciones oportunistas, de ciertos tipos de neoplasias o de trastornos neurológicos. A partir de entonces se considera que el paciente padece sida.</p>
    <ul>
      <li><strong>Efecto del tratamiento actual:</strong> Con los tratamientos antirretrovirales actuales (en general, combinaciones de dos o más medicamentos) se consigue restaurar parcialmente la inmunidad celular, retrasar o detener la progresión y reducir la incidencia de infecciones oportunistas y mortalidad en más del 90 %.</li>
      <li><strong>Esperanza de vida:</strong> Todavía es algo inferior (unos 10-15 años) a la de la población general de su misma edad y sexo.</li>
      <li><strong>Causas de muerte:</strong> Han cambiado y tienden a ser las mismas que las de la población general y las asociadas a coinfecciones, como el virus de la hepatitis C y sus complicaciones, o al propio HIV-1.</li>
    </ul>

    <h3>Clasificación de la infección (categorías CDC)</h3>
    <p>En 1993, los Centers for Disease Control and Prevention (CDC) de EE. UU. publicaron una revisión de la clasificación de la infección por el HIV-1 y de los criterios definitorios de sida. En esta definición se considera afectos de sida a los pacientes infectados por el HIV-1 que presentan alguna de las 26 enfermedades que se relacionan con los criterios definitorios de sida o que tienen menos de 200 linfocitos T CD4+/µL.</p>
    <p>El objetivo fundamental de esta nueva clasificación y definición de sida es reflejar la importancia clínica de la cifra de linfocitos T CD4+, con independencia de que existan manifestaciones clínicas.</p>
    <table>
      <thead>
        <tr>
          <th>Células CD4</th>
          <th>Categoría clínica A</th>
          <th>Categoría clínica B</th>
          <th>Categoría clínica C</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>1. &gt; 500/mm³</strong></td>
          <td>A1</td>
          <td>B1</td>
          <td><strong>C1 (sida)</strong></td>
        </tr>
        <tr>
          <td><strong>2. 200-499/mm³</strong></td>
          <td>A2</td>
          <td>B2</td>
          <td><strong>C2 (sida)</strong></td>
        </tr>
        <tr>
          <td><strong>3. &lt; 200/mm³</strong></td>
          <td><strong>A3 (sida)</strong></td>
          <td><strong>B3 (sida)</strong></td>
          <td><strong>C3 (sida)</strong></td>
        </tr>
      </tbody>
    </table>
    <p><em>Dato clave:</em> Los pacientes incluidos en las categorías C1, C2, C3, A3 y B3 se consideran afectos de sida.</p>

    <h4>Categoría clínica A</h4>
    <p>Se aplica a la infección primaria y a los pacientes asintomáticos con adenopatías generalizadas persistentes o sin ellas.</p>
    <ul>
      <li>Ganglios linfáticos en 2 o más sitios anatómicos extrainguinales de al menos 1 cm de diámetro durante más de 3 meses.</li>
    </ul>

    <h4>Categoría clínica B</h4>
    <p>Se aplica a pacientes que presenten o hayan presentado síntomas debidos a enfermedades no pertenecientes a la categoría C, pero relacionadas con la infección por el HIV-1.</p>
    <ul>
      <li>Angiomatosis bacilar.</li>
      <li>Candidiasis vaginal que persiste por más de 1 mes y no responde al tratamiento.</li>
      <li>Candidiasis orofaríngea.</li>
      <li>Displasia cervicouterina grave o carcinoma localizado.</li>
      <li>Síndrome constitucional: fiebre de 38,4 °C o más, o diarrea de más de un mes de evolución.</li>
    </ul>

    <h4>Categoría clínica C (situaciones clínicas y diagnósticas de sida)</h4>
    <p>Se aplica a pacientes que presenten o hayan presentado alguna de las 23 enfermedades ya incluidas en la definición de sida de 1987, más otras tres nuevas (carcinoma de cérvix invasivo, tuberculosis pulmonar y neumonía recurrente) que se han añadido y que han sido aceptadas también por la OMS.</p>
    <ul>
      <li>Candidiasis traqueal, bronquial o pulmonar.</li>
      <li>Candidiasis esofágica.</li>
      <li>Carcinoma de cérvix invasivo.</li>
      <li>Coccidioidomicosis diseminada (en una localización diferente o además de los pulmones y los ganglios linfáticos cervicales o hiliares).</li>
      <li>Criptococosis extrapulmonar.</li>
      <li>Criptosporidiasis, con diarrea de más de 1 mes.</li>
      <li>Infección por citomegalovirus de un órgano diferente del hígado, el bazo o los ganglios linfáticos, en un paciente de más de 1 mes de edad.</li>
      <li>Retinitis por citomegalovirus.</li>
      <li>Encefalopatía por el HIV-1.</li>
      <li>Infección por el virus del herpes simple que cause una úlcera mucocutánea de más de 1 mes de evolución, o bronquitis, neumonitis o esofagitis de cualquier duración, que afecten a un paciente de más de 1 mes de edad.</li>
      <li>Histoplasmosis diseminada (en una localización diferente o además de los pulmones y los ganglios linfáticos cervicales o hiliares).</li>
      <li>Isosporiasis crónica (más de 1 mes).</li>
      <li>Sarcoma de Kaposi.</li>
      <li>Linfoma de Burkitt o equivalente.</li>
      <li>Linfoma inmunoblástico o equivalente.</li>
      <li>Linfoma cerebral primario.</li>
      <li>Infección por <em>Mycobacterium avium-M. intracellulare</em> o <em>Mycobacterium kansasii</em> diseminada o extrapulmonar.</li>
      <li>Tuberculosis pulmonar.</li>
      <li>Tuberculosis extrapulmonar o diseminada.</li>
      <li>Infección por otras micobacterias, diseminada o extrapulmonar.</li>
      <li>Neumonía por <em>Pneumocystis jirovecii</em>.</li>
      <li>Neumonía recurrente.</li>
      <li>Leucoencefalopatía multifocal progresiva.</li>
      <li>Sepsis recurrente por especies de <em>Salmonella</em> diferentes de <em>S. typhi</em>.</li>
      <li>Toxoplasmosis cerebral en un paciente de más de 1 mes de edad.</li>
      <li>Síndrome consuntivo (<em>wasting syndrome</em>).</li>
    </ul>

    <h3>Cuadro clínico de la infección por el HIV-1</h3>
    <h4>Manifestaciones clínicas de la primoinfección</h4>
    <p>Los síntomas aparecen en general 2 semanas después del contagio y pueden detectarse en el 40 %-90 % de los pacientes, aunque con frecuencia estas manifestaciones pasan inadvertidas o pueden confundirse con otros procesos triviales.</p>
    <ul>
      <li><strong>Infecciones triviales:</strong> Son afecciones leves, comunes y de baja gravedad que suelen autolimitarse o requerir tratamiento mínimo, sin representar una amenaza seria para la salud, como resfriados, infecciones de piel superficiales o gastroenteritis leves.</li>
      <li><strong>Síndrome vírico agudo o mononucleósico:</strong> Las manifestaciones clínicas duran 1-2 semanas y acostumbran a ser fiebre, mialgias, exantema, sudoración nocturna y artralgias.</li>
    </ul>
    <p>En ocasiones se acompañan de una meningoencefalitis aguda y, excepcionalmente, como consecuencia de las alteraciones transitorias de la inmunidad celular observadas en este período de tiempo, pueden aparecer algunas infecciones oportunistas (candidiasis esofágica, tuberculosis).</p>
    <p><em>Dato clave:</em> Como en esta fase inicial no se detectan inmediatamente anticuerpos frente al HIV-1, debe determinarse siempre la carga vírica plasmática o, en su defecto, la antigenemia p24 para diagnosticar la primoinfección del HIV-1.</p>

    <h4>Período relativamente asintomático</h4>
    <p>Después de la desaparición de los primeros síntomas, la mayoría de los pacientes no presenta síntomas o solo manifiesta pocos síntomas inespecíficos leves e intermitentes, durante un período muy variable (entre 2 y 15 años). Los síntomas durante este período pueden ser resultado directo del VIH o de infecciones oportunistas. Los más comunes son:</p>
    <ul>
      <li>Linfadenopatía.</li>
      <li>Placas blancas provocadas por candidiasis oral (en la imagen del informe se observan placas blancas sobre la lengua).</li>
      <li>Herpes zóster.</li>
      <li>Diarrea.</li>
      <li>Cansancio.</li>
      <li>Fiebre con sudoración intermitente.</li>
    </ul>

    <h4>Trombocitopenia asociada a la infección por el HIV-1</h4>
    <p>El 5 %-45 % de los pacientes infectados por el HIV-1 tienen trombocitopenia (cifra de plaquetas inferior a 150 × 10<sup>9</sup>/L) en algún momento de su evolución, de características similares a las de la púrpura trombocitopénica idiopática clásica: evolución crónica, datos de trombocitopenia de origen periférico y patogenia autoinmunitaria.</p>

    <h4>Empeoramiento del VIH</h4>
    <p>Cuando el recuento de CD4 desciende hasta menos de 200/mcL, los síntomas inespecíficos pueden empeorar y desarrollarse una serie de enfermedades que definen al sida. En los pacientes con infección por VIH, algunos síndromes son frecuentes y pueden requerir consideraciones diferentes:</p>
    <ul>
      <li><strong>Neoplasias:</strong> Algunos pacientes desarrollan neoplasias (p. ej., sarcoma de Kaposi, linfoma de células B) que son más frecuentes, más graves o poseen características exclusivas en aquellos con infección por VIH.</li>
      <li><strong>Disfunción neurológica:</strong> En otros pacientes puede identificarse disfunción neurológica.</li>
    </ul>

    <h4>Infecciones oportunistas en los pacientes con sida</h4>
    <p>Las infecciones oportunistas (IO) son infecciones que ocurren con más frecuencia o son más graves en personas con debilidad del sistema inmunitario en comparación con quienes tienen un sistema inmunitario sano. Las personas con sistemas inmunes debilitados incluyen a personas con VIH o cáncer, o aquellas que reciben trasplantes de órganos.</p>
    <ul>
      <li><strong>Frecuencia relativa:</strong> La frecuencia de cada una de las infecciones traduce las peculiaridades del área geográfica donde el paciente vive, o donde haya vivido o viajado, y de la vía de transmisión del HIV-1 al que pertenezca.</li>
      <li><strong>Orden de aparición:</strong> Depende del grado de deterioro inmunológico.</li>
      <li><strong>Alteración de la inmunidad humoral:</strong> La infección por el HIV-1 también provoca hipergammaglobulinemia policlonal, junto con alteraciones en la respuesta humoral a estímulos antigénicos específicos, lo que explica la frecuencia y la gravedad de las infecciones producidas por bacterias capsuladas (<em>Streptococcus pneumoniae</em> y <em>Haemophilus influenzae</em>, entre otras).</li>
    </ul>

    <h3>Enfermedades oportunistas en VIH/SIDA según síntoma y nivel de CD4</h3>
    <p>Guía de orientación diagnóstica (infografía de FarmacoTIPS): según el síntoma o sistema afectado, se indica qué causas aparecen por el propio VIH, cuáles pueden presentarse con cualquier nivel de CD4 y cuáles aparecen cuando el recuento de CD4 es bajo (se señala el umbral, en células/µL).</p>
    <table>
      <thead>
        <tr>
          <th>Síntoma / sistema</th>
          <th>Por el propio VIH</th>
          <th>Con cualquier CD4</th>
          <th>Con CD4 bajo</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Neurológico</strong></td>
          <td>Ninguno</td>
          <td>TB, sífilis (goma)</td>
          <td><strong>&lt; 100:</strong> criptococosis, encefalitis por toxoplasma.<br><strong>&lt; 50:</strong> linfoma primario del SNC, PML</td>
        </tr>
        <tr>
          <td><strong>Meningismo, encefalopatía</strong></td>
          <td>Encefalopatía VIH, HAND</td>
          <td>TB, listeria, sífilis, VZV, meningitis bacteriana, aséptica</td>
          <td><strong>&lt; 100:</strong> criptococosis.<br><strong>&lt; 50:</strong> encefalitis por CMV</td>
        </tr>
        <tr>
          <td><strong>Cambios visuales</strong></td>
          <td>Ninguno</td>
          <td>Sífilis</td>
          <td><strong>&lt; 100:</strong> toxoplasmosis.<br><strong>&lt; 50:</strong> retinitis por CMV</td>
        </tr>
        <tr>
          <td><strong>Odinofagia</strong></td>
          <td>Úlceras aftosas</td>
          <td>—</td>
          <td><strong>&lt; 200:</strong> candidiasis, CMV o HSV</td>
        </tr>
        <tr>
          <td><strong>Tos seca, enfermedad intersticial, opacidades en vidrio esmerilado</strong></td>
          <td>Ninguno</td>
          <td>Neumonía viral, bacterias atípicas</td>
          <td><strong>&lt; 200:</strong> neumonía por PCP</td>
        </tr>
        <tr>
          <td><strong>Tos productiva, infiltrados, agudo</strong></td>
          <td>Ninguno</td>
          <td>Tuberculosis, neumonía comunitaria adquirida, NTM</td>
          <td><strong>&lt; 100:</strong> histoplasmosis, criptococosis, coccidioidomicosis, blastomicosis</td>
        </tr>
        <tr>
          <td><strong>Hemoptisis</strong></td>
          <td>Ninguno</td>
          <td>Tuberculosis, NTM (<em>M. kansasii</em>)</td>
          <td><strong>&lt; 100:</strong> histoplasmosis cavitaria, criptococosis, coccidioidomicosis, blastomicosis, aspergilosis, sarcoma de Kaposi pulmonar</td>
        </tr>
        <tr>
          <td><strong>Funciones hepáticas</strong></td>
          <td>Colangiopatía asociada a VIH</td>
          <td>HAV, HBV, HCV, sífilis</td>
          <td><strong>&lt; 50:</strong> DMAC</td>
        </tr>
        <tr>
          <td><strong>Diarrea acuosa de gran volumen, intestino delgado</strong></td>
          <td>Enteropatía por VIH</td>
          <td>Giardia</td>
          <td><strong>&lt; 50:</strong> DMAC, criptosporidiosis, otros parásitos</td>
        </tr>
        <tr>
          <td><strong>Sangrado digestivo alto</strong></td>
          <td>Ninguno</td>
          <td>Sangrado varicoso por cualquier causa de cirrosis, especialmente NCV</td>
          <td><strong>CD4 bajo:</strong> sarcoma de Kaposi del tracto gastrointestinal</td>
        </tr>
        <tr>
          <td><strong>Diarrea sanguinolenta, colitis</strong></td>
          <td>Enteropatía por VIH</td>
          <td><em>Campylobacter</em>, <em>Salmonella</em>, <em>Shigella</em>, <em>C. difficile</em>, <em>Entamoeba</em></td>
          <td><strong>&lt; 50:</strong> colitis por CMV</td>
        </tr>
        <tr>
          <td><strong>Tenesmo, descarga rectal</strong></td>
          <td>Ninguno</td>
          <td>Gonorrea, clamidia (especialmente LGV), HSV, sífilis</td>
          <td>—</td>
        </tr>
        <tr>
          <td><strong>Lesiones de médula espinal y neuropatía periférica</strong></td>
          <td>Neuropatía por VIH</td>
          <td>Sífilis, toxicidad por antiguos NTM</td>
          <td><strong>CD4 bajo:</strong> mielopatía viral o por CMV, radiculitis por CMV, mielopatía por VZV</td>
        </tr>
      </tbody>
    </table>
    <p><em>Dato clave:</em> Cuanto menor es el recuento de CD4, más graves y más variadas son las infecciones oportunistas: por debajo de 200 aparecen la neumonía por PCP y las candidiasis esofágicas; por debajo de 100, la criptococosis y la toxoplasmosis; y por debajo de 50, la retinitis y la encefalitis por CMV, el complejo DMAC y el linfoma primario del SNC.</p>

    <h3>Síndrome de inmunodeficiencia adquirida (SIDA)</h3>
    <p>El sida se define como la infección por VIH con uno o más de los siguientes criterios:</p>
    <ul>
      <li>Una o más enfermedades definitorias de sida.</li>
      <li>Recuento de linfocitos T CD4 (célula <em>helper</em>) menor de 200/mcL.</li>
      <li>Un porcentaje de células CD4+ igual o menor al 14 % del recuento total de linfocitos.</li>
    </ul>
    <h4>Enfermedades definitorias del sida</h4>
    <ul>
      <li><strong>Infecciones oportunistas graves:</strong> Infecciones que aprovechan el defecto inmunitario.</li>
      <li><strong>Ciertos cánceres:</strong> Como el sarcoma de Kaposi y el linfoma no Hodgkin, cuya predisposición se asocia con el defecto en la inmunidad celular.</li>
      <li><strong>Disfunción neurológica:</strong> Alteraciones del sistema nervioso asociadas al VIH.</li>
      <li><strong>Síndrome de consunción:</strong> Pérdida marcada de peso y deterioro del estado general.</li>
    </ul>
    <h4>Cánceres que definen el sida en pacientes infectados por VIH</h4>
    <ul>
      <li>Sarcoma de Kaposi.</li>
      <li>Linfoma de Burkitt (o el término equivalente).</li>
      <li>Linfoma inmunoblástico (o término equivalente).</li>
      <li>Linfoma primario del sistema nervioso central.</li>
      <li>Cáncer de cuello uterino invasor.</li>
    </ul>
    <h4>Otros cánceres con incidencia o gravedad notablemente aumentada</h4>
    <ul>
      <li>Linfoma de Hodgkin (especialmente el de celularidad mixta y con depleción de linfocitos).</li>
      <li>Cáncer anal.</li>
      <li>Cáncer testicular.</li>
      <li>Melanoma.</li>
      <li>Otros cánceres de piel y oculares superficiales.</li>
    </ul>
    <h4>Cómo se presentan: ejemplos ilustrados en el informe</h4>
    <ul>
      <li><strong>Sarcoma de Kaposi:</strong> Se ilustra como una lesión tumoral de color violáceo en la cavidad oral, sobre la encía superior.</li>
      <li><strong>Linfoma no Hodgkin:</strong> Se ilustra con adenopatías cervicales, es decir, aumento de volumen de los ganglios del cuello.</li>
      <li><strong>Melanoma del ojo:</strong> Se ilustra como una lesión oscura que compromete el globo ocular.</li>
      <li><strong>Cáncer testicular:</strong> Se ilustra como un aumento de volumen del testículo.</li>
    </ul>

    <h3>Afección del sistema nervioso central en el sida</h3>
    <p>Las manifestaciones neurológicas pueden relacionarse directamente con el propio HIV-1 o estar causadas por infecciones oportunistas. Su incidencia ha disminuido notablemente con la introducción de las profilaxis de las infecciones oportunistas y de los tratamientos antirretrovirales potentes en las fases precoces de la infección, y por la posibilidad de restaurar parcialmente la inmunidad celular con dichas terapias en las fases avanzadas de la enfermedad.</p>
    <h4>Complicaciones neurológicas en el curso de la infección por el HIV-1</h4>
    <table>
      <thead>
        <tr>
          <th>Momento / origen</th>
          <th>Complicaciones</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Primoinfección por el HIV-1</strong></td>
          <td>Meningoencefalitis, polineuritis.</td>
        </tr>
        <tr>
          <td><strong>Estadios A y B</strong></td>
          <td>Polineuropatías desmielinizantes*, multineuritis*, polimiositis*.</td>
        </tr>
        <tr>
          <td><strong>Estadio C (complejo relacionado con el sida y sida)</strong></td>
          <td>Complejo demencia del sida*, mielopatía vacuolar*, neuropatía sensitiva distal*.</td>
        </tr>
        <tr>
          <td><strong>Infecciones oportunistas</strong></td>
          <td>Toxoplasmosis cerebral, tuberculosis, criptococosis cerebral, infecciones por virus del grupo herpes, leucoencefalopatía multifocal progresiva.</td>
        </tr>
        <tr>
          <td><strong>Neoplasias</strong></td>
          <td>Linfoma cerebral primario; meningitis linfomatosa en pacientes con linfoma diseminado.</td>
        </tr>
        <tr>
          <td><strong>Otras</strong></td>
          <td>Miopatía por zidovudina; neuropatía por didanosina (ddI), zalcitabina (ddC) o estavudina (d4T); encefalopatías metabólicas o tóxicas; trastornos psiquiátricos.</td>
        </tr>
      </tbody>
    </table>
    <p>* Complicaciones directamente relacionadas con el HIV-1, de forma directa o a través de procesos autoinmunitarios.</p>

    <h3>Diagnóstico</h3>
    <p>Las pruebas de detección directa e indirecta del HIV sirven, fundamentalmente, para diagnosticar si una persona se halla infectada por el virus (métodos serológicos) y, en caso afirmativo, cuál es la actividad replicativa del mismo (cuantificación de las copias de RNA-HIV-1/mL de plasma o carga vírica), que se emplea además como marcador pronóstico y de eficacia del tratamiento antirretroviral (secuenciación o genotipado HIV-1).</p>
    <ul>
      <li><strong>Pruebas más frecuentes:</strong> La detección en el suero de anticuerpos específicos (anticuerpos anti-HIV) por enzimoinmunoanálisis (EIA) o quimioluminiscencia (CLIA) son los métodos empleados con más frecuencia para el diagnóstico de la infección por el HIV.</li>
      <li><strong>Reactivos:</strong> Deben detectar anticuerpos frente al HIV-1 y HIV-2, y poseer una buena sensibilidad a los grupos y subtipos del HIV-1.</li>
      <li><strong>Pruebas de cuarta generación:</strong> Detectan anticuerpos y antígeno p24; son las que poseen una mayor sensibilidad y las más ampliamente utilizadas.</li>
      <li><strong>Confirmación:</strong> Los resultados positivos deben confirmarse mediante la técnica de Western blot (WB) o de inmunoanálisis en línea (LIA), que permiten una evaluación puntual de las especificidades de reactividad de anticuerpos frente a las distintas proteínas del virus, tanto de HIV-1 como de HIV-2.</li>
    </ul>

    <h4>Tamizaje: candidatos para realizar pruebas de detección del VIH</h4>
    <table>
      <thead>
        <tr>
          <th>Candidatos</th>
          <th>Frecuencia / momento de la prueba</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Personas con factores de riesgo</strong></td>
          <td>Detección anual. En hombres que mantienen relaciones sexuales con otros hombres de 13-24 años, realizar pruebas diagnósticas cada 3-6 meses.</td>
        </tr>
        <tr>
          <td><strong>Personas con exposición al VIH</strong></td>
          <td>Realizar detección después de la exposición de alto riesgo (por ejemplo, sexual o percutánea); prueba de seguimiento a los 4-6 meses.</td>
        </tr>
        <tr>
          <td><strong>Individuos que buscan detección de infecciones de transmisión sexual</strong></td>
          <td>Al momento de captarlos.</td>
        </tr>
        <tr>
          <td><strong>Personas que están considerando la profilaxis antirretroviral</strong></td>
          <td>Previa a la exposición y cada 3 meses a partir de entonces.</td>
        </tr>
        <tr>
          <td><strong>Individuos sanos de 13-75 años de edad</strong></td>
          <td>Por lo menos 1 vez.</td>
        </tr>
        <tr>
          <td><strong>Mujeres embarazadas</strong></td>
          <td>En cada embarazo; al momento de la primera valoración y antes de las 36 semanas de gestación.</td>
        </tr>
      </tbody>
    </table>

    <h4>Período de ventana</h4>
    <p>El período de ventana se define como el intervalo de tiempo que transcurre desde el momento de la infección por el VIH hasta que las pruebas de laboratorio son capaces de detectar marcadores del virus (antígenos o anticuerpos) con precisión. Durante esta fase, una persona puede tener un resultado falso negativo a pesar de estar infectada y tener una carga viral muy alta, lo que incrementa significativamente el riesgo de transmisión. La duración de este período varía estrictamente según la tecnología de la prueba utilizada:</p>
    <table>
      <thead>
        <tr>
          <th>Tipo de prueba</th>
          <th>Qué detecta</th>
          <th>Ventana</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Pruebas de ácido nucleico (NAT / carga viral)</strong></td>
          <td>ARN viral. Son las más precoces.</td>
          <td>10 a 33 días post-exposición</td>
        </tr>
        <tr>
          <td><strong>Pruebas de 4.ª generación (Duo/Combo)</strong></td>
          <td>Antígeno p24 y anticuerpos (IgG/IgM) de forma simultánea.</td>
          <td>18 a 45 días</td>
        </tr>
        <tr>
          <td><strong>Pruebas de 3.ª generación y rápidas</strong></td>
          <td>Únicamente anticuerpos, por lo que requieren más tiempo.</td>
          <td>Generalmente entre 23 y 90 días</td>
        </tr>
      </tbody>
    </table>
    <ul>
      <li><strong>Fase de eclipse:</strong> Son los primeros 10 días tras el contagio, durante los cuales ningún test actual puede detectar la infección.</li>
      <li><strong>Repetición del tamizaje:</strong> De acuerdo con los criterios de diagnóstico, si una prueba resulta negativa pero existe una exposición de alto riesgo reciente, se debe repetir el tamizaje al cumplirse los 3 meses (90 días) para obtener un resultado definitivo y descartar la infección por completo.</li>
    </ul>

    <h4>¿Qué hacer si hubo una exposición?</h4>
    <ol>
      <li>Tomar PEP si se está dentro de las primeras 72 horas del riesgo.</li>
      <li>Acudir al centro de salud o a un laboratorio privado para realizarse una prueba de VIH, respetando el período de ventana.</li>
    </ol>
    <p>Mientras se espera el período de ventana: usar protección en cada relación sexual y evitar donar sangre.</p>

    <h4>Algoritmo del diagnóstico serológico en el paciente con sospecha de infección por VIH</h4>
    <p>Cuando un paciente acude por primera vez a la consulta, el médico debe plantearse las siguientes preguntas: a) ¿está el paciente infectado por el HIV-1?; b) si lo está, ¿en qué estadio clínico se encuentra?, ¿qué medidas preventivas y terapéuticas se deben instaurar? y ¿cuál debe ser la frecuencia de los controles? El diagrama de flujo del informe se lee así:</p>
    <ol>
      <li><strong>Paciente con factores de riesgo para infección por VIH:</strong> Se realiza ELISA o prueba rápida para VIH.</li>
      <li><strong>Si la prueba es positiva:</strong> Se repite la prueba de ELISA. Si la nueva ELISA es positiva, se realiza la prueba confirmatoria de Western blot. Si la nueva ELISA es negativa, se repite la ELISA en tres meses o se valora una PCR cualitativa en primoinfección.</li>
      <li><strong>Si la prueba es negativa:</strong> Se considera repetir la prueba en tres meses. Si la nueva ELISA es positiva, se procede al Western blot; si es negativa, el paciente se considera sin infección por VIH, con recomendación de medidas preventivas, cuidados y vigilancia.</li>
      <li><strong>Resultado del Western blot:</strong> Si es positivo, se confirma el diagnóstico de infección por VIH. Si es negativo, se realiza una PCR cualitativa de VIH y una nueva ELISA: si es positiva, se diagnostica infección por VIH; si es negativa, el paciente queda sin infección por VIH, con medidas preventivas, cuidados y vigilancia.</li>
    </ol>

    <h3>Evaluación inicial del paciente con VIH</h3>
    <p>Si el paciente está infectado por el HIV-1 y no ha recibido tratamiento antirretroviral, debe realizarse una anamnesis, una exploración física y exámenes complementarios, con el fin de determinar:</p>
    <ol type="a">
      <li>El estadio clínico de la infección por el HIV-1.</li>
      <li>El estado inmunitario, por si debe iniciarse profilaxis primaria frente a determinadas infecciones oportunistas.</li>
      <li>La carga vírica en el plasma.</li>
      <li>Un estudio genotípico de resistencias, por si le han transmitido un HIV-1 con resistencias a los antirretrovirales.</li>
    </ol>
    <p><em>Dato clave:</em> En la actualidad, el tratamiento antirretroviral debe indicarse a todos los pacientes independientemente de la cifra de linfocitos T CD4+ y no debe demorarse más de 1 semana. Si el paciente ya está tomando tratamiento antirretroviral, se debe valorar su eficacia mediante una determinación de la carga vírica.</p>

    <h4>Evaluación y manejo del paciente con infección por VIH en el primer nivel de atención</h4>
    <ol>
      <li>Paciente con diagnóstico de infección por VIH.</li>
      <li>(Re)evaluación clínica completa.</li>
      <li><strong>¿Tiene síntomas o signos de enfermedad o infección oportunista asociada?</strong></li>
      <li><strong>Si la respuesta es sí:</strong> se valora si requiere hospitalización. Si la requiere, se refiere a una unidad de segundo o tercer nivel para diagnóstico y tratamiento definitivo. Si no la requiere, se solicitan estudios generales y se programa el envío al especialista para tratamiento definitivo y seguimiento.</li>
      <li><strong>Si la respuesta es no:</strong> se solicitan estudios generales y se programa el envío al especialista para tratamiento definitivo y seguimiento.</li>
    </ol>

    <h4>Objetivos de la anamnesis</h4>
    <ul>
      <li><strong>Fecha de la infección:</strong> Identificar la fecha aproximada de la infección (transfusión, cuadro clínico de seroconversión).</li>
      <li><strong>Conductas de riesgo:</strong> Conocer la conducta de riesgo del paciente (p. ej., drogadicción, homosexualidad) para identificar precozmente los procesos específicos asociados (p. ej., enfermedades de transmisión sexual o infección por virus de la hepatitis).</li>
      <li><strong>Persona fuente de la infección:</strong> Si se conoce a la persona que ha causado la infección (p. ej., pinchazo con una aguja del personal sanitario, pareja sexual), debe investigarse si recibía tratamiento antirretroviral, ya que puede haberse infectado por una cepa de HIV-1 resistente y ello puede cambiar el enfoque terapéutico.</li>
      <li><strong>Antecedentes epidemiológicos:</strong> Conocer el país de origen en los inmigrantes, las residencias previas y los viajes que ha efectuado, su profesión, sus aficiones, el tipo de alimentación y si tiene animales domésticos, con el fin de tener en cuenta los patógenos a que puede haber estado expuesto (p. ej., <em>Histoplasma</em>, <em>Strongyloides</em>, <em>Salmonella</em>, <em>T. gondii</em>) y de darle recomendaciones para evitarlos.</li>
      <li><strong>Vacunas e infecciones previas:</strong> Conocer las vacunaciones que ha recibido e infecciones que ha tenido el paciente desde su infancia, ya que permitirá identificar procesos (p. ej., TB, toxoplasmosis, virus herpéticos) que pueden reactivarse en la infección por el HIV-1 y, además, requerir profilaxis primaria.</li>
      <li><strong>Infecciones relacionadas con el VIH:</strong> Efectuar una anamnesis detallada para saber si el paciente ha tenido o tiene infecciones relacionadas con el HIV-1 (p. ej., muguet) o diagnósticas de sida (p. ej., efectuar test neuropsicológicos para el diagnóstico precoz de la demencia), con el fin de efectuar un diagnóstico precoz y conocer el estadio clínico.</li>
      <li><strong>Alergias:</strong> Saber si existen antecedentes de alergia a fármacos (ej. sulfamidas) que se utilizan con frecuencia.</li>
    </ul>

    <h3>Pruebas complementarias que deben efectuarse a un paciente infectado por el HIV-1</h3>
    <table>
      <thead>
        <tr>
          <th>Exámenes complementarios</th>
          <th>Primera visita</th>
          <th>Pacientes con TAR</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>Hemograma y fórmula leucocitaria</strong></td><td>Sí</td><td>6 meses</td></tr>
        <tr><td><strong>Recuento plaquetario</strong></td><td>Sí</td><td>6 meses</td></tr>
        <tr><td><strong>Bioquímica básica que incluya filtrado glomerular</strong></td><td>Sí</td><td>6 meses</td></tr>
        <tr><td><strong>Sedimento de orina, cociente proteína/creatinina y glucosuria (tira reactiva)</strong></td><td>Sí</td><td>Anual</td></tr>
        <tr><td><strong>Radiografía de tórax y ECG</strong></td><td>Sí</td><td>SP</td></tr>
        <tr><td><strong>PPD / pruebas de detección de interferón γ</strong></td><td>Sí</td><td>Anual</td></tr>
        <tr><td><strong>Serología: virus de la hepatitis A, B y C</strong></td><td>Sí</td><td>No</td></tr>
        <tr><td><strong>Serología: <em>Toxoplasma gondii</em></strong></td><td>Sí</td><td>SP</td></tr>
        <tr><td><strong>Serología: citomegalovirus</strong></td><td>Sí</td><td>SP</td></tr>
        <tr><td><strong>Serología: <em>Treponema pallidum</em></strong></td><td>Sí</td><td>SP</td></tr>
        <tr><td><strong>Anticuerpos (ELISA)</strong></td><td>Sí</td><td>No</td></tr>
        <tr><td><strong>Carga vírica de RNA HIV-1 en plasma</strong></td><td>Sí</td><td>6 meses</td></tr>
        <tr><td><strong>Genotipo de resistencias del HIV-1</strong></td><td>Sí</td><td>SP</td></tr>
        <tr><td><strong>Tropismo vírico</strong></td><td>No</td><td>SP</td></tr>
        <tr><td><strong>HLA-B*57:01</strong></td><td>No</td><td>SP</td></tr>
        <tr><td><strong>Subpoblaciones linfocitarias (CD4/CD8)</strong></td><td>Sí</td><td>6-12 meses</td></tr>
        <tr><td><strong>Densitometría (DEXA)</strong></td><td>Sí</td><td>SP</td></tr>
        <tr><td><strong>Examen de parásitos en las heces</strong></td><td>Sí</td><td>SP</td></tr>
        <tr><td><strong>Test neuropsicológicos</strong></td><td>Sí</td><td>SP</td></tr>
      </tbody>
    </table>
    <p>SP: se solicita solo si el cuadro clínico lo requiere.</p>

    <h4>Objetivos de los exámenes complementarios</h4>
    <ul>
      <li><strong>Confirmación diagnóstica:</strong> Ratificar la infección por VIH-1.</li>
      <li><strong>Analítica basal y cribado sistémico:</strong> Evaluar la función renal (filtrado glomerular, sedimento, cociente proteína/creatinina), el perfil lipídico, el ECG y la radiografía de tórax; además, detectar enfermedades asociadas o toxicidades previas al inicio del tratamiento antirretroviral (TARV).</li>
      <li><strong>Detección de coinfecciones y riesgos:</strong> Tuberculosis (prueba de tuberculina e interferón, Quantiferon/ELISPOT, para profilaxis con isoniazida); serologías obligatorias para Toxoplasma, CMV, sífilis y hepatitis (A, B, C y D); ITS subclínicas (descartar gonococo, micoplasma y <em>Chlamydia</em> en faringe, ano o vagina) y parásitos en heces.</li>
      <li><strong>Prevención por vacunación:</strong> Identificar candidatos a vacunas contra hepatitis A y B en pacientes seronegativos.</li>
      <li><strong>Salud neurológica:</strong> Evaluación neuropsicológica para detectar deterioro cognitivo-motor precoz.</li>
      <li><strong>Monitoreo inmunovirológico:</strong> Determinar el estado inmune (subpoblaciones de linfocitos CD4 y CD8) y medir la actividad del virus (carga viral en plasma).</li>
    </ul>

    <h3>Carga viral y recuento de CD4</h3>
    <ul>
      <li><strong>Recuento de linfocitos CD4+:</strong> El recuento absoluto y su porcentaje es el principal indicador del estado inmunológico del paciente con infección por el VIH. Se utiliza para estadificar la infección y evaluar la susceptibilidad a infecciones oportunistas.</li>
      <li><strong>Cuantificación del RNA del VIH en plasma:</strong> Es el indicador más importante de respuesta al tratamiento antirretroviral.</li>
      <li><strong>Objetivo de la supresión de la carga viral:</strong> Conseguir cifras inferiores a 20-50 copias/mL, ya que por debajo de ellas no se seleccionan mutaciones de resistencia y la duración de la respuesta virológica es mucho mayor que con cifras comprendidas entre 50 y 500 copias/mL.</li>
    </ul>

    <h3>Tratamiento antirretroviral</h3>
    <p>Los fármacos antirretrovirales (ARV) son medicamentos diseñados específicamente para interrumpir el ciclo de replicación de los retrovirus, principalmente el VIH. A diferencia de los antibióticos, que matan a las bacterias, los ARV no eliminan el virus del cuerpo, sino que lo mantienen bajo control.</p>
    <h4>Mecanismo de acción</h4>
    <p>Estos fármacos actúan bloqueando diferentes etapas del ciclo de vida del VIH. Al impedir que el virus se multiplique, se logra reducir la carga viral (cantidad de virus en sangre) hasta niveles indetectables. Para evitar que el virus genere resistencia, el tratamiento suele combinar fármacos de distintas familias (esto se conoce como TAR).</p>
    <p>Los fármacos antirretrovirales inhiben los pasos del ciclo de replicación del VIH:</p>
    <ul>
      <li><strong>Inhibidores nucleósidos de la transcriptasa reversa:</strong> Se fosforilan para convertirse en metabolitos activos que compiten para incorporarse en el ADN viral. Inhiben a la enzima transcriptasa reversa del VIH en forma competitiva y detienen la síntesis de las cadenas de ADN.</li>
      <li><strong>Inhibidores nucleótidos de la transcriptasa reversa:</strong> Inhiben a la enzima transcriptasa reversa del VIH en forma competitiva igual que los inhibidores nucleósidos, pero no requieren fosforilación inicial.</li>
      <li><strong>Inhibidores no nucleósidos de la transcriptasa reversa:</strong> Se unen en forma directa a la enzima transcriptasa reversa.</li>
      <li><strong>Inhibidores de la proteasa:</strong> Inhiben a la enzima proteasa viral, que es crucial para la maduración de los viriones inmaduros del VIH tras su desprendimiento de las células huésped.</li>
      <li><strong>Inhibidores de la entrada (de la fusión):</strong> Interfieren sobre la unión del VIH a los receptores CD4+ y a los correceptores de quimiocinas, lo que resulta necesario para que el VIH ingrese en las células. Por ejemplo, los inhibidores de CCR-5 bloquean al receptor de CCR-5.</li>
      <li><strong>Inhibidores posadherencia:</strong> Se unen al receptor CD4 y evitan que el VIH (que también se une al receptor CD4) ingrese a la célula.</li>
      <li><strong>Inhibidores de la transferencia de las cadenas de integrasa:</strong> Evitan que el ADN del VIH se integre en el ADN humano.</li>
      <li><strong>Inhibidores de la unión:</strong> Se fijan directamente a la glucoproteína 120 de la envoltura viral (gp120), cerca del sitio de unión a CD4+, lo que bloquea el cambio conformacional necesario para la interacción inicial entre el virus y los receptores de superficie en las células CD4 y, por lo tanto, impide la unión y la entrada en las células T del huésped y en otras células inmunitarias.</li>
      <li><strong>Inhibidores de la cápside:</strong> Interfieren con la cubierta proteica (cápside del VIH) que protege el material genético del VIH y las enzimas necesarias para la replicación.</li>
    </ul>
    <h4>Etapa del ciclo que bloquea cada familia (según el esquema del informe)</h4>
    <table>
      <thead>
        <tr>
          <th>Etapa del ciclo en el linfocito T CD4+</th>
          <th>Inhibidores que actúan en ella</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Fijación y unión al receptor</strong></td>
          <td>Inhibidores de la fijación a CD4 y de los receptores de quimiocinas</td>
        </tr>
        <tr>
          <td><strong>Penetración y fusión</strong></td>
          <td>Inhibidores de la penetración y de la fusión</td>
        </tr>
        <tr>
          <td><strong>Retrotranscripción (ARN a ADN)</strong></td>
          <td>Inhibidores de la transcriptasa inversa del VIH, nucleósidos y no nucleósidos</td>
        </tr>
        <tr>
          <td><strong>Integración en el ADN de la célula</strong></td>
          <td>Inhibidores de la integrasa del VIH</td>
        </tr>
        <tr>
          <td><strong>Gemación y maduración</strong></td>
          <td>Inhibidores de la proteasa del VIH</td>
        </tr>
      </tbody>
    </table>

    <h4>Regímenes antirretrovirales</h4>
    <p>A menudo se requieren combinaciones de 2, 3 o 4 fármacos de diferentes clases para suprimir completamente la replicación del VIH. Los fármacos específicos se eligen basándose en:</p>
    <ul>
      <li>Efectos adversos anticipados.</li>
      <li>Simplicidad del régimen.</li>
      <li>Condiciones concomitantes (ej. disfunción hepática o renal).</li>
      <li>Otros medicamentos que se toman (para evitar interacciones con otros medicamentos).</li>
    </ul>
    <table>
      <thead>
        <tr>
          <th>Clase de fármaco</th>
          <th>Mecanismo de acción</th>
          <th>Presentaciones comunes y dosis</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Inhibidores de la transcriptasa reversa nucleósidos/nucleótidos (ITRN)</strong></td>
          <td>Bloquean la elongación de la cadena de ADN viral al competir con los nucleósidos naturales.</td>
          <td>Tenofovir (TDF) 300 mg/día<br>Emtricitabina (FTC) 200 mg/día<br>Abacavir (ABC) 600 mg/día<br>Lamivudina (3TC) 300 mg/día</td>
        </tr>
        <tr>
          <td><strong>Inhibidores de la transcriptasa reversa no nucleósidos (ITRNN)</strong></td>
          <td>Se unen directamente a la enzima transcriptasa reversa, causando un cambio conformacional que la inactiva.</td>
          <td>Efavirenz (EFV) 600 mg/día (generalmente nocturno)<br>Rilpivirina (RPV) 25 mg/día</td>
        </tr>
        <tr>
          <td><strong>Inhibidores de la integrasa (INSTI)</strong></td>
          <td>Impiden la inserción del ADN proviral en el genoma de la célula huésped.</td>
          <td>Dolutegravir (DTG) 50 mg/día<br>Raltegravir (RAL) 400 mg c/12 h</td>
        </tr>
        <tr>
          <td><strong>Inhibidores de la entrada y fusión</strong></td>
          <td>Evitan que el virus se una o fusione con la membrana de la célula T CD4+.</td>
          <td>Maraviroc (MVC) 150-600 mg c/12 h<br>Enfuvirtida (T-20) 90 mg c/12 h (subcutánea)</td>
        </tr>
        <tr>
          <td><strong>Inhibidores de la proteasa (IP)</strong></td>
          <td>Bloquean la maduración del virus al impedir el corte de las proteínas virales.</td>
          <td>Darunavir (DRV) 800 mg/día (potenciado con ritonavir)<br>Atazanavir (ATV) 300 mg/día (potenciado con ritonavir)</td>
        </tr>
      </tbody>
    </table>

    <h4>Regímenes de tratamiento estándar</h4>
    <p>La terapia inicial preferida generalmente consiste en 2 ITRN combinados con un tercer fármaco de una clase diferente (preferiblemente un INSTI, por su alta barrera genética y menos efectos secundarios).</p>
    <ul>
      <li><strong>Esquema moderno:</strong> Tenofovir + Lamivudina (o Emtricitabina) + Dolutegravir.</li>
      <li><strong>Esquema alternativo:</strong> Tenofovir + Emtricitabina + Efavirenz.</li>
    </ul>

    <h4>¿Cuándo iniciar el tratamiento antirretroviral?</h4>
    <p>El TAR para la infección por el VIH ha de instaurarse lo antes posible. Extensos estudios aleatorizados, realizados en países tanto desarrollados como en desarrollo, han constatado una sistemática disminución de la progresión clínica en las personas en las que el TAR se instauraba de inmediato, en comparación con la registrada en los que el tratamiento se retrasaba, con independencia de su recuento de linfocitos CD4.</p>
    <p>Además, actualmente está sólidamente confirmado que el TAR en infectados por el VIH con supresión de la viremia reduce el riesgo de transmisión a otras personas en más del 90 %.</p>
    <p><strong>Objetivos del TAR:</strong></p>
    <ul>
      <li>Suprimir la replicación viral.</li>
      <li>Evitar la aparición de cepas virales resistentes a fármacos.</li>
      <li>Estimular las respuestas inmunológicas.</li>
      <li>Reducir el número de episodios clínicos.</li>
      <li>Prolongar la vida con buen estado de salud.</li>
    </ul>

    <h4>Seguimiento</h4>
    <p>La cuantificación de la carga viral (CV) debe realizarse:</p>
    <ul>
      <li>Antes del inicio del tratamiento ARV (basal).</li>
      <li>Para evaluar la eficacia virológica del tratamiento ARV.</li>
      <li>Para la toma de decisiones terapéuticas de acuerdo con el resultado de la CV, y confirmar con una segunda determinación.</li>
    </ul>
    <p>Para el inicio o cambio de TAR, debe solicitarse la cuantificación de la carga viral basal, que deberá ser evaluada a las 4 semanas después del inicio, máximo 8 semanas, a fin de determinar la respuesta al tratamiento. En pacientes estables con TAR y CV no detectable, el control de la CV puede realizarse cada 6 meses, de acuerdo con su condición clínica.</p>

    <h3>Tratamiento antirretroviral en Venezuela</h3>
    <p>El manejo del VIH en Venezuela se rige por las pautas nacionales del Ministerio del Poder Popular para la Salud (MPPS), adaptadas progresivamente a las recomendaciones de la OPS/OMS.</p>
    <h4>Regímenes vigentes en el país</h4>
    <p>Actualmente, el Programa Nacional de VIH/Sida, adscrito al viceministerio mencionado y perteneciente al MPPS, dispone gratuitamente de los medicamentos de alto costo llamados Acriptega, tratamiento antirretroviral continuo para los pacientes que viven con el Virus de la Inmunodeficiencia Humana (VIH). Hace entrega de los tratamientos de forma trimestral o semestral, dependiendo de la distancia y ubicación del paciente y su farmacia de alto costo disponible.</p>
    <ul>
      <li><strong>Acriptega:</strong> Tenofovir (TDF) 300 mg + Lamivudina (3TC) 300 mg + Dolutegravir (DTG) 50 mg, en una coformulación de una sola tableta diaria que mejora la adherencia y tiene un perfil de toxicidad bajo en comparación con esquemas anteriores basados en Efavirenz o Zidovudina. En la imagen del informe se observa la presentación comercial: frasco de 30 tabletas de Dolutegravir/Lamivudina/Tenofovir Disoproxil Fumarato, 50 mg/300 mg/300 mg, del laboratorio Mylan.</li>
      <li><strong>Segunda línea o rescate:</strong> Se suelen utilizar combinaciones que incluyen inhibidores de la proteasa (como Darunavir o el remanente de Lopinavir/Ritonavir), aunque su disponibilidad es más limitada.</li>
      <li><strong>Venta y distribución:</strong> Los medicamentos antirretrovirales no se venden legalmente en farmacias comerciales. El Estado es el responsable exclusivo de la compra y distribución gratuita de estos fármacos a través del Programa Nacional de VIH/Sida e Infecciones de Transmisión Sexual.</li>
      <li><strong>Mercado privado:</strong> La disponibilidad es prácticamente inexistente o extremadamente costosa, limitándose a importaciones puntuales por farmacias especializadas (como BADAN), pero no es la vía habitual de tratamiento.</li>
    </ul>
    <h4>Acceso al medicamento para el paciente</h4>
    <p>Para que un paciente obtenga su medicación en Venezuela, debe cumplir con los siguientes pasos:</p>
    <ol>
      <li><strong>Diagnóstico y registro:</strong> El paciente debe acudir a una consulta de infectología en un hospital público (como el Hospital Universitario de Caracas, el J.M. de los Ríos para pediatría, o centros regionales).</li>
      <li><strong>Apertura de expediente:</strong> Presentar los exámenes confirmatorios (Western blot o prueba rápida confirmada) y las pruebas basales.</li>
      <li><strong>Ficha de registro nacional:</strong> El infectólogo llena una ficha para el Programa Nacional de VIH/SIDA e infecciones de transmisión sexual, donde se especifica el esquema asignado.</li>
      <li><strong>Retiro de medicación:</strong> El paciente retira mensualmente (o según disponibilidad, a veces trimestralmente) el fármaco en la farmacia de la coordinación regional de salud correspondiente a su estado o en la farmacia del hospital donde es controlado.</li>
    </ol>
    <p>En Venezuela, hay aproximadamente 100.000 personas viviendo con VIH, de las cuales más de 74.000 están recibiendo tratamiento (reporte ONUSIDA Venezuela 12/2025). Aunque el suministro de medicamentos antirretrovirales ha mejorado significativamente gracias a la ayuda internacional, el acceso a pruebas de laboratorio para la carga viral y el diagnóstico sigue siendo limitado para la población de bajos recursos.</p>

    <h3>Prevención</h3>
    <p>Ante la ausencia de una vacuna, la prevención se fundamenta en evitar la exposición y reducir la transmisibilidad. Las estrategias se dividen en:</p>
    <ul>
      <li><strong>Barreras físicas y conductuales:</strong> Uso sistemático del preservativo y programas de reducción de daños para usuarios de drogas inyectables (no compartir agujas ni jeringas).</li>
      <li><strong>Seguridad hematológica:</strong> Cribado riguroso en donantes de sangre, órganos y tejidos.</li>
      <li><strong>Medidas biológicas:</strong> Tratamiento de úlceras genitales (que facilitan la entrada del virus), circuncisión masculina voluntaria y, fundamentalmente, el Tratamiento como Prevención (TasP): alcanzar una carga viral indetectable en personas con VIH para eliminar el riesgo de transmisión.</li>
    </ul>

    <h4>Prevención de la transmisión vertical (embarazo)</h4>
    <p>El objetivo es reducir la tasa de transmisión materno-fetal del 10 %-30 % (sin intervención) a menos del 1 %. Se recomienda iniciar o continuar la terapia antirretroviral triple de forma inmediata en la gestante. El esquema preferido actual (OMS) es la combinación de Tenofovir (TDF) + Emtricitabina (FTC) [o Lamivudina (3TC)] + Dolutegravir (DTG).</p>
    <ul>
      <li><strong>Parto y lactancia:</strong> Si la carga viral es detectable al final del embarazo, se indica cesárea electiva. En países desarrollados, se recomienda evitar la lactancia materna para eliminar el riesgo residual de transmisión.</li>
      <li><strong>Profilaxis neonatal:</strong> El recién nacido debe recibir tratamiento preventivo durante las primeras semanas (generalmente con Zidovudina [AZT]).</li>
      <li><strong>Fármacos que se deben evitar:</strong> Los fármacos obsoletos o de alta toxicidad fetal, como la combinación d4T + ddI.</li>
    </ul>

    <h4>Profilaxis post-exposición (PEP)</h4>
    <p>Indicada tras un contacto accidental (ocupacional o sexual) con fluidos contaminados. Su eficacia es máxima si se inicia en las primeras horas, con un límite de 72 horas post-exposición.</p>
    <ul>
      <li><strong>Esquema terapéutico:</strong> Se administra un régimen triple estándar por un período de 28 días (4 semanas).</li>
      <li><strong>Pauta preferida:</strong> Tenofovir (TDF) + Emtricitabina (FTC) combinados con un inhibidor de la integrasa como Dolutegravir (DTG) o Raltegravir (RAL).</li>
    </ul>

    <h4>Profilaxis pre-exposición (PrEP)</h4>
    <p>Es el uso de antirretrovirales en personas con seronegatividad confirmada pero con alto riesgo de adquisición del VIH (incidencia mayor al 3 %). El esquema de fármacos puede ser:</p>
    <ul>
      <li><strong>Oral diaria o «a demanda» (2-1-1):</strong> Se utiliza la combinación de Tenofovir Disoproxil Fumarato (TDF) o Tenofovir Alafenamida (TAF) + Emtricitabina (FTC).</li>
      <li><strong>Inyectable de larga duración:</strong> Administración intramuscular de Cabotegravir (CAB-LA) cada 2 meses, que ha demostrado una eficacia superior a la pauta oral en términos de adherencia.</li>
    </ul>
    <p><em>Dato clave:</em> La PrEP es altamente eficaz para prevenir el VIH, pero no protege contra otras infecciones de transmisión sexual (sífilis, gonorrea, clamidia).</p>

    <h3>Coordinaciones regionales de VIH/sida</h3>
    <p>Siempre que requieras apoyo puedes acudir a la Coordinación Regional en tu estado. Allí te podrán orientar sobre los centros de atención disponibles, los pasos a seguir para inscribirte en el Programa Nacional VIH/SIDA e ITS y/o la administración de tu tratamiento antirretroviral.</p>
    <table>
      <thead>
        <tr>
          <th>Estado</th>
          <th>Dirección de la coordinación regional</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>Amazonas</strong></td><td>Av. Orinoco, vía Aeropuerto, Sector Los Lirios, antigua sede de Malariología.</td></tr>
        <tr><td><strong>Anzoátegui</strong></td><td>Final Av. Cayaurima, Dirección General de Salud Pública (antigua Malariología), al lado de la Proveeduría Regional. Barrio 29 de Marzo, Barcelona.</td></tr>
        <tr><td><strong>Apure</strong></td><td>Calle Muñoz, cruce con Palo Fuerte, N174, San Fernando de Apure.</td></tr>
        <tr><td><strong>Aragua</strong></td><td>Av. Las Delicias, Urb. Andrés Bello, frente al Círculo Militar, Maracay.</td></tr>
        <tr><td><strong>Barinas</strong></td><td>Calle Mérida con Av. San Luis, antigua sede de Sanidad, Edif. Dirección Estadal de Salud del Edo. Barinas.</td></tr>
        <tr><td><strong>Bolívar</strong></td><td>Av. Germania, Parroquia Catedral, Ciudad Bolívar.</td></tr>
        <tr><td><strong>Carabobo</strong></td><td>Colonia Psiquiátrica de Bárbula, 1.er piso de la Emergencia Psiquiátrica del Hospital Psiquiátrico Dr. José Ortega Durán.</td></tr>
        <tr><td><strong>Cojedes</strong></td><td>Av. Rómulo Gallegos, vía Las Vegas, Sector Limoncito, Región XXII de Malariología, San Carlos.</td></tr>
        <tr><td><strong>Delta Amacuro</strong></td><td>Calle 2 La Fundación, Urb. Delfín Mendoza, detrás del Cuerpo de Bomberos, Tucupita.</td></tr>
        <tr><td><strong>Distrito Capital</strong></td><td>Av. San Martín, Sector Artigas, Edificio de la Dirección Regional de Salud del Distrito Capital, Piso 2, Caracas.</td></tr>
        <tr><td><strong>Falcón</strong></td><td>Av. El Tenis con Av. Santa Rosa, Edif. Salud Mental, PB, Oficina Nro. 01, Coro.</td></tr>
        <tr><td><strong>Guárico</strong></td><td>Av. Luis Aparicio, antigua sede de Malariología, diagonal al Estadio Pancho «Pepe» Croquer, San Juan de los Morros.</td></tr>
        <tr><td><strong>La Guaira</strong></td><td>Av. Soublette, frente a la Plaza Bolívar de La Guaira, Edif. Sanidad, Piso 1, Oficina VIH.</td></tr>
        <tr><td><strong>Lara</strong></td><td>Carrera 15, entre Calles 31 y 32, Barquisimeto.</td></tr>
        <tr><td><strong>Mérida</strong></td><td>Av. 16 de Septiembre, Sector Campo de Oro, Instituto Autónomo Hospital ULA, Mérida.</td></tr>
        <tr><td><strong>Miranda</strong></td><td>Av. Víctor Baptista, antigua sede del Padre Cabrera, Los Teques.</td></tr>
        <tr><td><strong>Monagas</strong></td><td>Av. Bicentenario, diagonal a la Plaza El Indio, Maturín.</td></tr>
        <tr><td><strong>Nueva Esparta</strong></td><td>Av. 4 de Mayo, con calle San Rafael, Hospital Luis Ortega, PB.</td></tr>
        <tr><td><strong>Portuguesa</strong></td><td>Barrio Curazao, Carrera 3, entre calle 8 y 10, frente a la oficina de Domesa, Guanare.</td></tr>
        <tr><td><strong>Sucre</strong></td><td>Solarium del Hospital Antonio Patricio de Alcalá, Calle Bolívar, Cumaná.</td></tr>
        <tr><td><strong>Táchira</strong></td><td>Quinta avenida entre calles 14 y 15, Centro, cerca del Banco Provincial, San Cristóbal.</td></tr>
        <tr><td><strong>Trujillo</strong></td><td>Asic. Trujillo, Av. Mendoza, frente al Hospital José Gregorio Hernández.</td></tr>
        <tr><td><strong>Yaracuy</strong></td><td>Sector Zumuco, calle 8, entre Av. 10 y 11, frente a la Comandancia General de la Policía del Estado Yaracuy, diagonal a la Circunscripción Militar, San Felipe.</td></tr>
        <tr><td><strong>Zulia</strong></td><td>Ambulatorio Urbano III Dr. Francisco Gómez Padrón, Sector Tránsito, antigua Unidad Sanitaria, Nivel Sótano, Maracaibo.</td></tr>
      </tbody>
    </table>
  `
},

'mi-11': {
  title: 'Tuberculosis (2026)',
  html: `
    <h2>Tuberculosis</h2>
    <p>Es una enfermedad infectocontagiosa crónica causada principalmente por el bacilo <i><b>Mycobacterium tuberculosis</b></i> (y en menor proporción por otras especies del complejo <i>Mycobacterium tuberculosis</i>, como <i>Mycobacterium bovis</i> [<i>M. bovis</i>] o <i>Mycobacterium africanum</i> [<i>M. africanum</i>]), que afecta con mayor frecuencia al parénquima pulmonar, aunque puede comprometer cualquier órgano mediante diseminación linfohematógena o por contigüidad. Se caracteriza por una respuesta inmunológica celular que origina granulomas con necrosis caseosa central y tiene la capacidad de permanecer en estado de latencia durante años antes de reactivarse.</p>

    <h2>Etiología y transmisión</h2>
    <p><i>Mycobacterium tuberculosis</i> (<i>M. tuberculosis</i>) es un bacilo aeróbico estricto, inmóvil, no esporulado y de crecimiento lento (tiempo de generación de 15–20 horas), cuya pared celular rica en ácidos micólicos le confiere la propiedad de ser <b>ácido-alcohol resistente (BAAR)</b>. Los seres humanos constituyen el único reservorio relevante para <i>Mycobacterium tuberculosis</i> (<i>M. tuberculosis</i>) (mientras que el ganado bovino lo es para <i>Mycobacterium bovis</i> [<i>M. bovis</i>]).</p>
    <table>
      <thead>
        <tr>
          <th>Mecanismo de transmisión</th>
          <th>Descripción y características clave</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Vía aérea (principal)</b></td>
          <td>Inhalación de microgotas aerosolizadas (núcleos goticulares de Wells de 1–5 μm) expulsadas al toser, estornudar o hablar por pacientes con <b>tuberculosis pulmonar o laríngea activa</b>. Los pacientes con baciloscopia positiva o lesiones cavitadas son los más contagiosos.</td>
        </tr>
        <tr>
          <td><b>Vía digestiva</b></td>
          <td>Ingestión de leche o productos lácteos no pasteurizados contaminados con <i>Mycobacterium bovis</i> (<i>M. bovis</i>) (actualmente rara en países con control sanitario).</td>
        </tr>
        <tr>
          <td><b>Otras vías (excepcionales)</b></td>
          <td>Inoculación cutánea directa (accidental en personal de laboratorio o autopsias) y vía transplacentaria o por aspiración de líquido amniótico infectado (tuberculosis congénita).</td>
        </tr>
      </tbody>
    </table>

    <h2>Fisiopatología e histopatología</h2>
    <p>Al ser inhalados, los bacilos que alcanzan los alvéolos son fagocitados por los <b>macrófagos alveolares</b>. Si la carga bacilar es baja y la inmunidad innata logra destruirlos, la infección aborta; de lo contrario, el bacilo inhibe la fusión fagosoma-lisosoma y se multiplica intracelularmente, diseminándose hacia los ganglios linfáticos hiliares y mediastínicos (conformando el <b>complejo primario de Ghon</b>).</p>
    <p><b>Respuesta inmunitaria y formación del granuloma:</b> Entre 2 y 8 semanas después de la infección se desarrolla la inmunidad mediada por células (linfocitos T CD4+ de perfil <b>T cooperador tipo 1 [Th1]</b>), que secretan <b>interferón gamma (IFN-γ)</b> para activar los macrófagos y <b>factor de necrosis tumoral alfa (TNF-α)</b> para reclutar monocitos. Estos se diferencian en células epitelioides y <b>células gigantes multinucleadas de Langhans</b>, rodeadas por un anillo de linfocitos y fibroblastos, formando el <b>granuloma tuberculoso</b>. En su centro aparece la <b>necrosis caseosa</b> (ambiente hipóxico y ácido que frena la replicación bacilar).</p>
    <p><b>Evolución de la infección:</b></p>
    <ul>
      <li><b>Curación o infección tuberculosa latente (ITL):</b> En el <b>90% de los inmunocompetentes</b>, el granuloma se fibrosa y calcifica (complejo de Ranke), conteniendo bacilos viables en estado latente sin síntomas ni contagiosidad.</li>
      <li><b>Tuberculosis primaria progresiva:</b> Ocurre en el 5% inicial (frecuente en niños pequeños o inmunodeprimidos como pacientes con virus de la inmunodeficiencia humana [VIH]), cuando la respuesta celular no logra contener el foco primario y se produce neumonía caseosa, cavitación temprana o diseminación miliar.</li>
      <li><b>Reactivación endógena (tuberculosis [TB] posprimaria o del adulto):</b> Ocurre en el 5% restante a lo largo de la vida cuando cae la inmunidad celular (virus de la inmunodeficiencia humana [VIH], desnutrición, diabetes, terapias anti-factor de necrosis tumoral [anti-TNF], corticosteroides), reactivándose focos latentes típicamente en los <b>segmentos apicales y posteriores de los lóbulos superiores</b> (zonas de mayor relación ventilación/perfusión y tensión de oxígeno).</li>
    </ul>

    <h2>Manifestaciones clínicas</h2>
    <p>Las manifestaciones clínicas de la tuberculosis se presentan según su localización anatómica y forma evolutiva:</p>
    <ul>
      <li><b>Tuberculosis (TB) pulmonar posprimaria (del adulto):</b> Se manifiesta con síntomas constitucionales como fiebre vespertina de bajo grado, sudoración nocturna profusa, astenia, hiporexia y pérdida de peso. A nivel respiratorio destaca la tos persistente de dos semanas o más (criterio clásico de sintomático respiratorio), que inicia seca y luego se vuelve productiva con expectoración mucopurulenta o hemoptisis (por erosión vascular o ruptura de aneurismas de Rasmussen en las cavernas), acompañada de disnea y dolor torácico pleurítico.</li>
      <li><b>Tuberculosis (TB) pleural:</b> Provoca un derrame pleural exudativo unilateral de predominio linfocítico, cursando con fiebre, dolor pleurítico y tos seca secundaria a una reacción de hipersensibilidad tardía por rotura de un foco subpleural.</li>
      <li><b>Tuberculosis (TB) ganglionar (escrófula):</b> Es la forma extrapulmonar más común en inmunocompetentes (predominio cervical y supraclavicular) y se presenta con adenopatías indoloras de crecimiento lento que tienden a confluir, fluctuar y fistulizar hacia la piel.</li>
      <li><b>Tuberculosis (TB) miliar o diseminada:</b> Propia de inmunodeprimidos y lactantes por diseminación hematógena masiva; cursa con fiebre prolongada de origen desconocido, hepatoesplenomegalia, pancitopenia y un patrón radiológico micronodular difuso ("en grano de mijo").</li>
      <li><b>Tuberculosis (TB) del sistema nervioso central (SNC):</b> La meningitis tuberculosa afecta preferentemente la base del cráneo, originando parálisis de pares craneales, hidrocefalia y vasculitis con infartos cerebrales; también pueden formarse tuberculomas intracraneales.</li>
      <li><b>Otras formas extrapulmonares:</b> En la afectación osteoarticular destaca la espondilitis tuberculosa o mal de Pott (dolor y deformidad en columna dorsal baja y lumbar); en la genitourinaria aparece piuria estéril con hematuria microscópica y estenosis ureteral; y en la pericárdica o peritoneal se desarrolla pericarditis constrictiva crónica y ascitis exudativa respectivamente.</li>
    </ul>

    <h2>Diagnóstico</h2>
    <p>Las directrices vigentes de la Organización Mundial de la Salud (OMS) (actualización 2026) establecen las pruebas moleculares rápidas (mWRD/NAAT) como prueba diagnóstica inicial obligatoria en toda persona con sospecha de tuberculosis, relegando la baciloscopia al seguimiento del tratamiento cuando no se dispone de métodos moleculares.</p>
    <ul>
      <li><b>Pruebas moleculares rápidas (Xpert MTB/RIF Ultra, Truenat):</b> Son el estándar diagnóstico inicial según la Organización Mundial de la Salud (OMS) (2026) por su alta sensibilidad (detectan desde 15–16 bacilos/mL) y rapidez (resultados en menos de dos horas). Se toma <b>una sola muestra inicial</b> de esputo (o muestra extrapulmonar como líquido cefalorraquídeo [LCR] o aspirado ganglionar); en pacientes que no expectoran, la actualización de 2026 avala tomar un <b>frotis lingual</b> (frotando un hisopo estéril sobre el dorso de la lengua por 30 segundos en ayuno breve). En el laboratorio, la muestra se fluidifica con un reactivo bactericida y se introduce en un cartucho automatizado de <b>reacción en cadena de la polimerasa (PCR) en tiempo real</b>, donde por ultrasonido se extrae el ácido desoxirribonucleico (ADN) del bacilo y se amplifican secuencias específicas de <i>Mycobacterium tuberculosis</i> junto con el gen <i><b>rpoB</b></i>, confirmando en un solo paso la presencia del microorganismo y si existe resistencia a la rifampicina.</li>
      <li><b>Baciloscopia (tinción de Ziehl-Neelsen o auramina-rodamina):</b> Permite visualizar bacilos ácido-alcohol resistentes (BAAR) de forma rápida. Aunque posee una alta especificidad, su sensibilidad es baja porque requiere una carga de entre 5.000 y 10.000 bacilos/mL para resultar positiva, por lo que actualmente se reserva principalmente para monitorizar la negativización del esputo durante el seguimiento terapéutico.</li>
      <li><b>Cultivo micobacteriano:</b> Representa el estándar de oro diagnóstico al permitir confirmar los casos paucibacilares y realizar pruebas completas de sensibilidad fenotípica a los fármacos antituberculosos. Puede realizarse en medios sólidos como Löwenstein-Jensen, cuyo crecimiento tarda entre 4 y 8 semanas, o en medios líquidos automatizados como tubo indicador de crecimiento micobacteriano (MGIT), que arrojan resultados en 10 a 14 días.</li>
      <li><b>Estudios de imagen (radiografía y tomografía computarizada [TC] de tórax):</b> Son herramientas fundamentales para orientar la sospecha y evaluar la extensión parenquimatosa. En la tuberculosis primaria predominan las adenopatías hiliares o mediastínicas, la consolidación basal o media y el derrame pleural, mientras que en la tuberculosis de reactivación destacan los infiltrados fibrocaseosos y las cavitaciones localizadas típicamente en los segmentos apicales y posteriores de los lóbulos superiores (o en los segmentos apicales de los lóbulos inferiores).</li>
      <li><b>Diagnóstico de infección tuberculosa latente (PPD e IGRA):</b> Tanto la prueba de la tuberculina (intradermorreacción de Mantoux o derivado proteico purificado [PPD]) como los ensayos de liberación de interferón gamma en sangre (IGRA, como QuantiFERON o T-SPOT.TB, que son más específicos por no presentar falsos positivos tras la vacunación con bacilo de Calmette-Guérin [BCG]) únicamente demuestran sensibilización inmunitaria frente al bacilo, por lo que no permiten distinguir entre una infección latente y una enfermedad activa.</li>
    </ul>

    <h2>Tratamiento</h2>
    <p>Las guías de la Organización Mundial de la Salud (OMS) actualizadas en 2026 consolidan regímenes acortados totalmente orales de 4 meses para la enfermedad sensible y de 6 meses para la multidrogorresistente (eliminando los esquemas prolongados de 18–24 meses y los fármacos inyectables).</p>
    <ul>
      <li><b>Tuberculosis (TB) pulmonar sensible en adultos y adolescentes (≥12 años):</b> El esquema acortado preferente de <b>4 meses (2HPZM / 2HPM)</b> consiste en 2 meses de fase intensiva con <b>isoniazida (H), rifapentina (P), pirazinamida (Z) y moxifloxacino (M)</b>, seguidos de 2 meses de fase de continuación con <b>isoniazida, rifapentina y moxifloxacino</b>. Como alternativa operativa y esquema estándar en programas nacionales donde no hay disponibilidad de rifapentina o en formas extrapulmonares graves como la meníngea u osteoarticular (donde se prolonga a 9–12 meses), se mantiene el <b>esquema clásico de 6 meses (2HRZE / 4HR)</b>: 2 meses de <b>isoniazida, rifampicina, pirazinamida y etambutol (E)</b>, seguidos de 4 meses de <b>isoniazida y rifampicina</b>.</li>
      <li><b>Tuberculosis (TB) sensible no grave en niños (3 meses a 16 años):</b> Se indica el esquema acortado de <b>4 meses (2HRZE / 2HR)</b>, compuesto por 2 meses de <b>isoniazida, rifampicina, pirazinamida y etambutol (E)</b> (o 2HRZ sin etambutol según resistencia local), seguidos de 2 meses de <b>isoniazida y rifampicina</b>. Aplica para tuberculosis ganglionar periférica o pulmonar no cavitada sin obstrucción ganglionar intratorácica; en formas graves infantiles se mantiene el esquema de 6 meses.</li>
      <li><b>Tuberculosis (TB) multidrogorresistente (MDR / RR-TB sensible a fluoroquinolonas):</b> Se emplea el esquema totalmente oral <b>BPaLM de 6 meses (bedaquilina, pretomanid, linezolid y moxifloxacino)</b> para pacientes ≥14 años, incluida la tuberculosis (TB) extrapulmonar excepto afectación del sistema nervioso central (SNC), miliar u osteoarticular. Este régimen reemplaza los antiguos esquemas con inyectables como amikacina o kanamicina, hoy proscritos por su alta ototoxicidad y nefrotoxicidad.</li>
      <li><b>Tuberculosis (TB) pre-XDR (MDR con resistencia a fluoroquinolonas):</b> Se administra el esquema totalmente oral <b>BPaL de 6 meses</b> (bedaquilina, pretomanid y linezolid, omitiendo moxifloxacino), añadiendo clofazimina (<b>BPaLC</b>) en formas extensas o graves. Requiere vigilancia estrecha de mielosupresión y neuropatía periférica por linezolid, así como prolongación del intervalo QT por bedaquilina.</li>
    </ul>
    <table>
      <thead>
        <tr>
          <th>Fármaco</th>
          <th>Vía</th>
          <th>Dosis (adultos)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Isoniazida (H)</b></td>
          <td>Oral, intravenosa (i.v.), intramuscular (i.m.)</td>
          <td>5 mg/kg/día (máx. 300 mg)<br>15 mg/kg en dosis elevadas</td>
        </tr>
        <tr>
          <td><b>Rifampicina (R)</b></td>
          <td>Oral, intravenosa (i.v.)</td>
          <td>10 mg/kg/día (máx. 600 mg)</td>
        </tr>
        <tr>
          <td><b>Rifapentina (P)</b></td>
          <td>Oral</td>
          <td>1.200 mg/día (en esquema acortado de 4 meses)<br>900 mg/semana (en profilaxis 3HP)</td>
        </tr>
        <tr>
          <td><b>Pirazinamida (Z)</b></td>
          <td>Oral</td>
          <td>25–30 mg/kg/día (máx. 2.000 mg)</td>
        </tr>
        <tr>
          <td><b>Etambutol (E)</b></td>
          <td>Oral</td>
          <td>15–25 mg/kg/día (máx. 1.600 mg; 15 mg/kg en continuación)</td>
        </tr>
        <tr>
          <td><b>Moxifloxacino (M)</b></td>
          <td>Oral, intravenosa (i.v.)</td>
          <td>400 mg/día (en esquemas acortados)</td>
        </tr>
        <tr>
          <td><b>Bedaquilina (B)</b></td>
          <td>Oral</td>
          <td>400 mg/día por 2 semanas, luego 200 mg 3 veces/semana hasta completar 6 meses</td>
        </tr>
        <tr>
          <td><b>Pretomanid (Pa)</b></td>
          <td>Oral</td>
          <td>200 mg/día (durante 6 meses en BPaLM / BPaL)</td>
        </tr>
        <tr>
          <td><b>Linezolid (L)</b></td>
          <td>Oral, intravenosa (i.v.)</td>
          <td>600 mg/día (reducible a 300 mg/día según tolerancia)</td>
        </tr>
        <tr>
          <td><b>Clofazimina (C)</b></td>
          <td>Oral</td>
          <td>100–200 mg/día</td>
        </tr>
      </tbody>
    </table>

    <h3>Efectos adversos principales de los fármacos de primera línea</h3>
    <ul>
      <li><b>Isoniazida (H):</b> Hepatotoxicidad y <b>neuropatía periférica</b> por depleción de vitamina B6 (se previene administrando piridoxina 25–50 mg/día en embarazadas, desnutridos, diabéticos, pacientes con virus de la inmunodeficiencia humana [VIH] o alcohólicos).</li>
      <li><b>Rifampicina (R) / rifapentina (P):</b> Hepatotoxicidad, potente inducción del citocromo P450 (múltiples interacciones farmacológicas, incluida pérdida de eficacia de anticonceptivos orales), trombocitopenia y coloración rojo-anaranjada benigna de fluidos corporales (orina, lágrimas, sudor).</li>
      <li><b>Pirazinamida (Z):</b> Hepatotoxicidad (es el más hepatotóxico del esquema clásico) e <b>hiperuricemia</b> (artralgias o crisis de gota).</li>
      <li><b>Etambutol (E):</b> <b>Neuritis óptica retrobulbar</b> dosis-dependiente (disminución de la agudeza visual y pérdida de la discriminación de colores rojo-verde).</li>
    </ul>

    <h3>Medidas complementarias</h3>
    <ul>
      <li><b>Corticosteroides adyuvantes:</b> Indicados obligatoriamente en la <b>meningitis tuberculosa</b> (dexametasona o prednisolona en pauta descendente durante 6–8 semanas) y en la <b>pericarditis tuberculosa</b> con alto riesgo de constricción, ya que reducen la mortalidad y las secuelas neurológicas.</li>
      <li><b>Coinfección tuberculosis (TB)-virus de la inmunodeficiencia humana (VIH):</b> Se debe iniciar primero el tratamiento antituberculoso y comenzar la terapia antirretroviral (TAR) dentro de las <b>primeras 2 semanas</b> (o dentro de las primeras 8 semanas en meningitis tuberculosa para evitar el síndrome inflamatorio de reconstitución inmunitaria [SIRI] grave en el sistema nervioso central [SNC]).</li>
      <li><b>Soporte nutricional:</b> La guía de la Organización Mundial de la Salud (OMS) 2026 enfatiza la evaluación nutricional obligatoria y la suplementación alimentaria en pacientes con bajo índice de masa corporal (IMC), dado que la desnutrición duplica el riesgo de fracaso terapéutico y mortalidad.</li>
    </ul>

    <h2>Profilaxis y prevención</h2>
    <p>El control y prevención de la tuberculosis se articula en cuatro niveles de intervención: sobre las <b>fuentes de infección</b> (búsqueda activa, diagnóstico precoz y tratamiento efectivo de casos para cortar la transmisión), sobre el <b>reservorio</b> (detección y tratamiento de la infección tuberculosa latente), sobre los <b>mecanismos de transmisión</b> (estudio de contactos, aislamiento respiratorio de pacientes bacilíferos y pasteurización de la leche bovina) y sobre la <b>población susceptible</b> (mejora socioeconómica, educación sanitaria y vacunación con bacilo de Calmette-Guérin [BCG]). Para garantizar la adherencia en grupos vulnerables (reclusos, personas con adicciones, indigentes o antecedentes de abandono), se emplea el <b>tratamiento directamente observado (TDO)</b>; las directrices vigentes de la Organización Mundial de la Salud (OMS) (2026) priorizan los modelos de atención centrados en el paciente con apoyo digital y tratamiento autoadministrado apoyado, reservando la supervisión directa estricta para casos de alto riesgo de abandono.</p>
    <p><b>Quimioprofilaxis primaria y tratamiento de la infección tuberculosa latente (ITL / TPT):</b> Consiste en administrar fármacos antituberculosos a personas asintomáticas tras <b>descartar obligatoriamente tuberculosis activa</b> (mediante evaluación clínica y radiografía de tórax) para evitar inducir resistencia farmacológica por monoterapia. Se divide en dos modalidades:</p>
    <ul>
      <li><b>Quimioprofilaxis primaria:</b> Indicada en individuos con prueba de tuberculina (derivado proteico purificado [PPD]) o ensayo de liberación de interferón gamma (IGRA) inicialmente negativos que son contactos íntimos de pacientes pulmonares bacilíferos (imperativa en niños menores de 5 años e inmunodeprimidos). Se administra <b>isoniazida (5 mg/kg/día, máx. 300 mg/día)</b> durante <b>2,5 meses</b> (8–10 semanas); al cabo de ese tiempo se repite la prueba inmunitaria: si sigue negativa se suspende, y si positiviza se completa el esquema de tratamiento de la infección tuberculosa latente (ITL).</li>
      <li><b>Quimioprofilaxis secundaria o tratamiento de la infección tuberculosa latente (ITL / TPT):</b> Indicada en personas con derivado proteico purificado (PPD) o ensayo de liberación de interferón gamma (IGRA) positivos sin enfermedad activa para evitar su progresión a tuberculosis clínica. Las directrices actuales de la Organización Mundial de la Salud (OMS) desplazan la monoterapia prolongada con isoniazida y establecen como primera elección los regímenes acortados basados en rifamicinas por su mayor tasa de cumplimiento y menor hepatotoxicidad: <b>isoniazida + rifapentina semanal durante 3 meses (3HP, 12 dosis)</b>, <b>isoniazida + rifapentina diaria durante 1 mes (1HP, 28 dosis, preferente en personas con virus de la inmunodeficiencia humana [VIH])</b>, <b>isoniazida + rifampicina diaria durante 3 meses (3HR)</b> o <b>rifampicina diaria en monoterapia durante 4 meses (4R)</b> (de elección si hay resistencia o intolerancia a isoniazida). En contactos de pacientes con tuberculosis multirresistente (MDR-TB), las guías actuales recomiendan <b>levofloxacino diario durante 6 meses</b> en lugar de la observación pasiva que aún contempla el libro de referencia como alternativa.</li>
    </ul>

    <h3>Indicaciones prioritarias para el tratamiento de la infección tuberculosa latente (ITL)</h3>
    <ul>
      <li>Personas que viven con infección por virus de la inmunodeficiencia humana (VIH) (independientemente del recuento de linfocitos CD4 y sin límite de edad).</li>
      <li>Contactos domiciliarios estrechos de pacientes con tuberculosis pulmonar bacteriológicamente confirmada y conversores recientes de la tuberculina.</li>
      <li>Pacientes que van a iniciar terapias biológicas con anticuerpos monoclonales <b>anti-factor de necrosis tumoral alfa (anti-TNF-α)</b> (como infliximab o adalimumab) u otros inmunosupresores prolongados.</li>
      <li>Candidatos a trasplante de órganos sólidos o hematopoyéticos, pacientes con insuficiencia renal crónica en diálisis, silicosis, lesiones fibrosas pulmonares residuales no tratadas, desnutrición severa o diabetes mal controlada.</li>
    </ul>

    <h3>Vacunación (BCG)</h3>
    <p>La vacuna <b>bacilo de Calmette-Guérin (BCG)</b>, compuesta por bacilos bovinos vivos atenuados (<i>Mycobacterium bovis</i>), es la única vacuna aprobada y vigente contra la tuberculosis. Se aplica por vía intradérmica en dosis única al nacer en países con alta prevalencia de la enfermedad y deja una cicatriz característica. Su eficacia varía entre el 0% y el 80%, ya que <b>no impide la primoinfección ni evita la reactivación pulmonar en el adulto</b>, pero protege de forma contundente frente a la tuberculosis primaria evolutiva y sus <b>complicaciones graves en la infancia (meningitis tuberculosa y tuberculosis miliar)</b>. Al ser una vacuna de microorganismos vivos atenuados, está <b>contraindicada en pacientes con inmunodeficiencia celular grave o infección por virus de la inmunodeficiencia humana (VIH) sintomática/no controlada</b> (por riesgo de infección diseminada por bacilo de Calmette-Guérin [BCG]) y durante el embarazo; además, puede provocar reacciones falsamente positivas en la prueba de la tuberculina (derivado proteico purificado [PPD]), interferencia que no ocurre con las pruebas de liberación de interferón gamma (IGRA).</p>
  `
},

'mi-12': {
  title: 'Accidente cerebrovascular (ACV) isquémico y hemorrágico',
  html: `
       <p>Los <b>accidentes cerebrovasculares (ACV)</b>, o ictus, son trastornos habitualmente súbitos causados por una isquemia o una hemorragia del sistema nervioso central (SNC). Se abordan aquí el ACV isquémico y el hemorrágico, este último subdividido en <b>hemorragia intracerebral (HIC)</b> y <b>hemorragia subaracnoidea (HSA)</b>.</p>
    <p>El <b>ACV isquémico</b> se debe a un aporte insuficiente de sangre al sistema nervioso central (SNC); se considera establecido de forma arbitraria cuando los síntomas duran más de 24 horas y progresivo o en evolución si empeoran en las horas iniciales, mientras que el <b>accidente isquémico transitorio (AIT)</b> es un déficit focal breve de isquemia cerebral o retiniana (típicamente &lt;1 hora) sin infarto en neuroimagen. La <b>hemorragia intracerebral (HIC)</b> consiste en sangre en el parénquima cerebral por rotura vascular no traumática (casi siempre arterial), y la <b>hemorragia subaracnoidea (HSA)</b> es la extravasación de sangre en el espacio subaracnoideo (primaria si nace ahí, secundaria si procede de otro compartimento o espinal si es medular).</p>

    <h2>Recuerdo anatómico</h2>
    <ul>
      <li><b>Circulación anterior o carotídea:</b> Las carótidas internas nacen de la carótida común (C3–C5), perforan la duramadre, emiten sus ramas principales y se integran al polígono de Willis (completo en el 20%, con variantes como hipoplasias o cerebral posterior fetal). Irrigan el globo ocular (<b>arteria oftálmica</b>, incluyendo central de la retina y ciliares posteriores cortas), uncus, amígdala, tracto óptico, cuerpo geniculado lateral, radiación óptica, parte de la cápsula interna, ganglios basales, tálamo, mesencéfalo y plexos coroideos (<b>arteria coroidea anterior</b>), quiasma, hipotálamo, brazo anterior de la cápsula interna, cuerpo calloso anterior y porción medial frontoparietal (<b>arteria cerebral anterior</b>), y gran parte de los lóbulos frontal y parietal, porción lateral temporo-occipital, córtex sensitivo-motor primario, áreas de Broca y Wernicke, fascículo arcuato, radiaciones ópticas y ganglios basales/cápsula interna vía 5–17 arterias lenticuloestriadas (<b>arteria cerebral media</b>, blanco principal de émbolos arteriales y cardíacos).</li>
      <li><b>Circulación posterior o vertebrobasilar:</b> Surge del arco aórtico vía tronco braquiocefálico derecho, subclavia izquierda y arterias vertebrales en cuatro segmentos: V1 (subclavia a agujero transverso de C6), V2 (columna cervical hasta axis), V3 (rodea el atlas y entra por agujero magno) y V4 (intracraneal, unida a la contralateral para formar la basilar), con ramas musculares extracraneales. Las vertebrales intracraneales originan las arterias espinales anterior y posteriores, cerebelosas posteroinferiores (parte del cerebelo y bulbo dorsal) y ramas al bulbo lateral; la <b>arteria basilar</b> emite cerebelosas anteroinferiores (cerebelo, parte de la protuberancia y estructuras cocleovestibulares), cerebelosas superiores (porciones laterales del cerebelo, protuberancia y tegmento mesencefálico) y cerebrales posteriores (cortezas temporal, parietooccipital y calcarina); y las porciones proximales de las cerebrales posteriores y comunicantes posteriores dan ramas talámicas y coroideas (mesencefálicas, talamosubtalámicas, talamogeniculadas y coroideas posteriores).</li>
    </ul>

    <h2>ACV isquémico: etiología, factores de riesgo y patogenia</h2>

    <h3>Clasificación etiológica</h3>
    <table>
      <thead>
        <tr>
          <th>Tipo</th>
          <th>Mecanismo y características</th>
          <th>Frecuencia</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Aterosclerótico de gran vaso</b></td>
          <td>Estenosis arterial &gt;50%, habitualmente en puntos de ramificación (bifurcación carotídea, 2 cm iniciales de la carótida interna, sifón carotídeo, origen de arterias piales, vertebral, basilar). Predomina la embolia arterioarterial por trombos murales; más raro el infarto hemodinámico en territorio frontera. Lesiones extracraneales más frecuentes en caucásicos e intracraneales en asiáticos y afroamericanos.</td>
          <td>Variable</td>
        </tr>
        <tr>
          <td><b>Cardioembólico</b></td>
          <td>Cardiopatías de riesgo embólico alto (prótesis valvulares mecánicas, estenosis mitral con fibrilación auricular [FA], fibrilación auricular [FA], trombo en aurícula/orejuela izquierda, enfermedad del seno, infarto de miocardio en las 4 semanas previas, trombo o acinesia segmentaria del ventrículo izquierdo, miocardiopatía dilatada, mixoma auricular, endocarditis infecciosa) o medio (prolapso/calcificación del anillo mitral, estenosis mitral sin fibrilación auricular [FA], ecocontraste espontáneo en aurícula izquierda, aneurisma del septo interauricular, foramen oval permeable, flúter o fibrilación auricular [FA] aislada, prótesis biológica, endocarditis trombótica no bacteriana, insuficiencia cardíaca congestiva, hipocinesia segmentaria o infarto de miocardio &gt;4 semanas).</td>
          <td>Un tercio</td>
        </tr>
        <tr>
          <td><b>Aterosclerótico de pequeño vaso (infarto lacunar)</b></td>
          <td>Áreas necróticas &lt;15 mm en el territorio de arterias perforantes de 100–400 μm; microateroma proximal y lipohialinosis en vasos &lt;200 μm. Causas principales: hipertensión arterial (HTA) y diabetes.</td>
          <td>20%</td>
        </tr>
        <tr>
          <td><b>Secundario a otras causas</b></td>
          <td>Frecuente en adultos jóvenes sin factores de riesgo: disección arterial, displasia fibromuscular, dolicoectasia, síndrome antifosfolipídico (sospechar ante tiempo de tromboplastina parcial [TTP] alargado espontáneo o prueba de laboratorio de investigación de enfermedades venéreas [VDRL] falso positivo), cáncer (1 de cada 10 pacientes con ACV isquémico).</td>
          <td>Variable</td>
        </tr>
        <tr>
          <td><b>Etiología incierta</b></td>
          <td>No se identifica causa tras estudio completo o coexisten varias (por ejemplo, fibrilación auricular [FA] y estenosis &gt;50%).</td>
          <td>30%–40%</td>
        </tr>
      </tbody>
    </table>

    <h3>Factores de riesgo y patogenia</h3>
    <p>La <b>edad</b> es el factor más importante (el riesgo se duplica por cada década desde los 55 años), el sexo masculino muestra incidencia 1,25 veces mayor y la <b>hipertensión arterial (HTA)</b> es el factor modificable principal, junto con fibrilación auricular (riesgo atribuible del 1,5% a los 50–59 años al 23,5% a los 79–89), diabetes (riesgo relativo de 1,8–3), tabaquismo (duplica el riesgo según dosis), exceso de alcohol (el consumo moderado parece protector), drogas/tóxicos (heroína, cocaína, crack, fenciclidina, anfetamina, efedrina, metilfenidato, fenilpropanolamina), dislipemia, obesidad (más ictus pero paradójicamente mejor pronóstico funcional), migraña (infrecuente), soplos carotídeos (4% en &gt;45 años; riesgo anual 1–2%) y estenosis asintomáticas (riesgo anual 2%), sin aumento con anticonceptivos con &lt;50 mg de estrógenos.</p>
    <p>En la patogenia, el déficit de flujo altera el metabolismo energético y el potencial de membrana, provoca despolarización neuronal con liberación excitotóxica de glutamato, eleva el calcio intracelular y activa vías de óxido nítrico, radicales libres, metabolitos del ácido araquidónico, citocinas, quimiocinas, ciclooxigenasa-2 (COX-2), microglia e infiltración polimorfonuclear con edema y transformación hemorrágica; el tejido viable circundante (<b>penumbra isquémica</b>) muere por apoptosis en horas si no se reperfunde, mientras que el infarto muestra edema/hiperemia y neuronas rojas iniciales, efecto de masa tras 24 horas y cavitación crónica (afectando zonas frontera, hipocampo y células de Purkinje en la isquemia difusa).</p>

    <h2>ACV hemorrágico: hemorragia intracerebral y hemorragia subaracnoidea</h2>
    <ul>
      <li><b>Hemorragia intracerebral (HIC):</b> El riesgo se duplica por década desde los 50 años; predomina la hipertensión arterial (HTA) en edades intermedias (50–70%, en ganglios basales, tálamo, cerebelo y protuberancia por rotura de arterias penetrantes), malformaciones vasculares y drogas en &lt;40 años (investigar simpaticomiméticos en &lt;35 años), y angiopatía amiloide (2–15% en &gt;55 años, cortical/leptomeníngea, con microhemorragias en resonancia magnética [RM] eco de gradiente) y anticoagulantes orales (4–20%, o 1% tras fibrinólisis coronaria y 6% tras activador tisular del plasminógeno recombinante [rt-PA] cerebral) en &gt;70 años, además de tumores (6–10%, con halo edematoso marcado), aneurismas, vasculitis, coagulopatías, tabaco (riesgo ×3–4) y alcohol. Al daño mecánico se suman metaloproteinasas, glutamato, citocinas, hemo, hierro y trombina con edema, rotura de la barrera hematoencefálica, hipertensión intracraneal, herniación e invasión ventricular (36–50%), cursa típicamente en vigilia sin fluctuación ni accidente isquémico transitorio (AIT) previo con más cefalea, vómitos y coma, y se identifica en tomografía computarizada (TC) como hiperdensidad parenquimatosa (con "mancha" en el 61% de los que crecen, o arteriografía en jóvenes/normotensos/lobares/intraventriculares aislados).</li>
      <li><b>Hemorragia subaracnoidea (HSA):</b> Los aneurismas arteriales explican el 85% de las espontáneas (prevalencia 3–5% en adultos, rotura 2–20/100.000/año; saculares 50–70% en bifurcaciones basales como comunicante anterior, comunicante posterior, cerebral media o punta basilar, múltiples hasta en 30%) y las malformaciones vasculares el 5–6%, con mayor riesgo por hipertensión arterial (HTA), tabaco, alcohol/simpaticomiméticos, sexo femenino, antecedentes familiares (×5–10), poliquistosis renal o Ehlers-Danlos, y mayor rotura en mujeres, &gt;60 años, tamaño &gt;10 mm o circulación posterior (destacando la HSA perimesencefálica [10%], benigna y de probable origen venoso/capilar). Cursa con cefalea brusca máxima en segundos (20% con esfuerzo), náuseas/vómitos, rigidez de nuca (con o sin Kernig y Brudzinski), edema de papila/hemorragia prerretiniana y pródromos en 20–30% (III par con midriasis/dolor periorbitario en comunicante posterior, VI par en seno cavernoso o cefalea centinela), graduada por Hunt y Hess (1: asintomático/cefalea mínima o rigidez ligera; 2: cefalea, rigidez, paresia de nervios craneales; 3: confusión/somnolencia o déficit focal leve; 4: estupor o paresia/plejía; 5: coma o rigidez de descerebración) y diagnosticada con tomografía computarizada (TC) (~95% de sensibilidad), punción lumbar tardía (≥12 horas) para xantocromía o resonancia magnética (RM) si es negativa, angio-TC (&gt;2 mm) o angiografía repetida a la semana si es negativa en 20–25% (salvo perimesencefálica), más Doppler transcraneal para vasoespasmo.</li>
    </ul>

    <h2>Síndromes isquémicos y diagnóstico del ACV isquémico</h2>

    <h3>Accidentes isquémicos transitorios y síndromes por territorio</h3>
    <p>El <b>accidente isquémico transitorio (AIT)</b> dura &lt;1 hora (habitualmente minutos; hemisférico &lt;15 minutos, vertebrobasilar aún más breve y rara vez vascular si es aislado) con riesgo de ACV del 6% el primer año (sobre todo el primer mes) y 13% a 5 años (precede al 20–50% de gran vaso, 11–30% cardioembólicos y 12% lacunares), manifestándose como amaurosis fugaz (émbolos de colesterol o placas de Hollenhorst amarillos, fibrinoplaquetarios gris blanquecinos o cálcicos blancos) o déficit focal; el estudio etiológico del accidente isquémico transitorio (AIT) debe completarse en &lt;7 días.</p>
    <table>
      <thead>
        <tr>
          <th>Territorio</th>
          <th>Manifestaciones principales</th>
          <th>Causa más frecuente</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Neuropatía óptica isquémica anterior (ciliares posteriores cortas)</b></td>
          <td>Déficit visual indoloro, máximo desde el inicio, irreversible; edema de papila con hemorragias; inicio matutino; en el 30–40% se afecta después el otro ojo. Variante arterítica en &gt;70 años con velocidad de sedimentación globular (VSG) elevada: biopsia de arteria temporal.</td>
          <td>Hipertensos y diabéticos de 60–70 años</td>
        </tr>
        <tr>
          <td><b>Coroidea anterior</b></td>
          <td>Hemiparesia, hemihipoestesia y hemianopsia (sectoranopsia horizontal homónima típica); síndromes lacunares.</td>
          <td>Ateromatosis o lipohialinosis <i>in situ</i></td>
        </tr>
        <tr>
          <td><b>Cerebral anterior</b></td>
          <td>Paresia crural contralateral con acinesia del miembro superior, apraxia, incontinencia, afasia transcortical motora, abulia, mano ajena; mutismo acinético si es bilateral. La cognición suele respetarse.</td>
          <td>Embolia arterioarterial</td>
        </tr>
        <tr>
          <td><b>Cerebral media</b></td>
          <td>Hemiplejía contralateral, hemihipoestesia, hemianopsia, desviación de la mirada. Hemisferio dominante: afasia (Broca, Wernicke, global). Hemisferio no dominante: anosognosia, negligencia, asomatognosia, apraxia constructiva, aprosodia. Las lesiones extensas bajan la conciencia por herniación.</td>
          <td>Embolia arterioarterial o cardíaca</td>
        </tr>
        <tr>
          <td><b>Cerebral posterior</b></td>
          <td>Hemianopsia homónima (cuadrantanopsia si es menos extensa); alexia sin agrafia (izquierda), negligencia visual (derecha); ceguera cortical, síndrome de Anton, prosopagnosia o síndrome de Balint si es bilateral.</td>
          <td>Embolia</td>
        </tr>
        <tr>
          <td><b>Robo de la subclavia</b></td>
          <td>Síntomas vertebrobasilares al mover el brazo ipsilateral; asimetría de pulsos radiales, caída de unos 45 mmHg de presión en el lado afectado, soplo supraclavicular.</td>
          <td>Estenosis proximal de la subclavia</td>
        </tr>
        <tr>
          <td><b>Vertebral</b></td>
          <td>V1 asintomático salvo lesiones asociadas; V2–V3 disección con dolor cervical y cefalea occipital; V4 ateromatosis.</td>
          <td>Aterosclerosis, disección</td>
        </tr>
        <tr>
          <td><b>Wallenberg (bulbo lateral)</b></td>
          <td>Vértigo, náuseas, vómitos, hipo, nistagmo, disfagia, afonía, síndrome de Horner, termoanalgesia facial ipsilateral y corporal contralateral, sin déficit motor.</td>
          <td>Rama bulbar pequeña, no la propia vertebral</td>
        </tr>
        <tr>
          <td><b>Bulbar medial</b></td>
          <td>Hemiplejía contralateral, parálisis lingual ipsilateral, parestesias contralaterales.</td>
          <td>Vertebral o espinal anterior</td>
        </tr>
        <tr>
          <td><b>Cerebeloso</b></td>
          <td>Vértigo, nistagmo, cefalea occipital, ataxia, dismetría; los infartos extensos pueden comportarse como un tumor (baja la conciencia, vómitos, Babinski bilateral).</td>
          <td>Embolia vertebral</td>
        </tr>
        <tr>
          <td><b>Basilar</b></td>
          <td>Déficit motor bilateral, ataxia, disfagia, disartria; síndrome de enclaustramiento en la forma más grave; alteraciones oculomotoras y bajo nivel de conciencia por afectación pontina. Síndrome de la punta basilar: parálisis de la mirada vertical, somnolencia, alucinaciones pedunculares, amnesia.</td>
          <td>Aterosclerosis, embolia, dolicoectasia</td>
        </tr>
        <tr>
          <td><b>Talámicos</b></td>
          <td>Alteración transitoria de conciencia, afasia, negligencia, apatía, amnesia, limitación de la mirada vertical, movimientos anormales; demencia si es bilateral.</td>
          <td>Arterias talámicas</td>
        </tr>
      </tbody>
    </table>

    <h3>Síndromes lacunares y diagnóstico del ACV isquémico</h3>
    <table>
      <thead>
        <tr>
          <th>Síndrome lacunar</th>
          <th>Clínica</th>
          <th>Localización</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Hemimotor puro (el más frecuente)</b></td>
          <td>Hemiparesia o hemiplejía faciobraquiocrural, con o sin disartria.</td>
          <td>Cápsula interna posterior, corona radiata o base de la protuberancia</td>
        </tr>
        <tr>
          <td><b>Sensitivo puro</b></td>
          <td>Hipoestesia o parestesias de cara, brazo, tronco y pierna contralaterales.</td>
          <td>Núcleo ventroposterolateral del tálamo</td>
        </tr>
        <tr>
          <td><b>Sensitivo-motor</b></td>
          <td>Combinación de los dos anteriores; el menos específico.</td>
          <td>Cápsula interna posterior</td>
        </tr>
        <tr>
          <td><b>Disartria-mano torpe</b></td>
          <td>Disartria, paresia facial central, hiperreflexia, Babinski y torpeza de la mano.</td>
          <td>Protuberancia o cápsula interna</td>
        </tr>
        <tr>
          <td><b>Hemiparesia atáxica</b></td>
          <td>Paresia de predominio crural con ataxia contralateral.</td>
          <td>Igual que el anterior</td>
        </tr>
      </tbody>
    </table>
    <p>Los infartos lacunares conservan la conciencia sin convulsiones ni alteraciones neuropsicológicas u oculomotoras, pero si son bilaterales pueden producir síndrome seudobulbar, mientras que la enfermedad de Binswanger cursa con deterioro cognitivo y leucoaraiosis en resonancia magnética (RM) y el CADASIL (gen <i>NOTCH 3</i>) asocia infartos lacunares repetidos, migraña con aura y demencia subcortical.</p>
    <p>En el diagnóstico del ACV isquémico, la anamnesis y la exploración con escala del Instituto Nacional de Salud de Estados Unidos para el Ictus (NIHSS) se complementan según la guía de la Asociación Americana del Corazón y la Asociación Americana de Accidentes Cerebrovasculares (AHA/ASA) 2026 con neuroimagen emergente (tomografía computarizada [TC] sin contraste o resonancia magnética [RM] en unos 25 minutos para carga isquémica [ASPECTS] y descartar hemorragia), sin retrasar angio-TC o perfusión por esperar la creatinina ante sospecha de oclusión de gran vaso ni esperar hemograma, coagulación o resonancia magnética (RM) para microsangrados si no hay indicación clínica, usando perfusión automatizada o desajuste DWI-FLAIR si el inicio es desconocido o de 4,5–24 horas, junto con analítica básica, electrocardiograma (ECG), eco-Doppler supraaórtico y estudios dirigidos (Doppler transcraneal, angio-RM/angio-TC, ecocardiografía, Holter, antifosfolípidos o protrombóticos).</p>

    <h2>Tratamiento, complicaciones, pronóstico y prevención</h2>

    <h3>Tratamiento agudo del ACV isquémico, HIC y HSA</h3>
    <ul>
      <li><b>ACV isquémico (AHA/ASA 2026):</b> Prioridad prehospitalaria con detección de oclusión de gran vaso (LVO), unidades móviles de ictus cuando existan y traslado al centro adecuado más cercano; en fase aguda, vía aérea si precisa, oxígeno solo si saturación &lt;94%, cabecera a 30° si hay hipertensión intracraneal (sin ventaja de 0° frente a 30° en 24 horas), presión arterial tratada solo si comorbilidad (o &lt;185/110 mmHg pre-trombólisis y &lt;180/105 mmHg durante/24 horas post-reperfusión, evitando bajar presión arterial sistólica [PAS] &lt;140 mmHg de forma intensiva en leves/moderados), glucemia &lt;60 mg/dL corregida e hiperglucemia mantenida en 140–180 mg/dL (sin sueros glucosados ni control intensivo 80–130 mg/dL), normotermia &gt;37,5 °C (sin hipotermia ni antibióticos profilácticos), cribado de disfagia y nutrición enteral &lt;7 días, compresión neumática intermitente (más heparina profiláctica razonable), sin movilización intensiva &lt;24 horas ni sondas urinarias rutinarias o antiepilépticos profilácticos. <b>Trombólisis intravenosa (&lt;4,5 horas en déficit incapacitante, cualquiera que sea el NIHSS):</b> alteplasa 0,9 mg/kg (máx. 90 mg; 10% en bolo de 1 min y resto en 60 min) o tenecteplasa 0,25 mg/kg (máx. 25 mg; bolo único de 5–10 s; 15 mg &lt;60 kg, 17,5 mg 60–&lt;70 kg, 20 mg 70–&lt;80 kg, 22,5 mg 80–&lt;90 kg, 25 mg ≥90 kg), con vigilancia neurológica/presión arterial (PA) y tomografía computarizada (TC) a las 24 horas (y manejo de hemorragia sintomática con suspensión, fibrinógeno/crioprecipitado 10 U para mantener &gt;150 mg/dL y ácido tranexámico 1.000 mg intravenoso [IV] en 10 min o ácido épsilon-aminocaproico). <b>Antiagregantes y anticoagulantes:</b> aspirina (100–300 mg vía oral [VO] en &lt;48 horas, sin dar intravenosa [IV] durante ni 90 min tras trombólisis); doble antiagregación (aspirina + clopidogrel 21 días) en ictus menor o accidente isquémico transitorio (AIT) de alto riesgo no cardioembólico sin trombólisis (NIHSS ≤3 o ABCD2 ≥4 en &lt;24 horas, o NIHSS 4–5 con estenosis ≥50% en &lt;24–72 horas), o ticagrelor + aspirina 30 días en seleccionados (NIHSS ≤5, ABCD2 ≥6 o estenosis ≥50% en &lt;24 horas, o pérdida de función CYP2C19); sin anticoagulación precoz rutinaria (&lt;48 horas) salvo seleccionados con fibrilación auricular y ictus menos grave.</li>
      <li><b>Hemorragia intracerebral (HIC):</b> Vía aérea/ventilación, presión arterial sistólica (PAS) hasta 140 mmHg en las primeras 2 horas, tratar hiperglucemia &gt;180 mg/dL e hipertermia (paracetamol/metamizol), soporte/nutrición/rehabilitación, reversión dirigida (protamina para heparina; vitamina K intravenosa [IV] y concentrados de complejo protrombínico para antagonistas de la vitamina K; idarucizumab para dabigatrán; andexanet alfa para inhibidores del factor Xa; sin factor VII recombinante), hipertensión intracraneal con manitol, cabecera a 30° centrada e hiperventilación selectiva (presión parcial de dióxido de carbono en sangre arterial [PaCO₂] 28–35 mmHg) sin glucocorticoides, y cirugía salvadora en hematomas superficiales (&lt;1 cm) con deterioro (no en &lt;10 mL/déficit mínimo o Glasgow ≤8, y valorable en cerebelosa &gt;3 cm con deterioro/compresión/hidrocefalia, lesión estructural accesible o joven con hemorragia lobar moderada/grande que empeora).</li>
      <li><b>Hemorragia subaracnoidea (HSA):</b> Cuidados intensivos, vía aérea/hemodinámica, reposo, cabecera a 30°, isoosmolaridad (&lt;320 mmol), normonatremia (135–150 mEq/L), euvolemia (presión venosa central [PVC] 8–12 mmHg), normoglucemia y apirexia; presión arterial sistólica (PAS) &lt;220 mmHg si el aneurisma está tratado y &lt;170 mmHg si espera oclusión; nimodipino 21 días (60 mg cada 4 horas vía oral [VO] o 3–5 mg/h intravenoso [IV]), esomeprazol y analgésicos (sin antiepilépticos profilácticos); compresión hasta el cierre y luego heparina; ácido tranexámico 3 días si precisa, con cierre endovascular (preferente en 24–48 horas si la anatomía lo permite) o quirúrgico/clipaje (preferible con hipertensión intracraneal, hematoma focal asociado, anatomía compleja, necesidad de <i>bypass</i> o jóvenes con aneurismas anteriores y buen estado neurológico), y manejo de vasoespasmo/hidrocefalia (hipervolemia/hipertensión si tratado, angioplastia o papaverina intraarterial, y drenaje ventricular externo).</li>
    </ul>

    <h3>Complicaciones, pronóstico y prevención</h3>
    <p>En el <b>ACV isquémico</b> ocurren complicaciones neurológicas (edema, hidrocefalia, hipertensión intracraneal, transformación hemorrágica, convulsiones) y generales (aspiración, neumonía, isquemia miocárdica, arritmias, tromboembolia pulmonar, infección urinaria, úlceras, malnutrición, contracturas, demencia y depresión), con empeoramiento precoz en el 25%, mortalidad del ~10% al mes y 40–60% a 5 años, recurrencia del 3–4% al mes, 4–14% al año y 25–30% a 5 años, y demencia hasta en el 28% a 2 años; en la <b>HIC</b> destacan crecimiento del hematoma (&lt;24 horas), edema, invasión ventricular e hidrocefalia, con mortalidad del 30–50% a 30 días y 60% al año y recurrencia anual del 1–2% (hipertensiva) o 7–15% (amiloide); y en la <b>HSA</b> destacan resangrado (30%, mortalidad 42%; 4–14% en 24 horas y 1–2%/día en 4 semanas sin tratar), vasoespasmo (60–70%, sintomático 20–30%, mortalidad 7%, pico días 5–15) e isquemia tardía (~1/3 entre días 4 y 14), hidrocefalia (15–20%), crisis (&lt;5%) e hiponatremia (30%), con mortalidad &gt;40% (15% prehospitalaria).</p>
    <p>En <b>prevención primaria</b> se abordan colesterol/estatinas, presión arterial (&lt;140/90 mmHg o &lt;135/80 mmHg en diabéticos), cesación tabáquica, ejercicio, dieta mediterránea, ácido acetilsalicílico (AAS) selectivo en mujeres (75–100 mg días alternos si supera el riesgo hemorrágico; no en varones asintomáticos), anticoagulación oral en fibrilación auricular y endarterectomía en estenosis carotídea asintomática ≥60% con morbimortalidad &lt;3%; en <b>prevención secundaria</b> se combinan estilo de vida (dieta mediterránea, menos sodio, actividad aeróbica, no fumar, moderar alcohol), presión arterial &lt;130/80 mmHg (tiazida, inhibidor de la enzima convertidora de angiotensina [IECA] o antagonista de los receptores de angiotensina II [ARA II]), antiagregantes (ácido acetilsalicílico [AAS] 100–300 mg [rango 30–150 mg], clopidogrel 75 mg, ácido acetilsalicílico [AAS] + dipiridamol liberación retardada, o ácido acetilsalicílico [AAS] + clopidogrel solo 1 mes tras <i>stent</i> supraaórtico o 3 semanas en ictus menor no cardioembólico), anticoagulación en fibrilación auricular (no en no cardioembólico ni ictus embólico de origen indeterminado [ESUS]; en foramen oval permeable antiagregantes o cierre/anticoagulación selectiva), estatinas (atorvastatina ± ezetimiba hasta colesterol de lipoproteínas de baja densidad [LDL] &lt;70 mg/dL en no cardioembólico, evitando si hubo hemorragia cerebral previa) y control de hipertensión arterial (HTA), tabaco y alcohol para prevenir la HSA.</p>
  `
},

'mi-13': {
  title: 'Hemorragia digestiva superior e inferior',
  html: `
    <h2>Hemorragia gastrointestinal</h2>
    <p>La <b>hemorragia digestiva</b> constituye una de las principales causas de ingreso hospitalario por patología del tracto gastrointestinal. Abarca desde la <b>hemorragia aguda</b>, caracterizada por una pérdida visible de sangre con importante repercusión sistémica, hasta la <b>hemorragia crónica oculta</b>, definida por pequeñas pérdidas hemáticas continuadas que no alteran el aspecto macroscópico de las heces y solo se detectan mediante pruebas inmunoquímicas[cite: 10].</p>
    <p>Entre sus formas de presentación clínica destacan la <b>hematemesis</b> (vómito de sangre fresca rutilante o rojo oscuro que indica sangrado activo, o restos oscuros similares a «poso de café» que sugieren cese o débito muy bajo), la <b>melena</b> (deposición negra brillante, pastosa y maloliente por transformación de la hemoglobina en hematina, habitualmente de origen alto), la <b>hematoquecia</b> (sangre fresca rutilante o rojo vinoso oscuro por el ano, aislada o con la deposición), la <b>rectorragia</b> (sangre fresca rutilante procedente del recto o tramos distales del colon) y las <b>manifestaciones de hipovolemia o anemia</b> (hipotensión ortostática, lipotimia, shock hipovolémico, disnea o angina que pueden preceder a la exteriorización del sangrado)[cite: 10].</p>

    <h2>Hemorragia digestiva alta (HDA)</h2>
    <p>Es aquella cuya lesión causal se sitúa <b>por encima del ángulo de Treitz</b>, con una incidencia anual de 50–150 casos por 100.000 habitantes y una mortalidad global inferior al 5%, concentrada en pacientes de edad avanzada, con comorbilidades graves o con recidiva hemorrágica intrahospitalaria[cite: 10].</p>

    <h3>Etiología y cuadro clínico</h3>
    <table>
      <thead>
        <tr>
          <th>Etiología</th>
          <th>Frecuencia (%)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Úlcera péptica gastroduodenal</b></td>
          <td>40–50%</td>
        </tr>
        <tr>
          <td><b>Varices esofagogástricas</b></td>
          <td>15–25%</td>
        </tr>
        <tr>
          <td><b>Erosiones gástricas y duodenales</b></td>
          <td>10–15%</td>
        </tr>
        <tr>
          <td><b>Síndrome de Mallory-Weiss</b></td>
          <td>5–15%</td>
        </tr>
        <tr>
          <td><b>Esofagitis</b></td>
          <td>5–10%</td>
        </tr>
        <tr>
          <td><b>Tumores</b></td>
          <td>3–4%</td>
        </tr>
        <tr>
          <td><b>Angiodisplasia</b></td>
          <td>2–3%</td>
        </tr>
        <tr>
          <td><b>Enfermedad de Dieulafoy</b></td>
          <td>1–2%</td>
        </tr>
      </tbody>
    </table>[cite: 10]
    <p>Las varices esofagogástricas son secundarias a hipertensión portal, el <b>síndrome de Mallory-Weiss</b> corresponde a laceraciones longitudinales en la unión esofagogástrica tras vómitos intensos, las <b>erosiones mucosas</b> suelen asociarse a fármacos gastrolesivos (ácido acetilsalicílico [AAS], antiinflamatorios no esteroideos [AINEs]) o gastritis de estrés en pacientes críticos, y la <b>lesión de Dieulafoy</b> es una arteria submucosa anómala de grueso calibre (habitualmente en fundus o cuerpo gástrico) que causa hemorragias masivas intermitentes[cite: 10].</p>
    <p>En la anamnesis y exploración física (incluyendo tacto rectal para confirmar melenas, palidez mucocutánea, masas, visceromegalias, ascitis y estigmas de hepatopatía), una hematemesis franca o signos de hipovolemia implican una pérdida mínima de 1.000–1.500 mL[cite: 10].</p>
    <table>
      <thead>
        <tr>
          <th>Grado de hipovolemia</th>
          <th>Presión arterial sistólica (PAS)</th>
          <th>Frecuencia cardíaca (FC)</th>
          <th>Signos clínicos</th>
          <th>Pérdida de volemia estimada</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Leve</b></td>
          <td>&gt;100 mmHg</td>
          <td>&lt;100 pulsaciones por minuto (ppm)</td>
          <td>Discreta vasoconstricción periférica</td>
          <td>Hasta 10%</td>
        </tr>
        <tr>
          <td><b>Moderada</b></td>
          <td>&gt;100 mmHg</td>
          <td>&gt;100 pulsaciones por minuto (ppm)</td>
          <td>Taquicardia sin hipotensión en reposo</td>
          <td>10–25%</td>
        </tr>
        <tr>
          <td><b>Grave</b></td>
          <td>&lt;100 mmHg</td>
          <td>&gt;100 pulsaciones por minuto (ppm)</td>
          <td>Hipoperfusión periférica y anuria</td>
          <td>25–35%</td>
        </tr>
      </tbody>
    </table>[cite: 10]

    <h3>Diagnóstico, estratificación y pronóstico</h3>
    <p>Las guías de la <b>Sociedad Europea de Endoscopia Gastrointestinal (ESGE, 2026)</b> y del <b>Colegio Americano de Gastroenterología (ACG)</b> establecen el <b>índice de Glasgow-Blatchford (GBS)</b> antes de la endoscopia, y la <b>gastroscopia temprana (≤24 horas)</b> tras estabilización hemodinámica (rentabilidad &gt;90%; desaconsejando endoscopia emergente ≤6 horas o urgente ≤12 horas de rutina salvo inestabilidad persistente tras reanimación, con <b>eritromicina intravenosa 250 mg</b> 30–120 minutos antes si hay gravedad clínica o sospecha de sangrado activo, y angio-TC o arteriografía selectiva si no se identifica el foco)[cite: 10].</p>
    <table>
      <thead>
        <tr>
          <th>Parámetro</th>
          <th>Criterio</th>
          <th>Puntuación</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Nitrógeno ureico en sangre (BUN)</b> <i>(o urea sérica)</i></td>
          <td>&lt;18,2 mg/dL <i>(&lt;6,5 mmol/L)</i><br>18,2–22,3 mg/dL <i>(6,5–7,9 mmol/L)</i><br>22,4–27,9 mg/dL <i>(8,0–9,9 mmol/L)</i><br>28,0–69,9 mg/dL <i>(10,0–24,9 mmol/L)</i><br>≥70,0 mg/dL <i>(≥25,0 mmol/L)</i></td>
          <td>0<br>2<br>3<br>4<br>6</td>
        </tr>
        <tr>
          <td><b>Hemoglobina en hombres (g/dL)</b></td>
          <td>≥13,0<br>12,0–12,9<br>10,0–11,9<br>&lt;10,0</td>
          <td>0<br>1<br>3<br>6</td>
        </tr>
        <tr>
          <td><b>Hemoglobina en mujeres (g/dL)</b></td>
          <td>≥12,0<br>10,0–11,9<br>&lt;10,0</td>
          <td>0<br>1<br>6</td>
        </tr>
        <tr>
          <td><b>Presión arterial sistólica (mmHg)</b></td>
          <td>≥110<br>100–109<br>90–99<br>&lt;90</td>
          <td>0<br>1<br>2<br>3</td>
        </tr>
        <tr>
          <td><b>Frecuencia cardíaca</b></td>
          <td>≥100 latidos por minuto (lpm)</td>
          <td>1</td>
        </tr>
        <tr>
          <td><b>Presentación con melena</b></td>
          <td>Sí</td>
          <td>1</td>
        </tr>
        <tr>
          <td><b>Presentación con síncope</b></td>
          <td>Sí</td>
          <td>2</td>
        </tr>
        <tr>
          <td><b>Enfermedad hepática conocida</b></td>
          <td>Sí</td>
          <td>2</td>
        </tr>
        <tr>
          <td><b>Insuficiencia cardíaca conocida</b></td>
          <td>Sí</td>
          <td>2</td>
        </tr>
      </tbody>
    </table>[cite: 10]
    <p>Una puntuación del índice de Glasgow-Blatchford (GBS) de <b>0–1 punto</b> (riesgo &lt;1% de intervención o muerte) permite el <b>alta directa desde urgencias</b> con gastroscopia ambulatoria, mientras que <b>≥2 puntos</b> indica <b>ingreso hospitalario y gastroscopia temprana (≤24 horas)</b>[cite: 10].</p>
    <p>El pronóstico empeora con la recidiva hemorrágica, edad &gt;60 años, comorbilidades graves, sangrado intrahospitalario, hematemesis/shock, hemoglobina &lt;10 g/dL o úlceras &gt;2 cm en curvatura menor alta o cara posterior del bulbo duodenal, integrándose tras la endoscopia mediante la <b>clasificación de Forrest</b> y el <b>índice de Rockall (0–11 puntos)</b>[cite: 10].</p>
    <table>
      <thead>
        <tr>
          <th>Hallazgo endoscópico</th>
          <th>Características</th>
          <th>Riesgo de recidiva</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Hemorragia activa (Forrest Ia/Ib)</b></td>
          <td>Sangrado en chorro arterial (Ia) o en babeo (Ib)</td>
          <td>55–100%</td>
        </tr>
        <tr>
          <td><b>Vaso visible sin hemorragia (Forrest IIa)</b></td>
          <td>Protuberancia rojiza arterial en la base ulcerosa</td>
          <td>~43% (hasta 100%)</td>
        </tr>
        <tr>
          <td><b>Coágulo adherido (Forrest IIb)</b></td>
          <td>Coágulo de gran tamaño que oculta la base de la úlcera</td>
          <td>~35%</td>
        </tr>
        <tr>
          <td><b>Restos de hematina (Forrest IIc)</b></td>
          <td>Manchas oscuras planas sobre la lesión</td>
          <td>5–10%</td>
        </tr>
        <tr>
          <td><b>Base limpia (Forrest III)</b></td>
          <td>Ausencia de estigmas de sangrado reciente</td>
          <td>~2% (0–5%)</td>
        </tr>
      </tbody>
    </table>[cite: 10]
    <table>
      <thead>
        <tr>
          <th>Parámetro</th>
          <th>Criterio</th>
          <th>Puntuación</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Edad</b></td>
          <td>&lt;60 años<br>60–79 años<br>≥80 años</td>
          <td>0<br>1<br>2</td>
        </tr>
        <tr>
          <td><b>Estado hemodinámico (shock)</b></td>
          <td>Sin shock (presión arterial sistólica [PAS] ≥100 mmHg y frecuencia cardíaca [FC] &lt;100 latidos por minuto [lpm])<br>Taquicardia (presión arterial sistólica [PAS] ≥100 mmHg y frecuencia cardíaca [FC] ≥100 latidos por minuto [lpm])<br>Hipotensión (presión arterial sistólica [PAS] &lt;100 mmHg)</td>
          <td>0<br>1<br>2</td>
        </tr>
        <tr>
          <td><b>Comorbilidades</b></td>
          <td>Ninguna enfermedad grave asociada<br>Cardiopatía isquémica, insuficiencia cardíaca o comorbilidad mayor<br>Insuficiencia renal, insuficiencia hepática o neoplasia diseminada</td>
          <td>0<br>2<br>3</td>
        </tr>
        <tr>
          <td><b>Diagnóstico endoscópico</b></td>
          <td>Síndrome de Mallory-Weiss, sin lesión identificada y sin estigmas de sangrado reciente<br>Todos los demás diagnósticos (úlcera péptica, esofagitis, erosiones, etc.)<br>Neoplasia del tracto digestivo superior</td>
          <td>0<br>1<br>2</td>
        </tr>
        <tr>
          <td><b>Signos endoscópicos de hemorragia reciente</b></td>
          <td>Ninguno o solo mancha plana oscura (hematina)<br>Sangre en el tracto digestivo superior, coágulo adherido, vaso visible o sangrado activo</td>
          <td>0<br>2</td>
        </tr>
      </tbody>
    </table>[cite: 10]
    <p>En el índice de Rockall, <b>≤2 puntos</b> indica bajo riesgo (alta precoz tras tolerar vía oral), <b>3–4 puntos</b> riesgo intermedio (hospitalización convencional) y <b>≥5 puntos</b> alto riesgo de resangrado y mortalidad (monitorización estrecha o unidad de cuidados intensivos [UCI])[cite: 10].</p>

    <h3>Tratamiento de la hemorragia digestiva alta (HDA)</h3>
    <ul>
      <li><b>Reanimación y medidas generales:</b> Dos vías venosas periféricas de grueso calibre (más vía central y sonda vesical si es grave), cristaloides (salino al 0,9% o Ringer lactato), transfusión restrictiva con umbral de hemoglobina <b>≤7 g/dL</b> (objetivo 7–9 g/dL) en general y <b>≤8 g/dL</b> (objetivo ≥10 g/dL) en enfermedad cardiovascular aguda/crónica, evitar sonda nasogástrica rutinaria y <b>reiniciar alimentación oral en las primeras 24 horas</b> tras hemostasia endoscópica.</li>
      <li><b>Anticoagulantes y antiagregantes:</b> Suspender anticoagulantes orales al ingreso (en antagonistas de la vitamina K con sangrado activo e índice internacional normalizado [INR] supraterapéutico: <b>concentrados de complejo protrombínico [CCP]</b> y vitamina K intravenosa [IV]; en anticoagulantes directos [ACOD]: suspensión y antídotos específicos como idarucizumab para dabigatrán o andexanet alfa para inhibidores del factor Xa, o concentrados de complejo protrombínico [CCP] en sangrado vital); no suspender el <b>ácido acetilsalicílico (AAS)</b> a dosis baja en profilaxis secundaria (o reanudarlo de inmediato tras hemostasia), y en doble antiagregación suspender el inhibidor P2Y12 1–7 días salvo <i>stents</i> coronarios recientes (&lt;30 días) o síndrome coronario agudo (&lt;90 días).</li>
      <li><b>Manejo específico según etiología:</b> En <b>úlcera péptica</b> con sangrado activo (Forrest Ia/Ib) o vaso visible (Forrest IIa), aplicar terapia endoscópica combinada (adrenalina diluida + coagulación térmica bipolar/argón o clips mecánicos) o <b>clips <i>over-the-scope</i> (OTS / Ovesco®)</b> en úlceras de alto riesgo/difícil acceso (polvos hemostáticos solo de rescate/puente), junto con <b>inhibidor de la bomba de protones (IBP) intravenoso (IV) en dosis altas por 72 horas</b> (perfusión continua de omeprazol 80 mg en bolo + 8 mg/h o bolos intermitentes de 40 mg intravenosos [IV] cada 12 horas tras bolo inicial), erradicación de <i>Helicobacter pylori</i> si procede, hierro antes del alta si hay ferropenia/anemia y segunda endoscopia (con clip OTS) o embolización/cirugía si recidiva; en <b>Mallory-Weiss</b> o <b>esofagitis</b>, inhibidor de la bomba de protones (IBP) cada 12 horas (más hemostasia endoscópica si sangrado activo o vaso visible); en <b>Dieulafoy</b> y <b>angiodisplasias</b>, hemostasia mecánica o térmica endoscópica; en <b>hemobilia</b>, embolización selectiva de arteria hepática; y en <b>fístula aortoentérica</b>, reparación quirúrgica o endovascular urgente[cite: 10].</li>
    </ul>

    <h2>Hemorragia digestiva baja (HDB) y oculta</h2>

    <h3>Etiología, índice de Oakland y diagnóstico de la HDB</h3>
    <p>La <b>hemorragia digestiva baja (HDB)</b> se origina <b>distal al ángulo de Treitz</b> (20–25% de las hemorragias digestivas; ~33 casos/100.000 habitantes/año; 90% colorrectal y 10% intestino delgado), cursando habitualmente con hematoquecia o melenas si es de intestino delgado o colon derecho de bajo débito; destaca el <b>divertículo de Meckel</b> en niños/jóvenes y la <b>diverticulosis colónica</b> (autolimitada en el 80%), <b>angiodisplasia</b> (&gt;60 años, ciego/colon ascendente), <b>colitis isquémica</b>, neoplasias/pólipos (incluida pospolipectomía hasta 14 días) y patología anorrectal en adultos/ancianos[cite: 10].</p>
    <table>
      <thead>
        <tr>
          <th>Localización</th>
          <th>Causas principales</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Colon y recto (90%)</b></td>
          <td>Divertículos, angiodisplasia, pólipos/tumores y pospolipectomía, enfermedad inflamatoria intestinal, colitis (isquémica, infecciosa o actínica), hemorroides y úlcera rectal solitaria</td>
        </tr>
        <tr>
          <td><b>Intestino delgado (10%)</b></td>
          <td>Angiodisplasia, tumores, úlceras por antiinflamatorios no esteroideos (AINEs), enfermedad de Crohn, enteritis isquémica/infecciosa, divertículo de Meckel, divertículos yeyunales y fístula aortoentérica</td>
        </tr>
      </tbody>
    </table>[cite: 10]
    <table>
      <thead>
        <tr>
          <th>Parámetro</th>
          <th>Criterio</th>
          <th>Puntuación</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Edad</b></td>
          <td>&lt;40 años<br>40–69 años<br>≥70 años</td>
          <td>0<br>1<br>2</td>
        </tr>
        <tr>
          <td><b>Sexo</b></td>
          <td>Femenino<br>Masculino</td>
          <td>0<br>1</td>
        </tr>
        <tr>
          <td><b>Ingreso previo por HDB</b></td>
          <td>No<br>Sí</td>
          <td>0<br>1</td>
        </tr>
        <tr>
          <td><b>Sangre en el tacto rectal</b></td>
          <td>Ausente<br>Presente</td>
          <td>0<br>1</td>
        </tr>
        <tr>
          <td><b>Frecuencia cardíaca (latidos por minuto [lpm])</b></td>
          <td>&lt;70<br>70–89<br>90–109<br>≥110</td>
          <td>0<br>1<br>2<br>3</td>
        </tr>
        <tr>
          <td><b>Presión arterial sistólica (mmHg)</b></td>
          <td>≥160<br>130–159<br>120–129<br>90–119<br>50–89</td>
          <td>0<br>2<br>3<br>4<br>5</td>
        </tr>
        <tr>
          <td><b>Hemoglobina (g/dL)</b></td>
          <td>≥16,0<br>13,0–15,9<br>11,0–12,9<br>9,0–10,9<br>7,0–8,9<br>&lt;7,0</td>
          <td>0<br>4<br>8<br>13<br>17<br>22</td>
        </tr>
      </tbody>
    </table>[cite: 10]
    <p>Un <b>índice de Oakland ≤8 puntos</b> (&gt;95% de evolución favorable sin transfusión ni intervención) permite <b>alta precoz desde urgencias</b> con colonoscopia ambulatoria, mientras que <b>&gt;8 puntos</b> requiere <b>ingreso hospitalario</b>: en pacientes estables con Oakland &gt;8 se realiza <b>colonoscopia</b> tras preparación con 4–6 L de polietilenglicol (sin colonoscopia urgente &lt;24 horas rutinaria y descartando origen alto con gastroscopia si hay compromiso hemodinámico, ya que hasta el 10% son altas), en inestabilidad grave se indica <b>angio-TC inicial</b> (detecta 0,3–0,5 mL/min) seguida de arteriografía con embolización, y si gastroscopia y colonoscopia son negativas se emplea <b>gammagrafía con pertecnetato de 99mTc</b> en jóvenes (Meckel) o <b>cápsula endoscópica</b> (idealmente &lt;14 días) y <b>enteroscopia asistida</b> en adultos estables[cite: 10].</p>

    <h3>Tratamiento de la HDB y hemorragia gastrointestinal oculta</h3>
    <ul>
      <li><b>Tratamiento de la HDB:</b> Reanimación con umbrales transfusionales restrictivos (≤7 g/dL general; ≤8 g/dL cardiovascular), <b>hemostasia endoscópica</b> (clips mecánicos, ligadura con bandas, inyección o coagulación térmica) en divertículos sangrantes, angiodisplasias o sangrado pospolipectomía, <b>embolización arterial superselectiva</b> ante sangrado activo en angio-TC o fracaso endoscópico, y <b>cirugía</b> si fracasa la embolización (resección segmentaria si está localizado o colectomía subtotal si el origen es incierto).</li>
      <li><b>Hemorragia gastrointestinal oculta:</b> Se detecta por <b>sangre oculta en heces (SOH)</b> (mediante pruebas inmunoquímicas [SOH-I] específicas para hemoglobina humana, que sustituyen al guayaco) o <b>anemia ferropénica</b> sin sangrado visible, con causas repartidas entre el tracto superior (esofagitis grave, hernia de hiato grande, úlcera péptica, cáncer gástrico, angiodisplasia) y el colon (cáncer colorrectal, pólipos, angiodisplasia) o antiinflamatorios no esteroideos (AINEs)/salicilatos; se estudia mediante <b>gastroscopia y colonoscopia bidireccional</b>, instaurando <b>ferroterapia oral</b> si ambas son normales sin signos de alarma y reservando cápsula endoscópica para anemia refractaria o síntomas persistentes[cite: 10].</li>
    </ul>
  `
},

'mi-13': {
  title: 'Hemorragia digestiva superior e inferior',
  html: `
    <h2>HEMORRAGIA GASTROINTESTINAL</h2>
    <p>La <b>hemorragia digestiva</b> constituye una de las principales causas de ingreso hospitalario por patología del tracto gastrointestinal. Abarca desde la <b>hemorragia aguda</b>, caracterizada por una pérdida visible de sangre con importante repercusión sistémica, hasta la <b>hemorragia crónica oculta</b>, definida por pequeñas pérdidas hemáticas continuadas que no alteran el aspecto macroscópico de las heces y sólo se detectan mediante pruebas inmunoquímicas.</p>
    <p><b>Formas de presentación clínica:</b></p>
    <ul>
      <li><b>Hematemesis:</b> Vómito de sangre fresca rutilante o rojo oscuro (indica sangrado activo) o de restos oscuros similares a «poso de café» (sugiere cese o débito muy bajo).</li>
      <li><b>Melena:</b> Deposición negra brillante, pastosa y maloliente producida por la transformación de la hemoglobina en hematina; indica habitualmente un origen alto.</li>
      <li><b>Hematoquecia:</b> Emisión de sangre fresca rutilante o rojo vinoso oscuro por el ano, aislada o junto a la deposición.</li>
      <li><b>Rectorragia:</b> Emisión de sangre fresca rutilante procedente del recto o tramos distales del colon.</li>
      <li><b>Manifestaciones de hipovolemia o anemia:</b> Hipotensión ortostática, lipotimia, shock hipovolémico, disnea o angina que pueden preceder a la exteriorización del sangrado.</li>
    </ul>

    <h2>HEMORRAGIA DIGESTIVA ALTA (HDA)</h2>
    <p>Es aquella cuya lesión causal se sitúa <b>por encima del ángulo de Treitz</b>. Presenta una incidencia anual de 50–150 casos por 100.000 habitantes y una mortalidad global inferior al 5%, concentrada en pacientes de edad avanzada, con comorbilidades graves o con recidiva hemorrágica intrahospitalaria.</p>

    <h3>ETIOLOGÍA</h3>
    <p>La <b>úlcera péptica gastroduodenal</b> representa casi la mitad de los episodios, seguida por la rotura de <b>varices esofagogástricas</b> secundarias a hipertensión portal. El <b>síndrome de Mallory-Weiss</b> consiste en laceraciones longitudinales en la unión esofagogástrica tras vómitos intensos, mientras que las <b>erosiones mucosas</b> suelen deberse a fármacos gastrolesivos (AAS, AINE) o gastritis de estrés en pacientes críticos. La <b>lesión de Dieulafoy</b> corresponde a una arteria submucosa anómala de grueso calibre (habitualmente en fundus o cuerpo gástrico) que provoca hemorragias masivas intermitentes.</p>
    <table>
      <thead>
        <tr>
          <th>Etiología</th>
          <th>Frecuencia (%)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Úlcera péptica gastroduodenal</b></td>
          <td>40–50%</td>
        </tr>
        <tr>
          <td><b>Varices esofagogástricas</b></td>
          <td>15–25%</td>
        </tr>
        <tr>
          <td><b>Erosiones gástricas y duodenales</b></td>
          <td>10–15%</td>
        </tr>
        <tr>
          <td><b>Síndrome de Mallory-Weiss</b></td>
          <td>5–15%</td>
        </tr>
        <tr>
          <td><b>Esofagitis</b></td>
          <td>5–10%</td>
        </tr>
        <tr>
          <td><b>Tumores</b></td>
          <td>3–4%</td>
        </tr>
        <tr>
          <td><b>Angiodisplasia</b></td>
          <td>2–3%</td>
        </tr>
        <tr>
          <td><b>Enfermedad de Dieulafoy</b></td>
          <td>1–2%</td>
        </tr>
      </tbody>
    </table>

    <h3>CUADRO CLÍNICO</h3>
    <p>La anamnesis debe indagar la forma de presentación (una hematemesis franca o signos de hipovolemia implican una pérdida mínima de 1.000–1.500 mL), consumo de alcohol, uso de AINE, antiagregantes o anticoagulantes, y antecedentes de dispepsia, úlcera o hepatopatía crónica. La exploración física busca palidez mucocutánea, masas, visceromegalias, ascitis, estigmas de hepatopatía y confirmación de melenas mediante tacto rectal.</p>
    <p><b>Estimación de la pérdida hemática según estado hemodinámico:</b></p>
    <table>
      <thead>
        <tr>
          <th>Grado de hipovolemia</th>
          <th>Presión arterial sistólica (PAS)</th>
          <th>Frecuencia cardíaca (FC)</th>
          <th>Signos clínicos</th>
          <th>Pérdida de volemia estimada</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Leve</b></td>
          <td>&gt; 100 mm Hg</td>
          <td>&lt; 100 ppm</td>
          <td>Discreta vasoconstricción periférica</td>
          <td>Hasta 10%</td>
        </tr>
        <tr>
          <td><b>Moderada</b></td>
          <td>&gt; 100 mm Hg</td>
          <td>&gt; 100 ppm</td>
          <td>Taquicardia sin hipotensión en reposo</td>
          <td>10–25%</td>
        </tr>
        <tr>
          <td><b>Grave</b></td>
          <td>&lt; 100 mm Hg</td>
          <td>&gt; 100 ppm</td>
          <td>Hipoperfusión periférica y anuria</td>
          <td>25–35%</td>
        </tr>
      </tbody>
    </table>

    <h3>DIAGNÓSTICO Y PRONÓSTICO</h3>
    <p><b>Estratificación inicial preendoscópica:</b> Las guías de la <b>Sociedad Europea de Endoscopia Gastrointestinal (ESGE, 2026)</b> y del <b>Colegio Americano de Gastroenterología (ACG)</b> establecen el <b>Índice de Glasgow-Blatchford (GBS)</b> como la herramienta obligatoria antes de la endoscopia. Un paciente con <b>GBS ≤ 1</b> presenta un riesgo mínimo de requerir intervención hospitalaria o de fallecer, por lo que debe ser dado de alta directamente desde urgencias para estudio ambulatorio sin necesidad de ingreso ni endoscopia urgente.</p>

    <h3>ÍNDICE DE GLASGOW-BLATCHFORD (HEMORRAGIA DIGESTIVA ALTA)</h3>
    <table>
      <thead>
        <tr>
          <th>Parámetro</th>
          <th>Criterio</th>
          <th>Puntuación</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td rowspan="5"><b>Nitrógeno ureico en sangre (BUN)</b> <i>(o Urea sérica)</i></td>
          <td>&lt; 18,2 mg/dL <i>(&lt; 6,5 mmol/L)</i></td>
          <td>0</td>
        </tr>
        <tr>
          <td>18,2–22,3 mg/dL <i>(6,5–7,9 mmol/L)</i></td>
          <td>2</td>
        </tr>
        <tr>
          <td>22,4–27,9 mg/dL <i>(8,0–9,9 mmol/L)</i></td>
          <td>3</td>
        </tr>
        <tr>
          <td>28,0–69,9 mg/dL <i>(10,0–24,9 mmol/L)</i></td>
          <td>4</td>
        </tr>
        <tr>
          <td>≥ 70,0 mg/dL <i>(≥ 25,0 mmol/L)</i></td>
          <td>6</td>
        </tr>
        <tr>
          <td rowspan="4"><b>Hemoglobina en hombres (g/dL)</b></td>
          <td>≥ 13,0</td>
          <td>0</td>
        </tr>
        <tr>
          <td>12,0–12,9</td>
          <td>1</td>
        </tr>
        <tr>
          <td>10,0–11,9</td>
          <td>3</td>
        </tr>
        <tr>
          <td>&lt; 10,0</td>
          <td>6</td>
        </tr>
        <tr>
          <td rowspan="3"><b>Hemoglobina en mujeres (g/dL)</b></td>
          <td>≥ 12,0</td>
          <td>0</td>
        </tr>
        <tr>
          <td>10,0–11,9</td>
          <td>1</td>
        </tr>
        <tr>
          <td>&lt; 10,0</td>
          <td>6</td>
        </tr>
        <tr>
          <td rowspan="4"><b>Presión arterial sistólica (mm Hg)</b></td>
          <td>≥ 110</td>
          <td>0</td>
        </tr>
        <tr>
          <td>100–109</td>
          <td>1</td>
        </tr>
        <tr>
          <td>90–99</td>
          <td>2</td>
        </tr>
        <tr>
          <td>&lt; 90</td>
          <td>3</td>
        </tr>
        <tr>
          <td><b>Frecuencia cardíaca</b></td>
          <td>≥ 100 lpm</td>
          <td>1</td>
        </tr>
        <tr>
          <td><b>Presentación con melena</b></td>
          <td>Sí</td>
          <td>1</td>
        </tr>
        <tr>
          <td><b>Presentación con síncope</b></td>
          <td>Sí</td>
          <td>2</td>
        </tr>
        <tr>
          <td><b>Enfermedad hepática conocida</b></td>
          <td>Sí</td>
          <td>2</td>
        </tr>
        <tr>
          <td><b>Insuficiencia cardíaca conocida</b></td>
          <td>Sí</td>
          <td>2</td>
        </tr>
      </tbody>
    </table>
    <ul>
      <li><b>Puntuación 0–1 punto (Muy bajo riesgo):</b> Riesgo inferior al 1% de requerir intervención médica o fallecer. El paciente es candidato a <b>alta directa desde urgencias</b> sin ingreso hospitalario, programando una gastroscopia ambulatoria diferida.</li>
      <li><b>Puntuación ≥ 2 puntos (Riesgo aumentado):</b> Requiere <b>ingreso hospitalario</b>, monitorización hemodinámica y realización de <b>gastroscopia temprana (≤ 24 horas)</b> tras la estabilización inicial.</li>
    </ul>

    <p><b>Endoscopia digestiva alta (gastroscopia)</b></p>
    <p>Es la exploración de elección por su alta rentabilidad diagnóstica (&gt; 90%), valor pronóstico y capacidad terapéutica. <b>Las guías ESGE (2026) y ACG establecen la endoscopia temprana (≤ 24 horas) tras la estabilización hemodinámica</b> como el estándar de atención, desaconsejando la endoscopia emergente (≤ 6 horas) o urgente (≤ 12 horas) de rutina salvo en pacientes que persisten inestables tras una reanimación adecuada. En pacientes con HDA clínicamente grave o sospecha de sangrado activo, la guía ESGE recomienda administrar <b>eritromicina intravenosa (250 mg entre 30 y 120 minutos antes del procedimiento)</b> para vaciar el estómago de coágulos y mejorar la visibilidad endoscópica. Si la gastroscopia no logra identificar el foco, se recurre a la <b>angio-TC</b> o a la <b>arteriografía selectiva</b>.</p>

    <p><b>Factores pronósticos y escalas de riesgo</b></p>
    <p>La recidiva hemorrágica es el principal predictor de mortalidad. Clínicamente empeoran el pronóstico la edad &gt; 60 años, las comorbilidades graves (cirrosis, cardiopatía, insuficiencia renal, neoplasias), la hemorragia intrahospitalaria, el debut con hematemesis o shock y una hemoglobina &lt; 10 g/dL. Endoscópicamente presentan mayor riesgo de resangrado las úlceras &gt; 2 cm y las ubicadas en la parte alta de la curvatura menor gástrica o en la cara posterior del bulbo duodenal. Una vez realizada la endoscopia, el <b>Índice de Rockall</b> integra variables clínicas y endoscópicas para estratificar el riesgo posprocedimiento.</p>

    <p><b>Clasificación endoscópica de Forrest y riesgo de recidiva:</b></p>
    <table>
      <thead>
        <tr>
          <th>Hallazgo endoscópico</th>
          <th>Características</th>
          <th>Riesgo de recidiva</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Hemorragia activa (Forrest Ia/Ib)</b></td>
          <td>Sangrado en chorro arterial (Ia) o en babeo (Ib)</td>
          <td>55–100%</td>
        </tr>
        <tr>
          <td><b>Vaso visible sin hemorragia (Forrest IIa)</b></td>
          <td>Protuberancia rojiza arterial en la base ulcerosa</td>
          <td>~43% (hasta 100%)</td>
        </tr>
        <tr>
          <td><b>Coágulo adherido (Forrest IIb)</b></td>
          <td>Coágulo de gran tamaño que oculta la base de la úlcera</td>
          <td>~35%</td>
        </tr>
        <tr>
          <td><b>Restos de hematina (Forrest IIc)</b></td>
          <td>Manchas oscuras planas sobre la lesión</td>
          <td>5–10%</td>
        </tr>
        <tr>
          <td><b>Base limpia (Forrest III)</b></td>
          <td>Ausencia de estigmas de sangrado reciente</td>
          <td>~2% (0–5%)</td>
        </tr>
      </tbody>
    </table>

    <p><b>Índice de Rockall (Estratificación posendoscópica, 0–11 puntos):</b></p>
    <table>
      <thead>
        <tr>
          <th>Parámetro</th>
          <th>Criterio</th>
          <th>Puntuación</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td rowspan="3"><b>Edad</b></td>
          <td>&lt; 60 años</td>
          <td>0</td>
        </tr>
        <tr>
          <td>60–79 años</td>
          <td>1</td>
        </tr>
        <tr>
          <td>≥ 80 años</td>
          <td>2</td>
        </tr>
        <tr>
          <td rowspan="3"><b>Estado hemodinámico (Shock)</b></td>
          <td>Sin shock (PAS ≥ 100 mm Hg y FC &lt; 100 lpm)</td>
          <td>0</td>
        </tr>
        <tr>
          <td>Taquicardia (PAS ≥ 100 mm Hg y FC ≥ 100 lpm)</td>
          <td>1</td>
        </tr>
        <tr>
          <td>Hipotensión (PAS &lt; 100 mm Hg)</td>
          <td>2</td>
        </tr>
        <tr>
          <td rowspan="3"><b>Comorbilidades</b></td>
          <td>Ninguna enfermedad grave asociada</td>
          <td>0</td>
        </tr>
        <tr>
          <td>Cardiopatía isquémica, insuficiencia cardíaca o comorbilidad mayor</td>
          <td>2</td>
        </tr>
        <tr>
          <td>Insuficiencia renal, insuficiencia hepática o neoplasia diseminada</td>
          <td>3</td>
        </tr>
        <tr>
          <td rowspan="3"><b>Diagnóstico endoscópico</b></td>
          <td>Síndrome de Mallory-Weiss, sin lesión identificada y sin estigmas de sangrado reciente</td>
          <td>0</td>
        </tr>
        <tr>
          <td>Todos los demás diagnósticos (úlcera péptica, esofagitis, erosiones, etc.)</td>
          <td>1</td>
        </tr>
        <tr>
          <td>Neoplasia del tracto digestivo superior</td>
          <td>2</td>
        </tr>
        <tr>
          <td rowspan="2"><b>Signos endoscópicos de hemorragia reciente</b></td>
          <td>Ninguno o sólo mancha plana oscura (hematina)</td>
          <td>0</td>
        </tr>
        <tr>
          <td>Sangre en el tracto digestivo superior, coágulo adherido, vaso visible o sangrado activo</td>
          <td>2</td>
        </tr>
      </tbody>
    </table>
    <p>Una puntuación <b>≤ 2</b> indica bajo riesgo (alta precoz tras tolerar vía oral); <b>3–4 puntos</b> supone riesgo intermedio (hospitalización convencional); y <b>≥ 5 puntos</b> indica alto riesgo de resangrado y mortalidad (monitorización estrecha o UCI).</p>

    <h3>TRATAMIENTO</h3>
    <p><b>Medidas generales y reanimación</b></p>
    <p>Se canalizan dos vías venosas periféricas de grueso calibre (más vía central y sonda vesical en hemorragias graves) para extraer analítica urgente con pruebas cruzadas e infundir cristaloides (salino al 0,9% o Ringer lactato). Siguiendo las guías <b>ESGE (2026)</b> y <b>ACG</b>, se aplica una <b>estrategia transfusional restrictiva</b> con umbral de hemoglobina en <b>≤ 7 g/dL</b> (objetivo 7–9 g/dL) para la población general, y un umbral de <b>≤ 8 g/dL</b> (objetivo ≥ 10 g/dL) en pacientes hemodinámicamente estables con enfermedad cardiovascular aguda o crónica. Se desaconseja el uso rutinario de sonda nasogástrica y se indica <b>reiniciar la alimentación oral de forma precoz (dentro de las primeras 24 horas)</b> una vez lograda la hemostasia endoscópica.</p>

    <p><b>Manejo de anticoagulantes y antiagregantes</b></p>
    <p>Los anticoagulantes orales deben suspenderse al ingreso. En usuarios de antagonistas de la vitamina K con sangrado activo e INR supraterapéutico se revierte rápidamente con <b>concentrados de complejo protrombínico (CCP)</b> y vitamina K intravenosa. En anticoagulantes directos (ACOD) suele bastar la suspensión, reservando los antídotos específicos (idarucizumab para dabigatrán, andexanet alfa para inhibidores del factor Xa) o CCP para hemorragias potencialmente mortales. Respecto a la antiagregación, la <b>profilaxis secundaria con AAS a dosis bajas no debe suspenderse</b> (o debe reanudarse inmediatamente tras la hemostasia endoscópica); en doble antiagregación se suspende temporalmente el inhibidor P2Y12 durante 1–7 días, salvo en stents coronarios recientes (&lt; 30 días) o síndrome coronario agudo (&lt; 90 días), donde se mantienen ambos.</p>

    <p><b>Tratamiento específico según etiología</b></p>
    <p><b>Úlcera péptica gastroduodenal:</b> La <b>terapia endoscópica</b> está indicada en úlceras con sangrado activo (Forrest Ia/Ib) o vaso visible (Forrest IIa), utilizando <b>terapia combinada</b> (inyección de adrenalina diluida asociada a coagulación térmica bipolar/argón o clips mecánicos) o, según la <b>guía ESGE (2026)</b>, <b>clips <i>over-the-scope</i> (OTS / Ovesco®)</b> como monoterapia alternativa de primera línea en úlceras de alto riesgo o de difícil acceso. Los <b>polvos hemostáticos tópicos</b> se reservan exclusivamente como terapia de rescate o puente ante fracaso de los métodos estándar.</p>
    <p>Se asocia tratamiento con <b>IBP intravenoso en altas dosis</b> durante 72 horas, aceptándose tanto la perfusión continua (omeprazol 80 mg en bolo + 8 mg/h) como la administración en <b>bolos intermitentes</b> (40 mg i.v. cada 12 horas tras el bolo inicial), seguido de erradicación de <i>Helicobacter pylori</i> si es positivo y <b>suplementación con hierro antes del alta</b> en pacientes con ferropenia o anemia (ESGE, 2026). Ante recidiva hemorrágica se realiza una segunda endoscopia (preferentemente con clip OTS); si fracasa se indica embolización arterial superselectiva o cirugía urgente.</p>
    <p><b>Síndrome de Mallory-Weiss y esofagitis:</b> Tratamiento con IBP cada 12 horas, añadiendo hemostasia endoscópica sólo si existen estigmas de sangrado activo o vaso visible.</p>
    <p><b>Lesiones de Dieulafoy y angiodisplasias:</b> Terapia hemostática endoscópica mecánica o térmica como primera línea.</p>
    <p><b>Hemobilia y fístula aortoentérica:</b> La hemobilia (tríada de HDA, cólico biliar e ictericia) se trata mediante embolización selectiva de la arteria hepática; la fístula aortoentérica (en portadores de prótesis aórticas) exige reparación quirúrgica o endovascular urgente.</p>

    <h2>HEMORRAGIA DIGESTIVA BAJA (HDB)</h2>
    <p>Es el sangrado originado <b>distal al ángulo de Treitz</b>. Representa el 20–25% de las hemorragias digestivas (incidencia de ~33 casos por 100.000 habitantes/año) y suele manifestarse como <b>hematoquecia</b>, aunque las lesiones de intestino delgado o colon derecho de bajo débito pueden cursar con melenas.</p>

    <h3>ETIOLOGÍA</h3>
    <p>El 90% tiene origen colorrectal y el 10% en el intestino delgado. En niños y adultos jóvenes destaca el <b>divertículo de Meckel</b>, mientras que en adultos y ancianos predominan la <b>diverticulosis colónica</b> (autolimitada en el 80% de los casos), la <b>angiodisplasia intestinal</b> (más frecuente en ciego y colon ascendente de mayores de 60 años), la <b>colitis isquémica</b> (dolor abdominal agudo seguido de rectorragia y diarrea en ancianos vasculópatas), las <b>neoplasias/pólipos</b> (incluida la hemorragia pospolipectomía hasta 14 días tras el procedimiento) y la patología anorrectal benigna.</p>
    <table>
      <thead>
        <tr>
          <th>Localización</th>
          <th>Causas principales</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Colon y recto (90%)</b></td>
          <td>Divertículos, angiodisplasia, pólipos/tumores y pospolipectomía, enfermedad inflamatoria intestinal, colitis (isquémica, infecciosa o actínica), hemorroides y úlcera rectal solitaria</td>
        </tr>
        <tr>
          <td><b>Intestino delgado (10%)</b></td>
          <td>Angiodisplasia, tumores, úlceras por AINE, enfermedad de Crohn, enteritis isquémica/infecciosa, divertículo de Meckel, divertículos yeyunales y fístula aortoentérica</td>
        </tr>
      </tbody>
    </table>

    <h3>CUADRO CLÍNICO, ESTRATIFICACIÓN Y DIAGNÓSTICO</h3>
    <p>La clínica orienta la causa: el sangrado indoloro sugiere divertículos o angiodisplasia; el dolor abdominal orienta a colitis isquémica o inflamatoria; el dolor anal apunta a fisura; y el cambio del ritmo evacuatorio en mayores de 50 años obliga a descartar neoplasia. El tacto rectal es indispensable en todos los pacientes.</p>

    <p><b>Índice de Oakland (Estratificación de riesgo en HDB, 0–35 puntos):</b></p>
    <p>Las guías <b>ESGE</b> y <b>ACG</b> recomiendan aplicar el <b>Índice de Oakland</b> al ingreso para identificar de forma segura a los pacientes candidatos a manejo ambulatorio:</p>
    <table>
      <thead>
        <tr>
          <th>Parámetro</th>
          <th>Criterio</th>
          <th>Puntuación</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td rowspan="3"><b>Edad</b></td>
          <td>&lt; 40 años</td>
          <td>0</td>
        </tr>
        <tr>
          <td>40–69 años</td>
          <td>1</td>
        </tr>
        <tr>
          <td>≥ 70 años</td>
          <td>2</td>
        </tr>
        <tr>
          <td rowspan="2"><b>Sexo</b></td>
          <td>Femenino</td>
          <td>0</td>
        </tr>
        <tr>
          <td>Masculino</td>
          <td>1</td>
        </tr>
        <tr>
          <td rowspan="2"><b>Ingreso previo por HDB</b></td>
          <td>No</td>
          <td>0</td>
        </tr>
        <tr>
          <td>Sí</td>
          <td>1</td>
        </tr>
        <tr>
          <td rowspan="2"><b>Sangre en el tacto rectal</b></td>
          <td>Ausente</td>
          <td>0</td>
        </tr>
        <tr>
          <td>Presente</td>
          <td>1</td>
        </tr>
        <tr>
          <td rowspan="4"><b>Frecuencia cardíaca (lpm)</b></td>
          <td>&lt; 70</td>
          <td>0</td>
        </tr>
        <tr>
          <td>70–89</td>
          <td>1</td>
        </tr>
        <tr>
          <td>90–109</td>
          <td>2</td>
        </tr>
        <tr>
          <td>≥ 110</td>
          <td>3</td>
        </tr>
        <tr>
          <td rowspan="5"><b>Presión arterial sistólica (mm Hg)</b></td>
          <td>≥ 160</td>
          <td>0</td>
        </tr>
        <tr>
          <td>130–159</td>
          <td>2</td>
        </tr>
        <tr>
          <td>120–129</td>
          <td>3</td>
        </tr>
        <tr>
          <td>90–119</td>
          <td>4</td>
        </tr>
        <tr>
          <td>50–89</td>
          <td>5</td>
        </tr>
        <tr>
          <td rowspan="6"><b>Hemoglobina (g/dL)</b></td>
          <td>≥ 16,0</td>
          <td>0</td>
        </tr>
        <tr>
          <td>13,0–15,9</td>
          <td>4</td>
        </tr>
        <tr>
          <td>11,0–12,9</td>
          <td>8</td>
        </tr>
        <tr>
          <td>9,0–10,9</td>
          <td>13</td>
        </tr>
        <tr>
          <td>7,0–8,9</td>
          <td>17</td>
        </tr>
        <tr>
          <td>&lt; 7,0</td>
          <td>22</td>
        </tr>
      </tbody>
    </table>
    <ul>
      <li>Una puntuación <b>≤ 8 puntos</b> identifica a pacientes de bajo riesgo (&gt; 95% de probabilidad de evolución favorable sin transfusión ni intervención), candidatos a <b>alta precoz desde urgencias</b> con colonoscopia ambulatoria.</li>
      <li>Una puntuación <b>&gt; 8 puntos</b> indica <b>ingreso hospitalario</b>.</li>
    </ul>

    <p><b>Estrategia diagnóstica</b></p>
    <p><b>Paciente hemodinámicamente estable (Oakland &gt; 8):</b> La <b>colonoscopia</b> es la exploración inicial de elección por su rentabilidad diagnóstica (53–97%) y terapéutica. Siguiendo las guías <b>ACG</b> y <b>ESGE</b>, <b>no se recomienda la colonoscopia urgente (&lt; 24 horas) de rutina</b>, ya que no reduce la mortalidad ni el resangrado frente a la colonoscopia electiva realizada durante el ingreso tras una <b>preparación colónica óptima (4–6 litros de polietilenglicol)</b>. Debe descartarse previamente un origen alto mediante gastroscopia si existe compromiso hemodinámico, dado que hasta el <b>10% de las aparentes HDB tienen origen alto</b>.</p>
    <p><b>Paciente con inestabilidad hemodinámica grave:</b> Cuando la gravedad impide la preparación colónica, las guías <b>ACG/ESGE</b> establecen la <b>angio-TC</b> (detecta débitos de 0,3–0,5 mL/min) como la <b>prueba diagnóstica inicial obligatoria</b> para localizar el punto de sangrado y guiar directamente una <b>arteriografía selectiva con embolización terapéutica</b>.</p>
    <p><b>Hemorragia de origen incierto (intestino delgado):</b> Cuando gastroscopia y colonoscopia son negativas, en jóvenes se realiza <b>gammagrafía con pertecnetato de 99mTc</b> para detectar mucosa gástrica ectópica (divertículo de Meckel). En adultos estables la <b>cápsula endoscópica</b> (realizada idealmente en los primeros 14 días) es la técnica inicial de elección, reservando la <b>enteroscopia asistida por balón o espiral</b> para biopsiar o tratar las lesiones halladas.</p>

    <h3>TRATAMIENTO</h3>
    <p>La reanimación inicial sigue los mismos umbrales transfusionales restrictivos que la HDA (≤ 7 g/dL general; ≤ 8 g/dL en enfermedad cardiovascular). Aunque la mayoría de las HDB ceden espontáneamente, hasta un 20% requieren intervención.</p>
    <p>La <b>hemostasia endoscópica</b> (clips mecánicos, ligadura con bandas, inyección o coagulación térmica) es eficaz en divertículos sangrantes, angiodisplasias y sangrados pospolipectomía. La <b>embolización arterial superselectiva</b> es el tratamiento de rescate de primera elección ante sangrado activo en angio-TC o fracaso endoscópico, reservando la <b>cirugía</b> para hemorragias incontrolables tras fallar la embolización: si el punto sangrante está localizado se practica <b>resección segmentaria</b>, mientras que si el origen es incierto se realiza <b>colectomía subtotal</b>.</p>

    <h2>HEMORRAGIA GASTROINTESTINAL OCULTA</h2>
    <p>Se manifiesta por positividad en pruebas de <b>sangre oculta en heces (SOH)</b> o <b>anemia ferropénica</b> sin sangrado visible. Los <b>test inmunoquímicos (SOH-I)</b> detectan específicamente hemoglobina humana sin interferencias dietéticas, reemplazando por completo a la prueba del guayaco en el cribado colorrectal.</p>
    <p>Las causas se distribuyen por igual entre el tracto superior (esofagitis grave, hernia de hiato grande, úlcera péptica, cáncer gástrico, angiodisplasia) y el colon (cáncer colorrectal, pólipos, angiodisplasia), además del consumo oculto de salicilatos o AINE. El estudio estándar consiste en realizar <b>gastroscopia y colonoscopia bidireccional</b>. Si ambas son normales y no existen signos de alarma, se instaura <b>ferroterapia oral</b>, reservando la exploración del intestino delgado (cápsula endoscópica) para pacientes con anemia refractaria o síntomas persistentes.</p>
  `
},

'mi-14': {
  title: 'Falla renal aguda y crónica',
  html: `
    <h2>Falla renal aguda y crónica</h2>
    <p>Las enfermedades renales solían dividirse en falla renal aguda y crónica; sin embargo, en la actualización de las guías Kidney Disease: Improving Global Outcomes (KDIGO) 2026 y las sociedades de nefrología se ha optado por una clasificación más precisa que divide este continuo en tres fases: lesión renal aguda (LRA), enfermedad renal aguda (ERA) y enfermedad renal crónica (ERC). Esto se debe a que, analizando a profundidad su fisiopatología, el riñón sufre agresiones continuas que pueden alcanzar la etapa inicial de la enfermedad y evolucionar si la agresión no se resuelve. En este sentido podemos definir sus fases de la siguiente manera:</p>

    <h2>Etapa 1: Lesión renal aguda (LRA)</h2>
    <p>Según la guía Kidney Disease: Improving Global Outcomes (KDIGO) 2026, se define como una alteración súbita de la función renal que ocurre en cuestión de horas o días (con un tiempo límite para clasificarse como lesión renal aguda (LRA) de 7 días) que se manifiesta por la incapacidad del riñón para mantener la homeostasis de líquidos, electrolitos y equilibrio ácido-base. Puede diagnosticarse ante la presencia de los siguientes criterios:</p>

    <h3>Criterios funcionales</h3>
    <p>Permiten identificar una disminución aguda de la función renal:</p>
    <ul>
      <li><b>Aumento de la creatinina sérica:</b> ≥0,3 mg/dL en un período de 48 horas.</li>
      <li><b>Aumento relativo de la creatinina sérica:</b> ≥1,5 veces respecto al valor basal en los últimos 7 días.</li>
      <li><b>Cistatina C como alternativa:</b> Cuando la creatinina sérica es poco fiable, se utiliza la cistatina C; esta debe estar aumentada ≥1,5 veces el valor basal en ≤7 días.</li>
      <li><b>Reducción del volumen urinario:</b> Por debajo de 0,5 mL/kg/h durante al menos 6 horas.</li>
    </ul>

    <h3>Criterios estructurales</h3>
    <p>Hacen referencia a las alteraciones anatómicas y morfológicas del riñón que pueden ser identificadas mediante estudios de imagen, histología o biomarcadores de daño tubular y glomerular:</p>

    <h4>Biomarcadores de daño tubular</h4>
    <ul>
      <li><b>Lipocalina asociada a gelatinasa de neutrófilos (NGAL):</b> Es liberada por células epiteliales tubulares dañadas y por neutrófilos activados. Se incrementa en las primeras 2 a 4 horas tras una agresión renal (isquemia, sepsis, nefrotoxicidad); se considera positiva con valores &gt;150–200 ng/mL en plasma o &gt;100 ng/mL en orina.</li>
      <li><b>Inhibidor tisular de metaloproteinasas-2 × proteína de unión al factor de crecimiento similar a la insulina 7 (TIMP-2 × IGFBP7) urinario:</b> Son proteínas expresadas cuando se detiene el ciclo celular de las células tubulares renales sometidas a estrés; este mecanismo busca evitar la multiplicación de células dañadas. Un valor ≥0,3 (ng/mL)²/1000 se considera positivo para riesgo de lesión renal aguda (LRA), mientras que un valor ≥2,0 (ng/mL)²/1000 se interpreta como positivo de alto riesgo.</li>
      <li><b>Molécula de daño renal-1 (KIM-1) urinaria:</b> Se produce debido a que las células tubulares dañadas utilizan esta proteína como un mecanismo de reparación y fagocitosis de restos celulares. En la fase inicial de la lesión renal aguda (LRA), la molécula de daño renal-1 (KIM-1) se acumula en la membrana apical de los túbulos proximales y posteriormente se libera hacia la orina; su presencia en sí misma es un marcador de necrosis tubular proximal.</li>
    </ul>

    <h4>Biomarcadores de daño glomerular</h4>
    <ul>
      <li><b>Cistatina C sérica:</b> Indica la integridad de la tasa de filtración glomerular (TFG); por ello ocurre su aumento cuando la tasa de filtración glomerular (TFG) disminuye.</li>
      <li><b>Albuminuria:</b> Es la presencia anormal de albúmina en la orina y constituye uno de los marcadores más sensibles y específicos de daño renal glomerular. En condiciones fisiológicas, la barrera de filtración glomerular impide el paso de proteínas de gran tamaño como la albúmina. Cuando esta barrera se altera por procesos patológicos, la albúmina atraviesa el glomérulo y aparece en la orina en cantidades superiores a las normales. Se clasifica en tres categorías según Kidney Disease: Improving Global Outcomes (KDIGO) 2026: categoría A1: &lt;30 mg/g; categoría A2: valores entre 30 y 300 mg/g; categoría A3: valores &gt;300 mg/g.</li>
    </ul>

    <h3>Fisiopatología de la lesión renal aguda (LRA)</h3>
    <ul>
      <li><b>Causas prerrenales (60 a 65%):</b> Se producen como respuesta fisiológica apropiada del riñón ante una reducción de la presión de perfusión. Pueden resultar como consecuencia de cualquier trastorno que comporte una hipovolemia verdadera y/o una reducción en el volumen arterial efectivo, como sucede en situaciones de bajo gasto cardíaco, vasodilatación sistémica o vasoconstricción intrarrenal. Mientras que, por definición, el parénquima renal está indemne, la lesión renal aguda (LRA) prerrenal grave o prolongada puede conducir a necrosis tubular aguda (NTA) isquémica. En el sujeto sano, el riñón recibe un 20% del gasto cardíaco, con una distribución no uniforme del flujo sanguíneo, ya que la corteza renal recibe el 90%. Debido a esto, el riñón es muy susceptible a la hipoperfusión, dado que la médula funciona en un estado de hipoxia relativa, con una baja perfusión sanguínea y una elevada extracción de oxígeno para mantener el elevado consumo del mismo que supone la actividad de reabsorción tubular de sodio y cloro.
      En situaciones de hipovolemia verdadera o efectiva asociadas a reducción de la presión arterial media (PAM) se ponen en marcha mecanismos neurohumorales que implican barorreceptores, activación del sistema simpático, renina-angiotensina y vasopresina. Por esto la adaptación del riñón a la hipoperfusión está mediada por la regulación de forma independiente del tono de la arteriola aferente (entrante) y de la arteriola eferente (saliente) de cada glomérulo. La respuesta a descensos de la presión de perfusión genera vasodilatación de la arteriola aferente, en la que participan diversas prostaglandinas, el reflejo miogénico y el óxido nítrico. Por otro lado, la angiotensina II induce una vasoconstricción preferente de la arteriola eferente. Con todo ello se mantiene la presión de filtración intraglomerular y, por tanto, la tasa de filtración glomerular (TFG) a pesar de una reducción de la presión de perfusión renal. No obstante estos mecanismos, cuando la presión de perfusión renal cae por debajo del límite de la autorregulación, la activación de vasoconstrictores endógenos (incluida la angiotensina II) tiene como efecto neto una vasoconstricción de la arteriola aferente, lo que conduce a la lesión renal aguda (LRA) prerrenal. Si bien en condiciones normales el límite de la autorregulación corresponde a una presión arterial media (PAM) de 80 mm Hg, por debajo de la cual se produce una caída de la tasa de filtración glomerular (TFG) y por ello lesión renal aguda (LRA), en riñones con vasculatura aferente «rígida», como ancianos, pacientes hipertensos con nefroesclerosis, nefropatía diabética, enfermedad renal crónica (ERC) y enfermedad renovascular, la pérdida de la autorregulación se produce a presiones sensiblemente más altas.</li>
      <li><b>Causas renales o intrínsecas (35 a 40%):</b> Se producen por daños directos al parénquima renal, donde la necrosis tubular aguda (NTA) es la causa predominante. La prevalencia de necrosis tubular aguda (NTA) isquémica es algo superior a la de necrosis tubular aguda (NTA) tóxica. La necrosis tubular aguda (NTA) isquémica es la manifestación de una hipoperfusión renal grave o prolongada, a menudo en combinación con otras agresiones al riñón. En la fase inicial, la hipoxia o el tóxico desencadenan estrés oxidativo y disfunción mitocondrial en las células tubulares. Esto provoca una caída en la producción de trifosfato de adenosina (ATP), lo que impide mantener los gradientes iónicos y la polaridad apical-basolateral. Como consecuencia, las células pierden adhesión a la membrana basal y se desprenden hacia la luz tubular. Estas células descamadas, junto con proteínas filtradas (proteína de Tamm-Horsfall), forman cilindros obstructivos que bloquean el flujo tubular y aumentan la presión intratubular, reduciendo aún más la filtración glomerular. Paralelamente, la lesión endotelial glomerular y peritubular genera vasoconstricción intrarrenal y microtrombosis, produciendo a su vez mayor hipoxia y perpetuando el círculo vicioso. En la fase de recuperación, si la agresión cesa, las células tubulares tienen capacidad de regeneración y proliferación, lo que permite recuperar la función renal en días o semanas. Sin embargo, la necrosis tubular aguda (NTA) prolongada puede dejar secuelas y favorecer la transición hacia enfermedad renal crónica (ERC).</li>
      <li><b>Causas postrenales (5 a 10%):</b> Se deben a la interrupción del flujo de la orina desde los cálices renales hasta la uretra. Debido a que un solo riñón tiene capacidad para eliminar la carga diaria de desechos nitrogenados, para producir una lesión renal aguda (LRA) obstructiva la obstrucción debe tener lugar entre el cuello vesical y el meato uretral, en ambos uréteres o bien en un solo uréter en caso de riñón único funcionante o en pacientes con enfermedad renal crónica (ERC) preexistente. La causa más frecuente es la obstrucción en el cuello vesical, que puede deberse a afectación prostática (hipertrofia, neoplasia o infección), vejiga neurogénica o tratamientos con fármacos anticolinérgicos. Algunas causas menos frecuentes de obstrucción urinaria baja son los coágulos, la litiasis y la uretritis con espasmo. La obstrucción ureteral puede ser de origen intraluminal (cálculos, coágulos, papilas renales necróticas desprendidas), por infiltración de la pared ureteral (neoplasia) o por compresión extrínseca (fibrosis retroperitoneal, neoplasia, absceso, ligadura quirúrgica involuntaria). En las fases iniciales de la obstrucción se mantiene la tasa de filtración glomerular (TFG), lo que conduce a un aumento de la presión intraluminal en la parte proximal de la obstrucción y, finalmente, a una dilatación de la vía urinaria que alcanza los cálices renales, con lo que la filtración acaba por cesar. Además, la obstrucción urinaria termina por producir vasoconstricción renal, lo que limita aún más la tasa de filtración glomerular (TFG).</li>
    </ul>

    <h3>Clasificación AKIN o RIFLE modificada (2007)</h3>
    <p>La clasificación Acute Kidney Injury Network (AKIN) fue una evolución del sistema Risk, Injury, Failure, Loss, and End-stage kidney disease (RIFLE) y antecede a la actual Kidney Disease: Improving Global Outcomes (KDIGO). Su objetivo fue uniformar el diagnóstico y estadificación de la lesión renal aguda (LRA) según la magnitud del deterioro funcional, usando creatinina sérica y gasto urinario (GU) como criterios principales.</p>
    <table>
      <thead>
        <tr>
          <th>Estadio</th>
          <th>Creatinina Sérica (↑)</th>
          <th>Volumen Urinario (↓)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1 (Risk)</td>
          <td>≥0,3 mg/dL ó 1,5–2 veces el valor basal</td>
          <td>&lt;0,5 mL/kg/h por &gt;6 h</td>
        </tr>
        <tr>
          <td>2 (Injury)</td>
          <td>&gt;2–3 veces el valor basal</td>
          <td>&lt;0,5 mL/kg/h por &gt;12 h</td>
        </tr>
        <tr>
          <td>3 (Failure)</td>
          <td>&gt;3 veces el valor basal ó creatinina ≥4 mg/dL y ascenso agudo ≥0,5 mg/dL (o terapia de reemplazo renal [TRR])</td>
          <td>&lt;0,5 mL/kg/h por 24 h o anuria por 12 h</td>
        </tr>
      </tbody>
    </table>

    <h3>Clasificación KDIGO 2026 de LRA</h3>
    <p>Establece que la lesión renal aguda (LRA) debe evaluarse en tres ejes simultáneos:</p>
    <ul>
      <li><b>Eje C (Creatinina/Cistatina C):</b> Refleja la función glomerular.
        <ul>
          <li><b>C0/C1s:</b> Biomarcadores (+) y creatinina/diuresis normal (daño estructural sin disfunción, lesión renal aguda [LRA] subclínica).</li>
          <li><b>C1:</b> Aumento ≥0,3 mg/dL o 1,5–1,9 veces el valor basal (lesión renal aguda [LRA] inicial, reversible si se corrige la causa).</li>
          <li><b>C2:</b> Aumento 2–2,9 veces el valor basal (lesión renal aguda [LRA] moderada, riesgo de complicaciones metabólicas y necesidad de vigilancia estrecha).</li>
          <li><b>C3:</b> ≥3 veces el valor basal o ≥4,0 mg/dL o inicio de terapia de reemplazo renal (TRR) (lesión renal aguda [LRA] grave, alta mortalidad, necesidad de soporte renal intensivo).</li>
        </ul>
      </li>
      <li><b>Eje U (Gasto urinario [GU]):</b> Indica la capacidad de excreción y perfusión renal. La fórmula de cálculo es gasto urinario (GU): Volumen Total de Orina (mL) / Peso (kg) × tiempo (horas).
        <ul>
          <li><b>U1:</b> &lt;0,5 mL/kg/h durante 6–12 horas.</li>
          <li><b>U2:</b> &lt;0,5 mL/kg/h durante mayor a 12 horas.</li>
          <li><b>U3:</b> &lt;0,3 mL/kg/h durante &gt;24 horas o anuria &gt;12 horas.</li>
        </ul>
      </li>
      <li><b>Eje B (Biomarcadores de daño):</b> Evidencia lesión estructural tubular o glomerular (lipocalina asociada a gelatinasa de neutrófilos [NGAL], molécula de daño renal-1 [KIM-1], inhibidor tisular de metaloproteinasas-2 × proteína de unión al factor de crecimiento similar a la insulina 7 [TIMP-2 × IGFBP7]).
        <ul>
          <li><b>B0:</b> Negativo.</li>
          <li><b>B1:</b> Positivo.</li>
        </ul>
      </li>
      <li><b>Según su tiempo de duración:</b>
        <ul>
          <li><b>Lesión renal aguda (LRA) transitoria:</b> Cambios funcionales ≤48 horas.</li>
          <li><b>Lesión renal aguda (LRA) persistente:</b> Deterioro &gt;48 horas y hasta 7 días.</li>
          <li><b>Enfermedad renal aguda (ERA):</b> Persistencia de criterios de lesión renal aguda (LRA) superior a 7 días hasta 90 días.</li>
          <li><b>Enfermedad renal crónica (ERC):</b> Daño renal ≥90 días.</li>
        </ul>
      </li>
    </ul>

    <h3>Manifestaciones clínicas</h3>
    <p>La lesión renal aguda (LRA) produce un conjunto de manifestaciones clínicas que derivan directamente de la pérdida súbita de la capacidad del riñón para filtrar, excretar y mantener la homeostasis. La primera expresión es la retención de toxinas urémicas, que genera astenia, náuseas, vómitos y un malestar progresivo que puede evolucionar hacia encefalopatía urémica, con confusión, somnolencia y alteraciones neurológicas. Paralelamente aparece la alteración hidroelectrolítica, donde la hiperpotasemia es el hallazgo más peligroso: produce debilidad muscular y arritmias potencialmente fatales. La acidosis metabólica se manifiesta con respiración profunda, fatiga y compromiso hemodinámico, mientras que la incapacidad para manejar agua libre favorece hiponatremia y síntomas neurológicos. La sobrecarga de volumen es otro pilar clínico: edema periférico, estertores pulmonares, disnea y, en casos severos, edema agudo de pulmón. La oliguria o anuria no solo es un signo, sino un amplificador del daño, porque perpetúa la acumulación de potasio, ácidos y líquidos. En el plano cardiovascular, la lesión renal aguda (LRA) genera inestabilidad hemodinámica, arritmias e hipotensión. También aparecen manifestaciones hematológicas como anemia por disminución de eritropoyetina y disfunción plaquetaria urémica, que favorece sangrados. En el sistema inmunológico, la lesión renal aguda (LRA) induce una inmunosupresión funcional que aumenta el riesgo de infecciones. A nivel gastrointestinal, se observan náuseas, vómitos y gastritis urémica; en la piel, prurito y equimosis.</p>

    <h3>Diagnóstico</h3>
    <p>Primeramente se deben indagar los antecedentes personales del paciente donde puedan existir factores de riesgo de desarrollar lesión renal aguda (LRA), como por ejemplo pérdidas continuas (hemorragia, diarrea, vómitos, quemaduras corporales extensas, cirugía mayor), nefrotoxicidad (uso prolongado de antiinflamatorios no esteroideos [AINES], inhibidores de la enzima convertidora de angiotensina [IECA] o antagonistas de los receptores de angiotensina II [ARA-II], aminoglucósidos, rabdomiolisis) o alguna causa obstructiva. Posterior a esto es de suma relevancia la interpretación de los resultados paraclínicos: creatinina, cistatina C, gasto urinario (GU) y biomarcadores de daño. Se confirma lesión renal aguda (LRA) cuando la creatinina aumenta ≥0,3 mg/dL en 48 horas o ≥1,5 veces el basal en 7 días, o cuando la cistatina C se eleva ≥1,5 veces en el mismo intervalo, reflejando una caída real de la filtración glomerular; de forma paralela, una diuresis &lt;0,5 mL/kg/h durante ≥6 horas indica compromiso tubular funcional. La presencia de biomarcadores estructurales como lipocalina asociada a gelatinasa de neutrófilos (NGAL), molécula de daño renal-1 (KIM-1), inhibidor tisular de metaloproteinasas-2 (TIMP-2) y proteína de unión al factor de crecimiento similar a la insulina 7 (IGFBP7) permite identificar lesión renal aguda (LRA) incluso con creatinina normal, lo que Kidney Disease: Improving Global Outcomes (KDIGO) denomina lesión renal aguda (LRA) subclínica, donde ya existe daño tubular o glomerular aunque la función aún no haya caído. El sedimento urinario aporta evidencia adicional: cilindros granulosos sugieren necrosis tubular, cilindros hemáticos y dismorfia eritrocitaria indican glomerulonefritis, mientras que la albuminuria aguda señala daño glomerular. La ecografía renal complementa el diagnóstico al mostrar hidronefrosis en lesión renal aguda (LRA) posrenal o aumento de ecogenicidad cortical en daño tubular difuso. Finalmente, el diagnóstico debe contextualizarse temporalmente: si los criterios persisten ≤7 días es lesión renal aguda (LRA), entre 7 y 90 días es enfermedad renal aguda (ERA), y más allá de 90 días se clasifica como enfermedad renal crónica (ERC). En síntesis, el diagnóstico de lesión renal aguda (LRA) es la integración continua de función, daño estructural, sedimento, imagen y tiempo, porque solo así se distingue entre una alteración reversible y el inicio de una trayectoria hacia enfermedad renal aguda (ERA) o enfermedad renal crónica (ERC).</p>

    <h4>Algoritmo de prueba de estrés con furosemida (FST)</h4>
    <p>Antes de realizarlo, se debe confirmar lesión renal aguda (LRA) estadio 1–2 en paciente euvolémico/hipervolémico, excluir hipovolemia, obstrucción o alergia a furosemida y determinar el uso previo de diuréticos de asa:</p>
    <ul>
      <li><b>Sin uso previo de diuréticos de asa:</b> Furosemida 1,0 mg/kg intravenosa (i.v.); si el gasto urinario (GU) es ≥200 mL/2 h es probable lesión renal aguda (LRA) reversible.</li>
      <li><b>Con uso previo de diuréticos de asa:</b> Furosemida 1,5 mg/kg intravenosa (i.v.); si el gasto urinario (GU) es ≤200 mL/2 h, significa alto riesgo de progresión a lesión renal aguda (LRA) estadio 3, por ende se debe considerar planificación temprana de terapia de reemplazo renal (TRR).</li>
      <li><b>Respuesta positiva a la prueba:</b> &gt;200 mL de orina en 2 horas. Indica integridad tubular funcional y menor riesgo de progresión severa.</li>
    </ul>

    <h3>Tratamiento de LRA</h3>
    <p><b>Tratamiento etiológico:</b> En la lesión renal aguda (LRA) prerrenal el restablecimiento de la perfusión renal debe normalizar las cifras de creatinina. Deben utilizarse soluciones cristaloides, ya que los coloides no solo no aportan ventajas, sino que se asocian a efectos secundarios y a mayor incidencia de insuficiencia renal que requiere diálisis. El cristaloide más usado es el cloruro sódico isotónico (suero salino al 0,9%), aunque en ciertas pérdidas gastrointestinales hipotónicas es recomendable usar suero salino al 0,45% o una combinación de salino y glucosado. El aporte de potasio (K⁺) y de bicarbonato dependerá de la composición del fluido perdido por el paciente. En caso de hipovolemia por hemorragia, si hay inestabilidad hemodinámica, lo ideal es la transfusión de concentrado de hematíes. No existe tratamiento específico eficaz para el riñón en el caso de la lesión renal aguda (LRA) intrínseca por necrosis tubular aguda (NTA). En la lesión renal aguda (LRA) obstructiva, el tratamiento se dirige a la causa de la obstrucción, aunque a veces se requiere una resolución temporal mediante nefrostomía percutánea, sondaje vesical o suprapúbico hasta instaurar el tratamiento definitivo. Cuando se resuelve la obstrucción, típicamente se inicia una diuresis adecuada, que, en algunos casos en los que ha habido lesión tubular, puede ser abundante y causar hipovolemia, hiponatremia e hipopotasemia, que hay que corregir de forma precoz.</p>
    <p><b>Balance hídrico, electrolitos y acidosis:</b> Un aspecto de importancia es el mantenimiento del balance hídrico. Una vez alcanzada la euvolemia, deben restringirse las entradas, de manera que sean iguales o como máximo 400 mL superiores a las pérdidas (urinarias, digestivas, cutáneas). La sobrecarga hídrica constituye la única indicación sólida para el empleo de los diuréticos de asa para restablecer o incrementar la diuresis, con la condición de no sobrepasar el techo terapéutico de 480 mg/día y de suspenderlos en los pacientes resistentes. En ocasiones, la asociación con diuréticos tiazídicos es eficaz para promover una buena diuresis. La hiperpotasemia se controla estabilizando la membrana con calcio, desplazando potasio al interior celular con insulina y agonistas beta (β-agonistas), y corrigiendo la acidosis. En cuanto a la acidosis metabólica, no es necesaria la administración de bicarbonato a no ser que su valor en plasma esté por debajo de 15 mEq/L o con potencial de hidrógeno (pH) &lt;7,2, o se acompañe de hiperpotasemia.</p>

    <h4>Criterios ADQI para terapia de reemplazo renal (TRR)</h4>
    <p>El criterio para iniciar la terapia de reemplazo renal (TRR) de la Acute Dialysis Quality Initiative (ADQI) es el siguiente:</p>
    <ul>
      <li><b>1. Oliguria o anuria:</b> Menor de 200 mL en el período evaluado.</li>
      <li><b>2. Acidosis metabólica:</b> Con potencial de hidrógeno (pH) menor de 7,1.</li>
      <li><b>3. Hiperazoemia:</b> Con nitrógeno ureico en sangre (BUN) igual o mayor de 80 mg/dL.</li>
      <li><b>4. Hipercalemia:</b> Mayor de 6,5 mEq/L.</li>
      <li><b>5. Hiponatremia o hipernatremia:</b> Hiponatremia menor de 115 mEq/L o hipernatremia mayor de 160 mEq/L.</li>
      <li><b>6. Hipertermia.</b></li>
      <li><b>7. Anasarca.</b></li>
      <li><b>8. Síndrome de disfunción orgánica múltiple (SDOM).</b></li>
    </ul>
    <p>Esta clasificación determina el inicio de la terapia de reemplazo renal (TRR): si existe un punto de los ocho se debe pensar en terapia de reemplazo renal (TRR), si se presentan dos puntos es obligatoria la terapia de reemplazo renal (TRR) y si hay tres es de urgencia la terapia de reemplazo renal (TRR).</p>
    <p><b>Anemia, sangrado e infecciones en LRA:</b> La anemia es frecuente y puede corregirse mediante transfusión o con la administración de agentes estimulantes de la eritropoyesis (AEE). En pacientes con enfermedad renal crónica (ERC) en hemodiálisis, la vía intravenosa es habitual porque se sincroniza con la sesión; en pacientes no dialíticos, la vía subcutánea es preferida por su absorción más sostenida y su mejor eficiencia biológica. Las dosis se calculan en unidades por kilogramo de peso corporal, y se administran en intervalos regulares que pueden ser tres veces por semana, una vez por semana, o incluso cada dos a cuatro semanas en el caso de moléculas de acción prolongada como la darbepoetina. El sangrado asociado a uremia puede corregirse mediante desmopresina, corrección de la anemia, estrógenos o con el inicio de diálisis. Aunque los pacientes con lesión renal aguda (LRA) son propensos a padecer infecciones, no se ha demostrado que los antibióticos profilácticos reduzcan su incidencia o gravedad.</p>

    <h2>Etapa 2: Enfermedad renal aguda (ERA)</h2>
    <p>La enfermedad renal aguda (ERA) es el estado clínico que aparece cuando una lesión renal aguda (LRA) no se resuelve en los primeros días y persiste más allá del límite temporal que define la agresión aguda. Kidney Disease: Improving Global Outcomes (KDIGO) 2026 establece que la enfermedad renal aguda (ERA) corresponde al período entre 7 y 90 días después del inicio del daño renal, y representa una fase intermedia entre la lesión renal aguda (LRA) y la enfermedad renal crónica (ERC). Fisiopatológicamente, la enfermedad renal aguda (ERA) es una etapa donde el riñón se encuentra en un proceso de reparación incompleta o maladaptativa: el epitelio tubular intenta regenerarse, pero persisten la inflamación, la disfunción endotelial, la pérdida de nefronas funcionales y la alteración de la filtración glomerular. Clínicamente, esto se traduce en una creatinina que no vuelve al basal, una tasa de filtración glomerular (TFG) que permanece reducida, biomarcadores de daño aún elevados y, en muchos casos, albuminuria persistente. La enfermedad renal aguda (ERA) generalmente es la continuación de una lesión renal aguda (LRA) que no se resuelve rápidamente. En cuanto a sus causas, clasificación, diagnóstico y tratamiento, son los mismos que en una lesión renal aguda (LRA).</p>

    <h2>Etapa 3: Enfermedad renal crónica (ERC)</h2>
    <p>La enfermedad renal crónica (ERC) se define como la presencia persistente durante &gt;3 meses de alteraciones estructurales o funcionales del riñón que tienen implicaciones para la salud y que se manifiestan por:</p>
    <ul>
      <li><b>a) Indicadores de lesión renal:</b> Como alteraciones en estudios de laboratorio en sangre u orina (elevación de la creatinina sérica, albuminuria ≥30 mg/g o hematuria glomerular), en estudios de imagen (riñón poliquístico) o en una biopsia (glomerulopatía crónica), independientemente de que se acompañen o no de una disminución del filtrado glomerular (FG).</li>
      <li><b>b) Filtrado glomerular (FG) reducido:</b> Filtrado glomerular (FG) menor de 60 mL/min por 1,73 m² de superficie corporal, independientemente de que se acompañe o no de otros indicadores de lesión renal.</li>
    </ul>

    <h3>Fisiopatología de ERC</h3>
    <p>Todo comienza con una agresión inicial (diabetes, hipertensión, glomerulonefritis, etc.). Cuando se pierde aproximadamente el 40% de las nefronas, la carga de trabajo que antes se distribuía entre millones de unidades ahora recae en un grupo reducido. El riñón tiene una reserva funcional, pero al cruzar este umbral, se activan mecanismos de adaptación que eventualmente se vuelven maladaptativos y compensan parcialmente la disminución del filtrado glomerular (FG) de las nefronas que se han perdido. La hiperfiltración glomerular permite mantener un balance aceptable de los líquidos y electrólitos corporales hasta fases relativamente avanzadas de la enfermedad renal crónica (ERC), pero lo hace a expensas de inducir una glomerulosclerosis, que contribuye a aumentar el daño en las nefronas remanentes. El mecanismo por el que se produce la hiperfiltración en las nefronas remanentes es un aumento de la presión hidrostática en los capilares glomerulares (hipertensión glomerular), que procede de la transmisión de la presión sistémica a los glomérulos o de cambios hemodinámicos locales, como incremento del flujo plasmático secundario a vasodilatación predominante de la arteriola aferente. La hipertensión capilar glomerular sostenida daña directamente los capilares glomerulares y distiende las células mesangiales, lo que resulta en aumento de la síntesis de citocinas con capacidad de inducir proliferación y fibrogénesis. Desde el punto de vista patológico, estos cambios se traducen en hipertrofia glomerular y, finalmente, glomerulosclerosis.</p>
    <p>La pérdida adicional de nefronas debida a la glomerulosclerosis favorece la hiperfiltración en las nefronas remanentes aún sanas, con lo que se crea un círculo vicioso que hace que progrese hacia la enfermedad renal crónica (ERC) terminal. Es importante notar que la glomerulosclerosis inducida por la hiperfiltración glomerular contribuye a la progresión del daño renal, independientemente de la actividad de la causa primaria de la enfermedad renal crónica (ERC). Otros factores que secundariamente pueden contribuir a la progresión de la lesión renal son:</p>
    <ul>
      <li><b>Proteinuria:</b> Contribuye debido al efecto tóxico de algunas proteínas sobre las células y la matriz mesangiales, y sobre las células tubulares, así como por inducción de la síntesis de moléculas proinflamatorias y citocinas.</li>
      <li><b>Hipertensión arterial (HTA):</b> Además de ser un factor de riesgo cardiovascular, favorece la progresión de la enfermedad renal crónica (ERC) al aumentar la presión capilar glomerular y, por tanto, los fenómenos de hiperfiltración y glomerulosclerosis; adicionalmente, las alteraciones vasculares propias de la hipertensión arterial (HTA) (hiperplasia e hialinosis arteriolar) causan disminución del flujo plasmático renal y del filtrado glomerular (FG), tanto más acusado cuanto mayor es el incremento de las cifras de presión arterial (PA) y su duración.</li>
    </ul>

    <h3>Clasificación KDIGO 2026: CGA</h3>
    <p>La enfermedad renal crónica (ERC) inicialmente se clasifica por su causa, luego se clasifica en cinco estadios según la gravedad de la reducción de la tasa de filtración glomerular estimada (FGe) con alguna fórmula, de preferencia la de Chronic Kidney Disease Epidemiology Collaboration (CKD-EPI). El estadio 3 se subdivide en 3a y 3b (el punto de corte es una tasa de filtración glomerular estimada [FGe] de 45 mL/min). Además, se tienen en cuenta tres niveles de albuminuria para cada uno de los estadios y se incluye el diagnóstico de la causa de la enfermedad renal crónica (ERC):</p>
    <ul>
      <li><b>G1:</b> Tasa de filtración glomerular (TFG) mayor o igual a 90 mL/min (normal o elevado).</li>
      <li><b>G2:</b> Tasa de filtración glomerular (TFG) 60–89 mL/min (leve disminución).</li>
      <li><b>G3a:</b> Tasa de filtración glomerular (TFG) 45–59 mL/min (leve a moderada).</li>
      <li><b>G3b:</b> Tasa de filtración glomerular (TFG) 30–44 mL/min (moderada a severa).</li>
      <li><b>G4:</b> Tasa de filtración glomerular (TFG) 15–29 mL/min (severa).</li>
      <li><b>G5:</b> Tasa de filtración glomerular (TFG) menor a 15 mL/min (falla renal/enfermedad renal crónica [ERC] terminal).</li>
    </ul>

    <h4>Albuminuria</h4>
    <ul>
      <li><b>A1:</b> Menor a 30 mg/g (normal o ligeramente elevada).</li>
      <li><b>A2:</b> 30–300 mg/g (moderadamente elevada).</li>
      <li><b>A3:</b> Mayor a 300 mg/g (gravemente elevada).</li>
    </ul>

    <h3>Manifestaciones clínicas</h3>
    <p>Se manifiesta clínicamente por un conjunto de alteraciones sistémicas que derivan de la pérdida progresiva y sostenida de la función renal: aparece fatiga intensa por anemia y acúmulo de toxinas, edema por retención de sodio y agua, hipertensión arterial (HTA) por activación del sistema renina-angiotensina, prurito urémico, calambres, alteraciones del sueño, náuseas, disgeusia metálica, piel amarillenta, y en fases avanzadas encefalopatía urémica, pericarditis urémica, anorexia y caquexia; además, la enfermedad renal crónica (ERC) genera alteraciones óseo-minerales (hipocalcemia, hiperfosfatemia, hiperparatiroidismo secundario) que producen dolor óseo y fracturas, y una marcada inmunosupresión que aumenta el riesgo de infecciones.</p>

    <h3>Diagnóstico de ERC</h3>
    <p>Se establece cuando existe una tasa de filtración glomerular (TFG) &lt;60 mL/min/1,73 m² por ≥3 meses o marcadores de daño renal persistente (albuminuria, alteraciones estructurales, sedimento patológico), y siempre se clasifica según el sistema Causa-Grado-Albuminuria (CGA): la causa (diabetes, hipertensión, glomerulopatías, tóxicos, hereditarias), el grado de filtración (G1–G5 según Chronic Kidney Disease Epidemiology Collaboration [CKD-EPI]), y la albuminuria (A1–A3), porque esta combinación determina el riesgo de progresión y cardiovascular. Según su etapa puede manifestarse:</p>
    <ul>
      <li><b>Etapas tempranas (G1–G2):</b> Generalmente asintomática. Puede haber hipertensión arterial (HTA), proteinuria o hematuria.</li>
      <li><b>Etapas intermedias (G3a–G3b):</b> Inicio de complicaciones metabólicas: anemia y trastornos metabólicos óseo-minerales (hipocalcemia, hiperfosfatemia).</li>
      <li><b>Etapas avanzadas (G4–G5):</b> Fatiga extrema, debilidad, hipertrofia ventricular izquierda (HVI), edema, náuseas, vómitos, anorexia, prurito, sequedad de piel, calambres, insomnio, poliuria/nicturia, anuria/oliguria.</li>
    </ul>
    <p>Kidney Disease: Improving Global Outcomes (KDIGO) recomienda la evaluación anual de hemoglobina en G3, semestral (2 veces al año) en G4–G5 y cada 1–3 meses en G5D (diálisis).</p>

    <h3>Tratamiento</h3>
    <p>El tratamiento de la enfermedad renal crónica (ERC) inicialmente es conservador, con dieta y fármacos y, en fases avanzadas (generalmente cuando la tasa de filtración glomerular [TFG] es menor de 10–15 mL/min), sustitutivo con diálisis o trasplante renal. Algunos pacientes, particularmente los de mayor edad, con un alto grado de comorbilidades y una expectativa de vida corta, pueden beneficiarse del tratamiento conservador de soporte y/o paliativo (sin diálisis). Los objetivos del tratamiento conservador son: 1) tratar la enfermedad causal de la enfermedad renal crónica (ERC) si es posible, y también las causas reversibles de empeoramiento de la función renal; 2) implementar intervenciones que retrasan la progresión del daño renal; 3) prevenir y/o tratar las complicaciones asociadas con la enfermedad renal crónica (ERC); 4) prevenir y/o tratar las enfermedades concomitantes, y 5) preparar adecuadamente al paciente para el inicio del tratamiento sustitutivo con diálisis o trasplante renal, o del tratamiento conservador de soporte y/o paliativo. Además, se deben evaluar periódicamente los fármacos que toma el paciente para evitar los que sean nefrotóxicos, ajustar la dosis de los que se eliminan por vía renal, medir niveles séricos en algunos casos y comprobar posibles interacciones medicamentosas.</p>

    <h4>Pilares del tratamiento KDIGO 2026</h4>
    <ul>
      <li><b>Terapia combinada:</b> Uso de inhibidores del cotransportador sodio-glucosa tipo 2 (iSGLT2), inhibidores de la enzima convertidora de angiotensina (IECA) o antagonistas de los receptores de angiotensina II (ARA-II), antagonistas de receptores de mineralocorticoides (ARM) y estatinas para frenar la progresión y proteger el corazón. El objetivo es una presión arterial sistólica (PAS) &lt;120 mm Hg (Kidney Disease: Improving Global Outcomes [KDIGO]). Los inhibidores de la enzima convertidora de angiotensina (IECA) o antagonistas de los receptores de angiotensina II (ARA-II) son de elección si la albuminuria es &gt;30 mg/g.</li>
      <li><b>Manejo de la diabetes:</b> Metas de hemoglobina glucosilada (HbA1c) personalizadas (&lt;6,5% – &lt;8,0%), priorizando inhibidores del cotransportador sodio-glucosa tipo 2 (iSGLT2) y uso de monitorización continua de glucosa (MCG).</li>
      <li><b>Metabolismo mineral:</b> Se busca mantener el calcio y el fosfato en concentración cercana a lo normal (estadios 3–5).</li>
      <li><b>Manejo de la anemia (actualización 2026):</b>
        <ul>
          <li><b>Hierro:</b> Monitoreo frecuente. Evaluar suspensión si ferritina &gt;700 ng/mL o saturación de transferrina (TSAT) elevada según criterio clínico.</li>
          <li><b>Agentes estimulantes de la eritropoyesis (AEE):</b> Continúan como primera línea.</li>
          <li><b>Inhibidores del factor inducible por hipoxia prolil hidroxilasa (HIF-PH) (nuevos):</b> Alternativa para pacientes sin respuesta adecuada a agentes estimulantes de la eritropoyesis (AEE), dificultad en administración parenteral o preferencia oral.</li>
        </ul>
      </li>
      <li><b>Estilo de vida:</b> Reducción de ingesta de sal (&lt;100 mmol/día) y ajuste de la dieta según el estadio: 0,8 g/kg de peso al día (en enfermedad renal crónica [ERC] 4–5) e individualizar si &lt;0,8 g/kg de peso al día.</li>
    </ul>
  `
},

'mi-15': {
  title: 'Dengue',
  html: `
    <p>Es una enfermedad infecciosa viral aguda causada por el <b>virus del dengue (DENV)</b> y transmitida principalmente por la picadura de mosquitos hembra del género <i><b>Aedes</b></i> (<i>Aedes aegypti</i> y <i>Aedes albopictus</i>). Es una enfermedad sistémica y dinámica con un amplio espectro clínico que abarca desde cuadros febriles autolimitados hasta formas graves caracterizadas por <b>extravasación plasmática</b>, choque hipovolémico, hemorragias graves o daño orgánico severo.</p>

    <h2>ETIOLOGÍA, EPIDEMIOLOGÍA Y TRANSMISIÓN</h2>
    <p><b>Agente etiológico:</b> El virus del dengue pertenece al género <i>Flavivirus</i> (familia <i>Flaviviridae</i>); es un virus ARN monocatenario con envoltura que posee <b>4 serotipos antigénicamente distintos (DENV-1, DENV-2, DENV-3 y DENV-4)</b>. La infección por un serotipo confiere inmunidad permanente específica contra ese serotipo (homóloga), pero sólo inmunidad cruzada transitoria (de 2 a 12 meses) frente a los demás.</p>
    <p><b>Epidemiología:</b> Es endémico en más de 100 países de regiones tropicales y subtropicales (latitudes entre 35° norte y 35° sur), incluyendo América Central y del Sur, el Caribe, el sudeste asiático, África, el subcontinente indio y el Pacífico occidental. Se estiman entre <b>50 y 100 millones de infecciones anuales</b> en todo el mundo, con alrededor de 20.000 muertes.</p>
    <p><b>Mecanismos de transmisión:</b></p>
    <ul>
      <li><b>Vectorial (Principal):</b> Picadura del mosquito <i>Aedes</i> infectado. El virus circula en la sangre del humano (viremia) durante <b>2 a 7 días</b>; el mosquito adquiere el virus al picar durante esta fase y, tras un período de incubación extrínseco, lo transmite al picar repetidamente a personas susceptibles.</li>
      <li><b>Otras vías (Excepcionales):</b> Transmisión vertical (durante el embarazo o perinatal), transfusiones sanguíneas y trasplante de órganos.</li>
    </ul>

    <h2>FISIOPATOLOGÍA</h2>
    <p>Tras la inoculación cutánea, el virus infecta células dendríticas y macrófagos, diseminándose por vía linfática y hematógena. Las infecciones secundarias por un serotipo heterólogo conllevan mayor riesgo de enfermedad grave debido al fenómeno de <b>amplificación dependiente de anticuerpos (ADE)</b>: los anticuerpos heterólogos no neutralizantes formados en una infección previa se unen al nuevo serotipo y facilitan su entrada a través de receptores Fc hacia monocitos y macrófagos. Esto desencadena una tormenta de citocinas inflamatorias y activación del complemento que altera la permeabilidad del endotelio vascular, provocando <b>extravasación plasmática</b>, hemoconcentración, hipovolemia y choque, sumado a trombocitopenia y coagulopatía.</p>

    <h2>MANIFESTACIONES CLÍNICAS Y CLASIFICACIÓN (OPS/OMS)</h2>
    <p>Tras un período de incubación de <b>3 a 15 días</b> (habitualmente 4 a 10 días), la enfermedad evoluciona en tres fases clínicas bien definidas: <b>fase febril</b>, <b>fase crítica</b> y <b>fase de recuperación</b>.</p>
    <p><b>Fases evolutivas:</b></p>
    <ul>
      <li><b>Fase febril (días 1 a 3):</b> Inicio súbito de fiebre elevada (hasta 40 °C) acompañada de escalofríos, cefalea intensa, dolor retroorbitario (que empeora con los movimientos oculares), mialgias y artralgias intensas («fiebre rompehuesos»), bradicardia relativa, inyección conjuntival, exantema maculoso transitorio, adenopatías generalizadas y síntomas digestivos o respiratorios leves.</li>
      <li><b>Fase crítica (días 4 a 7):</b> Coincide con la defervescencia (caída rápida de la temperatura). Mientras la mayoría de los pacientes mejora, aquellos con aumento de la permeabilidad capilar presentan extravasación plasmática, elevación del hematocrito y descenso brusco de plaquetas, pudiendo evolucionar hacia el choque hipovolémico.</li>
      <li><b>Fase de recuperación (después del día 7):</b> Reabsorción gradual del líquido extravasado en las siguientes 48–72 horas, estabilización hemodinámica, mejoría del apetito y aparición ocasional de un exantema maculopapuloso tardío pruriginoso («islas blancas en un mar rojo»).</li>
    </ul>

    <p><b>Clasificación clínica vigente según gravedad (OPS/OMS)</b></p>
    <table>
      <thead>
        <tr>
          <th>Categoría clínica</th>
          <th>Criterios diagnósticos</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Dengue sin signos de alarma</b></td>
          <td><b>Fiebre habitual de 2 a 7 días más dos o más manifestaciones:</b> náuseas/vómitos, exantema, cefalea/dolor retroorbitario, mialgias/artralgias, petequias o prueba del torniquete positiva, y leucopenia.</td>
        </tr>
        <tr>
          <td><b>Dengue con signos de alarma</b></td>
          <td>Todo caso de dengue que, cerca de la caída de la fiebre, presenta uno o más signos de alarma: <b>dolor abdominal intenso y continuo</b> (o a la palpación), <b>vómitos persistentes</b>, acumulación clínica de líquidos (ascitis, derrame pleural o pericárdico), <b>sangrado de mucosas</b>, <b>letargo o irritabilidad</b>, hepatomegalia &gt; 2 cm, y <b>aumento progresivo del hematocrito</b> concomitante con caída rápida de plaquetas.</td>
        </tr>
        <tr>
          <td><b>Dengue grave</b></td>
          <td>Presencia de al menos uno de los siguientes criterios:<br>1. <b>Extravasación grave de plasma:</b> Conduce a choque (taquicardia, extremidades frías, llenado capilar &gt; 2 s, pulso débil, presión diferencial ≤ 20 mm Hg o hipotensión) o acumulación de líquidos con dificultad respiratoria.<br>2. <b>Hemorragia grave:</b> Hematemesis, melena, metrorragia voluminosa o sangrado del SNC.<br>3. <b>Compromiso grave de órganos:</b> Daño hepático (AST o ALT ≥ 1.000 U/L), alteración de la conciencia/encefalopatía, miocarditis o insuficiencia renal.</td>
        </tr>
      </tbody>
    </table>

    <h2>DIAGNÓSTICO</h2>
    <p>El diagnóstico es clínico-epidemiológico y se confirma mediante pruebas de laboratorio seleccionadas según el día de evolución de la enfermedad (diagnóstico diferencial obligado con malaria, zika, chikungunya y leptospirosis).</p>
    <p><b>Pruebas específicas según fase de la enfermedad:</b></p>
    <p><b>Fase aguda (días 1 a 5 desde el inicio de los síntomas):</b> Detección directa del virus mediante <b>RT-PCR en tiempo real</b> (identifica el serotipo específico) o detección del <b>antígeno viral NS1</b> en suero mediante ELISA o pruebas rápidas.</p>
    <p><b>Fase de convalecencia (a partir del día 5–6):</b> Pruebas serológicas mediante <b>ELISA de captura de IgM (MAC-ELISA)</b>. La detección de IgG en sueros pareados permite diferenciar infección primaria de secundaria, teniendo en cuenta posibles reacciones cruzadas con otros flavivirus como el virus Zika (siendo la prueba de neutralización por reducción de placas el estándar de referencia serológico).</p>
    <p><b>Hallazgos en el laboratorio clínico:</b></p>
    <ul>
      <li><b>Hemograma completo:</b> Leucopenia precoz (2.000–4.000/µL hacia el día 4–5), trombocitopenia progresiva y <b>hemoconcentración</b> (aumento del hematocrito &gt; 20% respecto al basal), que constituye el marcador clave de fuga plasmática.</li>
      <li><b>Otros estudios:</b> Elevación moderada de transaminasas (AST &gt; ALT), hipoalbuminemia y albuminuria leve en el uroanálisis.</li>
    </ul>

    <h2>TRATAMIENTO (GUÍAS OPS/OMS)</h2>
    <p>No existe tratamiento antiviral específico; el manejo se basa en la reposición oportuna y controlada de líquidos según la clasificación clínica y el grupo de intervención.</p>
    <p><b>Medidas generales y control sintomático:</b></p>
    <ul>
      <li><b>Antipirético y analgésico de elección:</b> <b>Paracetamol (acetaminofén)</b>. En <b>adultos</b>: <b>500–1.000 mg por vía oral cada 6 a 8 horas</b> (dosis máxima de <b>4 g/día</b>).</li>
      <li>En <b>niños</b>: <b>10–15 mg/kg/dosis cada 6 horas</b> (dosis máxima de <b>60 mg/kg/día</b>).</li>
      <li><b>Fármacos estrictamente contraindicados:</b> Todos los <b>AINE</b> (ibuprofeno, diclofenaco, ketoprofeno, naproxeno), <b>ácido acetilsalicílico (aspirina)</b> (por riesgo de hemorragia grave, gastritis erosiva y síndrome de Reye en niños), corticosteroides y antibióticos profilácticos. Tampoco deben administrarse fármacos por vía intramuscular.</li>
    </ul>

    <p><b>Esquema de manejo según grupos clínicos (OPS/OMS):</b></p>
    <table>
      <thead>
        <tr>
          <th>Grupo</th>
          <th>Perfil del paciente</th>
          <th>Conducta y reposición hídrica</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Grupo A</b></td>
          <td>Dengue sin signos de alarma, tolera vía oral, diuresis normal y sin comorbilidades.</td>
          <td><b>Manejo ambulatorio:</b> Reposo en cama, hidratación oral abundante (sales de rehidratación oral, jugos naturales, agua; evitar agua sola exclusivamente), paracetamol y vigilancia diaria de signos de alarma.</td>
        </tr>
        <tr>
          <td><b>Grupo B1</b></td>
          <td>Dengue sin signos de alarma pero con <b>condiciones asociadas o riesgo social</b> (embarazo, &lt; 1 año, &gt; 65 años, obesidad, diabetes, cardiopatía, nefropatía, anticoagulados o dificultad de acceso médico).</td>
          <td><b>Observación / Hospitalización:</b> Estimular líquidos vía oral; si no tolera, iniciar <b>cristaloides intravenosos</b> (solución salina al 0,9% o Ringer lactato) a dosis de mantenimiento (<b>2–3 mL/kg/h</b>) y vigilar signos vitales y hematocrito.</td>
        </tr>
        <tr>
          <td><b>Grupo B2</b></td>
          <td><b>Dengue con signos de alarma.</b></td>
          <td><b>Hospitalización inmediata:</b> Administrar <b>cristaloides isotónicos i.v.</b> (Ringer lactato o salino al 0,9%) iniciando con <b>10 mL/kg en 1 hora</b>. Si mejora, reducir progresivamente a <b>5–7 mL/kg/h</b> por 2–4 horas, luego a <b>3–5 mL/kg/h</b> por 2–4 horas y mantener a <b>2–3 mL/kg/h</b> según respuesta clínica y hematocrito.</td>
        </tr>
        <tr>
          <td><b>Grupo C</b></td>
          <td><b>Dengue grave</b> (choque, sangrado grave o daño orgánico).</td>
          <td><b>Cuidados intensivos (UCI):</b> Reanimación inmediata con <b>cristaloides isotónicos i.v. a 20 mL/kg en 15–30 minutos</b> (repetible hasta 2–3 bolos si persiste el choque). Al estabilizar, reducir escalonadamente a 10 mL/kg/h (1–2 h), luego 5–7 mL/kg/h y 3–5 mL/kg/h. Transfundir concentrado globular o sangre total sólo ante hemorragia grave o caída brusca del hematocrito sin mejoría clínica.</td>
        </tr>
      </tbody>
    </table>

    <h2>PREVENCIÓN Y VACUNACIÓN</h2>
    <p><b>Control vectorial y barreras físicas</b></p>
    <p>Se basa en la eliminación de criaderos de <i>Aedes</i> (recipientes con agua estancada), uso de larvicidas, fumigación en brotes, repelentes cutáneos (DEET, picaridina) y aislamiento del paciente bajo mosquiteros durante los primeros 5–7 días (fase virémica) para cortar la cadena de transmisión.</p>
    <p><b>Inmunización (Vacunas aprobadas):</b></p>
    <ul>
      <li><b>TAK-003 (Qdenga®):</b> Vacuna tetravalente de virus vivos atenuados aprobada en múltiples países de América Latina (como Brasil y Argentina), Europa y recomendada por la OMS en entornos de alta carga de enfermedad (esquema de <b>2 dosis separadas por 3 meses</b> en personas de 6 a 16 años, independientemente del estado serológico previo).</li>
      <li><b>CYD-TDV (Dengvaxia®):</b> Vacuna tetravalente aprobada en áreas endémicas seleccionadas (como Puerto Rico) para individuos de <b>9 a 16 años con infección previa confirmada por laboratorio</b> (esquema de <b>3 dosis a los 0, 6 y 12 meses</b>). Requiere cribado serológico previo obligatorio, ya que su aplicación en personas seronegativas aumenta el riesgo de dengue grave ante una primoinfección posterior.</li>
    </ul>
  `
},

'mi-16': {
  title: 'Paludismo (malaria)',
  html: `
    <p>Es una enfermedad infecciosa producida por protozoos parásitos del género <i><b>Plasmodium</b></i> y transmitida por la picadura de mosquitos hembra del género <i><b>Anopheles</b></i> infectados. Constituye la parasitosis humana más importante en términos de morbilidad y mortalidad global, con transmisión en 106 países donde habitan cerca de tres mil millones de personas y aproximadamente 2.000 fallecimientos diarios.</p>

    <h2>ETIOLOGÍA, EPIDEMIOLOGÍA Y TRANSMISIÓN</h2>
    <p><b>Agente etiológico</b></p>
    <p>Cinco especies principales de <i>Plasmodium</i> infectan al ser humano (<i>P. falciparum</i>, <i>P. vivax</i>, <i>P. ovale</i> —con dos formas simpátricas—, <i>P. malariae</i> y, en el sudeste asiático, <i>P. knowlesi</i> de origen simio). <i>P. falciparum</i> causa casi todas las muertes por paludismo, mientras que <i>P. vivax</i> y <i>P. ovale</i> generan formas hepáticas latentes (<b>hipnozoítos</b>) responsables de recaídas tardías.</p>
    <p><b>Epidemiología y transmisión</b></p>
    <p>Predomina en regiones tropicales y subtropicales, con transmisión vectorial principal por mosquitos <i>Anopheles</i> (que requieren vivir más de siete días para completar la esporogonia según la temperatura ambiental) y vías excepcionales por transfusión sanguínea, accidentes percutáneos, uso compartido de agujas, trasplante o transmisión vertical. La reactivación en zonas tropicales se vincula a farmacorresistencia parasitaria, resistencia insecticida del vector y migraciones humanas.</p>

    <h2>FISIOPATOLOGÍA</h2>
    <p>Tras la inoculación de <b>esporozoítos</b> por la picadura del mosquito, el parásito cumple la <b>esquizogonia preeritrocítica</b> en el hígado (liberando de 10.000 a &gt; 30.000 merozoítos por hepatocito) y luego invade los eritrocitos para iniciar el ciclo asexuado (48 h en <i>P. falciparum</i>, <i>P. vivax</i> y <i>P. ovale</i>; 24 h en <i>P. knowlesi</i>; 72 h en <i>P. malariae</i>), alcanzando el umbral sintomático alrededor de los 50 parásitos/µL. La rotura eritrocítica libera merozoítos, hemozoína y antígenos que activan macrófagos y citocinas proinflamatorias responsables de la fiebre, mientras que la inmunidad adquirida tras exposiciones repetidas genera <b>premunición</b> (infección asintomática con parasitemia de bajo nivel).</p>
    <p>En <i>P. falciparum</i>, los eritrocitos infectados expresan la proteína de membrana <b>PfEMP1</b> en protuberancias superficiales a las 12–15 horas, mediando <b>citoadherencia</b> al endotelio vascular (vía ICAM-1 en encéfalo, condroitinsulfato B en placenta y CD36 en otros tejidos), <b>formación de rosetas</b> y <b>aglutinación</b>. Este <b>secuestro microvascular</b> obstruye capilares y vénulas en órganos vitales, altera la deformabilidad eritrocitaria y hace que la parasitemia periférica subestime la carga parasitaria real. Ciertos polimorfismos eritrocitarios (como el rasgo drepanocítico HbA/S, hemoglobinas C o E, talasemias, ovalocitosis y deficiencia de G6PD) confieren protección parcial frente a la enfermedad grave o mortal por <i>P. falciparum</i>.</p>
    <table>
      <thead>
        <tr>
          <th>Característica</th>
          <th><i>P. falciparum</i></th>
          <th><i>P. vivax</i></th>
          <th><i>P. ovale</i></th>
          <th><i>P. malariae</i></th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Fase intrahepática</b></td>
          <td>~5,5 días</td>
          <td>~8 días</td>
          <td>~9 días</td>
          <td>~15 días</td>
        </tr>
        <tr>
          <td><b>Ciclo eritrocítico</b></td>
          <td>48 horas</td>
          <td>48 horas</td>
          <td>~50 horas</td>
          <td>72 horas</td>
        </tr>
        <tr>
          <td><b>Eritrocitos preferidos</b></td>
          <td>Cualquier edad (predilección jóvenes)</td>
          <td>Reticulocitos y jóvenes (&lt; 14 días)</td>
          <td>Reticulocitos</td>
          <td>Eritrocitos envejecidos</td>
        </tr>
        <tr>
          <td><b>Morfología / Pigmento</b></td>
          <td>Anillos finos; gametocitos en media luna/plátano; pigmento negro</td>
          <td>Anillos grandes y trofozoítos irregulares; puntos de Schüffner; amarillo-marrón</td>
          <td>Eritrocitos ovales agrandados; puntos de Schüffner; marrón oscuro</td>
          <td>Formas en banda/rectangulares; pigmento marrón-negro</td>
        </tr>
        <tr>
          <td><b>Hipnozoítos / Recaídas</b></td>
          <td>No</td>
          <td>Sí</td>
          <td>Sí</td>
          <td>No</td>
        </tr>
      </tbody>
    </table>

    <h2>MANIFESTACIONES CLÍNICAS</h2>
    <p>El cuadro inicial es inespecífico y similar a una virosis leve: malestar general, cefalea (sin rigidez de nuca ni fotofobia), fatiga, molestias abdominales, náuseas, vómitos, hipotensión ortostática y fiebre irregular que puede superar los 40 °C en niños y no inmunes, con paroxismos periódicos más sugestivos de <i>P. vivax</i> o <i>P. ovale</i>. En la infección no complicada suelen observarse anemia leve, esplenomegalia (tras varios días en no inmunes o habitual por exposición repetida en endémicos), hepatomegalia leve e ictericia leve transitoria en adultos, sin exantema tipo exantema vírico ni petequias habituales.</p>
    <p><b>Manifestaciones de paludismo grave por <i>P. falciparum</i>:</b></p>
    <p><b>Paludismo cerebral:</b> Coma profundo o persistente &gt; 30 minutos tras convulsión generalizada (encefalopatía simétrica difusa sin irritación meníngea), convulsiones repetidas (más frecuentes en niños) y anomalías retinianas (hemorragias retinianas, opacidades focales, papiledema).</p>
    <p><b>Acidosis / Acidemia:</b> pH arterial &lt; 7,25 (o &lt; 7,3 como indicador pronóstico), bicarbonato plasmático &lt; 15 mmol/L o lactato venoso &gt; 5 mmol/L, manifestada por respiración acidótica o disneica.</p>
    <p><b>Anemia grave e hipoglucemia:</b> Hematocrito &lt; 15% o hemoglobina &lt; 5 g/dL (con parasitemia &gt; 10.000/µL), y glucosa plasmática &lt; 2,2 mmol/L (&lt; 40 mg/dL), particularmente crítica en niños y gestantes.</p>
    <p><b>Compromiso renal, pulmonar y hemodinámico:</b> Creatinina sérica &gt; 265 µmol/L (&gt; 3,0 mg/dL) o diuresis &lt; 400 mL/24 h en adultos (&lt; 12 mL/kg en niños), edema pulmonar no cardiógeno (con alta mortalidad y riesgo de empeorar con sobrecarga hídrica) y choque (PAS &lt; 80 mm Hg en adultos o &lt; 50 mm Hg en niños de 1–5 años, llenado capilar &gt; 2 s).</p>
    <p><b>Otras manifestaciones graves y de mal pronóstico:</b> Hiperparasitemia (&gt; 5% en no inmunes o &gt; 10% en general; mortalidad incrementada &gt; 100.000 parásitos/µL y alta &gt; 500.000/µL), ictericia significativa (bilirrubina &gt; 50 µmol/L o &gt; 3 mg/dL con disfunción orgánica), sangrado o coagulación intravascular diseminada, convulsiones (&gt; 2 en 24 h), postración extrema, hemoglobinuria, hipotermia (&lt; 36,5 °C), leucocitosis (&gt; 12.000/µL), plaquetas &lt; 50.000/µL, pigmento en &gt; 20% de parásitos o &gt; 5% de neutrófilos.</p>
    <p><b>Embarazo y complicaciones crónicas:</b> En el embarazo aumenta el riesgo de aborto, bajo peso al nacer, parto prematuro, muerte fetal, anemia materna y paludismo grave (sobre todo en transmisión inestable o con coinfección por VIH), mientras que el paludismo congénito ocurre en &lt; 5%. Entre las complicaciones crónicas destacan la <b>esplenomegalia palúdica hiperreactiva</b> (esplenomegalia marcada, hepatomegalia, IgM elevada y riesgo de infección bacteriana grave o evolución linfoproliferativa) y la <b>nefropatía palúdica cuartana</b> (síndrome nefrótico asociado a infecciones crónicas o repetidas por <i>P. malariae</i>).</p>

    <h2>DIAGNÓSTICO</h2>
    <p>La demostración de formas asexuales del parásito en sangre periférica es fundamental, repitiendo los frotis cada 12–24 horas durante dos días si el inicial es negativo ante sospecha clínica. El <b>frotis de gota gruesa</b> (sin fijar, teñido con Giemsa a pH 7,2 u otra tinción de Romanowsky) concentra el parásito 40–100 veces y ofrece alta sensibilidad (~0,001% de parasitemia), mientras que el <b>frotis de gota fina</b> (fijado con metanol) permite identificar con mayor precisión la especie, los estadios parasitarios, el pigmento en neutrófilos y cuantificar el porcentaje de eritrocitos infectados.</p>
    <p>Las <b>pruebas diagnósticas rápidas (PDR)</b> inmunocromatográficas detectan antígenos como <b>PfHRP2</b> (específica de <i>P. falciparum</i>, pudiendo persistir positiva semanas tras curar la infección), <b>LDH</b> o <b>aldolasa</b> con rapidez y sensibilidad cercana a la gota gruesa, pero sin cuantificar la parasitemia. La tinción fluorescente con <b>naranja de acridina</b> acelera la detección en bajas parasitemias sin especificar especie, y la <b>PCR</b> es útil en centros especializados o estudios epidemiológicos para especies, infecciones mixtas o portadores asintomáticos, mientras que la serología no sirve para el diagnóstico agudo.</p>
    <p>En el laboratorio general suelen observarse anemia normocítica normocrómica, trombocitopenia habitual (~105/µL o menor en casos graves), leucocitos normales o elevados en cuadros severos con monocitosis, linfopenia y eosinopenia iniciales, elevación de reactantes de fase aguda y, en formas graves, acidosis metabólica, hipoglucemia, hiponatremia, hipoalbuminemia y elevación de lactato, BUN, creatinina, bilirrubina, transaminasas y CPK. En el paludismo cerebral, el LCR suele mostrar presión de apertura alrededor de 160 mm con proteínas ligeramente elevadas (&lt; 1,0 g/L) y escasa celularidad.</p>

    <h2>TRATAMIENTO</h2>
    <p>En el <b>paludismo no complicado</b> por <i>P. vivax</i>, <i>P. ovale</i>, <i>P. malariae</i> o <i>P. knowlesi</i>, se emplea <b>cloroquina</b> oral (25 mg de base/kg repartidos, o 10 mg base/kg inicial seguido de 5 mg/kg a las 12, 24 y 36 h, o 10 mg/kg a las 24 h y 5 mg/kg a las 48 h) o un régimen ACT donde exista resistencia a cloroquina. Para <i>P. falciparum</i> no complicado en áreas endémicas, la OMS recomienda <b>combinaciones basadas en artemisinina (ACT)</b> en 3 días (como artemeter-lumefantrina, artesunato-mefloquina, dihidroartemisinina-piperaquina, artesunato-amodiaquina o artesunato-sulfadoxina-pirimetamina), reservando pautas de 7 días con artesunato o quinina más doxiciclina, tetraciclina o clindamicina (evitando tetraciclinas/doxiciclina en gestantes y &lt; 8 años) o atovacuona-proguanilo como segunda línea o en casos seleccionados.</p>
    <p>Para el <b>tratamiento radical</b> de <i>P. vivax</i> y <i>P. ovale</i> (eliminación de hipnozoítos) se administra <b>primaquina</b> durante 14 días (0,5 mg base/kg/día en zonas tropicales o 0,25 mg base/kg/día en zonas templadas) tras descartar deficiencia de G6PD (en deficiencia leve puede usarse 0,75 mg base/kg/semana, máx. 45 mg, durante 8 semanas, y está contraindicada en deficiencia grave o embarazo, donde se mantiene cloroquina semanal 5 mg base/kg hasta el parto). En infecciones por <i>P. falciparum</i> en áreas endémicas (fuera de embarazo y lactancia), puede añadirse una dosis única de primaquina (0,25 mg base/kg) como gametocitocida.</p>
    <p>En el <b>paludismo grave</b> (o cuando no es posible la vía oral), el fármaco de elección es <b>artesunato parenteral</b> (2,4 mg/kg i.v. o i.m. al ingreso, a las 12 h, 24 h y luego cada 24 h; 3 mg/kg en niños &lt; 20 kg), pasando a vía oral al tolerar líquidos. Si no se dispone de artesunato, se utilizan artemeter i.m. o quinina/quinidina intravenosa con control estricto de velocidad y monitorización cardíaca (especialmente con quinidina por prolongación de QTc y arritmias), ajustando mantenimiento tras 48 horas si hay insuficiencia renal o gravedad persistente sin reducir la dosis inicial. El manejo de soporte incluye glucosa i.v. continua y bolo ante hipoglucemia (&lt; 2,2 mmol/L), transfusión lenta de glóbulos rojos/sangre si el hematocrito cae &lt; 20% o con anemia grave/acidosis, benzodiazepinas i.v./rectal para convulsiones, antibióticos empíricos de amplio espectro (cubriendo <i>Salmonella</i> y gramnegativos) ante sospecha de septicemia o deterioro brusco en niños/casos graves, y <b>hemofiltración o hemodiálisis</b> precoz en insuficiencia renal aguda o acidosis grave, evitando glucocorticoides en dosis altas, manitol, heparina, adrenalina/bolos excesivos o fenobarbital sin soporte ventilatorio.</p>

    <h2>PREVENCIÓN Y QUIMIOPROFILAXIS</h2>
    <p>La prevención combina control vectorial (mosquiteros tratados con insecticida de larga duración, rociado residual, eliminación de criaderos), diagnóstico y tratamiento oportuno, intervenciones preventivas en poblaciones vulnerables (tratamiento preventivo intermitente o quimioprevención estacional) y educación sanitaria. Las vacunas antipalúdicas (como RTS,S) muestran eficacia parcial y decreciente a mediano plazo, por lo que no sustituyen el control del vector ni la quimioprofilaxis.</p>
    <p>La <b>quimioprofilaxis</b> se selecciona según la resistencia local a fármacos, comorbilidades y características del viajero, iniciándose antes de la exposición y manteniéndose tras salir de la zona endémica (7 días tras salir con atovacuona-proguanilo o primaquina; 4 semanas con cloroquina, hidroxicloroquina, mefloquina o doxiciclina), recordando que ninguna profilaxis es 100% infalible y que los fármacos deben adquirirse en fuentes confiables.</p>
    <table>
      <thead>
        <tr>
          <th>Fármaco profiláctico</th>
          <th>Indicación principal</th>
          <th>Dosificación habitual (Adultos / Pediátrica)</th>
          <th>Restricciones y precauciones clave</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Atovacuona-proguanilo</b></td>
          <td>Zonas con <i>P. falciparum</i> resistente a cloroquina o mefloquina</td>
          <td>Adultos: 250/100 mg VO 1 vez/día con alimentos/lácteos; Pediátrica: según peso (≥ 5 kg)</td>
          <td>Contraindicada en depuración de creatinina &lt; 30 mL/min; datos limitados en embarazo y &lt; 5 kg</td>
        </tr>
        <tr>
          <td><b>Cloroquina</b></td>
          <td>Sólo zonas con <i>P. falciparum</i> sensible a cloroquina o sólo <i>P. vivax</i></td>
          <td>Adultos: 300 mg base (500 mg sal) VO 1 vez/semana; Pediátrica: 5 mg base/kg (8,3 mg sal/kg) semanal (máx. 300 mg base)</td>
          <td>Puede exacerbar psoriasis; segura en embarazo</td>
        </tr>
        <tr>
          <td><b>Hidroxicloroquina</b></td>
          <td>Alternativa a cloroquina en zonas sensibles o <i>P. vivax</i></td>
          <td>Adultos: 310 mg base (400 mg sal) VO 1 vez/semana; Pediátrica: 5 mg base/kg (6,5 mg sal/kg) semanal (máx. 310 mg base)</td>
          <td>Puede exacerbar psoriasis</td>
        </tr>
        <tr>
          <td><b>Doxiciclina</b></td>
          <td>Zonas con <i>P. falciparum</i> resistente</td>
          <td>Adultos: 100 mg VO 1 vez/día; Pediátrica (≥ 8 años): 2 mg/kg/día (hasta dosis de adulto)</td>
          <td>Contraindicada en embarazo y niños &lt; 8 años; fotosensibilidad y candidiasis vaginal</td>
        </tr>
        <tr>
          <td><b>Mefloquina</b></td>
          <td>Zonas con <i>P. falciparum</i> resistente (incluyendo gestantes en áreas resistentes)</td>
          <td>Adultos: 228 mg base (250 mg sal) VO 1 vez/semana; Pediátrica: 4,6 mg base/kg (5 mg sal/kg) semanal</td>
          <td>Precaución/evitar en depresión, ansiedad, psicosis, convulsiones o trastornos de conducción cardíaca</td>
        </tr>
        <tr>
          <td><b>Primaquina</b></td>
          <td>Prevención en predominio de <i>P. vivax</i> o profilaxis terminal (14 días tras salir)</td>
          <td>Adultos: 30 mg base VO 1 vez/día; Pediátrica: 0,5 mg base/kg VO 1 vez/día (con alimentos)</td>
          <td>Obligatorio descartar deficiencia de G6PD; contraindicada en embarazo y lactancia (salvo G6PD normal confirmada en lactante)</td>
        </tr>
      </tbody>
    </table>
  `
},

'mi-17': {
  title: 'Leptospirosis',
  html: `
    <p>Es una zoonosis de distribución mundial producida por espiroquetas del género <i><b>Leptospira</b></i>, que afecta a diversas especies de animales salvajes y domésticos y se transmite al ser humano por contacto directo con animales infectados o con un medio ambiente contaminado. Presenta un amplio espectro clínico que abarca desde un síndrome febril inespecífico hasta formas graves con afección multiorgánica y elevada mortalidad.</p>

    <h2>ETIOLOGÍA</h2>
    <p><b>Agente etiológico</b></p>
    <p>El género <i>Leptospira</i> está integrado por espiroquetas flexibles y helicoidales de 0,1 µm de diámetro y 6–20 µm de longitud, con estructura de pared similar a otras bacterias gramnegativas pero de débil tinción de Gram, visibles con técnicas de impregnación argéntica o microscopía de campo oscuro.</p>
    <p>Tradicionalmente se dividían en <i>L. interrogans</i> (patógena, con unos 250 serovares agrupados en serogrupos según antígenos compartidos) y <i>L. biflexa</i> (saprófita); actualmente se clasifican genéticamente en 35 especies distribuidas en tres clados filogenéticos, con taxonomía en constante actualización. En la naturaleza se multiplican sólo en el hospedador animal y sobreviven mucho tiempo en agua o superficies húmedas templadas con pH neutro o ligeramente alcalino.</p>

    <h2>EPIDEMIOLOGÍA Y TRANSMISIÓN</h2>
    <p>Afecta a más de 160 especies animales reservorio (sobre todo roedores salvajes, perros y ganado bovino, porcino, ovino y equino), que colonizan los túbulos renales y eliminan leptospiras por la orina. Es una enfermedad predominantemente ocupacional (veterinarios, trabajadores agrícolas, empleados de alcantarillado) y recreativa acuática en zonas tropicales y subtropicales. El contagio ocurre principalmente a través de pequeñas heridas, erosiones cutáneas o mucosas (conjuntiva y nasofaringe) expuestas a agua estancada, terrenos húmedos o tejidos/fluidos contaminados por orina animal, mientras que la inmunidad humoral generada protege únicamente frente al serovar infectante.</p>

    <h2>PATOGENIA</h2>
    <p>Tras penetrar por piel lesionada o mucosas, las leptospiras pasan a la sangre (<b>fase febril o de leptospiremia</b>) y se distribuyen a sangre, líquido cefalorraquídeo (LCR), humor acuoso y la mayoría de los tejidos. Entre el quinto y séptimo día aparecen anticuerpos que opsonizan las bacterias circulantes, haciendo que desaparezcan de la sangre y pasen a eliminarse por la orina durante semanas o meses (<b>fase inmune o de leptospiruria</b>), etapa en la que las formas más graves se asocian a mecanismos inmunomediados aún no del todo aclarados.</p>

    <h2>MANIFESTACIONES CLÍNICAS</h2>
    <p>El período de incubación oscila entre <b>2 y 20 días</b> (habitualmente 7 a 12 días). Cerca del 15% de las infecciones son subclínicas (sólo detectables por seroconversión) y, entre los casos sintomáticos, el 90% cursa como forma leve anictérica mientras que una minoría desarrolla la forma grave de elevada mortalidad (5–40%) conocida como <b>enfermedad o síndrome de Weil</b>. Aunque clásicamente se describe como bifásica, suele comportarse de forma monofásica cuando la segunda fase en cuadros leves es breve/ausente o cuando en cuadros graves ambas fases se solapan de manera continua. La leptospirosis puede cursar de forma subclínica (cerca del 15%), como un cuadro anictérico leve (90% de los sintomáticos) o como la forma grave ictérica o <b>síndrome de Weil</b> (mortalidad del 5–40%), pudiendo comportarse de manera bifásica o monofásica.</p>
    <p><b>Fase anictérica inicial (leptospirémica, 4–9 días):</b></p>
    <ul>
      <li>Comienzo brusco con escalofríos y fiebre de 39–40 °C</li>
      <li>Mialgias intensas (espontáneas o a la palpación, sobre todo en pantorrillas y músculos lumbosacros y abdominales) y cefalea intensa resistente a analgésicos habituales</li>
      <li>Anorexia, náuseas, vómitos (a veces simulando abdomen agudo) y en ocasiones diarrea</li>
      <li>Manifestaciones pulmonares (tos, dolor torácico, hemoptisis o distrés respiratorio) en el 25–80%</li>
      <li>Congestión conjuntival (pericorneal o a veces hemorrágica) como signo físico más característico, además de alteraciones neurológicas menos frecuentes (cambio del nivel de conciencia, delirio, alucinaciones, encefalitis, parálisis de pares craneales) o rara colecistitis alitiásica</li>
    </ul>
    <p><b>Fase anictérica tardía (inmune o de leptospiruria, tras 1–3 días de remisión/mejoría):</b></p>
    <ul>
      <li>Reaparición de síntomas más atenuados (fiebre menor o ausente, mialgias y molestias digestivas más leves)</li>
      <li>Reacción meníngea en el 80–90% (sintomática en &lt; 50%, de pocos días y rara vez &gt; 14 días; puede causar 5–13% de meningitis asépticas esporádicas)</li>
      <li>Manifestaciones menos frecuentes como iritis, iridociclitis, coriorretinitis, compromiso neurológico central o periférico (encefalitis, mielitis, neuritis periféricas), miocarditis leve o fiebre pretibial (lesiones eritematosas en región pretibial)</li>
    </ul>
    <p><b>Forma ictérica grave (síndrome de Weil, a partir de los días 4–7):</b></p>
    <ul>
      <li>Ictericia (primer signo de gravedad, a expensas de bilirrubina conjugada, con transaminasas elevadas &lt; 5 veces lo normal y elevación de creatin-fosfocinasa muscular) y fiebre continua</li>
      <li>Hepatomegalia dolorosa de 2–3 traveses de dedo y posible esplenomegalia</li>
      <li>Alteraciones renales constantes (desde sedimento alterado y proteinuria &lt; 1 g/24 h hasta insuficiencia renal o rarísimo síndrome hemolítico-urémico)</li>
      <li>Manifestaciones hemorrágicas (lesiones purpúricas, epistaxis, hemoptisis, hemorragia gastrointestinal o, menos frecuente, hemorragia subaracnoidea, pulmonar o suprarrenal)</li>
      <li>Anemia, trombocitopenia, alteraciones de conciencia, miocarditis y colapso cardiovascular</li>
    </ul>

    <h2>DIAGNÓSTICO</h2>
    <p>Dado que la clínica suele ser inespecífica, los <b>antecedentes epidemiológicos de riesgo</b> son determinantes para sospecharla en el diagnóstico diferencial. En la fase leptospirémica las leptospiras pueden buscarse en sangre y LCR, y a partir del día 5–7 (fase inmune) el diagnóstico se apoya en anticuerpos séricos.</p>
    <p><b>Cultivo y microscopía directa:</b> El aislamiento en medio líquido enriquecido con ácidos grasos de cadena larga (<b>EMJH</b>) y la observación en <b>campo oscuro</b> tienen sensibilidad ≤ 30% y utilidad clínica limitada, pero el cultivo es fundamental a nivel epidemiológico para identificar los serovares circulantes.</p>
    <p><b>Serología:</b> La <b>aglutinación microscópica con lectura en campo oscuro (MAT)</b> es la técnica de referencia (específica de serogrupo, restringida a centros de referencia por su complejidad); la <b>hemaglutinación indirecta</b> ofrece alta sensibilidad y especificidad (100% y 94%), y los <b>enzimoinmunoanálisis (ELISA) de IgM</b> específicos de género permiten el diagnóstico en una sola muestra.</p>
    <p><b>Biología molecular:</b> Las técnicas moleculares específicas de género representan el único método diagnóstico precoz, aunque aún no están estandarizadas.</p>
    <p>En el paludismo encefálico/meníngeo el LCR muestra presión media de apertura cercana a 160 mm con proteínas &lt; 1,0 g/L y celularidad escasa, mientras que en la leptospirosis la afectación meníngea cursa con pleocitosis (inicialmente polimorfonuclear y luego mononuclear), hiperproteinorraquia moderada y glucorraquia normal durante cerca de dos semanas.</p>

    <h2>TRATAMIENTO</h2>
    <p>Se recomienda iniciar tratamiento antibiótico precoz (penicilina o doxiciclina) pese a que la evidencia definitiva es debatida:</p>
    <ul>
      <li><b>Penicilina G:</b> 6–8 millones de UI diarias durante 7 días (útil incluso en cuadros graves o tardíos; puede desencadenar reacción de Jarisch-Herxheimer controlada con glucocorticoides).</li>
      <li><b>Doxiciclina:</b> 200 mg/día durante 7 días como alternativa en hipersensibilidad a penicilina.</li>
      <li><b>Medidas de soporte:</b> Tratamiento sintomático y manejo de las complicaciones orgánicas.</li>
    </ul>

    <h2>PROFILAXIS</h2>
    <p>El control del reservorio ha tenido resultados variables, mientras que las modificaciones ambientales y sanitarias drenaje de terrenos, sustitución de cultivos, protección individual, mecanización agrícola, control sanitario de animales importados y construcciones a prueba de roedores han mostrado mayor eficacia. En animales domésticos se emplean vacunas inactivadas que protegen frente a la infección pero no impiden el estado de portador.</p>
  `
},

'mi-18': {
  title: 'Meningitis',
  html: `
    <h2>Meningitis</h2>
    <p>Es una inflamación aguda de las capas que cubren el cerebro y la médula espinal (meninges), específicamente las leptomeninges (piamadre y aracnoides).</p>

    <h2>Clasificación</h2>

    <h3>Según la etiología</h3>
    <p><b>Meningitis infecciosa:</b></p>
    <ul>
      <li>Bacteriana</li>
      <li>Viral</li>
      <li>Fúngica</li>
      <li>Parasitarias</li>
    </ul>
    <p><b>Meningitis no infecciosa:</b></p>
    <ul>
      <li><b>Enfermedades autoinmunitarias:</b> lupus eritematoso sistémico, sarcoidosis y vasculitis.</li>
      <li><b>Reacciones a medicamentos:</b> puede incluir antibióticos y antiinflamatorios no esteroides (AINEs).</li>
      <li><b>Cáncer:</b> como linfomas o leucemias. También puede ocurrir meningitis secundaria a metástasis en el sistema nervioso central.</li>
      <li><b>Trauma o lesiones</b></li>
      <li><b>Postquirúrgica</b></li>
    </ul>

    <h3>Según el tiempo de evolución</h3>
    <ul>
      <li><b>Aguda:</b> síntomas de inicio rápido y duración menor o igual a 5 días.</li>
      <li><b>Subaguda:</b> síntomas con duración de más de 5 días pero menos de 4 semanas.</li>
      <li><b>Crónica:</b> síntomas persistentes por más de 4 semanas.</li>
    </ul>

    <h3>Según el fluido cefalorraquídeo (LCR)</h3>
    <ul>
      <li><b>Meningitis linfoide:</b> predomina el aumento de linfocitos en el LCR, típico de la meningitis viral.</li>
      <li><b>Meningitis neutrofílica:</b> predomina el aumento de neutrófilos en el LCR, característica de la meningitis bacteriana.</li>
      <li><b>Meningitis mixta:</b> puede presentar características de ambas.</li>
    </ul>

    <h2>Etiología y factores de riesgo</h2>

    <h3>Bacteriana</h3>
    <p><b>Según grupo de riesgo y condiciones:</b></p>
    <ul>
      <li><i>Streptococcus pneumoniae</i>: adultos en general, otitis media, sinusitis y neumonía reciente.</li>
      <li><i>Neisseria meningitidis</i>: causante de meningococcemia; adolescentes y adultos jóvenes en espacios cerrados.</li>
      <li><i>Haemophilus influenzae</i> tipo b: niños no vacunados e inmunodeficiencia humoral.</li>
      <li><i>E. coli</i>, <i>Klebsiella</i> y <i>Listeria monocytogenes</i>: recién nacidos, traumatismos craneoencefálicos e inmunocomprometidos.</li>
    </ul>
    <p><b>Bacteriana postquirúrgica:</b></p>
    <ul>
      <li><i>Staphylococcus aureus</i></li>
      <li><i>Staphylococcus epidermidis</i></li>
      <li><i>Pseudomonas aeruginosa</i></li>
    </ul>
    <p><b>Otras bacterias:</b></p>
    <ul>
      <li><i>Mycobacterium tuberculosis</i></li>
      <li><i>Treponema pallidum</i> (sífilis)</li>
    </ul>

    <h3>Viral</h3>
    <ul>
      <li>Enterovirus</li>
      <li>Virus de la parotiditis</li>
      <li>Virus del herpes simple</li>
      <li>Virus de la varicela-zoster</li>
      <li>Citomegalovirus</li>
    </ul>

    <h3>Fúngica</h3>
    <ul>
      <li><i>Cryptococcus neoformans</i></li>
      <li><i>Coccidioides</i></li>
    </ul>

    <h3>Parasitaria</h3>
    <ul>
      <li><i>Angiostrongylus cantonensis</i></li>
    </ul>

    <p><b>Meningococcemia vs. meningitis:</b> La meningococcemia no es igual a meningitis, pero pueden cursar juntas y es un motivo de urgencia.</p>

    <h2>Grupos etarios más afectados</h2>
    <ul>
      <li><b>Recién nacidos y lactantes (0–2 años):</b> por sistema inmunológico inmaduro; tiene alta tasa de mortalidad y secuelas neurológicas.</li>
      <li><b>Niños (2–5 años):</b> alta incidencia, especialmente por <i>Haemophilus influenzae</i> y en ausencia de vacunación.</li>
      <li><b>Niños (6–12 años):</b> riesgo moderado.</li>
      <li><b>Adultos mayores (&gt;60 años):</b> riesgo aumentado por comorbilidad y sistema inmunológico debilitado.</li>
    </ul>

    <h2>Vía de entrada</h2>
    <ul>
      <li><b>Diseminación hematógena:</b> es la vía más común. Los patógenos ingresan al torrente sanguíneo desde un foco infeccioso en otra parte del cuerpo (por ejemplo, vías respiratorias, oído medio o senos paranasales). Las infecciones localizadas en áreas próximas al SNC pueden extenderse directamente a las meninges, por ejemplo: otitis media o mastoiditis, sinusitis y abscesos cerebrales o epidurales.</li>
      <li><b>Traumatismos o procedimientos invasivos:</b> lesiones en la cabeza o intervenciones quirúrgicas que comprometen la barrera meníngea pueden permitir la entrada directa de microorganismos. Ejemplos: fracturas de cráneo con apertura del espacio meníngeo, cirugías neurológicas y uso de dispositivos invasivos como catéteres ventriculares.</li>
      <li><b>Diseminación por vía nerviosa:</b> algunos virus pueden llegar al SNC a través de los nervios periféricos, como el virus del herpes simple o el virus de la rabia.</li>
    </ul>

    <h2>Fisiopatología</h2>
    <p>La dividiremos en tres niveles que el patógeno debe superar para poder llegar al líquido cefalorraquídeo y producir la infección:</p>

    <h3>Nivel 1: Mucosas</h3>
    <p><b>Primer nivel de defensa (vías respiratorias, oídos, senos paranasales):</b> estos patógenos colonizan en estas mucosas, donde interactúan factores del huésped y factores de la bacteria o del virus.</p>
    <ul>
      <li><b>Aparato mucociliar y defensa epitelial:</b> el primer factor de las mucosas es el epitelio que tiene un aparato mucociliar especializado en barrer para luego destruir esas bacterias o virus que se pegan a la mucosa.</li>
      <li><b>Evasión mediante fimbrias:</b> algunas bacterias poseen fimbrias que les permiten adherirse al epitelio e inhibir la acción del aparato mucociliar.</li>
      <li><b>Secreción de IgA:</b> las mucosas secretan de manera general IgA (inmunoglobulina A).</li>
      <li><b>Evasión mediante IgA proteasa y cápsula:</b> otras bacterias producen IgA proteasa y una cápsula, que es un factor de virulencia importante que les permite sobrevivir a estos mecanismos de defensa; en este caso la bacteria se adapta y avanza al siguiente nivel.</li>
    </ul>

    <h3>Nivel 2: Sangre</h3>
    <p><b>Diseminación hematógena:</b> igualmente intervienen factores del huésped y factores de la bacteria.</p>
    <ul>
      <li><b>Vía alterna del complemento y cápsula bacteriana:</b> en el huésped encontramos la activación de la vía alterna del complemento, pero muchas bacterias tienen cápsulas que inhiben su activación, impidiendo la fagocitosis y permitiendo que la bacteria se perpetúe dentro del aparato vascular.</li>
      <li><b>Anticuerpos específicos y supervivencia intracelular:</b> por parte del huésped ocurre la creación de anticuerpos específicos, pero sucede un fenómeno recurrente en bacterias, virus y parásitos: estos agentes infecciosos pueden sobrevivir dentro de las células del sistema inmunitario; son fagocitados, pero dentro de los macrófagos, por ejemplo, no son destruidos sino que proliferan dentro de ellos, permitiéndoles sobrevivir en la sangre. Por lo tanto, la bacteria provoca una bacteriemia y avanza al siguiente nivel.</li>
    </ul>

    <h3>Nivel 3: Barrera hematoencefálica</h3>
    <ul>
      <li><b>Uniones estrechas endoteliales:</b> el factor del huésped más importante es que los capilares de la barrera hematoencefálica tienen uniones estrechas en el endotelio; por lo tanto, no hay transporte paracelular, limitándose el transporte de sustancias y de cualquier patógeno (bacteria, virus o parásito) que quiera entrar.</li>
      <li><b>Mecanismos de invasión y virulencia:</b> se ha estudiado que se producen enzimas específicas para bacterias específicas en la barrera hematoencefálica, y entre los factores de virulencia destaca el transporte dentro de la fagocitosis, donde las bacterias viajan dentro de células del sistema inmune y atraviesan la barrera hematoencefálica dentro de ellas.</li>
      <li><b>Alteración de la permeabilidad endotelial:</b> las bacterias pueden provocar daño directo en el endotelio, alterando su permeabilidad y aumentando la facilidad de entrada de estos patógenos.</li>
      <li><b>Llegada al espacio meníngeo:</b> la bacteria se adapta a la barrera hematoencefálica y finalmente llega a producir la meningitis.</li>
    </ul>

    <h2>Clínica</h2>
    <ul>
      <li><b>Triada clásica:</b> solo el 44% de los pacientes presentan la triada clásica (fiebre, rigidez de nuca y alteración del estado mental).</li>
      <li><b>Fiebre:</b> ~95%; puede estar ausente en inmunosuprimidos y ancianos.</li>
      <li><b>Cefalea:</b> 90%; intensa de inicio súbito, a menudo no responde a analgésicos.</li>
      <li><b>Rigidez de nuca:</b> 80%; hallazgo clásico, puede estar ausente en fase inicial o en pacientes debilitados.</li>
      <li><b>Alteración del estado mental:</b> 70%; confusión, somnolencia o coma en casos graves.</li>
      <li><b>Convulsiones:</b> 20–30%; frecuentes al inicio o en <i>Listeria</i>; pueden ser focales o generalizadas.</li>
      <li><b>Petequias y púrpura:</b> ~20% en <i>N. meningitidis</i>; característico y diferencial de meningococcemia.</li>
      <li><b>Déficit neurológico focal:</b> ~15–25%; parálisis de nervios craneales, hemiparesia y afasia.</li>
      <li><b>Náuseas y vómitos:</b> frecuentes.</li>
      <li><b>Fotofobia y fonofobia:</b> variables.</li>
    </ul>

    <h3>Orientación clínica según etiología</h3>
    <ul>
      <li><b>Meningitis viral por herpes zoster o herpes simple:</b> se sospecha ante lesiones genitales asociadas o antecedentes de herpes genital o labial, y ante la presencia de erupción cutánea dolorosa en banda (culebrilla) formada por máculas y posterior pápulas agrupadas.</li>
      <li><b>Meningitis fúngica:</b> su clínica es típica pero progresiva, a diferencia de la bacteriana, y se sospecha en pacientes expuestos a factores de riesgo como VIH/SIDA, exposición a heces de aves o murciélagos, o residencia en zonas endémicas.</li>
      <li><b>Meningitis parasitaria:</b> se sospecha en pacientes con síntomas clásicos más factores de riesgo como vivir o viajar a zonas tropicales o subtropicales, o consumo de alimentos crudos o mal cocidos (especialmente caracoles, babosas, cangrejos de agua dulce, pescado o verduras contaminadas).</li>
    </ul>

    <h3>Neonatos y lactantes</h3>
    <p>En neonatos y lactantes la clínica es más sutil: irritabilidad, somnolencia, letargo, abombamiento de fontanelas, rechazo de alimentos, vómitos, convulsiones y, en ocasiones, ausencia de fiebre.</p>

    <h3>Signos meníngeos específicos</h3>
    <p>Estos signos son poco sensibles y su ausencia no excluye meningitis:</p>
    <ul>
      <li><b>Signo de Brudzinski:</b> flexión involuntaria de las caderas y rodillas al flexionar el cuello.</li>
      <li><b>Signo de Kernig:</b> dolor y resistencia al extender la rodilla con la cadera flexionada.</li>
    </ul>

    <h3>Complicaciones</h3>
    <p>Pueden aparecer en cualquier momento del curso de la enfermedad:</p>
    <ul>
      <li><b>Edema cerebral:</b> suele ocurrir en las primeras 24–48 horas; es más frecuente en la neumocócica (20%) y en la tuberculosa (40%), pudiendo producir hipertensión intracraneal (HIC).</li>
      <li><b>Convulsiones y epilepsias:</b> si son prolongadas sugieren una complicación cerebrovascular y se asocian con mayor frecuencia a secuelas neurológicas.</li>
      <li><b>Hidrocefalia:</b> en ocasiones requiere la colocación de un drenaje ventricular externo.</li>
      <li><b>Pérdida de audición:</b> transitoria o permanente, por daño del VIII par craneal o la cóclea.</li>
      <li><b>Déficits motores:</b> hemiparesia o cuadriparesia; la mayoría mejora, pero pueden producir discapacidad a largo plazo.</li>
      <li><b>Deterioro cognitivo:</b> alteraciones de memoria, concentración y dificultades de aprendizaje.</li>
    </ul>

    <h2>Diagnóstico</h2>

    <h3>Historia clínica y anamnesis</h3>
    <ul>
      <li><b>Datos personales:</b> edad, antecedentes médicos (diabetes mellitus, VIH, cáncer, trasplantes, infecciones recientes, traumatismos), datos epidemiológicos (hacinamiento) y vacunación (especialmente contra meningococo, <i>Haemophilus influenzae</i> tipo b y neumococo).</li>
      <li><b>Exposición o factores de riesgo:</b> contacto con personas hospitalizadas, viajes recientes, traumatismos craneales, inmunosupresión y uso de dispositivos invasivos.</li>
      <li><b>Inicio y evolución de los síntomas:</b> cuándo comenzaron, duración y si han empeorado. En la meningitis bacteriana el inicio es rápido con fiebre alta repentina, cefalea intensa, náuseas y vómitos que empeoran progresivamente en horas a días; en la meningitis viral suele empezar con síntomas inespecíficos de síndrome viral que pasan desapercibidos y luego presentan síntomas típicos de meningitis.</li>
    </ul>

    <h3>Punción lumbar y análisis del líquido cefalorraquídeo (LCR)</h3>
    <p>La punción lumbar (LP) para análisis del LCR debe ser la primera elección de diagnóstico a menos que esté contraindicada (por ejemplo, en hipertensión intracraneal, lesión ocupante de espacio [LOE], trombocitopenia marcada, infección local en el sitio de inserción lumbar o inestabilidad hemodinámica como shock o insuficiencia respiratoria).</p>

    <table>
      <thead>
        <tr>
          <th>Etiología</th>
          <th>Aspecto</th>
          <th>Células</th>
          <th>Glucosa</th>
          <th>Proteínas</th>
          <th>Lactato</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Bacteriana</b></td>
          <td>Color turbio</td>
          <td>Leucocitosis elevada (1000–5000/mm³), PMN (&gt;80%); predominan los neutrófilos</td>
          <td>Disminuida (&lt;40 mg/dL o &lt;40% sangre)</td>
          <td>Elevadas (&gt;100 mg/dL)</td>
          <td>Elevado (&gt;3.5 mmol/L)</td>
        </tr>
        <tr>
          <td><b>Viral</b></td>
          <td>Color claro</td>
          <td>Leucocitos moderadamente altos (10–500/mm³); predominan linfocitos</td>
          <td>Normal o levemente baja</td>
          <td>Moderadamente elevadas (50–100 mg/dL)</td>
          <td>Normal o levemente elevado</td>
        </tr>
        <tr>
          <td><b>Fúngica</b></td>
          <td>Xantocromía o claro</td>
          <td>Leucocitos (10–500/mm³); predominan linfocitos</td>
          <td>Normal o disminuida (&lt;40 mg/dL)</td>
          <td>Elevadas (&gt;100 mg/dL)</td>
          <td>Elevadas (&gt;3.5 mol/L)</td>
        </tr>
        <tr>
          <td><b>Parasitaria</b></td>
          <td>Claro o incoloro</td>
          <td>Pleocitosis a predominio de eosinófilos</td>
          <td>Normal o disminuida (&lt;40 mg/dL)</td>
          <td>Elevadas (&gt;100 mg/dL)</td>
          <td>Ligeramente elevada</td>
        </tr>
        <tr>
          <td><b>Tuberculosa</b></td>
          <td>Claro o ligeramente turbio</td>
          <td>Leucocitosis moderada (100–1000/mm³); predominan linfocitos</td>
          <td>Disminuida (&lt;45 mg/dL)</td>
          <td>Elevadas (&gt;100 mg/dL)</td>
          <td>Elevado</td>
        </tr>
      </tbody>
    </table>

    <p><b>Notas diagnósticas del LCR:</b> para diferenciar el diagnóstico entre meningitis bacteriana y fúngica se realiza una prueba de antígeno criptocócico (hongo <i>Cryptococcus neoformans</i>). La meningitis bacteriana se descarta si finalmente no crecen bacterias en el cultivo de líquido cefalorraquídeo.</p>

    <h3>Escala Bacterial Meningitis Score (BMS) de Nigrovic</h3>
    <table>
      <thead>
        <tr>
          <th>Componentes</th>
          <th>Puntuación</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Tinción de Gram en LCR positiva</td>
          <td>2</td>
        </tr>
        <tr>
          <td>Recuento absoluto de neutrófilos (RAN) en LCR igual o &gt;1000 células/mm³</td>
          <td>1</td>
        </tr>
        <tr>
          <td>Proteínas en LCR igual o &gt;80 mg/dL</td>
          <td>1</td>
        </tr>
        <tr>
          <td>RAN en sangre periférica igual o &gt;10.000 células/mm³</td>
          <td>1</td>
        </tr>
        <tr>
          <td>Convulsiones antes o al momento de la admisión</td>
          <td>1</td>
        </tr>
      </tbody>
    </table>

    <ul>
      <li><b>BMS de 0 puntos:</b> bajo riesgo de meningitis bacteriana.</li>
      <li><b>BMS igual o &gt;2 puntos:</b> alta probabilidad de meningitis bacteriana; indica uso de tratamiento antibiótico.</li>
    </ul>

    <h3>Estudios microbiológicos y neuroimagen</h3>
    <ul>
      <li><b>Cultivo de LCR:</b> se usa para aislar y cultivar microorganismos presentes en el líquido cefalorraquídeo e identificar definitivamente el agente causal, permitiendo realizar pruebas de sensibilidad antimicrobiana para guiar el tratamiento específico. Sus limitaciones incluyen que puede tardar desde 24 horas hasta varias semanas (en tuberculosis), que la administración previa de antibióticos puede disminuir la tasa de positividad y que algunas bacterias o virus no crecen en cultivo o requieren técnicas especiales.</li>
      <li><b>PCR multiplex o FilmArray:</b> permite detectar simultáneamente varios patógenos (bacterias, virus, hongos) en una sola muestra e identifica material genético incluso si el cultivo es negativo o si se administraron antibióticos antes de la toma de muestra, ofreciendo un diagnóstico rápido y preciso en pocas horas. Sus limitaciones son el costo elevado, la disponibilidad limitada en algunos centros y la posibilidad de no detectar patógenos no incluidos en el panel.</li>
      <li><b>Hemocultivo:</b> es complementario al LCR, solo resulta positivo en el 50–70% de los casos y debe tomarse antes del uso de antibióticos para detectar bacteriemia e identificar el microorganismo; su limitación es que no detecta virus ni agentes no bacterianos.</li>
      <li><b>Neuroimagen (TC cerebral):</b> NUNCA es la primera elección por su tardanza de resultados y no debe retrasar el inicio del tratamiento si se sospecha meningitis; se indica solo si hay signos de hipertensión intracraneal, déficit focal y convulsiones. En la TC de cráneo se busca principalmente descartar complicaciones graves como edema cerebral, hidrocefalia, infartos venosos, abscesos o hemorragias y signos de presión intracraneal.</li>
    </ul>

    <h2>Tratamiento</h2>

    <h3>Bacteriana: tratamiento antibiótico empírico</h3>
    <table>
      <thead>
        <tr>
          <th>Escenario clínico</th>
          <th>Antibióticos / Adjunto</th>
          <th>Dosis (Adultos)</th>
          <th>Consideraciones</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Adulto inmunocompetente &lt;50 años</b></td>
          <td>Ceftriaxona + Vancomicina</td>
          <td>Ceftriaxona 2 g IV cada 12 h + Vancomicina 15–20 mg/kg IV cada 8–12 h</td>
          <td>Cubre <i>S. pneumoniae</i> y <i>N. meningitidis</i>; ajustar según cultivos y sensibilidad.</td>
        </tr>
        <tr>
          <td><b>&gt;50 años o inmunosuprimido</b></td>
          <td>Ceftriaxona + Vancomicina + Ampicilina</td>
          <td>Ampicilina 2 g IV cada 4 h (junto a los esquemas empíricos indicados)</td>
          <td>Añadir ampicilina para cubrir <i>Listeria monocytogenes</i>.</td>
        </tr>
        <tr>
          <td><b>Alergia grave a betalactámicos</b></td>
          <td>Vancomicina + Moxifloxacino ± TMP-SMX</td>
          <td>Moxifloxacino 400 mg IV/día + TMP-SMX 5 mg/kg IV cada 6–8 h</td>
          <td>Evita betalactámicos; cubre <i>Listeria</i> y gérmenes comunes.</td>
        </tr>
        <tr>
          <td><b>Tratamiento dirigido: <i>S. pneumoniae</i></b></td>
          <td>Penicilina G o Ceftriaxona</td>
          <td>Penicilina G 4 millones U IV cada 4 h (si sensible) o mantener ceftriaxona</td>
          <td>Si es resistente, mantener vancomicina + ceftriaxona.</td>
        </tr>
        <tr>
          <td><b>Tratamiento dirigido: <i>N. meningitidis</i></b></td>
          <td>Penicilina G o Ceftriaxona</td>
          <td>Igual que arriba</td>
          <td>Alta sensibilidad; aislamiento por 24 h tras iniciar antibióticos.</td>
        </tr>
        <tr>
          <td><b>Tratamiento dirigido: <i>Listeria monocytogenes</i></b></td>
          <td>Ampicilina + Gentamicina</td>
          <td>Ampicilina 2 g IV cada 4 h + Gentamicina 3–5 mg/kg/día IV (dividido en 2–3 dosis)</td>
          <td>Duración ≥21 días; gentamicina solo si el paciente la tolera.</td>
        </tr>
        <tr>
          <td><b>Tratamiento dirigido: <i>H. influenzae</i></b></td>
          <td>Ceftriaxona</td>
          <td>2 g IV cada 12 h</td>
          <td>Duración típica: 7–10 días.</td>
        </tr>
        <tr>
          <td><b>Adjunto recomendado</b></td>
          <td>Dexametasona</td>
          <td>Dexametasona 10 mg IV cada 6 h x 4 días</td>
          <td>Iniciar 10–20 min antes o con la primera dosis antibiótica; disminuye complicaciones neurológicas, especialmente en meningitis por <i>S. pneumoniae</i>.</td>
        </tr>
      </tbody>
    </table>

    <h3>Viral</h3>
    <ul>
      <li><b>Manejo habitual:</b> es un proceso autolimitado; la mayoría de los pacientes mejoran en un período de 7–10 días y la clínica no es agresiva, por lo que el manejo es sintomático.</li>
      <li><b>Herpes zoster o herpes simple:</b> tratamiento empírico con Aciclovir 8 mg/kg cada 8 horas por 21 días.</li>
      <li><b>Empeoramiento clínico:</b> si los pacientes empeoran clínicamente, tratarlos como una meningitis bacteriana aguda hasta que se descarte, incluso si se sospecha causa viral.</li>
    </ul>

    <h3>Fúngica</h3>
    <p>Tratamiento empírico con Anfotericina B liposomal + flucitosina 0.7–1 mg/kg/día por 2–4 semanas (si es grave, de 4–6 semanas). Luego de mejoría clínica se recomienda fluconazol 400–800 mg VO por 6–8 semanas.</p>

    <h3>Parasitaria</h3>
    <p>Generalmente es autolimitada; se trata sintomáticamente con analgésicos y corticoesteroides (prednisolona en tabletas) para reducir la inflamación y el dolor.</p>

    <h3>Tuberculosa</h3>
    <p>Tratamiento de la tuberculosis conocido por al menos 9–12 meses. NO DEXAMETASONA.</p>
  `
},

'mi-19': {
  title: 'Hipotiroidismo',
  html: `
 
    <p>Es una situación clínica caracterizada por un déficit de secreción de hormonas tiroideas, originada por una alteración orgánica o funcional del tiroides o por un déficit de estimulación de la hormona tirotropa (TSH). Según el nivel en el que se produzca el fallo, se clasifica en primario (alteración en la glándula tiroidea), secundario (insuficiente secreción de TSH por fallo adenohipofisario) y terciario (alteración con origen en el hipotálamo), mientras que el hipotiroidismo subclínico corresponde a situaciones asintomáticas con T4 libre normal y TSH elevada.</p>

    <h2>PREVALENCIA Y EPIDEMIOLOGÍA</h2>
    <p>El hipotiroidismo es una entidad frecuente con predominio en el sexo femenino. Diversos estudios epidemiológicos señalan una incidencia anual del 3,5‰ en mujeres y del 0,6‰ en varones, con una prevalencia de TSH elevada del 4,6% en la población (0,3% de hipotiroidismo clínico y 4,3% subclínico). La tiroiditis atrófica autoinmunitaria constituye la forma más común en el adulto, con marcado predominio femenino y aumento progresivo con la edad hasta alcanzar una prevalencia del 6%-7% en mujeres mayores de 60 años y del 10% al sumar el hipotiroidismo subclínico.</p>
    <p>En la población adulta de Cataluña, la prevalencia de disfunción tiroidea no conocida es del 5,3% (3,8% hipotiroidismo y 1,5% hipertiroidismo), afectando con mayor frecuencia a las mujeres, mientras que en mayores de 60 años asciende al 10,2% (6,9% hipotiroidismo y 3,3% hipertiroidismo) con cifras similares en ambos sexos. Por su parte, la incidencia de hipotiroidismo congénito se estima en 1 caso por cada 4.000 recién nacidos.</p>

    <h3>Etiología</h3>
    <p>El hipotiroidismo por tiroiditis autoinmunitaria es la causa más frecuente en el adulto, y los cuadros postiroidectomía o posterapia con radioyodo son habituales y de fácil identificación clínica. La irradiación cervical por patologías no tiroideas también puede inducir hipotiroidismo, mientras que los defectos del desarrollo glandular destacan en los primeros meses o años de vida, con predominio de disgenesias tiroideas de localización ectópica que van desde la base de la lengua hasta el cartílago tiroides.</p>
    <p>Las causas permanentes por alteraciones orgánicas no autoinmunes del tejido glandular, como la tiroiditis de De Quervain o la amiloidosis, son poco frecuentes, al igual que los defectos en la biosíntesis de hormonas tiroideas, los cuadros secundarios y terciarios del eje hipotálamo-hipofisario y la resistencia periférica a las hormonas tiroideas cuando afecta a todos los tejidos.</p>
    <table>
      <thead>
        <tr>
          <th>Categoría</th>
          <th>Principales causas</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Hipotiroidismo primario (déficit estructural o funcional del tiroides)</b></td>
          <td>Tiroiditis autoinmunitaria, tiroidectomía, terapéutica con 131I, radiaciones externas en región cervical, defectos en el desarrollo de la glándula tiroides y alteraciones en la biosíntesis de hormonas tiroideas (defectos congénitos, déficit o exceso yódico, bociógenos vegetales, fármacos)</td>
        </tr>
        <tr>
          <td><b>Hipotiroidismo secundario</b></td>
          <td>Déficit de TSH</td>
        </tr>
        <tr>
          <td><b>Hipotiroidismo terciario</b></td>
          <td>Déficit de TRH</td>
        </tr>
        <tr>
          <td><b>Resistencia periférica</b></td>
          <td>Resistencia periférica a las hormonas tiroideas</td>
        </tr>
      </tbody>
    </table>

    <h3>Anatomía patológica</h3>
    <p>En la mayoría de los casos secundarios a tiroiditis autoinmunitaria existe atrofia glandular, especialmente marcada en las fases avanzadas del proceso. El parénquima es reemplazado por tejido fibroso hialinizado con agregados focales de linfocitos y células plasmáticas, acompañados de restos de epitelio folicular con células de Hürthle (de aspecto eosinófilo) y, en ocasiones, células gigantes multinucleadas de origen histiocítico.</p>

    <h3>Manifestaciones clínicas</h3>
    <p>El término mixedema debe reservarse para las formas graves o complicadas con afección dérmica derivadas de un hipotiroidismo severo no tratado y de larga evolución. El inicio suele ser insidioso y atenuado durante largo tiempo, dificultando la sospecha clínica. Los pacientes presentan intolerancia al frío (y posible hipotermia en casos graves), astenia, hiporexia con peso normal o aumentado por retención hidrosalina y depósito de tejido mucoide, voz ronca y áspera por infiltración mucoide laríngea y lingual, y una glándula tiroides casi nunca palpable por evolución hacia la atrofia.</p>
    <p>La tumefacción cutánea del mixedema del adulto no deja fóvea a la presión digital y se localiza sobre todo en cara, nuca y dorso de manos y pies, asociándose a piel seca, dura, escamosa y a menudo pálida-amarillenta por anemia, vasoconstricción cutánea e hipercarotenemia. También se observan sequedad y caída del cabello, cejas, pestañas y vello corporal, uñas quebradizas de crecimiento lento, facies característica en cuadros severos prolongados, derrame pericárdico o pleural, macroglosia, estreñimiento, aclorhidria, malabsorción, ascitis excepcional, discreta disfunción renal con hiponatremia dilucional y menor volumen plasmático.</p>
    <p>Puede presentarse anemia normocítica-normocrómica, macrocítica (habitualmente por déficit de vitamina B12; anemia perniciosa en el 12% de los casos autoinmunitarios) o microcítica-hipocrómica (por déficit de hierro). En el sistema nervioso central predominan la bradipsiquia y bradilalia, hipodinamia, indiferencia, ataxia cerebelosa, falta de concentración y memoria, somnolencia, depresión y, en casos extremos y prolongados, agitación, convulsiones o coma, junto con ceguera nocturna, sordera, neuropatías por atrapamiento (sobre todo síndrome del túnel carpiano), retraso de la relajación de los reflejos osteotendinosos con fuerza preservada y elevación sérica de CK y ASAT.</p>
    <p>En el sistema endocrino pueden aparecer hipertrofia e hiperplasia de células tirotropas, hiperprolactinemia inducida por TRH con posible galactorrea, adenoma hipofisario productor de TSH excepcional en cuadros muy prolongados no tratados, semivida prolongada del cortisol con riesgo de insuficiencia suprarrenal ante el estrés si el inicio hormonal es demasiado enérgico, alteraciones gonadales (disminución de la libido, anovulación y polimenorrea en mujeres; disminución de la libido, impotencia y oligospermia en varones) y dislipidemia con elevación de colesterol total, LDL-C, triglicéridos y fosfolípidos.</p>
    <table>
      <thead>
        <tr>
          <th>Síntoma o signo</th>
          <th>Porcentaje (%)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Sequedad de piel</td>
          <td>62-97</td>
        </tr>
        <tr>
          <td>Palidez</td>
          <td>58-67</td>
        </tr>
        <tr>
          <td>Enlentecimiento del lenguaje</td>
          <td>48-91</td>
        </tr>
        <tr>
          <td>Aumento de peso</td>
          <td>48-76</td>
        </tr>
        <tr>
          <td>Ronquera</td>
          <td>48-74</td>
        </tr>
        <tr>
          <td>Disminución de la memoria</td>
          <td>48-66</td>
        </tr>
        <tr>
          <td>Disminución de reflejos osteotendinosos</td>
          <td>46</td>
        </tr>
        <tr>
          <td>Hinchazón de las manos, los pies y la cara</td>
          <td>40-90</td>
        </tr>
        <tr>
          <td>Estreñimiento</td>
          <td>38-61</td>
        </tr>
        <tr>
          <td>Adelgazamiento, sequedad o caída del cabello</td>
          <td>32-57</td>
        </tr>
        <tr>
          <td>Somnolencia, cansancio</td>
          <td>25-98</td>
        </tr>
        <tr>
          <td>Hipertensión arterial</td>
          <td>18</td>
        </tr>
        <tr>
          <td>Trastornos menstruales</td>
          <td>16-58</td>
        </tr>
        <tr>
          <td>Nerviosismo, ansiedad</td>
          <td>13-58</td>
        </tr>
        <tr>
          <td>Bradicardia</td>
          <td>8-14</td>
        </tr>
        <tr>
          <td>Derrame pleural, pericárdico o ascitis</td>
          <td>3-4</td>
        </tr>
      </tbody>
    </table>

    <h3>Diagnóstico</h3>
    <p>El diagnóstico de la forma completa del adulto es sencillo, pero las formas paucisintomáticas son más difíciles de detectar y el hipotiroidismo subclínico asintomático solo se identifica mediante laboratorio. En el recién nacido y el niño los signos iniciales son sutiles, por lo que el cribado universal neonatal mediante T4 y TSH ha supuesto un avance decisivo.</p>
    <p>En el hipotiroidismo primario, la prueba más útil es la TSH basal elevada junto con T4 libre disminuida. Los anticuerpos antitiroideos son imprescindibles para confirmar el origen autoinmunitario, y pueden determinarse anticuerpos anticélula parietal gástrica y otros autoanticuerpos organoespecíficos en formas autoinmunitarias. La gammagrafía y la ecografía tiroidea no están indicadas de rutina en el adulto, pero en lactantes y niños ayudan a identificar tiroides ectópicas; asimismo, la elevación de colesterol, CK, ASAT, LDH y prolactina o la hiponatremia pueden orientar la sospecha.</p>

    <h3>Diagnóstico diferencial</h3>
    <p>En el adulto puede confundirse con síndrome nefrótico y ciertos trastornos hematológicos, mientras que en el niño debe considerarse ante cualquier alteración del desarrollo intelectual, el crecimiento o la maduración esquelética. En todo coma metabólico debe descartarse el coma mixedematoso por su elevada mortalidad, y es fundamental diferenciar las formas primarias de las de origen hipofisario o hipotalámico.</p>

    <h3>Tratamiento del hipotiroidismo</h3>
    <p>El tratamiento consiste en administrar de forma ininterrumpida hormonas tiroideas a dosis adecuadas, siendo la levotiroxina (l-tiroxina, T4) el preparado de elección. En adultos suele iniciarse con 50-100 µg/día hasta alcanzar una dosis de mantenimiento de 110-130 µg/día (1,6 µg/kg/día), individualizando según edad, peso y estado cardíaco.</p>
    <ul>
      <li>En mayores de 60 años o con cardiopatía isquémica, se aconseja iniciar con 25 µg/día e incrementar 25 µg/día cada 3-4 semanas, siendo menores los requerimientos en mayores de 60 años y mayores en el embarazo (habitualmente +50 µg/día; en hipotiroidismo pregestacional, aumentar al menos 25 µg/día al conocer el embarazo y ajustar con el endocrinólogo).</li>
      <li>En gastritis atrófica o hipoclorhidria que reducen la biodisponibilidad de la sal sódica de tiroxina, está indicada la tiroxina líquida.</li>
      <li>La TSH debe controlarse a las 4-6 semanas para titular en incrementos de 25-50 µg/día hasta lograr resolución clínica y TSH entre 0,5 y 2 mU/L (o hasta 5 mU/L en mayores de 65 años; en embarazo, cortes orientativos de 2,5 mU/L en el primer trimestre y 3 mU/L en el segundo y tercer trimestres), pasando luego a control clínico y analítico anual.</li>
      <li>En el hipotiroidismo subclínico con TSH entre 4,5 y 10 mU/L no se recomienda tratamiento sistemático (sobre todo en mayores de 70 años, repitiendo TSH cada 6-12 meses), pero es razonable tratar si hay síntomas, hiperprolactinemia, infertilidad o alteraciones lipídicas; con TSH &gt;10 mU/L se justifica tratar desde el inicio.</li>
      <li>En recién nacidos se inicia con 25 µg/día los primeros 3 días y luego 50 µg/día, buscando mantener T4 total &gt;10 µg/dL durante los primeros 1-2 años y orientándose por clínica y TSH desde los 2 años, con dosis medias orientativas de ~6 µg/kg/día (1-5 años), 4 µg/kg/día (6-10 años) y 3 µg/kg/día (desde los 11 años hasta el final de la adolescencia).</li>
    </ul>
    <table>
      <thead>
        <tr>
          <th>Dirección del cambio</th>
          <th>Circunstancias que modifican las necesidades de levotiroxina</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Aumento de las necesidades</b></td>
          <td>Malabsorción, trastornos gastrointestinales, embarazo y tratamientos farmacológicos: fármacos que bloquean la absorción (colestiramina, sucralfato, hidróxido de aluminio, sulfato ferroso, carbonato de calcio), fármacos que aumentan el aclaramiento de T4 (rifampicina, carbamazepina, fenitoína) y fármacos o situaciones que bloquean la conversión de T4 en T3 (amiodarona, déficit de selenio)</td>
        </tr>
        <tr>
          <td><b>Disminución de las necesidades</b></td>
          <td>Edad ≥ 65 años y tratamiento con andrógenos en la mujer</td>
        </tr>
      </tbody>
    </table>

    <h3>Pronóstico y prevención</h3>
    <p>Con tratamiento adecuado, el adulto hipotiroideo logra una supervivencia normal y suele quedar prácticamente asintomático, mientras que en el recién nacido y el niño el pronóstico depende de la precocidad diagnóstica y del inicio rápido de tiroxina, ya que las alteraciones esqueléticas y del crecimiento pueden volverse permanentes y el retraso mental es menos reversible si se demora el tratamiento. No todos los casos son irreversibles: existen formas transitorias en el adulto (tras tiroidectomía subtotal o hemitiroidectomía, tras radioyodo, en fases evolutivas de ciertas tiroiditis o por amiodarona) en las que puede justificarse observar hasta 6 meses si los síntomas no son importantes. En el recién nacido también puede ser transitorio por déficit de yodo, paso transplacentario de bociógenos o anticuerpos antitiroideos, o exposición masiva a yodo (como povidona yodada en el parto), reevaluándose unas semanas tras suspender o resolverse la causa.</p>
    <p>No existe consenso unánime sobre el cribado universal con TSH en adultos, pero se recomienda cada vez más en mujeres embarazadas o que planean gestación, y de forma obligatoria si tienen antecedente personal o familiar de tiroidopatía, clínica o bocio compatibles, diabetes mellitus tipo 1, enfermedades autoinmunitarias o anticuerpos antitiroideos positivos, pudiendo considerarse también en mayores de 60 años.</p>

    <h2>COMA MIXEDEMATOSO</h2>
    <p>Es una emergencia médica grave y poco común, con elevada mortalidad (hasta el 60% en algunas series), más frecuente en mujeres mayores y en invierno. Suele desencadenarse por exposición al frío, infección, insuficiencia respiratoria, hipoglucemia o consumo de analgésicos mal metabolizados, cursando con coma, signos de hipotiroidismo crónico severo, hipotermia (temperatura rectal &lt;32 °C de mal pronóstico), hiponatremia dilucional y trastornos ventilatorios.</p>

    <h3>Tratamiento del coma mixedematoso</h3>
    <p>Requiere manejo urgente en unidad de cuidados intensivos con terapia hormonal, soporte endocrino y medidas de soporte vital individualizadas.</p>
    <ul>
      <li><b>Hormona tiroidea:</b> Suele indicarse una dosis inicial intravenosa de levotiroxina de 300-600 µg seguida de 100 µg/día IV hasta pasar a vía oral al recuperar conciencia y función digestiva (o alternativamente 25 µg de T3 IV cada 12 h o combinación de T4 y T3), eligiendo dosis iniciales más bajas en pacientes ancianos o con compromiso circulatorio o ventilatorio.</li>
      <li><b>Corticoides:</b> Hidrocortisona obligatoria (50-100 mg IV cada 6-8 h en la fase inicial) para cubrir un posible origen hipotalámico-hipofisario o un déficit funcional de ACTH ante el estrés, retirándola o reduciéndola progresivamente según evolución y etiología.</li>
      <li><b>Líquidos, electrolitos y glucosa:</b> Restringir agua por retención hídrica y movilización de líquido intersticial, administrar sodio solo si la natremia es &lt;125-128 mEq/L, ajustar glucosa (solución glucosada hipertónica si precisa) y asegurar soporte nutricional.</li>
      <li><b>Ventilación, infecciones y temperatura:</b> Corregir hipoxemia e hipercapnia; en ventilación mecánica usar volúmenes corrientes iniciales ≤8 mL/kg y frecuencias bajas (8-10 respiraciones/min) con control gasométrico para evitar alcalosis respiratoria, tratar infecciones de forma adecuada y recalentamiento lento y progresivo solo si la temperatura es &lt;30 °C una vez iniciada la hormona tiroidea.</li>
    </ul>
  `
},

'mi-20': {
  title: 'Hipertiroidismo',
  html: `
    <p>Es un trastorno funcional del tiroides caracterizado por la secreción de cantidades excesivas de hormonas tiroideas. El hipertiroidismo subclínico corresponde a la combinación de una concentración infranormal o indetectable de TSH con concentraciones normales de T3 y T4 (aunque puede presentar síntomas de menor expresión clínica), mientras que en el hipertiroidismo clínico la T3 y/o la T4 están elevadas con una TSH infranormal o indetectable. Entre el 50% y el 80% de los casos se deben a la enfermedad de Graves-Basedow (EGB), seguida en frecuencia por el adenoma tóxico, el bocio multinodular tóxico y diversos tipos de tiroiditis.</p>

    <h2>Prevalencia y Epidemiología</h2>
    <p>La enfermedad de Graves-Basedow presenta una prevalencia aproximada del 0,4%-0,5% en la población, con una incidencia cercana al 2,7% en mujeres y 10 veces menor en hombres, apareciendo sobre todo en la tercera y cuarta décadas de la vida. El adenoma tóxico es relativamente frecuente en zonas con bocio simple y puede llegar a representar hasta el 13% de los hipertiroidismos, con predominio femenino y mayor presentación entre los 30 y 40 años. Por su parte, el bocio multinodular tóxico puede suponer alrededor del 6% de los casos, con más del 50% en sujetos con bocio endémico, predominio en mujeres y aparición habitual a partir de los 50 años como fase nodular final de la evolución natural del bocio simple.</p>

    <h3>Etiología</h3>
    <p>En la EGB existen anticuerpos IgG dirigidos contra el receptor de la TSH (AcTSH-R) que simulan el efecto de la TSH sobre la célula folicular tiroidea, provocando hiperfunción y proliferación con hiperplasia glandular, aunque algunos anticuerpos pueden ser bloqueantes y contribuir a la atrofia e hipotiroidismo. Intervienen alteraciones del tejido tiroideo, disfunciones de la tolerancia inmunológica, predisposición genética (concordancia parcial del 30% en gemelos monocigotos, agregación familiar, asociación en 5%-10% con otras enfermedades autoinmunitarias organoespecíficas y presencia de otros autoanticuerpos organoespecíficos en cerca del 25% de los casos; genes del sistema HLA, inmunoglobulinas, TCR, CTLA-4, PTPN22 y TSH-R) y factores ambientales o desencadenantes como exceso de yodo, infecciones (como <i>Shigella</i>), gran tensión emocional o anticuerpos monoclonales anti-CD52 en esclerosis múltiple (presente en una tercera parte de los pacientes tratados). La oftalmopatía infiltrativa de Graves (OG) se asocia a la expresión de TSH-R en adipocitos y fibroblastos orbitarios (con títulos de AcTSH-R correlacionados con su gravedad), anticuerpos antirreceptor de IGF-1 y citocinas como interferón γ e interleucina 6, produciendo aumento de músculos extraoculares (por glucosaminoglucanos e infiltrado de linfocitos T y macrófagos) y expansión del tejido adiposo y conectivo orbitario.</p>
    <p>En los bocios nodulares tóxicos, el adenoma tóxico aparece con mayor frecuencia en áreas con déficit de yodo (donde las campañas de yodación pueden desencadenar hipertiroidismo transitorio en nódulos pretóxicos), y en el bocio multinodular tóxico la introducción de yodo en zonas deficitarias puede inducir hipertiroidismo transitorio o permanente, participando también genes y oncogenes en el desarrollo de adenomas tiroideos. Entre las causas infrecuentes destacan la tirotoxicosis inducida por yodo o jod-Basedow (incluida la amiodarona, con 37% de yodo y semivida prolongada de 40-100 días junto con la N-desetilamiodarona, que causa disfunción tiroidea en el 15%-20% de los pacientes por exceso de yodo o tiroiditis destructiva), secreción excesiva de TSH, carcinoma folicular, tiroiditis, mola hidatiforme y coriocarcinoma (por sustancias trofoblásticas estimulantes del tiroides, con hiperfunción en ~50% de las molas hidatiformes), estruma ovárico, síndrome de McCune-Albright (mutación en 20q13.2, gen GNAS1) y tirotoxicosis facticia.</p>
    <table>
      <thead>
        <tr>
          <th>Categoría</th>
          <th>Principales causas</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Con captación de radioyodo normal o aumentada</b></td>
          <td>Enfermedades autoinmunitarias (enfermedad de Graves-Basedow); hipertiroidismo por tejido tiroideo autónomo (adenoma tóxico, bocio multinodular tóxico)</td>
        </tr>
        <tr>
          <td><b>Con captación de radioyodo disminuida o ausente</b></td>
          <td>Hipertiroidismo por administración de hormonas tiroideas (dosis excesivas en tratamiento sustitutivo del hipotiroidismo, tratamiento inhibidor de la TSH en carcinoma diferenciado)</td>
        </tr>
        <tr>
          <td><b>Tipos infrecuentes de hipertiroidismo</b></td>
          <td>Secreción excesiva de TSH (con o sin tumor hipofisario); tirotoxicosis inducida por yodo / jod-Basedow (profilaxis del bocio, amiodarona); carcinoma folicular de tiroides; tiroiditis (subaguda de De Quervain, indolora linfocitaria, de Hashimoto); mola hidatiforme y coriocarcinoma; estruma ovárico; síndrome de McCune-Albright; tirotoxicosis facticia</td>
        </tr>
      </tbody>
    </table>

    <h3>Anatomía patológica</h3>
    <p>En la EGB, el tiroides está aumentado de tamaño e hipervascularizado (peso habitual de 30-150 g), con aspecto carnoso y superficie relativamente lisa; microscópicamente destacan hipertrofia e hiperplasia del epitelio folicular (células más altas, a veces con disposición papilar), luz folicular menor con menos coloide, vacuolas de resorción periféricas y abundante infiltración linfoide. En el adenoma tóxico se observa un nódulo único limitado por cápsula fina bien individualizada, casi siempre &gt;2-3 cm, con parénquima homogéneo (a veces con componente quístico o hemorrágico) y folículos heterogéneos con zonas hiperfuncionantes (folículos pequeños o medianos, células cilíndricas de núcleo voluminoso, menos coloide y vesículas de resorción) junto a folículos dilatados o quísticos con coloide y células aplanadas o cúbicas.</p>
    <p>En el bocio multinodular tóxico coexisten nódulos hiperactivos con nódulos no funcionantes (parcialmente involucionados, de fase coloide con folículos llenos de coloide y células aplanadas reactivables, o en involución definitiva con zonas quísticas, fibrosas, hemorrágicas o calcificadas y restos foliculares escasos), además de infiltrados linfoides focales frecuentes. En la tirotoxicosis inducida por amiodarona de tipo 2 (destructiva) se observan histiocitos y abundante coloide sin anomalía tiroidea de base, con posible evolución a fibrosis y destrucción glandular.</p>

    <h3>Manifestaciones clínicas</h3>
    <p>La EGB se caracteriza clásicamente por la tríada de hipertiroidismo, bocio difuso y oftalmopatía, a la que puede sumarse de forma infrecuente la dermopatía infiltrativa, aunque a menudo se presenta de forma incompleta o disociada.</p>
    <p><b>Manifestaciones por sistemas en la EGB</b></p>
    <ul>
      <li><b>Generales, piel y faneras:</b> Por el exceso de hormonas tiroideas y la mayor termogénesis aparecen sensibilidad al calor, sudoración aumentada, piel caliente y húmeda, prurito, eritema palmar, vitíligo, astenia y adelgazamiento en casos severos con apetito conservado o aumentado. También se observan cabello fino y a veces frágil, uñas friables, onicólisis y acropaquia.</li>
      <li><b>Cardiocirculatorio:</b> Disminuyen las resistencias vasculares periféricas y aumenta el gasto cardíaco por mayor volumen sistólico y frecuencia cardíaca casi constante, con pulso saltón, fibrilación auricular en el 10%-20% de los casos (sobre todo en ancianos), mayor frecuencia de prolapso de válvula mitral y posible insuficiencia cardíaca refractaria en casos prolongados no diagnosticados en ancianos.</li>
      <li><b>Digestivo y hematológico:</b> Son habituales el aumento de frecuencia y menor consistencia de las deposiciones (rara vez diarrea intensa), alteraciones de enzimas hepáticas (sobre todo fosfatasas alcalinas), hepatomegalia e ictericia en cuadros graves, así como anemia normocítica-normocrómica o anemia perniciosa.</li>
      <li><b>Neuropsiquiátrico y neuromuscular:</b> Se presentan nerviosismo, agitación, inquietud, taquilalia, hipercinesia, labilidad emocional, insomnio, temblor fino (en manos extendidas, lengua y párpados semicerrados) y reflejos osteotendinosos rápidos y vivos. A nivel muscular destaca la fatigabilidad proximal o miopatía tirotóxica (con posible incapacidad para la marcha en formas graves o parálisis periódica hipopotasémica rara, predominante en varones y frecuente en población oriental).</li>
      <li><b>Endocrino, gonadal y metabólico:</b> Hay aceleración del metabolismo del cortisol y alteraciones gonadales y reproductivas (en hombres, posible aumento inicial de libido con disminución posterior de potencia sexual y rara ginecomastia; en mujeres, oligomenorrea o amenorrea, menor fertilidad y mayor tasa de aborto). El efecto catabólico neto produce lipólisis, ácidos grasos libres aumentados, hipocolesterolemia, balance nitrogenado negativo, tendencia a hipoalbuminemia y resorción ósea con posible hipercalcemia, elevación de fosfatasas alcalinas y desmineralización.</li>
    </ul>
    <p><b>Hallazgos propios de la EGB</b></p>
    <p><b>Bocio difuso:</b> Suele ser moderado o pequeño (a veces grande), uniforme, de superficie lisa y consistencia blanda o firme, con aumento de vascularización, posible sensación pulsátil y soplo tiroideo.</p>
    <p><b>Oftalmopatía:</b> Puede ser no infiltrativa (palpebrorretráctil, bilateral y simétrica, benigna y paralela al hipertiroidismo, con retracción del párpado superior evidenciada por el signo de Graefe al mirar hacia abajo) o infiltrativa (clínica en ~50% de los pacientes; con exoftalmos habitualmente bilateral en un tercio de los casos, medido con exoftalmómetro de Hertel &gt;20 mm en caucásicos y &gt;22 mm en afrocaribeños, congestión vascular, quemosis, epífora, mayor tensión intraorbitaria, paresia oculomotora con estrabismo y diplopía, evolución desigual y no necesariamente paralela a la tirotoxicosis, y afectación del nervio óptico con pérdida visual o ceguera en el 2%-3%).</p>
    <p><b>Dermopatía infiltrativa (mixedema pretibial):</b> Aparece en el 1%-2% de los casos, casi siempre junto a oftalmopatía infiltrativa grave, como induración violácea pretibial por acumulación de mucopolisacáridos ácidos entre haces de colágeno dérmico, a veces con osteoartropatía y acropaquia tiroidea.</p>
    <p><b>Formas clínicas particulares y bocios nodulares tóxicos</b></p>
    <p><b>EGB en situaciones especiales:</b> Destacan la EGB transitoria neonatal por paso transplacentario de AcTSH-R maternos, la aceleración del crecimiento y adelanto de edad ósea con retraso puberal en niños, la presentación menos florida en ancianos, la EGB como causa más frecuente de hipertiroidismo en el embarazo (con bocio, taquicardia y falta de ganancia ponderal pese a apetito conservado) y la crisis tirotóxica.</p>
    <p><b>Adenoma tóxico:</b> Suele hallarse un nódulo único firme, indoloro y de crecimiento lento (habitualmente de 2,5-3 cm al aparecer hipertiroidismo clínico, con captación aumentada o «caliente» inicial que luego inhibe el resto del parénquima) y predominan los síntomas cardiocirculatorios (taquicardia, fibrilación auricular) sin oftalmopatía ni dermopatía infiltrativas.</p>
    <p><b>Bocio multinodular tóxico:</b> La clínica suele ser menos intensa que en la EGB, con bocio grande y visible (a menudo &gt;150 g), nódulos irregulares de consistencia aumentada, sin soplo parenquimatoso y con taquicardia o fibrilación auricular frecuentes.</p>
    <table>
      <thead>
        <tr>
          <th>Grado</th>
          <th>Definición de cambios oculares en la EGB (ATA)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>0</td>
          <td>Ausencia de signos y síntomas físicos</td>
        </tr>
        <tr>
          <td>1</td>
          <td>Presencia de signos (retracción palpebral, mirada fija y brillante y exoftalmos ≤ 22 mm) y ausencia de síntomas</td>
        </tr>
        <tr>
          <td>2</td>
          <td>Afección de tejidos blandos (signos y síntomas)</td>
        </tr>
        <tr>
          <td>3</td>
          <td>Exoftalmos &gt; 22 mm</td>
        </tr>
        <tr>
          <td>4</td>
          <td>Afección de la musculatura orbitaria</td>
        </tr>
        <tr>
          <td>5</td>
          <td>Afección corneal</td>
        </tr>
        <tr>
          <td>6</td>
          <td>Pérdida de visión (afección del nervio óptico)</td>
        </tr>
      </tbody>
    </table>

    <h3>Diagnóstico</h3>
    <p>En la EGB, el diagnóstico se apoya en la clínica y se confirma con T4 libre elevada y TSH inhibida junto con positividad de AcTSH-R (habitualmente con títulos altos de AcTPO y AcTg), pudiendo observarse en laboratorio general hipocolesterolemia, elevación moderada de VSG, discreta leucopenia y anemia, o hipercalcemia moderada; la determinación de AcTSH-R ayuda en el diagnóstico diferencial, en la OG y en el hipertiroidismo neonatal, sin requerirse de rutina ecografía ni gammagrafía tiroideas.</p>
    <p>En el adenoma tóxico el diagnóstico se realiza mediante gammagrafía tiroidea (nódulo hipercaptante), observándose al inicio T3 y T4 normales con TSH en límite bajo, luego TSH inhibida y finalmente elevación de T3 y/o T4 (incluso tirotoxicosis exclusiva por T3).</p>
    <p>En el bocio multinodular tóxico, la palpación/inspección del bocio nodular y la determinación hormonal (incluyendo T3 por posibles formas exclusivas de T3) orientan el cuadro, la ausencia de anticuerpos antitiroideos descarta EGB y la gammagrafía muestra captación heterogénea con nódulos hiperfuncionantes, nódulos hipocaptantes/afuncionales y parénquima total o parcialmente inhibido; si hay duda con EGB evolucionada o con bocio preexistente, los AcTSH-R y anticuerpos antitiroideos aclaran el origen autoinmunitario.</p>
    <p>En cuadros infrecuentes, la captación tiroidea de 131I es baja en jod-Basedow, tiroiditis destructivas (como amiodarona tipo 2, subaguda de De Quervain e indolora linfocitaria), estruma ovárico y tirotoxicosis facticia, donde la tiroglobulina sérica suele estar muy disminuida en la tirotoxicosis facticia y elevada en las restantes causas mencionadas; en hipertiroidismo trofoblástico ayuda la gonadotropina coriónica y en sospecha de estruma ovárico la gammagrafía pélvica con 131I (con cautela ante posibles falsos positivos).</p>

    <h3>Diagnóstico diferencial</h3>
    <p>Debe diferenciarse de cuadros de ansiedad, arritmias, insuficiencia cardíaca o miopatías, así como entre las distintas causas de hipertiroidismo (EGB, bocios nodulares, inducido por yodo o tiroiditis) mediante anamnesis, exploración y captación tiroidea de 131I. La oftalmopatía unilateral (con o sin hipertiroidismo evidente, en cuyo caso debe medirse la TSH plasmática para detectar TSH inhibida sugestiva de OG) requiere distinguirse de tumores u otras lesiones intraorbitarias mediante ecografía, TC o RM orbitarias, que muestran el engrosamiento de la musculatura extraocular y aumento de grasa retroorbitaria característicos de la OG.</p>

    <h3>Pronóstico y tratamiento de la enfermedad de Graves-Basedow</h3>
    <p>La EGB no diagnosticada puede ser grave y con mortalidad relevante en pacientes frágiles, aunque existen remisiones espontáneas o tras fármacos hasta en el 40% de los casos; con tratamiento adecuado el pronóstico es favorable, pese a que las recidivas son frecuentes (sobre todo en el primer año tras suspender tioderivados, pero también años después), asociándose a bocio voluminoso, AcTSH-R persistentemente altos y tabaquismo (que además agrava la OG). Tras cirugía o 131I persiste el riesgo tardío de hipotiroidismo (especialmente tras 131I, con 40%-70% de casos en un máximo de 10 años y hasta 12% de hipotiroidismo transitorio con dosis bajas), y el tratamiento con 131I conlleva mayor riesgo de aparición o empeoramiento del exoftalmos que la cirugía o los antitiroideos, por lo que en pacientes con OG se indican glucocorticoides antes y durante los meses posteriores al 131I para prevenir el agravamiento ocular.</p>
    <p><b>Tratamiento farmacológico:</b> Empleo prolongado de tioderivados (propiltiouracilo [PTU], metimazol o carbimazol), que inhiben organificación, yodación de tirosinas y acoplamiento de yodotirosinas, iniciándose con dosis altas (300-600 mg/día de PTU; 30-60 mg/día de metimazol o carbimazol) y reduciendo hasta mantenimiento (100-200 mg/día de PTU; 5-15 mg/día de metimazol o carbimazol, fraccionado o en dosis única para estos dos últimos) durante 12-18 meses en adultos y 2 años en niños antes de suspender y vigilar remisión o recidiva (optando en recidiva por cirugía o radioyodo, y rara vez un segundo ciclo farmacológico); la toxicidad global es baja y dosis-dependiente, destacando reacciones cutáneas de hipersensibilidad (~2,5%, con reactividad cruzada entre tioderivados en el 50% de los casos), rara fiebre, síntomas digestivos, conjuntivitis, poliartralgias o hepatitis tóxica, y agranulocitosis grave fulminante (0,1%-0,2%), asociándose β-bloqueantes (propranolol o atenolol) en las primeras semanas para controlar la hiperactividad simpática y taquicardia.</p>
    <p><b>Tratamiento quirúrgico:</b> Tiroidectomía (a menudo subtotal para intentar conservar eutiroidismo, o más extensa en casos graves para evitar recidivas buscando un hipotiroidismo manejable), con baja tasa de hipoparatiroidismo permanente y parálisis recurrencial en manos expertas; el paciente debe llegar eutiroideo a la cirugía, pudiendo prepararse en intolerancia a tioderivados o urgencia con β-bloqueantes, glucocorticoides o yoduros a dosis altas a corto plazo (que reducen secreción y vascularización tiroidea, pero pierden efecto tras 2 semanas y deben coordinarse estrechamente con la fecha quirúrgica).</p>
    <p><b>Tratamiento con radioyodo:</b> Terapia ablativa con 131I (dosis habituales de 8-14 mCi), cómoda, de coste/beneficio favorable y sin grandes efectos adversos agudos, pero con riesgo acumulativo de hipotiroidismo (40%-70% hasta los 10 años) y posible hipotiroidismo transitorio inicial (hasta 12% con dosis bajas).</p>
    <p><b>Hipertiroidismo subclínico y oftalmopatía de Graves</b></p>
    <p>En el hipertiroidismo subclínico se individualiza según edad, síntomas, riesgo cardiovascular, óseo o neuromuscular y etiología nodular (si TSH &lt;0,1 mU/L por tiroiditis suele remitir espontáneamente y basta β-bloqueante; si es por EGB o bocio nodular tóxico se recomienda tratamiento farmacológico); en la OG se aborda de forma independiente exigiendo cese tabáquico y estabilización tiroidea, usando en formas leves gafas envolventes contra sol/viento/fotofobia, metilcelulosa al 1%, cabecera elevada al dormir y oclusión nocturna con gel corneal si hay exoftalmos severo con cierre incompleto, mientras que en formas graves se recomiendan glucocorticoides IV (pauta habitual de 500 mg/semana de metilprednisolona IV durante 6 semanas y 250 mg/semana otras 6 semanas, sin superar 6-8 g acumulados) en centros terciarios multidisciplinares, valorando inmunosupresores o inmunomoduladores en investigación (rituximab, tocilizumab, etanercept, teprotumumab), suplementación oral de selenio, cirugía descompresiva orbitaria si fracasa el tratamiento médico o hay neuropatía compresiva grave, y prismas o cirugía de estrabismo para diplopía residual.</p>
    <table>
      <thead>
        <tr>
          <th>Modalidad terapéutica</th>
          <th>Criterios de elección en la enfermedad de Graves-Basedow</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Tratamiento médico</b></td>
          <td>Inicio reciente de la enfermedad; bocio ausente o de pequeño tamaño; buenas posibilidades de control regular de la evolución</td>
        </tr>
        <tr>
          <td><b>Tratamiento quirúrgico</b></td>
          <td>Bocio de gran tamaño; fracaso del tratamiento médico a largo plazo; indicación social de tratamiento definitivo</td>
        </tr>
        <tr>
          <td><b>Tratamiento con radioisótopos</b></td>
          <td>Bocio ausente o de pequeño tamaño; fracaso del tratamiento médico a largo plazo; indicación social de tratamiento definitivo</td>
        </tr>
      </tbody>
    </table>

    <h3>Pronóstico y tratamiento de los bocios nodulares tóxicos y otras formas</h3>
    <p>En el adenoma tóxico el pronóstico es favorable con tratamiento adecuado y el cáncer dentro de un nódulo hipercaptante es improbable; el tratamiento antitiroideo solo controla el hipertiroidismo sin ser definitivo, indicándose hemitiroidectomía (previa preparación con tioderivados y propranolol para lograr eutiroidismo y comprobando indemnidad del lóbulo contralateral) en jóvenes con nódulos grandes y clínica (con rara recuperación funcional lenta ≥1 año e hipotiroidismo transitorio tratable), 131I (a menudo con dosis algo superiores a las de EGB o en torno a 10 mCi en nódulos pequeños, con 0%-44% de hipotiroidismo post-131I según series) en nódulos menores, ancianos o contraindicación quirúrgica, o ablación por radiofrecuencia en estudio.</p>
    <p>En el bocio multinodular tóxico la remisión espontánea es mínima o nula y el pronóstico es bueno si se trata precozmente, pero ensombrecido por la cardiopatía tirotóxica si se retrasa; se suele aconsejar tiroidectomía subtotal bilateral (previo eutiroidismo farmacológico) o 131I (habitualmente 20-60 mCi en ancianos o inoperables, con escasa reducción volumétrica del bocio, rara vez &gt;20%, por nódulos fibrosos o calcificados).</p>
    <p>En la tirotoxicosis por yodo/jod-Basedow suele ser leve-moderada y ceder al retirar el yodo (con propranolol), salvo nódulos autónomos que requieren cirugía o 131I, y en la amiodarona se debe vigilar la TSH y usar con cautela en bocio o patología tiroidea previa (respondiendo la tipo 1 al perclorato y la tipo 2 a glucocorticoides); el hipertiroidismo trofoblástico se resuelve con exéresis de la mola o quimioterapia en coriocarcinoma (pudiendo usarse tionamidas antes), y en el síndrome de McCune-Albright se aconseja tiroidectomía subtotal para el componente hipertiroideo.</p>

    <h2>CRISIS TIROTÓXICA</h2>
    <p>Es una emergencia médica infrecuente pero de extraordinaria gravedad y mortalidad del 20% al 50%, de inicio agudo con fiebre alta, sudoración profusa, taquicardia extrema y/o arritmias, temblor, agitación psicomotriz, diarrea, deshidratación, postración progresiva, delirio, posible evolución a coma y muerte, y graves cuadros neuromusculares seudomiasténicos o miopáticos agudos con marcada atrofia muscular.</p>

    <h3>Tratamiento de la crisis tirotóxica</h3>
    <p>Exige actuación rápida e intensiva sobre la síntesis y liberación hormonal, la respuesta adrenérgica, las medidas generales y los factores desencadenantes (especialmente infecciones).</p>
    <ul>
      <li><b>Antitiroideos y yodo:</b> Administrar fármacos antitiroideos cada 4-6 h por vía oral o sonda nasogástrica, junto con yodo (30 gotas diarias de solución saturada de yodo VO o 1 g de yoduro sódico IV cada 8 h para bloquear la liberación de T4 y T3, útil si se programa tiroidectomía en ≤2 semanas) o ácido iopanoico (que además bloquea la conversión de T4 a T3).</li>
      <li><b>β-bloqueantes y glucocorticoides:</b> Administrar propranolol (40-80 mg VO cada 6 h, o 2-5 mg IV cada 4 h o en perfusión de 5-10 mg/h o 120-240 mg/24 h) e hidrocortisona (dosis iniciales de 200-300 mg seguidas de 100 mg cada 6 h para inhibir la conversión periférica de T4 a T3, bajar la fiebre, sostener la presión arterial y cubrir la reserva suprarrenal ante el mayor aclaramiento de cortisol).</li>
      <li><b>Medidas generales, desencadenantes y rescate:</b> Aportar líquidos, glucosa, electrólitos y complejo vitamínico B, controlar la hipertermia por medios físicos o farmacológicos, tratar los desencadenantes (en especial infecciones) y recurrir a plasmaféresis o diálisis peritoneal si fracasa la terapia convencional o existe riesgo vital extremo / sobredosis masiva de tiroxina.</li>
    </ul>
  `
},

  'mi-21': {
    title: 'HEPATITIS VIRAL',
    html: `
    <h3>Hígado (reencuentro anatómico)</h3>
    <p>El hígado es un órgano esencial para la vida, que se encuentra en el cuadrante superior derecho del abdomen. Es un órgano accesorio multifuncional del tracto gastrointestinal y lleva a cabo funciones tales como la desintoxicación, síntesis de proteínas, producción bioquímica y almacenamiento de nutrientes, entre otras. Es la glándula más grande del cuerpo humano, con un peso aproximado de 1.5 kilogramos.</p>
    <h4>Lóbulos</h4>
    <p>Hay cuatro lóbulos anatómicos en el hígado, los cuales se subdividen en segmentos más pequeños de acuerdo con su suministro sanguíneo. El lóbulo derecho es el más grande de los cuatro, mientras que el lóbulo izquierdo es el más pequeño y tiene forma aplanada. El lóbulo caudado se asienta entre la fisura del ligamento venoso y la vena cava inferior, mientras que el lóbulo cuadrado se localiza entre la vesícula biliar y la fisura del ligamento redondo del hígado.</p>
    <h4>Funciones</h4>
    <p>Se han identificado más de 500 funciones, algunas de ellas vitales, que se realizan en el hígado. Algunas de las más conocidas son:</p>
    <ul>
      <li>En el hígado se sintetiza la bilis (sustancia que ayuda a transportar los desechos y a descomponer las grasas en el intestino delgado durante la digestión).</li>
      <li>Se producen ciertas proteínas para el plasma sanguíneo como los factores de coagulación, la albumina sérica, fibrinógeno, lipoproteínas, globulinas.</li>
      <li>Se produce el colesterol y proteínas especiales para ayudar a transportar las grasas por todo el cuerpo, etc.</li>
    </ul>

    <h3>¿Qué es la hepatitis?</h3>
    <p>La hepatitis viral aguda es una infección generalizada que afecta sobre todo al hígado. La mayoría de los casos de hepatitis aguda son causados por uno de estos cinco virus: virus de la hepatitis A (VHA), virus de hepatitis B (VHB), virus de hepatitis C (VHC), Virus de hepatitis D (VHD) y virus de hepatitis E (VHE).</p>
    <p>Todos los virus de hepatitis en humanos son de RNA, excepto el de hepatitis B que es un virus DNA; sin importar en las diferencias en sus genomas, la estructura molecular y clasificación viral, en todos ellos el blanco es primariamente el hígado y causa un proceso necroinflamatorio característico denominado hepatitis. Mientras todos ellos pueden causar hepatitis aguda únicamente VHB, VHD y VHC causan hepatitis crónica. Los virus de hepatitis no solo difieren en su estructura molecular respectiva sino también en sus formas de transmisión y presentación clínica. Sin embargo, existen aspectos comunes entre los virus de hepatitis.</p>

    <h3>Epidemiología</h3>
    <p>La hepatitis viral sigue siendo un problema importante de salud pública a nivel global, pero no todos los tipos tienen el mismo impacto. En términos de carga mundial, las hepatitis B y C son las más relevantes porque producen infección crónica, cirrosis y carcinoma hepatocelular. La OMS señala que en 2022 había 304 millones de personas viviendo con hepatitis B o C crónica, y que las hepatitis virales causaron 1,3 millones de muertes ese año.</p>
    <table>
      <thead>
        <tr>
          <th>Virus</th>
          <th>Carga / Epidemiología (OMS)</th>
          <th>Transmisión y evolución</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Hepatitis A (VHA)</strong></td>
          <td>Distribución mundial; mayor en regiones con saneamiento deficiente, agua contaminada y malas condiciones higiénicas; mayor endemicidad en países de ingresos bajos y medianos (infección frecuente en la infancia). En 2016: 7.134 muertes (~0,5% de mortalidad por hepatitis viral).</td>
          <td>Fecal-oral (heces contaminadas, convivencia, turismo a área endémica, pareja sexual, manipuladores de alimentos, guarderías). No produce enfermedad crónica; induce inmunidad permanente; puede dar brotes y rara vez hepatitis fulminante.</td>
        </tr>
        <tr>
          <td><strong>Hepatitis B (VHB)</strong></td>
          <td>En 2022: 254 millones con infección crónica, ~1,2 millones de nuevas infecciones/año y ~1,1 millones de muertes (cirrosis y carcinoma hepatocelular). Mayor carga en Pacífico Occidental y África.</td>
          <td>Madre a hijo al nacer, primera infancia, sangre o fluidos corporales, relaciones sexuales sin protección e inyecciones inseguras. Alta capacidad de cronificación cuando ocurre en etapas tempranas de la vida.</td>
        </tr>
        <tr>
          <td><strong>Hepatitis C (VHC)</strong></td>
          <td>En 2022: 50 millones con infección crónica, ~1 millón de nuevas infecciones/año y ~242.000 muertes (cirrosis y cáncer hepático).</td>
          <td>Principalmente por sangre (agujas compartidas, instrumentos intranasales, tatuajes o <em>body piercing</em> sin esterilizar). Transmisión sexual y vertical menos frecuentes. Causa hepatitis aguda y crónica.</td>
        </tr>
        <tr>
          <td><strong>Hepatitis D (VHD)</strong></td>
          <td>Solo aparece en personas infectadas con VHB (~5% de personas con VHB crónica, unos 12 millones a nivel mundial según OMS).</td>
          <td>Similar a VHB (sangre, contacto sexual, jeringas contaminadas). Coinfección o superinfección sobre VHB; duración determinada por la duración de VHB; puede cronificar.</td>
        </tr>
        <tr>
          <td><strong>Hepatitis E (VHE)</strong></td>
          <td>Distribución mundial, concentrada en zonas con deficiente acceso a agua potable y saneamiento (brotes epidémicos). Cada año: 20 millones de infecciones, &gt;3 millones sintomáticas y ~56.600 muertes según OMS.</td>
          <td>Principalmente fecal-oral (agua de beber con contaminación fecal); posible transmisión vertical; transmisión persona-persona mínima; no demostrada por vía hemática. Autolimitada, pero grave en embarazadas (mayor riesgo de hepatitis fulminante y muerte).</td>
        </tr>
      </tbody>
    </table>

    <h3>Tipos de hepatitis viral</h3>
    <ul>
      <li><strong>Hepatitis A:</strong> Virus que contiene ARN del tipo de los picornaviridae. Enfermedad autolimitada cuyo manejo es de soporte. Incubación promedio de 28 días (15–45 días). Sin infección crónica; induce inmunidad permanente. Riesgo de insuficiencia hepatocítica por hepatitis fulminante muy bajo (0.01–0.1%), mayor con edad y hepatopatía preexistente; en &gt;40 años mortalidad de 1%. Transmisión fecal-oral (aparece en deposiciones en fases presintomática y temprana).</li>
      <li><strong>Hepatitis B:</strong> Virus de ADN envuelto, parcialmente de doble cadena, familia Hepadnaviridae (envoltura de lipoproteína HBsAg y proteína/antígeno del núcleo HBcAg en cápside). Incubación de 60 días (28–160 días). Transmisión parenteral (sangre, hemoderivados, agujas compartidas), diálisis, unidades oncológicas, personal hospitalario, contacto de mucosas con otros líquidos corporales y perinatal (70–90% de riesgo en parto si madre infectada).</li>
      <li><strong>Hepatitis C:</strong> Flavivirus de ARN monocatenario; causa hepatitis viral aguda y crónica. Incubación de 14–160 días (media 7 semanas). Transmisión principalmente sanguínea (agujas compartidas, drogas intranasales, tatuajes o <em>body piercing</em> no estériles); sexual y vertical relativamente infrecuentes.</li>
      <li><strong>Hepatitis D:</strong> Virus defectuoso de una única banda de ARN del tipo Deltaviridae; ARN incompleto que precisa HBsAg para transmitir su genoma de célula a célula, por lo que solo ocurre en positivos para HBsAg. Incubación media 60–90 días (30–180 días). Duración determinada por VHB; coinfección o superinfección en VHB crónica. Transmisión similar a VHB (sangre, sexual, jeringas contaminadas).</li>
      <li><strong>Hepatitis E:</strong> Virus que contiene ARN del tipo de los Caliciviridae. Infección autolimitada, pero puede ser grave en embarazadas (mayor riesgo de hepatitis fulminante y muerte). Transmisión fundamentalmente fecal-oral (agua contaminada), también vertical; persona-persona mínima; sin transmisión hemática demostrada.</li>
    </ul>

    <h3>Manifestaciones clínicas</h3>
    <p>El espectro clínico va desde formas asintomáticas o subclínicas hasta cuadros agudos sintomáticos, hepatitis fulminante o enfermedad hepática crónica:</p>
    <ul>
      <li><strong>Fase prodrómica (preictérica):</strong> Astenia, fatiga, malestar general, fiebre o febrícula, anorexia, náuseas, vómitos, dolor en hipocondrio derecho, mialgias, artralgias y, en ocasiones, exantema o artritis transitoria.</li>
      <li><strong>Fase ictérica:</strong> Ictericia (escleras y piel), coluria (orina oscura), acolia o hipocolia (heces pálidas), con mejoría parcial de síntomas prodrómicos; puede haber hepatomegalia dolorosa y, menos frecuentemente, esplenomegalia o prurito.</li>
      <li><strong>Fase de convalecencia:</strong> Resolución progresiva de la ictericia y recuperación clínica en las formas agudas autolimitadas.</li>
      <li><strong>Formas crónicas y graves:</strong> En hepatitis crónica (VHB, VHC, VHD) puede ser asintomática o dar fatiga hasta signos de cirrosis/insuficiencia hepática (arañas vasculares, eritema palmar, ascitis, edemas, sangrado, encefalopatía); en hepatitis fulminante aparecen ictericia intensa, coagulopatía y encefalopatía de rápida evolución.</li>
    </ul>

    <h3>Diagnóstico (serología)</h3>
    <p>Ya que las manifestaciones clínicas que pueden ocasionar los virus de la hepatitis pueden ser inespecificos y comunes entre sí para saber cuál es el diagnóstico entre estos tipos y diferenciarlo de algunas otras enfermedades hepaticas que puedan cursas con misma sintomatología se necesitan hacer pruebas de laboratorio y serologicas las cuales detectan tanto el AST Y ALT, inmunoglobulinas y anticuerpos para determinar el tipo.</p>
    <p>En este caso se produce un aumento en sangre de las transaminasas principalmente: AST y ALT. La aspartato aminotransferasa (AST) y la alanina aminotransferasa (ALT) son enzimas cuya función es transferir moléculas llamadas "grupos amino". Mientras que la AST se encuentra dentro de las células de diversos órganos y tejidos como el hígado, el riñón, el músculo-esquelético y cardiaco, el páncreas o el cerebro, la ALT se localiza predominantemente (aunque no únicamente) en el hígado. Así, y dado que la ALT se encuentra predominantemente en el hígado, un aumento importante (&ge; 1.000 UI/L) de ALT (que normalmente se acompañará de un aumento también importante de AST) procederá casi siempre del hígado, indicando destrucción de las células hepáticas; lo que es característico de procesos como la hepatitis vírica aguda, la hepatitis isquémica aguda o la hepatitis tóxica.</p>
    <ul>
      <li><strong>Hepatitis A:</strong> IgM anti-VHA (positiva desde la 2.ª semana, antes de aminotransferasas y clínica, varios meses, usualmente &lt;6 meses; indica infección actual o muy reciente) e IgG anti-VHA (tras la 6.ª semana; indica resolución/inmunidad o vacunación y persiste de por vida).</li>
      <li><strong>Hepatitis B:</strong> Panel serológico: (1) <strong>HBsAg</strong> (aparece 1–6 semanas antes de enfermedad clínica/bioquímica; implica infectividad); (2) <strong>Anti-HBs</strong> (inmunidad por vacunación o recuperación de infección pasada); (3) <strong>Anti-HBc</strong> (infección aguda, crónica o pasada; aparece poco después de HBsAg); (4) <strong>IgM anti-HBc</strong> (infección aguda o reciente &lt;6 meses; aparece al inicio de síntomas y desaparece tras 6–9 meses; diferencia infección nueva de crónica); (5) <strong>IgG anti-HBc</strong> (infección pasada, crónica o resuelta; persiste de por vida y no aparece por vacunación).</li>
      <li><strong>Hepatitis C:</strong> Anti-VHC indica infección crónica, pasada o aguda (no es protector; suele aparecer en las primeras 2 semanas de infección aguda, a veces retrasado). Si anti-VHC es positivo o cuando casos no están claros / sospecha alta, se mide <strong>ARN del VHC</strong> para distinguir infección activa de pasada y medir carga viral (es positivo más temprano).</li>
      <li><strong>Hepatitis D:</strong> Solo en diagnóstico de infección por VHB. Se busca <strong>HDAg</strong> y anticuerpos (30–40 días tras síntomas de hepatitis aguda): <strong>IgM anti-VHD</strong> exclusivamente durante un mes (no desaparece salvo resolución, en cuyo caso desaparecen todos los marcadores sin cicatriz inmunológica) y <strong>IgG anti-VHD</strong> si se vuelve crónica. Coinfección con VHB muestra <strong>IgM anti-HBcAg</strong>; superinfección muestra <strong>IgG anti-HBcAg</strong>.</li>
      <li><strong>Hepatitis E:</strong> Anticuerpos detectables ~40 días tras infección: <strong>IgM anti-VHE</strong> (infección aguda) e <strong>IgG anti-VHE</strong> (posterior; infección activa o convalecencia; baja progresivamente pero persiste 1–4 años). Genoma viral en heces (inicio de síntomas hasta ~2 semanas) o suero (día 22 por ~50 días), por lo general no realizada.</li>
    </ul>

    <h3>Tratamiento de la hepatitis</h3>
    <ul>
      <li><strong>Hepatitis A:</strong> Suele ser un tratamiento de sostén, ya que ningún tratamiento atenúa la hepatitis viral aguda, incluida la hepatitis A. Evitar alcohol (puede aumentar lesión hepática). Restricciones en dieta o actividad (como reposo en cama) no poseen fundamento científico.</li>
      <li><strong>Hepatitis B:</strong> Principalmente tratamiento de sostén; en hepatitis B fulminante, medicamentos antivirales y trasplante de hígado. Análogos de nucleósidos o nucleótidos orales (<strong>entecavir</strong> y <strong>tenofovir</strong>) pueden aumentar supervivencia, pero el trasplante de hígado urgente es la medida más eficaz (en adultos la supervivencia sin trasplante es infrecuente; niños evolucionan mejor). Entecavir: 0.5 mg VO 1 vez/día (1 mg VO 1 vez/día si antecedente de análogos de nucleósidos). Tenofovir: 245 mg (1 comprimido) VO 1 vez/día acompañado de alimentos.</li>
      <li><strong>Hepatitis C:</strong> Terapia antiviral con fármacos antivirales de acción directa (AAD) para disminuir probabilidad de infección crónica y prevenir transmisión; recomendación actual de iniciar tras diagnóstico inicial de HCV aguda sin esperar resolución espontánea.</li>
      <li><strong>Hepatitis D:</strong> Tratamiento de sostén más <strong>peginterferón alfa</strong> (estimula sistema inmunológico) y <strong>bulevirtida</strong>: 2–10 mg de bulevirtida al día más 180 mcg de peginterferón alfa 1 vez/semana por 24 semanas.</li>
      <li><strong>Hepatitis E:</strong> Tratamiento de sostén (infección autolimitada que tiende a desaparecer sola); estudios preliminares sugieren <strong>ribavirina</strong> durante 12 semanas en hepatitis E crónica.</li>
    </ul>

    <h3>Complicaciones</h3>
    <ul>
      <li><strong>Complicaciones agudas — Hepatitis fulminante o falla hepática aguda:</strong> Necrosis masiva de hepatocitos con pérdida rápida de función hepática; puede producir ictericia intensa, coagulopatía, encefalopatía hepática, hipoglucemia, edema cerebral, falla multiorgánica y muerte sin tratamiento intensivo o trasplante hepático. Más frecuente en hepatitis B severa, coinfección/sobreinfección por hepatitis D y hepatitis E en embarazadas o inmunosuprimidos.</li>
      <li><strong>Complicaciones crónicas (en fases crónicas de VHB, VHC o VHD):</strong>
        <ul>
          <li><strong>Fibrosis hepática:</strong> Inflamación persistente activa células estrelladas hepáticas y aumenta depósito de colágeno en parénquima (cicatrización progresiva); al inicio puede ser reversible controlando la causa, pero puede evolucionar a cirrosis.</li>
          <li><strong>Cirrosis hepática:</strong> Fibrosis extensa, nódulos de regeneración y distorsión de arquitectura hepática; puede ser compensada años o descompensarse con ascitis, hemorragia digestiva por várices esofágicas, encefalopatía hepática, ictericia, infecciones, síndrome hepatorrenal y falla hepática terminal. En hepatitis C crónica, la OMS estima 15%–30% en ~20 años.</li>
          <li><strong>Insuficiencia hepática crónica:</strong> Pérdida de capacidad funcional con hipoalbuminemia, coagulopatía, hiperbilirrubinemia, hipoglucemia, encefalopatía hepática y susceptibilidad a infecciones; en fases terminales puede requerir trasplante hepático.</li>
          <li><strong>Carcinoma hepatocelular:</strong> Inflamación crónica, regeneración celular persistente y fibrosis aumentan riesgo de cáncer primario de hígado. En hepatitis B puede aparecer incluso sin cirrosis (mayor con cirrosis); en hepatitis C aumenta significativamente el riesgo, sobre todo con cirrosis establecida.</li>
        </ul>
      </li>
    </ul>
  `
  },

  'mi-22': {
    title: 'ARTRITIS REUMATOIDE',
    html: `
    <p>La Artritis Reumatoide es una enfermedad inflamatoria crónica de origen desconocido que se caracteriza por poliartritis simétrica y periférica y es la forma más común de artritis inflamatoria crónica. Como la artritis reumatoide activa persistente ocasiona a menudo destrucción ósea y del cartílago articular con incapacidad funcional, es vital el diagnóstico y tratamiento temprano e intensivo de la enfermedad antes de que sobrevenga el daño. Además la artritis reumatoide es una enfermedad sistémica que puede acompañarse de diversas manifestaciones extraarticulares, como fatiga, nódulos subcutáneos, afectación pulmonar, pericarditis, neuropatía periférica, vasculitis y anomalías hematológicas.</p>

    <h3>EPIDEMIOLOGÍA</h3>
    <p>Presenta una distribución universal, aunque su impacto varía según la geografía y el perfil demográfico. En Venezuela, siguiendo la tendencia regional de Latinoamérica, se estima una prevalencia de aproximadamente 0.4% a 1% en la población general. Esta patología muestra un marcado predominio en el sexo femenino, con una relación de 3 mujeres por cada hombre afectado, y su pico de incidencia se ubica mayoritariamente entre la cuarta y sexta década de la vida.</p>
    <p>Epidemiológicamente, el tabaquismo y los factores genéticos (como el epítopo compartido HLA-DRB1) actúan como los principales determinantes de riesgo. Además, se asocia con un incremento en la morbimortalidad, derivado principalmente de complicaciones cardiovasculares sistémicas y una alta carga de incapacidad funcional en la población en edad productiva.</p>

    <h3>FACTORES DE RIESGO</h3>
    <h4>Genéticos</h4>
    <p>Históricamente se ha reconocido que los factores genéticos contribuyen de manera determinante tanto en la aparición como en la intensidad de la artritis reumatoide. Se estima que el componente genético aporta aproximadamente un 60% a la susceptibilidad global de la enfermedad, aunque la gran mayoría de los casos, más del 90%, se manifiestan de forma esporádica en pacientes que no presentan familiares de primer grado afectos. No obstante, la carga hereditaria es significativa, ya que la posibilidad de que un pariente cercano comparta el diagnóstico es de dos a diez veces mayor que en la población general. Gran parte de este riesgo depende de la variación alélica en los genes del sistema mayor de histocompatibilidad, específicamente en el gen HLA-DRB1 que codifica la cadena &beta; de la molécula de clase II.</p>
    <p>Dentro de estos genes, el alelo HLA-DRB1*04 es el que confiere una mayor predisposición, aunque se observa una importante variación regional. Por ejemplo, en poblaciones del área mediterránea, la asociación con este alelo no es tan relevante y predominan otros como el DRB1*01 o el DRB1*10. Todos estos alelos de riesgo comparten una secuencia específica de aminoácidos, denominada QKRAA, ubicada en las posiciones 70 a 74 de la tercera región hipervariable de la cadena &beta;. Este segmento es conocido como el epítopo compartido o epítopo reumatoide, y representa el lugar exacto donde se produce el reconocimiento del péptido entre la célula presentadora de antígeno y el linfocito T, lo que explica su papel crítico en el inicio de la respuesta autoinmune.</p>
    <p>La relevancia clínica de estos marcadores genéticos es notable, ya que los pacientes portadores del epítopo compartido, especialmente en estado homocigoto, suelen desarrollar una enfermedad más grave con peor pronóstico y mayor propensión a generar anticuerpos contra péptidos citrulinados. Es fundamental destacar que la asociación entre el HLA-DRB1*04 y la artritis reumatoide se observa casi exclusivamente en las formas seropositivas, aquellas que presentan factor reumatoide y anticuerpos antipéptidos citrulinados. En contraste, para las formas seronegativas de la enfermedad, parecen participar otros genes distintos, como el HLA-DRB1*03, lo que sugiere mecanismos fisiopatológicos diferenciados.</p>
    <p>Aunque los genes HLA son los que confieren la mayor susceptibilidad, solo representan entre el 30% y el 40% del componente genético total. Gracias a los estudios de asociación del genoma completo, conocidos como GWAS, se han identificado múltiples polimorfismos de un solo nucleótido en genes ajenos al complejo mayor de histocompatibilidad. Entre estos factores genéticos adicionales destaca el PTPN22 como el más importante después de los genes HLA, seguido por otros como STAT4 y PADI4. Estos avances permiten comprender que la artritis reumatoide es una enfermedad poligénica compleja, donde la interacción de variantes frecuentes en la población determina la sensibilidad individual a padecer la patología.</p>

    <h4>Ambientales</h4>
    <p>El tabaquismo constituye el factor ambiental más relevante y mejor documentado en la patogénesis de la Artritis Reumatoide (AR). Diversos estudios de cohorte le atribuyen un riesgo relativo de entre 1.5 y 3.5, destacando especialmente en las mujeres, donde el riesgo de presentar la enfermedad es 2.5 veces mayor y persiste incluso hasta 15 años después de haber abandonado el hábito. Es fundamental señalar que este riesgo se centra casi exclusivamente en las variantes de la enfermedad que presentan factor reumatoide (FR) y anticuerpos contra péptidos citrulinados (ACPA). De hecho, existe una interacción crítica entre el tabaco y el sistema HLA, de modo que los fumadores portadores del alelo HLA-DRB1*04 enfrentan un riesgo exponencialmente mayor de desarrollar la patología.</p>
    <p>Desde una perspectiva biológica, el tabaco ejerce su impacto mediante la capacidad de citrulinizar proteínas en el pulmón, un proceso químico que altera la estructura de las proteínas y las vuelve blanco de ataques por parte del sistema inmunitario en sujetos predispuestos. A pesar de estos hallazgos, es un dato clínico relevante que, aunque la interrupción del tabaquismo ofrece múltiples beneficios generales para la salud, no se ha demostrado de manera fehaciente que abandonar el hábito mejore la actividad inflamatoria una vez que la enfermedad ya se ha establecido.</p>
    <p>Además del tabaco, se han investigado intensamente diversas causas infecciosas. Entre los agentes víricos, el virus de Epstein-Barr (EBV) ha generado gran interés debido a su capacidad de persistencia crónica; se ha detectado ADN de este virus en el líquido sinovial de enfermos y títulos elevados de anticuerpos IgG en su suero y saliva. Otros patógenos estudiados incluyen el parvovirus humano B19 y la bacteria Proteus mirabilis, aunque los resultados en estos casos han sido inconsistentes. Un vínculo más sólido se ha establecido con la bacteria Porphyromonas gingivalis, agente causal de la periodontitis crónica. Esta bacteria posee una enzima única, la peptidil arginina deiminasa, capaz de citrulinizar proteínas de forma similar a como lo hace el tabaco, lo que explica por qué los pacientes con AR presentan una mayor prevalencia de enfermedad periodontal.</p>
    <p>El espectro de predisposición ambiental se completa con factores metabólicos y sistémicos como la obesidad, la influencia de factores hormonales y el papel de la microbiota intestinal. Todos estos elementos actúan de forma coordinada, donde el estímulo ambiental ya sea por el humo del cigarrillo o por la presencia de enzimas bacterianas dispara la pérdida de tolerancia inmunológica, derivando en la inflamación sistémica característica de la enfermedad.</p>

    <h4>Factores hormonales</h4>
    <p>Las hormonas sexuales podrían influir en la artritis reumatoide (AR), como lo demuestra el número desproporcionado de mujeres con esta enfermedad, su mejoría durante el embarazo, su recurrencia en el período posparto temprano y su menor incidencia en mujeres que usan anticonceptivos orales. La hiperprolactinemia podría ser un factor de riesgo para la AR.</p>

    <h3>PATOGENIA Y FISIOPATOLOGIA</h3>
    <p>La patogenia de la AR se basa en una interrelación compleja de factores genéticos, ambientales e inmunitarios que desencadenan una transgresión de la autotolerancia. En individuos genéticamente susceptibles (alelos del HLA-DRB1 y polimorfismos en PADI4), factores externos como el tabaquismo o la exposición a sílice inducen modificaciones postraduccionales, específicamente la citrulinación de proteínas en las mucosas. Este proceso genera neoepítopos que el sistema inmunitario deja de reconocer como propios, activando el sistema inmune adaptativo mediante la formación de linfocitos T autorreactivos y la posterior participación de los linfocitos B en la producción de autoanticuerpos.</p>
    <p>El sistema inmunitario innato juega un rol crucial en el inicio de esta respuesta a través de los receptores tipo Toll (TLR). Estos receptores (especialmente TLR2, 3 y 4) detectan productos microbianos, como lipopolisacáridos o proteínas de choque térmico, y se expresan de manera abundante en los fibroblastos sinoviales durante las etapas incipientes. Al unirse a sus ligandos, los TLR amplifican las vías inflamatorias e incrementan la producción de citocinas proinflamatorias. Esta respuesta patogénica se ve reforzada por una selección tímica alterada o anomalías en la apoptosis de los linfocitos T, los cuales presentan una huella de envejecimiento prematuro y expansión clonal antes de dirigirse a la articulación.</p>
    <p>La fisiopatología se centra en los mecanismos de destrucción tisular orquestados por una red redundante de citocinas y células activadas. Los macrófagos sinoviales son los protagonistas, produciendo mediadores clave como el TNF-&alpha;, la IL-1 y la IL-6. El TNF-&alpha; actúa como el regulador maestro de la sinovitis crónica: aumenta las moléculas de adherencia en el endotelio para atraer más leucocitos, estimula la angiogénesis y activa los fibroblastos para formar el pannus. Este tejido invasivo secreta metaloproteinasas de la matriz (MMP) que degradan directamente el colágeno del cartílago articular, resultando en una inflamación descontrolada y daño en tendones, ligamentos y vasos sanguíneos.</p>
    <p>La destrucción ósea focal es mediada por la activación de los osteoclastos a través de la vía RANKL/RANK. Las citocinas inflamatorias inducen la expresión de RANKL en linfocitos T y fibroblastos, el cual se une a los pre-osteoclastos para convertirlos en células maduras que erosionan el hueso. Simultáneamente, la formación de hueso nuevo es suprimida por la acción del TNF-&alpha; sobre la proteína DKK-1, la cual inhibe la vía Wnt necesaria para la diferenciación de los osteoblastos. Este desequilibrio, sumado a una posible disfunción de los linfocitos T reguladores (Treg) que fallan en suprimir la inflamación, perpetúa el ciclo de destrucción estructural y pérdida de la función articular.</p>
    <ul>
      <li><strong>Fase I:</strong> Se caracteriza por la interacción inicial entre los factores de riesgo genéticos y ambientales, donde se establece la susceptibilidad y se activan los mecanismos innatos (TLR).</li>
      <li><strong>Fase II:</strong> Ocurre la producción de autoanticuerpos específicos (Factor Reumatoide y Anti-CCP). Es una etapa de autoinmunidad sistémica sin síntomas articulares que puede durar varios años.</li>
      <li><strong>Fase III:</strong> El paciente desarrolla artralgia o rigidez articular prodrómica. Fisiopatológicamente, se sospecha que una "segunda señal" (traumatismo o infección) permite el ingreso de la respuesta inmune a la articulación.</li>
      <li><strong>Fase IV:</strong> Aparición de la artritis temprana indiferenciada, afectando una o pocas articulaciones. Se inicia la hiperplasia sinovial y la infiltración leucocitaria evidente.</li>
      <li><strong>Fase V:</strong> Se establece la Artritis Reumatoide definitiva. Se consolida el pannus, las erosiones óseas son visibles y se manifiestan los daños extraarticulares y la pérdida funcional irreversible.</li>
    </ul>

    <h3>CUADRO CLÍNICO</h3>
    <p>Más allá del compromiso articular específico, la Artritis Reumatoide se manifiesta como una enfermedad sistémica. El cuadro clínico suele acompañarse de un síndrome constitucional caracterizado por astenia, adinamia, hiporexia y febrícula. Localmente, las articulaciones afectadas presentan los signos cardinales de la inflamación: tumefacción (hinchazón), dolor a la digitopresión y una limitación progresiva de los rangos de movimiento.</p>

    <h4>Manifestaciones articulares: AR de inicio</h4>
    <p>La AR puede afectar a prácticamente todas las articulaciones sinoviales (diartrodiales) del organismo, aunque tiene especial predilección por las pequeñas articulaciones de manos y pies, que suele representar la forma de inicio en la mayoría de los casos. En ocasiones, el inicio de la enfermedad es relativamente agudo, con afección simultánea de múltiples articulaciones, pero es frecuente que se vaya instaurando de forma progresiva con un patrón aditivo en el que van comprometiéndose nuevos grupos articulares sin que remitan los inicialmente afectos. Las articulaciones de manos (metacarpofalángicas, interfalángicas proximales), muñecas y pies (metatarsofalángicas) son las que se afectan con mayor frecuencia al inicio de la enfermedad. La metatarsalgia puede ser el síntoma principal en algunos pacientes. También se afectan con frecuencia articulaciones grandes, como hombros, caderas, rodillas, tobillos o codos. Es habitual la presencia de tendosinovitis, especialmente en tendones extensores o flexores del carpo, que puede ocasionar un síndrome del túnel carpiano, y de flexores de los dedos. El patrón de afección articular suele ser simétrico, con afectación bilateral de los distintos grupos articulares. Es muy característica la rigidez matutina, que suele durar más de 1 h cuando la enfermedad está activa. En un 15%-20% de los casos, los pacientes presentan una historia de artritis intermitente de corta duración denominada reumatismo palindrómico antes de configurar el cuadro clínico de la AR. En personas de edad avanzada, el debut puede ser agudo, simulando una polimialgia reumática. Mucho más raramente, la primera manifestación es extraarticular, en forma de serositis o neumopatía intersticial.</p>
    <p>Es también frecuente que, en las fases iniciales de la enfermedad, los pacientes presenten un cuadro clínico con artritis, muchas veces oligoarticular o asimétrico y que no cumpla los criterios actualmente vigentes de la enfermedad; son las denominadas artritis indiferenciadas. Finalmente, se diagnostica AR aproximadamente en un 30% de las artritis indiferenciadas. Con relativa frecuencia, se observan pacientes con poliartralgias, de naturaleza y distribución inflamatoria (afección de pequeñas articulaciones de manos, especialmente metacarpofalángicas, con rigidez matutina), pero sin evidencia de tumefacción articular (lo que se denomina artralgia inflamatoria). Esta fase en la que se detectan ya autoanticuerpos en sangre periférica, pero ausencia de sinovitis clínica, es la que se denomina AR preclínica o preartritis reumatoide. En diversos estudios se observa que entre un 20% y un 50% de los casos acabarán desarrollando una AR clínica a los 2-3 años de seguimiento.</p>

    <h4>Manifestaciones articulares: AR establecida</h4>
    <p>En fases más avanzadas de la enfermedad se observa la presencia de tumefacción articular debida a la proliferación sinovial y/o al derrame articular con limitación de la movilidad de las articulaciones. No obstante, puede evolucionar de forma muy variable de un paciente a otro, produciéndose a la larga, si no se controla la enfermedad, diferentes grados de deformidad articular y la consiguiente hipotrofia muscular. Con la estrategia de tratamiento actual, estas deformidades, aunque presentes en algunos pacientes, son cada vez menos frecuentes. En las manos, las deformidades características son los dedos «en cuello de cisne» o «en ojal», el pulgar «en Z» y la desviación cubital («mano en ráfaga») de los dedos. En el carpo puede aparecer una deformidad en flexión y es característica la luxación dorsal de la estiloides cubital. La rotura de los tendones extensores del cuarto y el quinto dedos de la mano es característica de casos muy evolucionados con afección importante del carpo. En los pies, por el compromiso de las articulaciones metatarsofalángicas, se puede producir una deformidad característica («pie triangular»), que puede ser muy incapacitante, al dificultar la deambulación.</p>
    <p>En el curso evolutivo pueden afectarse articulaciones de tamaño mediano o grande. Una de las más frecuentes es la rodilla, con presencia de derrame articular y que a veces se acompaña de quiste poplíteo (quiste de Baker), que puede romperse y dar un cuadro de dolor y tumefacción en pantorrilla que puede simular una flebitis (síndrome seudotromboflebítico). La afección de la cadera es también frecuente y puede ocasionar una incapacidad funcional manifiesta. La AR no afecta al esqueleto axial, a excepción de la región cervical, y una de las complicaciones más temidas es la luxación atloaxoidea, que puede causar una mielopatía grave.</p>

    <h4>Criterios para la clasificación de la AR (ACR/EULAR 2010)</h4>
    <table>
      <thead>
        <tr>
          <th>Dominio</th>
          <th>Criterios y puntuación</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>A. Compromiso Articular (0 a 5 puntos)</strong><br>Se evalúa el número y tipo de articulaciones inflamadas (no solo dolorosas).</td>
          <td>
            <ul>
              <li><strong>0 puntos:</strong> 1 articulación grande (hombro, codo, cadera, rodilla, tobillo).</li>
              <li><strong>1 punto:</strong> 2 a 10 articulaciones grandes.</li>
              <li><strong>2 puntos:</strong> 1 a 3 articulaciones pequeñas (nudillos/MCP, interfalángicas proximales, metatarsofalángicas, muñecas).</li>
              <li><strong>3 puntos:</strong> 4 a 10 articulaciones pequeñas.</li>
              <li><strong>5 puntos:</strong> Más de 10 articulaciones (al menos una debe ser pequeña).</li>
            </ul>
          </td>
        </tr>
        <tr>
          <td><strong>B. Serología (0 a 3 puntos)</strong><br>Mide la presencia de Factor Reumatoide (FR) y Anti-CCP (ACPA).</td>
          <td>
            <ul>
              <li><strong>0 puntos:</strong> Ambos negativos.</li>
              <li><strong>2 puntos:</strong> Al menos uno es positivo bajo (menor a 3 veces el límite normal).</li>
              <li><strong>3 puntos:</strong> Al menos uno es positivo alto (mayor a 3 veces el límite normal).</li>
            </ul>
          </td>
        </tr>
        <tr>
          <td><strong>C. Reactantes de Fase Aguda (0 a 1 punto)</strong><br>Mide la inflamación sistémica en sangre.</td>
          <td>
            <ul>
              <li><strong>0 puntos:</strong> VSG y PCR normales.</li>
              <li><strong>1 punto:</strong> VSG o PCR elevadas (fuera del rango del laboratorio).</li>
            </ul>
          </td>
        </tr>
        <tr>
          <td><strong>D. Duración de los síntomas (0 a 1 punto)</strong></td>
          <td>
            <ul>
              <li><strong>0 puntos:</strong> Menos de 6 semanas.</li>
              <li><strong>1 punto:</strong> 6 semanas o más.</li>
            </ul>
          </td>
        </tr>
      </tbody>
    </table>
    <ul>
      <li><strong>Puntuación &gt;6:</strong> El paciente se clasifica como tener Artritis Reumatoide. Se debe iniciar tratamiento con fármacos modificadores de la enfermedad (FAME) de inmediato.</li>
      <li><strong>Puntuación &lt; 6:</strong> El paciente no puede ser clasificado como AR en este momento. Sin embargo, se le etiqueta como Artritis Indiferenciada.</li>
    </ul>

    <h4>Manifestaciones Extraarticulares</h4>
    <ul>
      <li><strong>Nódulos reumatoides:</strong> Se localizan a nivel subcutáneo en zonas de roce como el olécranon, el dorso de las manos y el tendón de Aquiles, entre otras. Son indoloros y de consistencia firme. Menos frecuentemente aparecen en otros órganos, como el pulmón, la pleura y la esclerótica. Se detectan en un 30% de los pacientes, son más frecuentes en formas seropositivas e identifican una enfermedad más grave. Pueden desaparecer espontáneamente o con el tratamiento. El metotrexato puede inducir su aparición (nodulosis reumatoide). Su histopatología es muy característica, con una zona central de necrosis rodeada por histiocitos «en empalizada» y una zona externa con infiltrado de células inflamatorias.</li>
      <li><strong>Manifestaciones pulmonares:</strong> Pueden observarse en el 10%-20% de los casos y no siempre se acompañan de sintomatología clínica. La pleuritis se caracteriza por un derrame pleural con características de exudado y típicamente con glucosa muy baja; puede resolverse de manera espontánea. La enfermedad pulmonar intersticial es probablemente más frecuente de lo que se pensaba, sobre todo si se investiga de forma sistemática, ya que inicialmente puede ser subclínica. Se observa más frecuentemente en varones, con historia de tabaquismo y presencia de ACPA. Los dos patrones más frecuentes son la neumopatía intersticial usual y la neumopatía intersticial no específica; la primera sería la forma más frecuente con un curso más grave por la posible evolución a fibrosis pulmonar. Puede aparecer al inicio o en cualquier momento evolutivo de la enfermedad. Es una de las causas de mortalidad asociadas a la AR (10%), aunque en ocasiones tiene una evolución relativamente lenta. Datos recientes confirmarían que el metotrexato no juega ningún papel en el desarrollo de esta neumopatía intersticial. También se han descrito casos de bronquiolitis obliterante y una mayor frecuencia de bronquiectasias en los pacientes con AR.</li>
      <li><strong>Manifestaciones oculares:</strong> La AR es la causa más frecuente de síndrome de Sjögren secundario y cursa con queratoconjuntivitis seca. También pueden observarse epiescleritis y escleritis, y esta última es potencialmente grave, ya que puede evolucionar hacia la perforación del globo ocular (escleromalacia perforante). La queratitis ulcerativa periférica es otra posible complicación ocular.</li>
      <li><strong>Vasculitis:</strong> Puede adoptar diferentes formas clínicas. La típica vasculitis reumatoide de naturaleza necrosante que se asemeja a la poliarteritis nudosa es hoy en día muy poco frecuente. Puede observarse vasculitis digital, que ocasiona infartos periungueales o una vasculitis leucocitoclástica.</li>
      <li><strong>Manifestaciones cardíacas:</strong> La pericarditis es la más común y con frecuencia es asintomática, aunque se han descrito casos de pericarditis constrictiva con taponamiento cardíaco.</li>
      <li><strong>Manifestaciones neurológicas:</strong> Las más frecuentes son las neuropatías por atrapamiento, especialmente el síndrome del túnel carpiano y, más raramente, la neuropatía cubital o del tibial posterior (síndrome del túnel tarsiano). Puede aparecer polineuritis o, más excepcionalmente, una mononeuritis múltiple en el contexto de una vasculitis reumatoide. La mielopatía cervical suele ser consecuencia de una luxación atloaxoidea, aunque también se ha descrito por compresión en otras zonas de la región cervical.</li>
      <li><strong>Amiloidosis:</strong> Se debe a una amiloidosis secundaria o tipo AA. Se manifiesta en forma de afección renal (proteinuria con o sin insuficiencia renal) o manifestaciones intestinales, y puede tener un curso progresivo y mortal. Se observa en pacientes con una AR grave, pero su incidencia ha descendido notablemente en las últimas décadas.</li>
      <li><strong>Manifestaciones hematológicas:</strong> La anemia es la más frecuente y, aunque su origen es multifactorial, suele adoptar la forma de anemia normocítica de enfermedad crónica por bloqueo del hierro medular. La leucopenia es poco frecuente y, cuando aparece, suele ser por toxicidad farmacológica y mucho más raramente por el síndrome de Felty (leucopenia, esplenomegalia y AR). Muchos de los pacientes a los que se les ha diagnosticado este síndrome posiblemente están afectos de una expansión clonal de linfocitos grandes granulares (síndrome de seudo-Felty).</li>
    </ul>

    <h3>DIAGNÓSTICO</h3>
    <p>El diagnóstico de la AR es clínico, basado principalmente en la presencia de una poliartritis de distribución simétrica y en alteraciones de laboratorio. No existe ninguna prueba patognomónica que confirme el diagnóstico. Existen unos criterios de clasificación (ACR/EULAR 2010) que se utilizan ampliamente en estudios epidemiológicos o ensayos clínicos, aunque menos en práctica clínica, que, a diferencia de los anteriormente vigentes, identifican a pacientes en fases más precoces de la enfermedad, por lo que tienen una alta sensibilidad; no obstante, han perdido especificidad, con lo que pacientes que cumplen estos criterios pueden tener otras enfermedades reumáticas inflamatorias.</p>
    <p>El diagnóstico diferencial de la AR incluye diferentes entidades que pueden presentarse con poliartritis. Entre ellas destacan las espondiloartritis con afectación periférica y especialmente la artritis psoriásica, sobre todo en su forma poliarticular y cuando el paciente no presenta lesiones de psoriasis. Las enfermedades autoinmunes sistémicas, especialmente el lupus eritematoso sistémico (LES), pueden simular una AR en sus fases iniciales. Las artropatías microcristalinas, fundamentalmente la enfermedad por depósito de pirofosfato cálcico, pueden ocasionar una poliartritis crónica parecida a la AR. El diagnóstico diferencial con la poliartrosis suele ser fácil por las características y distribución de la afección articular, pero algunas formas, como la artrosis erosiva de manos, pueden inducir un falso diagnóstico de AR. Existe un amplio listado de enfermedades que cursan con poliartritis, como la polimialgia reumática, la sarcoidosis o las poliartritis víricas, especialmente por parvovirus humano B19, que pueden confundirse en las fases iniciales con una AR.</p>
    <p>Es importante destacar que los nuevos criterios del ACR-EULAR de 2010 son “criterios de clasificación” a diferencia de los “criterios diagnósticos” y permiten diferenciar a pacientes en la etapa inicial de la enfermedad, con una gran posibilidad de evolucionar y llegar a la modalidad crónica de ella, con sinovitis y daño articular persistente. La presencia de erosiones articulares en las radiografías o nódulos subcutáneos puede orientar el diagnóstico en etapas ulteriores del padecimiento.</p>

    <h4>Evaluación clínica</h4>
    <p>Es importante valorar la actividad inflamatoria de la enfermedad en cada visita como parte de la monitorización y la evaluación de la respuesta al tratamiento. Para ello se utilizan diversos índices articulares, que incluyen el recuento de las articulaciones con dolor e inflamación. Uno de los más utilizados es el DAS28 (Disease Activity Score sobre 28 articulaciones), que incluye en su fórmula, además del recuento de articulaciones dolorosas e inflamadas, la valoración global del paciente del estado de la enfermedad (de 0 a 100) y un reactante de fase aguda (VSG o PCR). Según este índice, se establecen diferentes estados de la enfermedad: a) &lt; 2,6, remisión. b) 2,6-3,2, baja actividad. c) 3,2-5,1, actividad moderada. d) &gt; 5,1, alta actividad. Este índice tiene ciertas limitaciones, como el uso de una fórmula matemática y que pondera más el dolor que la inflamación. En la actualidad, se tiende a sustituir este índice por fórmulas más sencillas, como el Simplified Disease Activity Index (SDAI) o el Clinical Disease Activity Index (CDAI). La discapacidad suele medirse con cuestionarios específicos, como el Health Assessment Questionnaire (HAQ).</p>
    <ul>
      <li><strong>DAS28:</strong> Para realizar la evaluación del DAS28, el clínico debe realizar una exploración física sistemática y firme sobre las 28 articulaciones seleccionadas (hombros, codos, muñecas, rodillas y las pequeñas articulaciones de las manos, excluyendo los pies). La técnica consiste en aplicar una presión digital firme (equivalente a la presión necesaria para que el lecho ungueal del examinador se torne blanco) sobre cada articulación para identificar por separado el Número de Articulaciones Dolorosas (NAD) y el Número de Articulaciones Inflamadas (NAI), estas últimas reconocibles por una tumefacción elástica al tacto.</li>
      <li><strong>SDAI:</strong> es un índice simplificado de actividad que, a diferencia del DAS28, se calcula mediante la suma aritmética de cinco variables: el conteo de las 28 articulaciones (dolorosas e inflamadas), la valoración global del paciente, la valoración global del médico y los niveles de PCR. Es valorado por su facilidad de uso en consulta y por ofrecer criterios de remisión más estrictos. Al ser una suma, el rango va de 0 a 86. Los puntos de corte para saber en qué fase de actividad está el paciente son:
        <ul>
          <li><strong>Remisión:</strong> &lt;3.3 (Este es el criterio de remisión más estricto y el que prefiere la EULAR/ACR).</li>
          <li><strong>Actividad Baja:</strong> 3.4 a 11.</li>
          <li><strong>Actividad Moderada:</strong> 11.1 a 26.</li>
          <li><strong>Actividad Alta:</strong> &gt; 26.</li>
        </ul>
      </li>
      <li><strong>CDAI:</strong> es un índice de actividad puramente clínico que prescinde de reactantes de fase aguda, permitiendo una evaluación inmediata en la consulta. Se calcula mediante la suma del conteo de 28 articulaciones (dolorosas e inflamadas) y las valoraciones globales del paciente y del médico. Con un punto de corte para la remisión de &lt; 2.8, es una herramienta fundamental para la estrategia Treat-to-Target (T2T), facilitando la toma de decisiones terapéuticas en tiempo real.</li>
    </ul>

    <h4>Pruebas de imagen</h4>
    <p>Estos estudios constituyen un recurso útil para el diagnóstico de RA y también para seguir la evolución del daño articular. La modalidad más común es la radiografía simple, pero con ella es escasa la visualización de las estructuras óseas y las deducciones en cuanto al estado del cartílago articular con base en el angostamiento del espacio interarticular. La MRI y las técnicas ecográficas tienen la utilidad adicional de detectar cambios en partes blandas, como sinovitis, tenosinovitis y derrames; asimismo, poseen mayor sensibilidad para identificar anomalías óseas. En la práctica, el clínico casi siempre depende de las radiografías simples para el diagnóstico y la vigilancia de las articulaciones afectadas. Sin embargo, en casos elegidos, la MRI y la ecografía aportan más datos diagnósticos que orientarán en las decisiones clínicas. La angiografía musculoesquelética con Doppler de potencia se utiliza cada vez más en la práctica reumatológica para detectar sinovitis y erosión ósea.</p>
    <ul>
      <li><strong>Radiografías simples:</strong> De forma clásica, en la artritis reumatoide el signo radiográfico inicial es la osteopenia periarticular. Sin embargo, en la práctica tal signo es difícil de identificar en las radiografías simples y en particular con las nuevas radiografías digitalizadas. Otros datos en las radiografías simples incluyen edema de partes blandas, disminución simétrica del espacio articular y erosiones subcondrales, más a menudo en el carpo y las manos (MCP y PIP) y los pies (MTP). En estos últimos, en primer lugar se buscan signos en la cara lateral del quinto MTP pero también puede haber afectación simultánea de otras articulaciones MTP. Los estudios radiográficos de RA en fase avanzada pueden detectar signos de destrucción intensa que incluyen subluxación y colapso articulares.</li>
      <li><strong>MRI (resonancia magnética nuclear):</strong> Ésta posee mayor sensibilidad para hallar sinovitis y derrames articulares, así como los cambios incipientes en hueso y médula ósea. Dichas anomalías en tejidos blandos también aparecen antes de encontrar modificaciones óseas en las radiografías. Se ha identificado como un signo incipiente de la artropatía inflamatoria, la presencia de edema en médula ósea, la cual permite identificar la aparición ulterior de erosiones en las radiografías simples y en la MRI. Los principales factores que limitan su uso en la práctica diaria son su costo y disponibilidad.</li>
      <li><strong>Ecografía:</strong> La ecografía, que incluye la variante Doppler de color, tiene la capacidad de detectar más erosiones que las radiografías simples, en particular, en articulaciones fácilmente accesibles. Detecta con bastante certeza la sinovitis, que incluye intensificación de los vasos intraarticulares que denota inflamación. La experiencia del técnico es determinante en la utilidad de la ecografía; tiene la ventaja de que se puede llevar el equipo con facilidad, no presenta el inconveniente de radiación y es menos costosa en comparación con la MRI, factores que la tornan atractiva como instrumento clínico.</li>
    </ul>

    <h4>Exámenes de laboratorio</h4>
    <p><strong>Alteraciones inespecíficas de inflamación:</strong> Los pacientes con AR tienen elevación de la velocidad de sedimentación globular y de la proteína C reactiva (PCR) que corre paralela al grado de actividad inflamatoria, y son muy útiles para el seguimiento y la monitorización del estado de la enfermedad y la respuesta al tratamiento. El líquido sinovial es de características inflamatorias, con pleocitosis variable.</p>
    <p><strong>Autoanticuerpos:</strong> El factor reumatoide (FR), un anticuerpo dirigido contra la fracción constante de la inmunoglobulina G, está presente aproximadamente en el 70%-75% de los pacientes con AR. Su presencia se asocia a una enfermedad articular más grave y a determinadas manifestaciones extraarticulares, como los nódulos o la vasculitis reumatoide. Se determina de forma cuantitativa por métodos de enzimoinmunoensayo, nefelometría o quimioluminiscencia. Aunque no sirve para monitorizar la enfermedad, sus concentraciones pueden descender e incluso llegar a negativizarse en el curso evolutivo de la enfermedad o como consecuencia del tratamiento. El FR es relativamente inespecífico, ya que puede observarse en otras enfermedades autoinmunes o infecciones crónicas, e incluso en un 5%-10% de la población general, especialmente en sujetos de edad avanzada.</p>
    <p>Los anticuerpos antipéptidos citrulinados (ACPA) constituyen una nueva familia de anticuerpos presentes en el suero de los pacientes con AR con una sensibilidad similar a la del FR, pero con una especificidad mucho más alta (más del 95%). Su descubrimiento es relativamente reciente y constituye uno de los avances más relevantes en el conocimiento de la patogenia y el diagnóstico de esta enfermedad. Se pueden determinar por las mismas técnicas que el FR, y el test comercial CCP2 es el más utilizado. Suele correlacionarse con el FR, aunque puede detectar hasta un 40% de pacientes negativos para este autoanticuerpo. Son anticuerpos dirigidos contra péptidos que contienen el aminoácido citrulina, que es una modificación postraduccional de la arginina. Los ACPA son especialmente útiles en el contexto de las artritis de inicio, como las artritis indiferenciadas o los pacientes con artralgia inflamatoria, ya que su presencia es un factor de alto riesgo para el posterior desarrollo de AR. Son también marcadores pronósticos de enfermedad más destructiva (mayor que el propio FR) y de respuesta a determinados tratamientos antirreumáticos. No sirven para monitorizar la enfermedad y sus concentraciones suelen mantenerse estables durante el curso evolutivo. Pueden aparecer muchos años antes que el inicio de las manifestaciones clínicas articulares. Recientemente se han descrito otros autoanticuerpos que, al igual que los ACPA, van dirigidos contra modificaciones postraduccionales de péptidos (AMPA), generalmente con la sustitución del aminoácido lisina. Entre ellos están los anticuerpos antiacetilados, los anticuerpos antimaldonaldehído y los anticuerpos anticarbamilados (anti-CarP). Estos últimos han sido los más estudiados; tienen una sensibilidad menor que los ACPA (40%-50%) y una especificidad similar o algo inferior. Los anticuerpos antinucleares se observan en el 30%-50% de los casos, siempre en ausencia de anti-DNA.</p>
    <p>El diagnóstico de laboratorio de la AR se apoya en marcadores de inflamación (VSG y PCR) que monitorizan la actividad, y en autoanticuerpos con alto valor pronóstico. Los ACPA (como el anti-CCP) destacan por su especificidad del 95% y su capacidad de aparecer años antes de la clínica, mientras que el Factor Reumatoide (especialmente el isotipo IgM) se asocia a enfermedad más grave, aunque puede ser positivo en infecciones crónicas (hepatitis, endocarditis) o población sana. En casos seronegativos, el estudio de nuevos anticuerpos como los anti-CarP y el análisis del líquido sinovial —caracterizado por pleocitosis neutrofílica— son esenciales para confirmar la inflamación y realizar el diagnóstico diferencial frente a infecciones o microcristales.</p>

    <h3>TRATAMIENTO SEGÚN PANLAR 2025</h3>
    <p>La estrategia Treat-to-Target (T2T) es un modelo de decisión clínica que consiste en la monitorización frecuente y sistemática de la actividad de la enfermedad mediante índices validados, con el fin de realizar ajustes terapéuticos proactivos hasta alcanzar la remisión o una baja actividad. Este enfoque ha demostrado ser superior al cuidado convencional para prevenir el daño radiológico y mejorar la capacidad funcional a largo plazo.</p>
    <ul>
      <li><strong>Fase 1 (inicio del tratamiento):</strong> se centra en aprovechar los primeros 3 a 6 meses de aparición de los síntomas, iniciando terapéutica inmediatamente después del diagnóstico. El estándar de oro es el inicio de fármacos modificadores de la enfermedad (FARME) convencionales, con el Metotrexato (MTX) como primera elección en dosis de 10 a 25 mg por semana; en caso de intolerancia gastrointestinal, se recomienda la vía subcutánea por su mayor biodisponibilidad, mientras que ante contraindicaciones formales al MTX, se opta por alternativas como Leflunomida, Sulfasalazina o Hidroxicloroquina. De forma complementaria, se autoriza el uso de glucocorticoides a dosis bajas y por periodos breves (menores a 3-6 meses) para el control rápido de los síntomas mientras los FARME alcanzan su efecto pleno, asegurando así un descenso inflamatorio temprano sin los riesgos de la corticoterapia prolongada.</li>
      <li><strong>Fase 2 (reevaluacion entre los 3 a 6 meses):</strong> Tras el inicio del tratamiento, se realiza una reevaluación crítica entre los 3 y 6 meses bajo la estrategia Treat-to-Target, donde se debe verificar si se ha alcanzado la remisión o una baja actividad de la enfermedad mediante índices como el DAS28 o CDAI. Si no se logra el objetivo, el algoritmo se bifurca según el perfil de agresividad:
        <ul>
          <li><strong>En ausencia de factores de mal pronóstico (Fase 3):</strong> se opta por optimizar la terapia convencional, frecuentemente mediante la triple terapia (Metotrexato, Sulfasalazina e Hidroxicloroquina) para potenciar el control inflamatorio de forma económica.</li>
          <li><strong>No obstante, si el paciente persiste con alta actividad y presenta factores de mal pronóstico como erosiones tempranas o títulos elevados de anti-CCP (Fase 4):</strong> se debe escalar de inmediato a un fármaco biológico (anti-TNF, anti-IL-6, Abatacept o Rituximab) o a un inhibidor de la JAK, garantizando así una intervención intensiva que frene la progresión del daño estructural irreversible.</li>
        </ul>
      </li>
      <li><strong>Fase 5:</strong> se realiza una reevaluación estricta entre los 3 y 6 meses tras haber iniciado un fármaco biológico o un inhibidor de la JAK. En esta etapa, se debe aplicar nuevamente los índices de actividad (como el SDAI o CDAI) para determinar si la terapia avanzada ha logrado inducir la remisión o, al menos, una baja actividad de la enfermedad. Si el paciente responde favorablemente, se mantiene el esquema terapéutico bajo vigilancia estrecha; sin embargo, si no se alcanza el objetivo establecido o se presentan eventos adversos significativos, esta fase actúa como el activador para proceder a un cambio de estrategia, reconociendo que la persistencia de la inflamación bajo terapia biológica aumenta exponencialmente el riesgo de progresión radiológica.</li>
      <li><strong>Fase 6:</strong> ante el fracaso terapéutico de la primera terapia avanzada, obligando a realizar un ajuste basado en la inmunobiología del paciente mediante dos estrategias principales:
        <ul>
          <li><strong>La primera es el SWAP:</strong> o cambio de mecanismo de acción, que consiste en transicionar hacia una familia de fármacos distinta (por ejemplo, pasar de un anti-TNF a un bloqueador de la IL-6 o a un inhibidor de la JAK), siendo la opción preferida cuando existe una falta de eficacia primaria.</li>
          <li><strong>La segunda opción es el CYCLING:</strong> que implica cambiar a otro fármaco dentro de la misma familia (como rotar entre diferentes anti-TNF), una táctica útil si el paciente presentó una buena respuesta inicial pero desarrolló anticuerpos contra el medicamento con el tiempo. El objetivo final de esta rotación es agotar las opciones terapéuticas disponibles para rescatar al paciente y reconducirlo hacia la meta de remisión clínica.</li>
        </ul>
      </li>
      <li><strong>Fase 7:</strong> Se alcanza cuando el paciente ha logrado una remisión sostenida, definida generalmente como un periodo de estabilidad clínica de al menos 6 a 12 meses. En este punto, el objetivo es iniciar una reducción gradual de la carga farmacológica para minimizar el riesgo de efectos secundarios a largo plazo y optimizar los costos, pero siempre evitando la suspensión abrupta de los medicamentos, ya que esto provocaría una recaída inmediata. Si el paciente se encuentra en terapia combinada, el protocolo recomienda reducir primero el fármaco biológico o el inhibidor de la JAK (ya sea bajando la dosis o espaciando las aplicaciones) y, si la remisión persiste, proceder posteriormente con la reducción del fármaco convencional; esta desescalada debe ser monitoreada estrechamente, permitiendo al clínico regresar rápidamente a la dosis anterior ante cualquier signo mínimo de reactivación inflamatoria.</li>
      <li><strong>Fase 8:</strong> aborda el manejo de situaciones especiales y comorbilidades, donde el tratamiento estándar debe modificarse para garantizar la seguridad del paciente. Un punto crítico es la Enfermedad Pulmonar Intersticial Difusa (EPID) asociada a la AR, en la cual se deben evitar los anti-TNF por el riesgo de exacerbar la fibrosis, prefiriendo fármacos como Rituximab, Abatacept o inhibidores de la JAK. En presencia de Vasculitis Reumatoide, el Rituximab se posiciona como la terapia de elección debido a su eficacia en manifestaciones extraarticulares graves. Finalmente, esta etapa contempla a los pacientes con contraindicaciones absolutas para los fármacos convencionales (como hepatopatía severa o falla renal), autorizando el inicio directo de una terapia biológica o inhibidor de la JAK, siempre ajustando la elección según el perfil de riesgo cardiovascular, infeccioso o de malignidad del individuo.</li>
    </ul>

    <h4>FÁRMACOS FARMEsc</h4>
    <table>
      <thead>
        <tr>
          <th>Fármaco</th>
          <th>Dosis / Frecuencia</th>
          <th>Notas Clínicas</th>
          <th>Mecanismo de Acción (Breve)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Metotrexato (MTX)</strong></td>
          <td>10–25 mg/semana (Oral o SC)</td>
          <td>Elección inicial. Dar con Ácido Fólico para evitar toxicidad.</td>
          <td>Antagonista del ácido fólico; inhibe la síntesis de purinas y la proliferación celular.</td>
        </tr>
        <tr>
          <td><strong>Leflunomida</strong></td>
          <td>20 mg/día (Oral)</td>
          <td>Alternativa al MTX. Prohibido en enfermedad del hígado.</td>
          <td>Inhibe la enzima DHODH, bloqueando la síntesis de pirimidinas en linfocitos T.</td>
        </tr>
        <tr>
          <td><strong>Sulfasalazina</strong></td>
          <td>1–3 g/día (Dosis divididas)</td>
          <td>Clave en la "Triple Terapia".</td>
          <td>Se divide en el colon; reduce la producción de citocinas inflamatorias (IL-1, TNF).</td>
        </tr>
        <tr>
          <td><strong>Hidroxicloroquina</strong></td>
          <td>200–400 mg/día (Oral)</td>
          <td>Requiere revisión ocular anual (riesgo de retinopatía).</td>
          <td>Eleva el pH de los lisosomas en células inmunes, interfiriendo con la presentación de antígenos.</td>
        </tr>
        <tr>
          <td><strong>Triple Terapia MTX + SSZ + HCQ</strong></td>
          <td>—</td>
          <td>Para fallas a MTX sin factores de mal pronóstico.</td>
          <td>Sinergia: Combina tres vías distintas para un bloqueo inflamatorio más potente.</td>
        </tr>
      </tbody>
    </table>

    <h4>GLUCOCORTICOIDES</h4>
    <table>
      <thead>
        <tr>
          <th>Fármaco</th>
          <th>Dosis</th>
          <th>Uso Principal</th>
          <th>Mecanismo de Acción (Breve)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Prednisona / Prednisolona</strong></td>
          <td>5–10 mg/día</td>
          <td>Terapia Puente: Corto plazo mientras los FARME hacen efecto.</td>
          <td>Se une a receptores citoplasmáticos, inhibiendo la transcripción de genes proinflamatorios (como NF-kB).</td>
        </tr>
        <tr>
          <td><strong>Metilprednisolona</strong></td>
          <td>40–125 mg (IM/EV)</td>
          <td>Control de Brotes: Actividad severa o crisis agudas.</td>
          <td>Efectos genómicos y no genómicos rápidos que estabilizan las membranas celulares y reducen el edema.</td>
        </tr>
        <tr>
          <td><strong>Infiltración Intraarticular</strong></td>
          <td>Según articulación</td>
          <td>Brote Localizado: Si solo una o dos articulaciones están muy inflamadas.</td>
          <td>Acción antiinflamatoria potente y directa en el tejido sinovial, minimizando la absorción sistémica.</td>
        </tr>
      </tbody>
    </table>

    <h4>BIOLÓGICOS (Anti TNF-alfa)</h4>
    <table>
      <thead>
        <tr>
          <th>Fármaco</th>
          <th>Dosis / Vía</th>
          <th>Frecuencia</th>
          <th>Notas Clínicas</th>
          <th>Mecanismo de Acción (Preciso)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Adalimumab</strong></td>
          <td>40 mg SC</td>
          <td>Cada 2 semanas</td>
          <td>Evitar en EPID. Muy usado por su comodidad.</td>
          <td>Anticuerpo monoclonal humano que se une directamente al TNF-alpha soluble y transmembrana.</td>
        </tr>
        <tr>
          <td><strong>Etanercept</strong></td>
          <td>50 mg SC</td>
          <td>Semanal</td>
          <td>Menor riesgo de reactivar TB.</td>
          <td>Receptor soluble de fusión: "Atrapa" el TNF libre antes de que llegue a la célula.</td>
        </tr>
      </tbody>
    </table>

    <h4>(Anti IL-6)</h4>
    <table>
      <thead>
        <tr>
          <th>Fármaco</th>
          <th>Dosis</th>
          <th>Frecuencia</th>
          <th>Mecanismo de Acción (Preciso)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Tocilizumab</strong></td>
          <td>162 mg SC</td>
          <td>1 vez por semana</td>
          <td>Anticuerpo monoclonal que se une específicamente al receptor de IL-6 (tanto el soluble como el unido a la membrana).</td>
        </tr>
        <tr>
          <td><strong>Tocilizumab EV</strong></td>
          <td>4–8 mg/kg</td>
          <td>Cada 4 semanas</td>
          <td>Mismo mecanismo que el anterior, pero administrado vía intravenosa para un control sistémico potente.</td>
        </tr>
      </tbody>
    </table>

    <h4>INHIBIDORES DE LA JAK</h4>
    <table>
      <thead>
        <tr>
          <th>Fármaco</th>
          <th>Dosis / Frecuencia</th>
          <th>Mecanismo de Acción</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Tofacitinib</strong></td>
          <td>5 mg / 2 veces al día</td>
          <td>Inhibe JAK 1 y 3. Bloquea la señalización interna de citocinas.</td>
        </tr>
        <tr>
          <td><strong>Baricitinib</strong></td>
          <td>2 o 4 mg / al día</td>
          <td>Inhibe JAK 1 y 2.</td>
        </tr>
      </tbody>
    </table>

    <h4>ABATACEPT</h4>
    <table>
      <thead>
        <tr>
          <th>Fármaco</th>
          <th>Dosis</th>
          <th>Frecuencia</th>
          <th>Mecanismo de Acción (Preciso)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Abatacept SC</strong></td>
          <td>125 mg</td>
          <td>Semanal</td>
          <td>Proteína de fusión (CTLA-4 + IgG1) que se une a los receptores CD80/CD86 en las células presentadoras de antígenos.</td>
        </tr>
        <tr>
          <td><strong>Abatacept EV</strong></td>
          <td>Según peso (500–1000 mg)</td>
          <td>Cada 4 semanas</td>
          <td>Bloquea la señal de coestimulación necesaria para activar a los linfocitos T.</td>
        </tr>
      </tbody>
    </table>
  `
  },

  'mi-23': {
    title: 'SEPSIS Y SHOCK SÉPTICO',
    html: `
    <h3>Sepsis</h3>
    <p>Una disfunción orgánica potencialmente mortal causada por una respuesta desregulada del huésped a la infección. ante una infección (bacteriana, viral, fúngica o parasitaria), el sistema inmunológico deja de atacar solo al invasor y comienza a dañar los propios tejidos y órganos del paciente. Si no se detiene a tiempo, puede evolucionar a un choque séptico, donde la presión arterial cae a niveles peligrosos y el metabolismo celular se altera gravemente, elevando drásticamente el riesgo de muerte.</p>
    <p>ahora hay 4 niveles de certeza. Esto es nuevo y tiene implicaciones prácticas porque cada nivel determina la urgencia del tratamiento antibiótico:</p>
    <ul>
      <li><strong>SEPSIS DEFINITIVA:</strong> La infección está confirmada por historia, examen clínico y pruebas diagnósticas. Un diagnóstico alternativo es muy poco probable.</li>
      <li><strong>SEPSIS PROBABLE:</strong> Alta sospecha. La sepsis es el diagnóstico más probable. Un diagnóstico alternativo es menos probable.</li>
      <li><strong>SEPSIS POSIBLE:</strong> Sospecha moderada. La sepsis es un diagnóstico posible, pero un diagnóstico alternativo también es probable.</li>
      <li><strong>SEPSIS IMPROBABLE:</strong> Baja sospecha. La evaluación clínica no es consistente con sepsis, o un diagnóstico alternativo es más probable.</li>
    </ul>

    <h3>Epidemiologia en Venezuela</h3>
    <p>A nivel general, la sepsis en Venezuela presenta una epidemiología marcada por un fenómeno de transición epidemiológica inversa: persisten las causas infecciosas tradicionales (comunitarias) mientras aumentan drásticamente las infecciones intrahospitalarias por gérmenes resistentes. El perfil nacional muestra una incidencia que supera la media regional debido al deterioro de la red de saneamiento básico y la discontinuidad en los programas de vacunación, lo que permite que cuadros infecciosos simples evolucionen hacia una disfunción orgánica múltiple antes de que el paciente reciba atención especializada.</p>
    <p>La mortalidad se concentra mayoritariamente en los extremos de la vida y en el área obstétrica, donde la sepsis se ha consolidado como una de las tres primeras causas de muerte materna y neonatal en el territorio nacional. El factor crítico en la estadística venezolana es la brecha terapéutica; se estima que la mortalidad por choque séptico en el país es significativamente mayor a la reportada en países vecinos debido a que el tiempo de inicio de la antibioticoterapia dirigida suele retrasarse por fallas en el diagnóstico microbiológico y la falta de disponibilidad de insumos.</p>

    <h3>Clasificación</h3>
    <ul>
      <li><strong>1. El Foco Respiratorio (El más común):</strong> Es la puerta de entrada más frecuente porque los pulmones están en contacto directo con el exterior y tienen una superficie enorme de intercambio. Cómo ocurre: Las bacterias pasan de los alvéolos (donde respiramos) a los capilares sanguíneos. Causas típicas: Una neumonía que se complica. Es muy común en adultos mayores o personas con el sistema inmune debilitado. Dato clave: Es el tipo de sepsis que más rápido suele progresar a insuficiencia respiratoria.</li>
      <li><strong>2. El Foco Abdominal (El más complejo):</strong> Aquí el problema suele ser una "fuga". El abdomen está lleno de bacterias que son buenas dentro del intestino, pero letales si salen de él. Cómo ocurre: Una perforación (como una apendicitis o una úlcera) libera bacterias al peritoneo. Al ser una zona muy vascularizada, la infección salta a la sangre de inmediato. Causas típicas: Peritonitis, vesícula inflamada o diverticulitis. Dato clave: Casi siempre requiere cirugía además de antibióticos para "cerrar el grifo" de la infección.</li>
      <li><strong>3. El Foco Urinario (Urosepsis):</strong> Ocurre cuando una infección de orina común decide "subir" hacia los riñones. Cómo ocurre: Las bacterias viajan desde la uretra hacia la vejiga, luego a los riñones (pielonefritis) y de ahí pasan a la circulación general. Causas típicas: Piedras en el riñón que bloquean la salida de orina, uso de sondas o próstata agrandada. Dato clave: Es la sepsis que mejor suele responder al tratamiento si se detecta a tiempo, pero puede ser engañosa en ancianos porque a veces no presentan fiebre.</li>
      <li><strong>4. El Foco en Piel y Tejidos Blandos:</strong> La piel es nuestra armadura. Cuando se rompe de forma profunda, los patógenos entran “a casa”. Cómo ocurre: Una herida infectada, una quemadura grave o una úlcera que no sana permite que bacterias muy agresivas devoren tejido y lleguen a los vasos sanguíneos. Causas típicas: Celulitis severa o la famosa “bacteria comecarne” (fascitis necrotizante). Dato clave: A menudo se ve a simple vista por el enrojecimiento extremo y la hinchazón de la zona afectada.</li>
      <li><strong>5. El Foco Intravascular (Médico o Directo):</strong> Este es el foco más directo, porque el invasor no tiene que atravesar ninguna barrera: ya está dentro. Cómo ocurre: Generalmente a través de catéteres, vías intravenosas o válvulas del corazón que se contaminan. Causas típicas: Infecciones por catéteres de diálisis o endocarditis (infección en el corazón). Dato clave: Es común en hospitales. Las bacterias aquí suelen ser más resistentes a los antibióticos comunes.</li>
    </ul>

    <h3>Fisiopatología</h3>
    <p>Es una "tormenta perfecta" donde la respuesta del huésped a la infección desencadena una disfunción orgánica masiva. En 2026, la entendemos como un fenómeno que va mucho más allá de la simple inflamación; es un colapso del equilibrio entre la respuesta inmune, la coagulación y la función mitocondrial. Podemos desglosarla en cuatro ejes críticos:</p>
    <ul>
      <li><strong>La Cascada Inmunológica (Respuesta del Huésped):</strong> Todo comienza con el reconocimiento de los PAMPs (patrones moleculares asociados a patógenos, como el lipopolisacárido bacteriano) por parte de los receptores del sistema inmune. Tormenta de Citoquinas: Se liberan mediadores proinflamatorios (TNF-α, IL-1, IL-6) que activan masivamente a los leucocitos. Inmunoparálisis: Simultáneamente, el cuerpo activa una respuesta antiinflamatoria para compensar, lo que a menudo lleva a un estado de agotamiento inmunológico, dejando al paciente vulnerable a infecciones secundarias.</li>
      <li><strong>Disfunción Endotelial y Microcirculatoria:</strong> Este es el corazón del shock. El endotelio deja de ser una barrera pasiva y se vuelve un órgano disfuncional: Aumento de la Permeabilidad: Las uniones celulares se rompen, provocando la salida de líquido al espacio intersticial (edema), lo que reduce el volumen intravascular efectivo. Vasodilatación Patológica: Hay una producción excesiva de óxido nítrico (NO), lo que causa una caída drástica de la resistencia vascular periférica. Los vasos pierden su capacidad de contraerse ante estímulos normales (hiporreactividad a catecolaminas). Microtrombosis: Se activa la cascada de coagulación al mismo tiempo que se inhibe la fibrinólisis, formando microtrombos que bloquean el flujo de sangre a los capilares, incluso si la presión arterial parece "normal".</li>
      <li><strong>Hipoxia Citopática (Falla Energética):</strong> A diferencia de otros tipos de shock, en el séptico el problema no es solo que no llegue oxígeno, sino que las células no pueden usarlo. Disfunción Mitocondrial: Las toxinas y el estrés oxidativo dañan las mitocondrias. Aunque el flujo sanguíneo se restaure, la célula no puede producir ATP de manera eficiente. Hibernación Celular: Para sobrevivir, algunas células entran en un estado de baja actividad metabólica, lo que contribuye a la falla de órganos (renal, hepática, miocárdica).</li>
      <li><strong>4. Alteraciones Hemodinámicas (El perfil del Shock):</strong> El shock séptico es clásicamente un shock distributivo. Se caracteriza por: Fase Hiperdinámica: Inicialmente, el gasto cardíaco suele estar aumentado (corazón compensador) con resistencias vasculares bajas (piel caliente). Miocardiopatía Séptica: A medida que avanza, las citoquinas y el óxido nítrico deprimen directamente la contractilidad del miocardio, disminuyendo el gasto cardíaco en fases tardías.</li>
    </ul>

    <h3>Escalas</h3>
    <p>Estamos en un momento clave: en marzo de 2026 se publicaron las nuevas guías internacionales de la Surviving Sepsis Campaign (SSC) para adultos y pediatría. El enfoque ha cambiado. Ya no se trata de seguir protocolos rígidos o "combos" (bundles) estáticos, sino de priorizar el juicio clínico y la sensibilidad sobre la especificidad para no perder casos en etapas tempranas. Aquí tienes la actualización más reciente de las escalas y criterios:</p>
    <ul>
      <li><strong>1. El cambio en el Tamizaje (Screening):</strong> La gran novedad de 2026 es que el qSOFA ha perdido protagonismo como herramienta de detección inicial (screening). Se considera "demasiado específico pero poco sensible" (detecta al paciente cuando ya está grave, pero se le escapan muchos en etapas tempranas). Recomendación 2026: Se prefiere el uso de NEWS2 (National Early Warning Score) o MEWS por encima del qSOFA en urgencias y plantas de hospitalización, debido a su mayor capacidad para detectar el deterioro clínico precoz. qSOFA: Ahora se recomienda más como una herramienta para identificar a pacientes con alto riesgo de muerte o ingreso a UCI, pero no como el único filtro para activar el protocolo de sepsis.</li>
      <li><strong>2. Escala SOFA (Sepsis-related Organ Failure Assessment):</strong> Sigue siendo el estándar diagnóstico para definir sepsis (Sepsis-3), pero las guías 2026 enfatizan su uso dinámico: Un aumento de 2 o más puntos respecto a la basal confirma la disfunción orgánica. Se insta a los hospitales a integrar el SOFA automatizado en las historias clínicas electrónicas para alertas en tiempo real.</li>
      <li><strong>3. Phoenix Sepsis Score (La gran novedad en Pediatría):</strong> Si te dedicas a pediatría, esta es la escala actualizada que reemplaza a los antiguos criterios de SIRS pediátrico. El Phoenix Sepsis Score simplifica el diagnóstico en niños basándose en 4 sistemas: Respiratorio: (PaO₂/FiO₂ o SpO₂/FiO₂). Cardiovascular: (Lactato, presión arterial y uso de vasoactivos). Coagulación: (Plaquetas, INR, Dímero D, Fibrinógeno). Neurológico: (Escala de Glasgow y estado de las pupilas). Diagnóstico: Se define sepsis pediátrica con un puntaje de 2 o más puntos en pacientes con sospecha de infección.</li>
      <li><strong>4. Criterios de Choque Séptico (Actualización 2026):</strong> Se mantienen los criterios de Sepsis-3 pero con matices terapéuticos importantes: PAM objetivo: El estándar sigue siendo menos de 65 mmHg, pero se introduce la "hipotensión permisiva" en pacientes mayores de 65 años, aceptando rangos de 60–65 mmHg para evitar el daño por exceso de vasopresores. Lactato: Sigue siendo el marcador de hipoperfusión por excelencia (&gt; 2 mmol/L). Vasoactivos: Se permite y recomienda el inicio de vasopresores periféricos (norepinefrina) de forma temprana si no se cuenta con una vía central de inmediato, para no retrasar la recuperación de la presión arterial.</li>
    </ul>
    <p><strong>Dato clave de 2026:</strong> Las guías ahora desaconsejan explícitamente el uso de antipiréticos (fármacos o medios físicos) solo para bajar la fiebre con el fin de mejorar el pronóstico, ya que la fiebre es parte de la respuesta adaptativa, a menos que el paciente presente un malestar extremo o compromiso neurológico.</p>

    <h3>Escala News</h3>
    <p>La escala NEWS2 (National Early Warning Score 2), actualizada y consolidada como el estándar de tamizaje en 2026, es la herramienta preferida para la detección precoz del deterioro clínico, superando al qSOFA en sensibilidad para identificar pacientes con riesgo de sepsis. Cada parámetro se puntúa de 0 a 3. Un puntaje de 0 es normal, mientras que los extremos (muy alto o muy bajo) suman puntos.</p>
    <table>
      <thead>
        <tr>
          <th>Parámetro</th>
          <th>3</th>
          <th>2</th>
          <th>1</th>
          <th>0</th>
          <th>1</th>
          <th>2</th>
          <th>3</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Freq. Respiratoria (rpm)</strong></td>
          <td>≤ 8</td>
          <td>—</td>
          <td>9–11</td>
          <td>12–20</td>
          <td>—</td>
          <td>21–24</td>
          <td>≥25</td>
        </tr>
        <tr>
          <td><strong>Sat. Oxígeno 1 (%)</strong></td>
          <td>≤ 91</td>
          <td>92–93</td>
          <td>94–95</td>
          <td>≥ 96</td>
          <td>—</td>
          <td>—</td>
          <td>—</td>
        </tr>
        <tr>
          <td><strong>Sat. Oxígeno 2 (EPOC)</strong></td>
          <td>≤ 83</td>
          <td>84–85</td>
          <td>86–87</td>
          <td>88–92</td>
          <td>93–94</td>
          <td>95–96</td>
          <td>≥97</td>
        </tr>
        <tr>
          <td><strong>Uso de Oxígeno</strong></td>
          <td>—</td>
          <td>Sí</td>
          <td>—</td>
          <td>No</td>
          <td>—</td>
          <td>—</td>
          <td>—</td>
        </tr>
        <tr>
          <td><strong>Presión (mmHg) Sistólica</strong></td>
          <td>≤ 90</td>
          <td>91–100</td>
          <td>101–110</td>
          <td>111–219</td>
          <td>—</td>
          <td>—</td>
          <td>≥ 220</td>
        </tr>
        <tr>
          <td><strong>Frecuencia (lpm) Cardíaca</strong></td>
          <td>≤ 40</td>
          <td>—</td>
          <td>41–50</td>
          <td>51–90</td>
          <td>91–110</td>
          <td>111–130</td>
          <td>≥ 131</td>
        </tr>
        <tr>
          <td><strong>Estado de Conciencia</strong></td>
          <td>—</td>
          <td>—</td>
          <td>—</td>
          <td>Alerta</td>
          <td>—</td>
          <td>—</td>
          <td>CVDU *</td>
        </tr>
        <tr>
          <td><strong>Temperatura (°C)</strong></td>
          <td>≤35</td>
          <td>—</td>
          <td>35.1–36.0</td>
          <td>36.1–38.0</td>
          <td>38.1–39.0</td>
          <td>≥ 39.1</td>
          <td>—</td>
        </tr>
      </tbody>
    </table>
    <p><strong>Interpretación de Resultados:</strong> 0 – 4 puntos: Riesgo bajo. Monitoreo clínico de rutina. | 3 puntos en un solo parámetro: Riesgo bajo-medio. Evaluación urgente por un médico. | 5 – 6 puntos: Riesgo medio. Umbral crítico para activar sospecha de sepsis. | 7 o más puntos: Riesgo alto. Respuesta de emergencia y posible traslado a UCI.</p>

    <h3>Complicaciones</h3>
    <p>Las guías Surviving Sepsis Campaign (SSC) 2026 han introducido actualizaciones clave, enfocándose no solo en la supervivencia inmediata, sino en la prevención de complicaciones a largo plazo y la gestión de la disfunción orgánica. Según la evidencia más reciente de estas guías, las complicaciones de la sepsis se dividen en agudas y crónicas (síndrome post-sepsis):</p>
    <ul>
      <li><strong>Complicaciones Agudas (Disfunción de Órganos):</strong> La guía 2026 enfatiza que la sepsis es, por definición, una disfunción orgánica potencialmente mortal. Las complicaciones más críticas son:
        <ul>
          <li><strong>Shock Séptico:</strong> Persistencia de hipotensión que requiere vasopresores para mantener una presión arterial media (PAM) ≤65 mmHg y niveles de lactato ≥ 2mmol/L.</li>
          <li><strong>SDRA (Síndrome de Dificultad Respiratoria Aguda):</strong> La guía 2026 recomienda el uso de oxígeno de alto flujo (HFNC) o ventilación no invasiva antes de la intubación y el decúbito prono precoz en pacientes no intubados (prono despierto) para evitar complicaciones ventilatorias.</li>
          <li><strong>Lesión Renal Aguda (LRA):</strong> Una de las complicaciones más comunes. La guía advierte contra la sobrecarga hídrica, sugiriendo un manejo de fluidos más restrictivo tras la reanimación inicial para evitar dañar más los riñones.</li>
          <li><strong>Coagulopatía y CID:</strong> Formación de microtrombos que pueden causar isquemia distal. Se mantiene la recomendación de profilaxis farmacológica para tromboembolismo venoso (TEV).</li>
        </ul>
      </li>
      <li><strong>Complicaciones Metabólicas y Endocrinas:</strong>
        <ul>
          <li><strong>Hiperglucemia:</strong> Se recomienda iniciar terapia con insulina cuando los niveles de glucosa sean ≥180 mg/dL, evitando la hipoglucemia severa.</li>
          <li><strong>Insuficiencia Adrenal Relativa:</strong> En pacientes con shock séptico que no responden a vasopresores, la guía 2026 valida el uso de hidrocortisona (200 mg/día) para estabilizar la hemodinámica.</li>
        </ul>
      </li>
      <li><strong>Síndrome Post-Sepsis (Nuevos Objetivos de Cuidado):</strong> Una de las mayores novedades de la guía 2026 es el enfoque en lo que sucede después de la UCI. Las complicaciones crónicas incluyen:
        <ul>
          <li><strong>Deterioro Cognitivo:</strong> Pérdida de memoria y dificultad de concentración similar a una lesión cerebral traumática moderada.</li>
          <li><strong>Disfunción Física:</strong> Debilidad muscular adquirida en la UCI y fatiga crónica.</li>
          <li><strong>Secuelas Psicológicas:</strong> Alta incidencia de Trastorno de Estrés Postraumático (TEPT), ansiedad y depresión.</li>
          <li><strong>Reingresos Hospitalarios:</strong> Los supervivientes tienen un riesgo significativamente mayor de nuevas infecciones y eventos cardiovasculares en los primeros 90 días.</li>
        </ul>
      </li>
    </ul>
    <table>
      <thead>
        <tr>
          <th>Intervención</th>
          <th>Recomendación 2026</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Fluidos</strong></td>
          <td>Evitar almidones y gelatinas; usar cristaloides balanceados.</td>
        </tr>
        <tr>
          <td><strong>Antibióticos</strong></td>
          <td>Administrar en la primera hora si el shock es evidente o la sepsis es probable.</td>
        </tr>
        <tr>
          <td><strong>Lactato</strong></td>
          <td>Usar la tendencia del lactato (aclaramiento) para guiar la reanimación.</td>
        </tr>
        <tr>
          <td><strong>Recuperación</strong></td>
          <td>Evaluación formal de secuelas físicas y mentales antes del alta hospitalaria.</td>
        </tr>
      </tbody>
    </table>

    <h3>Tratamiento y manejo</h3>
    <p>Las directrices de la Surviving Sepsis Campaign (SSC) 2026 han introducido actualizaciones críticas que buscan una medicina más personalizada y una gestión más eficiente de los recursos. Se alejan de los protocolos rígidos para centrarse en el perfil del paciente y la probabilidad clínica.</p>
    <ul>
      <li><strong>Detección y Triaje:</strong> Prioridad NEWS/MEWS: Se prefieren estas escalas sobre el qSOFA para la detección inicial por ser más sensibles al deterioro clínico. Lactato Crítico: Se mantiene como biomarcador clave; un valor &gt; 2 mmol/L exige reevaluación inmediata.</li>
      <li><strong>Terapia Antimicrobiana: El "Marco de las 1h vs. 3h":</strong> La guía 2026 matiza la urgencia según la certeza diagnóstica para evitar el uso excesivo de antibióticos: Shock Séptico o Sepsis Probable/Confirmada: Iniciar antibióticos en la primera hora (Momento Cero). Sepsis Posible (sin shock): Se permite un margen de hasta 3 horas para investigar y confirmar la infección antes de iniciar el tratamiento empírico.</li>
      <li><strong>Administración:</strong> Se establece como estándar la infusión prolongada de betalactámicos (tras el bolo inicial) para optimizar la farmacocinética. Para aplicar el esquema de Piperacilina/Tazobactam, el protocolo inicia con una dosis de carga de 4.5 gramos diluidos en 100 ml de solución fisiológica al 0.9%, la cual debe administrarse por vía intravenosa en un tiempo de 30 minutos. Una vez cumplido este bolo inicial, se establece el mantenimiento con dosis de 4.5 gramos cada 8 horas. Cada una de estas dosis de mantenimiento debe ir diluida igualmente en 100 ml de solución fisiológica, pero se debe programar la bomba de infusión para que pase en un periodo de 4 horas (infusión prolongada), lo que equivale a un flujo de 25 ml/h. En el caso del Meropenem, el esquema comienza con una dosis de carga de 2 gramos (u otra dosis según función renal) diluida en 100 ml de solución fisiológica al 0.9%, pasando por vía intravenosa en 30 minutos para alcanzar niveles terapéuticos rápidos. Posteriormente, la dosis de mantenimiento consiste en administrar 2 gramos cada 8 horas. Al igual que en el anterior, cada dosis se diluye en 100 ml de solución y se administra mediante bomba de infusión en un lapso de 3 a 4 horas. Si se programa para 4 horas, el flujo será de 25 ml/h, asegurando que el antibiótico mantenga su concentración activa contra la bacteria durante el mayor tiempo posible entre dosis.</li>
      <li><strong>Reanimación Hemodinámica:</strong> Fluidos iniciales: Se mantiene el bolo de 30 mL/kg de cristaloides balanceados (como Ringer Lactato) en las primeras 3 horas, pero con una advertencia estricta contra la sobrecarga hídrica. Evaluación Dinámica: Una vez superado el bolo inicial, no se deben dar más líquidos sin medidas dinámicas de respuesta a fluidos (elevación pasiva de piernas, variabilidad de presión de pulso o ecografía/POCUS). Vasopresores: Norepinefrina sigue siendo la primera línea. Se puede iniciar por vía periférica de forma temporal para evitar retrasos si no hay acceso central inmediato.</li>
    </ul>
    <p>el control del foco debe ser prioritario e idealmente realizarse en las primeras 6 horas. En cuanto a fármacos, se reserva el uso de hidrocortisona (200 mg/día) solo para shocks persistentes a pesar de fluidos y vasopresores, se desaconseja el uso de Vitamina C por falta de beneficio y se sugiere considerar el bicarbonato únicamente ante acidosis láctica severa (pH &lt; 7.1) o lesión renal aguda en estadio 2-3.</p>
    <p><strong>Soporte Respiratorio:</strong> Prono Despierto: Se incorpora formalmente como opción para pacientes no intubados con hipoxemia por sepsis, buscando evitar la ventilación mecánica invasiva. Oxigenoterapia: Evitar la hiperoxia; mantener saturaciones entre 94% y 98%.</p>
  `
  },

  'mi-24': {
    title: 'TRANSFUSIÓN SANGUÍNEA',
    html: `
    <p>La transfusión de hemoderivados es un pilar fundamental en la medicina moderna, un procedimiento que anualmente salva y mejora millones de vidas alrededor del mundo. Es crucial para pacientes con diversas condiciones, desde hemorragias agudas hasta enfermedades crónicas.es un procedimiento médico seguro y común para reponer componentes sanguíneos perdidos por diversos factores</p>
    <p>Desde una perspectiva médica, una transfusión no es simplemente "dar sangre", sino un procedimiento terapéutico preciso diseñado para reponer componentes específicos que el cuerpo ha perdido o no puede producir</p>

    <h3>HEMODERIVADOS</h3>
    <p>Rara vez se transfunde "sangre total". Lo habitual es separar la sangre en sus componentes para dar al paciente solo lo que necesita:</p>
    <ul>
      <li><strong>Elementos esenciales:</strong> Son elementos celulares y plasmáticos de la sangre obtenidos mediante un proceso de centrifugación de la sangre total</li>
      <li><strong>Impacto multiplicador:</strong> Una sola donación de sangre total puede fraccionarse para beneficiar hasta a 3 pacientes distintos, optimizando e individualizando las necesidades de cada paciente</li>
      <li><strong>Tipos clave:</strong> Concentrado globular, plasma, plaquetas y crioprecipitado</li>
    </ul>

    <h3>GLOBULOS ROJOS O CONCENTRADO DE HEMATIES O CONCENTRADO GLOBULAR</h3>
    <p>Los glóbulos rojos son células sanguíneas producidas en la médula ósea cuya función principal es transportar oxígeno desde los pulmones a los tejidos corporales mediante la hemoglobina y eliminar el dióxido de carbono. Tienen una vida media de 120 días y su escasez provoca anemia. Los glóbulos rojos (eritrocitos) son producidos principalmente en la médula ósea roja. Este proceso, llamado eritropoyesis, es regulado por la hormona eritropoyetina (producida por los riñones) y toma alrededor de siete días</p>
    <p>Es el componente más solicitado, representando el 60% en todas las transfusiones. Su función principal es el transporte de oxígeno mediante la hemoglobina.</p>
    <ul>
      <li><strong>Indicación médica:</strong> Anemias agudas o crónicas, cirugías con pérdida masiva de sangre o shock hipovolémico.</li>
      <li><strong>Almacenamiento:</strong> Se guardan en refrigeración entre 2°C y 6°C.</li>
      <li><strong>Caducidad:</strong> Duran hasta 42 días (dependiendo del conservante).</li>
      <li><strong>Dato clave:</strong> Una sola unidad de glóbulos rojos puede elevar el nivel de hemoglobina de un adulto promedio en aproximadamente 0,5 a 1,2 g/dL., aumentando significativamente la oxigenación tisular</li>
    </ul>

    <h4>VALORES NORMALES DE LA HEMOGLOBINA</h4>
    <table>
      <thead>
        <tr>
          <th>Categoría</th>
          <th>Rango Normal (g/dL)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Hombres adultos</td>
          <td>13.8 a 17.2</td>
        </tr>
        <tr>
          <td>Mujeres adultas</td>
          <td>12.1 a 15.1</td>
        </tr>
        <tr>
          <td>Mujeres embarazadas</td>
          <td>&gt; 11.0 (varía por trimestre)</td>
        </tr>
      </tbody>
    </table>
    <p>Los hombres suelen tener niveles más altos debido a la testosterona, que estimula la producción de eritropoyetina (la hormona que le dice al cuerpo que fabrique glóbulos rojos). Además, las mujeres en edad fértil pierden hierro mensualmente a través de la menstruación.</p>
    <p>Los niños son un mundo aparte porque sus niveles cambian drásticamente conforme crecen:</p>
    <ul>
      <li><strong>Recién nacidos:</strong> 14 a 24 g/dL (Nacen con niveles muy altos para compensar el ambiente bajo en oxígeno del útero).</li>
      <li><strong>Bebés (6 meses):</strong> 9.5 a 13.5 g/dL (Es normal que baje mientras su cuerpo se adapta).</li>
      <li><strong>Niños (2 a 12 años):</strong> 11.5 a 15.5 g/dL.</li>
    </ul>

    <h4>VALORES DE HB EN UN PACIENTE CARDIÓPATA</h4>
    <p>A diferencia de una persona sana, el corazón de un cardiópata tiene una reserva funcional limitada: no puede bombear con más fuerza o rapidez de manera eficiente para compensar la falta de oxígeno.</p>
    <p>En la población general, solemos esperar a que la hemoglobina baje de 7 g/dL para transfundir. Sin embargo, en pacientes con enfermedad coronaria o insuficiencia cardíaca, el umbral médico suele ser 8 g/dL (y en algunos casos de síndromes coronarios agudos, se intenta mantener por encima de 9 o 10 g/dL).</p>
    <p>La conexión entre el corazón y la hemoglobina se basa en la oferta y demanda de oxígeno:</p>

    <h4>Incapacidad de compensación</h4>
    <p>Cuando la hemoglobina baja (anemia), el cuerpo intenta compensar para que los tejidos no mueran por falta de oxígeno (hipoxia). Un cuerpo sano lo hace:</p>
    <ul>
      <li><strong>Aumentando el gasto cardíaco:</strong> El corazón late más rápido y con más fuerza.</li>
      <li><strong>Vasodilatación:</strong> Para que la sangre fluya más rápido.</li>
      <li><strong>En el cardiópata:</strong> El corazón ya está bajo estrés o tiene arterias obstruidas. No puede latir más rápido sin "agotarse" o causar una isquemia</li>
    </ul>

    <h4>El círculo vicioso de la insuficiencia cardíaca</h4>
    <p>Existe un fenómeno llamado el Síndrome de Anemia-Cardiorrenal:</p>
    <ul>
      <li>El corazón falla y bombea menos sangre a los riñones.</li>
      <li>Los riñones, al recibir menos sangre, producen menos eritropoyetina (EPO).</li>
      <li>Sin EPO, la médula ósea produce menos glóbulos rojos (Anemia).</li>
      <li>La anemia obliga al corazón a trabajar más, empeorando la insuficiencia cardíaca.</li>
    </ul>

    <h4>Isquemia miocárdica</h4>
    <p>Si un paciente tiene las arterias coronarias estrechas (aterosclerosis), el poco oxígeno que lleva la sangre con hemoglobina baja no es suficiente para alimentar al propio corazón. Esto puede desencadenar:</p>
    <ul>
      <li>Angina de pecho (dolor).</li>
      <li>Infarto agudo de miocardio (muerte del tejido).</li>
    </ul>

    <h4>Riesgos de la transfusión en el cardiópata</h4>
    <p>Aunque necesitan más hemoglobina, transfundir a un cardiópata es delicado por un riesgo específico: TACO (Sobrecarga circulatoria asociada a la transfusión).</p>
    <p>Como su corazón no bombea bien, si le introduces una bolsa de sangre muy rápido, el líquido se puede "encharcar" en los pulmones, provocando un edema agudo de pulmón. Por eso, en estos pacientes las transfusiones se hacen:</p>
    <ul>
      <li>De una en una unidad (lento).</li>
      <li>Monitoreando estrictamente la respiración.</li>
      <li>A veces, administrando diuréticos entre bolsas.</li>
    </ul>

    <h3>HEMATOCRITO</h3>
    <p>Porcentaje total de glóbulos rojos en sangre, separando la parte sólida (eritrocitos) del plasma</p>

    <h3>ANEMIA</h3>
    <p>El Volumen Corpuscular Medio (VCM) es uno de los parámetros más útiles del hemograma. En términos sencillos, mide el tamaño promedio de los eritrocitos</p>
    <p>Para un médico, el VCM es la "brújula" que indica qué camino tomar para diagnosticar una anemia, ya que nos dice si las células son muy pequeñas, normales o demasiado grandes.</p>
    <p>El VCM se mide en femtolitros (fL), una unidad de volumen microscópica.</p>
    <ul>
      <li><strong>Rango normal:</strong> 80 a 100 fL.</li>
      <li><strong>Normocítica:</strong> Cuando el valor está entre 80 y 100. Los glóbulos tienen un tamaño estándar.</li>
      <li><strong>Microcítica:</strong> Menor a 80 fL (glóbulos pequeños).</li>
      <li><strong>Macrocítica:</strong> Mayor a 100 fL (glóbulos grandes).</li>
    </ul>

    <h4>Anemia normocitica</h4>
    <p>anemia normocrómica suele deberse a problemas externos a la producción de hemoglobina:</p>
    <ul>
      <li><strong>Enfermedades crónicas (la causa más común):</strong> Infecciones prolongadas, enfermedades autoinmunes (como la artritis reumatoide) o cáncer. El cuerpo "bloquea" el uso del hierro aunque lo tenga almacenado.</li>
      <li><strong>Hemorragia aguda:</strong> Si acabas de perder sangre por una herida o cirugía, la sangre que queda en tu cuerpo es normal en tamaño y color, pero hay menos cantidad total.</li>
      <li><strong>Insuficiencia renal:</strong> Los riñones producen la hormona eritropoyetina (EPO). Si los riñones fallan, no hay señal para fabricar sangre, por lo que se produce poca, aunque la poca que se hace es de buena calidad.</li>
      <li><strong>Falla de la médula ósea:</strong> Si la "fábrica" de sangre está dañada (aplasia medular), no produce suficientes células.</li>
      <li><strong>Hemólisis:</strong> Una condición donde el cuerpo destruye los glóbulos rojos antes de tiempo (antes de los 120 días).</li>
    </ul>

    <h4>Anemia microcítica</h4>
    <p>Cuando el glóbulo rojo es pequeño, suele ser porque no tiene suficiente "relleno" (hemoglobina).</p>
    <ul>
      <li><strong>Deficiencia de hierro (ferropenia):</strong> Es la causa más común. Al no haber hierro, no se fabrica suficiente hemoglobina y la célula se "encoge".</li>
      <li><strong>Talasemia:</strong> Una enfermedad genética donde hay un defecto en la fabricación de las cadenas de globina.</li>
      <li><strong>Anemia por enfermedad crónica:</strong> A veces, en infecciones o inflamaciones largas, el hierro se "esconde" y las células salen pequeñas.</li>
    </ul>

    <h4>Anemia macrocítica</h4>
    <p>Cuando el glóbulo es muy grande, suele ser por un problema en la división celular en la médula ósea.</p>
    <ul>
      <li><strong>Déficit de vitamina B12 o ácido fólico:</strong> Estas vitaminas son necesarias para que el ADN se duplique correctamente. Si faltan, la célula crece pero no se divide a tiempo, quedando como un "gigante" ineficiente (Megaloblastosis).</li>
      <li><strong>Consumo de alcohol:</strong> El alcohol tiene un efecto tóxico directo en la formación de la sangre que aumenta el VCM.</li>
      <li><strong>Hipotiroidismo:</strong> A veces altera el metabolismo de los glóbulos rojos.</li>
    </ul>

    <h3>LAS PLAQUETAS</h3>
    <p>Las plaquetas, o trombocitos, son pequeños fragmentos celulares producidos en la médula ósea (150,000–450,000/µL en sangre) esenciales para la coagulación sanguínea y cicatrización. Viven de 7 a 10 días y su función principal es sellar vasos sanguíneos dañados para detener sangrados (hemostasia). Sus alteraciones pueden causar hemorragias (trombocitopenia) o trombosis (trombocitosis).</p>
    <p>a misión principal de las plaquetas es detener las hemorragias. Este proceso ocurre en tres pasos rápidos:</p>
    <ul>
      <li><strong>Adhesión:</strong> Cuando un vaso sanguíneo se rompe, las plaquetas se pegan a la zona dañada.</li>
      <li><strong>Activación:</strong> Cambian su forma (pasan de ser discos lisos a tener "tentáculos" o pseudópodos) y liberan sustancias químicas para llamar a más plaquetas.</li>
      <li><strong>Agregación:</strong> Se agrupan entre sí formando el tapón plaquetario (hemostasia primaria).</li>
    </ul>

    <h4>PLASMA RICO EN PLAQUETAS</h4>
    <ul>
      <li><strong>Vida media:</strong> Solo viven de 7 a 10 días en el cuerpo.</li>
      <li><strong>Almacenamiento:</strong> Fuera del cuerpo solo duran 5 días. Deben mantenerse a temperatura ambiente y en agitación constante (en máquinas llamadas agitadores de plaquetas) porque si se enfrían o se quedan quietas, pierden su función.</li>
      <li><strong>Indicaciones:</strong> Se transfunden en casos de leucemia, quimioterapia, trasplantes de médula ósea o ante hemorragias masivas donde el paciente ha "consumido" todas sus plaquetas.</li>
      <li><strong>Trombocitopenia:</strong> Indicadas en casos de bajo recuento plaquetario con sangrado activo o para prevenir hemorragias severas en procedimientos.</li>
      <li><strong>Hemostasia primaria:</strong> Son cruciales para formar el coágulo inicial y detener el sangrado, actuando como "parches" en los vasos sanguíneos.</li>
      <li><strong>Efecto terapéutico:</strong> Cada unidad puede aumentar el recuento plaquetario en 20-40 x 10^9/L, restaurando la capacidad de coagulación.</li>
    </ul>

    <h3>PLASMA FRESCO CONGELADO (PFC)</h3>
    <p>El Plasma Fresco Congelado (PFC) es el componente líquido de la sangre que se obtiene tras separar los glóbulos rojos y las plaquetas. Para un médico, el plasma es esencialmente vital para la supervivencia, especialmente cuando el sistema de coagulación falla.</p>

    <h4>QUE CONTIENE?</h4>
    <p>A diferencia de los glóbulos rojos que transportan oxígeno, el plasma se encarga de la logística química del cuerpo:</p>
    <ul>
      <li><strong>Factores de coagulación:</strong> Contiene todos los factores del sistema de coagulación (incluyendo el Factor V y el Factor VIII, que son muy frágiles).</li>
      <li><strong>Proteínas plasmáticas:</strong> Principalmente albúmina (que mantiene el líquido dentro de los vasos sanguíneos) e inmunoglobulinas (anticuerpos).</li>
      <li><strong>Electrolitos y agua:</strong> El 90% es agua, pero transporta el equilibrio de sales del cuerpo.</li>
    </ul>

    <h4>El proceso de "fresco" y "congelado"</h4>
    <ul>
      <li><strong>Fresco:</strong> Se llama así porque debe separarse de la sangre total y congelarse en un plazo máximo de 6 a 8 horas tras la donación. Esto garantiza que las proteínas de coagulación no se degraden.</li>
      <li><strong>Congelado:</strong> Se almacena a temperaturas inferiores a -18°C. En este estado, tiene una vida útil de hasta 1 año.</li>
      <li><strong>Descongelación:</strong> Antes de transfundirlo, se debe descongelar en un "baño María" controlado a 37°C. Una vez descongelado, debe usarse en menos de 24 horas, ya que los factores de coagulación empiezan a perder fuerza rápidamente.</li>
    </ul>

    <h4>INDICACIONES MÉDICAS</h4>
    <p>El PFC no se usa para "nutrir" al paciente ni para subir el volumen de sangre de forma rutinaria. Sus usos principales son:</p>
    <ul>
      <li><strong>Hemorragias masivas:</strong> Junto con glóbulos rojos y plaquetas, para evitar que la sangre se vuelva demasiado líquida y deje de coagular.</li>
      <li><strong>Déficit de factores de coagulación:</strong> Cuando no se dispone del factor específico (como en algunas enfermedades raras) o cuando hay múltiples deficiencias (cirrosis hepática grave).</li>
      <li><strong>Reversión de anticoagulantes:</strong> Para frenar el efecto de medicamentos como la warfarina en pacientes que llegan a urgencias con una hemorragia activa.</li>
      <li><strong>Púrpura trombocitopénica trombótica (PTT):</strong> Una enfermedad rara donde se usa el plasma para realizar recambios plasmáticos (plasmaféresis).</li>
    </ul>

    <h4>COMPATIBILIDAD ABO</h4>
    <p>Este es un punto donde suele haber confusión. Las reglas de compatibilidad del plasma son opuestas a las de los glóbulos rojos:</p>
    <ul>
      <li><strong>Donante universal de plasma:</strong> El Grupo AB. Sus bolsas de plasma no tienen anticuerpos contra el grupo A ni contra el B.</li>
      <li><strong>Receptor universal de plasma:</strong> El Grupo O. Puede recibir plasma de cualquier grupo.</li>
      <li><strong>Dato clínico:</strong> A diferencia de los glóbulos rojos, para el plasma el factor Rh (positivo o negativo) no es importante, ya que el plasma no contiene los glóbulos rojos que portan el antígeno D.</li>
    </ul>

    <h4>RIESGOS ESPECIFICOS</h4>
    <p>Al ser un producto con mucho volumen y muchas proteínas extrañas, el PFC tiene dos riesgos principales:</p>
    <ul>
      <li><strong>Reacciones alérgicas:</strong> Es el componente que más causa urticaria o ronchas, debido a las proteínas del donante.</li>
      <li><strong>Sobrecarga de volumen (TACO):</strong> Como se suele administrar en grandes cantidades, puede saturar el corazón de pacientes ancianos o cardiópatas.</li>
    </ul>

    <h3>SEGURIDAD Y COMPATIBILIDAD TRANSFUSIONAL</h3>
    <p>La seguridad transfusional es una de las áreas más rigurosas de la medicina moderna. Se basa en el principio de "barreras de seguridad": una serie de pasos diseñados para que sea prácticamente imposible que una bolsa de sangre incorrecta llegue a un paciente.</p>

    <h4>EL SISTEMA ABO y Rh</h4>
    <p>La compatibilidad se basa en la presencia de antígenos (proteínas) en la superficie de los glóbulos rojos y anticuerpos en el plasma.</p>
    <ul>
      <li><strong>Antígenos:</strong> Determinan tu grupo (A tiene antígenos A, B tiene B, AB tiene ambos y O no tiene ninguno).</li>
      <li><strong>Anticuerpos:</strong> Tu cuerpo produce anticuerpos contra lo que no tiene. Una persona tipo A tiene anticuerpos contra el tipo B.</li>
    </ul>

    <h4>PRUEBAS DE COMPATIBILIAD (PRE-TRANSFUSIÓN)</h4>
    <p>Antes de que la sangre salga del banco de sangre hacia la habitación del paciente, se realizan tres pasos críticos:</p>
    <ul>
      <li><strong>Tipaje y escrutinio:</strong> Se confirma el grupo del paciente y se buscan anticuerpos "irregulares" (poco comunes) en su suero.</li>
      <li><strong>Prueba cruzada mayor:</strong> Se mezcla una pequeña cantidad de glóbulos rojos del donante con el suero del receptor. Si los glóbulos se rompen o se aglutinan, la sangre no es compatible.</li>
      <li><strong>Prueba cruzada menor:</strong> Se mezcla el suero del donante con los glóbulos del receptor (aunque hoy en día, al transfundir componentes separados, esta es menos crítica).</li>
    </ul>

    <h3>SEGURIDAD INFECCIOSA</h3>
    <p>Toda sangre donada pasa por pruebas de laboratorio extremadamente sensibles para detectar:</p>
    <ul>
      <li>VIH-1 y VIH-2.</li>
      <li>Hepatitis B y C.</li>
      <li>Sífilis.</li>
      <li>Enfermedad de Chagas (en zonas endémicas).</li>
      <li>Virus del Nilo Occidental o Zika (según la región y temporada).</li>
    </ul>

    <h3>SOBRECARGA CIRCULATORIA</h3>
    <p>La Sobrecarga Circulatoria Asociada a la Transfusión, conocida médicamente como TACO (por sus siglas en inglés: Transfusion-Associated Circulatory Overload), es una de las complicaciones más frecuentes y prevenibles en el ámbito hospitalario.</p>
    <p>Ocurre cuando el volumen de sangre o hemocomponentes administrados supera la capacidad del sistema cardiovascular para manejarlo, lo que provoca que el líquido se "acumule" en los pulmones, causando un edema agudo de pulmón.</p>

    <h4>FISIOPATOLOGÍA</h4>
    <p>En condiciones normales, el corazón bombea el líquido que recibe. Sin embargo, en el TACO, el aumento rápido de la presión dentro de los vasos sanguíneos hace que el suero se filtre fuera de los capilares y llene los alvéolos pulmonares.</p>

    <h4>FACTORES DE RIESGO</h4>
    <p>No todas las personas tienen el mismo riesgo. Los médicos vigilamos especialmente a:</p>
    <ul>
      <li><strong>Pacientes cardiópatas:</strong> Corazones con insuficiencia que no pueden manejar volúmenes extra.</li>
      <li><strong>Pacientes con insuficiencia renal:</strong> No pueden eliminar el exceso de líquido a través de la orina.</li>
      <li><strong>Extremos de la vida:</strong> Ancianos (por rigidez arterial) y niños pequeños (por volumen sanguíneo reducido).</li>
      <li><strong>Pacientes con anemia crónica:</strong> Sus cuerpos se han adaptado a un volumen plasmático alto, y añadir más sangre puede descompensarlos.</li>
    </ul>

    <h4>SIGNOS Y SINTOMAS</h4>
    <p>El TACO suele aparecer durante la transfusión o en las 6 horas siguientes. El médico o enfermero sospecha de esta condición si el paciente presenta:</p>
    <ul>
      <li><strong>Dificultad respiratoria aguda (disnea):</strong> El síntoma más claro. El paciente siente que se ahoga.</li>
      <li><strong>Taquicardia y presión arterial alta:</strong> El cuerpo intenta manejar el exceso de presión subiendo la tensión.</li>
      <li><strong>Tos con esputo rosado:</strong> Un signo de edema pulmonar avanzado.</li>
      <li><strong>Estertores:</strong> Ruidos como "burbujeo" que el médico escucha al auscultar los pulmones con el estetoscopio.</li>
      <li><strong>Distensión de las venas del cuello:</strong> (Ingurgitación yugular) debido a la alta presión venosa.</li>
    </ul>

    <h4>MANEJO</h4>
    <p>Si se sospecha sobrecarga, el equipo médico actúa bajo un protocolo de emergencia:</p>
    <ul>
      <li><strong>Detener la transfusión:</strong> Es el primer paso obligatorio.</li>
      <li><strong>Posición fowler:</strong> Sentar al paciente a 90 grados para facilitar la respiración.</li>
      <li><strong>Oxigenoterapia:</strong> Administrar oxígeno suplementario.</li>
      <li><strong>Diuréticos de asa (furosemida):</strong> Se administran por vía intravenosa para que el cuerpo elimine rápidamente el exceso de líquido por los riñones.</li>
    </ul>

    <h4>CÓMO PREVENIR EL TACO</h4>
    <p>La clave de la seguridad transfusional en pacientes de riesgo es la prevención:</p>
    <ul>
      <li><strong>Velocidad de infusión lenta:</strong> En lugar de pasar una bolsa en 1 o 2 horas, se pasa en el tiempo máximo permitido (4 horas).</li>
      <li><strong>Transfusión unitaria:</strong> No transfundir dos bolsas seguidas; se pone una, se evalúa al paciente y, si es necesario, se pone la siguiente.</li>
      <li><strong>Pre-medicación con diuréticos:</strong> En cardiópatas conocidos, solemos administrar una dosis de diurético antes de empezar la transfusión.</li>
      <li><strong>Balance hídrico estricto:</strong> Medir exactamente cuánto líquido entra y cuánto sale del paciente.</li>
    </ul>

    <h4>VENTAJAS</h4>
    <p>La principal ventaja es la supervivencia y la recuperación funcional rápida del paciente.</p>
    <ul>
      <li><strong>Restauración del transporte de oxígeno:</strong> En anemias severas, permite que órganos vitales (cerebro, corazón, riñones) dejen de sufrir por hipoxia.</li>
      <li><strong>Hemostasia inmediata:</strong> La transfusión de plaquetas o plasma detiene hemorragias que podrían ser fatales en minutos.</li>
      <li><strong>Estabilización hemodinámica:</strong> En cirugías o traumas, recupera el volumen sanguíneo para mantener la presión arterial y evitar el shock.</li>
      <li><strong>Mejoría de la calidad de vida:</strong> En pacientes con enfermedades crónicas (como cáncer o fallas renales), elimina la fatiga extrema y el síncope.</li>
    </ul>

    <h4>DESVENTAJAS Y LIMITACIONES</h4>
    <ul>
      <li><strong>Recurso limitado:</strong> Depende totalmente de la voluntad de donantes humanos; no existe la "sangre sintética" comercial.</li>
      <li><strong>Corta duración:</strong> Los glóbulos rojos transfundidos duran menos que los propios, y las plaquetas solo unos días. Es una solución temporal, no una cura definitiva.</li>
      <li><strong>Costo y logística:</strong> Requiere una cadena de frío estricta, laboratorios de alta complejidad y personal especializado 24/7.</li>
      <li><strong>Incompatibilidad logística:</strong> En casos de grupos sanguíneos raros, encontrar una unidad compatible puede tardar horas críticas.</li>
    </ul>

    <h4>RIESGOS INMEDIATOS Y TARDÍOS</h4>
    <p>Los riesgos se dividen según el tiempo de aparición:</p>

    <h4>Riesgos inmediatos (durante la transfusión)</h4>
    <ul>
      <li><strong>Reacciones febriles:</strong> Escalofríos y fiebre (la más común).</li>
      <li><strong>Reacción hemolítica aguda:</strong> Destrucción de glóbulos rojos por incompatibilidad ABO. Es una emergencia grave.</li>
      <li><strong>TRALI (daño pulmonar agudo):</strong> Reacción inmune que inflama los pulmones.</li>
      <li><strong>TACO (sobrecarga circulatoria):</strong> Exceso de líquido que el corazón no puede manejar.</li>
      <li><strong>Anafilaxia:</strong> Reacción alérgica severa a proteínas del plasma del donante.</li>
    </ul>

    <h4>Riesgos tardíos</h4>
    <ul>
      <li><strong>Transmisión de infecciones:</strong> Aunque el riesgo es mínimo gracias al cribado, existe el "periodo ventana" para VIH, Hepatitis B/C o Chagas.</li>
      <li><strong>Aloinmunización:</strong> El paciente desarrolla anticuerpos contra la sangre ajena, haciendo que futuras transfusiones sean mucho más difíciles de conseguir.</li>
      <li><strong>Sobrecarga de hierro:</strong> En pacientes que reciben muchas transfusiones (como en la talasemia), el hierro se acumula en el hígado y el corazón, dañándolos.</li>
    </ul>

    <h4>CONSECUENCIAS MÉDICAS</h4>
    <p>Más allá del riesgo inmediato, la transfusión genera cambios en el organismo:</p>
    <ul>
      <li><strong>Inmunomodulación:</strong> La sangre ajena puede "distraer" o suprimir levemente el sistema inmune del receptor. En algunos estudios, esto se ha asociado a un ligero aumento de infecciones postoperatorias.</li>
      <li><strong>Cambio en la afinidad del oxígeno:</strong> La sangre almacenada en el banco por muchos días pierde una sustancia llamada 2,3-DPG, lo que hace que la hemoglobina "suelte" el oxígeno con menos facilidad al principio.</li>
      <li><strong>Microquimerismo:</strong> Pequeñas cantidades de ADN del donante pueden circular en el receptor durante un tiempo, aunque generalmente sin consecuencias clínicas</li>
    </ul>
  `
  },

'mi-25': {
  title: 'Tromboembolismo pulmonar',
  html: `
    <p>La trombosis venosa profunda (TVP) y la tromboembolia pulmonar (TEP) son dos manifestaciones de una misma enfermedad: la enfermedad tromboembólica venosa (ETV). La TEP consiste en el enclavamiento en las arterias pulmonares de un trombo desprendido (émbolo) desde alguna parte del territorio venoso. Aunque el origen del émbolo puede ser diverso (extremidades superiores, venas prostáticas, uterinas, renales o cavidades cardíacas derechas), en el 90%-95% de los casos procede de una TVP de las extremidades inferiores.</p>

    <h2>Epidemiología</h2>
    <p>La TEP es la tercera causa de muerte cardiovascular (después del ictus y del infarto agudo de miocardio) y la causa prevenible más frecuente de muerte en pacientes hospitalizados. Los pacientes con TEP suelen ser mayores que aquellos con TVP, presentan con más frecuencia enfermedades cardiopulmonares crónicas y son con menor frecuencia portadores del factor V Leiden.</p>
    <ul>
      <li><b>Frecuencia y presentación:</b> Tres cuartas partes corresponden a un primer episodio (sin historia previa de ETV) y una cuarta parte a recurrencias (principalmente en pacientes que suspendieron la anticoagulación); el 75% se produce en la comunidad y el resto es de adquisición hospitalaria.</li>
      <li><b>Edad y sexo:</b> La incidencia se duplica con cada década de vida, alcanzando 1 por cada 1.000 personas a los 60 años. Afecta por igual a hombres y mujeres, salvo en mujeres jóvenes, donde aumenta por el uso de anticonceptivos orales.</li>
    </ul>

    <h3>Etiopatogenia y factores de riesgo</h3>
    <p>Los factores de riesgo se relacionan con uno o varios mecanismos de la tríada de Virchow (estasis, lesión endotelial e hipercoagulabilidad) y se clasifican como mayores (riesgo protrombótico alto) o menores (riesgo moderado-bajo).</p>
    <table>
      <thead>
        <tr>
          <th>Categoría</th>
          <th>Factores de riesgo y características</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Factores de riesgo mayores</b></td>
          <td>Cirugía mayor, ingreso hospitalario con inmovilización ≥ 3 días, traumatismos con fracturas, daño espinal, cáncer activo, historia de ETV previa y síndrome antifosfolipídico</td>
        </tr>
        <tr>
          <td><b>Factores de riesgo menores</b></td>
          <td>Cirugía menor, ingreso hospitalario con inmovilización &lt; 3 días, inmovilización con férula de escayola en extremidades inferiores, ictus con parálisis de extremidades inferiores, viajes prolongados &gt; 6-8 h, catéteres o dispositivos venosos centrales, antipsicóticos, fármacos o dispositivos hormonales estrogénicos, embarazo, puerperio, enfermedad inflamatoria intestinal, edad avanzada, obesidad mórbida, varices y trombofilia hereditaria</td>
        </tr>
        <tr>
          <td><b>Clasificación según desencadenante</b></td>
          <td><b>Provocada o secundaria:</b> 30% por factores transitorios (p. ej., cirugía) y 20% por cáncer.<br><b>No provocada, espontánea o idiopática:</b> 50% de los pacientes (sin factores desencadenantes)</td>
        </tr>
      </tbody>
    </table>
    <p>En cuanto a las trombofilias, las dos mutaciones hereditarias autosómicas dominantes más frecuentes son el <b>factor V Leiden</b> (que produce resistencia a la proteína C activada) y la <b>mutación del gen de la protrombina</b> (que eleva la concentración plasmática de protrombina), mientras que las deficiencias de antitrombina III, proteína C y proteína S son mucho más infrecuentes. La hiperhomocisteinemia incrementa el riesgo de ETV, pero reducir los niveles con folato, vitamina B6 o vitamina B12 no disminuye dicho riesgo. Por su parte, el síndrome antifosfolipídico es la causa más frecuente de trombofilia adquirida y aumenta el riesgo de trombosis arterial y venosa.</p>

    <h3>Fisiopatología</h3>
    <p>El riesgo embólico de la TVP aislada de las venas de la pantorrilla es bajo; sin embargo, cerca de la mitad de los pacientes con TVP proximal (vena poplítea o más proximal) o pélvica presentan TEP, generalmente asintomática. Además, un 50% de los pacientes con TEP no muestra evidencia de TVP residual concomitante porque el trombo ya ha migrado por completo al pulmón. Cuando el émbolo alcanza el lecho vascular pulmonar se producen los siguientes efectos:</p>
    <ul>
      <li>Aumento de la resistencia vascular pulmonar por obstrucción vascular y liberación de agentes neurohumorales vasoconstrictores.</li>
      <li>Alteración del intercambio gaseoso por aumento del espacio muerto alveolar, hipoxemia secundaria a trastornos ventilación-perfusión, cortocircuito derecha-izquierda y menor transferencia de monóxido de carbono por pérdida de superficie de intercambio.</li>
      <li>Hiperventilación alveolar por estimulación refleja de los receptores de irritación.</li>
      <li>Aumento de las resistencias de las vías respiratorias.</li>
      <li>Disminución de la distensibilidad pulmonar por edema pulmonar, hemorragia pulmonar o pérdida de tensioactivo.</li>
    </ul>
    <p>La <b>insuficiencia cardíaca derecha</b> es la causa más frecuente de muerte tras la TEP. El aumento de la resistencia vascular pulmonar genera dilatación y disfunción del ventrículo derecho (con liberación de péptidos natriuréticos); la mayor tensión parietal derecha comprime la arteria coronaria derecha y puede precipitar isquemia e infarto ventricular derecho (liberando troponinas cardíacas). El ventrículo derecho dilatado comprime al izquierdo, reduciendo el gasto ventricular izquierdo y la presión arterial sistémica, comprometiendo aún más la perfusión coronaria y pudiendo desembocar en colapso circulatorio y muerte.</p>

    <h3>Manifestaciones clínicas</h3>
    <p>Las manifestaciones de la TEP son inespecíficas; en la TEP aguda, la <b>disnea</b> es el síntoma más frecuente y la <b>taquipnea</b> el signo más frecuente. Tradicionalmente se describen tres síndromes clínicos (de mayor a menor gravedad) más un cuarto grupo reciente:</p>
    <ul>
      <li><b>Colapso circulatorio:</b> Se manifiesta como síncope, hipotensión o cianosis.</li>
      <li><b>Disnea aislada:</b> Dificultad respiratoria sin colapso hemodinámico ni cuadro de infarto.</li>
      <li><b>Infarto pulmonar:</b> Cursa con dolor torácico pleurítico y/o hemoptisis.</li>
      <li><b>Embolias incidentales:</b> Identificadas por el uso creciente de la TC de tórax, principalmente en pacientes con cáncer; son no sospechadas y cursan con pocos síntomas o sin ellos.</li>
    </ul>

    <h3>Exploraciones complementarias</h3>
    <ul>
      <li><b>Analítica general y biomarcadores:</b> Las pruebas de laboratorio habituales solo sirven para excluir otras enfermedades (la leucocitosis es común). El estrés miocárdico eleva los <b>péptidos natriuréticos</b>, y la isquemia o microinfarto del ventrículo derecho eleva las <b>troponinas cardíacas</b> y la proteína ligadora de ácidos grasos cardíacos; su elevación empeora el pronóstico.</li>
      <li><b>Gasometría arterial:</b> Muestra habitualmente hipoxemia con normocapnia o hipocapnia, aunque la PaO₂ puede ser normal hasta en el 30% de los casos. Una hipoxemia inexplicada sugiere el diagnóstico, sobre todo con radiografía normal o poco alterada.</li>
      <li><b>Radiografía de tórax:</b> Lo habitual es encontrar anomalías inespecíficas como elevación del diafragma, infiltrado pulmonar y derrame pleural (generalmente escaso y serohemático). Signos menos comunes son la <b>joroba de Hampton</b> (condensación parenquimatosa de base pleural), la oligohemia localizada (<b>signo de Westermark</b>) y las alteraciones laminares.</li>
      <li><b>Electrocardiograma (ECG):</b> Es poco sensible pero relativamente específico. Los signos más sugestivos son la inversión de la onda T en derivaciones precordiales derechas, hipertrofia y sobrecarga de cavidades derechas, y el clásico patrón <b>S₁Q₃T₃</b> (raro, indicativo de hipertensión pulmonar).</li>
    </ul>

    <h3>Diagnóstico</h3>
    <p>Ninguna prueba aislada tiene suficiente sensibilidad y especificidad para confirmar o descartar la TEP aguda sintomática, por lo que debe combinarse la sospecha clínica, el dímero D y las pruebas de imagen. El proceso diagnóstico <b>no debe retrasar</b> el inicio de la anticoagulación precoz en pacientes con sospecha clínica intermedia o alta. Debe sospecharse TEP ante disnea de nueva aparición o empeoramiento de la habitual, dolor torácico, síncope o hipotensión sin explicación alternativa tras pruebas básicas. La probabilidad clínica se clasifica (baja ~10%, intermedia ~25%, alta &gt;60%) mediante reglas como la escala de Wells.</p>
    <table>
      <thead>
        <tr>
          <th>Criterio de la escala de Wells</th>
          <th>Puntuación</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Diagnóstico alternativo menos probable que la TEP</td>
          <td>3,0</td>
        </tr>
        <tr>
          <td>Síntomas o signos de TVP</td>
          <td>3,0</td>
        </tr>
        <tr>
          <td>Antecedentes de TEP o TVP</td>
          <td>1,5</td>
        </tr>
        <tr>
          <td>Inmovilización ≥ 3 días o cirugía en el último mes</td>
          <td>1,5</td>
        </tr>
        <tr>
          <td>Frecuencia cardíaca &gt; 100/min</td>
          <td>1,5</td>
        </tr>
        <tr>
          <td>Hemoptisis</td>
          <td>1,0</td>
        </tr>
        <tr>
          <td>Cáncer en tratamiento activo o paliativo en los últimos 6 meses</td>
          <td>1,0</td>
        </tr>
      </tbody>
    </table>
    <p><b>Interpretación:</b></p>
    <ul>
      <li>Probabilidad baja: &lt; 2 puntos</li>
      <li>Intermedia: 2-6 puntos</li>
      <li>Alta: ≥ 6 puntos</li>
    </ul>
    <p><b>Dímero D:</b> Producto de degradación de la fibrina con alta sensibilidad y baja especificidad (se eleva también en edad avanzada, infección, IAM, cáncer, embarazo, ingreso hospitalario o poscirugía). En pacientes con probabilidad baja o intermedia, un resultado negativo (&lt; 500 ng/mL) excluye la TEP; en mayores de 50 años se utiliza de forma segura el punto de corte ajustado a la edad (<b>edad × 10</b>), reduciendo la necesidad de pruebas de imagen.</p>
    <p><b>Angio-TC de tórax multidetector:</b> Es la prueba de imagen de elección. Se indica con probabilidad clínica alta, o no alta con dímero D positivo. Confirma el diagnóstico al visualizar un defecto de llenado intraluminal en más de un corte, permite evaluar el tamaño del ventrículo derecho (valor pronóstico) e identifica diagnósticos alternativos (neumonía, enfisema, fibrosis, masas o patología aórtica).</p>
    <p><b>Gammagrafía de ventilación/perfusión (V/Q):</b> Se reserva para alergia a contrastes yodados o insuficiencia renal grave. Una gammagrafía de probabilidad alta (≥ 2 defectos segmentarios de perfusión con ventilación normal) confirma el diagnóstico; una normal descarta TEP clínicamente significativa; baja o intermedia son no diagnósticas y obligan a estudios adicionales.</p>
    <p><b>Ecografía de extremidades inferiores:</b> De elección para detectar TVP concomitante (criterio principal: falta de compresibilidad venosa). Se reserva para discordancia entre clínica e imagen torácica, gammagrafía V/Q no diagnóstica y <b>embarazadas</b> como primera prueba (si es positiva confirma ETV; si es negativa obliga a angio-TC o gammagrafía V/Q).</p>
    <p><b>Ecocardiografía transtorácica:</b> No es útil de forma general para diagnosticar TEP, pero a pie de cama en pacientes hemodinámicamente inestables sin acceso inmediato a angio-TC resulta valiosa: la ausencia de disfunción o sobrecarga de cavidades derechas descarta la TEP como causa del compromiso hemodinámico.</p>

    <h3>Pronóstico y tratamiento</h3>
    <p>La estratificación pronóstica define la conducta terapéutica: la inestabilidad hemodinámica (shock cardiogénico o PAS &lt; 90 mm Hg) define la TEP de <b>riesgo alto (masiva)</b> que exige recanalización urgente; entre los estables, la dilatación/disfunción del ventrículo derecho con biomarcadores elevados define el <b>riesgo intermedio (submasiva)</b> que requiere anticoagulación y monitorización hospitalaria estrecha; y los casos sin estos datos constituyen el <b>riesgo bajo (no masiva)</b>, que evolucionan bien con anticoagulación convencional y permiten alta precoz (p. ej., primeros 5 días).</p>
    <p><b>Medidas generales</b></p>
    <ul>
      <li><b>Movilización:</b> La mayoría puede movilizarse desde el diagnóstico; solo guardan reposo inicial (48-72 h) los pacientes de riesgo alto y los de riesgo intermedio con TVP concomitante.</li>
      <li><b>Oxigenoterapia:</b> Indicada si la saturación de oxígeno es &lt; 90%. Si la insuficiencia respiratoria no se corrige con oxígeno, debe sospecharse un foramen oval permeable.</li>
      <li><b>Soporte hemodinámico:</b> En pacientes inestables se administran cantidades modestas de volumen (≤ 500 mL de suero salino) para no precipitar el fallo del ventrículo derecho por exceso de precarga. La <b>noradrenalina</b> es el inotrópico de elección en shock cardiogénico.</li>
    </ul>
    <table>
      <thead>
        <tr>
          <th>Gravedad</th>
          <th>Identificación</th>
          <th>Tratamiento y ubicación</th>
          <th>Si hay contraindicación</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>TEP de riesgo alto (masiva)</b></td>
          <td>Shock cardiogénico o hipotensión arterial (PAS &lt; 90 mm Hg)</td>
          <td>Fibrinólisis sistémica en dosis completas; ingreso en UCI</td>
          <td><b>Absoluta:</b> embolectomía quirúrgica o percutánea.<br><b>Relativa:</b> fibrinólisis sistémica en dosis reducidas o embolectomía percutánea + fibrinólisis local</td>
        </tr>
        <tr>
          <td><b>TEP de riesgo intermedio (submasiva)</b></td>
          <td>PAS ≥ 90 mm Hg y disfunción/dilatación del VD y daño miocárdico</td>
          <td>Anticoagulación convencional; vigilancia hospitalaria con monitorización (fibrinólisis si hay deterioro hemodinámico posterior)</td>
          <td>Filtro de la vena cava inferior</td>
        </tr>
        <tr>
          <td><b>TEP de riesgo bajo (no masiva)</b></td>
          <td>PAS ≥ 90 mm Hg y escalas pronósticas* negativas (sin disfunción del VD ni daño miocárdico si hay pruebas)</td>
          <td>Anticoagulación convencional; ingreso hospitalario y alta precoz (p. ej., primeros 5 días)</td>
          <td>Filtro de la vena cava inferior</td>
        </tr>
      </tbody>
    </table>
    <p>*Escalas Pulmonary Embolism Severity Index (PESI), PESI simplificada o criterios de Hestia.</p>
    <p><b>Tratamiento anticoagulante</b></p>
    <p>Existen cuatro estrategias principales para la anticoagulación de la TEP:</p>
    <p><b>Anticoagulación parenteral solapada con antagonistas de la vitamina K</b> (p. ej., acenocumarol): la parenteral (HBPM, fondaparinux o HNF) solo se suspende a partir del 5.º día si el INR es &gt; 2,0.</p>
    <p><b>Anticoagulación parenteral (5-10 primeros días)</b> seguida de anticoagulantes orales de acción directa (ACOD): dabigatrán (inhibidor directo de la trombina) o edoxabán (inhibidor directo del factor Xa).</p>
    <p><b>Monoterapia con inhibidores directos del factor Xa:</b> apixabán o rivaroxabán (requieren dosis iniciales mayores durante la primera semana para apixabán y las primeras 3 semanas para rivaroxabán).</p>
    <p><b>Monoterapia con HBPM</b>.</p>
    <p>Los ACOD son tan eficaces como los antagonistas de la vitamina K, no precisan controles de laboratorio y causan menos sangrados mayores, siendo de elección en la mayoría de los pacientes; sin embargo, están contraindicados en la insuficiencia renal grave (aclaramiento de creatinina &lt; 30 mL/min), el síndrome antifosfolipídico y el embarazo o lactancia.</p>
    <p><b>Poblaciones especiales:</b> En TEP asociada al cáncer son de elección apixabán, edoxabán o rivaroxabán (prefiriéndose HBPM o apixabán en tumores gastrointestinales). En insuficiencia renal grave o síndrome antifosfolipídico se usan antagonistas de la vitamina K. En embarazo y lactancia se indica <b>monoterapia con HBPM</b> (los antivitamina K son teratógenos y se desconoce la seguridad de los ACOD).</p>
    <p><b>Duración:</b> Todo paciente sin contraindicación debe recibir un mínimo de <b>3 meses</b> de anticoagulación. La terapia extendida (sin fecha de suspensión) reduce un 90% el riesgo de recurrencia, pero multiplica por 3 el riesgo de hemorragia. Se recomienda suspender a los 3 meses si hubo factor de riesgo mayor transitorio resuelto (y se sugiere igual ante factor menor transitorio resuelto); se recomienda tratamiento extendido ante factor de riesgo mayor permanente (segundo episodio de ETV, síndrome antifosfolipídico o cáncer activo); y en TEP no provocada (idiopática) se sugiere tratamiento extendido con revaluaciones anuales (el riesgo de recurrencia tras suspender es menor en mujeres y con dímero D negativo).</p>
    <p><b>Recanalización y filtros de vena cava</b></p>
    <p><b>Fibrinólisis sistémica:</b> De elección en dosis completas en TEP con inestabilidad hemodinámica (PAS &lt; 90 mm Hg mantenida o shock cardiogénico no debidos a hipovolemia, sepsis ni arritmias). Se usa <b>t-PA (de elección)</b>, urocinasa o estreptocinasa; acelera la lisis del coágulo y la mejoría hemodinámica frente a heparina (sin diferencias en trombosis residual a los 5-7 días), con un riesgo de hemorragia intracraneal del 1%-3%. Sus contraindicaciones incluyen enfermedades intracraneales, cirugía reciente y trauma reciente.</p>
    <p><b>Embolectomía pulmonar:</b> Quirúrgica o percutánea por catéter, indicada en TEP de riesgo alto con contraindicación absoluta para fibrinólisis sistémica (ante contraindicación relativa puede emplearse fibrinólisis en dosis reducidas o técnica percutánea con fibrinólisis local).</p>
    <p><b>Filtros de la vena cava:</b> Indicados en TEP con contraindicación para anticoagulación o recurrencia tromboembólica a pesar de anticoagulación adecuada. Siempre que sea posible debe ser recuperable y retirarse en cuanto pueda iniciarse la anticoagulación.</p>

    <h2>HIPERTENSIÓN PULMONAR POR TROMBOEMBOLIA CRÓNICA</h2>
    <p>Aproximadamente el <b>4%</b> de los supervivientes de un episodio de TEP desarrollan hipertensión pulmonar en los años posteriores, con síntomas tardíos (disnea, hemoptisis o insuficiencia cardíaca derecha) que dificultan el diagnóstico precoz. Este requiere demostrar hipertensión pulmonar mediante cateterismo cardíaco derecho y trombosis residual en arterias pulmonares en la gammagrafía V/Q tras al menos 3 meses de anticoagulación correcta.</p>
    <p>El tratamiento de elección es la <b>endarterectomía pulmonar</b> (aunque el 10%-50% son rechazados y conlleva alto riesgo perioperatorio); para pacientes inoperables o con hipertensión residual posquirúrgica se considera tratamiento vasodilatador (p. ej., <b>riociguat</b> o <b>macitentán</b>) y/o angioplastia pulmonar con balón. Todos estos pacientes requieren anticoagulación de por vida.</p>
  `
},

'mi-26': {
  title: 'Convulsiones, Epilepsia y Estatus Epiléptico',
  html: `
    <h2>Convulsión</h2>
    <p>Una convulsión es una alteración eléctrica súbita, repentina y no controlada en el cerebro que provoca cambios en el comportamiento, movimientos involuntarios (temblores o espasmos), alteraciones sensoriales, pérdida de conocimiento, rigidez muscular, desorientación o cambios de humor. Suelen durar desde unos segundos hasta 2 minutos, y pueden deberse a epilepsia, traumatismos craneales, infecciones del sistema nervioso (como meningitis), eventos cerebrovasculares, tumores, fiebre elevada (especialmente en niños) o desequilibrios metabólicos (como hiponatremia o hipoglucemia).</p>

    <h3>Tipos de convulsiones según su origen</h3>
    <p>Las convulsiones generalizadas (inicio generalizado) comienzan en ambos hemisferios cerebrales de forma simultánea y suelen cursar con alteración de la conciencia y manifestaciones motoras o no motoras bilaterales:</p>
    <p><b>Clónicas:</b> Movimientos musculares rítmicos repetidos.</p>
    <p><b>Tónicas:</b> Rigidez muscular sostenida sin sacudidas.</p>
    <p><b>Mioclónicas:</b> Sacudidas breves y repentinas, similares a descargas eléctricas.</p>
    <p><b>Atónicas:</b> Pérdida brusca del tono o fuerza muscular, con caídas repentinas.</p>
    <p><b>Ausencias:</b> Desconexión breve, mirada fija o perdida y detención momentánea de la actividad.</p>
    <p><b>Tónico-clónicas:</b> Pérdida de conciencia con fase tónica (rigidez) seguida de fase clónica (sacudidas rítmicas)</p>
    <p>Las convulsiones focales (inicio focal) comienzan en redes neuronales limitadas a un hemisferio cerebral y pueden alterar la conciencia, el comportamiento, la sensibilidad o producir actividad motora, habitualmente unilateral:</p>
    <p><b>Focales sin alteración de la conciencia:</b> La persona conserva la conciencia y puede presentar síntomas sensitivos, emocionales, psíquicos o motores focales.</p>
    <p><b>Focales con alteración de la conciencia:</b> La persona presenta alteración de la conciencia o respuesta (confusión, desconexión, no respuesta) y puede asociar automatismos.</p>
    <p>Las convulsiones de inicio desconocido ocurren cuando no se puede determinar el sitio de inicio de la crisis, por ejemplo cuando suceden sin testigos.</p>

    <h2>Fisiopatología de las convulsiones</h2>
    <p>En condiciones fisiológicas, la actividad eléctrica del cerebro depende de un equilibrio dinámico y estrecho entre las señales excitadoras que activan a las neuronas y las señales inhibidoras que moderan o frenan esa activación. Una convulsión ocurre cuando este balance se rompe y un grupo de neuronas adquiere hiperexcitabilidad, generando descargas eléctricas súbitas, excesivas, anormales y sincronizadas que superan los mecanismos de control neuronal.</p>
    <p>A nivel iónico y de membrana, la excitabilidad neuronal está regulada por el flujo de iones a través de canales dependientes de voltaje o ligando y por mecanismos de transporte activo. La entrada excesiva de iones sodio () y calcio () favorece la despolarización de la membrana y sostiene estados de excitación persistente; además, el incremento intracelular de activa vías de señalización que amplifican la respuesta neuronal y, cuando la actividad se prolonga, contribuyen al sufrimiento o daño celular. En paralelo, la salida de potasio () a través de sus canales es esencial para la repolarización y el retorno al potencial de reposo; si la función de los canales de se altera, la neurona tarda más en estabilizarse y queda predispuesta a disparar nuevamente. A ello se suma la función de la bomba -ATPasa, responsable de mantener los gradientes iónicos mediante gasto energético. Cuando esta bomba falla o se ve superada por hipoxia, hipoglucemia o alta demanda metabólica, se altera el equilibrio iónico y disminuye el umbral de disparo, de modo que estímulos de menor intensidad pueden desencadenar descargas anormales.</p>
    <p>En la transmisión sináptica, el desequilibrio se expresa como un predominio de la excitación sobre la inhibición. El glutamato es el principal neurotransmisor excitador del sistema nervioso central y actúa sobre receptores como AMPA y NMDA, favoreciendo el influjo catiónico y la propagación de la señal excitadora; un exceso de glutamato o una mayor actividad de sus receptores incrementa el riesgo de descargas descontroladas. Por su parte, el ácido gamma-aminobutírico (GABA) es el principal neurotransmisor inhibidor y, al actuar sobre receptores , suele facilitar la entrada de cloro () para hiperpolarizar la neurona y limitar su disparo. Cuando existe déficit de GABA, alteración en su liberación o en sus receptores, o cambios en el gradiente de cloro, el freno inhibitorio se debilita y la actividad excitadora avanza sin suficiente contención.</p>
    <p>Para que una alteración celular se traduzca en una crisis clínica, las neuronas hiperexcitables deben sincronizarse y reclutar redes neuronales. La formación de un foco epiléptico o red hiperexcitable implica descargas repetitivas y sincrónicas en un grupo neuronal delimitado; si la descarga permanece restringida a esa red o hemisferio, se manifiesta como una crisis focal. Cuando la actividad supera las barreras inhibitorias locales y se propaga por vías corticales y subcorticales hacia otras regiones o hacia ambos hemisferios, puede producirse una evolución bilateral o una crisis tónico-clónica, en la que la fase tónica refleja una contracción muscular sostenida y la fase clónica expresa una alternancia rítmica de activación e inhibición de las descargas.</p>
    <p>En personas con predisposición o umbral convulsivo disminuido, diversos factores desencadenantes pueden precipitar una crisis al alterar transitoriamente la excitabilidad neuronal o el entorno metabólico. Entre estos factores se encuentran la privación del sueño, el estrés, los estímulos visuales como luces intermitentes, el consumo o la abstinencia de alcohol, la fiebre, las alteraciones metabólicas o electrolíticas y los cambios hormonales.</p>

    <h2>Epilepsia</h2>
    <p>La epilepsia es una enfermedad cerebral crónica caracterizada por una predisposición duradera a presentar crisis epilépticas recurrentes, acompañadas de sus consecuencias neurobiológicas, cognitivas, psicológicas y sociales. Clínicamente es muy variable, con o sin pérdida de conciencia y con síntomas motores, sensitivos, visuales o psíquicos, y las crisis aisladas suelen durar entre 1 y 5 minutos.</p>

    <h3>Clasificación etiológica y por edad</h3>
    <p>La causa genética se asocia a alteraciones genéticas conocidas o presumidas (históricamente llamada «idiopática»), suele presentarse en las primeras etapas de la vida y con frecuencia hay antecedentes familiares.</p>
    <p>La causa estructural es secundaria a una lesión cerebral identificable, como traumatismos, ictus u otras lesiones vasculares, tumores, infecciones, inflamación, malformaciones del desarrollo cortical o enfermedades neurodegenerativas.</p>
    <p>La causa desconocida aplica cuando no se identifica la causa subyacente tras la evaluación correspondiente.</p>
    <p>En cuanto al predominio etario de las causas, las genéticas suelen iniciar en etapas tempranas de la vida; los traumatismos destacan en adultos jóvenes; los tumores pueden verse a cualquier edad, con frecuencia en adultos de 40–50 años; y la enfermedad vascular cerebral y las neurodegenerativas predominan en adultos mayores (&gt;60 años).</p>

    <h2>Estatus epiléptico (EE)</h2>
    <p>El estatus epiléptico es una emergencia neurológica definida como una crisis que supera los tiempos en los que habitualmente cede por sí sola () o cuando ocurren crisis repetidas sin recuperación completa de la conciencia entre ellas, con riesgo de daño neuronal o secuelas si dura más allá de . Puede presentarse en pacientes con o sin epilepsia previa, por abandono o niveles bajos de antiepilépticos, lesiones estructurales, infecciones del SNC, trastornos metabólicos o tóxicos, fiebre o causas idiopáticas o desconocidas.</p>

    <h3>Tiempos operacionales (t1 y t2)</h3>
    <table>
      <thead>
        <tr>
          <th>Tipo de estatus epiléptico</th>
          <th>t1 (Inicio de tratamiento)</th>
          <th>t2 (Riesgo de daño neuronal)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Tónico-clónico generalizado</td>
          <td>5 minutos</td>
          <td>30 minutos</td>
        </tr>
        <tr>
          <td>Focal con alteración de conciencia</td>
          <td>10 minutos</td>
          <td>&gt; 60 minutos</td>
        </tr>
        <tr>
          <td>Ausencia</td>
          <td>10 a 15 minutos</td>
          <td>Desconocido</td>
        </tr>
      </tbody>
    </table>

    <h3>Estatus convulsivo (EEC) vs. No convulsivo (EENC)</h3>
    <p>El estatus epiléptico convulsivo (EEC) corresponde a la presencia de actividad motora sostenida o repetitiva evidente (tónica, clónica o tónico-clónica), habitualmente con alteración de la conciencia, con a los 5 minutos y mayor riesgo de lesión neurológica a partir de los 30 minutos.</p>
    <p>El estatus epiléptico no convulsivo (EENC) corresponde a la actividad eléctrica epiléptica continua o subintrante confirmada por EEG sin convulsiones motoras francas; se manifiesta como confusión prolongada, alteración del estado mental, cambios conductuales, afasia epiléptica, mirada fija, automatismos sutiles o coma, siendo frecuente en pacientes críticos o adultos mayores y requiriendo EEG para confirmarse.</p>

    <h3>Marco diagnóstico de cuatro ejes (ILAE)</h3>
    <p>El Eje 1 (Semiología) divide el estatus según síntomas motores prominentes (convulsivo, mioclónico, focal motor, tónico, cinético) o sin síntomas motores prominentes / EENC (con coma o sin coma).</p>
    <p>El Eje 2 (Etiología) clasifica la causa en sintomático agudo, sintomático remoto, sintomático progresivo, en síndromes electroclínicos definidos o criptogénico (desconocido).</p>
    <p>El Eje 3 (Correlatos en EEG) evalúa localización (generalizado, lateralizado, bilateral independiente, multifocal), nombre del patrón (descargas periódicas, actividad rítmica delta, puntas-onda), morfología y dinámica (persistente, fluctuante o evolutivo).</p>
    <p>El Eje 4 (Edad) distingue etapa neonatal (0–30 días), lactancia (1 mes–2 años), infancia (2–12 años), adolescencia y adultez (12–59 años) y edad avanzada (&gt;60 años).</p>

    <h3>Clasificación de crisis epilépticas (ILAE 2025 )</h3>
    <table>
      <thead>
        <tr>
          <th>Categoría / Aspecto</th>
          <th>Detalle</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Focal</td>
          <td>Conciencia¹: Preservada o alterada (en el texto original: «Modificado»); evolución a crisis focal tónico-clónica bilateral</td>
        </tr>
        <tr>
          <td>Descriptores expandidos</td>
          <td>Secuencia cronológica de semiología, incluyendo espasmos epilépticos focales, mioclonías y tónicas, usando términos del glosario de semiología de la ILAE</td>
        </tr>
      </tbody>
    </table>

    <p>Definido operacionalmente por conciencia y respuesta</p>
    <p>Si el estado de conciencia es desconocido, clasificar como focal sin especificar subclasificación</p>
    <p>Si el estado de conciencia es desconocido respecto a si es focal o generalizada, clasificar como desconocido sin especificar subclasificación</p>
    <p>Usar términos del glosario de semiología de la ILAE.</p>

    <h2>Diagnóstico</h2>
    <p>Para la evaluación de epilepsia se emplean la historia clínica detallada (antecedentes personales, familiares, semiología), el EEG y el Video-EEG, estudios de neuroimagen (RM para mayor sensibilidad estructural y TAC en urgencias para descartar sangrado o lesiones agudas) y análisis de laboratorio básicos.</p>
    <p>Para la evaluación de estatus epiléptico y causas tratables se realizan medición urgente de glucemia, electrolitos (sodio, calcio, magnesio), función renal y hepática, gases en sangre, hemograma, niveles de fármacos antiepilépticos (si aplica) y EEG continuo en sospecha de EENC o pacientes sedados.</p>
    <p>En cuanto a la utilidad de laboratorios y marcadores, estos ayudan a descartar crisis provocadas (como uremia por insuficiencia renal o alteraciones metabólicas), ajustar fármacos de eliminación renal (como levetiracetam, gabapentina, pregabalina o topiramato) y vigilar complicaciones como rabdomiólisis; la prolactina (elevación transitoria post-crisis en 10–20 min) y la CK pueden orientar, pero no sustituyen el juicio clínico ni el EEG.</p>

    <h2>Tratamiento y protocolo del estatus epiléptico</h2>
    <p>El inicio oportuno y con dosis adecuadas es clave para frenar las crisis y reducir la resistencia farmacológica. Los tiempos entre fases varían según el protocolo clínico de referencia (por ejemplo, esquemas escalonados de 0–30 min, 30–120 min y &gt;120 min, o transición a manejo refractario si persiste tras primera y segunda línea).</p>

    <h3>Estadios y fármacos del estatus epiléptico</h3>
    <table>
      <thead>
        <tr>
          <th>Etapa / Estadío</th>
          <th>Manejo principal</th>
          <th>Fármacos y consideraciones</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Estabilización inicial (0–10 min)</td>
          <td>Soporte vital (ABC), oxigenación y accesos venosos</td>
          <td>Glucemia capilar (si hay hipoglucemia, administrar 100 mg de tiamina previa a 50 mL de glucosa al 50% para prevenir encefalopatía de Wernicke), laboratorios y monitoreo continuo</td>
        </tr>
        <tr>
          <td>Primera línea / Estadío temprano</td>
          <td>Benzodiacepinas (BZD)</td>
          <td>Lorazepam IV (0,1 mg/kg, máx. 4 mg/dosis; repetir en 5–10 min), Diazepam IV (0,15–0,25 mg/kg a ≤5 mg/min) o rectal, o Midazolam IM (10 mg) / bucal/intranasal/oral según disponibilidad</td>
        </tr>
        <tr>
          <td>Segunda línea / Estadío establecido</td>
          <td>Fármacos anticrisis / antiepilépticos (FAE/DAES) IV</td>
          <td>Fenitoína (DFH): 15–20 mg/kg IV diluida en solución fisiológica (nunca en dextrosa por precipitación) a ≤50 mg/min, con control de PA y ECG; Ácido valproico: 20–40 mg/kg IV; Levetiracetam: 1.000–3.000 mg IV (aprox. 30–60 mg/kg); Fenobarbital (FB) según protocolo</td>
        </tr>
        <tr>
          <td>Tercera línea / SE refractario</td>
          <td>Anestesia general en UTI con vía aérea asegurada y EEG continuo</td>
          <td>Midazolam en infusión continua (carga 0,2 mg/kg, infusión 0,05–2,0 mg/kg/h), Propofol (carga 1–2 mg/kg + infusión; vigilar síndrome de infusión de propofol en dosis altas o &gt;48 h) o Tiopental/pentobarbital (riesgo de hipotensión marcada y sedación prolongada)</td>
        </tr>
        <tr>
          <td>SE superrefractario (≥24 h)</td>
          <td>Persistencia o recurrencia tras 24 horas de anestesia general</td>
          <td>Manejo intensivo especializado con monitoreo continuo de EEG, hemodinamia, ventilación y reevaluación etiológica</td>
        </tr>
      </tbody>
    </table>

    <h3>Consideraciones en poblaciones especiales y controles críticos</h3>
    <p>En el adulto mayor existe mayor susceptibilidad a efectos cardiovasculares con fenitoína, por lo que suelen preferirse opciones con mejor perfil como levetiracetam o valproato según el contexto.</p>
    <p>En insuficiencia renal o hepática se deben ajustar los fármacos de eliminación renal (como levetiracetam) y evitar o extremar precauciones con valproato en disfunción hepática.</p>
    <p>Los controles críticos exigen vigilancia estrecha de glucemia, presión arterial (especialmente con propofol o barbitúricos) y EEG (para detectar crisis no convulsivas bajo sedación)</p>

    <h2>Cálculo de fenitoína (Epamin)</h2>
    <p>La dosis de carga (urgencia o estatus) se calcula como IV (por ejemplo, aproximados), infundiendo a una velocidad máxima de 50 mg/min.</p>
    <p>La dosis de mantenimiento es habitualmente de 4–8 mg/kg/día dividida en 2–3 tomas (esquema oral inicial frecuente de 100 mg cada 8 horas = 300 mg/día), ajustada según respuesta clínica, función hepática y niveles séricos.</p>
    <p>En presentaciones y monitorización, se dispone de ampollas de 250 mg/5 mL o 100 mg/2 mL y cápsulas de 100 mg, con un rango sérico terapéutico habitual de 10–20 µg/mL.</p>

    <h2>Estilo de vida</h2>
    <p>La adherencia terapéutica exige cumplir estrictamente con dosis y horarios de los medicamentos prescritos para mantener el control de las crisis.</p>
    <p>La higiene del sueño consiste en dormir de forma regular (generalmente 7–9 horas diarias) para ayudar a prevenir crisis desencadenadas por privación de sueño.</p>
    <p>El manejo del estrés implica incorporar técnicas de relajación como respiración profunda, meditación o yoga para reducir su impacto.</p>
    <p>En nutrición y ejercicio, se recomienda mantener una alimentación equilibrada (valorando dieta cetogénica solo bajo supervisión médica estricta cuando esté indicada) y realizar actividad física regular adaptada a cada persona</p>
  `
},
  'dlc-bomba-continua-insulina': {
    title: 'Cálculo de bomba continua de insulina',
    html: `
      <h3>CÁLCULO DE BOMBA CONTINUA DE INSULINA</h3>

      <h4>Hidratación inicial</h4>
      <ul>
        <li><b>Solución salina (0,9%):</b> Administrar de 15 a 20 ml/kg durante la primera hora.</li>
      </ul>

      <h4>Dosis de insulina (cristalina)</h4>
      <ul>
        <li><b>Bolo inicial:</b> 0,1 UI/kg.</li>
        <li>
          <b>Infusión continua:</b>
          <ul>
            <li><b>CAD (Cetoacidosis Diabética):</b> 0,1 UI/kg/hora.</li>
            <li><b>EHH (Estado Hiperglucémico Hiperosmolar):</b> 0,05 UI/kg/hora.</li>
          </ul>
        </li>
      </ul>

      <h4>Dilución y ajuste</h4>
      <p>Diluir la concentración basada en el peso del paciente en 100ml de Solución salina fisiológica 0.9%</p>
      <p><b>Ejemplo:</b> Paciente pesa 70kg (70kg x 0.1UI/ h= 7UI/hora) en 100ml</p>
      <p>por cada 1ml se pasan 0.07UI, por cada 10ml se pasan 0.7UI</p>

      <h4>Precauciones</h4>
      <ul>
        <li>Monitorear de cerca los electrolitos (especialmente potasio).</li>
        <li>Evitar descensos demasiado rápidos de la glucemia para prevenir edema cerebral.</li>
      </ul>
    `
  },
});
