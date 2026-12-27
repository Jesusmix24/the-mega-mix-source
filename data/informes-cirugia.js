/* ===== INFORMES DE CIRUGÍA =====
   Cada informe: 'clave': { title: '...', html: `...` }
   Este archivo se suma al objeto global "informes" (ver index.html). */
window.informes = window.informes || {};
Object.assign(window.informes, {

  'cirugia-1': {
    title: 'Asepsia, Antisepsia, Quirófano e Instrumental Quirúrgico',
    html: `
        <h3>TERMINOLOGÍA QUIRÚRGICA BÁSICA</h3>
        <h4>Acciones Quirúrgicas (Sufijos)</h4>
        <p>Estos indican exactamente qué hizo el cirujano durante la operación:</p>
        <h4>1. -ectomía (Extirpación completa o parcial)</h4>
        <ul>
          <li><b>Colecistectomía:</b> Extirpación de la vesícula biliar (muy común por piedras o "litos").</li>
          <li><b>Tiroidectomía:</b> Extirpación de la glándula tiroides.</li>
          <li><b>Mastectomía:</b> Extirpación de la glándula mamaria.</li>
          <li><b>Gastrectomía:</b> Extirpación total o parcial del estómago.</li>
          <li><b>Lobectomía:</b> Extirpación de un lóbulo (puede ser del pulmón, hígado o cerebro).</li>
        </ul>
        <h4>2. -otomía (Hacer un corte o abrir)</h4>
        <ul>
          <li><b>Flebotomía:</b> Incisión en una vena (a veces se usa para extraer sangre).</li>
          <li><b>Episiotomía:</b> Corte en el perineo durante el parto para facilitar la salida del bebé.</li>
          <li><b>Gastrotomía:</b> Apertura de las paredes del estómago.</li>
          <li><b>Toracotomía:</b> Apertura de la cavidad torácica para acceder al corazón o pulmones.</li>
        </ul>
        <h4>3. -ostomía (Crear una comunicación con el exterior o entre órganos)</h4>
        <ul>
          <li><b>Traqueostomía:</b> Apertura en la tráquea para permitir el paso del aire.</li>
          <li><b>Ileostomía:</b> Conexión del íleon (parte del intestino delgado) a la pared abdominal.</li>
          <li><b>Gastrostomía:</b> Apertura en el estómago para introducir una sonda de alimentación.</li>
          <li><b>Yeyunostomía:</b> Apertura en el yeyuno (intestino delgado) para alimentación o drenaje.</li>
        </ul>
        <h4>4. -plastia (Reparar o reconstruir)</h4>
        <ul>
          <li><b>Angioplastia:</b> Reconstrucción o apertura de un vaso sanguíneo bloqueado (generalmente con un balón).</li>
          <li><b>Artroplastia:</b> Reemplazo o reparación de una articulación (ej. prótesis de cadera).</li>
          <li><b>Mamoplastia:</b> Cirugía para modificar el tamaño o forma de las mamas (aumento o reducción).</li>
          <li><b>Septoplastia:</b> Reparación del tabique nasal para mejorar la respiración.</li>
        </ul>
        <h4>5. -rrafia (Sutura o cierre)</h4>
        <ul>
          <li><b>Perineorrafia:</b> Sutura de los tejidos del perineo.</li>
          <li><b>Tenorrafia:</b> Sutura de un tendón desgarrado.</li>
          <li><b>Gastrorrafia:</b> Sutura de una herida o perforación en el estómago.</li>
          <li><b>Miorrafia:</b> Sutura de un músculo.</li>
        </ul>
        <h4>6. -pexia (Fijar o "colgar" en su sitio)</h4>
        <ul>
          <li><b>Nefropexia:</b> Fijación de un riñón que se ha desplazado hacia abajo (ptosis renal).</li>
          <li><b>Mastopexia:</b> Cirugía para elevar las mamas caídas ("levantamiento").</li>
          <li><b>Histeropexia:</b> Fijación del útero en su posición normal.</li>
          <li><b>Colpopexia:</b> Fijación de la vagina (normalmente tras un prolapso).</li>
        </ul>
        <h4>7. -scopia (Observar con cámara)</h4>
        <ul>
          <li><b>Artroscopia:</b> Visualización interna de una articulación (como la rodilla).</li>
          <li><b>Broncoscopia:</b> Examen de las vías aéreas (bronquios).</li>
          <li><b>Colonoscopia:</b> Examen visual del colon o intestino grueso.</li>
          <li><b>Cistoscopia:</b> Visualización del interior de la vejiga urinaria.</li>
        </ul>
        <h4>8. -centesis (Punción para sacar líquido)</h4>
        <ul>
          <li><b>Amniocentesis:</b> Punción del saco amniótico para obtener líquido durante el embarazo.</li>
          <li><b>Paracentesis:</b> Punción del abdomen para evacuar líquido acumulado (ascitis).</li>
          <li><b>Artrocentesis:</b> Punción de una articulación para extraer líquido sinovial.</li>
          <li><b>Pericardiocentesis:</b> Punción del saco que rodea al corazón para extraer exceso de líquido.</li>
        </ul>
        <h4>Posiciones Anatómicas Básicas</h4>
        <ul>
          <li><b>Supino (o Decúbito Dorsal):</b> Acostado boca arriba.</li>
          <li><b>Prono (o Decúbito Ventral):</b> Acostado boca abajo.</li>
          <li><b>Lateral:</b> De costado.</li>
        </ul>

        <h3>ASEPSIA Y ANTISEPSIA</h3>
        <h4>¿Qué es la asepsia?</h4>
        <p>La asepsia es el conjunto de procedimientos que tienen como objetivo prevenir la entrada de microorganismos patógenos en un entorno determinado, especialmente en el ámbito médico y quirúrgico. Esta práctica se basa en técnicas y normas diseñadas para mantener zonas, instrumentos, superficies y tejidos libres de gérmenes, evitando así la aparición de infecciones.</p>
        <p>El concepto de asepsia es fundamental en medicina y cirugía, ya que permite reducir de forma significativa la tasa de infecciones hospitalarias, también conocidas como infecciones nosocomiales. La aplicación rigurosa de técnicas asépticas protege tanto al paciente como al personal sanitario frente a posibles contaminaciones bacterianas, virales u hongos.</p>
        <h4>Métodos y técnicas de asepsia</h4>
        <p>Para lograr un entorno aséptico, se combinan diferentes métodos. Algunos son físicos y otros químicos:</p>
        <p><b>Métodos físicos</b></p>
        <ul>
          <li><b>Esterilización por calor seco:</b> emplea hornos de aire caliente para esterilizar materiales que no se alteran a altas temperaturas.</li>
          <li><b>Esterilización por calor húmedo (autoclave):</b> utiliza vapor de agua a alta presión. Es el método más usado para instrumental quirúrgico.</li>
          <li><b>Filtración:</b> se emplea en líquidos termosensibles como soluciones intravenosas o productos farmacéuticos.</li>
          <li><b>Radiación ultravioleta:</b> se aplica para descontaminar aire o superficies.</li>
        </ul>
        <p><b>Métodos químicos</b></p>
        <ul>
          <li><b>Antisépticos:</b> sustancias que eliminan microorganismos en piel u otros tejidos vivos (por ejemplo, clorhexidina o alcohol etílico).</li>
          <li><b>Desinfectantes:</b> productos usados en superficies inertes (lejía, glutaraldehído).</li>
        </ul>
        <h4>¿Qué es la antisepsia?</h4>
        <p>Antisepsia es el conjunto de procedimientos y técnicas destinadas a la eliminación o inhibición de microorganismos patógenos presentes en tejidos vivos, con el objetivo de prevenir infecciones. A diferencia de la desinfección, que se aplica sobre superficies inertes, la antisepsia se realiza directamente sobre la piel, mucosas o heridas, y forma parte esencial de los protocolos de seguridad en medicina, cirugía y atención primaria.</p>
        <h4>Agentes antisépticos más utilizados</h4>
        <p>Los productos empleados en antisepsia deben tener acción microbicida o microbiostática, ser bien tolerados por los tejidos humanos y no interferir con la cicatrización. Entre los más empleados se encuentran:</p>
        <ul>
          <li><b>Clorhexidina:</b> antiséptico de amplio espectro con acción prolongada. Se utiliza en antisepsia cutánea prequirúrgica y catéteres.</li>
          <li><b>Povidona yodada:</b> eficaz contra bacterias, virus y hongos. Indicada en cirugía y cuidado de heridas.</li>
          <li><b>Alcoholes (etanol, isopropanol):</b> acción rápida, ideal para higiene de manos. No tiene efecto residual.</li>
          <li><b>Peróxido de hidrógeno:</b> útil en heridas abiertas superficiales y desinfección oral.</li>
          <li><b>Compuestos de amonio cuaternario:</b> aplicados en combinación con otros antisépticos, especialmente en productos comerciales.</li>
        </ul>
        <h4>Diferencia entre asepsia y antisepsia</h4>
        <p>Aunque a menudo se usan como sinónimos, la asepsia y la antisepsia son conceptos distintos pero complementarios:</p>
        <ul>
          <li><b>Asepsia:</b> busca prevenir el contacto con microorganismos desde el inicio. Se basa en la esterilización, barreras físicas, lavado de manos, etc.</li>
          <li><b>Antisepsia:</b> consiste en eliminar los gérmenes presentes en la piel o mucosas ya contaminadas, usando sustancias químicas.</li>
        </ul>
        <h4>1. Yodo (Povidona Yodada / Isodine)</h4>
        <p>Es uno de los antisépticos más potentes y de mayor espectro. Su mecanismo es la oxidación.</p>
        <p><b>Cómo actúa:</b> El yodo es un agente altamente oxidante que atraviesa rápidamente la pared celular de los microorganismos. Una vez dentro, ataca y oxida las proteínas esenciales, los nucleótidos y los ácidos grasos de la membrana.</p>
        <p><b>El resultado:</b> Desnaturaliza las proteínas y el ADN del germen, causando su muerte.</p>
        <p><b>Dato clave:</b> La povidona yodada libera el yodo de forma lenta, lo que permite que su efecto sea más prolongado y menos irritante que el yodo puro.</p>
        <h4>2. Agua Oxigenada (Peróxido de Hidrógeno)</h4>
        <p>Funciona mediante la liberación de radicales libres de oxígeno.</p>
        <p><b>Cómo actúa:</b> Al entrar en contacto con los tejidos (o con las bacterias), se encuentra con una enzima llamada catalasa. Esta enzima descompone el peróxido de hidrógeno (H₂O₂) en agua y oxígeno gaseoso (por eso salen burbujas).</p>
        <p><b>El resultado:</b> En esa reacción se liberan radicales libres (como el hidroxilo) que son extremadamente reactivos y "bombardean" las membranas lipídicas, las proteínas y el ADN de las bacterias.</p>
        <p><b>Uso quirúrgico:</b> Es especialmente útil contra bacterias anaerobias (las que viven sin oxígeno), ya que el exceso de oxígeno las mata. También ayuda a limpiar heridas mediante el arrastre mecánico de las burbujas.</p>
        <h4>3. Alcohol (Etanol o Isopropílico)</h4>
        <p>Su mecanismo principal es la desnaturalización de proteínas.</p>
        <p><b>Cómo actúa:</b> El alcohol penetra la membrana celular y disuelve la capa de lípidos (grasas) que la protege. Una vez dentro, "desenrolla" y coagula las proteínas del citoplasma.</p>
        <p><b>El resultado:</b> Sin proteínas funcionales ni membrana intacta, la célula se colapsa y muere.</p>
        <p><b>Dato clave:</b> El alcohol al 70% es más efectivo que al 96%. Esto ocurre porque el agua ayuda a que el alcohol penetre mejor en la bacteria y evita que las proteínas se coagulen demasiado rápido en la superficie, lo que "sellaría" a la bacteria protegiéndola.</p>

        <h3>QUIRÓFANO</h3>
        <p>El quirófano es un espacio hospitalario en el que se lleva a cabo todo el marco relativo a las intervenciones quirúrgicas. Con esto, no nos referimos exclusivamente a la operación en sí, sino a la reanimación y la anestesia. Lo mismo sucede con la preparación del paciente para la actuación, lo que forma parte del preoperatorio.</p>
        <h4>Tamaño</h4>
        <ul>
          <li>El tamaño ideal es de 35-60 m cuadrados.</li>
          <li>Los quirófanos deberán tener una altura libre mínima de 2.80 m. Para meter todos los sistemas de iluminación y las máquinas que se van a utilizar.</li>
          <li>Las puertas para los quirófanos deben tener un ancho mínimo de 1.40 m.</li>
        </ul>
        <h4>Áreas del quirófano</h4>
        <p>La Organización Mundial de la Salud (OMS) establece una división del área quirúrgica en distintas zonas, con el fin de mantener la asepsia, la seguridad del paciente y la organización del equipo médico. Cada zona cumple una función específica y está diseñada para limitar el riesgo de contaminación y garantizar la eficiencia del procedimiento quirúrgico.</p>
        <h4>Zona negra</h4>
        <p>La zona negra de áreas quirúrgicas juega un papel crucial en la organización y estructura de los quirófanos. Este espacio es el primer nivel de restricción, lo que permite que nuestras operaciones se desarrollen de manera eficiente y segura.</p>
        <p><b>Características de la zona negra:</b> Entre las características zona negra, encontramos la designación de áreas específicas para la admisión y revisión de pacientes. Este sector también suele estar equipado con servicios necesarios, como baños y vestidores, que facilitan el proceso administrativo previo a la cirugía. La organización de estos espacios es fundamental para mantener un flujo ordenado entre el personal médico y los pacientes.</p>
        <p><b>Funciones y servicios en la zona negra:</b> Las funciones zona negra son integrales para el funcionamiento de un quirófano. Limita el acceso solo al personal autorizado, lo que ayuda a prevenir la contaminación en áreas críticas. Además, este espacio es responsable de la coordinación de la logística, así como la gestión de documentos y la comunicación entre diferentes sectores del hospital. Al ser un área de transición, contribuye a la eficacia general de los procesos quirúrgicos.</p>
        <h4>Zona gris</h4>
        <p>La zona gris de áreas quirúrgicas desempeña un papel fundamental en el proceso de atención médica. Aquí, se realizan actividades esenciales relacionadas con la preparación y recuperación de los pacientes, lo que garantiza un ambiente seguro y eficiente.</p>
        <p><b>Aspectos de control de calidad e higiene:</b> El control de calidad e higiene en la zona gris es de suma importancia. Se implementan protocolos estrictos para mantener estándares óptimos de temperatura y humedad, lo cual es vital para un ambiente estéril. Además, se llevan a cabo auditorías regulares para verificar que todas las prácticas y procesos se alineen con las normativas establecidas, lo que refuerza nuestro compromiso con la seguridad del paciente.</p>
        <h4>Zona blanca</h4>
        <p><b>Requisitos de diseño y construcción:</b> Los requisitos diseño zona blanca son estrictos para mantener un estándar elevado de seguridad y control de infecciones. Esta área debe contar con suelos conducidos que faciliten la electrostática, paredes lisas que prevengan la acumulación de gérmenes y una ventilación adecuada que asegure un recambio de aire entre 20 y 25 veces por hora. Estas características son fundamentales para crear un entorno propicio para la cirugía.</p>
        <p><b>Equipamiento esencial en la zona blanca:</b> Las lámparas quirúrgicas proporcionan iluminación adecuada, mientras que las mesas de operaciones multimodales permiten un acceso óptimo al paciente. Adicionalmente, los monitores de signos vitales son cruciales para el seguimiento constante del estado del paciente durante el procedimiento. Sin este equipamiento, la eficacia de la cirugía podría verse comprometida.</p>
        <p>Aquí trabajan directamente el cirujano, anestesiólogo, instrumentador y enfermería. Todo el material y el personal que ingresa debe estar completamente estéril.</p>
        <h4>1. Zona Negra (Área No Restringida)</h4>
        <p>Es la zona de "amortiguación" o transición. Es el primer contacto entre el hospital y el área quirúrgica. ¿Qué ocurre aquí?:</p>
        <ul>
          <li><b>Recepción de pacientes:</b> Se recibe al paciente que viene de piso en camilla.</li>
          <li><b>Trámites administrativos:</b> Revisión de expedientes, firmas de consentimientos y autorizaciones.</li>
          <li><b>Cambio de vestimenta:</b> El personal ingresa con ropa de calle y entra a los vestidores para colocarse el uniforme quirúrgico (pijama de dos piezas).</li>
          <li><b>Baños y oficinas:</b> Es donde se encuentran las oficinas de la jefatura de quirófano y los sanitarios del personal.</li>
          <li><b>Vestimenta:</b> Ropa de calle o uniforme clínico general.</li>
        </ul>
        <h4>2. Zona Gris (Área Semirrestringida)</h4>
        <p>Para entrar aquí, ya debes portar el uniforme quirúrgico completo. Es el área de circulación que rodea los quirófanos. ¿Qué ocurre aquí?:</p>
        <ul>
          <li><b>Lavado quirúrgico:</b> Aquí se encuentran las tarjas o lavabos donde los cirujanos y enfermeras instrumentistas realizan el lavado de manos y brazos.</li>
          <li><b>Central de Esterilización y Equipos (CEYE):</b> Se preparan, esterilizan y almacenan los bultos de ropa e instrumentos.</li>
          <li><b>Recuperación Postoperatoria (URPA):</b> Donde los pacientes despiertan de la anestesia bajo vigilancia.</li>
          <li><b>Traslado de material:</b> Circulación de camillas, carros de anestesia y suministros limpios.</li>
          <li><b>Zona de pre-anestesia:</b> Preparación inmediata del paciente antes de entrar a la sala.</li>
          <li><b>Vestimenta:</b> Pijama quirúrgica completa (filipina y pantalón), gorro que cubra todo el cabello, cubrebocas y botas quirúrgicas.</li>
        </ul>
        <h4>3. Zona Blanca (Área Restringida)</h4>
        <p>Es el área de mayor esterilidad: el quirófano o sala de operaciones propiamente dicha. ¿Qué ocurre aquí?:</p>
        <ul>
          <li><b>El Acto Quirúrgico:</b> Se realiza la intervención médica.</li>
          <li><b>Vestido de la mesa de mayo:</b> La enfermera instrumentista organiza el instrumental estéril.</li>
          <li><b>Anestesia:</b> El anestesiólogo induce y mantiene la anestesia del paciente.</li>
          <li><b>Conteo de gasas:</b> Se realiza el conteo riguroso de textiles e instrumental antes, durante y después de la cirugía para evitar olvidos.</li>
          <li><b>Monitoreo constante:</b> Vigilancia de signos vitales del paciente durante la operación.</li>
          <li><b>Vestimenta:</b> A la ropa de la zona gris se le añade: bata estéril y guantes estériles (para el equipo que participa directamente en la herida). El cubrebocas es obligatorio en todo momento.</li>
        </ul>
        <h4>Clasificación de los quirófanos</h4>
        <ul>
          <li><b>Clase A:</b> Los quirófanos de clase A se utilizan para realizar procedimientos de alta complejidad. Estos incluyen trasplantes y cirugías cardíacas, donde se requiere un ambiente extremadamente controlado y estéril. La infraestructura y el equipamiento en esta clase permiten un enfoque minucioso hacia la seguridad y la eficacia, minimizando cualquier riesgo para el paciente.</li>
          <li><b>Clase B:</b> En los quirófanos de clase B, se realizan operaciones convencionales y de urgencia accesibles a un mayor número de pacientes. Gracias a su diseño y equipamiento, cumplen con los requisitos necesarios para intervenciones estándar, equilibrando comodidad y seguridad. La operatividad en esta clase permite atender una variedad de procedimientos quirúrgicos, manteniendo altos estándares de higiene.</li>
          <li><b>Clase C:</b> La clase C comprende quirófanos destinados a intervenciones menores y ambulatorias, tales como endoscopias y partos. Este tipo de clasificación facilita un enfoque menos formal, ideal para procedimientos que no requieren una hospitalización prolongada. Aquí, la atención se centra en la eficiencia y la comodidad del paciente, garantizando al mismo tiempo las condiciones adecuadas para cada intervención.</li>
        </ul>
        <h4>Equipo</h4>
        <ul>
          <li><b>Cirujano principal:</b> Es el responsable de la planificación operatoria y de la ejecución de la técnica quirúrgica. Dirige la intervención, realiza la incisión, resección y síntesis, y toma las decisiones críticas intraoperatorias. Su función incluye coordinar al resto del equipo y garantizar la seguridad del paciente durante el acto quirúrgico.</li>
          <li><b>Ayudantes de cirugía:</b> Colaboran con el cirujano en la exposición del campo operatorio, la tracción de tejidos y la colocación de separadores. Participan en maniobras de hemostasia, aspiración y sutura, según el nivel de complejidad del procedimiento. Su rol es de apoyo técnico directo.</li>
          <li><b>Anestesiólogo:</b> Encargado de la evaluación preoperatoria y de la administración de la anestesia. Controla las funciones vitales del paciente durante toda la intervención y maneja las complicaciones derivadas de la anestesia. Su papel es esencial para mantener la homeostasis y la analgesia intraoperatoria.</li>
          <li><b>Enfermero instrumentista:</b> Mantiene la asepsia y esterilidad del campo quirúrgico. Prepara el instrumental, lo entrega al cirujano de manera anticipada y controla el recuento de gasas, agujas y material. Es el responsable directo del manejo del instrumental estéril durante la cirugía.</li>
          <li><b>Enfermero circulante:</b> No está estéril y se desplaza por el quirófano. Su función es proveer material adicional, abrir paquetes estériles y gestionar la comunicación con otros servicios. Garantiza la logística y el soporte externo para que la intervención se desarrolle sin interrupciones.</li>
        </ul>

        <h3>TIEMPOS QUIRURGICOS</h3>
        <ul>
          <li><b>Incisión:</b> corresponde al primer tiempo operatorio y consiste en realizar un corte preciso y controlado sobre la piel y los planos superficiales con bisturí u otro instrumento cortante. Su objetivo es abrir el acceso al campo operatorio, respetando la anatomía y minimizando el trauma tisular.</li>
          <li><b>Hemostasia:</b> es el segundo tiempo operatorio, destinado al control del sangrado que se produce tras la incisión. Se logra mediante pinzas hemostáticas, ligaduras, clips o técnicas de coagulación. Su finalidad es mantener la visibilidad del campo quirúrgico y la seguridad del paciente, evitando pérdidas sanguíneas excesivas.</li>
          <li><b>Disección:</b> constituye el tercer tiempo operatorio y se refiere a la separación ordenada y meticulosa de los planos anatómicos (piel, tejido celular, fascia, músculo, etc.), utilizando técnicas romas o cortantes. Permite avanzar hacia la estructura u órgano de interés, preservando tejidos nobles y evitando lesiones innecesarias.</li>
          <li><b>Síntesis:</b> es el cuarto y último tiempo operatorio, en el cual se procede al cierre sistemático de los planos anatómicos previamente abiertos. Se utilizan suturas, grapas o adhesivos quirúrgicos, con el objetivo de restaurar la continuidad tisular, favorecer la cicatrización y proteger la herida quirúrgica.</li>
        </ul>

        <h3>INSTRUMENTACIÓN QUIRÚRGICA</h3>
        <h4>TIPOS DE INSTRUMENTOS EN BASE A SU FABRICACIÓN</h4>
        <p>Los instrumentos quirúrgicos son una de las principales inversiones en cualquier quirófano. Existen 2 calidades básicas: el instrumental de baja calidad y el de calidad quirúrgica.</p>
        <p>El instrumental de baja calidad se fabrica con metales inferiores y poca precisión, por lo que se rompe, dobla y deteriora fácilmente tras la esterilización. Se utiliza solo en procedimientos simples (como sutura o retiro de puntos en urgencias) y suele considerarse descartable.</p>
        <p>El instrumental de calidad quirúrgica se fabrica con acero inoxidable y aleaciones resistentes, lo que evita deformaciones y daños superficiales. Para prevenir la corrosión se aplica un proceso de pasivación, aunque la limpieza ultrasónica y químicos fuertes pueden deteriorar esa protección. Por ello, se recomienda lubricar el instrumental tras la limpieza para conservarlo en buen estado.</p>
        <p>Los instrumentos quirúrgicos son ergonómicos, están diseñados para adaptarse a la mano del profesional, ofreciendo comodidad, precisión y seguridad durante los procedimientos. Su fabricación busca el buen funcionamiento en el quirófano, reduciendo la fatiga y garantizando eficiencia en cada intervención.</p>
        <h4>TIPOS DE INSTRUMENTOS SEGÚN TIEMPOS QUIRÚRGICOS</h4>
        <h4>PRENSIÓN Y DE REFERENCIA:</h4>
        <p><b>Pinzas articuladas:</b> Las pinzas articuladas (también llamadas con caja de traba o articulación) a menudo tienen cremalleras con 1 o más dientes que permiten mantenerlas cerradas, y es un diseño que se usa en muchos instrumentos. El instrumental de microcirugía usa un mecanismo de traba con un sistema tipo resorte, y que se emplea en el diseño de los portaagujas.</p>
        <p><b>Pinzas con dientes y sin dientes:</b> Las pinzas con dientes tienen 1 o más dientes en las puntas. Se usan para tomar la piel u otros tejidos conectivos. Las pinzas con dientes se nombran de acuerdo con la cantidad y el tipo de dientes que tienen. Por ejemplo, una pinza 1 × 2 tiene 1 diente y 1 ranura (el 2 es por la cantidad de puntas de la V); las pinzas 2 × 3 tienen 2 dientes y 2 ranuras (el 3 es por la cantidad de puntas de la V). Ejemplos de pinzas con dientes son las de Adson, la pinza de disección con dientes de ratón, la de Bonney y la de Cushing.</p>
        <p>Las pinzas sin dientes se usan en los tejidos delicados, como las serosas, el intestino, los vasos sanguíneos o los conductos. Ejemplos de estas pinzas son la de disección simple, la de Adson sin dientes, la de DeBakey y la de Cushing sin dientes. Algunas pinzas tienen estriaciones o pequeñas indentaciones pero en mucha cantidad, o tienen pequeños dientes redondeados.</p>
        <p><b>Pinza de prensión:</b> Las pinzas de prensión tienen dientes o estriaciones profundas en sus ramas. Un ejemplo de este tipo de instrumento es la pinza de Kocher. Las que tienen dientes se usan en tejidos fibróticos avasculares, hueso (es decir, tejidos con escasa irrigación sanguínea) o en tejidos que serán extirpados como parte del procedimiento. Las pinzas para hueso tienen estriaciones y están diseñadas para mantener juntos grandes fragmentos ósos. Un ejemplo de pinza de hueso es la pinza de Lane.</p>
        <p>Un tenáculo tiene 1 o más dientes agudos en sus ramas, que pueden ser delicadas o pesadas. Este instrumento penetra en el tejido en lugar de sólo tomarlo ejerciendo presión sobre su superficie externa. Se usa a menudo en tejidos fibrosos como el cuello. Las pinzas para hueso como la de Lewin se usan para manipulación. Aunque tiene un diseño similar al de las pinzas de campos, la de Lewin se fabrica con el peso y la fuerza suficientes para poder penetrar el tejido óseo.</p>
        <p><b>Pinzas de Campo:</b> Las pinzas de Backhaus o de campo tienen los extremos curvos y agudos y dispone de cremallera para fijar. Se utilizan en la cirugía para fijar los campos estériles que delimitan el campo operatorio. Esta fijación se realizará con una pinzación con el campo y la piel del paciente.</p>
        <h4>INCISIÓN Y DIÉRESIS</h4>
        <p><b>Bisturí o escalpelo:</b> El bisturí quirúrgico común se usa cuando se requiere un corte fino y preciso en una disección tisular. La hoja del bisturí puede retirarse del mango. Las hojas están numeradas de acuerdo con un código que es idéntico entre todos los fabricantes, y el número indica el tamaño y la forma. Las hojas encajan en mangos muy específicos:</p>
        <ul>
          <li><b>Mango de bisturí:</b> 3, 3 L, 7, 9 — <b>Hojas:</b> 10, 11, 12, 15</li>
          <li><b>Mango de bisturí:</b> 4, 4 L — <b>Hojas:</b> 18 a 25</li>
        </ul>
        <p>Otro tipo de mango de bisturí que usa hojas intercambiables y desechables es el de Beaver, que usa hojas muy específicas. Generalmente se emplea en cirugías oftálmicas u otológicas.</p>
        <p><b>Tijeras:</b> Las tijeras son de los instrumentos de mayor importancia y que se utilizan con mayor frecuencia en cirugía. Las tijeras de tejidos se emplean para cortar tejidos específicos y no deben usarse en ningún caso en otros materiales quirúrgicos, incluidas las suturas.</p>
        <p>Las tijeras con puntas extremadamente filosas están diseñadas para cortar puntos extremadamente pequeños del tejido durante la disección. Si las puntas no afrontan adecuadamente o están dobladas, se pierde toda la función del instrumento. Las hojas de las tijeras de alta calidad están recubiertas con wolframio (tungsteno) u otra aleación resistente para mantener el filo. Las tijeras quirúrgicas vienen en una gran variedad de tamaños y tipos:</p>
        <ul>
          <li>Tijeras pequeñas, de puntas afiladas, como las de tenotomía, que se usan para disecciones muy precisas en cirugía plástica. Las tijeras de Castroviejo que se usan habitualmente en microcirugía.</li>
          <li>Las tijeras livianas de puntas redondeadas, como la de Metzenbaum, se usan ampliamente en tejidos delicados en cirugía general.</li>
          <li>Para el tejido conectivo fibroso se deben usar tijeras más pesadas, como las curvas de Mayo. Las tijeras de disección se usan habitualmente para disecar el tejido. La tijera se introduce entre 2 planos tisulares y luego se abren sus ramas. El borde externo (romo) de la tijera separa los planos en vez de cortarlos, evitando así el sangrado.</li>
        </ul>
        <p><b>Curetas:</b> El diseño básico de una cureta consiste en una pequeña copa con un borde afilado, aserrado o liso al final de un mango largo. En muchas especialidades, la cureta se usa para retirar tejidos (como con una cuchara). En las cirugías de oído, senos paranasales y de columna, se emplean curetas muy delicadas.</p>
        <h4>HEMOSTASIA</h4>
        <p><b>Pinza de oclusión:</b> Una pinza hemostática ocluye el flujo de sangre. Las pinzas hemostáticas de Kelly, las de Crile y el mosquito se usan para ocluir completamente un vaso sanguíneo, ligarlo o sellarlo con el electrobisturí. Las pinzas de ángulo recto (pasahilos o de doble utilidad), como la pinza de Mixter, se utilizan para la disección y oclusión de tejidos profundos.</p>
        <ul>
          <li><b>Pinza Crile:</b> pinza hemostática, clampaje de vasos medianos (estrías completas).</li>
          <li><b>Pinza Mosquito (Halsted):</b> pinza hemostática pequeña, para vasos finos y superficiales.</li>
          <li><b>Pinza Kelly:</b> pinza hemostática mediana, estrías solo en la mitad distal, para vasos intermedios.</li>
          <li><b>Pinza de Mixter:</b> pinza hemostática angulada (en forma de “L”), usada para clampaje de vasos profundos o difíciles de alcanzar.</li>
        </ul>
        <p><b>Clamps atraumáticos:</b> Los clamps atraumáticos en general tienen cremalleras para trabarlos, pero las puntas operativas no aprietan con fuerza el tejido. Este tipo de instrumental es útil en tejidos delicados muy vascularizados o que se lesionan fácilmente. Un ejemplo es la pinza pulmonar de Duval. Las pinzas de Babcock son atraumáticas y delicadas, no aplastan el tejido y suelen usarse para tomar el intestino y las trompas uterinas (de Falopio). Los clamps atraumáticos de intestino tienen diferentes tipos de diseños de ramas. Estas son flexibles y ocluyen la luz pero no aplastan el tejido. Ejemplos son el clamp intestinal de Bainbridge y el clamp intestinal de Doyen. Cuando se coloca una pinza larga, como una pinza vascular, cruzando alguna estructura en un ángulo aproximadamente recto, la maniobra a veces se conoce como clampeo cruzado. El clampeo cruzado se utiliza habitualmente en la cirugía cardiovascular y en la cirugía gastrointestinal.</p>
        <h4>SEPARACIÓN O EXPOSICIÓN</h4>
        <p><b>Separadores:</b> Los separadores se usan para separar o "elevar" los planos tisulares. Los separadores pesados, de puntas redondeadas y cortantes, como el separador de Lambotte, se deslizan en los tejidos a medida que los separan. Los separadores pequeños de punta cuadrada de Key también tienen un cortante filoso, pero son mucho más delicados. Los separadores delicadamente balanceados, como el de Penfield o el de Freer, se usan en tejidos delicados. Su mango corto y su punta dura los hacen ideales para separar planos de tejido conectivo sin provocar sangrado.</p>
        <p><b>SEPARACIÓN (EXPOSICIÓN) — Clasificación:</b></p>
        <ul>
          <li>Manuales o autoestáticos.</li>
          <li>Profundos o superficiales.</li>
          <li>Anchos o angostos.</li>
          <li>Maleables (se puede doblar en cualquier ángulo).</li>
          <li>Agudos o romos.</li>
        </ul>
        <p><b>Separadores manuales o autoestáticos:</b> Los separadores manuales varían en tamaño, desde los pequeños ganchos para piel muy delicados usados en cirugía plástica hasta los grandes separadores de Deaver de 10 cm de ancho usados en procedimientos abdominales. Otros separadores comunes son los separadores venosos, los de Richardson, las valvas maleables y los separadores de Harrington.</p>
        <p>El separador con dientes o del tipo rastrillo se usan en general sólo para el tejido conectivo. Los dientes o ganchos están diseñados para tomar la cara interna de los tejidos superficiales. Los ganchos romos y los dientes se usan en regiones cerca de los nervios o los vasos sanguíneos.</p>
        <p>Los separadores autoestáticos mantienen los tejidos contra las paredes de la herida quirúrgica gracias a una acción mecánica. Los separadores autoestáticos pueden tener varios accesorios que se adecuan a las necesidades de la cirugía. Algunos ejemplos son los separadores autoestáticos de Thompson, los de Bookwalter y los de Balfour. Hay ramas de varios tamaños y formas que pueden ajustarse al marco según las necesidades específicas de cada procedimiento. Otros ejemplos son el separador autoestático de Finochietto, que se usa en cirugía cardiovascular, y los separadores más pequeños de Gelpi y Weitlaner, que se usan en incisiones superficiales, como las inguinales.</p>
        <p>Un separador autoestático es un instrumento mecánico que mantiene abiertas las ramas en la herida quirúrgica sin necesidad de manipulación continua. Se coloca sobre los tejidos y se abre manual o mecánicamente. Aunque facilita el trabajo, puede causar lesiones en vasos, nervios o hematomas, por lo que debe usarse con cuidado y, en algunos casos, con gasas para proteger los tejidos. Sin embargo, separadores de puntas agudas como el Gelpi o el Witlaner se emplean sin gasas, ya que necesitan penetrar directamente en el tejido para cumplir su función.</p>
        <h4>SÍNTESIS</h4>
        <p>Un portaagujas se utiliza para tomar una aguja curva durante la sutura de 2 tejidos. La longitud, profundidad y tipo de la punta dependerán del tipo de sutura y del tejido. Las suturas delicadas requieren portaagujas delicados, Suturas muy finas (es decir, 5-0 o de menor diámetro) requieren portaagujas de extremos aguzados, como el de Sarot. Muchos portaagujas tienen en sus ramas ranuras o estriaciones, o sus ramas están fabricadas con aleaciones de carburo de wolframio (tungsteno) para aumentar la durabilidad y el agarre.</p>

        <h3>PREPARACION Y ATENCION DE PACIENTE PREOPERATORIO</h3>
        <p>Mediante la eliminación apropiada del vello corporal con rasuradora inmediatamente antes de la cirugía. Los métodos modernos de antisepsia pueden reducir, pero no eliminar las bacterias contenidas en la piel. Esto se debe a que hasta un 20% de éstas se localizan en los anexos cutáneos dentro de los que se incluyen los folículos pilosos y las glándulas sebáceas. Como éstos se encuentran por debajo de la superficie de la piel, las bacterias residentes allí no se eliminan mediante una antisepsia tópica. La sección de estas estructuras mediante la incisión quirúrgica puede llevar las bacterias a un sitio profundo dentro de la herida y de esta forma iniciar el mecanismo de la infección.</p>
        <ul>
          <li>Temperatura controlada (20–24 °C) y humedad relativa (40–60%).</li>
          <li>Ventilación con flujo laminar y presión positiva para evitar ingreso de aire contaminado.</li>
          <li>Filtración mediante sistemas HEPA para partículas y microorganismos.</li>
          <li>Esterilización del instrumental: Uso de autoclave, óxido de etileno o plasma de peróxido de hidrógeno según tipo de material.</li>
        </ul>
        <p><b>Control de las enfermedades de base del paciente:</b> en la medida de lo posible antes de la cirugía (diabetes, desnutrición).</p>
        <h4>1. Preoperatorio Mediato</h4>
        <p>(Desde que se decide la cirugía hasta 24 horas antes de entrar a quirófano). En esta etapa el objetivo es optimizar el estado de salud del paciente y completar los requisitos legales.</p>
        <ul>
          <li><b>Historia Clínica y Valoración:</b> Revisar antecedentes de alergias (especialmente a medicamentos o látex) y cirugías previas.</li>
          <li><b>Protocolo de Exámenes (Checklist):</b> Laboratorio (hemograma completo, tiempos de coagulación, grupo sanguíneo y pruebas de función renal como creatinina) y Gabinete (radiografía de tórax y electrocardiograma [EKG]).</li>
          <li><b>Valoración Pre-anestésica:</b> El anestesiólogo evalúa el riesgo.</li>
          <li><b>Educación al paciente:</b> y explicar cómo será el despertar de la anestesia para reducir la ansiedad.</li>
          <li><b>Consentimiento Informado:</b> Confirmar que el paciente y/o familiares hayan firmado la autorización legal para el procedimiento.</li>
        </ul>
        <h4>2. Preoperatorio Inmediato</h4>
        <p>(De 12 a 2 horas antes de la cirugía). Son las acciones directas en la unidad de enfermería antes de trasladar al paciente al área quirúrgica.</p>
        <p><b>A. Preparación Física</b></p>
        <ul>
          <li><b>Ayuno (NPO):</b> Vital para evitar la aspiración bronquial. Generalmente es de 8 horas para sólidos y 2 a 4 para líquidos claros.</li>
          <li><b>Higiene:</b> Baño general con jabón antiséptico (clorhexidina) haciendo énfasis en el sitio quirúrgico.</li>
          <li><b>Preparación de la zona:</b> No se recomienda el rasurado con cuchilla (por microlesiones). Si es necesario, se usa un clipper eléctrico o crema depilatoria justo antes de la cirugía.</li>
          <li><b>Retiro de objetos:</b> Quitar prótesis dentales, lentes de contacto, joyas, piercings y esmalte de uñas (para medir bien la saturación).</li>
          <li><b>Vaciado vesical:</b> Pedir al paciente que orine antes de la medicación preanestésica.</li>
        </ul>
        <p><b>B. Procedimientos de Enfermería</b></p>
        <ul>
          <li><b>Canalización de vía venosa:</b> Instalación de un catéter periférico de grueso calibre (habitualmente #18 o #20) para paso de líquidos y medicamentos.</li>
          <li><b>Signos Vitales:</b> Toma y registro de la línea base (TA, FC, FR, Temp) justo antes del traslado.</li>
        </ul>
        <h4>3. Lista de Verificación de Seguridad</h4>
        <p>Antes de que el paciente salga hacia el quirófano, se debe confirmar:</p>
        <ul>
          <li><b>Identidad del paciente:</b> Brazalete con nombre completo y número de expediente.</li>
          <li><b>Marcaje del sitio quirúrgico:</b> El cirujano debe marcar la zona (ej. "brazo derecho") con el paciente despierto.</li>
          <li><b>Expediente completo:</b> Resultados de laboratorio y placas de rayos X a la mano.</li>
          <li><b>Ropa quirúrgica:</b> Bata abierta hacia atrás, gorro y botas desechables.</li>
        </ul>
        <p>La atención posoperatoria se divide en etapas críticas que van desde que el paciente sale del quirófano hasta su recuperación total.</p>
        <h4>1. Preparación de la Unidad (Habitación)</h4>
        <p>Antes de que el paciente llegue de quirófano, la enfermera de piso debe preparar el entorno para garantizar seguridad y comodidad:</p>
        <ul>
          <li><b>Mobiliario:</b> Cama en posición horizontal (o según cirugía), con barandales abajo para facilitar el traspaso y freno puesto.</li>
          <li><b>Equipo de monitoreo:</b> Esfigmomanómetro (baumanómetro), estetoscopio, termómetro y oxímetro de pulso.</li>
          <li><b>Soporte Vital:</b> Toma de oxígeno con cánula o mascarilla lista y equipo de aspiración de secreciones conectado y probado.</li>
          <li><b>Higiene y confort:</b> Sábanas limpias (frecuentemente se usa una "sábana de movimiento" para el traslado), bata limpia y recipientes para emesis (vómito).</li>
          <li><b>Insumos:</b> Soporte para sueros (tripié), bombas de infusión y material para curación de heridas si fuera necesario.</li>
        </ul>
        <h4>2. Atención por Etapas Postoperatorias</h4>
        <p><b>A. Postoperatorio Inmediato (0 a 24 horas)</b> — Es la fase más crítica, generalmente ocurre en la URPA (Unidad de Recuperación Post-Anestésica).</p>
        <ul>
          <li><b>Valoración ABC:</b> Mantener vía aérea permeable, vigilar la frecuencia respiratoria y la saturación de oxígeno.</li>
          <li><b>Signos Vitales:</b> Control estricto cada 15-30 minutos inicialmente.</li>
          <li><b>Estado de Conciencia:</b> Evaluar la respuesta a estímulos y la recuperación de la anestesia (Escala de Aldrete).</li>
          <li><b>Control de Hemorragias:</b> Revisar apósitos y drenajes (cantidad y color del líquido).</li>
          <li><b>Manejo del Dolor:</b> Administración de analgésicos según la escala de dolor del paciente.</li>
        </ul>
        <p><b>B. Postoperatorio Mediato (24 a 72 horas)</b> — El paciente suele estar ya en la planta de hospitalización. El enfoque cambia hacia la autonomía y prevención de infecciones.</p>
        <ul>
          <li><b>Eliminación:</b> Vigilancia de la primera micción espontánea y recuperación del tránsito intestinal (presencia de ruidos intestinales o gases).</li>
          <li><b>Movilización Temprana:</b> Fomentar cambios de posición y, si está permitido, que el paciente se siente o camine para evitar trombosis.</li>
          <li><b>Cuidado de la Herida:</b> Observar signos de infección (calor, rubor, edema o secreción purulenta).</li>
          <li><b>Hidratación y Dieta:</b> Inicio progresivo de la tolerancia oral (líquidos primero, luego dieta blanda).</li>
        </ul>
        <p><b>C. Postoperatorio Tardío / Alejado (Días 7 en adelante)</b> — Se centra en la rehabilitación y la educación para el alta.</p>
        <ul>
          <li><b>Educación:</b> Instruir sobre cómo curar la herida en casa.</li>
          <li><b>Signos de Alarma:</b> Enseñar al paciente a identificar fiebre o apertura de la herida.</li>
          <li><b>Retiro de Puntos:</b> Según indicación del cirujano (generalmente entre el día 7 y 10).</li>
        </ul>
      `
  },

  'dlc-solucion-dakin': {
    title: 'Solución de Dakin',
    html: `
        <h3>¿QUÉ ES LA SOLUCIÓN DE DAKIN?</h3>
        <p>Es una solución de hipoclorito de sodio (cloro) muy diluida y "tamponada" (normalmente con bicarbonato de sodio) para que su pH sea menos agresivo con la piel.</p>

        <h3>¿Cómo funciona en las heridas?</h3>
        <p>Su funcionamiento se basa en tres pilares principales:</p>
        <ol>
          <li><b>Poder Bactericida de Amplio Espectro:</b> El hipoclorito de sodio libera ácido hipocloroso al entrar en contacto con el agua. Este ácido penetra las paredes de los microorganismos (bacterias, hongos y virus) y oxida sus proteínas, eliminándolos rápidamente. Es eficaz incluso contra bacterias resistentes como el MRSA.</li>
          <li><b>Desbridamiento Químico:</b> Ayuda a disolver el tejido muerto (esfacelos) y la suciedad de la herida. Esto es vital porque el tejido muerto sirve de alimento para las bacterias y retrasa la cicatrización.</li>
          <li><b>Control del Biofilm:</b> Rompe las capas protectoras que algunas bacterias crean sobre la herida, las cuales suelen impedir que los antibióticos comunes funcionen.</li>
        </ol>

        <h3>PREPARACIÓN</h3>
        <h4>Cómo preparar la solución Dakin ¼ de concentración (0,125 %)</h4>
        <ul>
          <li>Lávese las manos con agua y jabón.</li>
          <li>Mida 32 onzas (4 tazas) de agua del grifo y viértala en una cacerola limpia.</li>
          <li>Hervir el agua durante 15 minutos con la olla tapada y retirar del fuego.</li>
          <li>Añade ½ cucharadita de bicarbonato de sodio al agua hervida.</li>
          <li>Mida una cucharada y dos cucharaditas (24 ml) de blanqueador y agréguelo al agua.</li>
          <li>Coloque la solución en un frasco estéril. Cierre bien la tapa.</li>
          <li>Cubre todo el frasco con papel aluminio para protegerlo de la luz.</li>
          <li>Etiqueta el frasco con la fecha y hora en que preparaste la solución.</li>
          <li>La solución de Dakin se puede conservar durante un mes a temperatura ambiente (sellada y tapada).</li>
          <li>Desecha la solución de Dakin no utilizada 48 horas después de abrir el frasco.</li>
        </ul>
      `
  },

  'dlc-drenes-y-sondas': {
    title: 'Drenes y sondas',
    html: `
        <h3>TIPOS DE SONDA NASOGÁSTRICA</h3>
        <table>
          <thead>
            <tr>
              <th>Medida (Fr)</th>
              <th>Material / Tipo</th>
              <th>Uso principal</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>12–14 Fr</b></td>
              <td>PVC, poliuretano (Levin, Entriflex)</td>
              <td>Nutrición y medicación</td>
            </tr>
            <tr>
              <td><b>16–18 Fr</b></td>
              <td>PVC (Salem Sump, Levin)</td>
              <td>Aspiración y descompresión</td>
            </tr>
            <tr>
              <td><b>5–10 Fr</b></td>
              <td>Silicona, poliuretano (Dobhoff, Corpak)</td>
              <td>Nutrición prolongada</td>
            </tr>
            <tr>
              <td><b>20–24 Fr</b></td>
              <td>PVC rígido (Ewald, Salem Sump)</td>
              <td>Lavado gástrico</td>
            </tr>
          </tbody>
        </table>

        <h3>DRENAJES</h3>
        <h4>Clasificación, ejemplos y uso típico</h4>
        <table>
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Ejemplos</th>
              <th>Uso típico</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Pasivos</b></td>
              <td>Penrose, laminar</td>
              <td>Heridas contaminadas o infectadas</td>
            </tr>
            <tr>
              <td><b>Activos</b></td>
              <td>JP, Hemovac, Redón</td>
              <td>Cirugía limpia, prevención de seromas</td>
            </tr>
            <tr>
              <td><b>Abiertos</b></td>
              <td>Penrose</td>
              <td>Infección, abscesos</td>
            </tr>
            <tr>
              <td><b>Cerrados</b></td>
              <td>JP, Hemovac</td>
              <td>Cirugías limpias y profundas</td>
            </tr>
            <tr>
              <td><b>Especiales</b></td>
              <td>Tubo de tórax, tubo en T</td>
              <td>Pleura, vía biliar</td>
            </tr>
          </tbody>
        </table>

        <h4>Tipo de dren según situación clínica</h4>
        <table>
          <thead>
            <tr>
              <th>Situación</th>
              <th>Tipo de dren</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Cirugía limpia</b></td>
              <td>Cerrado (JP, Hemovac)</td>
            </tr>
            <tr>
              <td><b>Herida contaminada</b></td>
              <td>Penrose o laminar</td>
            </tr>
            <tr>
              <td><b>Herida infectada</b></td>
              <td>Penrose</td>
            </tr>
            <tr>
              <td><b>Abscesos</b></td>
              <td>Penrose o laminar</td>
            </tr>
            <tr>
              <td><b>Cavidades profundas</b></td>
              <td>Cerrado o Penrose según caso</td>
            </tr>
            <tr>
              <td><b>Cirugía abdominal</b></td>
              <td>Cerrado (JP)</td>
            </tr>
            <tr>
              <td><b>Cirugía torácica</b></td>
              <td>Tubo de tórax</td>
            </tr>
            <tr>
              <td><b>Cirugía urológica</b></td>
              <td>Cerrado</td>
            </tr>
          </tbody>
        </table>
      `
  },

  'dlc-courvoisier-terrier': {
    title: 'Síndrome de Courvoisier-Terrier',
    html: `
        <h3>CONCEPTO GENERAL</h3>
        <p>El signo, la tríada y el síndrome de Courvoisier–Terrier describen hallazgos clínicos asociados a obstrucción del árbol biliar, especialmente cuando la causa es maligna o no litiásica.</p>
        <p>Históricamente, Ludwig Courvoisier y Louis Félix Terrier (quienes consolidaron estos hallazgos hacia 1890 a partir de series clínicas y experiencia quirúrgica en la vía biliar) observaron que la obstrucción distal del colédoco podía producir dilatación progresiva de la vesícula biliar hasta hacerla palpable, formulando la llamada <b>Ley de Courvoisier</b>: una vesícula dilatada es rara en la obstrucción por cálculos y más frecuente en obstrucciones de otra naturaleza.</p>

        <h3>DIFERENCIA RÁPIDA: SIGNO, TRÍADA Y SÍNDROME</h3>
        <ul>
          <li><b>Signo de Courvoisier–Terrier:</b> Vesícula biliar palpable, distendida y no dolorosa (indolora) en el contexto de ictericia obstructiva. Sugiere obstrucción progresiva del conducto biliar común de etiología maligna más que litiásica.</li>
          <li><b>Tríada de Courvoisier–Terrier:</b> Vesícula biliar dilatada + ictericia mecánica (obstructiva) + decoloración de las heces (acolia). Aparece cuando existe obstrucción a nivel de la ampolla de Vater (neoplasia periampular/ampular o de cabeza de páncreas) o por un cálculo en el conducto hepático/común; en el caso litiásico suele acompañarse de dolor, fiebre y escalofríos por colangitis o colecistitis.</li>
          <li><b>Síndrome de Courvoisier–Terrier:</b> Conjunto sindrómico caracterizado por vesícula dilatada, ictericia obstructiva y heces hipocólicas o acólicas, típicamente por obstrucción tumoral periampular o pancreática; si la obstrucción es litiásica, se agregan síntomas infecciosos y dolor.</li>
        </ul>

        <h3>FISIOPATOLOGÍA</h3>
        <ul>
          <li><b>Mecanismo de distensión vesicular:</b> Una obstrucción distal sostenida eleva la presión biliar de forma progresiva y distiende la vesícula si su pared conserva elasticidad o "complacencia" funcional.</li>
          <li><b>Por qué suele faltar en litiasis:</b> En las obstrucciones por cálculos, la vesícula suele estar crónicamente inflamada, fibrosada o esclerosada por episodios previos de colecistitis, por lo que tiene menor capacidad de distenderse y es menos frecuente palparla.</li>
          <li><b>Excepciones y límites:</b> Aunque orienta fuertemente, no es un hallazgo absoluto. Se han descrito excepciones (por ejemplo, vesícula palpable en litiasis sin fibrosis previa, o no palpable en tumores con vesícula previamente contraída/esclerosada). Siempre requiere correlación clínica, laboratorio e imagen.</li>
        </ul>

        <h3>CAUSAS FRECUENTES Y DIAGNÓSTICOS DIFERENCIALES</h3>
        <table>
          <thead>
            <tr>
              <th>Grupo etiológico</th>
              <th>Causas principales</th>
              <th>Rasgos clínicos habituales</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>No litiásicas / Malignas (más probables con signo positivo)</b></td>
              <td>Neoplasia de cabeza de páncreas, tumores periampulares o de la ampolla de Vater, colangiocarcinoma distal</td>
              <td>Ictericia progresiva e indolora, coluria, acolia y vesícula distendida no dolorosa</td>
            </tr>
            <tr>
              <td><b>No litiásicas / Benignas</b></td>
              <td>Estenosis biliar benigna, pancreatitis crónica, compresión extrínseca benigna</td>
              <td>Colestasis progresiva o recurrente; requiere imagen y estudio dirigido para descartar malignidad</td>
            </tr>
            <tr>
              <td><b>Litiásicas (menos probables, pero posibles)</b></td>
              <td>Cálculo impactado en colédoco o conducto hepático común</td>
              <td>Con frecuencia asocia dolor, fiebre y escalofríos si hay colangitis o colecistitis; la vesícula puede no distenderse si está fibrosada</td>
            </tr>
          </tbody>
        </table>
            `
  },

  'dlc-bilirrubina-e-ictericia': {
    title: 'Bilirrubina e ictericia',
    html: `
        <h3>BILIRRUBINA</h3>
        <p>La bilirrubina es un pigmento amarillo que resulta de la degradación de la hemoglobina de los glóbulos rojos y se elimina principalmente por el hígado a través de la bilis.</p>

        <h4>Niveles normales de bilirrubina en adultos</h4>
        <ul>
          <li><b>Bilirrubina total:</b> hasta 1,2 mg/dL (es la suma de ambas fracciones; un valor superior a 1,2 mg/dL suele indicar algún grado de ictericia).</li>
          <li><b>Bilirrubina directa (conjugada):</b> hasta 0,3 mg/dL. El hígado transforma la bilirrubina indirecta en conjugada al unirla con ácido glucurónido; se elimina por la bilis hacia el intestino y parte se excreta en la orina, elevándose en casos de obstrucción biliar o daño hepatocelular.</li>
          <li><b>Bilirrubina indirecta (no conjugada):</b> hasta 0,8 mg/dL. Se forma cuando los glóbulos rojos se destruyen y la hemoglobina se degrada, es transportada al hígado unida a albúmina y se eleva en casos de hemólisis o problemas de captación hepática.</li>
        </ul>

       <h3>METABOLISMO DE LA BILIRRUBINA</h3>
        <ol>
          <li><b>Producción y origen:</b> la bilirrubina  proviene de la destrucción senescente de eritrocitos en el sistema reticuloendotelial (bazo, hígado y médula ósea), donde la hemoglobina se separa en globina y grupo hemo.</li>
          <li><b>Degradación del grupo hemo (Hemo oxigenasa y Biliverdina reductasa):</b>
            <ul>
              <li>La enzima <b>hemo oxigenasa</b> abre el anillo del grupo hemo liberando <b>hierro (Fe²⁺)</b>, <b>monóxido de carbono (CO)</b> y <b>biliverdina</b>.</li>
              <li>La enzima <b>biliverdina reductasa</b> reduce la biliverdina a <b>bilirrubina no conjugada (indirecta)</b>.</li>
            </ul>
          </li>
          <li><b>Transporte plasmático:</b> La bilirrubina no conjugada es liposoluble e insoluble en agua, por lo que viaja en sangre unida de forma reversible a la <b>albúmina</b> hasta los sinusoides hepáticos.</li>
          <li><b>Captación y conjugación hepática (UDP-glucuroniltransferasa):</b>
            <ul>
              <li>El hepatocito capta la bilirrubina no conjugada por su membrana sinusoidal.</li>
              <li>En el <b>retículo endoplásmico liso (REL) del hepatocito</b>, la enzima <b>UDP-glucuroniltransferasa</b> conjuga la bilirrubina con ácido glucurónico para formar monoglucurónido y diglucurónido de bilirrubina (<b>bilirrubina conjugada o directa</b>), que es hidrosoluble.</li>
              <li>Luego se secreta activamente a través de la membrana canalicular hacia los canalículos biliares y la bilis.</li>
            </ul>
          </li>
          <li><b>Tránsito intestinal y destino final:</b> En el íleon terminal y colon, las bacterias intestinales desconjugan la bilirrubina y la reducen a <b>urobilinógeno</b>. De este destino final:
            <ul>
              <li><b>~80–85%</b> se elimina por las heces (oxidado a <b>estercobilina</b>, responsable del color fecal normal).</li>
              <li><b>~10–15%</b> reingresa por circulación enterohepática hacia el hígado para ser reutilizado o reexcretado.</li>
              <li><b>~2–5%</b> pasa a la circulación sistémica y se excreta por la orina como <b>urobilina</b>.</li>
            </ul>
          </li>
        </ol>

        <h3>CLASIFICACIÓN DE LA ICTERICIA</h3>
        <ol>
          <li><b>Ictericia Rubínica:</b> Color amarillo-rojizo, semejante al rubí. Causa frecuente: elevación marcada de bilirrubina indirecta (no conjugada). Ejemplo clínico: ictericia hemolítica (prehepática).</li>
          <li><b>Ictericia Verdínica:</b> Color amarillo verdoso. Causa frecuente: retención prolongada de bilirrubina conjugada en sangre. Ejemplo clínico: ictericia obstructiva (posthepática), donde la bilis no puede drenar.</li>
          <li><b>Ictericia Flavínica:</b> Color amarillo intenso, “oro viejo” o “amarillo sucio”. Causa frecuente: daño hepatocelular con bilirrubina mixta (directa e indirecta). Ejemplo clínico: hepatitis viral, cirrosis.</li>
          <li><b>Ictericia Melánica:</b> Color amarillo oscuro tirando a pardo (melanoso). Causa frecuente: ictericia prolongada y grave, con pigmentación más intensa por depósito de bilirrubina y otros pigmentos. Ejemplo clínico: enfermedades hepáticas crónicas avanzadas.</li>
        </ol>
      `
  },

  'dlc-tokio-2018-colangitis-colecistitis': {
    title: 'Criterios Tokio 2018 para colangitis y colecistitis',
    html: `
        <h3>COLANGITIS AGUDA — CRITERIOS TOKIO 2018 </h3>
        <table>
          <thead>
            <tr>
              <th>Categoría</th>
              <th>Criterios</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>A. Inflamación sistémica</b></td>
              <td><b>A-1.</b> Fiebre (&gt; 38 °C) y/o escalofríos.<br><b>A-2.</b> Datos de laboratorio de respuesta inflamatoria: leucocitos &lt; 4.000/mm³ o &gt; 10.000/mm³, y/o PCR ≥ 1 mg/dL.</td>
            </tr>
            <tr>
              <td><b>B. Colestasis</b></td>
              <td><b>B-1.</b> Ictericia (bilirrubina total ≥ 2 mg/dL).<br><b>B-2.</b> Pruebas hepáticas alteradas: FA, GGT, AST o ALT &gt; 1,5 veces el límite superior normal.</td>
            </tr>
            <tr>
              <td><b>C. Imagen</b></td>
              <td><b>C-1.</b> Dilatación biliar.<br><b>C-2.</b> Evidencia de la etiología en imagen (estenosis, litiasis/cálculo, prótesis/stent, etc.).</td>
            </tr>
          </tbody>
        </table>
        <ul>
          <li><b>Diagnóstico sospechado:</b> 1 ítem en <b>A</b> + 1 ítem en <b>B</b> o en <b>C</b>.</li>
          <li><b>Diagnóstico definitivo:</b> 1 ítem en <b>A</b> + 1 ítem en <b>B</b> + 1 ítem en <b>C</b> (también se confirma si hay hallazgos patológicos o quirúrgicos característicos).</li>
        </ul>

        <h3>COLECISTITIS AGUDA — CRITERIOS TOKIO 2018 </h3>
        <table>
          <thead>
            <tr>
              <th>Categoría</th>
              <th>Criterios</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>A. Signos locales de inflamación</b></td>
              <td><b>A-1.</b> Signo de Murphy.<br><b>A-2.</b> Masa, dolor o sensibilidad (defensa) en el cuadrante superior derecho / hipocondrio derecho.</td>
            </tr>
            <tr>
              <td><b>B. Signos sistémicos de inflamación</b></td>
              <td><b>B-1.</b> Fiebre.<br><b>B-2.</b> PCR elevada.<br><b>B-3.</b> Leucocitosis.</td>
            </tr>
            <tr>
              <td><b>C. Hallazgos de imagen</b></td>
              <td><b>C-1.</b> Hallazgos característicos de colecistitis aguda en imagen (engrosamiento parietal vesicular, distensión/alargamiento de la vesícula, líquido pericolecístico, litiasis/barro biliar, signo de Murphy ecográfico).</td>
            </tr>
          </tbody>
        </table>
        <ul>
          <li><b>Diagnóstico sospechado:</b> 1 ítem en <b>A</b> + 1 ítem en <b>B</b>.</li>
          <li><b>Diagnóstico definitivo:</b> 1 ítem en <b>A</b> + 1 ítem en <b>B</b> + 1 ítem en <b>C</b>.</li>
        </ul>
      `
  },

  'cirugia-2': {
    title: 'Nutrición enteral y parenteral',
    html: `
        <h3>NUTRICIÓN ENTERAL Y PARENTERAL</h3>

        <h4>NUTRICIÓN ENTERAL (NE)</h4>
        <h4>1. Definición e indicación</h4>
        <p>Es el aporte de nutrientes directamente al tracto gastrointestinal mediante una sonda. Se indica en pacientes que no cubren sus requerimientos por vía oral pero conservan un tubo digestivo funcional o parcialmente funcional.</p>

        <h4>2. Vías de acceso</h4>
        <p><b>Vías temporales (generalmente menos de 4 a 6 semanas)</b></p>
        <p>Se insertan por vía nasal:</p>
        <ul>
          <li><b>Sonda nasogástrica (SNG):</b> De la nariz al estómago. Es la más fisiológica y sencilla; calibres habituales de 8 a 12 Fr para nutrición.</li>
          <li><b>Sonda nasoduodenal:</b> De la nariz al duodeno. Útil cuando hay intolerancia gástrica; calibres frecuentes de 5 a 12 Fr (preferible 8 Fr para menor irritación y buen paso).</li>
          <li><b>Sonda nasoyeyunal (SNY):</b> De la nariz al yeyuno. Se emplea en pacientes con alto riesgo de broncoaspiración o en pancreatitis con intolerancia gástrica; calibres habituales de 8 a 12 Fr.</li>
        </ul>
        <p><b>Vías permanentes o de larga duración (más de 4 a 6 semanas)</b></p>
        <p>Atraviesan la pared abdominal mediante técnica endoscópica, radiológica o quirúrgica:</p>
        <ul>
          <li><b>Gastrostomía:</b> Acceso directo al estómago (por ejemplo, gastrostomía endoscópica percutánea o PEG). Indicada en disfagias o trastornos neurológicos prolongados; calibres habituales de 12 a 24 Fr.</li>
          <li><b>Yeyunostomía:</b> Acceso directo al yeyuno (quirúrgica, endoscópica o radiológica). De elección tras cirugías mayores del tracto digestivo superior (esófago o estómago) o cuando se requiere alimentación yeyunal prolongada; calibres habituales de 12 a 20 Fr.</li>
        </ul>

        <h4>3. Requerimientos y tipos de fórmulas / suplementos</h4>
        <p>Los requerimientos se calculan de forma individual según <b>edad, peso, estado nutricional previo, nivel de estrés metabólico/actividad y patología de base</b>.</p>
        <p>Las fórmulas y suplementos nutricionales enterales (líquidos o en polvo, usados por sonda o como suplementación oral) se clasifican en cuatro categorías:</p>
        <ol>
          <li><b>Fórmulas poliméricas:</b> Contienen macronutrientes intactos (proteínas enteras, carbohidratos y lípidos). Indicadas en pacientes con capacidad digestiva y absortiva conservada.</li>
          <li><b>Fórmulas peptídicas (oligoméricas/semielementales):</b> Aportan péptidos pequeños y nutrientes de digestión facilitada. Útiles en malabsorción o patología intestinal que limita la digestión de proteínas intactas.</li>
          <li><b>Fórmulas modulares:</b> Aportan un nutriente aislado o concentrado para ajustar la fórmula base:
            <ul>
              <li><b>Módulos proteicos:</b> Proteína aislada (apoyo en cicatrización y altos requerimientos proteicos).</li>
              <li><b>Módulos calóricos:</b> Maltodextrina o triglicéridos de cadena media (MCT) para elevar el aporte energético.</li>
              <li><b>Fibra:</b> Para modular el tránsito intestinal.</li>
              <li><b>Nota:</b> los espesantes se usan para modificar la consistencia de líquidos por vía oral en disfagia; en sonda se eligen fórmulas líquidas compatibles con el diámetro del tubo.</li>
            </ul>
          </li>
          <li><b>Fórmulas especializadas:</b> Adaptadas a condiciones clínicas específicas:
            <ul>
              <li><b>Diabetes / hiperglucemia:</b> Carbohidratos de bajo índice glucémico o digestión lenta, frecuentemente enriquecidas con fibra y grasas monoinsaturadas.</li>
              <li><b>Enfermedad renal o hepática:</b> Composición ajustada en electrolitos, volumen y aporte proteico según estadio y terapia de reemplazo.</li>
              <li><b>Inmunomoduladoras / estrés metabólico:</b> Enriquecidas con inmunonutrientes (como arginina, omega-3 o glutamina) según indicación clínica.</li>
            </ul>
          </li>
        </ol>

        <h4>4. Estudios y monitoreo</h4>
        <ul>
          <li><b>Evaluación nutricional:</b> Historia clínica, peso, talla, índice de masa corporal (IMC), porcentaje de pérdida de peso reciente y tamizaje/valoración nutricional.</li>
          <li><b>Laboratorio:</b> Hemograma, electrolitos (sodio, potasio, cloro, magnesio, fósforo, calcio), glucosa, función renal y hepática, perfil lipídico y proteínas viscerales (como albúmina o prealbúmina, interpretadas junto con la inflamación).</li>
          <li><b>Imagen y función digestiva:</b> Radiografía o tomografía abdominal para verificar posición de sonda o descartar obstrucción/íleo, ecografía abdominal y endoscopia o estudios de motilidad cuando estén indicados.</li>
        </ul>

        <h4>5. Complicaciones y ventajas de la NE</h4>
        <p><b>Complicaciones:</b></p>
        <ul>
          <li><b>Gastrointestinales:</b> Diarrea, distensión abdominal, náuseas, vómitos, estreñimiento o alto residuo gástrico.</li>
          <li><b>Mecánicas:</b> Obstrucción, desplazamiento o salida accidental de la sonda; erosión nasal o peristomal.</li>
          <li><b>Respiratorias:</b> Reflujo y broncoaspiración (riesgo de neumonía aspirativa).</li>
          <li><b>Metabólicas e infecciosas:</b> Desequilibrios electrolíticos, hiperglucemia/hipoglucemia, síndrome de realimentación, infección del sitio de ostomía o contaminación de la fórmula.</li>
        </ul>
        <p><b>Ventajas:</b> Mantiene el trofismo y la función de la barrera mucosa intestinal, suele tener menor costo y menor riesgo de infecciones sistémicas graves o complicaciones hepatobiliares asociadas a la vía venosa que la nutrición parenteral, y permite administración continua o intermitente/en bolos.</p>

        <h4>NUTRICIÓN PARENTERAL (NP)</h4>
        <h4>1. Definición e indicación</h4>
        <p>Es el aporte de nutrientes directamente al torrente sanguíneo por vía intravenosa. Se utiliza cuando el tracto gastrointestinal no es accesible, no es funcional o está contraindicado (por ejemplo, obstrucción intestinal mecánica, íleo prolongado, fístulas de alto débito no abordables por vía enteral, isquemia o resección intestinal extensa). Puede ser <b>total (NPT)</b> o <b>parcial (NPP)</b> como complemento.</p>

        <h4>2. Accesos venosos</h4>
        <ul>
          <li><b>Nutrición parenteral periférica (NPP):</b> Se administra por venas periféricas (por ejemplo, del antebrazo). Limita la osmolaridad de la mezcla y suele reservarse para periodos cortos o soporte parcial.</li>
          <li><b>Nutrición parenteral central (NPC):</b> Se administra en una vena de alto flujo (vena cava superior / unión cavoatrial) mediante catéter venoso central, PICC o sistemas a largo plazo (como catéteres tunelizados o puertos implantables). Permite soluciones más concentradas y soporte prolongado.</li>
        </ul>

        <h4>3. Composición y aditivos</h4>
        <p>La bolsa de NP combina macronutrientes y micronutrientes:</p>
        <ul>
          <li><b>Macronutrientes:</b> Aminoácidos, dextrosa (fuente de carbohidratos) y emulsiones lipídicas.</li>
          <li><b>Electrolitos:</b> Sodio, potasio, cloro, magnesio, calcio y fósforo.</li>
          <li><b>Micronutrientes:</b> Vitaminas (hidrosolubles y liposolubles) y oligoelementos (zinc, cobre, selenio, manganeso, etc.).</li>
          <li><b>Aditivos farmacológicos:</b> Solo deben incorporarse si existe compatibilidad físico-química y estabilidad comprobada (por ejemplo, insulina en protocolos validados); muchos fármacos se pasan por separado.</li>
        </ul>

        <h4>4. Exámenes de control</h4>
        <ul>
          <li><b>Hemograma completo</b> (vigilancia de infección o anemia).</li>
          <li><b>Bioquímica sanguínea:</b> Electrolitos, función renal, transaminasas/bilirrubinas/fosfatasa alcalina y triglicéridos.</li>
          <li><b>Glucemia</b> (control frecuente al inicio y ante cambios de aporte).</li>
          <li><b>Coagulación y gasometría arterial/venosa</b> según el estado clínico del paciente.</li>
          <li><b>Micronutrientes/vitaminas</b> en nutrición prolongada o sospecha de déficit.</li>
        </ul>

        <h4>5. Complicaciones y aspectos favorables</h4>
        <ul>
          <li><b>Complicaciones:</b> Infección asociada al catéter / bacteriemia, trombosis venosa, desequilibrios hidroelectrolíticos, hiperglucemia o hipoglucemia, síndrome de realimentación y enfermedad hepática/colestasis asociada a nutrición parenteral (IFALD) en tratamientos prolongados.</li>
          <li><b>Aspectos favorables:</b> Permite nutrir cuando el tubo digestivo no puede utilizarse, ofrece control preciso de macro y micronutrientes y brinda soporte nutricional sostenido en falla intestinal.</li>
        </ul>

        <h4>VALORES SÉRICOS DE REFERENCIA Y CORRECCIÓN DE ELECTROLITOS / MICRONUTRIENTES</h4>
        <p>Valores séricos de referencia habituales en adultos (pueden variar ligeramente según el laboratorio clínico):</p>
        <table>
          <thead>
            <tr>
              <th>Electrolito</th>
              <th>Valor sérico habitual (adultos)</th>
              <th>Déficit / exceso clínico</th>
              <th>Notas clave en soporte nutricional</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Sodio (Na+)</b></td>
              <td>135 – 145 mEq/L (mmol/L)</td>
              <td>Hiponatremia &lt; 135 mEq/L; Hipernatremia &gt; 145 mEq/L</td>
              <td>Corregir con cautela para evitar cambios osmóticos rápidos; vigilar estado de hidratación.</td>
            </tr>
            <tr>
              <td><b>Potasio (K+)</b></td>
              <td>3.5 – 5.0 mEq/L (mmol/L)</td>
              <td>Hipopotasemia &lt; 3.5 mEq/L; Hiperpotasemia &gt; 5.0 mEq/L</td>
              <td>Riesgo de arritmias e íleo paralítico si está bajo; monitorizar ECG y función renal al reponer.</td>
            </tr>
            <tr>
              <td><b>Cloro (Cl-)</b></td>
              <td>98 – 106 mEq/L (mmol/L)</td>
              <td>Hipocloremia &lt; 98 mEq/L; Hipercloremia &gt; 106 mEq/L</td>
              <td>Suele acompañar alteraciones del sodio y del equilibrio ácido-base (vómitos o succión gástrica).</td>
            </tr>
            <tr>
              <td><b>Bicarbonato (HCO3-)</b></td>
              <td>22 – 26 mEq/L (mmol/L)</td>
              <td>&lt; 22 mEq/L (acidosis metabólica); &gt; 26 mEq/L (alcalosis metabólica)</td>
              <td>En NP se suele usar acetato como precursor para mantener compatibilidad con calcio.</td>
            </tr>
            <tr>
              <td><b>Magnesio (Mg2+)</b></td>
              <td>1.7 – 2.2 mg/dL (0.7 – 1.1 mmol/L)</td>
              <td>Hipomagnesemia &lt; 1.7 mg/dL; Hipermagnesemia &gt; 2.2 mg/dL</td>
              <td>Necesario para la homeostasis celular y para corregir hipopotasemias resistentes.</td>
            </tr>
            <tr>
              <td><b>Fósforo inorgánico (P)</b></td>
              <td>2.5 – 4.5 mg/dL (0.81 – 1.45 mmol/L)</td>
              <td>Hipofosfatemia &lt; 2.5 mg/dL; Hiperfosfatemia &gt; 4.5 mg/dL</td>
              <td>Vigilar de forma estrecha al iniciar nutrición en pacientes desnutridos (riesgo de síndrome de realimentación).</td>
            </tr>
            <tr>
              <td><b>Calcio total (Ca2+)</b></td>
              <td>8.5 – 10.5 mg/dL (2.1 – 2.6 mmol/L)</td>
              <td>Hipocalcemia &lt; 8.5 mg/dL; Hipercalcemia &gt; 10.5 mg/dL</td>
              <td>Ajustar o interpretar con calcio ionizado (1.1 – 1.3 mmol/L o 4.5 – 5.3 mg/dL) si hay hipoalbuminemia o trastornos ácido-base.</td>
            </tr>
          </tbody>
        </table>

        <h4>Detalle de corrección de déficits y micronutrientes clave</h4>
        <ul>
          <li><b>Sodio (hiponatremia &lt; 135 mEq/L):</b> Evaluar volemia y causa (pérdidas gastrointestinales, renales o exceso de agua libre). La reposición con soluciones salinas (como cloruro de sodio) debe ser controlada para evitar cambios osmóticos bruscos; su déficit puede causar debilidad, confusión o síntomas neurológicos.</li>
          <li><b>Potasio (hipopotasemia &lt; 3.5 mEq/L):</b> Pérdidas frecuentes por vía renal, diuréticos, vómitos o drenajes/sondas. Se corrige con sales de potasio monitorizando el ritmo cardíaco y la función renal; el déficit favorece arritmias e íleo paralítico.</li>
          <li><b>Magnesio (hipomagnesemia &lt; 1.7 mg/dL):</b> Asociado a malabsorción, diarrea crónica, desnutrición o fármacos. Se repone (por ejemplo, con sulfato de magnesio) y es indispensable para el buen funcionamiento celular y para facilitar la corrección de la hipopotasemia refractaria.</li>
          <li><b>Fósforo (hipofosfatemia &lt; 2.5 mg/dL):</b> Clave vigilarlo al iniciar soporte nutricional en pacientes desnutridos por el <b>síndrome de realimentación</b> (entrada masiva de fósforo a la célula). El déficit severo puede provocar debilidad muscular, incluida la musculatura respiratoria, y disfunción celular.</li>
          <li><b>Cloro (hipocloremia &lt; 98 mEq/L):</b> Frecuente con vómitos persistentes o aspiración gástrica por pérdida de ácido clorhídrico; suele corregirse con aportes de cloruro (como cloruro de sodio o potasio) según el equilibrio ácido-base.</li>
          <li><b>Bicarbonato (&lt; 22 mEq/L) / acetato:</b> En acidosis metabólica por pérdidas digestivas ricas en bicarbonato (diarrea, fístulas pancreáticas o intestinales), se corrige la causa y el desequilibrio ácido-base; en NP suele emplearse <b>acetato</b> como precursor de bicarbonato para mantener compatibilidad química con el calcio.</li>
          <li><b>Zinc:</b> Importante para la cicatrización de heridas, integridad epitelial y respuesta inmune; pérdidas aumentadas en diarreas crónicas o fístulas.</li>
          <li><b>Cobre:</b> Oligoelemento esencial; su deficiencia puede producir anemia refractaria al hierro y citopenias.</li>
          <li><b>Vitamina K:</b> Necesaria para la síntesis hepática de factores de coagulación (II, VII, IX, X) y prevención de sangrados.</li>
          <li><b>Vitamina C:</b> Participa en la síntesis de colágeno y reparación tisular.</li>
          <li><b>Tiamina (vitamina B1):</b> Fundamental antes o al inicio de la nutrición en pacientes con riesgo de déficit (desnutrición, alcoholismo, vómitos prolongados) para prevenir complicaciones neurológicas como la encefalopatía de Wernicke.</li>
        </ul>
      `
  },

  'cirugia-3': {
    title: 'Heridas',
    html: `
        <h3>Recuento Anatómico</h3>
        <p>Para hablar de heridas o traumatismos, podemos hacer un breve recuento anatómico sobre la piel y sus anexos.</p>
        <p>La piel se define como el órgano más grande del cuerpo y el cual lo cubre por completo. Sirve como escudo protector para el calor, la luz, las lesiones y la infección.</p>
        <p>Además, la piel tiene las siguientes características:</p>
        <ul>
          <li>Regula la temperatura corporal.</li>
          <li>Almacena agua y grasa.</li>
          <li>Es un órgano sensorial.</li>
          <li>Evita la pérdida de agua.</li>
          <li>Evita el ingreso de bacterias</li>
          <li>Actúa como una barrera entre el organismo y el entorno.</li>
          <li>Cuando se la expone al sol, ayuda a producir vitamina D.</li>
        </ul>
        <p>La piel se compone propiamente de 3 capas: Epidermis (más externa), dermis (Capa media) y la hipodermis o tejido subcutáneo(capa más profunda). Cada una de estas tiene distintas funciones como:</p>
        <p><b>Epidermis:</b> capa externa de la piel. Se compone de 2 tipos principales de células:</p>
        <ul>
          <li><b>Queratinocitos:</b> componen alrededor del 90 % de la epidermis y son los que le dan su estructura y su función de barrera.</li>
          <li><b>Melanocitos:</b> están en la base de la epidermis y producen melanina, que le da color a la piel.</li>
        </ul>
        <p><b>Dermis:</b> capa intermedia de la piel. Contiene:</p>
        <ul>
          <li><b>Vasos sanguíneos y vasos linfáticos.</b></li>
          <li><b>Folículos pilosos, glándulas sudoríparas y glándulas sebáceas.</b></li>
          <li><b>Fibras de colágeno y fibroblastos.</b></li>
          <li><b>Nervios</b> (contiene los receptores del tacto y del dolor).</li>
        </ul>
        <p>El colágeno es una proteína que mantiene unida la dermis, aportándole flexibilidad y fuerza a la piel.</p>
        <p><b>Hipodermis / tejido subcutáneo:</b> capa más profunda de la piel. Consiste en una red de colágeno y células grasas. Actúa como amortiguador para ayudar a conservar el calor corporal y proteger al cuerpo contra lesiones.</p>

        <h3>Fascias y Músculos</h3>
        <p>Una vez pasada la piel, encontramos las estructuras que dan forma y movimiento a:</p>
        <p><b>Fascia superficial:</b> Es una membrana delgada de tejido conectivo justo debajo de la grasa. Está ubicada inmediatamente por debajo de la piel y consta de tejido conectivo . En la pared abdominal anterior, por arriba del ombligo , es parecida y contínua a la fascia superficial del cuerpo y está formada principalmente de una capa. Sin embargo, por debajo del ombligo, se divide en dos capas:</p>
        <ul>
          <li><b>La fascia superficial de Camper:</b> una capa gruesa de grasa que puede tener un grado variable de espesor. Por ejemplo, está aumentada en individuos obesos y muy disminuida en personas con baja grasa corporal.</li>
          <li><b>La fascia de Scarpa:</b> una capa membranosa más delgada y densa que cubre la capa muscular de la pared abdominal. Está firmemente unida a la línea alba y la sínfisis del pubis y se fusiona con la fascia lata (fascia profunda del muslo) justo por debajo del ligamento inguinal.</li>
        </ul>
        <p>En hombres, la fascia de Camper continúa sobre el pene y se mezcla con la fascia de Scarpa para formar la fascia superficial del pene. Esta última se extiende hacia el escroto, donde contiene fibras de músculo liso y se convierte en el dartos . La fascia de Scarpa continúa hacia el periné para formar su fascia superficial, llamada: fascia de Colles . En mujeres se continúa con los labios mayores y el periné anterior</p>
        <p><b>Fascia profunda:</b> es un tejido conectivo denso y organizado, situado en la profundidad de la piel y el tejido subcutáneo. Rodea músculos, vísceras y estructuras relacionadas (ej: fascia lata). Un tipo de fascia profunda es la aponeurosis que rodea los músculos en forma de una lámina de tejido fibroso de color blanco perla. Dependiendo de su ubicación, existen varios tipos de fascia profunda dentro de los cuales podemos encontrar los siguientes:</p>
        <ul>
          <li>~Fascia muscular</li>
          <li>~Fascia cavitaria</li>
        </ul>
        <p><b>Membrana serosa:</b> antes de tocar el órgano, hay una última "envoltura" de seguridad (la "bolsa" que recubre las cavidades internas), constituida por dos capas:</p>
        <p><b>Capa parietal:</b> la que está pegada a la "pared" interna de los músculos.</p>
        <p><b>Capa visceral:</b> la que está pegada directamente a la superficie del "órgano".</p>
        <p><b>Ejemplo en el abdomen (peritoneo):</b> es la membrana más grande del cuerpo. El peritoneo parietal es extremadamente sensible al dolor; si un órgano se infecta (como el apéndice), el peritoneo se inflama, causando un dolor agudo que avisa al médico que hay una emergencia.</p>
        <ul>
          <li><b>Peritoneo parietal:</b> capa más externa adherida a las paredes de la cavidad abdominal y pélvica. Es muy sensible al dolor, la presión y la temperatura, ya que comparte la misma inervación que la piel y los músculos que lo cubren (nervios frénicos y espinales).</li>
          <li><b>Peritoneo visceral:</b> capa interna que envuelve directamente a los órganos (vísceras), como el estómago, el hígado y el bazo. A diferencia del parietal, es insensible al tacto o corte; solo responde al estiramiento o irritación química, generando un dolor más vago y difícil de localizar.</li>
        </ul>

        <h3>Definición de «Traumatismo» y «Herida»</h3>
        <p><b>Traumatismo:</b> comprende todas aquellas lesiones de los tejidos o de un órgano producidas por una acción violenta externa al organismo, ya sea de naturaleza mecánica, química, nuclear, térmica o eléctrica.</p>
        <p><b>Herida:</b> es cualquier daño físico que resulta en la ruptura de la integridad de los tejidos. Este daño puede involucrar únicamente la epidermis, o extenderse a capas más profundas como la dermis, tejidos musculares, vasos sanguíneos, nervios o incluso órganos internos.</p>

        <h3>Clasificación de Heridas</h3>
        <p><b>Abiertas o cerradas:</b></p>
        <ul>
          <li><b>Abiertas:</b> se observa la separación de los tejidos blandos; tienden a infectarse rápidamente si no tienen un cuidado adecuado.</li>
          <li><b>Cerradas:</b> heridas en las cuales supuestamente no hay lesión externa evidente, pero en realidad la sangre se acumula por debajo de la piel, en cavidades o vísceras.</li>
        </ul>
        <p><b>Simples o complejas:</b></p>
        <ul>
          <li><b>Simples:</b> afectan la piel, sin tocar o comprometer órganos importantes (ej.: raspones, rasguños o arañazos).</li>
          <li><b>Complejas:</b> heridas extensas y profundas con hemorragia abundante; generalmente hay lesiones en músculos, nervios, vasos sanguíneos, órganos internos y puede haber perforación.</li>
        </ul>
        <p><b>Según su causa:</b></p>
        <ul>
          <li><b>Contusas:</b> pérdida de continuidad de la piel producida por un traumatismo con un objeto no cortante.</li>
          <li><b>Cortantes:</b> también conocida como laceración; es una rotura o abertura de la piel. Puede ser lisa, mellada o profunda; afecta músculos, articulaciones, nervios y puede afectar a los huesos.</li>
          <li><b>Contuso-cortante:</b> consecuencia del impacto violento de un objeto consistente; son heridas con bordes irregulares que provocan heridas sangrantes en tejidos internos.</li>
          <li><b>Punzante:</b> producidas por un impacto violento con un objeto punzante (cuchillos, machetes, destornilladores, etc.); suelen ser de pequeño tamaño pero provocan un gran daño notorio en tejidos internos.</li>
          <li><b>Avulsión, arrancamiento o amputación:</b> se rasga y desprende el tejido de la víctima; el sangrado es abundante.</li>
          <li><b>En colgajo:</b> presentan un fragmento de piel unido al resto por un solo punto.</li>
          <li><b>Abrasivas o erosivas:</b> múltiples áreas sin epidermis pero con las demás capas de la piel conservadas.</li>
          <li><b>Quemaduras:</b> lesión o herida de los tejidos orgánicos producida por la acción del fuego y el calor, por contacto con determinados productos químicos cáusticos o corrosivos, por electricidad, radiación o fricción.</li>
        </ul>
        <p><b>Según su mecanismo de acción:</b></p>
        <ul>
          <li><b>Arma blanca:</b> forma específica de traumatismo penetrante de la piel que resulta de un cuchillo u objeto puntiagudo similar; suelen tener más profundidad que diámetro.</li>
          <li><b>Armas de fuego:</b> traumatismo ocasionado por un disparo (pistolas, revólveres, ametralladoras, etc.). Suelen crear un orificio de entrada y uno de salida:
            <ul>
              <li><b>Orificio de entrada:</b> por lo general único, pequeño (depende del arma), con halo de Fisch.</li>
              <li><b>Orificio de salida:</b> más grande, bordes irregulares, sin halo de Fisch.</li>
            </ul>
          </li>
          <li><b>Objetos contusos:</b> depende de la naturaleza del objeto o instrumento, fuerza, ángulo de impacto, movilidad del cuerpo y físico del paciente.</li>
          <li><b>Mordedura humana o animal:</b> causadas por mordedura intencional o animal; puede ocasionar desgarro de la piel, hematoma o herida por punción.</li>
          <li><b>Agentes químicos o térmicos:</b> implica daño o destrucción de la piel por agentes químicos, electricidad, energía ionizante o combinación de ellos.</li>
        </ul>
        <p><b>Según su estado bacteriológico:</b></p>
        <ul>
          <li><b>Herida limpia:</b> sin inflamación o contaminación; sin penetración de los sistemas respiratorio, cardiovascular, genitourinario o digestivo; suelen cicatrizar mucho más rápido.</li>
          <li><b>Heridas limpias contaminadas:</b> con al menos 2/6 horas de evolución; incisiones quirúrgicas que acceden intencionalmente a un tracto natural (digestivo, respiratorio o urinario/genital) sin infección ni derrame significativo de contenido (ej.: apendicectomías o colecistectomías), con riesgo de infección del 5–15 % por la flora habitual.</li>
          <li><b>Heridas contaminadas:</b> invadidas por bacterias u otros microbios, con riesgo de infección, manifestándose con enrojecimiento, hinchazón, calor, mal olor y pus; suelen tener entre 6/8 horas de evolución y posibilidad de infección del 10 al 15 %.</li>
          <li><b>Herida sucia/infectada:</b> cualquier herida con presencia de pus o de bacterias gram positivas o gram negativas; suelen tener mal cuidado de limpieza, aumentando el riesgo de infección a mayor del 25 %.</li>
        </ul>

        <h3>Respuesta metabolica al trauma</h3>
        <p>El libro Porth de fisiopatología lo describe como un esfuerzo complejo y Coordinado del organismo para sobrevivir a una agresión, mantener la perfusión de órganos vitales y reparar los tejidos dañados. Esta respuesta es principalmente neuroendocrina, metabólica e inmunológica. Cuttiberson en 1942 lo desenbio como un estrés metabólico que desencadena una respuesta inicial para:</p>
        <ul>
          <li>Conservar energía</li>
          <li>modular el sistema inmunológico</li>
          <li>Retrasar el anabolismo</li>
        </ul>
        <p><b>Fases</b></p>
        <ul>
          <li><b>Fase Hipodinámica (24-48h)</b>
            <ul>
              <li>Disminuye el gasto cardiaco</li>
              <li>Disminuye el transporte de oxígeno</li>
              <li>Aumenta la producción y liberación Glucosa sérica, lactato y liberación de ácidos grasos.</li>
              <li>Disminuye la temperatura corporal</li>
              <li>Se desencadena la resistencia a la insulina</li>
              <li>Aumenta la liberación de catecolaminas lo que concluye en una vasoconstricción</li>
            </ul>
          </li>
          <li><b>Respuesta flow o hiperdinámica ( de inicio temprano durando aproximadamente 5 días)</b>
            <ul>
              <li>Utilización de sustratos mixtos aminoácidos y ácidos grasos.</li>
              <li>Aumenta el gasto energético</li>
              <li>Aumenta el consumo de oxígeno</li>
            </ul>
          </li>
          <li><b>Fase de reparación</b>
            <ul>
              <li>Restauración tisular</li>
            </ul>
          </li>
        </ul>

        <h3>Alteraciones hormonales y mediadores de la respuesta al trauma</h3>
        <p>Tras la lesión, se produce una descarga neuroendocrina e inflamatoria caracterizada por aumento en la secreción de catecolaminas (adrenalina y noradrenalina) que elevan la frecuencia cardíaca, inducen vasoconstricción y activan el SRAA con retención de líquidos, hipercortisolismo transitorio (con elevación marcada en las primeras horas/alrededor de las 14 horas) y aumento temprano de hormona del crecimiento (con movilización de sustratos lipídicos y proteólisis/catabolismo).</p>
        <p>Se desencadena resistencia periférica a la insulina, favoreciendo la gluconeogénesis y el empleo de aminoácidos, ácidos grasos y glicerol, con implicaciones pronósticas si la desregulación metabólica es severa o persistente. De forma paralela, se liberan eicosanoides (prostaglandinas, prostaciclinas, tromboxanos y leucotrienos) que participan en el tono vascular, la agregación plaquetaria y la migración leucocitaria en el tejido lesionado.</p>

        <h3>Respuesta inmunológica al trauma</h3>
        <p>El daño tisular libera DAMPs (patrones moleculares asociados al daño) que activan el sistema inmunitario y desencadenan una cascada de citocinas encabezada por IL-1, TNF-alpha e IL-6, implicadas en la fiebre postraumática. La IL-6 estimula la síntesis hepática de proteínas de fase aguda, como el fibrinógeno y la proteína C reactiva. Cuando se produce una respuesta proinflamatoria sistémica exagerada, la activación inflamatoria generalizada puede causar lesión en órganos distantes (como pulmón o riñón) y evolucionar hacia fallo multiorgánico.</p>
        <p>De manera compensatoria, se activa una respuesta antiinflamatoria en la que interviene IL-10 orientada a moderar el proceso inflamatorio y proteger los tejidos sanos, aunque un desequilibrio o exceso prolongado de esta vía puede favorecer susceptibilidad a infecciones.</p>

        <h3>Cicatrización</h3>
        <p>La cicatrización es un proceso biológico encaminado a la reparación correcta de las heridas, por medio de reacciones e interacciones celulares, cuya proliferación y diferenciación está mediada por citoquinas liberadas al medio extracelular.</p>
        <p><b>Fases de la cicatrización:</b></p>
        <ul>
          <li><b>Hemostasia - inflamación:</b> en la fase de hemostasia, el sangrado provoca limpieza mecánica arrastrando microorganismos, con vasoconstricción local (región dañada taponada por coágulos), vasodilatación con aumento de permeabilidad capilar (salida de leucocitos, plaquetas y plasma al espacio intersticial generando edema), formación del tapón plaquetario (adhesión, activación/secreción y agregación) y coagulación sanguínea. El daño tisular dispara la respuesta inflamatoria (neutrófilos, macrófagos y linfocitos), iniciando la descontaminación y limpieza (auto desbridamiento). Clínicamente se observa tejido amarillo o enrojecido edematoso.</li>
          <li><b>Fase proliferativa o de granulación:</b> formación de nuevos vasos sanguíneos (angiogénesis) para aporte de oxígeno y nutrientes, liberación de factores de crecimiento, aumento de la síntesis de colágeno y recubrimiento por tejido de granulación desde los bordes hacia el interior para rellenar el defecto y preparar la epitelización. Clínicamente se observa tejido carnoso, rosado/rojo, hiperémico, húmedo y brillante.</li>
          <li><b>Fase de maduración o epitelización:</b> células de glándulas y folículos pilosos participan en la epitelización aproximando progresivamente los bordes para formar la epidermis; ocurre contracción de la herida y reorganización/remodelación de las fibras de colágeno. El tejido epitelial es brillante y de color rosa perla.</li>
        </ul>
        <p><b>Factores que influyen en la cicatrización:</b></p>
        <ul>
          <li><b>Herida demasiado seca o demasiado húmeda:</b> usar apósitos con absorción adecuada y proteger piel perilesional con productos barrera (crema o spray). El exceso de humedad produce maceración (piel reblandecida, blanquecina y frágil).</li>
          <li><b>Falta de circulación:</b> evitar vendajes muy compresivos, favorecer ejercicio físico cuando sea posible y desaconsejar fumar.</li>
          <li><b>Bajada de temperatura en la herida:</b> atemperar el agua de higiene y realizar cambios de apósito rápidos en ambiente cálido.</li>
          <li><b>Hipergranulación:</b> crecimiento exagerado de tejido nuevo (excrecencias rosado-rojizas brillantes con tendencia al sangrado); tratar infecciones precozmente, manejar humedad y consultar valoración médica (p. ej., corticoide tópico si procede).</li>
          <li><b>No aplicar sustancias tóxicas para las células en crecimiento:</b> evitar uso rutinario o prolongado de antisépticos, antibióticos o corticoides tópicos salvo indicación y tiempo pautados.</li>
          <li><b>Apósitos enganchados a la herida:</b> retirarlos humedeciendo bien con agua cuando sea posible.</li>
          <li><b>Zona de la herida:</b> zonas expuestas a golpes, articulares o sometidas a presión/fricción tienen mayor riesgo de cicatrización complicada.</li>
          <li><b>Déficits nutricionales:</b> aporte insuficiente de proteínas y vitaminas dificulta la cicatrización; valorar suplementación nutricional bajo indicación médica.</li>
        </ul>

        <h4>Principales Tratamientos para las Heridas — Acrónimo T.I.M.E</h4>
        <h4>El acrónimo <b>T.I.M.E</b> es un esquema ordenado (no estrictamente lineal) para valorar qué necesita la herida en cada momento:</h4>
        <ul>
          <li><b>(T)issue / tejido (control del tejido no viable):</b> el tejido no viable (placa necrótica seca y dura, o esfacelo/fibrina húmedo y blando de tonalidad blanquecina, gris o amarillenta) dificulta la cicatrización. El lavado es el primer paso; si quedan restos, se requiere desbridamiento. Las costras (frecuentes en zonas expuestas como nariz u orejas) pueden ablandarse con humectantes (como vaselina), hidrogel o desbridamiento autolítico, sin arrancarlas a la fuerza (recortando solo porciones ya desprendidas).</li>
          <li><b>(I)nfection / infección (control de la inflamación y la infección):</b> debe ser valorada por el equipo médico; antes de fármacos existen soluciones descontaminantes/desinfectantes como polihexanida o hipoclorito de sodio.
            <ul>
              <li><b>Cremas:</b> no se recomienda uso rutinario de cremas antibióticas por efecto local limitado, alergias y resistencias; se mencionan ejemplos como Aquaphor (regeneración cutánea), Protosulfil (sulfadiazina de plata como antimicrobiano, en crema o polvo) y Nanoskin Soft Gel (hidratación y prevención de infecciones).</li>
              <li><b>Apósitos:</b> apósitos antimicrobianos (como los que contienen plata) reducen la carga bacteriana sin ser antibióticos específicos para un solo microorganismo.</li>
              <li><b>Soluciones o geles:</b> emplear soluciones/geles aptos para heridas abiertas, ya que algunos antisépticos comunes (como clorhexidina o povidona yodada) pueden resultar nocivos si se aplican directa y repetidamente sobre heridas abiertas.</li>
            </ul>
          </li>
          <li><b>(M)oisture / humedad (control del exudado y desequilibrio de humedad):</b> mantener ambiente húmedo sin exceso que dañe bordes; elegir apósitos acordes al exudado y espaciar cambios cuando corresponda. En heridas muy exudativas pueden emplearse apósitos súper absorbentes sobre un apósito primario no adhesivo.</li>
          <li><b>(E)dge / borde (valoración y estimulación de los bordes):</b> bordes no engrosados, no inflamados ni macerados, nivelados a la misma altura que el lecho de la herida (ni alzados ni deprimidos) para favorecer la migración epitelial desde la periferia al centro.</li>
        </ul>

        <h4>Tipos de Apósitos</h4>
        <ol>
          <li><b>Apósitos de hidrocoloide:</b> en quemaduras, heridas exudativas, heridas necróticas, úlceras venosas, etc. Parches no transpirables autoadhesivos, flexibles y cómodos; generan condiciones de humedad favorables para la cicatrización.</li>
          <li><b>Apósitos de hidrogel:</b> maximizan comodidad, reducen el dolor con efecto refrescante, ayudan en heridas/quemaduras y combaten infecciones.</li>
          <li><b>Apósitos de alginato:</b> en úlceras venosas, heridas con tunelización y exudado abundante; absorben exceso de exudado formando gel y son biodegradables (se sugiere cambiar al menos cada dos días según exudado).</li>
          <li><b>Apósito de colágeno:</b> en heridas crónicas, lesiones por presión, sitios de trasplante, heridas quirúrgicas, úlceras, quemaduras o superficies amplias; favorecen el crecimiento celular.</li>
          <li><b>Apósitos de espuma:</b> absorben exceso de exudado en distintos grados de gravedad creando un entorno que facilita la curación.</li>
          <li><b>Apósitos transparentes:</b> película transparente que permite vigilar signos de infección; usados en incisiones quirúrgicas, sitios de catéter intravenoso, quemaduras y úlceras.</li>
          <li><b>Apósitos de tela y gasa:</b> de los más usados y económicos; para proteger heridas abiertas o piel lesionada en heridas leves (rasguños, cortes o zonas delicadas).</li>
          <li><b>Apósitos antimicrobianos:</b> previenen y tratan infecciones controlando carga bacteriana; conviene conocer sus propiedades y cuándo iniciar o suspender.</li>
        </ol>

        <h4>Tipos de Material de Sutura y Drenaje</h4>
        <h4>Materiales de sutura y cierre:</h4>
        <ul>
          <li><b>Hilos:</b> para suturas y ligaduras manuales; varían en grosor desde varios ceros (más finos) hasta 0, 1, 2 (más gruesos).</li>
          <li><b>Suturas mecánicas:</b> grapadoras con corte o grapado de tejido; las más utilizadas mencionadas son <b>T.A.</b> (<i>Thoracic abdominal</i>), <b>G.I.A.</b> (<i>Gastrointestinal anastomosis</i>) y <b>E.E.A.</b> (<i>End to end anastomosis</i>).</li>
          <li><b>Ligaduras mecánicas:</b> clip y hemoclip para hemostasia.</li>
          <li><b>Grapas de titanio:</b> fáciles de usar, poca reacción local, cada vez más empleadas en suturas dérmicas.</li>
          <li><b>Esparadrapos quirúrgicos:</b> tipo <i>Steri-Strip</i>, para laceraciones lineales y evitar tensión en la herida.</li>
          <li><b>Colas y adhesivos tisulares:</b> derivados del cianoacrilato; de uso limitado para suturar heridas.</li>
        </ul>

        <p><b>Hilos de sutura:</b> El grosor se mide con sistema numérico: a mayor número de ceros, menor diámetro; se usa el grosor mínimo que asuma la tensión adecuada.</p>
        <ul>
          <li><b>Por su origen:</b>
            <ul>
              <li><b>Naturales:</b> origen animal (seda), vegetal (lino, algodón), mineral (acero, titanio).</li>
              <li><b>Sintéticos:</b> poliamida, polietileno, etc.</li>
            </ul>
          </li>
          <li><b>Por su permanencia en el organismo:</b>
            <ul>
              <li><b>Reabsorbibles:</b> ácido poliglicólico, poliglactina 910, etc.</li>
              <li><b>No reabsorbibles:</b> seda, lino, poliamidas, poliésteres, polipropileno, polietileno.</li>
            </ul>
          </li>
        </ul>

        <table>
          <thead>
            <tr>
              <th>Sutura absorbible</th>
              <th>Origen / composición</th>
              <th>Acabado habitual</th>
              <th>Tiempo de absorción aprox.</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Catgut simple</b></td>
              <td>Natural (colágeno purificado de submucosa intestinal/serosa)</td>
              <td>Multifilamento</td>
              <td>~70 días</td>
            </tr>
            <tr>
              <td><b>Catgut crómico</b></td>
              <td>Natural (colágeno tratado con sales de cromo)</td>
              <td>Multifilamento</td>
              <td>~90 días</td>
            </tr>
            <tr>
              <td><b>Ácido poliglicólico</b></td>
              <td>Sintético</td>
              <td>Trenzado / multifilamento</td>
              <td>~60–90 días</td>
            </tr>
            <tr>
              <td><b>Poliglactina 910 (Vicryl®)</b></td>
              <td>Sintético</td>
              <td>Trenzado / multifilamento</td>
              <td>~56–70 días</td>
            </tr>
            <tr>
              <td><b>Poliglecaprona 25 (Monocryl®)</b></td>
              <td>Sintético</td>
              <td>Monofilamento</td>
              <td>~90–120 días</td>
            </tr>
            <tr>
              <td><b>Polidioxanona (PDO / PDS®)</b></td>
              <td>Sintético</td>
              <td>Monofilamento</td>
              <td>~180–210 días</td>
            </tr>
            <tr>
              <td><b>Poligluconato (Maxon®)</b></td>
              <td>Sintético</td>
              <td>Monofilamento</td>
              <td>~180 días</td>
            </tr>
          </tbody>
        </table>

        <ul>
          <li><b>Por su acabado:</b> mono o multifilamento.</li>
          <li><b>Por su estructura:</b>
            <ul>
              <li><b>Traumáticos:</b> hay que enhebrar la aguja con el hilo (prácticamente ya no se utilizan).</li>
              <li><b>Atraumáticos:</b> la aguja viene incorporada al hilo.</li>
            </ul>
          </li>
        </ul>

        <p><b>Agujas</b></p>
        <p><b>Por tipo de punta:</b></p>
        <ul>
          <li><b>Cortante (triangular):</b> tres filos, para tejidos resistentes como piel, aponeurosis y músculo.</li>
          <li><b>Cónica / redonda (<i>round</i>):</b> cuerpo redondo que se afina, menos traumática, para tejidos blandos (vasos, intestino, peritoneo).</li>
          <li><b>Roma (<i>blunt</i>):</b> sin filo, separa tejidos sin pincharlos, para órganos friables (hígado, bazo).</li>
          <li><b>Tapercut:</b> combinación de punta triangular y cuerpo cónico, para tejidos resistentes pero frágiles.</li>
          <li><b>Diamante:</b> similar a triangular pero con cuatro aristas, para tejidos muy duros.</li>
        </ul>
        <p><b>Por curvatura:</b></p>
        <ul>
          <li><b>Recta:</b> para piel o cavidades poco profundas.</li>
          <li><b>Curvas (1/4, 3/8, 1/2, 5/8 círculo):</b> según acceso; 3/8 y 1/2 son las más comunes en la mayoría de tejidos.</li>
        </ul>
        <p><b>Por ojo:</b></p>
        <ul>
          <li><b>Con ojo (traumática):</b> tienen ojal y se suministran sin hilo; el calibre hilo-aguja difiere y causa más trauma.</li>
          <li><b>Sin ojo (atraumática):</b> hilo unido a la aguja, calibre uniforme y menor trauma tisular.</li>
        </ul>

        <p><b>Drenajes:</b></p>
        <ul>
          <li><b>Capilar (pasivo):</b> drenaje tipo dedo de guante o de gasa (tira o gasa enrollada colocada en la herida que actúa por capilaridad facilitando el drenaje de secreciones).</li>
          <li><b>Activo:</b>
            <ul>
              <li><b>Drenaje de Jackson-Pratt:</b> drenaje activo aspirativo; catéter de silicona blanco aplastado al inicio y circular al final, conectable a vacío de baja presión tipo pera o vacío tipo Redón.</li>
              <li><b>Drenaje de Redón:</b> sistema de drenaje activo constituido por tubo flexible con múltiples perforaciones en el extremo colocado en el área a drenar, acoplado herméticamente a una alargadera hacia un recipiente colector al vacío.</li>
            </ul>
          </li>
          <li><b>Drenaje de Penrose:</b> tubo de caucho aplanado y delgado, disponible en distintos grosores y longitudes.</li>
          <li><b>Drenaje de Kehr:</b> tubo blando en forma de T, usado en cirugía biliar; actúa por gravedad conectado a un sistema cerrado y estéril colocado por debajo del nivel del paciente.</li>
        </ul>

        <h4>Complicaciones de las Heridas y Heridas Postoperatorias</h4>
        <p><b>Infección:</b> crecimiento bacteriano que causa enrojecimiento, inflamación, calor, dolor, secreción purulenta (amarilla/verde) y mal olor; puede extenderse a tejidos profundos o huesos (osteomielitis).</p>
        <p><b>Dehiscencia:</b> apertura total o parcial de una herida suturada, a menudo por infección o mala técnica.</p>
        <p><b>Seroma:</b> acumulación de líquido claro (suero, linfa) que forma una cavidad, causando hinchazón y calor.</p>
        <p><b>Hematoma:</b> acumulación de sangre que forma una masa morada y dolorosa, que puede drenar sangre oscura.</p>
        <p><b>Cicatrización anómala:</b> formación de cicatrices elevadas (<b>hipertróficas</b>) o <b>queloides</b> (que se extienden más allá de la herida original), o cicatrices dolorosas.</p>
      `
  },

  'cirugia-4': {
    title: 'Tema 4: Infecciones en Cirugía y Shock',
    html: `
        <h3>INFECCIONES EN CIRUGÍA, SIRS Y SHOCK</h3>

        <h4>1. Definición de infección y clasificación</h4>

        <p>Según el Sabiston, la <b>infección</b> se define como la entrada, el crecimiento y la proliferación de microorganismos en los tejidos del huésped, fenómeno que desencadena una respuesta inflamatoria local o sistémica acompañada de invasión tisular y daño celular.</p>

        <p>Es fundamental distinguir este proceso de la <b>contaminación</b>, que corresponde a la presencia transitoria de bacterias sin reacción tisular del huésped, y de la <b>colonización</b>, que implica la presencia de flora microbiana sin invasión de los tejidos ni manifestación clínica.</p>

        <p>Los procesos infecciosos se dividen según su etiología y comportamiento clínico en dos grandes categorías:</p>

        <ul>
          <li><b>Infecciones inespecíficas (polimicrobianas):</b> Constituyen la mayoría de las infecciones en cirugía. No dependen de un único agente causal exclusivo, sino de flora mixta compuesta por microorganismos aerobios y anaerobios. Generan una respuesta inflamatoria estereotipada con formación de pus, abscesos o flemones, como ocurre en la apendicitis aguda, la peritonitis secundaria a perforación de víscera hueca y la celulitis.</li>

          <li><b>Infecciones específicas (monomicrobianas):</b> Son provocadas por un microorganismo particular capaz de originar un cuadro clínico, histopatológico o toxigénico característico y predecible, que exige esquemas terapéuticos dirigidos. Entre sus principales exponentes destacan el tétanos (<i>Clostridium tetani</i>), la tuberculosis (<i>Mycobacterium tuberculosis</i>), la gangrena gaseosa (<i>Clostridium perfringens</i>) y la actinomicosis.</li>
        </ul>

        <h4>Agentes etiológicos más frecuentes en el sitio quirúrgico</h4>

        <ul>
          <li><b><i>Staphylococcus aureus</i>:</b> Ocupa el primer lugar; se origina habitualmente en la piel del propio paciente y predomina en cirugía cardíaca, ortopédica y de partes blandas.</li>

          <li><b>Estafilococos coagulasa negativos:</b> Se asocian con frecuencia a implantes y dispositivos médicos.</li>

          <li><b><i>Escherichia coli</i> y <i>Enterococcus</i> spp.:</b> Predominan tras intervenciones gastrointestinales, abdominales y del tracto urinario.</li>

          <li><b><i>Pseudomonas aeruginosa</i>:</b> Suele vincularse a heridas crónicas, quemaduras y dispositivos invasivos.</li>

          <li><b><i>Streptococcus pyogenes</i> (grupo A):</b> Destaca como agente de infecciones cutáneas y de tejidos blandos, incluyendo erisipela, celulitis e infecciones necrosantes.</li>
        </ul>

        <h4>2. Lesiones inflamatorias, infecciones de tejidos blandos y enfoque diagnóstico-terapéutico</h4>

        <p>La <b>inflamación</b> representa la respuesta biológica del tejido vascularizado frente a una agresión química, física o biológica, mediada por sustancias vasoactivas que inducen vasodilatación y aumento de la permeabilidad capilar.</p>

        <p>Su expresión clínica clásica comprende los cuatro signos descritos por Aulo Cornelio Celso —<b>rubor</b> por hiperemia local, <b>tumor</b> por edema y exudado celular, <b>calor</b> por incremento del flujo sanguíneo y del metabolismo local, y <b>dolor</b> por estimulación nociceptiva y distensión tisular—, a los cuales se añade la <b>pérdida de función</b> (<i>functio laesa</i>), atribuida a Galeno.</p>

        <ul>
          <li><b>Absceso vs. flegmón:</b> El <b>absceso</b> es una colección localizada y bien delimitada de material purulento rodeada por una cápsula o tejido inflamatorio, cuya exploración física evidencia fluctuación. En contraste, el <b>flegmón</b> es una inflamación purulenta difusa, sin límites definidos ni colección focal, que se disemina progresivamente a través de los planos tisulares, especialmente en el tejido celular subcutáneo.</li>

          <li><b>Furúnculo y ántrax (carbunco):</b> El <b>furúnculo</b> consiste en la infección profunda de un folículo piloso que evoluciona hacia un pequeño absceso cutáneo. Cuando varios furúnculos confluyen y se comunican mediante trayectos sinusales subcutáneos, conforman un <b>ántrax</b>, lesión característica de pacientes con diabetes mellitus u otras alteraciones inmunológicas.</li>

          <li><b>Gangrena gaseosa:</b> Es una infección necrosante rápidamente progresiva causada principalmente por <i>Clostridium perfringens</i>. Cursa con mionecrosis, producción de gas en los tejidos detectada como crepitación y toxicidad sistémica grave, constituyendo una emergencia quirúrgica absoluta.</li>
        </ul>

        <p>El desarrollo de cualquier infección quirúrgica responde al equilibrio clásico entre el <b>inóculo bacteriano y su virulencia</b> frente a la <b>capacidad de defensa del huésped</b> (<i>Infección = [Inóculo × Virulencia] ÷ Defensas del huésped</i>).</p>

        <ul>
          <li><b>Factores predisponentes sistémicos:</b> Diabetes mellitus (alteración de la quimiotaxis y fagocitosis neutrofílica), inmunosupresión por esteroides, quimioterapia o infección por VIH, desnutrición proteico-calórica severa, edades extremas de la vida y tabaquismo por su efecto vasoconstrictor e hipoxemiante.</li>

          <li><b>Factores predisponentes locales:</b> Isquemia tisular, presencia de cuerpos extraños (suturas, mallas, prótesis o drenajes) y espacios muertos con acumulación de suero o sangre que actúan como medios de cultivo.</li>
        </ul>

        <p>El <b>diagnóstico</b> integra la historia clínica, el examen físico y estudios complementarios. En el laboratorio se evalúan el hemograma con desviación a la izquierda, la proteína C reactiva (PCR) y la procalcitonina como indicador de gravedad. Siempre que la estabilidad hemodinámica del paciente lo permita, deben obtenerse muestras para tinción de Gram y cultivos antes de iniciar antibióticos.</p>

        <p>Los estudios de imagen, como la ecografía y la tomografía computarizada (TC), permiten localizar colecciones profundas o detectar gas en tejidos blandos.</p>

        <p>El <b>tratamiento</b> se sustenta en tres pilares: el <b>control del foco</b>, la <b>antibioticoterapia</b> (inicialmente empírica según flora probable y luego ajustada al antibiograma en cursos cortos tras controlar el foco) y el <b>soporte sistémico</b> mediante reposición hídrica, oxigenación adecuada y control glucémico estricto por debajo de <b>180 mg/dL</b>.</p>

        <h4>3. Infección del Sitio Quirúrgico (ISQ)</h4>

        <p>De acuerdo con los criterios de los <i>Centers for Disease Control and Prevention</i> (CDC) adoptados por Sabiston, las infecciones del sitio quirúrgico son aquellas que aparecen dentro de los primeros <b>30 días</b> posteriores a una intervención, o dentro de los <b>90 días a un año</b> en procedimientos específicos que involucran prótesis o implantes. Se clasifican según su profundidad anatómica en tres niveles:</p>

        <table>
          <thead>
            <tr>
              <th>Tipo de ISQ</th>
              <th>Localización anatómica</th>
              <th>Manifestaciones clínicas principales</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Incisional superficial</b></td>
              <td>Piel y tejido celular subcutáneo</td>
              <td>Dolor, eritema, calor, edema local o drenaje purulento superficial</td>
            </tr>
            <tr>
              <td><b>Incisional profunda</b></td>
              <td>Tejidos blandos profundos (fascia y músculo)</td>
              <td>Dehiscencia espontánea o apertura de suturas, fiebre, dolor profundo o absceso detectado por imagen o reintervención</td>
            </tr>
            <tr>
              <td><b>De órgano o espacio</b></td>
              <td>Cualquier estructura o cavidad manipulada en la cirugía (p. ej., cavidad peritoneal)</td>
              <td>Drenaje purulento a través de drenaje colocado en el órgano/espacio o formación de abscesos profundos</td>
            </tr>
          </tbody>
        </table>

        <h4>4. Manejo del absceso superficial y toma de cultivos microbiológicos</h4>

        <p>La piedra angular del tratamiento de un absceso cutáneo o superficial es la <b>incisión y drenaje</b>, dado que los antibióticos penetran escasamente en el centro necrótico y ácido de la cavidad purulenta.</p>

        <p>El procedimiento se realiza habitualmente bajo anestesia local con lidocaína —teniendo en cuenta que el pH ácido del tejido inflamado disminuye su eficacia, por lo que en abscesos extensos puede requerirse sedación—. Se practica una incisión amplia (lineal, elíptica o en cruz) que evite el cierre prematuro de los bordes cutáneos; posteriormente se exploran y rompen los tabiques o lóculos internos con una pinza de Kelly o el dedo enguantado, y se efectúa lavado abundante con solución salina fisiológica.</p>

        <p>Cuando se requiere mantener abierta la cavidad para permitir el cierre por segunda intención desde la profundidad hacia la superficie, se coloca gasa de manera laxa sin comprimir excesivamente los tejidos, retirándola progresivamente a las 24–48 horas junto con curaciones locales.</p>

        <p>Los <b>antibióticos sistémicos</b> no son necesarios tras el drenaje exitoso de un absceso simple; se reservan para casos con celulitis perilesional extensa, signos de respuesta inflamatoria sistémica, comorbilidades como diabetes o inmunosupresión, o localizaciones de alto riesgo como la cara, las manos o el periné. Asimismo, se recomienda tomar cultivo y antibiograma ante falta de respuesta al manejo inicial, recurrencias o sospecha de <i>Staphylococcus aureus</i> resistente a la meticilina adquirido en la comunidad (SAMR-AC).</p>

        <ul>
          <li><b>Cultivo por hisopado (técnica de Levine):</b> Tras realizar higiene de manos, colocar guantes y retirar el apósito, se limpia minuciosamente la herida con solución salina estéril para eliminar detritos y pus superficial. Luego se rota firmemente un hisopo estéril sobre un área de <b>1 cm²</b> de tejido de granulación viable durante 5 segundos, ejerciendo ligera presión para extraer exudado tisular sin tocar los bordes cutáneos sanos ni muestrear escaras necróticas. El hisopo se introduce en su medio de transporte etiquetado y se envía al laboratorio preferiblemente antes de 2 horas.</li>

          <li><b>Aspiración percutánea:</b> Indicada en abscesos cerrados o colecciones líquidas. Previa antisepsia rigurosa de la piel con clorhexidina o alcohol al 70%, se punciona con aguja fina (21–23G) y jeringa estéril en un ángulo de 45° a 90° hacia el centro de la colección. Una vez aspirado el contenido, se retira la aguja con seguridad, se purga el aire, se sella la jeringa y se remite de inmediato a microbiología.</li>

          <li><b>Biopsia tisular:</b> Reservada para infecciones profundas o complejas. Se limpia el área con solución salina —evitando antisépticos que puedan inhibir el crecimiento bacteriano—, se aplica anestesia local y se obtiene tejido representativo mediante <i>punch</i>, escisión con bisturí o aguja fina guiada. La muestra se coloca en un frasco estéril con solución salina o medio específico sin formol, realizando hemostasia y cierre de la herida antes de su envío inmediato con los datos clínicos pertinentes.</li>
        </ul>

        <h4>5. SIRS y Shock Séptico</h4>

        <p>El <b>Síndrome de Respuesta Inflamatoria Sistémica (SIRS)</b> es una reacción inflamatoria generalizada desencadenada por agresiones infecciosas o no infecciosas, tales como traumatismos, cirugía mayor, quemaduras o pancreatitis. Su diagnóstico exige la presencia de al menos dos de los siguientes criterios:</p>

        <ul>
          <li><b>Temperatura corporal:</b> &gt; 38 °C o &lt; 36 °C.</li>

          <li><b>Frecuencia cardíaca:</b> &gt; 90 latidos/min.</li>

          <li><b>Frecuencia respiratoria:</b> &gt; 20 respiraciones/min (o PaCO₂ &lt; 32 mmHg).</li>

          <li><b>Recuento leucocitario:</b> &gt; 12.000/mm³, &lt; 4.000/mm³ o &gt; 10% de formas inmaduras (cayados/bandas).</li>
        </ul>

        <p>Cuando el SIRS responde a una infección sospechada o confirmada, se configura el cuadro de <b>sepsis</b>.</p>

        <p>El <b>shock séptico</b> constituye una subcategoría de la sepsis en la que las alteraciones circulatorias, celulares y metabólicas son tan profundas que incrementan sustancialmente la mortalidad. Fisiopatológicamente corresponde a un shock distributivo caracterizado por vasodilatación masiva y mala distribución del flujo sanguíneo.</p>

        <p>Clínicamente puede atravesar una fase hiperdinámica (<b>"shock caliente"</b>), con piel cálida, vasodilatación periférica y gasto cardíaco elevado como mecanismo compensador, y una fase hipodinámica (<b>"shock frío"</b>), tardía, marcada por depresión miocárdica, vasoconstricción periférica, piel fría, cianosis y pulsos débiles.</p>

        <p>Según el consenso internacional vigente (Sepsis-3), el diagnóstico clínico de shock séptico requiere sepsis establecida (sospecha de infección más puntuación <b>SOFA ≥ 2 puntos</b>) acompañada de hipotensión persistente que exige vasopresores para mantener una presión arterial media (<b>PAM ≥ 65 mmHg</b>) y lactato sérico (<b>&gt; 2 mmol/L</b>) pese a una reanimación hídrica adecuada.</p>

        <p>El protocolo terapéutico inmediato, alineado con la Campaña para Sobrevivir a la Sepsis y los principios quirúrgicos de Sabiston, comprende tres ejes simultáneos:</p>

        <ul>
          <li><b>Reanimación hemodinámica:</b> Cristaloides intravenosos a dosis de <b>30 mL/kg</b> dentro de las primeras 3 horas, seguida de <b>noradrenalina</b> como vasopresor de primera línea si persiste la hipotensión.</li>

          <li><b>Control infeccioso:</b> Administración de antibióticos de amplio espectro dentro de la primera hora tras el reconocimiento (previa toma de cultivos si no retrasa el tratamiento) junto con el control quirúrgico urgente del foco.</li>

          <li><b>Soporte orgánico:</b> Orientado a normalizar la oxigenación, el gasto urinario y el aclaramiento de lactato.</li>
        </ul>

        <h4>6. Shock hipovolémico y criterios de transfusión sanguínea</h4>

        <p>Desde el punto de vista etiológico general, los estados de shock se agrupan en cuatro categorías:</p>

        <ul>
          <li><b>Hipovolémico:</b> Pérdida de volumen intravascular hemorrágica o no hemorrágica.</li>

          <li><b>Cardiogénico:</b> Falla de bomba por causas miopáticas, arrítmicas o mecánicas.</li>

          <li><b>Obstructivo:</b> Impedimento mecánico al llenado o eyección (taponamiento cardíaco, tromboembolismo pulmonar o neumotórax a tensión).</li>

          <li><b>Distributivo:</b> Vasodilatación patológica (shock séptico, anafiláctico o neurogénico).</li>
        </ul>

        <p>El <b>shock hipovolémico</b> es un estado de insuficiencia circulatoria aguda producido por una pérdida crítica del volumen intravascular que reduce la precarga cardíaca, el retorno venoso y el gasto cardíaco, comprometiendo la entrega tisular de oxígeno (<b>DO₂</b>).</p>

        <p>Ante esta caída, los barorreceptores aórticos y carotídeos activan el sistema nervioso simpático y desencadenan una respuesta neuroendocrina mediada por catecolaminas (taquicardia y vasoconstricción periférica que explica la palidez y frialdad cutánea), el eje renina-angiotensina-aldosterona y la hormona antidiurética (ADH) para conservar sodio y agua.</p>

        <p>Cuando la pérdida supera la capacidad compensadora (generalmente por encima del 30%), las células pasan al metabolismo anaerobio con acumulación de ácido láctico, acidosis metabólica, fallo de la bomba <b>Na⁺/K⁺-ATPasa</b>, edema celular y necrosis. En el paciente quirúrgico o traumatizado grave, la interacción entre acidosis, coagulopatía e hipotermia conforma la denominada <b>tríada de la muerte</b>.</p>

        <p>El Colegio Americano de Cirujanos (ATLS) y Sabiston clasifican la hemorragia aguda en cuatro grados según el porcentaje de volemia perdida:</p>

        <table>
          <thead>
            <tr>
              <th>Grado</th>
              <th>Pérdida sanguínea</th>
              <th>Hallazgos clínicos característicos</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Grado I</b></td>
              <td>&lt; 15%</td>
              <td>Ansiedad leve; frecuencia cardíaca, presión arterial y diuresis conservadas</td>
            </tr>
            <tr>
              <td><b>Grado II</b></td>
              <td>15% – 30%</td>
              <td>Taquicardia, taquipnea, pulso débil y estrechamiento de la presión de pulso; presión sistólica aún normal</td>
            </tr>
            <tr>
              <td><b>Grado III</b></td>
              <td>30% – 40%</td>
              <td>Taquicardia marcada, hipotensión arterial, confusión o ansiedad intensa y oliguria evidente</td>
            </tr>
            <tr>
              <td><b>Grado IV</b></td>
              <td>&gt; 40%</td>
              <td>Hipotensión grave, taquicardia extrema, letargia o pérdida de consciencia, piel fría y pálida, anuria</td>
            </tr>
          </tbody>
        </table>

        <p>La evaluación inicial sigue la secuencia estructurada <b>XABCDE</b> (control inmediato de hemorragia exsanguinante externa, vía aérea con control cervical, ventilación/respiración, circulación y control del sangrado interno, déficit neurológico mediante escala de Glasgow, y exposición completa previniendo la hipotermia).</p>

        <p>El tratamiento se basa en detener la hemorragia mediante compresión directa, torniquetes o cirugía de control de daños; canalizar dos accesos venosos periféricos cortos y de grueso calibre (<b>14G o 16G</b>); y aplicar una reanimación de control de daños con cristaloides (Ringer Lactato o solución salina) evitando la sobrecarga hídrica que diluye los factores de coagulación.</p>

        <p>En trauma activo sin lesión craneoencefálica se emplea la <b>hipotensión permisiva</b> (presión sistólica objetivo de <b>80–90 mmHg</b>) hasta lograr la hemostasia quirúrgica, recurriendo en hemorragias masivas (grados III–IV) a protocolos de transfusión balanceada en relación <b>1:1:1</b> de concentrado globular, plasma fresco congelado y plaquetas.</p>

        <p>Las metas de reanimación incluyen una <b>PAM ≥ 65 mmHg</b>, gasto urinario <b>≥ 0,5 mL/kg/h</b>, temperatura &gt; 35 °C, normalización del lactato y del déficit de base, y mantenimiento de la hemoglobina entre <b>7 y 9 g/dL</b> tras controlar el sangrado.</p>

        <h4>Criterios y compatibilidad para transfusión sanguínea</h4>

        <p>La indicación de transfundir concentrado globular se fundamenta en el estado hemodinámico, la presencia de sangrado activo o signos de hipoxia tisular (taquicardia, disnea, hipotensión, dolor torácico) y los valores de hemoglobina: suele ser necesaria con <b>Hb &lt; 7 g/dL</b>, generalmente indicada entre <b>7 y 8 g/dL</b>, valorada individualmente entre <b>8 y 10 g/dL</b> en pacientes posoperados o con cardiopatía, y raramente requerida por encima de <b>10 g/dL</b>.</p>

        <p>Antes de administrar cualquier hemocomponente es obligatorio verificar la identidad del paciente, el grupo ABO/Rh y las pruebas cruzadas:</p>

        <table>
          <thead>
            <tr>
              <th>Grupo del receptor</th>
              <th>Puede recibir glóbulos rojos de</th>
              <th>Incompatible con glóbulos rojos de</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>O- (donante universal de GR)</b></td>
              <td>O-</td>
              <td>O+, A-, A+, B-, B+, AB-, AB+</td>
            </tr>
            <tr>
              <td><b>O+</b></td>
              <td>O-, O+</td>
              <td>A-, A+, B-, B+, AB-, AB+</td>
            </tr>
            <tr>
              <td><b>A-</b></td>
              <td>O-, A-</td>
              <td>O+, A+, B-, B+, AB-, AB+</td>
            </tr>
            <tr>
              <td><b>A+</b></td>
              <td>O-, O+, A-, A+</td>
              <td>B-, B+, AB-, AB+</td>
            </tr>
            <tr>
              <td><b>B-</b></td>
              <td>O-, B-</td>
              <td>O+, A-, A+, B+, AB-, AB+</td>
            </tr>
            <tr>
              <td><b>B+</b></td>
              <td>O-, O+, B-, B+</td>
              <td>A-, A+, AB-, AB+</td>
            </tr>
            <tr>
              <td><b>AB-</b></td>
              <td>O-, A-, B-, AB-</td>
              <td>O+, A+, B+, AB+</td>
            </tr>
            <tr>
              <td><b>AB+ (receptor universal de GR)</b></td>
              <td>Todos los grupos (O, A, B, AB; Rh- y Rh+)</td>
              <td>Ninguno</td>
            </tr>
          </tbody>
        </table>
      `
  },

  'cirugia-5': {
    title: 'Tema 5: Quemaduras',
    html: `
        <h3>QUEMADURAS: CLASIFICACIÓN, FISIOPATOLOGÍA, DIAGNÓSTICO Y MANEJO</h3>

        <h4>Descripción y clasificación según profundidad</h4>

        <p>En el capítulo dedicado a las quemaduras, Sabiston las clasifica según la profundidad del tejido afectado:</p>

        <ul>
          <li><b>Quemaduras de primer grado (epidérmicas):</b> Se limitan a la capa externa de la epidermis. Son eritematosas, dolorosas y no forman ampollas (p. ej., quemadura solar). No se incluyen en el cálculo del área de superficie corporal quemada (ASCQ).</li>

          <li><b>Quemaduras de segundo grado (espesor parcial):</b> Afectan a la epidermis y a una profundidad variable de la dermis. Se subdividen en:
            <br>• <i>Espesor parcial superficial:</i> Afectan la dermis papilar. Presentan formación de ampollas, son muy dolorosas, exudativas y palidecen a la presión. Curan en 7 a 14 días a partir de células epidérmicas que recubren conductos de glándulas sudoríparas y folículos pilosos.
            <br>• <i>Espesor parcial profundo:</i> Se extienden hasta la dermis reticular. Presentan aspecto moteado (blanco y rojo), menor sensibilidad al dolor y no palidecen a la presión. Suelen requerir desbridamiento y autoinjerto si tardan más de 3 semanas en cicatrizar; la reepitelización ocurre solo desde folículos pilosos y deja cicatrices frecuentes.</li>

          <li><b>Quemaduras de tercer grado (espesor total):</b> Implican la destrucción de todas las capas de la piel (epidermis y dermis completa), incluidos los anexos cutáneos (folículos y glándulas). Tienen aspecto correoso, blanco, marrón o carbonizado, son insensibles (anestésicas) al tacto y no palidecen.</li>

          <li><b>Quemaduras de cuarto grado:</b> Se extienden más allá de la piel hacia estructuras profundas como tejido adiposo subcutáneo, fascia, músculo o hueso. Suelen requerir colgajos o amputaciones y curan únicamente desde la periferia.</li>
        </ul>

        <h4>Etiología</h4>

        <ul>
          <li><b>Quemaduras térmicas:</b> Consecuencia de fuentes externas de calor (llamas, líquidos, objetos sólidos o gases calientes). Los incendios pueden asociarse a inhalación de humo e intoxicación por monóxido de carbono.</li>

          <li><b>Quemaduras por radiación:</b> Habitualmente por exposición prolongada a radiación ultravioleta solar o camas solares, o a fuentes de rayos X y radiaciones no solares.</li>

          <li><b>Quemaduras químicas:</b> Producidas por ácidos fuertes, álcalis fuertes (lejía, cemento), fenoles, cresoles, gas mostaza o fósforo. La necrosis cutánea y profunda puede seguir progresando durante varias horas.</li>

          <li><b>Quemaduras eléctricas:</b> Resultado de la generación de calor y electroporación de las membranas celulares por corrientes de electrones. Las de alto voltaje (&gt; 1.000 voltios) causan daño profundo en músculos, nervios y vasos sanguíneos, aun con lesión cutánea aparentemente mínima.</li>
        </ul>

        <p>Los eventos asociados (saltar de un edificio en llamas, caída de escombros o colisiones vehiculares) pueden provocar traumatismos concomitantes. En niños pequeños y adultos mayores siempre debe considerarse la posibilidad de maltrato o negligencia.</p>

        <h4>Fisiopatología</h4>

        <p>El calor provoca desnaturalización proteica y <b>necrosis coagulativa</b>. Alrededor del tejido coagulado se agregan plaquetas, se contraen los vasos y aparece tejido mal perfundido (<b>zona de estasis</b>) susceptible de necrosarse si no se reanima adecuadamente, rodeado a su vez por una periferia inflamada (<b>zona de hiperemia</b>).</p>

        <p>El daño de la barrera epidérmica normal desencadena tres alteraciones críticas:</p>

        <ul>
          <li><b>Invasión bacteriana</b> por pérdida de la barrera cutánea protectora.</li>

          <li><b>Pérdida externa de líquido</b> e incremento del edema tisular, lo que agrava la depleción del volumen intravascular.</li>

          <li><b>Alteración de la termorregulación</b> en la dermis dañada, con pérdida significativa de calor corporal (hipotermia), especialmente en heridas expuestas.</li>
        </ul>

        <h4>Signos y síntomas según profundidad</h4>

        <table>
          <thead>
            <tr>
              <th>Profundidad</th>
              <th>Aspecto y color</th>
              <th>Ampollas y llenado capilar</th>
              <th>Sensibilidad</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Superficial (1.º grado)</b></td>
              <td>Roja (eritematosa)</td>
              <td>Sin ampollas; blanquea a la presión leve</td>
              <td>Muy dolorosa y sensible</td>
            </tr>
            <tr>
              <td><b>Espesor parcial superficial (2.º sup.)</b></td>
              <td>Rosada y húmeda; base rosa con exudado fibrinoso</td>
              <td>Vesículas o ampollas en las primeras 24 h; blanquea a la presión</td>
              <td>Dolor intenso e hipersensibilidad</td>
            </tr>
            <tr>
              <td><b>Espesor parcial profundo (2.º prof.)</b></td>
              <td>Blanca, roja o moteada; suele ser seca</td>
              <td>Pueden aparecer ampollas; no blanquea a la presión</td>
              <td>Hipoalgesia (el pinchazo se percibe como presión)</td>
            </tr>
            <tr>
              <td><b>Espesor total (3.º grado)</b></td>
              <td>Blanca elástica, negra chamuscada, marrón cuero curtido o rojo brillante fija</td>
              <td>Sin ampollas; no blanquea; vello se desprende fácilmente</td>
              <td>Anestesia o hipoestesia (puede tardar 24–48 h en definirse)</td>
            </tr>
          </tbody>
        </table>

        <h4>Diagnóstico y estimación de la superficie corporal quemada (SCQ)</h4>

        <p>En la evaluación inicial se valoran tres pilares: <b>profundidad</b>, <b>extensión</b> y <b>localización</b>. En el cálculo del porcentaje de superficie corporal total quemada (% SCT) se incluyen únicamente las quemaduras de <b>espesor parcial y de espesor total</b> (no las de primer grado).</p>

        <p>Para quemaduras pequeñas o dispersas se emplea el <b>método de la mano abierta del paciente</b> (palma y dedos juntos), que equivale aproximadamente al <b>1% de la SCT</b>.</p>

        <h4>Regla de los 9 de Wallace (Adultos)</h4>

        <p>Divide el cuerpo del adulto en regiones anatómicas equivalentes al 9% o múltiplos de 9%, reservando el 1% para el periné:</p>

        <div style="margin: 18px 0; padding: 14px; border: 1px solid rgba(29, 78, 216, 0.28); border-radius: 12px; background: rgba(29, 78, 216, 0.04); text-align: center;">
          <svg viewBox="0 0 560 315" style="width: 100%; max-width: 540px; height: auto; font-family: inherit;" role="img" aria-label="Silueta Regla de los 9 de Wallace">
            <text x="140" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">VISTA ANTERIOR (50%)</text>
            <text x="420" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">VISTA POSTERIOR (50%)</text>

            <g fill="rgba(29, 78, 216, 0.14)" stroke="#1d4ed8" stroke-width="2">
              <circle cx="140" cy="52" r="20"/>
              <rect x="133" y="72" width="14" height="10" rx="2"/>
              <path d="M106 82 L174 82 L170 176 L110 176 Z"/>
              <polygon points="130,176 150,176 140,189" fill="#1d4ed8"/>
              <path d="M106 84 L86 92 L72 168 L85 171 L99 108 L106 108 Z"/>
              <path d="M174 84 L194 92 L208 168 L195 171 L181 108 L174 108 Z"/>
              <path d="M110 176 L138 176 L134 288 L116 288 Z"/>
              <path d="M142 176 L170 176 L164 288 L146 288 Z"/>
            </g>

            <g font-size="10.5" font-weight="700" fill="#0f172a" text-anchor="middle">
              <text x="140" y="55">4.5%</text>
              <text x="140" y="122">Tronco Ant.</text>
              <text x="140" y="136" fill="#1d4ed8">18%</text>
              <text x="64" y="132" text-anchor="end">4.5%</text>
              <text x="216" y="132" text-anchor="start">4.5%</text>
              <text x="140" y="203" font-size="9.5" fill="#1d4ed8">Periné 1%</text>
              <text x="124" y="242">9%</text>
              <text x="156" y="242">9%</text>
            </g>

            <g fill="rgba(29, 78, 216, 0.14)" stroke="#1d4ed8" stroke-width="2">
              <circle cx="420" cy="52" r="20"/>
              <rect x="413" y="72" width="14" height="10" rx="2"/>
              <path d="M386 82 L454 82 L450 176 L390 176 Z"/>
              <path d="M386 84 L366 92 L352 168 L365 171 L379 108 L386 108 Z"/>
              <path d="M454 84 L474 92 L488 168 L475 171 L461 108 L454 108 Z"/>
              <path d="M390 176 L418 176 L414 288 L396 288 Z"/>
              <path d="M422 176 L450 176 L444 288 L426 288 Z"/>
            </g>

            <g font-size="10.5" font-weight="700" fill="#0f172a" text-anchor="middle">
              <text x="420" y="55">4.5%</text>
              <text x="420" y="122">Tronco Post.</text>
              <text x="420" y="136" fill="#1d4ed8">18%</text>
              <text x="344" y="132" text-anchor="end">4.5%</text>
              <text x="496" y="132" text-anchor="start">4.5%</text>
              <text x="404" y="242">9%</text>
              <text x="436" y="242">9%</text>
            </g>
          </svg>
        </div>

        <h4>Esquema de Lund-Browder (Ajuste por edad / Pediatría)</h4>

        <p>Los niños poseen una cabeza proporcionalmente más grande y miembros inferiores más cortos que los adultos, por lo que en población pediátrica se utiliza el diagrama de <b>Lund-Browder</b> para evitar subestimar la superficie quemada:</p>

        <div style="margin: 18px 0; padding: 14px; border: 1px solid rgba(29, 78, 216, 0.28); border-radius: 12px; background: rgba(29, 78, 216, 0.04); text-align: center;">
          <svg viewBox="0 0 560 275" style="width: 100%; max-width: 540px; height: auto; font-family: inherit;" role="img" aria-label="Silueta comparativa Lund-Browder lactante vs adulto">
            <text x="150" y="20" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1d4ed8">LACTANTE (&lt; 1 AÑO)</text>
            <text x="410" y="20" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1d4ed8">ADULTO (≥ 15 AÑOS)</text>

            <g fill="rgba(29, 78, 216, 0.14)" stroke="#1d4ed8" stroke-width="2">
              <circle cx="150" cy="64" r="28"/>
              <rect x="122" y="95" width="56" height="72" rx="8"/>
              <rect x="103" y="98" width="14" height="54" rx="6"/>
              <rect x="183" y="98" width="14" height="54" rx="6"/>
              <rect x="125" y="170" width="21" height="62" rx="6"/>
              <rect x="154" y="170" width="21" height="62" rx="6"/>
            </g>
            <g font-size="10.5" font-weight="700" fill="#0f172a" text-anchor="middle">
              <text x="150" y="61">Cabeza</text>
              <text x="150" y="74" fill="#1d4ed8">19%</text>
              <text x="150" y="135">Tronco 32%</text>
              <text x="95" y="128" text-anchor="end">9.5%</text>
              <text x="205" y="128" text-anchor="start">9.5%</text>
              <text x="135" y="205" fill="#1d4ed8">13%</text>
              <text x="165" y="205" fill="#1d4ed8">13%</text>
            </g>

            <g fill="rgba(29, 78, 216, 0.14)" stroke="#1d4ed8" stroke-width="2">
              <circle cx="410" cy="52" r="17"/>
              <rect x="382" y="73" width="56" height="76" rx="8"/>
              <rect x="363" y="76" width="14" height="64" rx="6"/>
              <rect x="443" y="76" width="14" height="64" rx="6"/>
              <rect x="385" y="152" width="21" height="94" rx="6"/>
              <rect x="414" y="152" width="21" height="94" rx="6"/>
            </g>
            <g font-size="10.5" font-weight="700" fill="#0f172a" text-anchor="middle">
              <text x="410" y="55" fill="#1d4ed8">7%</text>
              <text x="410" y="115">Tronco 32%</text>
              <text x="355" y="112" text-anchor="end">9.5%</text>
              <text x="465" y="112" text-anchor="start">9.5%</text>
              <text x="395" y="202" fill="#1d4ed8">19%</text>
              <text x="425" y="202" fill="#1d4ed8">19%</text>
            </g>
          </svg>
        </div>

        <table>
          <thead>
            <tr>
              <th>Región corporal (Lund-Browder)</th>
              <th>0 – 1 año</th>
              <th>1 – 4 años</th>
              <th>5 – 9 años</th>
              <th>10 – 14 años</th>
              <th>Adulto</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Cabeza completa</b></td>
              <td>19%</td>
              <td>17%</td>
              <td>13%</td>
              <td>11%</td>
              <td>7%</td>
            </tr>
            <tr>
              <td><b>Cuello (anterior + posterior)</b></td>
              <td>2%</td>
              <td>2%</td>
              <td>2%</td>
              <td>2%</td>
              <td>2%</td>
            </tr>
            <tr>
              <td><b>Tronco (anterior + posterior)</b></td>
              <td>32%</td>
              <td>32%</td>
              <td>32%</td>
              <td>32%</td>
              <td>32%</td>
            </tr>
            <tr>
              <td><b>Cada miembro superior</b></td>
              <td>9.5%</td>
              <td>9.5%</td>
              <td>9.5%</td>
              <td>9.5%</td>
              <td>9.5%</td>
            </tr>
            <tr>
              <td><b>Cada miembro inferior (muslo + pierna + pie)</b></td>
              <td>13%</td>
              <td>15%</td>
              <td>17%</td>
              <td>18%</td>
              <td>19%</td>
            </tr>
            <tr>
              <td><b>Periné / genitales</b></td>
              <td>1%</td>
              <td>1%</td>
              <td>1%</td>
              <td>1%</td>
              <td>1%</td>
            </tr>
          </tbody>
        </table>

        <h4>Estudios complementarios en el paciente quemado</h4>

        <p>En pacientes hospitalizados con riesgo sistémico (adultos con &gt; 20% SCT, niños con &gt; 15% SCT, lesiones eléctricas de alto voltaje &gt; 1.000 V o comorbilidades cardíacas, pulmonares o renales significativas) deben solicitarse:</p>

        <ul>
          <li><b>Laboratorio basal y seriado:</b> Hemoglobina y hematocrito, electrolitos séricos, nitrógeno ureico en sangre (BUN), creatinina, albúmina, proteínas totales, fosfatos y calcio ionizado.</li>

          <li><b>Estudios cardiopulmonares y urinarios:</b> Electrocardiograma, radiografía de tórax y análisis de orina para detectar <b>mioglobina</b> (sospechar ante orina muy oscura o tira reactiva positiva para sangre sin hematíes en el microscopio, evaluando además los compartimientos musculares).</li>

          <li><b>Diagnóstico de infección de herida:</b> La fiebre y la leucocitosis son habituales en quemados sin infección y resultan poco fiables; ante duda diagnóstica, la infección invasiva se confirma mediante <b>biopsia tisular</b>, ya que los cultivos de superficie o exudado son poco específicos.</li>
        </ul>

        <h4>Criterios de gravedad (American Burn Association)</h4>

        <ul>
          <li>Quemaduras de segundo y tercer grado &gt; 10% de SCQ en menores de 10 años o mayores de 50 años.</li>

          <li>Quemaduras de segundo y tercer grado &gt; 20% de SCQ en cualquier otro grupo de edad.</li>

          <li>Quemaduras graves en zonas especiales: cara, manos, pies, genitales, periné o articulaciones mayores.</li>

          <li>Quemaduras de tercer grado &gt; 5% de SCQ en cualquier edad.</li>

          <li>Lesión pulmonar por inhalación de humo o sustancias tóxicas.</li>

          <li>Quemaduras eléctricas significativas (incluidas las producidas por rayos) y quemaduras químicas graves.</li>

          <li>Quemaduras en pacientes con comorbilidades importantes (diabetes, neumopatía crónica), asociadas a politraumatismo o que requieran soporte social, psicológico o rehabilitación especializada.</li>
        </ul>

        <h4>Tratamiento inicial y manejo hídrico</h4>

        <p>La atención prehospitalaria e inicial sigue el algoritmo estructurado <b>XABCDE</b>: control de hemorragias exsanguinantes (<b>X</b>), vía aérea con control cervical buscando signos de inhalación como vibrisas nasales quemadas, esputo carbonáceo o estridor e intubación precoz si hay edema de vía aérea (<b>A</b>), ventilación y oxígeno suplementario (<b>B</b>), circulación y accesos vasculares (<b>C</b>), evaluación neurológica con escala de Glasgow (<b>D</b>) y exposición completa retirando ropa y evitando hipotermia (<b>E</b>).</p>

        <p>Se administran <b>líquidos intravenosos</b> a pacientes en shock o con quemaduras de espesor parcial/total &gt; 10% de SCT, canalizando 1 o 2 vías venosas periféricas de grueso calibre (<b>14G o 16G</b>) en piel no quemada si es posible (evitando venotomía por su alto riesgo infeccioso).</p>

        <h4>Fórmulas de reanimación hídrica en quemaduras graves</h4>

        <table>
          <thead>
            <tr>
              <th>Fórmula</th>
              <th>Primeras 24 horas</th>
              <th>Siguientes 24 horas (24–48 h)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Parkland</b></td>
              <td>Ringer Lactato (RL): <b>4 mL/kg/% SCQ</b> en adultos y <b>3 mL/kg/% SCQ</b> en niños (+ mantenimiento en niños: 4 mL/kg/h primeros 10 kg, +2 mL/kg/h siguientes 10 kg, +1 mL/kg/h &gt; 20 kg). Sin coloides.</td>
              <td>Coloides (20–60% del volumen plasmático calculado), sin cristaloides + glucosa en agua para mantener diuresis de <b>0,5–1 mL/kg/h</b> en adultos y <b>1 mL/kg/h</b> en niños.</td>
            </tr>
            <tr>
              <td><b>Parkland modificada</b></td>
              <td>RL: <b>4 mL/kg/% SCQ</b> en adultos (mitad en primeras 8 h y mitad en las 16 h siguientes).</td>
              <td>Infusión coloidal de albúmina al 5% a <b>0,3–1 mL/kg/% SCQ</b> en 16 h.</td>
            </tr>
            <tr>
              <td><b>Brooke</b></td>
              <td>RL <b>1,5 mL/kg/% SCQ</b> + coloides <b>0,5 mL/kg/% SCQ</b> + 2.000 mL de glucosa en agua.</td>
              <td>RL <b>0,5 mL/kg/% SCQ</b> + coloides <b>0,25 mL/kg/% SCQ</b> + misma glucosa en agua.</td>
            </tr>
            <tr>
              <td><b>Brooke modificada</b></td>
              <td>RL: <b>2 mL/kg/% SCQ</b> en adultos y <b>3 mL/kg/% SCQ</b> en niños (sin coloides).</td>
              <td>Coloides <b>0,3–0,5 mL/kg/% SCQ</b> sin cristaloides + glucosa en agua según diuresis.</td>
            </tr>
            <tr>
              <td><b>Evans (1952)</b></td>
              <td>Cristaloides <b>1 mL/kg/% SCQ</b> + coloides <b>1 mL/kg/% SCQ</b> + 2.000 mL de glucosa en agua.</td>
              <td>Cristaloides <b>0,5 mL/kg/% SCQ</b> + coloides <b>0,5 mL/kg/% SCQ</b> + misma glucosa en agua.</td>
            </tr>
            <tr>
              <td><b>Monafo</b></td>
              <td>Solución hipertónica (250 mEq Na, 150 mEq lactato, 100 mEq Cl) titulada según diuresis.</td>
              <td>Titular con 1/3 de solución salina normal según gasto urinario.</td>
            </tr>
          </tbody>
        </table>

        <h4>Cuidado local de las heridas, tratamiento quirúrgico y rehabilitación</h4>

        <p>Tras analgesia adecuada, se limpian las heridas con agua tibia o a temperatura ambiente y jabón suave, desbridando tejido suelto y ampollas rotas (excepto en palmas, dedos y plantas; las ampollas intactas pueden cubrirse con antimicrobiano tópico). Si el paciente será trasladado a un centro de quemados, se coloca un vendaje limpio y seco sin cremas que interfieran con la valoración inicial.</p>

        <ul>
          <li><b>Antimicrobianos y apósitos tópicos:</b> Pomadas como <b>sulfadiazina de plata al 1%</b> (puede causar leucopenia transitoria) o <b>acetato de mafenida</b> (cambio diario); vendajes de <b>plata nanocristalina</b> de liberación sostenida (requieren humedad de la herida para activarse) o <b>apósitos biosintéticos</b>. Mantener extremidades elevadas y con vendaje elástico compresivo.</li>

          <li><b>Escarectomía y escarotomía:</b> Las escaras circunferenciales constrictoras en miembros, cuello o tórax exigen <b>escarotomía</b> urgente para evitar isquemia distal o restricción ventilatoria. En quemaduras profundas que no curan en 2 semanas se realiza <b>escarectomía</b> temprana (idealmente antes de 3 días) para prevenir sepsis.</li>

          <li><b>Injertos cutáneos:</b> Se prefieren <b>autoinjertos de espesor parcial</b> (en lámina continua o reticulados en malla para cubrir áreas &gt; 20% SCT). Si la superficie supera el 40% SCT y falta piel donante, se recurre temporalmente a dermis artificial, aloinjertos o xenoinjertos antes del autoinjerto definitivo.</li>

          <li><b>Soporte nutricional, antibióticos y rehabilitación:</b> Nutrición enteral precoz por sonda en quemaduras &gt; 20% SCT; no usar antibióticos sistémicos profilácticos (en infección temprana &lt; 5 días cubrir cocos grampositivos y después de 5 días amplio espectro). Iniciar fisioterapia y terapia ocupacional desde el ingreso para prevenir retracciones.</li>
        </ul>

        <h4>Esquema terapéutico según profundidad</h4>

        <table>
          <thead>
            <tr>
              <th>Grado</th>
              <th>Conducta terapéutica principal</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Primer grado</b></td>
              <td>Enfriamiento con agua templada (10–20 min), limpieza suave, hidratación con cremas emolientes, analgesia oral y manejo ambulatorio.</td>
            </tr>
            <tr>
              <td><b>Segundo grado (superficial y profundo)</b></td>
              <td>Limpieza y desbridamiento de ampollas rotas, ambiente húmedo con hidrogeles, hidrocoloides o apósitos de plata, antimicrobianos tópicos y analgesia; si el 2.º profundo no evoluciona bien, escarectomía e injerto.</td>
            </tr>
            <tr>
              <td><b>Tercer grado</b></td>
              <td>Manejo hospitalario especializado, reanimación hídrica y soporte de vía aérea, escarectomía temprana, autoinjertos de piel, soporte nutricional y antibióticos según infección documentada.</td>
            </tr>
          </tbody>
        </table>

        <h4>Complicaciones y secuelas</h4>

        <ul>
          <li><b>Complicaciones sistémicas y en UCI:</b> Hipovolemia y shock por fuga capilar masiva; infección invasiva y sepsis (cocos grampositivos los primeros días y bacilos gramnegativos tras 5–7 días); hipoalbuminemia y alteraciones electrolíticas (hipomagnesemia, hipofosfatemia, hipopotasemia); rabdomiólisis/hemólisis con mioglobinuria y lesión renal aguda; hipotermia e íleo paralítico. También destacan la neumonía asociada a ventilación (especialmente tras inhalación), el <b>síndrome compartimental abdominal</b> por reanimación masiva, la <b>trombosis venosa profunda (TVP)</b> (profilaxis con HBPM vigilando trombocitopenia inducida por heparina entre días 7 y 10) e infecciones asociadas a catéter venoso central.</li>

          <li><b>Complicaciones tardías y secuelas:</b> <b>Cicatrices hipertróficas</b> (manejadas con prendas de compresión, láminas de silicona, masajes, corticoides, láser PDL o CO₂ ablativo y revisión quirúrgica), <b>contracturas articulares</b> (más frecuentes en hombro, codo, muñeca, tobillo y rodilla; requieren fisioterapia intensiva, férulas o liberación quirúrgica) y <b>osificación heterotópica</b> (1–3%, asociada a &gt; 30% SCT y quemaduras en brazos; tratada con fisioterapia, AINE, bisfosfonatos y ocasionalmente resección).</li>
        </ul>
      `
  },

  'cirugia-6': {
    title: 'Tema 6: Hernias, Eventraciones y Evisceraciones',
    html: `
        <h3>ANATOMÍA DE LA PARED ABDOMINAL</h3>

        <p>De superficial a profundo, la pared abdominal está constituida por la piel, el tejido subcutáneo (fascia superficial dividida por debajo del ombligo en <b>fascia de Camper</b> grasa y <b>fascia de Scarpa</b> membranosa), los planos musculares anterolaterales y posteriores, la <b>fascia transversalis</b>, la grasa extraperitoneal y el <b>peritoneo parietal</b>.</p>

        <ul>
          <li><b>Músculos de la pared anterolateral (planos laterales):</b> <b>Oblicuo externo</b> (fibras hacia abajo y adelante; de 5.ª–12.ª costillas a cresta ilíaca, EIAS, línea alba y ligamento inguinal), <b>oblicuo interno</b> (fibras hacia arriba y adelante; de fascia toracolumbar, 2/3 anteriores de cresta ilíaca y tercio lateral del ligamento inguinal a 10.ª–12.ª costillas, línea alba y pubis por el tendón conjunto) y <b>transverso del abdomen</b> (fibras horizontales, capa más profunda; de 7.ª–12.ª costillas, fascia toracolumbar, cresta ilíaca y ligamento inguinal a línea alba y pubis; actúa como faja y eleva la presión intraabdominal [PIA]).</li>

          <li><b>Músculos verticales anteriores (a cada lado de la línea alba):</b> <b>Recto del abdomen</b> (de sínfisis/cresta del pubis a apófisis xifoides y cartílagos 5–7; flexiona el tronco y comprime vísceras) y <b>piramidal</b> (de sínfisis/cresta del pubis a línea alba; tensa la línea alba y está ausente en cerca del 20% de las personas).</li>

          <li><b>Músculos de la pared posterior:</b> <b>Psoas mayor</b> (T12–L5 hacia el trocánter menor junto al ilíaco como iliopsoas), <b>ilíaco</b> (fosa ilíaca interna hacia el trocánter menor) y <b>cuadrado lumbar</b> (cresta ilíaca y ligamento iliolumbar hacia la 12.ª costilla y apófisis transversas de L1–L4).</li>
        </ul>

        <h3>TIPOS DE INCISIONES ABDOMINALES</h3>

        <ul>
          <li><b>Verticales (rápidas y versátiles; útiles en trauma o exploración amplia):</b> <b>Línea media / laparotomía media</b> (sobre la línea alba: supraumbilical, infraumbilical o xifopubiana; sangra poco por atravesar tejido fibroso avascular, pero tiene mayor riesgo de eventración/evisceración) y <b>paramedia</b> (lateral a la línea media, derecha o izquierda; menor uso actual).</li>

          <li><b>Transversales y oblicuas (siguen líneas de tensión cutánea; mejor estética y menor dolor):</b> <b>Kocher</b> (subcostal derecha, paralela a costillas derechas; colecistectomía y vía biliar), <b>Chevron</b> (dos subcostales unidas en línea media; trasplante hepático o gastrectomía total), <b>Mercedes Benz</b> (Chevron más extensión vertical superior hacia el xifoides), <b>Rutherford-Morrison</b> (oblicua en cuadrante inferior, extensión de McBurney; trasplante renal o sigmoides), <b>McBurney</b> (pequeña y oblicua en FID; apendicectomía abierta estándar), <b>Lanz</b> (variante transversa y más estética de McBurney para apendicectomía) y <b>Pfannenstiel</b> (transversa suprapúbica; abordaje ginecoobstétrico).</li>
        </ul>

        <h3>CONCEPTOS BÁSICOS: HERNIA, EVENTRACIÓN Y EVISCERACIÓN</h3>

        <ul>
          <li><b>Hernia:</b> Protrusión de contenido abdominal (grasa o vísceras) a través de una zona de debilidad congénita o adquirida de la pared abdominal, cubierta por saco peritoneal y piel.</li>

          <li><b>Eventración (hernia incisional):</b> Protrusión crónica de vísceras a través de una zona debilitada por una cicatriz quirúrgica, traumatismo o malformación previa; la piel suele permanecer intacta y aparece meses o años después.</li>

          <li><b>Evisceración:</b> Dehiscencia aguda de una herida abdominal en el postoperatorio inmediato con protrusión de las vísceras a través del cierre quirúrgico:
            <br>• <b>Grado I:</b> El contenido abdominal no llega a la superficie de la herida.
            <br>• <b>Grado II:</b> El contenido asoma por la herida sin sobrepasar el nivel de la piel.
            <br>• <b>Grado III:</b> El contenido sobrepasa el nivel de la piel y compromete el borde mesentérico.</li>
        </ul>

        <h3>ETIOLOGÍA, FACTORES Y PATOGENIA</h3>

        <p>Las hernias, eventraciones y evisceraciones resultan de la interacción entre <b>debilidad/fallo de contención tisular</b> y <b>aumento de la presión intraabdominal (PIA)</b>:</p>

        <ul>
          <li><b>Factores predisponentes sistémicos e intrínsecos:</b> Alteración del colágeno (menor relación <b>Colágeno I/III</b> y exceso de <b>MMP-2 / MMP-9</b> frente a TIMPs), edad avanzada y sarcopenia, sexo (varones con mayor predisposición a hernia inguinal por descenso testicular/conducto peritoneovaginal; mujeres con mayor propensión a hernia femoral/crural por anatomía pélvica), obesidad (grasa visceral que eleva la PIA basal e infiltración grasa muscular), tabaquismo, desnutrición/hipoalbuminemia, anemia, diabetes, uremia, EPOC, sepsis, neoplasias, inmunosupresión o corticoides crónicos.</li>

          <li><b>Factores predisponentes locales/quirúrgicos (eventración y evisceración):</b> Laparotomía media (especialmente infraumbilical), reintervenciones, cierre bajo tensión, técnica o sutura inadecuada, infección del sitio quirúrgico, hematomas o seromas e isquemia local.</li>

          <li><b>Factores desencadenantes (elevan la PIA aguda o crónicamente):</b> Tos crónica, estreñimiento, prostatismo/esfuerzo miccional, embarazo (aumento de PIA más efecto de la relaxina), ascitis, levantamiento de peso, vómitos, íleo/oclusión, caídas o agitación.</li>

          <li><b>Patogenia de las hernias:</b> Desequilibrio de la matriz extracelular (menor relación Colágeno I/III y mayor actividad de MMPs) junto con fallo del mecanismo de obturación o "persiana" (oblicuo interno y transverso) y dilatación de puntos de debilidad anatómica; por <b>Ley de Pascal</b>, la presión omnidireccional empuja el peritoneo y forma el saco herniario, pudiendo evolucionar a <b>pérdida de domicilio</b> en defectos grandes.</li>

          <li><b>Patogenia de las eventraciones:</b> Fallo de la cicatrización aponeurótica por isquemia/tensión precoz, infección o alteración metabólica del colágeno; por <b>Ley de Laplace</b> (<i>T = P × r</i>), al aumentar el radio del defecto crece la tensión sobre la pared, se separan los bordes aponeuróticos y puede producirse pérdida de domicilio con retracción de la cavidad abdominal.</li>
        </ul>

        <h3>CLASIFICACIONES DE HERNIAS Y EVENTRACIONES</h3>

        <h4>Clasificación Anatómica (Topográfica)</h4>

        <ul>
          <li><b>Inguinal indirecta:</b> Protruye por el anillo inguinal profundo, lateral a los vasos epigástricos inferiores, siguiendo el trayecto del cordón espermático por persistencia del <i>processus vaginalis</i>.</li>

          <li><b>Inguinal directa:</b> Por debilidad de la <i>fascia transversalis</i> en el triángulo de Hesselbach (vasos epigástricos, borde lateral del recto y ligamento inguinal), medial a los vasos epigástricos.</li>

          <li><b>Crural (femoral):</b> Protruye por el conducto femoral, por debajo del ligamento inguinal y medial a la vena femoral; mayor riesgo de incarceración por la rigidez de sus límites.</li>

          <li><b>Umbilical:</b> Defecto en el anillo umbilical / fascia umbilical (congénito o adquirido por aumento de PIA como ascitis, obesidad o embarazo).</li>

          <li><b>Epigástrica:</b> Defecto en la línea alba entre el apéndice xifoides y el ombligo (inicialmente grasa preperitoneal y luego saco peritoneal).</li>

          <li><b>Spiegel:</b> A través de la línea semilunar, en el borde lateral del recto abdominal (1–2%); cubierta por la aponeurosis del oblicuo externo, lo que dificulta su palpación y retrasa el diagnóstico.</li>

          <li><b>Lumbares:</b> <b>Grynfeltt-Lesshaft</b> (triángulo lumbar superior: 12.ª costilla y serrato posteroinferior arriba, erectores de columna medial y oblicuo interno lateral; más frecuente y amplio) y <b>Petit</b> (triángulo lumbar inferior: cresta ilíaca abajo, oblicuo externo anterior y dorsal ancho posterior; más superficial y palpable).</li>
        </ul>

        <h4>Clasificación Clínica y Dinámica</h4>

        <ul>
          <li><b>Reducible:</b> El contenido reingresa a la cavidad abdominal espontáneamente o por taxis manual; puede ser <b>coercible</b> (permanece reducida) o <b>incoercible</b> (protruye de inmediato al soltar).</li>

          <li><b>Irreducible (incarcerada):</b> El contenido queda atrapado en el saco (por adherencias o estrechez del cuello), sin compromiso vascular inicial.</li>

          <li><b>Estrangulada:</b> Compromiso del flujo sanguíneo arterial y/o venoso con isquemia, necrosis, perforación y peritonitis; es una urgencia quirúrgica absoluta.</li>
        </ul>

        <h4>Clasificación de Chevrel (Hernias Incisionales / Eventraciones)</h4>

        <table>
          <thead>
            <tr>
              <th>Parámetro</th>
              <th>Categorías y subtipos</th>
              <th>Definición / criterio</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Localización (L) — Mediales (M)</b></td>
              <td><b>M1, M2, M3, M4</b></td>
              <td><b>M1:</b> media supraumbilical; <b>M2:</b> yuxtaumbilical; <b>M3:</b> subumbilical; <b>M4:</b> xifopubiana.</td>
            </tr>
            <tr>
              <td><b>Localización (L) — Laterales (L)</b></td>
              <td><b>L1, L2, L3, L4</b></td>
              <td><b>L1:</b> subcostal; <b>L2:</b> transversa; <b>L3:</b> ilíaca; <b>L4:</b> lumbar.</td>
            </tr>
            <tr>
              <td><b>Ancho del defecto (W)</b></td>
              <td><b>W1, W2, W3, W4</b></td>
              <td><b>W1:</b> &lt; 5 cm; <b>W2:</b> 5–10 cm; <b>W3:</b> 10–15 cm; <b>W4:</b> &gt; 15 cm.</td>
            </tr>
            <tr>
              <td><b>Recurrencia (R)</b></td>
              <td><b>R / R0, R1, R2</b></td>
              <td>Sin recurrencia previa, primera recurrencia (<b>R1</b>) o segunda recurrencia (<b>R2</b>).</td>
            </tr>
            <tr>
              <td><b>Reparación previa</b></td>
              <td><b>RA, MP, PR</b></td>
              <td><b>RA:</b> rafia (sutura simple); <b>MP:</b> mioplastia; <b>PR:</b> prótesis (malla).</td>
            </tr>
          </tbody>
        </table>

        <h3>DIAGNÓSTICO, CLÍNICA Y DIAGNÓSTICO DIFERENCIAL</h3>

        <ul>
          <li><b>Inguinal:</b> Masa o pesadez en ingle que aumenta de pie o con Valsalva. <b>Maniobra de Landivar</b> (ocluye anillo profundo: si no protruye es indirecta; si protruye es directa) y <b>Maniobra de Andrews</b> (dedo por escroto: punta indica indirecta; pulpejo indica directa). Diferencial: hidrocele (transiluminación), varicocele ("bolsa de gusanos") y adenitis inguinal.</li>

          <li><b>Crural (femoral):</b> Bulto pequeño bajo el ligamento inguinal y medial a los vasos femorales; alto riesgo de estrangulación. Diferencial: adenitis de Cloquet o aneurisma femoral.</li>

          <li><b>Umbilical y epigástrica:</b> Tumoración o dolor puntual en línea media; diferenciar de diástasis de rectos, nódulo de la Hermana María José (umbilical) o patología gastroduodenal/biliar (epigástrica).</li>

          <li><b>Incisional (eventración):</b> Masa en cicatriz quirúrgica acentuada con Valsalva; diferenciar de seroma o hematoma postoperatorio.</li>
        </ul>

        <h3>COMPLICACIONES</h3>

        <ul>
          <li><b>Incarceración y estrangulación:</b> Atrapamiento del contenido herniario que puede evolucionar a isquemia, necrosis, perforación y peritonitis.</li>

          <li><b>Obstrucción intestinal:</b> Bloqueo del tránsito por asa atrapada, con distensión abdominal, vómitos y detención de gases/heces.</li>

          <li><b>Infección del sitio quirúrgico y dehiscencia:</b> Infección local o profunda (con riesgo de compromiso de malla) y separación de bordes aponeuróticos o cutáneos que favorece la recidiva o evisceración.</li>
        </ul>

        <h3>TRATAMIENTO Y MANEJO POSTOPERATORIO</h3>

        <ul>
          <li><b>Hernias:</b> Reparación quirúrgica (electiva para prevenir complicaciones o urgente si hay estrangulación/oclusión). Las <b>técnicas sin tensión (hernioplastia con malla</b>, como Lichtenstein, o abordajes laparoscópicos <b>TAPP / TEP)</b> son de elección por menor recurrencia y dolor frente a las reparaciones con tensión sin malla (herniorrafia).</li>

          <li><b>Eventraciones:</b> Reconstrucción de la pared abdominal con refuerzo protésico sin tensión (como la reparación retromuscular/sublay de Rives-Stoppa), evaluando pérdida de domicilio en defectos grandes.</li>

          <li><b>Manejo postoperatorio:</b> Analgesia adecuada, movilización precoz con reposo relativo evitando esfuerzos o levantar peso por varias semanas, cuidado de la herida, uso selectivo de faja como soporte sintomático y vigilancia de signos de alarma (dolor intenso, eritema/secreción, fiebre o protrusión súbita).</li>
        </ul>
      `
  },

  'cirugia-7': {
    title: 'Tema 7: Hernia Inguinal, Hidrocele y Varicocele',
    html: `
        <h3>ANATOMÍA DE LA REGIÓN INGUINAL</h3>

        <h4>Límites anatómicos y vista del cirujano</h4>
        <p>Desde la perspectiva del cirujano (abordaje anterior), el trayecto inguinal se describe como un cilindro con cuatro paredes:</p>
        <ul>
          <li><b>Pared anterior (Techo):</b> Aponeurosis del músculo oblicuo externo.</li>
          <li><b>Pared posterior (Suelo):</b> Fascia transversalis.</li>
          <li><b>Pared superior:</b> Fibras del músculo oblicuo interno y transverso del abdomen (tendón conjunto).</li>
          <li><b>Pared inferior:</b> Ligamento inguinal (de Poupart).</li>
        </ul>

        <h4>Orificios del conducto inguinal</h4>
        <ul>
          <li><b>Anillo inguinal profundo:</b> Entrada lateral ubicada en la <b>fascia transversal</b>, aproximadamente 1 cm por encima del punto medio del ligamento inguinal y lateral a los vasos epigástricos inferiores.</li>
          <li><b>Anillo inguinal superficial:</b> Salida medial en la aponeurosis del músculo oblicuo externo, superolateral al tubérculo púbico, delimitada por los pilares medial y lateral y reforzada por fibras intercrurales.</li>
        </ul>

        <h4>Contenido según el sexo</h4>
        <ul>
          <li><b>En el hombre:</b> <b>Cordón espermático</b> (conducto deferente, arterias testicular, cremastérica y del conducto deferente, plexo pampiniforme, fibras simpáticas, linfáticos y ramo genital del nervio genitofemoral) junto con el <b>nervio ilioinguinal</b>.</li>
          <li><b>En la mujer:</b> <b>Ligamento redondo del útero</b> (que se ancla en los labios mayores), <b>nervio ilioinguinal</b>, ramo genital del nervio genitofemoral, vasos linfáticos y vasos acompañantes.</li>
        </ul>

        <h3>HERNIA INGUINAL</h3>

        <p>La prevalencia de las hernias inguinales aumenta progresivamente con la edad:</p>

        <table>
          <thead>
            <tr>
              <th>Grupo de edad (años)</th>
              <th>Prevalencia actual (%)</th>
              <th>Prevalencia de por vida (%)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>25–34</b></td>
              <td>12</td>
              <td>15</td>
            </tr>
            <tr>
              <td><b>35–44</b></td>
              <td>15</td>
              <td>19</td>
            </tr>
            <tr>
              <td><b>45–54</b></td>
              <td>20</td>
              <td>28</td>
            </tr>
            <tr>
              <td><b>55–64</b></td>
              <td>26</td>
              <td>34</td>
            </tr>
            <tr>
              <td><b>65–74</b></td>
              <td>29</td>
              <td>40</td>
            </tr>
            <tr>
              <td><b>75+</b></td>
              <td>34</td>
              <td>47</td>
            </tr>
          </tbody>
        </table>

        <ul>
          <li><b>Era antigua y anatómica (siglos XVIII–XIX):</b> Se pasaba de medidas conservadoras, cauterizaciones y orquiectomías sistemáticas sin asepsia a las disecciones anatómicas (Hesselbach, Cooper, Camper, Scarpa, Richter, Gimbernat) y a las reparaciones tisulares iniciadas por <b>Bassini</b>, seguidas de <b>McVay</b>, <b>Shouldice</b> y <b>Desarda</b>.</li>
          <li><b>Era libre de tensión (década de 1980):</b> <b>Lichtenstein</b> introdujo la colocación de malla en el piso del conducto inguinal, reduciendo recurrencias con curva de aprendizaje corta y resultados reproducibles.</li>
          <li><b>Cirugía mínimamente invasiva:</b> Iniciada con <b>Ger</b> y consolidada mediante abordajes <b>TAPP</b>, <b>TEP</b> y malla intraperitoneal superpuesta, disminuyendo el dolor posoperatorio y acelerando la recuperación.</li>
        </ul>

        <h4>Clasificación anatómica y sistema de Nyhus</h4>
        <p>La ubicación respecto a los <b>vasos epigástricos inferiores</b> (ramas de la ilíaca externa que irrigan el recto abdominal y se anastomosan con la epigástrica superior) y al <b>ligamento inguinal</b> define los tipos principales:</p>
        <ul>
          <li><b>Hernia indirecta:</b> Protruye lateralmente a los vasos epigástricos inferiores a través del <b>anillo inguinal profundo</b> (interno) y sigue el trayecto del conducto inguinal.</li>
          <li><b>Hernia directa:</b> Protruye medialmente a los vasos epigástricos inferiores, en el <b>triángulo de Hesselbach</b> (límites: inferior, ligamento inguinal; medial, borde lateral del recto; superolateral, vasos epigástricos inferiores).</li>
          <li><b>Hernia femoral:</b> Pasa por debajo del ligamento inguinal a través del <b>anillo femoral</b> estrecho y rígido, entre la vena femoral (lateral) y los conductos linfáticos, limitado por el tracto iliopúbico/ligamento inguinal anterior (anterior), ligamento de Cooper (posterior) y ligamento lacunar (medial).</li>
        </ul>

        <p><b>Clasificación de Nyhus:</b></p>
        <table>
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Descripción</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Tipo I</b></td>
              <td>Hernia indirecta con anillo inguinal interno normal (lactantes, niños, adultos pequeños)</td>
            </tr>
            <tr>
              <td><b>Tipo II</b></td>
              <td>Hernia indirecta con anillo interno agrandado sin compromiso de la pared posterior; no escrotal</td>
            </tr>
            <tr>
              <td><b>Tipo IIIA</b></td>
              <td>Hernia directa (independiente del tamaño)</td>
            </tr>
            <tr>
              <td><b>Tipo IIIB</b></td>
              <td>Hernia indirecta agrandada que invade la pared inguinal posterior; incluye deslizantes, escrotales y en pantalón</td>
            </tr>
            <tr>
              <td><b>Tipo IIIC</b></td>
              <td>Hernia femoral</td>
            </tr>
            <tr>
              <td><b>Tipo IV</b></td>
              <td>Hernia recurrente (con modificadores <b>A</b> indirecta, <b>B</b> directa, <b>C</b> femoral, <b>D</b> mixta)</td>
            </tr>
          </tbody>
        </table>

        <h4>Fisiopatología</h4>
        <p>Las hernias pediátricas suelen ser <b>congénitas</b> por un <b>proceso vaginal permeable (PPV)</b> tras el descenso testicular guiado por el gubernáculo en el tercer trimestre (cierre normal entre las semanas 36 y 40 de gestación), más frecuente en prematuros, aunque el riesgo de hernia sintomática en la infancia con un PPV conocido es relativamente bajo.</p>
        <p>En adultos predominan los defectos <b>adquiridos</b> de origen multifactorial (genético y ambiental): aumento de la presión intraabdominal (esfuerzo físico extenuante, tos crónica en EPOC, estreñimiento, retención urinaria), antecedente familiar (hasta 8 veces mayor incidencia de por vida en varones de series de casos y controles) y alteraciones del tejido conectivo con menor proporción de <b>colágeno tipo I frente a tipo III</b>, menor densidad/desagregación de fibras colágenas o colagenopatías como el <b>síndrome de Ehlers-Danlos</b>. En obesidad o sobrepeso se ha descrito menor incidencia reportada o detección clínica más difícil.</p>

        <h4>Diagnóstico e imagen</h4>
        <p><b>Anamnesis:</b> Protuberancia inguinal que aumenta de pie, al toser o con esfuerzos y a veces reduce en decúbito; el dolor puede deberse a compresión nerviosa (local o referido a escroto, testículo o cara interna del muslo). Cambios intestinales, urinarios, estreñimiento o tos crónicos obligan a descartar patología subyacente, y el aumento de volumen o irreductibilidad progresiva eleva el riesgo de complicación.</p>
        <p><b>Exploración física:</b> Se examina de pie con ingle y escroto expuestos; se inspecciona, se palpa avanzando el índice por el escroto hacia el anillo inguinal externo y se solicita maniobra de Valsalva comparando ambos lados. En la <b>prueba de oclusión inguinal</b> al toser, un impulso controlado o en la punta del dedo orienta a hernia indirecta y uno persistente o en el dorso del dedo a directa, aunque la precisión clínica frente a cirugía supera ligeramente el 50%. En obesidad las hernias femorales (bajo el ligamento inguinal, laterales al tubérculo púbico) pueden pasar inadvertidas, y en pacientes delgados una almohadilla grasa prominente (<b>seudohernia femoral</b>) puede simularla. El diagnóstico diferencial incluye varicocele, hidrocele, torsión/epididimitis, testículo no descendido o ectópico, linfadenopatía, quiste del canal de Nuck, várice de la safena, absceso del psoas, hernia femoral, hematomas, ascitis o neoplasias.</p>
        <p><b>Estudios de imagen:</b> Se reservan para casos ambiguos:</p>
        <ul>
          <li><b>Ultrasonografía (US):</b> Sin radiación y dinámica; requiere ver el movimiento del contenido con presión intraabdominal positiva (sensibilidad ~86%, especificidad ~77% en metaanálisis; falsos positivos en delgados por movimiento del cordón y pared abdominal).</li>
          <li><b>Tomografía computarizada (CT):</b> Imagen estática útil para anatomía y descartar otros cuadros (sensibilidad ~80%, especificidad ~65% en metaanálisis).</li>
          <li><b>Resonancia magnética (MRI):</b> Alta precisión en ultrasonido no concluyente con masa clínica (sensibilidad 95% y especificidad 96% en estudio laparoscópico citado), limitada por su costo.</li>
        </ul>

        <h4>Tratamiento y profilaxis antibiótica</h4>
        <p>La reparación quirúrgica (abierta, laparoscópica o robótica) es definitiva; el <b>dolor</b> es la indicación electiva más común, y la <b>incarceración</b> o <b>estrangulación</b> exigen reparación urgente/emergente.</p>
        <p><b>Conducta expectante vs. cirugía:</b> Las hernias sintomáticas deben repararse de forma electiva, mientras que las asintomáticas o mínimamente sintomáticas pueden manejarse con conducta expectante (con tasas bajas de complicaciones en asintomáticos y resultados comparables en calidad de vida y costo-efectividad en pacientes sanos, pese a que un porcentaje relevante desarrolla síntomas con los años). En pacientes con comorbilidades graves conviene optimizar primero y, si persiste alto riesgo, valorar reparación abierta con anestesia local.</p>
        <p><b>Manejo no quirúrgico e incarceración:</b> La posición reclinada alivia por gravedad y relajación; las fajas pueden aliviar síntomas de forma intermitente, pero no previenen complicaciones y pueden asociarse a mayor incarceración. Las <b>hernias femorales</b> y las sintomáticas tienen mayor riesgo de estrangulación (con tasas acumuladas mucho mayores en femorales que en inguinales) y mortalidades elevadas en cirugía de emergencia frente a la electiva; por ello se prioriza su reparación electiva. Si existe <b>incarceración</b> sin estrangulación, puede intentarse reducción suave (analgesia/sedación ligera, posición de Trendelenburg y tracción/reducción circunferencial escalonada) previo análisis quirúrgico.</p>
        <p><b>Estrangulación:</b> Es una emergencia con riesgo de isquemia/gangrena intestinal; se manifiesta con dolor/sensibilidad intensa, masa caliente y eritematosa o descolorida, fiebre, leucocitosis, inestabilidad hemodinámica u obstrucción intestinal. <b>No debe intentarse reducción manual</b> por riesgo de reintroducir tejido necrótico al abdomen; requiere reanimación con líquidos, descompresión nasogástrica, antibióticos IV y cirugía inmediata.</p>
        <p><b>Antibióticos profilácticos:</b> Aunque la hernioplastia electiva es un procedimiento limpio, metaanálisis como la revisión Cochrane de 2012 han mostrado reducción global de infección de herida (especialmente notable en reparaciones con malla), manteniendo tasas superiores a las esperadas para cirugía limpia y sin consenso universal único, mientras el registro de calidad suele favorecer su uso perioperatorio habitual.</p>

        <h3>HIDROCELE</h3>

        <h4>Definición y embriología</h4>
        <p>El hidrocele es la acumulación anormal de líquido seroso entre las hojas <b>parietal y visceral de la túnica vaginal</b> o a lo largo de un segmento remanente del conducto peritoneovaginal. Durante el descenso testicular (semanas 28 a 35 de gestación), el peritoneo acompaña al testículo formando el <b>proceso vaginal</b>, que normalmente se oblitera antes o poco después del nacimiento; su persistencia explica las variantes congénitas, mientras que en el adulto predomina la alteración del drenaje linfático o la exudación inflamatoria.</p>

        <h4>Clasificación anatomoclínica</h4>
        <ul>
          <li><b>Hidrocele comunicante:</b> Persistencia completa del proceso vaginal permeable que permite el paso intermitente de líquido peritoneal hacia el escroto; varía de tamaño durante el día (aumenta con el llanto, el esfuerzo o la bipedestación y disminuye en decúbito).</li>
          <li><b>Hidrocele no comunicante (vaginal simple):</b> El proceso vaginal está cerrado proximalmente y el líquido queda confinado alrededor del testículo; es la forma más frecuente en adultos y en niños mayores tras el cierre tardío del trayecto.</li>
          <li><b>Hidrocele del cordón espermático (quiste del cordón / de Nuck en mujeres):</b> Obliteración proximal y distal con atrapamiento de líquido en un segmento intermedio del cordón, palpándose como una masa quística móvil por encima del testículo.</li>
          <li><b>Hidrocele abdominoscrotal:</b> Variante infrecuente en reloj de arena con extensión hacia el espacio retroperitoneal o preperitoneal a través del conducto inguinal.</li>
        </ul>

        <h4>Etiología y fisiopatología</h4>
        <p>En lactantes y niños es predominantemente <b>congénito</b>. En adolescentes y adultos suele ser <b>idiopático</b> (desequilibrio entre secreción mesotelial y absorción linfática de la túnica vaginal) o <b>secundario</b> a orquiepididimitis, traumatismo escrotal, torsión testicular o de apéndices, neoplasias testiculares (hasta 10% de los tumores testiculares debutan con hidrocele reactivo), cirugía inguinal/varicocelectomía previa (por ligadura linfática) o filariasis linfática en áreas endémicas.</p>

        <h4>Diagnóstico y estudio de imagen</h4>
        <p><b>Clínica y exploración:</b> Aumento de volumen escrotal indoloro, piriforme, liso y renitente que envuelve al testículo por su cara anterior y lateral, impidiendo con frecuencia palparlo por separado (a diferencia de la hernia inguinoescrotal, en el hidrocele no comunicante suele lograrse palpar el polo superior del cordón libre por debajo del anillo superficial). La <b>transiluminación</b> con luz fría es positiva (halo rojizo homogéneo), aunque puede ser negativa si la pared está engrosada o si el contenido es hemático (hematocele) o purulento (piocele).</p>
        <p><b>Ecografía escrotal:</b> Es el estudio de elección para confirmar líquido anecoico peri-testicular, diferenciarlo de hernia encarcerada o espermatocele y, fundamentalmente, descartar <b>patología parenquimatosa testicular oculta</b> cuando el testículo no es palpable.</p>

        <h4>Tratamiento</h4>
        <p><b>Conducta expectante:</b> En el hidrocele congénito del lactante se observa hasta los <b>12–24 meses de edad</b>, dado que la mayoría se resuelve espontáneamente al completarse la obliteración del proceso vaginal, salvo que coexista una hernia inguinal clínica.</p>
        <p><b>Reparación quirúrgica:</b> Indicada en hidroceles persistentes después de los 2 años, sintomáticos, voluminosos o con duda diagnóstica. En niños se realiza <b>abordaje inguinal</b> con ligadura alta del proceso vaginal (similar a la herniorrafia pediátrica); en adultos se prefiere el <b>abordaje escrotal</b> mediante técnica de <b>Jaboulay</b> (eversión de la túnica vaginal detrás del epidídimo), <b>Lord</b> (plicatura de la túnica sin disección extensa, útil en paredes delgadas con menor riesgo de hematoma) o escisión parcial en paredes muy engrosadas.</p>
        <p><b>Aspiración y escleroterapia:</b> La punción aislada tiene tasas muy altas de recidiva e infección y se reserva junto con agentes esclerosantes (doxiciclina, tetraciclina, polidocanol) únicamente para pacientes adultos con alto riesgo quirúrgico que rechazan o no toleran la cirugía.</p>

        <h3>VARICOCELE</h3>

        <h4>Definición y anatomía hemodinámica</h4>
        <p>El varicocele es la dilatación tortuosa y elongación anormal de las venas del <b>plexo pampiniforme</b> y de la vena testicular interna dentro del cordón espermático. Afecta aproximadamente al <b>15% de la población masculina general</b>, hasta al <b>35–40% de los varones con infertilidad primaria</b> y cerca del <b>70–80% con infertilidad secundaria</b>.</p>
        <p>Existe un marcado predominio <b>izquierdo (80–90%)</b>, bilateralidad en 10–20% (hasta 30–40% en estudios Doppler) y afectación derecha aislada infrecuente (&lt; 2%), explicada por factores anatómicos:</p>
        <ul>
          <li><b>Desembocadura en ángulo recto (90°):</b> La vena testicular izquierda drena perpendicularmente en la vena renal izquierda, sometida a mayor presión hidrostática y turbulencia que la vena testicular derecha (que desemboca oblicuamente en la vena cava inferior).</li>
          <li><b>Incompetencia o ausencia valvular:</b> Mayor frecuencia de válvulas ausentes o disfuncionales en el eje gonadal izquierdo.</li>
          <li><b>Fenómeno del cascanueces (<i>nutcracker</i>):</b> Compresión de la vena renal izquierda entre la aorta abdominal y la arteria mesentérica superior (cascanueces anterior) o entre la aorta y la columna vertebral (posterior).</li>
        </ul>
        <p>Un varicocele derecho aislado de aparición brusca, o uno izquierdo agudo que no colapsa en decúbito en pacientes mayores de 40 años, obliga a descartar <b>compresión retroperitoneal o trombo tumoral en la vena renal/cava</b> (clásicamente carcinoma de células renales).</p>

        <h4>Fisiopatología del daño testicular</h4>
        <p>El reflujo venoso altera el mecanismo de <b>intercambio de calor a contracorriente</b> entre la arteria testicular y el plexo pampiniforme, elevando la temperatura escrotal e intratesticular en <b>2 a 2.5 °C</b>. Esto desencadena estrés oxidativo por especies reactivas de oxígeno (ROS), fragmentación del ADN espermático, apoptosis de células germinales, disfunción de las células de Leydig y Sertoli, hipoxia local y reflujo de metabolitos renales/suprarrenales, lo que puede traducirse en <b>hipotrofia testicular</b> y alteraciones seminales (oligozoospermia, astenozoospermia y teratozoospermia o «patrón de estrés»).</p>

        <h4>Diagnóstico y clasificación clínica (Dubin y Amelar)</h4>
        <p>La exploración debe realizarse en un ambiente cálido, primero en <b>bipedestación</b> (en reposo y durante la <b>maniobra de Valsalva</b>) y luego en <b>decúbito supino</b> para comprobar el vaciamiento venoso:</p>

        <table>
          <thead>
            <tr>
              <th>Grado</th>
              <th>Hallazgo en la exploración física</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Subclínico</b></td>
              <td>No palpable ni visible en reposo ni con Valsalva; detectado únicamente por ecografía Doppler</td>
            </tr>
            <tr>
              <td><b>Grado I</b></td>
              <td>Palpable solo durante la maniobra de Valsalva en bipedestación</td>
            </tr>
            <tr>
              <td><b>Grado II</b></td>
              <td>Palpable en bipedestación en reposo sin necesidad de Valsalva, pero no visible</td>
            </tr>
            <tr>
              <td><b>Grado III</b></td>
              <td>Visible a través de la piel escrotal y palpable con facilidad en reposo («saco de gusanos»)</td>
            </tr>
          </tbody>
        </table>

        <ul>
          <li><b>Ecografía Doppler escrotal:</b> Confirma la clínica en exploraciones difíciles (escroto grueso, obesidad, hidrocele asociado o cirugía previa). Se considera diagnóstico un <b>diámetro venoso ≥ 3 mm</b> en reposo o con Valsalva acompañado de <b>reflujo venoso retrógrado sostenido (&gt; 1–2 segundos)</b>. Permite además medir el volumen testicular mediante la fórmula de Lambert (L × A × P × 0.71).</li>
          <li><b>Espermograma:</b> Indicado en adultos con deseo reproductivo o evaluación de fertilidad (al menos dos muestras separadas por 2–4 semanas).</li>
        </ul>

        <h4>Tratamiento</h4>
        <p>La mayoría de los varicoceles asintomáticos no requieren intervención. Las <b>indicaciones quirúrgicas o intervencionistas</b> establecidas son:</p>
        <ol>
          <li><b>Varicocele clínico palpable (grados I–III)</b> en varón infértil con alteración documentada en el espermograma (con pareja femenina evaluada sin causa absoluta de infertilidad).</li>
          <li><b>Adolescentes</b> con asimetría testicular significativa (<b>diferencia de volumen &gt; 20%</b> o &gt; 2 mL mantenida en controles seriados cada 6–12 meses).</li>
          <li><b>Dolor escrotal crónico</b> o sensación de pesadez atribuible al varicocele que no cede con medidas conservadoras (suspensorio escrotal, AINE, evitar bipedestación prolongada).</li>
        </ol>

        <p><b>Técnicas de reparación:</b></p>
        <ul>
          <li><b>Varicocelectomía microquirúrgica subinguinal o inguinal (Marmar / Goldstein):</b> Estándar de oro actual por tener las tasas más bajas de recurrencia (&lt; 1–2%) y de hidrocele posoperatorio (&lt; 1%), ya que la magnificación permite ligar selectivamente las venas espermáticas internas y gubernaculares preservando la <b>arteria testicular</b>, los <b>vasos linfáticos</b> y el conducto deferente.</li>
          <li><b>Abordaje retroperitoneal alto (Palomo):</b> Ligadura en masa por encima del anillo inguinal interno; presenta mayor tasa de hidrocele secundario (7–15%) por interrupción linfática y mayor recidiva si persisten colaterales cremastéricas.</li>
          <li><b>Abordaje laparoscópico:</b> Útil especialmente en varicoceles bilaterales, con preservación arterial y linfática bajo visión magnificada.</li>
          <li><b>Embolización o escleroterapia percutánea anterógrada/retrógrada:</b> Procedimiento endovascular ambulatorio bajo guía fluoroscópica, especialmente útil en <b>recurrencias posquirúrgicas</b> para mapear colaterales venosas persistentes.</li>
        </ul>
      `
  },

  'cirugia-8': {
    title: 'Tema 8: Peritonitis y Abscesos Intraabdominales',
    html: `
        <h3>ANATOMÍA Y FISIOLOGÍA DEL PERITONEO</h3>

        <p>El peritoneo es una membrana serosa formada por tejido monoestratificado de recubrimiento (mesotelio) sobre una base de tejido conectivo elástico que tapiza la cavidad abdominopélvica y se repliega sobre las vísceras, cubriendo una superficie aproximada de <b>1,5 a 2,0 m²</b>. Según el sector que recubre se divide en dos hojas con características propias:</p>

        <ul>
          <li><b>Peritoneo parietal:</b> Reforzado por la fascia transversalis, cubre las paredes abdominales y pélvicas, así como la cara inferior del diafragma. Está inervado por nervios somáticos (frénico, intercostales inferiores, subcostal, iliohipogástrico e ilioinguinal), lo que le confiere gran sensibilidad al dolor bien localizado.</li>
          <li><b>Peritoneo visceral:</b> Se apoya sobre la adventicia y muscular externa de los órganos del tubo digestivo y sobre la cápsula de Glisson del hígado, cubriendo las vísceras. Está inervado por nervios viscerales autónomos y es insensible al dolor somático directo (responde principalmente a distensión o tracción).</li>
        </ul>

        <h4>Funciones fisiológicas</h4>
        <ul>
          <li><b>Lubricación:</b> Produce líquido peritoneal (aproximadamente <b>50 mL</b>) que permite el deslizamiento sin fricción de las vísceras.</li>
          <li><b>Defensa:</b> Contiene macrófagos y células mesoteliales que fagocitan microorganismos e inician la respuesta inflamatoria.</li>
          <li><b>Transporte:</b> Actúa como una membrana semipermeable que permite el intercambio bidireccional de agua, electrolitos y solutos (fundamento de la diálisis peritoneal).</li>
        </ul>

        <h3>DEFINICIÓN Y FISIOPATOLOGÍA DE LA PERITONITIS</h3>

        <p>La <b>peritonitis</b> es la inflamación de la membrana serosa peritoneal debida a múltiples causas, resultante de una agresión bacteriana, química, por irradiación o por cuerpos extraños, siendo la etiología bacteriana la más relevante en cirugía.</p>

        <h4>Respuesta inicial y exudación</h4>
        <p>Ante la agresión se produce vasodilatación local para transportar células de defensa y un aumento progresivo de la permeabilidad capilar: inicialmente sale un líquido de baja densidad proteica (<b>trasudado</b>), que luego se enriquece en proteínas (opsoninas, fibrinógeno) y leucocitos polimorfonucleares (<b>exudado</b>), evolucionando a <b>material purulento</b> si persiste la contaminación bacteriana.</p>

        <h4>Defensa celular y mecanismos de bloqueo</h4>
        <ul>
          <li><b>Respuesta inmune celular:</b> Migración masiva de leucocitos polimorfonucleares, mastocitos y macrófagos para potenciar la fagocitosis bacteriana.</li>
          <li><b>Formación de fibrina:</b> La activación de la cascada de coagulación y del complemento genera depósitos de fibrina que actúan como un «pegamento» biológico para adherir asas y epiplón, intentando aislar o localizar la infección mediante plastrones o abscesos.</li>
        </ul>

        <h4>Reacción regional: Ley de Stokes-Bernard</h4>
        <p>La inflamación de la serosa peritoneal afecta de manera opuesta a las musculaturas adyacentes:</p>
        <ul>
          <li><b>Parálisis del músculo liso visceral:</b> Origina un <b>íleo paralítico</b> con detención del tránsito intestinal, distensión abdominal y acumulación de secreciones en la luz digestiva.</li>
          <li><b>Contractura del músculo estriado parietal:</b> Se expresa clínicamente como defensa muscular involuntaria o <b>«abdomen en tabla»</b>.</li>
        </ul>

        <h4>Secuestro de líquidos («Tercer Espacio»)</h4>
        <p>La inflamación extensa provoca un secuestro masivo de líquido rico en proteínas y electrolitos en la cavidad peritoneal, la pared edematosa y la luz intestinal. Este volumen deja de estar disponible para la circulación efectiva, causando hipovolemia, desequilibrio hidroelectrolítico e isquemia tisular relativa.</p>

        <h4>Falla de los mecanismos de control</h4>
        <p>Cuando el bloqueo local fracasa, ocurre <b>translocación bacteriana</b> y paso de endotoxinas al torrente sanguíneo, desencadenando sepsis, <b>shock séptico</b> (agravado por la hipovolemia del tercer espacio) y <b>falla multiorgánica</b> por hipoperfusión y toxicidad sistémica.</p>

        <h3>CLASIFICACIÓN DE LA PERITONITIS</h3>

        <ul>
          <li><b>Por extensión:</b>
            <br>• <i>Localizada o focalizada:</i> Limitada a un compartimiento o cuadrante específico por inflamación visceral contigua (p. ej., fosa ilíaca derecha o absceso periapendicular).
            <br>• <i>Generalizada o difusa:</i> Compromete toda la cavidad peritoneal, habitualmente tras desbordarse un foco inicialmente localizado.</li>

          <li><b>Por agente causal:</b>
            <br>• <i>Sépticas (bacterianas):</i> Producidas por microorganismos (predominantemente bacilos coliformes aerobios gramnegativos, anaerobios y flora ginecológica) que superan las defensas peritoneales.
            <br>• <i>Asépticas (químicas o por cuerpo extraño):</i> Irritación peritoneal inicial sin bacterias por escape de jugo gástrico, bilis, jugo pancreático, sangre, orina o quimo, o por introducción de talco, almidón, gasas o fármacos.</li>

          <li><b>Por origen y evolución clínica:</b>
            <br>• <i>Primaria (espontánea):</i> Infección habitualmente monobacteriana por vía hematógena o linfática sin pérdida de integridad de víscera hueca (cirrosis con ascitis, diálisis peritoneal, lactantes).
            <br>• <i>Secundaria:</i> La más frecuente; polimicrobiana, originada por perforación de víscera hueca, gangrena, isquemia, trauma o dehiscencia posquirúrgica.
            <br>• <i>Terciaria:</i> Cuadro difuso, persistente o recurrente tras un tratamiento quirúrgico inicial fallido, típico de pacientes críticos o inmunosuprimidos.</li>

          <li><b>Por tiempo de evolución:</b> <b>Agudas</b> (evolución rápida en horas o pocos días por perforación, infección o estrangulación) y <b>crónicas</b> (instalación lenta e insidiosa, como la peritonitis tuberculosa).</li>
        </ul>

        <h3>CLASIFICACIÓN DE CHRISTMANN (SÍNDROMES DEL ABDOMEN AGUDO)</h3>

        <p>La clasificación de <b>Christmann</b> sistematiza el abdomen agudo quirúrgico en cinco grandes síndromes según su fisiopatología, clínica y urgencia quirúrgica:</p>

        <table>
          <thead>
            <tr>
              <th>Síndrome</th>
              <th>Etiología frecuente</th>
              <th>Mecanismo fisiopatológico</th>
              <th>Cuadro clínico orientador</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Inflamatorio</b></td>
              <td>Apendicitis aguda, colecistitis, diverticulitis, pancreatitis aguda, abscesos</td>
              <td>Inflamación visceral progresiva con irritación peritoneal local o difusa</td>
              <td>Dolor de instalación gradual que se localiza en el cuadrante afectado, fiebre, náuseas/vómitos y defensa muscular</td>
            </tr>
            <tr>
              <td><b>Obstructivo</b></td>
              <td>Bridas/adherencias, hernias encarceradas, vólvulos, neoplasias, íleo biliar, fecaloma</td>
              <td>Interrupción mecánica o funcional del tránsito intestinal con distensión proximal y tercer espacio</td>
              <td>Dolor cólico, distensión abdominal, vómitos (alimentarios, biliosos o fecaloideos) y detención de gases y heces</td>
            </tr>
            <tr>
              <td><b>Perforativo</b></td>
              <td>Úlcera péptica perforada, divertículo perforado, traumatismo abdominal abierto o cerrado</td>
              <td>Ruptura de víscera hueca con salida brusca de contenido ácido, biliar o fecal al peritoneo y neumoperitoneo</td>
              <td>Dolor súbito e intensísimo («en puñalada»), abdomen en tabla, abolición de la matidez hepática (signo de Jobert) y rápida sepsis</td>
            </tr>
            <tr>
              <td><b>Hemorrágico</b></td>
              <td>Embarazo ectópico roto, rotura esplénica o hepática traumática, aneurisma aórtico roto, quiste ovárico hemorrágico</td>
              <td>Hemorragia intraabdominal aguda (hemoperitoneo) con caída crítica del volumen intravascular</td>
              <td>Dolor abdominal asociado a palidez, sudoración fría, taquicardia, hipotensión arterial y signos de shock hipovolémico</td>
            </tr>
            <tr>
              <td><b>Oclusivo vascular</b></td>
              <td>Isquemia mesentérica aguda (embolia o trombosis arterial/venosa mesentérica), estrangulación</td>
              <td>Interrupción brusca del flujo sanguíneo esplácnico con hipoxia, infarto intestinal y gangrena</td>
              <td>Dolor abdominal severo y desproporcionado respecto a los hallazgos iniciales del examen físico, seguido de acidosis y shock</td>
            </tr>
          </tbody>
        </table>

        <h3>CLÍNICA EN FASE DE ESTADO Y SIGNOS DE IRRITACIÓN PERITONEAL</h3>

        <p>En la fase de estado el paciente adopta una posición inmóvil en decúbito dorsal para evitar el dolor, presenta <b>facies hipocrática</b> en estadios avanzados (rasgos afilados, ojos hundidos y mucosas secas), fiebre, taquicardia, taquipnea, vómitos y signos de hipoperfusión o shock.</p>

        <h4>Signos físicos clave</h4>
        <ul>
          <li><b>Defensa o rigidez abdominal («vientre en tabla»):</b> Contractura involuntaria y sostenida de los músculos de la pared abdominal, con abolición de la movilidad respiratoria.</li>
          <li><b>Signo de Blumberg:</b> Dolor agudo al descomprimir bruscamente tras presionar suavemente la fosa ilíaca derecha (rebote localizado).</li>
          <li><b>Signo de Guéneau de Mussy:</b> Dolor intenso a la descompresión brusca en cualquier región del abdomen (rebote generalizado, indicativo de peritonitis difusa).</li>
          <li><b>Signo de Rovsing:</b> Dolor referido a la fosa ilíaca derecha al comprimir la fosa ilíaca izquierda por desplazamiento retrógrado del gas colónico.</li>
          <li><b>Signo de Jobert:</b> Desaparición de la matidez hepática normal a la percusión, sustituida por timpanismo debido a aire libre subdiafragmático (neumoperitoneo).</li>
          <li><b>Silencio auscultatorio:</b> Abolición de los ruidos hidroaéreos por íleo paralítico reflejo.</li>
        </ul>

        <h3>DIAGNÓSTICO</h3>

        <ul>
          <li><b>Clínico (90%):</b> Anamnesis detallada y examen físico sistemático (inspección con abdomen distendido e inmóvil, silencio auscultatorio, palpación con abdomen en tabla y rebote positivo, percusión timpánica o con pérdida de matidez prehepática).</li>
          <li><b>Laboratorio:</b> Hemograma completo (leucocitosis con neutrofilia o leucopenia en sepsis grave, hemoconcentración por tercer espacio o anemia en hemorragia), química sanguínea e ionograma (deshidratación y trastornos electrolíticos) y función renal (urea/creatinina para detectar lesión renal aguda prerrenal).</li>
          <li><b>Estudios de imagen y procedimientos:</b>
            <br>• <i>Radiografía simple de abdomen de pie y tórax de pie:</i> Permite detectar <b>neumoperitoneo</b> (aire libre bajo las cúpulas diafragmáticas o <b>signo de Popper</b>), desviación del ombligo hacia la derecha en úlcera perforada (<b>signo de Chutro</b>), asas dilatadas con niveles hidroaéreos por íleo o imagen de vidrio esmerilado por líquido libre.
            <br>• <i>Ecografía abdominal:</i> Alta sensibilidad para colecciones líquidas y abscesos (zonas anecoicas o hipoecoicas).
            <br>• <i>Tomografía computarizada (TC) de abdomen:</i> <b>Estándar de oro</b> para identificar la etiología exacta, colecciones complejas y gas extraluminal.
            <br>• <i>Punción abdominal / paracentesis diagnóstica:</i> Útil en casos dudosos o ascitis para estudio citoquímico, Gram y cultivo.</li>
        </ul>

        <h3>PLAN DE TRATAMIENTO</h3>

        <h4>Reanimación y soporte hidroelectrolítico</h4>
        <p>Acceso venoso adecuado (catéter central en pacientes graves o inestables), hidratación intravenosa agresiva con cristaloides para compensar el tercer espacio, corrección electrolítica, monitoreo estricto de diuresis y colocación de <b>sonda nasogástrica</b> para descompresión digestiva.</p>

        <h4>Antibioticoterapia (Ley de Stone)</h4>
        <p>La <b>Ley de Stone</b> establece que en la peritonitis secundaria de origen digestivo bajo el esquema antibiótico empírico debe cubrir simultáneamente dos grupos bacterianos predominantes: <b>bacilos gramnegativos aerobios</b> (principalmente <i>Escherichia coli</i>) y <b>bacterias anaerobias</b> (principalmente <i>Bacteroides fragilis</i>).</p>
        <ul>
          <li><b>Cefalosporina de tercera generación + Metronidazol:</b> Por ejemplo, ceftriaxona + metronidazol.</li>
          <li><b>Fluoroquinolona + Metronidazol:</b> Por ejemplo, ciprofloxacina + metronidazol (alternativa en alergia a betalactámicos).</li>
          <li><b>Monoterapia con carbapenémicos:</b> Imipenem o meropenem en cuadros graves, sepsis abdominal severa o peritonitis terciaria (cubren ambos espectros).</li>
        </ul>

        <h4>Tratamiento quirúrgico</h4>
        <p>Control definitivo y erradicación del foco contaminante (apendicectomía, rafia o resección de perforación, drenaje) acompañado de lavado peritoneal exhaustivo. La <b>laparotomía mediana</b> es el abordaje de elección por su rapidez y amplia exposición cuando el foco es incierto o la peritonitis es difusa; pueden emplearse incisiones dirigidas (como Kocher o Pfannenstiel) cuando el origen está bien localizado.</p>

        <h3>COMPLICACIONES Y SECUELAS</h3>

        <ul>
          <li><b>Complicaciones sistémicas y agudas:</b> Hipovolemia severa y shock séptico por tercer espacio y vasodilatación esplácnica; insuficiencia renal aguda prerrenal; insuficiencia respiratoria (atelectasias basales y derrame pleural reactivo por elevación diafragmática, dolor y distensión); abscesos hepáticos y septicemia.</li>
          <li><b>Evolución del foco y secuelas tardías:</b> El proceso puede resolverse si es pequeño, bloquearse formando un plastrón o absceso, o difundirse a toda la cavidad. A largo plazo pueden persistir abscesos residuales de pared o cavidad y desarrollarse <b>peritonitis plástica</b> con adherencias fibrinosas capaces de provocar obstrucción intestinal mecánica recurrente.</li>
        </ul>

        <h3>ABSCESOS INTRAABDOMINALES</h3>

        <p>Son colecciones localizadas de pus, detritos celulares, enzimas y microorganismos (habitualmente polimicrobianos: <i>E. coli</i>, <i>Bacteroides</i>, enterococos y ocasionalmente hongos) rodeadas por una pseudocápsula fibrosa formada por la respuesta inmunitaria tras perforación visceral, cirugía abdominal, trauma o diseminación contigua.</p>

        <h4>Etapas de formación</h4>
        <ol>
          <li><b>Contaminación inicial:</b> Llegada de bacterias a la cavidad peritoneal y activación inflamatoria aguda.</li>
          <li><b>Localización y flemón:</b> Epiplón mayor, mesenterio y asas adyacentes bloquean el foco formando inicialmente una masa inflamatoria sólida (flemón) que luego se licúa.</li>
          <li><b>Formación de cápsula y pus:</b> La lisis de granulocitos libera enzimas que generan pus, mientras una cápsula fibrosa encierra la colección creando un microambiente hipóxico y ácido que favorece a los anaerobios.</li>
          <li><b>Expansión:</b> Sin drenaje, el aumento de presión osmótica interna expande el absceso, perpetuando fiebre en picos, dolor y riesgo de bacteriemia o sepsis.</li>
        </ol>

        <h4>Clínica según localización anatómica</h4>
        <ul>
          <li><b>Intraperitoneales:</b>
            <br>• <i>Subfrénicos:</i> Tos seca, disnea, dolor en hipocondrio o referido al hombro por irritación del nervio frénico, abolición del murmullo vesicular y derrame pleural o atelectasia basal.
            <br>• <i>Pélvicos (fondo de saco de Douglas):</i> Dolor hipogástrico, tenesmo rectal, diarrea mucosa, polaquiuria por irritación vesical y masa dolorosa abombada al tacto rectal o vaginal.
            <br>• <i>Mesentéricos / interasas:</i> Fiebre persistente en agujas, taquicardia, dolor abdominal localizado e íleo paralítico.</li>
          <li><b>Retroperitoneales:</b>
            <br>• <i>Perinéfricos:</i> Fiebre persistente, escalofríos y dolor lumbar o en flanco (a veces irradiado a la ingle).
            <br>• <i>Del músculo psoas:</i> Fiebre, dolor lumbar o en flanco y posición antálgica en flexión de cadera con dolor a la extensión (signo del psoas).</li>
          <li><b>Viscerales:</b>
            <br>• <i>Hepáticos:</i> Fiebre con escalofríos, dolor en hipocondrio derecho, hepatomegalia dolorosa, náuseas, pérdida de peso, ictericia y dolor referido al hombro derecho.
            <br>• <i>Esplénicos:</i> Fiebre, dolor en hipocondrio izquierdo y leucocitosis marcada.
            <br>• <i>Pancreáticos:</i> Dolor epigástrico intenso, fiebre alta, escalofríos, vómitos e intolerancia oral tras pancreatitis aguda grave.</li>
        </ul>

        <h4>Diagnóstico y tratamiento de los abscesos</h4>
        <ul>
          <li><b>Diagnóstico:</b> Fiebre persistente («en agujas») posoperatoria o tras cuadro abdominal, leucocitosis marcada y hemocultivos. La <b>TC de abdomen con contraste</b> es el estándar de oro (colección hipodensa con pared captante y burbujas de gas extraluminal); la <b>ecografía</b> es útil en hipocondrio derecho, pelvis, niños y embarazadas; la <b>radiografía de tórax</b> muestra elevación o inmovilidad del hemidiafragma y derrame pleural basal en abscesos subfrénicos.</li>
          <li><b>Tratamiento:</b> Antibioticoterapia de amplio espectro combinada con evacuación del pus. El <b>drenaje percutáneo guiado por ecografía o TC</b> mediante catéter multipropósito es el procedimiento de elección en colecciones accesibles y bien delimitadas. El <b>drenaje quirúrgico</b> (laparoscópico o por laparotomía) se reserva para abscesos múltiples, multiloculados, inaccesibles por vía percutánea o asociados a necrosis/fístula activa. Pueden manejarse inicialmente con antibióticos sin drenaje los abscesos muy pequeños (<b>&lt; 2–3 cm</b>) o aquellos que drenan espontáneamente hacia la luz intestinal o la piel.</li>
        </ul>
      `
  },

  'cirugia-9': {
    title: 'Tema 9: Obstrucción Intestinal',
    html: `
        <h3>EMBRIOLOGÍA Y ANATOMÍA DEL COLON</h3>

        <p>Deriva del intestino primitivo (intestino medio hasta 2/3 del transverso y la cloaca dividida por el tabique urorrectal; intestino posterior hasta el recto), con herniación fisiológica (semanas 6–10), rotación antihoraria de 270° alrededor de la arteria mesentérica superior y retorno/fijación (semanas 10–12). Su pared consta de mucosa (criptas de Lieberkühn, colonocitos, células caliciformes en aumento hacia el recto y GALT), submucosa (plexo de Meissner), muscular externa (circular interna y longitudinal en tres tenias —libre, omental y mesocólica— con plexo de Auerbach) y serosa/adventicia.</p>

        <p>Comprende colon ascendente (flanco/hipocondrio derecho hasta el hígado), transverso (móvil entre ángulos cólicos), descendente (fijo por fascia de Toldt II), sigmoides y recto. Está irrigado por la arteria mesentérica superior (mitad derecha, bifurcación en «T» a 2 cm) y la mesentérica inferior (mitad izquierda y recto superior hasta S3), drenando al sistema porta hepático (VMS y VMI hacia esplénica/tronco porta, con anastomosis portocava rectal) e inervado por plexos entéricos, vago/esplácnicos pélvicos (parasimpático) y esplácnicos (simpático), sensible a distensión y espasmo.</p>

        <h3>ÍLEO</h3>

        <p>El íleo es un término médico que se utiliza para describir una falta de movimiento en los intestinos, lo que impide que los alimentos, los líquidos y los gases avancen correctamente por el sistema digestivo. Es importante distinguir que, a diferencia de una obstrucción mecánica (donde algo físico como un tumor o una cicatriz bloquea el paso), el íleo suele ser un problema "eléctrico" o muscular: el intestino simplemente deja de contraerse (peristaltismo).</p>

        <h3>FISIOPATOLOGÍA</h3>

        <p>La fisiopatología de la obstrucción intestinal mecánica en el colon es un proceso dinámico donde un bloqueo físico desencadena una cascada de eventos que pueden progresar rápidamente desde una simple molestia hasta una emergencia quirúrgica.</p>

        <p>A diferencia del intestino delgado, el colon maneja una carga bacteriana mucho mayor y un contenido más sólido, lo que dicta su respuesta al cierre del tránsito.</p>

        <h4>Fase de Acumulación y Distensión</h4>
        <p>Cuando ocurre el bloqueo, el contenido intestinal (gas, líquido y heces) se detiene.</p>
        <ul>
          <li><b>Aumento de Gas:</b> El 70% proviene del aire deglutido y el resto de la fermentación bacteriana. Al no poder avanzar, el colon se distiende.</li>
          <li><b>Ley de Laplace:</b> Esta ley física explica por qué el ciego es el sitio con mayor riesgo de perforación. Dicta que la tensión de la pared es proporcional al radio.</li>
        </ul>

        <h4>Alteraciones Hidroelectrolíticas</h4>
        <p>La distensión de la pared intestinal no es solo física; altera la función celular:</p>
        <ul>
          <li><b>Secuestro de líquidos:</b> La presión intraluminal dificulta la absorción de agua y sodio, y estimula la secreción de agua hacia la luz intestinal ("tercer espacio").</li>
          <li><b>Vómitos (Tardíos):</b> A diferencia de la obstrucción alta, aquí los vómitos aparecen tarde y suelen ser de características fecaloides debido al sobrecrecimiento bacteriano.</li>
        </ul>

        <h4>Compromiso Vascular (Isquemia)</h4>
        <p>Si la presión intraluminal supera la presión de los capilares y venas de la pared intestinal:</p>
        <ul>
          <li><b>Congestión Venosa:</b> El retorno sanguíneo se detiene, causando edema en la mucosa.</li>
          <li><b>Isquemia Arterial:</b> El flujo de sangre oxigenada se interrumpe.</li>
          <li><b>Necrosis:</b> La pared se debilita y pierde su integridad estructural.</li>
        </ul>

        <h4>Translocación Bacteriana y Perforación</h4>
        <p>Esta es la fase crítica que pone en riesgo la vida:</p>
        <ul>
          <li><b>Ruptura de la barrera:</b> La mucosa dañada permite que las bacterias gramnegativas y anaerobios del colon pasen al torrente sanguíneo o a la cavidad peritoneal.</li>
          <li><b>Peritonitis:</b> Si hay perforación (frecuentemente en el ciego o en el sitio del tumor/vólvulo), se produce una respuesta inflamatoria sistémica masiva y shock séptico.</li>
        </ul>

        <p><b>Nota Clínica:</b> La causa más frecuente de obstrucción mecánica en el colon en adultos es el adenocarcinoma de colon, seguido por la enfermedad diverticular y los vólvulos.</p>

        <h3>CLASIFICACIÓN DE LAS OBSTRUCCIONES</h3>

        <p>Se pueden clasificar según las causas que lo provocan, el compromiso vascular y tiempo de evolución.</p>

        <p><b>Según las causas:</b> De causa mecánica (ej. Tumores, adherencias) cuyo tratamiento es esencialmente quirúrgico; de causa funcional por parálisis (ej. Causas reflejas, miopatías, neurolépticos) cuyo tratamiento es predominantemente médico; y de causa mixta en donde confluyen causas mecánicas como funcionales o reflejas.</p>

        <h4>Clasificación según el Grado de Obstrucción</h4>
        <p>No todos los bloqueos son iguales en intensidad:</p>
        <ul>
          <li><b>Obstrucción Simple:</b> El tránsito está interrumpido, pero el riego sanguíneo del intestino está intacto.</li>
          <li><b>Obstrucción con Estrangulación:</b> Es una emergencia absoluta. Aquí, además del bloqueo, se corta el suministro de sangre (isquemia). Esto puede llevar rápidamente a necrosis (muerte del tejido) y perforación.</li>
        </ul>

        <h4>Clasificación según el Mecanismo (Subdivisión Etiológica)</h4>
        <ul>
          <li><b>Causas Intraluminales (Dentro del tubo):</b> Cosas que están flotando dentro y se atascan: cuerpos extraños; íleo biliar (un cálculo grande de la vesícula que pasa al intestino); parásitos (como grandes ovillos de Áscaris); impactación fecal (fecaloma).</li>
          <li><b>Causas Intramurales (En la pared):</b> El problema es la propia estructura del intestino: tumores (neoplasias); estenosis por inflamación (como en la Enfermedad de Crohn); hematomas de la pared.</li>
          <li><b>Causas Extrínsecas (Fuera del tubo):</b> Algo externo que aprieta el intestino desde afuera: bridas y adherencias (Causa #1 tras cirugías); hernias (el intestino se sale por un orificio y se queda atrapado); vólvulo (el intestino se tuerce sobre su propio eje, como un caramelo envuelto).</li>
        </ul>

        <p><b>Según el tiempo de producción:</b> Agudas (las que se producen en horas o pocos días) y crónicas (que llevan un tiempo prolongado de evolución con síntomas o cuadros suboclusivos intermitentes).</p>

        <h3>OBSTRUCCIÓN INTESTINAL</h3>

        <p>Consiste en la detención completa y persistente del tránsito intestinal normal, debido a un bloqueo de la luz por obstáculos o por alteración en la motilidad.</p>

        <h4>Síntomas clínicos</h4>
        <p>Los síntomas dependen de la ubicación, si la obstrucción es parcial o total, de la duración, del compromiso vascular y de la repercusión sistémica en casos avanzados.</p>
        <p>El cuadro más típico comienza con dolores cólicos por el incremento de la motilidad por arriba de la obstrucción, vómitos, ausencia de deposiciones y falta de eliminación de gases por el ano y distensión abdominal.</p>

        <h4>Síntomas generales</h4>
        <p>Estos dependen de la deshidratación e hipovolemia (hipotensión, taquicardia) y en casos de estrangulación (fiebre, leucocitosis, sumado a un aumento de la sensibilidad abdominal o del saco herniario). No siempre puede descartarse la estrangulación clínicamente como lo demuestra que alrededor de la mitad de los casos con estrangulación en la exploración quirúrgica no fueron diagnosticados previamente.</p>

        <h4>Examen físico</h4>
        <ul>
          <li><b>Inspección:</b> Permite observar la distensión que en el caso del intestino delgado ocupa principalmente la zona periumbilical o en el caso del colon el marco colónico pero cuando hay válvula ileocecal no continente ocupa todo el abdomen. La distensión al comienzo puede ser localizada e incluso disminuir ("Tumor fantasma") por las contracciones intestinales, produciendo ruidos hidroaéreos audibles con la ayuda del estetoscopio y algunas veces sin recurrir a él. Esto es lo que se conoce como síndrome de Koning. Debe tenerse presente que la motilidad disminuye con la duración de la obstrucción.</li>
          <li><b>Palpación:</b> La palpación del abdomen debe extenderse a todas las zonas herniarias en busca de la probable causa. Debe tenerse presente que pequeños orificios herniarios pueden comprometer pequeñas porciones de intestino. La existencia en una zona herniaria con dolor, distensión, aumento de la temperatura local, edema y congestión, indica la existencia de estrangulación que requiere un tratamiento quirúrgico inmediato. En abdomen la existencia de dolor y signos de inflamación y defensa peritoneal indica también un compromiso isquémico importante.</li>
          <li><b>Percusión:</b> La percusión donde hay asas distendidas da lugar a un ruido timpánico o de tambor; cuando la distensión no es generalizada y es localizada a una asa intestinal, se le conoce como signo de von Wahl.</li>
          <li><b>Auscultación:</b> Es útil para saber si hay peristaltismo o no. Cuando la obstrucción es parcial el pasaje de líquidos produce ruidos hidroaéreos al pasar por la zona estrechada acompañada con el alivio de la distensión y el dolor. La ausencia total de ruidos intestinales se observa en los íleos paralíticos o como etapa avanzada de obstrucciones totales. La auscultación también es importante en el control evolutivo para detectar la recuperación del peristaltismo.</li>
          <li><b>Tacto rectal:</b> El tacto rectal permite descartar alguna patología causante de obstrucción baja como un fecaloma o un tumor, aunque esta última causa raramente produce una obstrucción a este nivel. Lo más frecuente de encontrar es una ampolla rectal vacía. El tacto puede revelar también un saco de Douglas doloroso o ocupado en el caso de carcinomatosis, absceso, etc. La existencia de sangre en el dedo del guante nos puede hacer pensar en invaginación o compromiso isquémico. El tacto rectal permite realizar mejor la palpación del abdomen al lograr una relajación de la pared abdominal, desviando la atención del paciente (Maniobra de Yódice-Sanmartino).</li>
        </ul>

        <h4>Epidemiología</h4>
        <p>Es una de las patologías quirúrgicas bastante frecuente en cirugía general de emergencia después de la apendicitis aguda. Representa del 3 al 20% de todas las admisiones al servicio de cirugía de emergencia.</p>

        <h4>Causas de obstrucción intestinal (intestino delgado)</h4>
        <ul>
          <li><b>Bridas y adherencias:</b> Primera causa; puede ser congénita, neoplásica e inflamatoria (60% y 90% de los casos).</li>
          <li><b>Hernias externas complicadas:</b> 10% al 15% de los casos de obstrucción intestinal.</li>
          <li><b>Divertículo de Meckel:</b> 20% y 40% de los casos de obstrucción intestinal.</li>
          <li><b>Vólvulo del intestino delgado:</b> 0.5% y 2.5% de los casos.</li>
          <li><b>Invaginación e intususcepción:</b> 5% de los casos (adultos) y 90% (niños).</li>
          <li><b>Íleo biliar:</b> 1% y 4% de los casos.</li>
          <li><b>Parasitarias:</b> &lt; 1% y 3% de los casos (Áscaris lumbricoides).</li>
          <li><b>Estrechez inflamatoria:</b> Tuberculosis y enfermedad de Crohn: 25% de los casos (Crohn), 40% a 80% de los casos (tuberculosis).</li>
          <li><b>Tumores:</b> Benignos o malignos: 5% y 20% de los casos.</li>
        </ul>

        <p><b>Síntomas:</b> Los síntomas de obstrucción del intestino delgado son dolor abdominal tipo cólico, náusea, vómito y estreñimiento.</p>

        <h4>Causas de obstrucción en el intestino grueso y escala de bristol</h4>
        <ul>
          <li><b>Fecaloma:</b> Es la impactación de material fecal (98% en el recto); se presenta en pacientes postrados o con problemas neurológicos. También puede presentarse en pacientes con aganglionosis colónica o enfermedad de Hirschsprung.
            <br><i>Síntomas:</i> Dolor epigástrico, pesadez pelviana, sensación defecatoria continua, constipación pertinaz (duradera y persistente) asociada a diarreas por rebosamiento que no calman la sensación defecatoria, hemorragias y eventualmente perforación rectal por impactación del fecaloma en la mucosa rectal. Son siempre accesibles al tacto rectal, lo que permite hacer el Dx y evaluar la consistencia, adherencia y despegamiento de la pared.
            <br><i>Escala de Bristol:</i> En la escala de Bristol se considera fecaloma cuando las heces son de consistencia dura, es decir en trozos separados, siendo el <b>Tipo 1</b>:
            <br>— <b>Tipo 1:</b> Trozos duros separados, como nueces o excrementos de cabra (difíciles de evacuar / fecaloma).
            <br>— <b>Tipo 2:</b> Con forma de salchicha, pero grumosa o abultada.
            <br>— <b>Tipo 3:</b> Como una salchicha, pero con grietas en su superficie.
            <br>— <b>Tipo 4:</b> Como una salchicha o serpiente, lisa y blanda.
            <br>— <b>Tipo 5:</b> Bolitas blandas con bordes definidos (fáciles de evacuar).
            <br>— <b>Tipo 6:</b> Trozos blandos y esponjosos con bordes irregulares (pastosa).
            <br>— <b>Tipo 7:</b> Acuosa, sin trozos sólidos, totalmente líquida.</li>
          <li><b>Vólvulo de ciego:</b> Resulta de la falta de fijación del colon derecho. La rotación se lleva a cabo alrededor de los vasos sanguíneos ileocólicos y ocurre afección vascular en forma precoz. Las radiografías simples de abdomen muestran una estructura característica llena de aire, en forma de riñón, en el cuadrante superior izquierdo (en oposición al sitio de la obstrucción) y el enema con Gastrografin confirma la obstrucción al nivel del vólvulo. A diferencia del vólvulo sigmoide, el cecal nunca puede destorcerse por medios endoscópicos. Como hay afección vascular en forma temprana, cuando se establece el diagnóstico es necesaria la exploración quirúrgica. Con frecuencia se practica en forma segura una hemicolectomía derecha con anastomosis ileocólica primaria a fin de evitar recurrencias; la destorsión simple o junto con cecopexia se acompañan de una tasa elevada de recurrencia.
            <br><i>Síntomas:</i> Forma fulminante (inicio brusco, dolor intenso, náuseas, vómitos; catástrofe abdominal), forma obstructiva aguda (con todas las características de una O.I.) o forma rara (síntomas intermitentes, crónicos de dolor, de resolución espontánea).</li>
          <li><b>Vólvulo sigmoide:</b> Se diferencia del vólvulo cecal o del colon transverso por el aspecto en las radiografías simples del abdomen. Produce un aspecto característico de tubo interno doblado o grano de café, con la convexidad del asa situada en el cuadrante superior derecho (en oposición al sitio de obstrucción). El enema con Gastrografin muestra un estrechamiento en el sitio del vólvulo y un pico de pájaro patognomónico. A menos que existan signos obvios de gangrena o peritonitis, el tratamiento inicial consiste en reanimación seguida de destorsión endoscópica (con mayor facilidad mediante proctoscopio rígido, o también sigmoidoscopio o colonoscopio flexible), pudiendo insertarse una sonda rectal para conservar la descompresión. Aunque tienen éxito para reducir el vólvulo sigmoide en la mayoría de los pacientes, el riesgo de recurrencia es alto (40%), por lo que debe efectuarse una colectomía sigmoidea electiva una vez estabilizado y preparado el intestino.
            <br><i>Clasificación:</i> <b>Grado I</b> (vólvulo de menos de 180°, asintomático, descubierto accidentalmente en el examen radiológico y de evolución progresiva); <b>Grado II</b> (vólvulo de más de 180°, con obstrucción parcial que se reduce espontáneamente o con maniobras endoscópicas); <b>Grado III</b> (vólvulo de más de 180°, con obstrucción completa en asa cerrada y alteración circulatoria reversible, permaneciendo el asa viable); <b>Grado IV</b> (vólvulo de más de 180°, con obstrucción completa en asa cerrada y alteración circulatoria irreversible).</li>
          <li><b>Diverticulitis:</b> En 67% de diverticulitis se presenta obstrucción intestinal. Se refiere a la inflamación e infección relacionadas con un divertículo y ocurre en 10 a 25% de personas con diverticulosis por perforación (macroscópica o microscópica) de un divertículo, que origina contaminación, inflamación e infección. La gama de afección va desde diverticulitis leve, no complicada (tratamiento ambulatorio con antibióticos orales de amplio espectro y dieta con residuo bajo), hasta perforación libre con peritonitis difusa que requiere laparotomía de urgencia. La mayoría presenta dolor en cuadrante inferior izquierdo con fiebre o sin ella y leucocitosis; puede haber una masa. Las radiografías simples detectan aire intraabdominal libre y la CT define inflamación pericólica, flemón o absceso. Están relativamente contraindicados enemas de contraste, endoscopia o ambas por riesgo de perforación; el diagnóstico diferencial incluye afección maligna, colitis isquémica, colitis infecciosa y enfermedad intestinal inflamatoria.
            <br><i>Diverticulitis complicada:</i> Incluye diverticulitis con absceso, obstrucción, peritonitis difusa (perforación libre) o fístulas entre colon y estructuras adyacentes (colovesical, colovaginal y coloentérica como secuelas a largo plazo). Se utiliza la estadificación de <b>Hinchey</b>: <b>Etapa I</b> (inflamación del colon con un absceso pericólico relacionado), <b>Etapa II</b> (inflamación del colon con absceso retroperitoneal o pélvico), <b>Etapa III</b> (peritonitis purulenta) y <b>Etapa IV</b> (peritonitis fecal). El tratamiento depende del estado clínico total y el grado de contaminación e infección peritoneales.</li>
          <li><b>Adenocarcinoma:</b> Causa el 50% de las obstrucciones colónicas. La mayor parte son de colon izquierdo, principalmente de sigmoide, por ser más escirros, infiltrantes y en virola, mientras que en el colon derecho predominan las formas polipoideas que obstruyen la luz más tardíamente. Es importante diagnosticar estos pacientes cuando tienen cuadros suboclusivos (dolor, distensión, ruidos hidroaéreos y falsas diarreas) para llevarlos a cirugía electiva; alrededor del 30% logra recanalización con descompresión intestinal, corticoides y antibióticos. Si el paciente tiene válvula ileocecal continente, la distensión del ciego por encima de 10 cm (diámetro transversal) es indicación perentoria de cirugía por el peligro de perforación y peritonitis. En neoplasias de colon derecho hasta el ángulo esplénico el colon distal está relativamente limpio, facilitando hemicolectomía derecha simple o extendida con anastomosis ileocolónica; en colon izquierdo se evalúa colostomía derivativa o resección con limpieza intraoperatoria (o resección local si es factible sin tratamiento radical, y como tercera opción bypass u ostomía de derivación).</li>
        </ul>

        <h4>Laboratorios</h4>
        <p>Es importante el hemograma por la posibilidad de anemia (más en relación con la enfermedad causal) o leucocitosis (signo de peritonitis), mientras que hematocrito elevado, poliglobulia y hemoglobina aumentada son manifestaciones de deshidratación.</p>
        <p>El ionograma plasmático frecuentemente muestra hipopotasemia e hiponatremia, y acumulación de anhídrido carbónico como manifestación de acidosis metabólica; en obstrucciones altas con pérdidas de jugo gástrico puede observarse alcalosis metabólica.</p>

        <h4>Estudios de imagen</h4>
        <ul>
          <li>Ecografía</li>
          <li>Tomografía computarizada</li>
          <li>Resonancia magnética</li>
          <li>Tránsito intestinal en contraste</li>
          <li>Radiografía directa del abdomen (de pie y acostado)</li>
        </ul>

        <h4>Signos de rayos X</h4>
        <ul>
          <li><b>Signo de las aspas de molino y «pico de ave» (vólvulo sigmoideo):</b> El vólvulo sigmoideo muestra gran distensión con pérdida de haustras y rotación interna que produce una imagen en aspas de molino; si la imagen es ambigua, un enema de contraste muestra la imposibilidad de progresión y terminación en «pico de ave».</li>
          <li><b>Dilatación cecal en forma de riñón (vólvulo de ciego):</b> Se observa como una gran dilatación gaseosa, a veces de forma reniforme, extendida hacia la izquierda y el epigastrio, acompañada de asas de intestino delgado distendidas.</li>
          <li><b>Signo de las monedas apiladas:</b> Se produce por la distensión de las asas y el engrosamiento por edema de las válvulas conniventes (pliegues del intestino), que adoptan una apariencia paralela y lineal similar a monedas apiladas.</li>
          <li><b>Signo del grano de café:</b> Se visualiza como una gran asa intestinal dilatada, con forma de "U" invertida que semeja un grano de café, debido a la torsión del colon sobre su mesenterio.</li>
          <li><b>Signo del collar de perlas:</b> Se caracteriza por una hilera de pequeñas burbujas de gas atrapadas entre las válvulas conniventes de asas intestinales dilatadas y llenas de líquido.</li>
        </ul>

        <h4>Tratamiento Médico</h4>
        <p><b>Medidas terapéuticas comunes:</b> Todos los pacientes con obstrucción intestinal, independientemente de la etiología y localización, reciben tratamiento de soporte para mejorar sus condiciones clínicas mientras se realizan los estudios preoperatorios:</p>
        <ul>
          <li><b>Reposición hídrica y electrolítica y control ácido-base:</b> De entrada se canaliza al paciente y se inicia reposición líquida y de electrolitos según análisis y pérdidas. Pueden presentar acidosis metabólica (sobre todo en estrangulación), donde la falta de respuesta al control ácido-base orienta a compromiso isquémico. En pacientes comprometidos se coloca catéter de presión venosa central; la sonda vesical de Foley controla diuresis y respuesta al tratamiento, y en enfermedad cardíaca o renal el catéter de Swan-Ganz optimiza el control hídrico y electrolítico.</li>
          <li><b>Aspiración nasogástrica o nasoentérica continua:</b> Evacúa estómago y buena parte del contenido intestinal, alivia al paciente, evita la progresión de alteraciones de la pared intestinal y previene neumopatías por aspiración. Se mantiene mientras persista el cuadro obstructivo y, en funcionales u obstructivos parciales, hasta recuperar el tránsito. En la práctica se usa la sonda nasogástrica tipo Levine (más práctica que las sondas largas de Miller Abbott o Cantor por disponibilidad, estado del paciente y necesidad de controles radioscópicos).</li>
          <li><b>Antibióticos de amplio espectro:</b> Indicados si existen signos de toxicidad sistémica; las cefalosporinas de segunda generación son las más empleadas.</li>
          <li><b>Vigilancia estrecha del paciente con evaluación clínica:</b> Durante las primeras horas para detectar signos de peritonismo o empeoramiento del estado general.</li>
          <li><b>Enemas:</b> Procedimiento médico de emergencia donde se introduce aire o contraste baritado para presionar y liberar la obstrucción intestinal; pueden ser terapéuticos para tratar la intususcepción (invaginación intestinal) desplegando el intestino con aire o contraste, principalmente en niños.</li>
        </ul>

        <p><b>Estudios complementarios necesarios:</b> Deben efectuarse dentro de las seis primeras horas mientras mejoran las condiciones clínicas: radiografía directa de pie (o en decúbito lateral si no puede adoptar esa posición), radiografía directa de tórax, análisis de rutina (hemograma, glucemia, creatinina, uremia, coagulograma básico, ionograma), electrocardiograma, evaluación cardiovascular y anestésica, estudios por imágenes complementarios cuando la radiología directa no fue satisfactoria (ecografía, estudios contrastados, tomografía computada) y estudios mínimos necesarios de la patología concomitante.</p>

        <h4>Tratamiento quirúrgico</h4>
        <p>En los pacientes con obstrucción total la cirugía se impone y su retardo empeora el pronóstico; en las obstrucciones parciales que no mejoran con tratamiento médico generalmente se requiere cirugía, dependiendo también de la lesión causal.</p>
        <p><b>Laparotomía o laparoscopia:</b> El primer objetivo de la operación es solucionar la obstrucción y el segundo tratar la causa (tendencia actual a tratar la lesión en la misma operación según patología y condiciones técnicas). Es el tratamiento definitivo de la obstrucción mecánica, con los principios de aliviar la obstrucción, descomprimir el intestino delgado y prevenir recurrencias: cura operatoria con resección del órgano comprometido en hernia encarcelada o estrangulada, liberación total por disección roma y cortante en bridas y adherencias, y enterotomía para remoción de causa en obstrucción endoluminal.</p>

        <h4>Diagnóstico y conducta a seguir</h4>
        <p>El examen clínico y los estudios complementarios permiten dividir a los pacientes según la conducta a seguir (obstrucción total, parcial o íleo funcional):</p>
        <ul>
          <li><b>Pacientes con obstrucción total:</b> Requieren tratamiento quirúrgico. Si hay diagnóstico o sospecha de estrangulación, la cirugía es perentoria y la demora debe reducirse al tiempo necesario para mejorar las condiciones preoperatorias.</li>
          <li><b>Pacientes con obstrucción parcial:</b> Se realiza tratamiento médico para mejorar el cuadro, estudiar mejor al paciente, optimizar condiciones generales e instituir el tratamiento adecuado. En obstrucción por adherencias postoperatorias (y más si son reincidentes) se prefiere tratamiento médico y observación con aspiración nasogástrica y ayuno para evitar nuevas adherencias, iniciando alimentación oral progresiva y pobre en residuos al recuperar el peristaltismo y reservando cirugía si no mejoran o recurren. Las obstrucciones parciales por neoplasias descomprimen con tratamiento médico en cerca del 36% (con corticoides y antibióticos para inflamación e infección sobreagregada) y dieta pobre en residuos para cirugía electiva. Los stents colocados por vía anal en obstrucciones rectosigmoideas palian la obstrucción (&gt; 75% de mejoría sintomática) en pacientes sin posibilidades quirúrgicas y mal estado general o como puente a cirugía, con riesgos de perforación inmediata o diferida (4,5%–7%), migración (11%–22%) y obstrucción (12%–17%), debiendo considerarse otras opciones paliativas en tumores avanzados con mayor expectativa según condiciones generales.</li>
        </ul>
      `
  },

  'cirugia-10': {
    title: 'Tema 10: Apendicitis Aguda',
    html: `
        <h3>ANATOMÍA, EMBRIOLOGÍA E HISTOLOGÍA DEL APÉNDICE</h3>

        <p>El apéndice vermiforme es una estructura tubular, ciega y de morfología diverticular que se origina en la cara posteromedial del ciego. Hoy se le reconoce un papel activo en el sistema inmunitario (<b>GALT</b> – tejido linfoide asociado al intestino) y como reservorio de la microbiota intestinal, aunque su extirpación no compromete la salud.</p>

        <h4>Embriología y anatomía macroscópica</h4>
        <ul>
          <li><b>Desarrollo embriológico:</b> Se origina del <b>intestino medio</b> y aparece alrededor de la octava semana de gestación como una evaginación del extremo distal del ciego. A medida que el colon crece, la base del apéndice se desplaza medialmente hacia la válvula ileocecal por el crecimiento asimétrico de la pared cecal lateral. En un 5% a 15% de los sujetos no ocurre este desplazamiento y adopta morfología infundibuliforme; cuando conserva su morfología normal, se dispone simétricamente sobre el vértice cecal.</li>
          <li><b>Dimensiones y referencia anatómica:</b> Es un tubo cilíndrico flexuoso de extremo romo que mide en promedio de <b>8 a 10 cm</b> (7–9 cm en el 27,5%; 10–12 cm en el 36%) y tiene un diámetro de <b>4 a 8 mm</b>. Su base se localiza en la <b>convergencia de las tres tenias del colon</b> (anterior o libre, posterolateral u omental y posteromedial o mesocólica), proyectándose en la superficie en el <b>punto de McBurney</b> (unión del tercio externo con los dos tercios internos de la línea espinoumbilical derecha).</li>
          <li><b>Configuración interna:</b> Comunica con el ciego mediante el <b>orificio apendicular</b> (2 a 3 cm por debajo del orificio ileal), rodeado parcial o totalmente por un pliegue mucoso inconstante llamado <b>válvula de Gerlach</b>.</li>
        </ul>

        <h4>Histología y funciones</h4>
        <ul>
          <li><b>Túnica serosa (peritoneo):</b> Capa externa con adherencia íntima a la capa muscular subyacente.</li>
          <li><b>Túnica muscular:</b> Capa superficial longitudinal (250–300 μm, continuación de las tres tenias) y capa profunda circular (300–350 μm). En el <b>vértice (ápice)</b> del apéndice las fibras forman un trenzado y la capa se adelgaza significativamente, constituyendo un punto de debilidad anatómica que explica la frecuencia de perforaciones apicales.</li>
          <li><b>Túnica submucosa:</b> Densa y resistente, con abundantes fibras elásticas y una extensa red de espacios y folículos linfáticos (descritos por Lafforgue).</li>
          <li><b>Túnica mucosa:</b> Similar a la del colon pero con masiva infiltración de tejido linfoide que alcanza su máximo desarrollo entre los 12 y 20 años (pico en la segunda a tercera década) e involuciona casi por completo después de los 60 años.</li>
          <li><b>Funciones:</b> <i>Función inmune</i> mediante folículos linfoides que sintetizan <b>inmunoglobulina A (IgA)</b> y modulan linfocitos T y B; y <i>reservorio de la flora intestinal</i> en fondo de saco para repoblar el colon tras diarreas severas o infecciones (cólera, disentería).</li>
        </ul>

        <h4>Posiciones anatómicas</h4>
        <ul>
          <li><b>Retrocecal / ascendente (65%):</b> Posición más frecuente; asciende por detrás del ciego (intraperitoneal libre o retroperitoneal fijo por adherencias peritoneales, pudiendo llegar hasta el ángulo derecho).</li>
          <li><b>Pélvica / descendente (30%):</b> Se proyecta hacia la pelvis menor con un meso largo, pudiendo contactar con el uréter derecho, la vejiga o, en la mujer, el anexo derecho (ovario y trompa).</li>
          <li><b>Subcecal (2%):</b> Localizado por debajo del polo inferior del ciego.</li>
          <li><b>Preileal (1%) y Postileal / Retroileal (0.5%):</b> Situado anterior o posterior al íleon terminal, respectivamente.</li>
        </ul>

        <h4>Vascularización, drenaje e inervación</h4>
        <ul>
          <li><b>Irrigación arterial:</b> Proviene de la <b>arteria ileobicecoapendiculocólica</b> (última rama derecha de la arteria mesentérica superior), que desciende por delante del uréter derecho, vasos gonadales y músculo psoas mayor, subdividiéndose en rama cólica ascendente, ramas cecales anterior y posterior, rama ileal y <b>arteria apendicular</b>. Esta última discurre por detrás del íleon terminal e ingresa al <b>mesoapéndice</b> (pliegue peritoneal triangular que une el apéndice al mesenterio del íleon terminal); es una <b>arteria terminal</b>, lo que explica por qué el edema compromete rápidamente el flujo llevando a necrosis y perforación.</li>
          <li><b>Drenaje venoso y linfático:</b> La vena apendicular drena en la vena ileocólica y esta en la vena mesentérica superior hacia el <b>sistema porta</b>. Los linfáticos drenan hacia los ganglios del mesoapéndice e ileocólicos, luego a los mesentéricos superiores, ganglio celíaco y cisterna del quilo.</li>
          <li><b>Inervación y patrón del dolor:</b> Recibe fibras simpáticas (ganglios mesentéricos superiores y celíacos) y parasimpáticas (nervio vago). Las fibras aferentes viscerales acompañan a los nervios simpáticos hasta los segmentos medulares <b>T10</b>, produciendo el <b>dolor visceral periumbilical inicial</b> por distensión; cuando la inflamación alcanza el <b>peritoneo parietal</b> (inervado por nervios somáticos torácicos), aparece hiperestesia y dolor somático localizado en fosa ilíaca derecha.</li>
        </ul>

        <h3>DEFINICIÓN, CLASIFICACIÓN Y ETIOLOGÍA</h3>

        <p>La <b>apendicitis aguda</b> es el proceso inflamatorio del apéndice vermiforme caracterizado histopatológicamente por la infiltración de leucocitos (neutrófilos) en la membrana basal y la capa muscular. Clínicamente suele instaurarse en menos de <b>24 horas</b>, aunque en perforaciones con absceso contenido puede evolucionar de forma más indolente.</p>

        <h4>Clasificación</h4>
        <ul>
          <li><b>Apendicitis no complicada:</b> Inflamación aguda en estadios iniciales (catarral o flegmonosa) sin datos de perforación, limitada al órgano y con bajo riesgo de contaminación peritoneal.</li>
          <li><b>Apendicitis complicada:</b> Estadio avanzado con perforación apendicular, con o sin absceso localizado o peritonitis purulenta generalizada.</li>
        </ul>

        <h4>Etiología obstructiva y microbiológica</h4>
        <ul>
          <li><b>Fecalitos (apendicolitos):</b> Pequeñas masas de materia fecal endurecida y calcificada; <b>causa principal en adultos</b>.</li>
          <li><b>Hiperplasia linfoide:</b> Crecimiento del tejido linfoide (placas de Peyer) tras infecciones virales o bacterianas; <b>causa número uno en pediatría</b>.</li>
          <li><b>Cuerpos extraños y parásitos:</b> Semillas, restos no digeridos o parásitos (<i>Ascaris lumbricoides</i>, <i>Enterobius vermicularis</i>).</li>
          <li><b>Neoplasias:</b> Tumor carcinoide, adenocarcinoma o mucocele en la base apendicular (vital en el diagnóstico diferencial de <b>adultos mayores</b>).</li>
          <li><b>Flora bacteriana implicada:</b> La estasis mucosa convierte el lumen en un medio de cultivo; destacan los gérmenes aerobios como <b><i>Escherichia coli</i></b> (respuesta inflamatoria temprana) y los anaerobios como <b><i>Bacteroides fragilis</i></b> (proliferan con la isquemia y la hipoxia).</li>
        </ul>

        <h3>FISIOPATOLOGÍA Y FASES EVOLUTIVAS</h3>

        <ol>
          <li><b>Obstrucción y aumento de la presión intraluminal:</b> La secreción continua de moco en una luz obstruida eleva la presión intraluminal por encima de <b>30–40 mmHg</b>, superando la presión de perfusión capilar y venosa.</li>
          <li><b>Congestión e isquemia tisular:</b> Se colapsan venas y linfáticos (edema parietal) y luego se compromete el flujo arterial terminal de la arteria apendicular, causando hipoxia y necrosis mucosa/parietal.</li>
          <li><b>Proliferación y translocación bacteriana:</b> La pérdida de integridad epitelial permite el paso de bacterias a través de la pared, liberando citocinas proinflamatorias, prostaglandinas y radicales libres antes incluso de la ruptura macroscópica.</li>
        </ol>

        <h4>Fases anatomoclínicas de la apendicitis</h4>
        <ul>
          <li><b>Fase congestiva o edematosa (0–6 h):</b> Obstrucción luminal, congestión venosa, edema y dolor visceral difuso periumbilical o epigástrico, con anorexia, náuseas y vómitos.</li>
          <li><b>Fase supurativa o flemonosa (6–12 h):</b> Infección bacteriana transmural con exudado purulento; el dolor migra hacia la fosa ilíaca derecha (punto de McBurney), con fiebre moderada y defensa abdominal.</li>
          <li><b>Fase gangrenosa o necrótica (&gt; 12–24 h):</b> Compromiso arterial completo con necrosis tisular (áreas oscuras o verdosas), dolor intenso y fiebre alta.</li>
          <li><b>Fase perforada (&gt; 24–48 h):</b> Ruptura del tejido necrótico con liberación de pus y heces a la cavidad peritoneal; el dolor puede disminuir transitoriamente tras la rotura y luego reaparecer como dolor abdominal intenso generalizado con signos francos de irritación peritoneal.</li>
        </ul>

        <h3>CUADRO CLÍNICO, PUNTOS DOLOROSOS Y SIGNOS APENDICULARES</h3>

        <p>La presentación clásica sigue la <b>cronología de Murphy</b>: dolor abdominal que inicia en epigastrio o región periumbilical (dolor visceral) y migra en <b>4 a 6 horas</b> hacia la fosa ilíaca derecha (dolor somático), seguido de <b>náuseas y vómitos</b>, y posteriormente <b>fiebre</b> (hacia las 12 horas). La <b>anorexia</b> suele ser el síntoma inicial, aunque es inespecífico; según la posición anatómica, el dolor puede ubicarse en flanco o dorso (<i>retrocecal</i>), región suprapúbica (<i>pélvico</i>) o testículo derecho (<i>retroileal</i>).</p>

        <h4>Tríadas clínicas</h4>
        <ul>
          <li><b>Tríada de Murphy:</b> Dolor abdominal (que migra a FID), náuseas o vómitos y fiebre.</li>
          <li><b>Tríada de Dieulafoy:</b> Hiperestesia cutánea en FID, defensa muscular refleja en FID y dolor a la presión en el punto de McBurney.</li>
        </ul>

        <h4>Puntos dolorosos</h4>
        <ul>
          <li><b>Punto de McBurney:</b> Unión del tercio externo con los dos tercios internos de la línea imaginaria entre el ombligo y la espina ilíaca anterosuperior (EIAS) derecha.</li>
          <li><b>Punto de Morris:</b> Unión del tercio medio con el tercio interno de la línea entre la EIAS derecha y el ombligo (asociado a ubicación retroileal).</li>
          <li><b>Punto de Monro:</b> Unión del tercio externo con el tercio medio de la línea entre la EIAS derecha y el ombligo.</li>
          <li><b>Punto de Lanz:</b> Unión del tercio derecho con el tercio medio de la línea que une ambas espinas ilíacas anterosuperiores (orienta a apéndice pélvico).</li>
          <li><b>Punto de Sonnenburg:</b> Intersección de la línea biespinosa (entre ambas EIAS) con el borde externo del músculo recto anterior derecho.</li>
          <li><b>Punto de Jalaguier:</b> Centro de una línea imaginaria trazada entre la EIAS derecha y la sínfisis del pubis (útil en posiciones retrocecal o retroileal).</li>
        </ul>

        <h4>Signos apendiculares</h4>
        <ul>
          <li><b>Signo de Aarón:</b> Dolor o angustia en epigastrio o región precordial al presionar continuamente el punto de McBurney.</li>
          <li><b>Signo de Blumberg:</b> Dolor agudo a la descompresión brusca en la fosa ilíaca derecha (irritación peritoneal localizada).</li>
          <li><b>Signo de Guéneau de Mussy:</b> Dolor a la descompresión brusca en cualquier punto del abdomen (irritación peritoneal generalizada).</li>
          <li><b>Signo de Rovsing:</b> Dolor en la fosa ilíaca derecha al comprimir la fosa ilíaca izquierda por desplazamiento retrógrado del gas colónico.</li>
          <li><b>Signo de Chase:</b> Dolor en la fosa ilíaca derecha al comprimir y deslizar la mano por el colon transverso hacia el ciego.</li>
          <li><b>Signo de Sumner:</b> Aumento de la defensa o resistencia muscular involuntaria a la palpación suave en fosa ilíaca derecha.</li>
          <li><b>Signo de Dunphy:</b> Incremento del dolor en la fosa ilíaca derecha al toser.</li>
          <li><b>Signo de Kahn:</b> Presencia de bradicardia relativa asociada a apendicitis gangrenosa.</li>
          <li><b>Signo del psoas (Cope):</b> Dolor en FID al extender pasivamente la cadera derecha en decúbito lateral izquierdo o al realizar flexión activa del muslo contra resistencia (apéndice retrocecal).</li>
          <li><b>Signo del obturador:</b> Dolor hipogástrico o en FID al flexionar y rotar internamente la cadera derecha (apéndice pélvico en contacto con el obturador interno).</li>
          <li><b>Signo de Kallman:</b> Dolor provocado por la presión suave sobre la zona de inflamación.</li>
          <li><b>Signo de Liescu:</b> Dolor en fosa ilíaca derecha a la descompresión del nervio frénico derecho a nivel del cuello.</li>
          <li><b>Signo de Jacob:</b> Dolor que se irradia hacia el lado izquierdo al presionar el punto de McBurney.</li>
          <li><b>Signo de Klein:</b> Dolor que cambia de localización al colocar al paciente en decúbito lateral izquierdo (ayuda a diferenciar de linfadenitis mesentérica).</li>
          <li><b>Signo de Mortin:</b> Dolor referido en la región clavicular.</li>
          <li><b>Signo de Ott:</b> Sensación dolorosa de estiramiento en FID al colocar al paciente en decúbito lateral izquierdo.</li>
          <li><b>Signo de Chutro:</b> Desviación del ombligo hacia la derecha de la línea media por contractura muscular.</li>
          <li><b>Signo de Dubard:</b> Dolor en fosa ilíaca derecha provocado por la compresión del nervio vago derecho a nivel del cuello.</li>
          <li><b>Signo de Dieulafoy:</b> Hiperestesia cutánea en la fosa ilíaca derecha.</li>
          <li><b>Signo de Donnelly:</b> Dolor al presionar por encima y por debajo del punto de McBurney con la pierna derecha extendida.</li>
        </ul>

        <h3>ESCALAS DIAGNÓSTICAS</h3>

        <h4>Escala de Alvarado (MANTRELS – 10 puntos)</h4>
        <table>
          <thead>
            <tr>
              <th>Criterio</th>
              <th>Hallazgo clínico / laboratorio</th>
              <th>Puntos</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>M</b> – Migración del dolor</td>
              <td>Dolor que migra desde epigastrio/periumbilical a FID</td>
              <td>1</td>
            </tr>
            <tr>
              <td><b>A</b> – Anorexia</td>
              <td>Pérdida del apetito (o cetonuria)</td>
              <td>1</td>
            </tr>
            <tr>
              <td><b>N</b> – Náuseas / vómitos</td>
              <td>Presencia de náuseas o vómitos</td>
              <td>1</td>
            </tr>
            <tr>
              <td><b>T</b> – Sensibilidad en FID (<i>Tenderness</i>)</td>
              <td>Dolor a la palpación en fosa ilíaca derecha</td>
              <td>2</td>
            </tr>
            <tr>
              <td><b>R</b> – Rebote (Blumberg)</td>
              <td>Dolor a la descompresión brusca en FID</td>
              <td>1</td>
            </tr>
            <tr>
              <td><b>E</b> – Elevación de temperatura</td>
              <td>Fiebre ≥ 37,3 °C (o ≥ 37,5 °C según variante)</td>
              <td>1</td>
            </tr>
            <tr>
              <td><b>L</b> – Leucocitosis</td>
              <td>Recuento leucocitario &gt; 10.000 /mm³</td>
              <td>2</td>
            </tr>
            <tr>
              <td><b>S</b> – Desviación a la izquierda (<i>Shift</i>)</td>
              <td>Neutrofilia &gt; 75% (o aumento de cayados)</td>
              <td>1</td>
            </tr>
          </tbody>
        </table>
        <p><b>Interpretación de Alvarado:</b> <b>1–4 puntos:</b> Baja probabilidad de apendicitis (observación/alta con signos de alarma); <b>5–6 puntos:</b> Probabilidad compatible/intermedia (requiere estudios de imagen); <b>7–10 puntos:</b> Alta probabilidad de apendicitis aguda (valoración quirúrgica).</p>

        <h4>Escala RIPASA (17,5 puntos máximos)</h4>
        <p>Desarrollada para mejorar la sensibilidad y especificidad frente a Alvarado en poblaciones asiáticas y latinoamericanas, incorporando variables demográficas, tiempo de evolución y examen general de orina:</p>
        <table>
          <thead>
            <tr>
              <th>Categoría</th>
              <th>Parámetro</th>
              <th>Puntos</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Demografía</b></td>
              <td>Sexo masculino (1,0) / Sexo femenino (0,5)</td>
              <td>1,0 / 0,5</td>
            </tr>
            <tr>
              <td><b>Edad</b></td>
              <td>&lt; 39,9 años (1,0) / ≥ 40 años (0,5)</td>
              <td>1,0 / 0,5</td>
            </tr>
            <tr>
              <td><b>Síntomas</b></td>
              <td>Dolor en fosa ilíaca derecha</td>
              <td>0,5</td>
            </tr>
            <tr>
              <td><b>Síntomas</b></td>
              <td>Migración del dolor a FID</td>
              <td>0,5</td>
            </tr>
            <tr>
              <td><b>Síntomas</b></td>
              <td>Anorexia</td>
              <td>1,0</td>
            </tr>
            <tr>
              <td><b>Síntomas</b></td>
              <td>Náuseas y vómitos</td>
              <td>1,0</td>
            </tr>
            <tr>
              <td><b>Duración</b></td>
              <td>Síntomas &lt; 48 horas (1,0) / Síntomas ≥ 48 horas (0,5)</td>
              <td>1,0 / 0,5</td>
            </tr>
            <tr>
              <td><b>Examen físico</b></td>
              <td>Dolor a la palpación en FID</td>
              <td>1,0</td>
            </tr>
            <tr>
              <td><b>Examen físico</b></td>
              <td>Resistencia / defensa muscular voluntaria en FID</td>
              <td>2,0</td>
            </tr>
            <tr>
              <td><b>Examen físico</b></td>
              <td>Signo de rebote (Blumberg)</td>
              <td>1,0</td>
            </tr>
            <tr>
              <td><b>Examen físico</b></td>
              <td>Signo de Rovsing</td>
              <td>2,0</td>
            </tr>
            <tr>
              <td><b>Signos vitales</b></td>
              <td>Fiebre (&gt; 37 °C y &lt; 39 °C)</td>
              <td>1,0</td>
            </tr>
            <tr>
              <td><b>Laboratorio</b></td>
              <td>Leucocitosis</td>
              <td>1,0</td>
            </tr>
            <tr>
              <td><b>Laboratorio</b></td>
              <td>Examen general de orina negativo (sin hematuria ni piuria)</td>
              <td>1,0</td>
            </tr>
            <tr>
              <td><b>Adicional</b></td>
              <td>Paciente extranjero (criterio original de Raja Isteri Pengiran Anak Saleha)</td>
              <td>1,0</td>
            </tr>
          </tbody>
        </table>
        <p><b>Interpretación de RIPASA:</b> <b>&lt; 5 puntos:</b> Improbable; <b>5–7 puntos:</b> Baja probabilidad (observación y estudios complementarios); <b>7,5–11,5 puntos:</b> Alta probabilidad de apendicitis aguda (valoración quirúrgica / ecografía según caso); <b>≥ 12 puntos:</b> Diagnóstico definitivo de apendicitis aguda.</p>

        <h4>Escala AIR (Appendicitis Inflammatory Response – 12 puntos)</h4>
        <p>Integra hallazgos clínicos con la intensidad del rebote, leucocitosis, porcentaje de polimorfonucleares y <b>Proteína C Reactiva (PCR)</b>, aumentando la precisión diagnóstica:</p>
        <table>
          <thead>
            <tr>
              <th>Parámetro</th>
              <th>Criterio / Rango</th>
              <th>Puntos</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Vómitos</b></td>
              <td>Presentes</td>
              <td>1</td>
            </tr>
            <tr>
              <td><b>Dolor en FID</b></td>
              <td>Presente en fosa ilíaca derecha</td>
              <td>1</td>
            </tr>
            <tr>
              <td><b>Rebote o defensa muscular</b></td>
              <td>Leve (1) / Moderado (2) / Severo (3)</td>
              <td>1 / 2 / 3</td>
            </tr>
            <tr>
              <td><b>Temperatura corporal</b></td>
              <td>≥ 38,5 °C</td>
              <td>1</td>
            </tr>
            <tr>
              <td><b>Polimorfonucleares (PMN)</b></td>
              <td>70–84% (1) / ≥ 85% (2)</td>
              <td>1 / 2</td>
            </tr>
            <tr>
              <td><b>Recuento de leucocitos</b></td>
              <td>10.000–14.900 /mm³ (1) / ≥ 15.000 /mm³ (2)</td>
              <td>1 / 2</td>
            </tr>
            <tr>
              <td><b>Proteína C Reactiva (PCR)</b></td>
              <td>10–49 mg/L (1) / ≥ 50 mg/L (2)</td>
              <td>1 / 2</td>
            </tr>
          </tbody>
        </table>
        <p><b>Interpretación de AIR:</b> <b>0–4 puntos:</b> Baja probabilidad (seguimiento ambulatorio si el estado general lo permite); <b>5–8 puntos:</b> Probabilidad intermedia (requiere observación intrahospitalaria y estudio de imagen o laparoscopia diagnóstica); <b>9–12 puntos:</b> Alta probabilidad (exploración quirúrgica).</p>

        <h3>LABORATORIO E IMAGENOLOGÍA</h3>

        <ul>
          <li><b>Laboratorio:</b> <i>Hemograma completo</i> (leucocitosis con neutrofilia, aunque hasta un tercio puede tener valores normales inicialmente); <i>Proteína C Reactiva (PCR)</i> elevada que respalda inflamación activa; y <i>examen de orina</i> para descartar infección urinaria o litiasis renal (puede haber alteraciones leves por cercanía del apéndice al uréter, pero piuria o hematuria marcada orientan a patología urológica).</li>
          <li><b>Tomografía Computarizada (TC):</b> Método de elección en adultos por su alta sensibilidad y especificidad.</li>
          <li><b>Ecografía (Ultrasonido):</b> Primera línea en pediatría y mujeres gestantes mediante técnica de compresión gradual (operador-dependiente y limitada en obesidad).</li>
          <li><b>Resonancia Magnética (RM):</b> Alternativa segura sin radiación ionizante en embarazadas y niños cuando la ecografía no es concluyente.</li>
          <li><b>Hallazgos principales en imagen:</b> Diámetro apendicular <b>&gt; 6 mm</b>, apéndice no compresible (ecografía), engrosamiento de la pared apendicular, estriación o cambios inflamatorios de la grasa periapendicular, presencia de <b>apendicolito</b> e hipervascularización parietal en Doppler color.</li>
        </ul>

        <h3>COMPLICACIONES Y TRATAMIENTO</h3>

        <h4>Principales complicaciones</h4>
        <ul>
          <li>Perforación o rotura apendicular, peritonitis localizada o generalizada, absceso intraabdominal, sepsis y shock séptico.</li>
          <li><b>Plastrón apendicular:</b> Masa inflamatoria formada cuando el epiplón mayor y las asas intestinales envuelven al apéndice inflamado para bloquear la infección.</li>
          <li><b>Pileflebitis:</b> Tromboflebitis séptica infrecuente pero grave de la vena porta o sus tributarias.</li>
          <li><b>Complicaciones posquirúrgicas:</b> Infección de sitio operatorio, íleo paralítico, obstrucción intestinal por bridas/adherencias y fístulas cecales o apendiculares.</li>
        </ul>

        <h4>Tratamiento de la apendicitis no complicada</h4>
        <ul>
          <li><b>Manejo quirúrgico (estándar de oro):</b> <b>Apendicectomía</b> dentro de las primeras <b>24 horas</b>, preferiblemente por vía <b>laparoscópica</b> (menor dolor posoperatorio, menor infección de herida y recuperación más rápida) o <b>convencional/abierta</b> (incisión de McBurney o Rocky-Davis), precedida por profilaxis antibiótica de dosis única 60 minutos antes de la incisión:
            <br>• <i>Opción 1:</i> Ampicilina/sulbactam 3 g IV.
            <br>• <i>Opción 2:</i> Cefazolina 1–2 g IV + Metronidazol 500 mg IV.</li>
          <li><b>Manejo no quirúrgico (casos seleccionados sin perforación ni apendicolito):</b> Esquema antibiótico por 48 horas IV seguido de 7 a 10 días vía oral:
            <br>• <i>Opción 1:</i> Amoxicilina/ácido clavulánico 1,2–2,2 g c/6h IV.
            <br>• <i>Opción 2:</i> Ceftriaxona 2 g c/24h IV + Metronidazol 500 mg c/6h IV.
            <br>• <i>Alergia a betalactámicos:</i> Ciprofloxacina 400 mg c/8h IV + Metronidazol 500 mg c/6h IV (contraindicado en gestantes).</li>
        </ul>

        <h4>Tratamiento de la apendicitis complicada</h4>
        <p>Tratamiento netamente quirúrgico (apendicectomía laparoscópica o abierta) indicado ante fase gangrenosa, absceso intraabdominal no drenable percutáneamente, flemón, presencia de apendicolito o signos de perforación/peritonitis, asociado a <b>antibioticoterapia empírica</b> contra aerobios gramnegativos y anaerobios:</p>
        <ul>
          <li><b>Opción 1:</b> Piperacilina/tazobactam 3,375–4,5 g c/6h IV.</li>
          <li><b>Opción 2:</b> Cefazolina (o cefalosporina) 1–2 g c/8h IV + Metronidazol 500 mg c/8h IV.</li>
        </ul>

        <h4>Tratamiento del plastrón apendicular</h4>
        <ul>
          <li><b>Etapa inicial (manejo no quirúrgico):</b> Reposo absoluto, equilibrio hidroelectrolítico/hemático, dieta blanda o líquida, antibioticoterapia de amplio espectro y <b>drenaje percutáneo</b> si existe absceso accesible por vía percutánea.</li>
          <li><b>Etapa diferida (manejo quirúrgico):</b> Monitoreo continuo y realización de <b>apendicectomía de intervalo a las 6 a 12 semanas</b> tras la resolución del cuadro agudo (evaluando cirugía inmediata si surge obstrucción intestinal, absceso no drenable o fístula apendicular interna/cutánea).</li>
        </ul>
      `
  },

  'cirugia-11': {
    title: 'Tema 11: Patologías Hepatobiliopancreáticas',
    html: `
        <h3>HÍGADO</h3>

        <h4>Anatomía y fisiología</h4>
        <p>Glándula más grande del cuerpo (1,4–1,8 kg en varones; 1,2–1,4 kg en mujeres; 28 × 8 × 16 cm), de color rojo pardo (amarillento en esteatosis), ubicada en el cuadrante superior derecho (HD, epigastrio y HI) bajo la parrilla costal (7ª–11ª costilla) y móvil con la respiración (desciende en inspiración y sube hasta el 5º espacio intercostal en espiración). Presenta <b>cara diafragmática</b> (convexa, dividida por el ligamento falciforme en lóbulos derecho e izquierdo), <b>cara visceral</b> (cóncava, con la «H» hepática formada por fisura sagital derecha —fosa cística y surco de la VCI—, fisura sagital izquierda —ligamentos redondo y venoso— y fisura transversa o porta hepático, delimitando lóbulos <b>derecho</b>, <b>izquierdo</b>, <b>caudado</b> y <b>cuadrado</b>), <b>borde anterior</b> (escotaduras cística y del ligamento redondo) y <b>borde posterior</b> (área desnuda delimitada por las hojas del ligamento coronario y ligamentos triangulares), además de la <b>segmentación de Couinaud (I–VIII)</b> según tríada portal y venas hepáticas (media en línea de Cantlie, izquierda y derecha).</p>
        <p>Recibe doble irrigación: <b>vena porta</b> (75% del flujo y 50% del O₂, con sangre rica en nutrientes, fármacos y microorganismos/toxinas del tubo digestivo) y <b>arteria hepática</b> (25% del flujo y 50% del O₂), drenando por venas suprahepáticas a la VCI. Cumple funciones <b>vasculares</b> (reservorio hasta ~1,5 L / 10% de sangre y filtración por macrófagos/células de Kupffer), <b>metabólicas</b> (gluconeogénesis, glucógeno, colesterol, triglicéridos, urea y proteínas plasmáticas) y <b>secretoras/excretoras</b> (producción de bilis).</p>

        <h4>Absceso hepático</h4>
        <p><b>Definición:</b> Un absceso hepático es una bolsa localizada de pus dentro del hígado que se forma cuando gérmenes (generalmente bacterias o parásitos) invaden el tejido hepático. El cuerpo intenta contener la infección bloqueándola, creando una cavidad llena de tejido muerto, glóbulos blancos y microorganismos. No se trata de un cáncer, sino de una masa infecciosa que puede agrandarse y dañar el tejido hepático sano si no se trata a tiempo. Los abscesos hepáticos pueden presentarse como una sola cavidad grande o como múltiples bolsas más pequeñas, con mayor frecuencia en el lóbulo hepático derecho, ya que este tiene un mayor aporte sanguíneo. La infección puede llegar al hígado a través de conductos biliares infectados, flujo sanguíneo de otras zonas infectadas o propagación directa desde órganos cercanos del abdomen. Aunque el absceso hepático es relativamente poco frecuente, los Institutos Nacionales de la Salud estiman una incidencia de aproximadamente 2,3 casos por cada 100.000 personas al año. Se considera de alto riesgo, ya que los casos sin tratamiento pueden tener tasas de mortalidad cercanas al 20 % en pacientes graves. Por ello, un absceso hepático se trata como una emergencia médica, que suele requerir hospitalización, antibióticos intravenosos y, en ocasiones, drenaje.</p>
        <ul>
          <li><b>Etiología:</b>
            <br>• <i>Infecciones bacterianas:</i> Causas comunes: <i>Escherichia coli</i>, <i>Klebsiella pneumoniae</i>, <i>Staphylococcus aureus</i>. Modo de infección: diseminación hematógena, a partir de infecciones abdominales (como apendicitis o diverticulitis) o por contacto directo tras trauma.
            <br>• <i>Infecciones parasitarias:</i> Parásito causante: <i>Entamoeba histolytica</i> (amebiasis). Modo de infección: ingestión de quistes del parásito presentes en agua o alimentos contaminados; el ciclo de vida incluye la fase de quiste (resistente) y la fase vegetativa (trofozoíto). Fisiopatología: tras la ingestión, el trofozoíto invade la mucosa intestinal y puede llegar al hígado a través del sistema portal, causando necrosis y formación de abscesos.
            <br>• <i>Infecciones fúngicas:</i> Causas comunes: <i>Candida albicans</i>. Modo de infección: generalmente ocurre en pacientes inmunocomprometidos, donde la diseminación hematógena es común.</li>
          <li><b>Clasificación y diferencias:</b>
            <br>• <i>Abscesos hepáticos piógenos:</i> Causados por bacterias; generalmente se presentan como complicaciones de infecciones intraabdominales. A menudo son dolorosos, con fiebre alta y pueden presentar leucocitosis; la imagenología muestra colecciones hipodensas en el hígado.
            <br>• <i>Abscesos hepáticos amebianos:</i> Causados por <i>Entamoeba histolytica</i>; más comunes en áreas endémicas. Pueden ser asintomáticos o presentar dolor abdominal y fiebre; generalmente se presentan como lesiones monolaterales con márgenes bien definidos en estudios de imagen.
            <br>• <i>Abscesos hepáticos fúngicos:</i> Causados por hongos, más comunes en pacientes inmunocomprometidos. Suelen ser más difíciles de diagnosticar debido a la variabilidad en los síntomas y pueden aparecer en múltiples localizaciones.</li>
          <li><b>Factores de riesgo:</b> Mayores de 50 años (cambios en el sistema inmunitario y aumento de las afecciones médicas), diabetes mellitus (deterioro de la función inmunitaria y la curación), enfermedad inflamatoria intestinal (mayor riesgo de translocación bacteriana), cirugía abdominal reciente (potencial de contaminación bacteriana), medicamentos inmunosupresores (incluidos corticosteroides, agentes de quimioterapia y medicamentos para trasplantes), abuso de alcohol (daño hepático e inmunidad debilitada), viajes a áreas endémicas (exposición a infecciones amebianas), mala higiene dental (fuente potencial de bacterias del torrente sanguíneo) y enfermedad renal crónica (respuestas inmunitarias alteradas).</li>
          <li><b>Criterios de drenaje hepático:</b>
            <ol>
              <li>Tamaño del absceso: generalmente se recomienda el drenaje si el absceso es mayor a 5 cm.</li>
              <li>Sintomatología: presencia de síntomas severos como fiebre persistente, dolor abdominal intenso o signos de sepsis.</li>
              <li>Respuesta al tratamiento médico: si no hay mejoría con antibióticos o antiparasitarios.</li>
            </ol>
          </li>
          <li><b>Diagnóstico:</b> Historia clínica y examen físico (evaluación de síntomas); imágenes: ecografía abdominal (útil para identificar colecciones líquidas) y tomografía computarizada (TC, proporciona información detallada sobre el tamaño, localización y características del absceso); laboratorio: hemograma completo (puede mostrar leucocitosis) y serologías específicas para <i>Entamoeba histolytica</i> si se sospecha amebiasis.</li>
          <li><b>Tratamiento:</b>
            <ol>
              <li>Manejo médico: antibióticos para abscesos piógenos (ej. cefalosporinas, metronidazol) y antiparasitarios para abscesos amebianos (ej. metronidazol seguido por iodoquinol).</li>
              <li>Drenaje quirúrgico: drenaje percutáneo guiado por imágenes es el tratamiento de elección para abscesos grandes o sintomáticos; en casos severos o complicaciones, puede ser necesaria la cirugía abierta.</li>
              <li>Seguimiento: monitoreo clínico y por imágenes para asegurar resolución del absceso.</li>
            </ol>
          </li>
        </ul>

        <h3>VÍAS BILIARES</h3>

        <h4>Anatomía</h4>
        <p>Comprende vías <b>intrahepáticas</b> (canalículos biliares → conductos segmentarios → conductos hepáticos derecho e izquierdo → conducto hepático común en el hilio) y <b>extrahepáticas</b> (conducto hepático común + conducto cístico → colédoco de 4–8 cm con porciones <i>supraduodenal</i>, <i>retroduodenal</i>, <i>retropancreática</i> e <i>intraduodenal</i>, uniéndose al conducto pancreático principal o de Wirsung en la <b>ampolla de Vater</b> en la segunda porción del duodeno / carúncula mayor). La <b>vesícula biliar</b> (8–10 × 3–4 cm, capacidad 50–60 mL, color gris-azulado, en cara inferior del lóbulo derecho) consta de <b>fondo</b> (punto cístico en intersección de línea alba, línea umbilical horizontal y 45° hacia reborde costal), <b>cuerpo</b> y <b>cuello</b>; el <b>triángulo de Calot</b> está limitado por conducto cístico (inferior), conducto hepático común (medial) y arteria cística (superior), y el <b>triángulo de Budde</b> por conducto cístico, conducto hepático común y borde inferior del hígado.</p>
        <p>La vesícula es irrigada por la arteria cística (rama de la arteria hepática derecha &lt;- hepática propia &lt;- hepática común &lt;- tronco celíaco) y los conductos por arterias cística, supraduodenal y pancreatoduodenal posterosuperior.</p>
        <p><b style="color: #dc2626;">NOTA: En el colédoco y la unión biliopancreática destacan los esfínteres:
          <br>1) Esfínter de Oddi
          <br>2) Esfínter del conducto pancreático
          <br>3) Esfínter de la ampolla de Vater.</b></p>
        <p><b style="color: #dc2626;">NOTA IMPORTANTE: La relajación de esos esfínteres va a estar mediada por el tronco vagal (parte del sistema nervioso parasimpático); los impulsos vagales estimulan la musculatura lisa de la vesícula biliar para que se contraiga y expulse la bilis por el conducto cístico y luego al colédoco, al mismo tiempo que el nervio vago envía señales de relajación al esfínter de Oddi, reduciendo su resistencia para que la bilis salga hacia el duodeno.</b></p>

        <h4>Colelitiasis</h4>
        <p>Se define como la formación de cálculos en la vesícula biliar. Los litos (o cálculos) en la vesícula se forman cuando los niveles de los componentes de la bilis (colesterol, bilirrubina, lecitina, fosfolípidos y ácidos biliares) exceden su punto de solubilidad.</p>
        <ul>
          <li><b>Tipos de cálculos:</b>
            <br>• <i>De colesterol:</i> Representan un 10% de los cálculos en vesícula biliar, están asociados a obesidad, a la dieta del paciente o a una hipercalcemia. Por lo general son solitarios de entre 1–2 cm, radiolúcidos.
            <br>• <i>Pigmentados:</i> Se forman principalmente por el metabolismo anormal de la bilirrubina. Están asociados a hemólisis crónica, infecciones parasitarias o cambios en el metabolismo de la bilirrubina, representan entre un 10–15% de los casos. Suelen ser múltiples cálculos de tamaño entre 0,5 cm.
            <br>• <i>Mixtos:</i> Son de mayor frecuencia, asociados a colelitiasis crónica, suelen medir entre 0,5 a 1,5 cm y pueden ser múltiples.</li>
          <li><b>Factores de riesgo:</b> Afecta a mujeres de mediana edad con «las 4 P» (mujer, edad 40 o + años, obesa, en edad fértil), embarazo y hábitos alimenticios.</li>
          <li><b>Manifestaciones clínicas:</b> Colelitiasis asintomática (se encuentra por casualidad en una exploración), forma sintomática (dolor sordo en HCD, digestiones pesadas o dispepsia) y forma típica o <b>cólico biliar</b> (dolor en punto cístico que irradia a espalda inducido por ingesta de comida copiosa, signo de Murphy positivo, náuseas y vómitos).</li>
          <li><b>Tratamiento:</b> Tratamiento para manejar el cólico biliar: generalmente AINES como ketoprofeno de 200 mg IM o diclofenac de 50 mg IM + buscapina compuesta. Tratamiento quirúrgico: colecistectomía por laparoscopia, colecistectomía abierta o litotripsia extracorpórea.</li>
        </ul>

        <h4>Síndrome de Mirizzi</h4>
        <p>El síndrome de Mirizzi es un cuadro ictérico-obstructivo secundario a la obstrucción de la vía biliar principal. Ocurre por un cálculo impactado en la bolsa de Hartmann de la vesícula o en el conducto cístico y que por el proceso inflamatorio puede producir obstrucción, necrosis y fístula por erosión sobre la pared de la vía biliar principal. Es una complicación poco frecuente de la colelitiasis, en su mayoría es un hallazgo intraoperatorio y se asocia a mayor riesgo de cáncer vesicular. La clasificación (<b>Csendes</b>) se basa en la presencia de fístula, así como en la extensión de la erosión entre la vesícula y la vía biliar principal:</p>
        <ul>
          <li><b>Tipo I:</b> Compresión extrínseca de la vía biliar principal por un cálculo impactado en el cuello vesicular o conducto cístico, sin fístula colecistobiliar.</li>
          <li><b>Tipo II:</b> Fístula colecistobiliar que compromete menos de un tercio (<b>&lt; 1/3</b>) de la circunferencia de la vía biliar principal.</li>
          <li><b>Tipo III:</b> Fístula colecistobiliar que compromete hasta dos tercios (<b>hasta 2/3</b>) de la circunferencia de la vía biliar principal.</li>
          <li><b>Tipo IV:</b> Fístula colecistobiliar con destrucción completa de toda la circunferencia (<b>100%</b>) de la pared de la vía biliar principal.</li>
        </ul>

        <h4>Coledocolitiasis</h4>
        <p>La coledocolitiasis es la presencia de cálculos en el conducto colédoco, aunque puede ampliarse la definición a la presencia de cálculos en todo el árbol biliar. Es una complicación relativamente frecuente de la colelitiasis y se le denomina litiasis secundaria. La incidencia incrementa conforme avanza la edad y hasta uno de cada 10 pacientes con colelitiasis es portador de coledocolitiasis.</p>
        <ul>
          <li><b>Clasificación:</b>
            <br>• <i>Según su origen:</i> <b>Secundaria (85–95%)</b>, donde el cálculo se forma originalmente en la vesícula biliar y migra a través del conducto cístico hasta el colédoco (suelen ser cálculos de colesterol); y <b>primaria</b>, donde el cálculo se forma directamente en los conductos biliares (suelen ser de tipo pigmentario marrón).
            <br>• <i>Clasificación post-colecistectomía:</i> <b>Residual</b> (cálculos que no se detectaron o no se pudieron extraer durante la cirugía de vesícula y se manifiestan generalmente en los primeros 2 años después de la operación) y <b>recurrente</b> (cálculos que se forman de nuevo en el colédoco, usualmente después de más de 2 años de la cirugía).</li>
          <li><b>Factores de riesgo:</b> En coledocolitiasis primaria: estasis biliar, infecciones biliares y divertículos duodenales que pueden afectar el flujo biliar. En coledocolitiasis secundaria: mujer, obesa, edad de 40 años o más y edad fértil.</li>
          <li><b>Manifestaciones clínicas:</b> En algunos casos suelen cursar de forma asintómatica por muchos años. Cuando la enfermedad presenta síntomas suele ocasionar el famoso Cólico Biliar (dolor en punto cístico, postpandrial que irradia a la espalda), a su vez presentan nauseas, vómitos, dispepsia y digestiones pesadas.</li>
          <li><b>Diagnóstico:</b> Ecografía, resonancia magnetica, tomografía computarizada y CEPRE.</li>
          <li><b>Tratamiento:</b>
            <ol>
              <li>La CPRE (colangiopancreatografía retrógrada endoscópica, técnica endoscópica combinada con radiología), es la técnica de elección para la extracción de las piedras del conducto biliar principal.</li>
              <li>Esfinterotomía (sección del esfínter de Oddi, «puerta» que separa ese conducto del duodeno).</li>
              <li>Cirugía (coledocolitotomia) para la extracción de calculos, a la que se asocia una colecistectomía (extracción de la vesícula biliar) para tratar también los cálculos en la vesícula.</li>
            </ol>
          </li>
        </ul>

        <h4>Colecistitis</h4>
        <p>Es una patología que se desarrolla cuando un cálculo biliar obstruye totalmente el conducto cístico; todo esto conduce a una inflamación y distensión de la vesícula biliar, infección de la bilis y eventualmente isquemia.</p>
        <ul>
          <li><b>Clasificación:</b>
            <br>• <i>Según su tiempo:</i> <b>Colecistitis Aguda</b> (inflamación aguda de la vesícula biliar, caracterizada por dolor en el hipocondrio derecho) y <b>Coleciscitits Crónica</b> (inflamación de larga data de la vesícula biliar, caracterizada por presencia de fibrosis en las paredes vesiculares, generalmente es secundaria a inflamación continua de la vesícula biliar o irritación mecanica por presencia de litos).
            <br>• <i>Según la causa (etiología):</i> <b>Litiasicas (95%)</b> (son ocasionadas por litos en la vesícula biliar que migran hacía conductos y hacen un taponamiento, lo que ayuda a la presión dentro de la vesícula, isquemia de la mucosa y liberación de mediadores proinflamatorios) y <b>Alitiasicas (5%)</b> (inflamación de la vesícula biliar sin cálculos, frecuente en pacientes críticos —UCI, postoperatorio, quemados— por estasis biliar e isquemia; presenta dolor abdominal alto, fiebre y vómitos, con alto riesgo de gangrena/perforación).</li>
          <li><b>Etiopatogenia:</b>
            <ol>
              <li>Obstrucción (95% de los casos es ocasionada por litos)</li>
              <li>Secreción de jugos pancreaticos y biliares</li>
              <li>Aumento de la presión dentro de la vesícula biliar</li>
              <li>Isquemia</li>
              <li>Infección</li>
              <li>Aumento progresivo de sales biliares, fosfolipasa A, bilirrubina total y fraccionada, etc.</li>
              <li>INFLAMACIÓN VESICULAR</li>
            </ol>
          </li>
          <li><b>Diagnóstico:</b> Criterios tokio 2018 <b><i>(Vease en DLC: Criterios de Tokio 2018 para colangitis y colecistitis)</i></b>, gammanografía (<i>gold-standar</i>), ecografía, resonancia magnetica y tomografía computarizada.</li>
          <li><b>Tratamiento:</b>
            <ol>
              <li>Analgesía</li>
              <li>Antibioticoterapia para disminuir la inflamación</li>
              <li>Colecistectomía</li>
            </ol>
          </li>
        </ul>

        <h4>Colangitis</h4>
        <p>La colangitis se define como la inflamación de la vía biliar secundaria a infección bacteriana, esta se conoce también como «colangitis ascendente» o «sepsis biliar». Una de las principales causas de la colangitis es la coledocolitiasis (constituyendo más del 50% de los casos). Otras causas son las secundarias a obstrucción por neoplasias (páncreas, duodeno, vesícula, vía biliar, hepáticas), por procesos inflamatorios, tumores benignos, parásitos, fibrosis de papila y las secundarias a la realización de una colangiopancreatografia retrograda endoscopica (CPRE) o a daño de la vía biliar postquirúrgico.</p>
        <ul>
          <li><b>Clasificación:</b>
            <ol>
              <li>Colangitis aguda</li>
              <li>Colangitis recurrente (+ de 2 episodios al año)</li>
              <li>Colangitis esclerosante relacionada al SIDA</li>
              <li>Colangitis leve (contiene la triada de charcot)</li>
              <li>Colangitis grave (contiene es la pentada de Reynols)</li>
            </ol>
          </li>
          <li><b>Etiología:</b>
            <ol>
              <li>Obstrucciones en conducto biliar (causa una rapida proliferación de bacterias en el árbol biliar siendo <i>Escherichia coli</i> el más frecuentemente aislado en 25–50%, seguido de <i>Klebsiella</i> en 15–20% y de <i>Enterococcus</i> en 10–20%)</li>
              <li>Calculos en vesícula biliar</li>
              <li>Tumores</li>
              <li>Colangiocarcinoma</li>
              <li>Tumores pancreáticos</li>
              <li>Procedimientos (colangiopancreatografia retrograda endoscopica)</li>
              <li>Parasitosis (por ascaris lumbricoides o fasciola hepática)</li>
            </ol>
          </li>
          <li><b>Fisiopatología:</b> La colangitis se puede producir por 3 mecanismos:
            <ol>
              <li><i>Ascendente:</i> Principalmente son por causas obstructivas, esto va a ocasionar un reflujo lo que conlleva a que todos los jugos biliares y pancréaticos lleguen al hígado ocasionando una inflamación; también hay mecanismos ascendentes infecciosos por bacterias propias del intestino (como la <i>E. coli</i>) que ascienden desde el duodeno hasta llegar a las vías biliares.</li>
              <li><i>Hematica y linfatica:</i> La infección inicial es en otro órgano, en donde hay una translocación bacteriana y esas bacterias llegan al torrente sanguíneo y a traves del drenaje venoso y linfatico llegan al hígado donde se instauran y producen la inflamación.</li>
            </ol>
          </li>
          <li><b>Manifestaciones clínicas:</b> <b>Tríada de Charcot</b> (ictericia + fiebre + dolor en hipocondrio derecho), <b>pentada de Reynols</b> (triada de charcot + confusión + shock septico) y signo de murphy positivo.</li>
          <li><b>Diagnóstico:</b> Anamnesis, examén físico (murphy positivo), paraclínicos como perfil hepatopancreatico y hematología completa, Criterios tokio 2018 <b><i>(Vease en DLC: Criterios de Tokio 2018 para colangitis y colecistitis)</i></b> y estudios imaginológicos (ecografía, tomografía o CEPRE).</li>
          <li><b>Tratamiento:</b> Analgesia, antibioticoterapia (primera opción: piperazilina/tazobactam 300mg OD; segúnda opción: ceftazidima 150mg + ampicilina 100mg + metronidazon 30mg; tercera opción: imipenem 100mg) y tratamiento quirúrgico (se busca descomprimir las vías biliares, puede ser mediante vía endoscopica, cirugía abierta biliar o sistema de acceso percutaneo transhepatico).</li>
        </ul>

        <h3>PÁNCREAS</h3>

        <h4>Anatomía y fisiología</h4>
        <p>Glándula retroperitoneal transversal (L1–L2, entre duodeno a la derecha y bazo a la izquierda; 85–100 g, 14–18 cm; 71% agua, 13% proteínas, 3–20% grasa), dividida en <b>cabeza</b> (con proceso unciforme hacia vasos mesentéricos superiores, en «C» duodenal), <b>cuello</b> (~2 cm, anterior a vasos mesentéricos superiores y origen de la vena porta), <b>cuerpo</b> (anterior a L2, piso de la bolsa omental) y <b>cola</b> (intraperitoneal, en ligamento esplenorrenal hacia el hilio esplénico). El conducto principal (<b>de Wirsung</b>) se une al colédoco en la <b>ampolla de Vater</b> (papila mayor) regulada por el <b>esfínter de Oddi</b> (relajado por CCK/VIP y contraído por opiáceos), y el conducto accesorio (<b>de Santorini</b>) drena en la papila menor. Irrigado por arcadas pancreaticoduodenales (superior de gastroduodenal e inferior de mesentérica superior) en cabeza/proceso unciforme y por ramas de la arteria esplénica (principal), gastroduodenal y mesentérica superior en cuerpo/cola, drenando a VMS, esplénica y porta, con inervación parasimpática (vago) y simpática (esplácnicos mayor y menor T5–T12).</p>
        <p>El componente <b>exocrino</b> (80–85%) secreta zimógenos proteolíticos (tripsinógeno activado a tripsina en duodeno por enteroquinasa, quimiotripsinógeno, proelastasa), α-amilasa, lipasa (con colipasa y sales biliares) y bicarbonato (HCO₃⁻ vía CFTR / Cl⁻-HCO₃⁻) estimulados por secretina y CCK. El componente <b>endocrino</b> (islotes de Langerhans) secreta insulina (células β, 60–80%), glucagón (células α), somatostatina (células δ) y polipéptido pancreático (células PP).</p>

        <h4>Pancreatitis aguda</h4>
        <p><b>Definición:</b> Proceso inflamatorio del parénquima pancreático con compromiso variable de otros tejidos regionales y sistemas orgánicos a distancia.</p>
        <p><b>Etiología y factores de riesgo:</b> Los cálculos biliares son la principal causa (40–70% de los casos, aunque solo 3–7% de quienes tienen colelitiasis desarrollan pancreatitis), por reflujo biliar hacia el conducto pancreático por obstrucción ampular lítica, edema ampular por paso de cálculos o incompetencia del esfínter de Oddi; la colecistectomía y extracción de cálculos previenen recurrencias. El alcohol es la segunda causa (25–35%; ~10% de alcohólicos crónicos hacen episodios agudos, por mayor síntesis de enzimas digestivas/lisosomales o hipersensibilización a CCK). Otras causas se consideran tras descartar ambas; la pancreatitis aguda idiopática corresponde a los casos sin etiología identificada tras historia clínica, laboratorio e imagen.</p>
        <p><b>Fisiopatología:</b> El calcio intracelular regula la función acinar: en reposo hay oscilaciones lentas; la estimulación fisiológica (acetilcolina, CCK) aumenta su frecuencia sin cambiar su amplitud y activa quinasas dependientes de calcio (calmodulina) para la exocitosis, mientras que concentraciones supramáximas generan espigas de gran amplitud que bloquean oscilaciones e inhiben la secreción vesicular. Académicamente se divide en 4 fases: <i>intracelular</i> (elevación desregulada de calcio citosólico, lesión del retículo endoplásmico, disfunción mitocondrial por apertura del poro de transición de permeabilidad, secreción anómala, activación intracelular de zimógenos, ruptura de organelas y necrosis), <i>intra-acinar</i> (activación sostenida de zimógenos por catepsina B, estrés oxidativo, necrosis, apoptosis, autofagia, liberación de DAMPs, inflamasoma y NFκB), <i>pancreática</i> (citoquinas, quimioquinas e infiltración leucocitaria con retroalimentación positiva) y <i>sistémica / síndrome de disfunción orgánica múltiple</i> (alteración microcirculatoria peripancreática, coagulopatía, endotelina, activación plaquetaria, IL-1β, IL-6, IL-17, IL-22 y TNF-α, aumento de permeabilidad intestinal con translocación bacteriana y disbiosis).</p>
        <p><b>Manifestaciones clínicas:</b> Dolor epigástrico agudo, severo y persistente (a veces en HD o lado izquierdo), irradiado en banda a región interescapular, tórax o flancos, sin correlación estricta entre intensidad/ubicación y gravedad; suele aliviarse al sentarse o inclinarse hacia adelante (<b>posición de plegaria mahometana</b>) al disminuir la presión de los órganos intraperitoneales sobre la transcavidad de los epiplones y el páncreas. Náuseas y vómitos en ~90% (dolor abdominal en 97% y náuseas/vómitos en 73% en serie nacional). En formas graves puede haber disnea por inflamación diafragmática, derrame pleural o distrés respiratorio agudo. A la exploración: dolor epigástrico o abdomen agudo en casos graves, distensión con hipoactividad de ruidos hidroaéreos por íleo en ~60%, ictericia obstructiva hasta en 15% (coledocolitiasis o edema de cabeza pancreática), fiebre, taquipnea, hipoxemia, hipotensión y equimosis periumbilical en ~3%.</p>
        <p><b>Diagnóstico:</b> Ningún análisis de sangre es diagnóstico por sí solo; amilasa y lipasa séricas suelen elevarse el primer día y normalizarse en 3–7 días (pueden elevarse poco si hay pérdida extensa de parénquima funcional en crisis previas). En imagen: radiografía de abdomen (asas dilatadas o cálculos ocasionales), radiografía de tórax (atelectasia o derrame), ecografía abdominal (cálculos biliares/coledocales e inflamación pancreática, indicada en todo primer episodio para buscar etiología biliar), TC abdominal con contraste (evalúa inflamación, necrosis y complicaciones), CPRM (ductos biliares y pancreáticos con mayor detalle que la TC) y CPRE (visualización ductal y extracción de cálculos/tratamiento).</p>
        <p><b>Escalas y evaluación de severidad:</b></p>
        <ul>
          <li><b>Clasificación de Balthazar (TC sin contraste):</b>
            <table border="1" cellpadding="4" cellspacing="0">
              <tr><th>Grado</th><th>Hallazgos tomográficos</th><th>Puntaje</th></tr>
              <tr><td><b>A</b></td><td>Páncreas normal</td><td>0</td></tr>
              <tr><td><b>B</b></td><td>Aumento de tamaño focal o difuso</td><td>1</td></tr>
              <tr><td><b>C</b></td><td>Páncreas con inflamación peri-pancreática</td><td>2</td></tr>
              <tr><td><b>D</b></td><td>1 colección de fluido intra o extra pancreática</td><td>3</td></tr>
              <tr><td><b>E</b></td><td>2 o más colecciones de fluido y/o gas retroperitoneal</td><td>4</td></tr>
            </table>
          </li>
          <li><b>Puntaje de necrosis pancreática (TC con contraste):</b>
            <table border="1" cellpadding="4" cellspacing="0">
              <tr><th>Porcentaje de necrosis</th><th>Puntaje</th></tr>
              <tr><td>0%</td><td>0</td></tr>
              <tr><td>&lt; 30%</td><td>2</td></tr>
              <tr><td>30–50%</td><td>4</td></tr>
              <tr><td>&gt; 50%</td><td>6</td></tr>
            </table>
          </li>
          <li><b>Índice de Severidad en Tomografía Computarizada (CTSI — suma de ambas tablas, máx. 10 puntos):</b>
            <table border="1" cellpadding="4" cellspacing="0">
              <tr><th>CTSI</th><th>Morbilidad</th><th>Mortalidad</th></tr>
              <tr><td><b>0–3</b></td><td>8%</td><td>3%</td></tr>
              <tr><td><b>4–6</b></td><td>35%</td><td>6%</td></tr>
              <tr><td><b>7–10</b></td><td>92%</td><td>17%</td></tr>
            </table>
          </li>
          <li><b>Utilidad y momento de la TC:</b> Se recomienda realizar la TC con contraste después del 3.er día de evolución (más de 72 horas), ya que antes puede subestimar la necrosis y la gravedad, y la falla renal puede contraindicar el medio de contraste.</li>
          <li><b>Otras escalas pronósticas:</b> <b>Escala de APACHE II</b> y <b>Criterios de Ranson</b> .</li>
        </ul>
        <p><b>Tratamiento:</b> Requiere hospitalización y medidas de soporte: ayuno para reposo pancreático, hidratación endovenosa abundante y analgesia; en casos graves se añaden vasopresores si hay shock o antibióticos si hay fiebre.</p>

        <h4>Pancreatitis crónica</h4>
        <p><b>Definición y clasificación:</b> Inflamación pancreática de larga evolución con deterioro irreversible de la estructura y función exocrina y/o endocrina, asociada a dolor abdominal crónico; alcohol, tabaquismo y variantes genéticas son factores de riesgo. Se clasifica en <b>pancreatitis calcificante crónica</b>, <b>pancreatitis obstructiva crónica</b> y <b>pancreatitis inflamatoria crónica</b>.</p>
        <p><b>Fisiopatología y progresión:</b> Influyen factores genéticos (genes de susceptibilidad con pérdida de función) y ambientales. Una teoría plantea que la secreción insuficiente de bicarbonato no compensa el exceso proteico, formando tapones ductales que calcifican y originan litiasis; otra plantea la activación intraparenquimatosa de enzimas digestivas por predisposición genética o tóxicos como el alcohol, que también atenúa la señalización por calcio y favorece muerte celular. La insuficiencia pancreática exocrina (esteatorrea y azotorrea) suele hacerse evidente tras perder más del 90% de la función, habitualmente al menos 5 años tras el diagnóstico. Los brotes recurrentes elevan el riesgo de cronicidad (bajo tras 1–2 episodios, 16–50% tras el 3º o 4º; más frecuente en etiología alcohólica que biliar, que suele ser única, y cada episodio daña más un páncreas ya lesionado). Su modelo evolutivo abarca: <i>en riesgo</i> → <i>pancreatitis aguda a pancreatitis aguda recurrente</i> → <i>pancreatitis crónica temprana</i> → <i>pancreatitis crónica establecida a pancreatitis crónica terminal</i>, con cambios clave: fibrosis/esclerosis por desregulación inmunitaria, insuficiencia exocrina por disfunción acinar, diabetes pancreatogénica (T3c) por disfunción insular, síndrome de dolor crónico y metaplasia hacia adenocarcinoma ductal pancreático (PDAC).</p>
        <p><b>Diagnóstico:</b> Se orienta por la clínica y antecedentes de pancreatitis aguda o consumo de alcohol, confirmándose con imagen y pruebas funcionales. En imagen: radiografía de abdomen (calcificaciones pancreáticas), TC abdominal (cambios crónicos y complicaciones como seudoquiste), CPRM (mejor definición de conductos biliares y pancreáticos que la TC), CPRE (principalmente terapéutica, como colocación de stent o extracción de cálculos), ecografía endoscópica (anomalías parenquimatosas y ductales) y estudios dirigidos si hay empeoramiento o estenosis ductal por mayor riesgo de cáncer pancreático. Las pruebas de función pancreática incluyen elastasa fecal o grasa en heces (elastasa baja indica insuficiencia exocrina). Los análisis de sangre son menos sensibles que en la forma aguda, aunque pueden mostrar elevación leve/variable de amilasa, lipasa o glucemia.</p>
        <p><b>Tratamiento:</b> Busca controlar el dolor, manejar la insuficiencia exocrina y endocrina y tratar complicaciones. Para el dolor se inicia analgesia y se descartan complicaciones, usando paracetamol, tramadol, metamizol, gabapentina y, en dolor refractario o muy intenso bajo estricto control médico por riesgo de dependencia, opioides (morfina MST, oxicodona, buprenorfina), valorando manejo endoscópico o quirúrgico si no cede. La insuficiencia exocrina se trata con enzimas pancreáticas orales y suplementos nutricionales/vitamínicos; la diabetes asociada suele requerir insulina; y la pancreatitis autoinmune responde a corticoides orales (pudiendo repetirse o añadir inmunosupresores si recidiva).</p>
      `
  },

  'cirugia-12': {
    title: 'Tema 12: Arteriopatías y TVP',
    html: `
        <h3>ARTERIOPATÍA OCLUSIVA DEL MIEMBRO INFERIOR, INSUFICIENCIA VENOSA CRÓNICA Y TVP</h3>

        <h4>1. Estudio general de un paciente con arteriopatías</h4>

        <p>La enfermedad arterial periférica (EAP) es una manifestación de la aterosclerosis sistémica caracterizada por la obstrucción progresiva de las arterias que irrigan las extremidades, especialmente las inferiores. Esta patología produce una disminución del flujo sanguíneo que puede ocasionar síntomas desde claudicación intermitente hasta isquemia crítica.</p>

        <p>El estudio del paciente con arteriopatía debe realizarse de manera integral, ya que la presencia de enfermedad arterial periférica se asocia frecuentemente con enfermedad coronaria y enfermedad cerebrovascular.</p>

        <h4>Objetivos del estudio del paciente</h4>

        <ul>
          <li>Confirmar el diagnóstico de enfermedad arterial periférica.</li>

          <li>Determinar la localización y severidad de la obstrucción arterial.</li>

          <li>Evaluar la viabilidad de la extremidad.</li>

          <li>Identificar factores de riesgo cardiovascular.</li>

          <li>Determinar la necesidad de tratamiento médico, endovascular o quirúrgico.</li>
        </ul>

        <h4>Factores de riesgo</h4>

        <ul>
          <li><b>Tabaquismo:</b> Factor de riesgo más importante; acelera el desarrollo de la aterosclerosis y se asocia con formas más severas de enfermedad arterial.</li>

          <li><b>Diabetes mellitus:</b> Se asocia con afectación más distal de las arterias.</li>

          <li><b>Hipertensión arterial.</b></li>

          <li><b>Dislipidemia.</b></li>

          <li><b>Edad avanzada.</b></li>

          <li><b>Historia familiar de enfermedad cardiovascular.</b></li>
        </ul>

        <h4>Evaluación diagnóstica</h4>

        <ol>
          <li><b>Evaluación clínica:</b> Historia clínica completa, identificación de síntomas y evaluación de factores de riesgo.</li>

          <li><b>Pruebas no invasivas:</b> La prueba más utilizada es el <b>Índice Tobillo-Brazo (ITB)</b>, calculado mediante la relación: <i>Presión sistólica del tobillo ÷ Presión sistólica del brazo</i>.</li>
        </ol>

        <table>
          <thead>
            <tr>
              <th>Valor ITB</th>
              <th>Interpretación</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>1.0 – 1.4</b></td>
              <td>Normal</td>
            </tr>
            <tr>
              <td><b>0.9 – 1.0</b></td>
              <td>Límite</td>
            </tr>
            <tr>
              <td><b>&lt; 0.9</b></td>
              <td>Enfermedad arterial periférica</td>
            </tr>
            <tr>
              <td><b>&lt; 0.4</b></td>
              <td>Isquemia grave</td>
            </tr>
          </tbody>
        </table>

        <p>En pacientes diabéticos o con calcificación arterial medial, puede ser necesario medir el índice dedo-brazo o presiones segmentarias.</p>

        <h4>3. Estudios de imagen</h4>

        <ul>
          <li><b>Eco-Doppler arterial:</b> Estudio de imagen inicial de elección; evalúa flujo, localiza estenosis y estima severidad.</li>

          <li><b>Angiografía por tomografía computarizada (Angio-TC).</b></li>

          <li><b>Angiografía por resonancia magnética.</b></li>

          <li><b>Arteriografía convencional / por sustracción digital:</b> Sigue siendo el estándar de referencia cuando se planifica una intervención quirúrgica o endovascular.</li>
        </ul>

        <h4>2. Anamnesis vascular (énfasis en miembro inferior)</h4>

        <p>Un interrogatorio adecuado permite diferenciar los síntomas de origen vascular de aquellos producidos por patologías musculoesqueléticas o neurológicas.</p>

        <ul>
          <li><b>Claudicación intermitente:</b> Síntoma clásico de EAP. Dolor muscular inducido por el ejercicio (calambre, pesadez o fatiga muscular) que aparece durante la marcha, desaparece con el reposo y es reproducible. Conviene determinar la distancia de claudicación para evaluar severidad.</li>

          <li><b>Dolor en reposo:</b> Indica isquemia crítica; aparece en etapas avanzadas, ocurre principalmente de noche, empeora en decúbito y mejora al colocar la pierna en posición declive.</li>

          <li><b>Pérdida tisular:</b> La isquemia avanzada puede producir úlceras isquémicas, necrosis o gangrena.</li>

          <li><b>Antecedentes:</b> Tabaquismo, diabetes mellitus, hipertensión arterial, dislipidemia, procedimientos vasculares previos e historia de enfermedad coronaria o cerebrovascular.</li>
        </ul>

        <table>
          <thead>
            <tr>
              <th>Localización del dolor</th>
              <th>Nivel de obstrucción</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Glúteos</b></td>
              <td>Enfermedad aortoilíaca</td>
            </tr>
            <tr>
              <td><b>Muslo</b></td>
              <td>Lesión femoral</td>
            </tr>
            <tr>
              <td><b>Pantorrilla</b></td>
              <td>Lesión femoropoplítea</td>
            </tr>
            <tr>
              <td><b>Pie</b></td>
              <td>Enfermedad tibial</td>
            </tr>
          </tbody>
        </table>

        <h4>3. Examen físico vascular (énfasis en miembro inferior)</h4>

        <p>Debe realizarse de forma sistemática y comparativa entre ambas extremidades mediante inspección, palpación, auscultación y maniobras clínicas.</p>

        <ul>
          <li><b>Inspección y cambios tróficos:</b> Palidez cutánea, cianosis distal, pérdida de vello en la pierna, atrofia muscular, piel brillante, engrosamiento de las uñas y úlceras isquémicas (frecuentes en dedos, talón y zonas de presión; de bordes bien definidos, base pálida y escaso tejido de granulación).</li>

          <li><b>Palpación de pulsos arteriales:</b> Femoral, poplíteo, tibial posterior y pedio. Escala: <b>0</b> ausente, <b>1+</b> disminuido, <b>2+</b> normal, <b>3+</b> aumentado. La ausencia sugiere obstrucción proximal.</li>

          <li><b>Auscultación:</b> Permite detectar soplos arteriales por estenosis significativa en aorta abdominal, arterias femorales y arterias ilíacas.</li>

          <li><b>Prueba de Buerger:</b> Se eleva la pierna y se observa el cambio de color (palidez al elevar y eritema reactivo al descender).</li>
        </ul>

        <h4>4. Anatomía arterial del miembro inferior</h4>

        <ul>
          <li><b>Sistema aortoilíaco:</b> La aorta abdominal se bifurca a nivel de L4 en arterias ilíacas comunes derecha e izquierda; cada una se divide en ilíaca interna y externa.</li>

          <li><b>Arteria femoral:</b> La ilíaca externa continúa como femoral común bajo el ligamento inguinal y se divide en femoral profunda (irriga el muslo) y femoral superficial (continúa hacia la pierna).</li>

          <li><b>Arteria poplítea:</b> La femoral superficial atraviesa el hiato aductor y pasa a llamarse poplítea en la fosa poplítea.</li>

          <li><b>Arterias infrapoplíteas:</b> La poplítea se divide en tibial anterior, tibial posterior y peronea, encargadas de irrigar pierna y pie.</li>
        </ul>

        <h4>5. Epidemiología e importancia clínica</h4>

        <p>Se estima que entre el <b>12% y el 20%</b> de las personas mayores de 60 años presentan enfermedad arterial periférica, aunque muchos son asintomáticos. Se considera un marcador de aterosclerosis sistémica por el mayor riesgo de infarto agudo de miocardio, accidente cerebrovascular y muerte cardiovascular.</p>

        <h4>6. Isquemia aguda de extremidades</h4>

        <p>Es la disminución súbita del flujo sanguíneo arterial que compromete la viabilidad de la extremidad y constituye una emergencia médica.</p>

        <ul>
          <li><b>Etiología:</b> Embolia arterial (causa más frecuente, a menudo de origen cardíaco en fibrilación auricular, infarto de miocardio o enfermedad valvular), trombosis arterial sobre placas ateroscleróticas preexistentes y otras causas (trauma vascular, disección arterial, trombosis de injertos o compresión arterial).</li>

          <li><b>Las 6 P:</b> <i>Pain</i> (dolor súbito), <i>Pallor</i> (palidez), <i>Pulselessness</i> (ausencia de pulso), <i>Paresthesia</i> (alteración sensitiva), <i>Paralysis</i> (déficit motor) y <i>Poikilothermia</i> (frialdad).</li>

          <li><b>Clasificación clínica (Rutherford):</b> Extremidad viable, amenazada o irreversiblemente dañada.</li>

          <li><b>Manejo inicial:</b> Anticoagulación inmediata con heparina, evaluación urgente y revascularización mediante embolectomía, trombectomía o trombólisis.</li>
        </ul>

        <h4>7. Clasificaciones, diagnóstico diferencial y evolución de la arteriopatía crónica</h4>

        <ul>
          <li><b>Clasificación de Fontaine:</b> Estadio I (asintomático); Estadio II (claudicación intermitente: IIa &gt; 200 m, IIb &lt; 200 m); Estadio III (dolor en reposo, habitualmente nocturno, mejora al declive); Estadio IV (lesiones tróficas, ulceración o gangrena).</li>

          <li><b>Clasificación de Rutherford:</b> Del grado 0 (asintomático) al grado III (pérdida tisular mayor), diferenciando claudicación leve, moderada y severa, dolor isquémico en reposo y pérdida tisular menor o mayor. En la práctica quirúrgica, ambas clasificaciones permiten diferenciar claudicación limitante de isquemia crítica (dolor en reposo persistente o pérdida tisular).</li>

          <li><b>Consenso TASC II:</b> Estratifica las lesiones en tipos A (cortas/focales, favorables para endovascular), B y C (espectro intermedio según experiencia del centro, riesgo quirúrgico y anatomía) y D (largas, difusas u oclusiones crónicas extensas, clásicamente quirúrgicas).</li>

          <li><b>Diagnóstico diferencial:</b> Claudicación neurogénica por estenosis lumbar (mejora al inclinar el tronco y no depende estrictamente de la distancia recorrida), enfermedad venosa crónica con dolor y edema, neuropatía periférica diabética y patología osteoarticular.</li>

          <li><b>Evolución tisular:</b> Progresa desde claudicación hasta dolor en reposo y pérdida tisular por hipoperfusión mantenida, menor aporte de oxígeno y fracaso de reparación, favoreciendo ulceración, necrosis y gangrena en zonas distales y puntos de presión (agravada por infección secundaria).</li>
        </ul>

        <h4>8. Tratamiento endovascular y quirúrgico de la arteriopatía</h4>

        <p>El manejo se individualiza según severidad clínica (Fontaine o Rutherford), anatomía lesional (TASC), estado funcional y riesgo operatorio, buscando aliviar síntomas, preservar la extremidad, curar tejidos, mejorar calidad de vida y controlar factores de riesgo cardiovascular.</p>

        <ul>
          <li><b>Tratamiento endovascular — Consideraciones generales:</b> Entorno estéril con imagen (sala de operaciones o angiografía); acceso estándar por arteria femoral común (CFA) —contralateral para diagnóstico o según anatomía para terapéutico— guiado por fluoroscopia (referencia en cabeza femoral) o ultrasonido. Para cruzar la lesión se emplean guías de 0.035" (femoropoplítea) o 0.014"–0.018" (infrapoplítea) e hidrofílicas en estenosis severas. Anticoagulación obligatoria con heparina no fraccionada (ACT &gt; 250 seg) y antiplaquetarios postoperatorios (aspirina; añadir clopidogrel al menos 6 meses si hay stent).</li>

          <li><b>Angioplastia transluminal percutánea con globo (PTA):</b> Catéter balón algo mayor que la lesión y acorde al vaso adyacente (10–20% mayor), inflado con solución salina y contraste bajo fluoroscopia hasta desaparecer la cintura de la placa y confirmar lumen sin extravasación. Éxito inicial &gt; 90%, mejor durabilidad en lesiones cortas (&lt; 3 cm) con buen flujo distal; 80% de éxito a 2 años en sector infrapoplíteo.</li>

          <li><b>Angioplastia subintimal:</b> Crea un bypass interno rodeando la obstrucción por el espacio subintimal con guía hidrofílica angulada y catéter, reingresando al lumen verdadero y expandiendo con balón; se coloca stent si hay flujo deficiente u obstrucción residual &gt; 30%. Éxito técnico &gt; 80% en sectores femoropoplíteo y tibial; permeabilidad al año de 53–92% y salvamento de extremidad &gt; 80–90%.</li>

          <li><b>Colocación de stent e injerto de stent (endobypass):</b> Rescata estenosis residuales, disecciones, perforaciones, reoclusión inmediata o reestenosis temprana post-PTA, y sirve como tratamiento primario en lesiones ulcerativas con riesgo embólico. Los stents de nitinol autoexpandibles alcanzan 83% de permeabilidad a 1 año en femoropoplítea. El endobypass recubre segmentos largos de arteria femoral superficial (no soportados o totalmente soportados, como Viabahn de PTFE + nitinol con permeabilidad a 48 meses comparable al bypass suprapatelar y recuperación más rápida).</li>

          <li><b>Aterectomía y aterectomía con láser:</b> Elimina placa físicamente mediante sistemas direccionales (cuchilla y cámara), aspirativos (corte y succión) o rotacionales/orbitales (cabezal de alta velocidad o punta de diamante que pulveriza calcio en micropartículas), con 80% de éxito libre de revascularización al año y 6.3% de uso de stents. La aterectomía con láser Excimer (catéter de 0.9–2.5 mm) evapora la placa con energía ultravioleta y se complementa con balón (&gt; 80% éxito técnico y 77% salvamento de extremidad al año).</li>

          <li><b>Complicaciones endovasculares:</b> En PTA/subintimal (4–15%): locales en punción (hematomas, pseudoaneurismas, hemorragia retroperitoneal, reacciones vagales), arteriales en lesión (disección, ruptura/perforación, trombosis aguda, vasoespasmo, lesión intimal) y distales (embolización al pie o compromiso de colaterales; en crioplastia ~13%). En stents femorales: fractura o deformidad (18.2%) por estrés mecánico al caminar. En aterectomía: 15.4–42.8% (vasoespasmo, trombosis, disección, perforación y embolización distal en 3–5% incluso con láser Excimer).</li>

          <li><b>Tratamiento quirúrgico abierto — Bypass:</b> Principal en lesiones extensas (TASC C y D), fracaso endovascular o anatomía desfavorable, especialmente femoropoplíteo suprapatelar con poplítea sana y flujo al pie. Se prefiere vena safena sobre prótesis (PTFE) por menor gravedad ante trombosis y sin reservarla para coronarias; en oclusiones poplíteas o tibiales el orden descendente de vaso receptor es poplítea, tibiales y peroneal (clave en diabéticos). El bypass venoso logra 60% de permeabilidad a 5 años y 84% de salvamento a 3 años. Técnicas: <b>vena safena invertida</b> (extraída y colocada al revés para que las válvulas no obstruyan el flujo arterial) o <b>vena safena <i>in situ</i></b> (dejada en su sitio, anulando válvulas con valvulótomo y ligando ramas laterales); se usan parches/manguitos venosos en unión distal para reducir hiperplasia neoíntima.</li>

          <li><b>Amputación y complicaciones quirúrgicas:</b> La amputación primaria (sin revascularización previa) rara vez se requiere en ALI clase III por abandono y puede indicarse en isquemia crítica en pacientes no ambulatorios (contracturas de rodilla, ACV debilitante o demencia). Complicaciones: estenosis del injerto venoso (15% en 18 meses; vigilar con eco-Doppler dúplex trimestral y reparar lesiones &gt; 50% antes de trombosis, clave en isquemia crítica o fallos &lt; 30 días), hinchazón de extremidades (frecuente, suele volver a basal en 2–3 meses por factores linfáticos, intersticiales y venosos; empeora con revascularizaciones repetidas) e infección de herida (7% en ingle; superficial y manejable con curas locales si es bypass venoso, pero crítica en prótesis, requiriendo exéresis del injerto y revascularización compleja por riesgo de trombosis, ruptura anastomótica y amputación).</li>
        </ul>

        <h4>9. Insuficiencia Venosa Crónica (IVC)</h4>

        <p>Se caracteriza predominantemente por reflujo venoso a través de válvulas insuficientes, obstrucción venosa o fallo de la bomba muscular de la pantorrilla, lo que genera hipertensión venosa crónica y ambulatoria.</p>

        <ul>
          <li><b>Grupos y etiología:</b> Tres grupos: <b>congénita</b> (presente desde el nacimiento, como ectasias venosas, ausencia de válvulas o síndrome de Klippel-Trénaunay), <b>primaria</b> (idiopática) y <b>secundaria</b> (secuela de trombosis aguda previa o síndrome postrombótico [SPT], o trauma). Favorecida por daño valvular, TVP, herencia (descrita penetrancia autosómica dominante para venas varicosas), obesidad, embarazos, edad avanzada y sedentarismo.</li>

          <li><b>Influencia hormonal:</b> La progesterona del cuerpo lúteo relaja el músculo liso y favorece dilatación venosa pasiva y disfunción valvular; los estrógenos relajan el músculo liso y ablandan fibras de colágeno. La relación estrógenos/progesterona modifica la distensibilidad venosa y ayuda a explicar el predominio de síntomas en el primer día menstrual.</li>

          <li><b>Anatomía y alteraciones mecánicas:</b> Puede comprometer safena mayor, safena menor, ambas, ninguna o venas perforantes. La safena mayor tiene mayor soporte fibromuscular y fijación a fascia profunda, mientras las tributarias de la safena menor tienen menor soporte subcutáneo y menor masa muscular, favoreciendo su dilatación varicosa. Existen dos fuentes de hipertensión venosa: <b>gravitacional/hidrostática</b> (columna de sangre desde aurícula derecha, marcada en tobillo y pie) y <b>dinámica</b> (contracciones musculares de 150–200 mmHg en compartimentos de la pierna que, si fallan las perforantes o válvulas proximales como la safenofemoral, pasan al sistema superficial y generan reflujo y recirculación). A nivel inflamatorio, la activación y marginación leucocitaria con moléculas de adhesión (ICAM-1, VCAM-1, selectinas P y L) y metaloproteinasas de matriz (MMP 1, 2 y 9) degradan la matriz extracelular y alteran elastina y colágenos tipo I y III, produciendo dilatación, tortuosidad y varices.</li>

          <li><b>Fisiopatología:</b> La hipertensión venosa crónica (por reflujo, obstrucción o fallo de la bomba muscular de la pantorrilla) provoca éxtasis, inflamación (mediadores como factor de crecimiento beta 1), remodelación parietal, aumento de presión y permeabilidad capilar con fuga de líquido (edema) y fibrinógeno, cambios tróficos/cutáneos y úlceras; evoluciona de telangiectasias y varices a edema y úlceras activas.</li>

          <li><b>Clasificación CEAP:</b> Clínica (<b>C0</b> sin signos visibles/palpables, con o sin síntomas como pesadez/dolor; <b>C1</b> telangiectasias o venas reticulares &lt; 3 mm; <b>C2</b> venas varicosas o varices tronculares &gt; 3 mm; <b>C3</b> edema sin cambios cutáneos; <b>C4</b> cambios cutáneos/subcutáneos como pigmentación, eccema, lipodermatoesclerosis o atrofia blanca; <b>C5</b> úlcera venosa cicatrizada; <b>C6</b> úlcera venosa activa/abierta; C1–C3 leve y C4–C6 severa), Etiología (<b>E</b>: congénita, primaria, secundaria), Anatomía (<b>A</b>: venas superficiales, perforantes, profundas) y Fisiopatología (<b>P</b>: <b>Pr</b> reflujo, <b>P0</b> obstrucción, <b>Pr/o</b> ambos, <b>Pn</b> sin fisiopatología venosa identificada).</li>

          <li><b>Tratamiento no quirúrgico:</b> Busca reducir la hipertensión venosa, aliviar síntomas y prevenir progresión o úlceras. Incluye <b>compresión elástica</b> (medias graduadas Clase I de 20–30 mmHg para varices leves/edema inicial, Clase II de 30–40 mmHg para IVC establecida/prevención de úlceras, o vendajes inelásticos / bota de Unna para úlceras activas con alta presión de trabajo al deambular), <b>cambios en estilo de vida</b> (elevar piernas por encima del corazón 15–30 min varias veces al día, caminar o flexión plantar para activar la bomba de la pantorrilla, control de peso), <b>venotónicos</b> (flavonoides como diosmina y hesperidina micronizada o extracto de castaño de Indias / escina) y <b>escleroterapia</b> líquida o con espuma (polidocanol o tetradecil sulfato de sodio en telangiectasias/reticulares o venas mayores).</li>

          <li><b>Tratamiento quirúrgico:</b> <b>Ablación térmica endovenosa</b> (radiofrecuencia [ARF] o láser endovenoso [EVLT] para cierre fibrótico de safena mayor/menor; estándar de oro con menor dolor, recuperación más rápida y menos hematomas que cirugía abierta), <b>cirugía abierta tradicional</b> en anatomía compleja o sin ablación disponible (ligadura y safenectomía / <i>stripping</i> con ligadura alta de tributarias en unión safenofemoral o safenopoplítea, más flebectomía ambulatoria o técnica de Muller con microincisiones de 2–3 mm), <b>manejo de perforantes insuficientes</b> (SEPS o cirugía endoscópica de perforantes subfasciales para evitar incidir piel dañada o con úlceras/lipodermatoesclerosis) y <b>IVC profunda severa (C4–C6)</b> (valvuloplastia o transposición de segmentos venosos con válvulas competentes, como vena axilar o braquial, al sistema femoral).</li>

          <li><b>Complicaciones de la IVC:</b> <b>Cambios cutáneos y tróficos</b> (dermatitis por estasis con eritema, descamación y prurito; hiperpigmentación ocre por depósito de hemosiderina en maléolo medial; lipodermatoesclerosis con fibrosis y aspecto de "botella de champán invertida"; atrofia blanca con placas estrelladas marfil y telangiectasias), <b>úlceras venosas</b> (estadio C6, típicas en "zona de la polaina" sobre maléolo medial, superficiales, bordes irregulares, fondo granuloide, exudativas, menos dolorosas salvo infección y de alta recurrencia si no se corrige el reflujo; por extravasación de sangre/hemosiderina y atrapamiento leucocitario con enzimas proteolíticas y radicales libres), <b>complicaciones vasculares agudas</b> (varicorragia o sangrado profuso difícil de controlar de pie; tromboflebitis superficial con riesgo de extensión al sistema profundo vía unión safenofemoral y embolia pulmonar según Sabiston) e <b>infecciones secundarias</b> (celulitis y linfangitis por <i>Staphylococcus</i> o <i>Streptococcus</i> y compromiso linfático).</li>
        </ul>

        <h4>10. Trombosis y Trombosis Venosa Profunda (TVP)</h4>

        <p>La trombosis es la formación de un coágulo (trombo) dentro de un vaso sanguíneo, compuesto por trombina, fibrina y eritrocitos con escasas plaquetas. Si se desprende y viaja por la circulación se denomina embolia. Se clasifica en trombosis venosa (TEV) y trombosis arterial (TA).</p>

        <ul>
          <li><b>Definición de TVP:</b> Coagulación de la sangre en una vena profunda de un miembro (habitualmente pantorrilla o muslo) o pelvis; es la causa principal de embolia pulmonar. En miembros superiores representa menos del 5% de los casos.</li>

          <li><b>Etiología y fisiopatología:</b> Alteración del retorno venoso (inmovilización), lesión o disfunción endotelial (traumatismos, fracturas o catéteres venosos centrales) e hipercoagulabilidad. En miembros superiores puede asociarse a catéteres, marcapasos, síndrome de vena cava superior o compresión de vena subclavia en salida torácica.</li>

          <li><b>Síntomas de TVP:</b> Muchos trombos de pantorrilla en pacientes hospitalizados son asintomáticos. Cuando hay clínica, incluyen dolor sordo, hipersensibilidad a lo largo del trayecto venoso, edema, eritema, venas colaterales superficiales visibles/palpables y febrícula. Si hay embolia pulmonar puede aparecer disnea y dolor torácico pleurítico.</li>

          <li><b>Diagnóstico de TVP:</b> Ecografía / eco-Doppler venoso para evaluar compresibilidad y flujo (sensibilidad &gt; 90% y especificidad &gt; 95% en venas femoral y poplítea; menor exactitud en ilíacas o pantorrilla) y dímero-D como marcador de fibrinólisis y trombosis reciente.</li>

          <li><b>Tratamiento de TVP y trombosis arterial:</b> Incluye antiplaquetarios, anticoagulantes o trombolíticos según el cuadro, así como procedimientos endovasculares (angioplastia, stent o catéter).</li>
        </ul>
      `
  },

  'cirugia-13': {
    title: 'Tema 13: Politraumatismos',
    html: `
        <h3>GENERALIDADES Y EPIDEMIOLOGÍA DEL TRAUMA</h3>
        <p><b>Trauma:</b> Herida o lesión caracterizada por una alteración estructural o un desequilibrio fisiológico causado por la exposición aguda a energía mecánica, térmica, eléctrica o química, o por la ausencia de elementos esenciales como calor y oxígeno.</p>
        <p><b>Cinemática, biomecánica o mecanismos de lesión:</b> Estudio del intercambio de energía entre el agente causal y el cuerpo humano, capaz de producir lesiones de gravedad variable en un órgano, sistema o aparato, con riesgo de muerte o incapacidad.</p>
        <p><b>Epidemiología general:</b> Constituye la tercera causa de muerte a todas las edades (6 % de los fallecidos) y la primera entre niños, adolescentes y adultos jóvenes (1 a 44 años). Aproximadamente el 50 % de las muertes ocurren de forma inmediata o durante el traslado (por hemorragias masivas o trauma craneoencefálico severo), el 30 % en horas o días (por disfunción neurológica) y el 20 % en días o semanas posteriores (por falla multiorgánica o sepsis).</p>
        <p><b>Trauma en Venezuela:</b> Es la primera causa de muerte entre los 5 y los 45 años y se asocia con deterioro del entorno familiar, pobreza, alcohol y drogas, deterioro de la educación, medios de comunicación y aumento de la delincuencia. Genera incapacidad en cerca del 12,5 % de la población.</p>

        <h4>Mecanismos de lesión</h4>
        <p><b>Traumatismo contuso:</b> <i>Comprensión</i> (disrupción tisular por aplastamiento de sus partículas), <i>laceración</i> (transmisión de energía a un órgano móvil con sitios de fijación por aceleración y desaceleración, superando su elasticidad), <i>sobrepresión</i> (compresión de una cavidad corporal más rápido que el tejido circundante, produciendo disrupción) y <i>colisiones vehiculares</i> (frontal, angular, lateral, volcamientos y posterior).</p>
        <p><b>Trauma penetrante:</b> El daño depende de la interacción del proyectil con los tejidos según la densidad tisular, el área frontal de impacto y la energía cinética. En <i>armas de mediana energía</i> (armas cortas civiles) ocurre cavitación secundaria de 3 a 6 veces el diámetro del proyectil; en <i>armas de fuego de alta energía</i> (fusiles y armas militares), cavitación de 6 a 30 veces el diámetro y efecto de vacío que arrastra partículas de ropa al interior de la herida.</p>
        <p><b>Caídas de altura:</b> Importa precisar la altura y si fue caída libre o amortiguada (impacto único frente a múltiples puntos de impacto). En caídas menores de 6 metros predomina la masa del paciente y se lesiona principalmente la zona de primer impacto, sin lesiones a distancia habituales; en caídas mayores de 6 metros, a mayor altura mayor velocidad.</p>

        <h3>ATENCIÓN PREHOSPITALARIA Y TRASLADO</h3>
        <p><b>Escena:</b> Evaluar seguridad, escena y situación; atender primero las condiciones que amenazan la vida.</p>
        <p><b>Cronología mínima:</b> 3 segundos para evaluación global (respira, tiene pulso, está consciente), 5 minutos para evaluación específica (<b>A</b>, <b>B</b>, <b>C</b>, <b>D</b>, <b>E</b>) y 10 minutos como tiempo máximo en escena.</p>

        <h4>Evaluación específica prehospitalaria</h4>
        <p><b>A — Vía aérea y control cervical:</b> Inmovilización manual cervical con dos ayudantes, apertura manual con protección espinal, permeabilización, oxígeno suplementario, collarín cervical e intubación si corresponde.</p>
        <p><b>B — Ventilación:</b> Ventilación con bolsa-válvula-mascarilla (Ambú) por un minuto, intubación en menos de 30 segundos sin hiperextender el cuello y verificación de expansibilidad simétrica, posición del tubo endotraqueal y presencia de neumotórax.</p>
        <p><b>C — Control de hemorragia:</b> Compresión manual directa sobre el sitio de sangrado (evitar torniquetes y pinzamiento a ciegas) y uso de pantalón antichoque cuando aplique.</p>
        <p><b>D — Valoración neurológica:</b> Aplicación de escalas simplificadas en escena.</p>
        <p><b>E — Exposición y empaquetamiento:</b> Determinar prioridad y extricación, inmovilizar en tabla espinal con inmovilizadores laterales de cabeza, asegurar al paciente y abrigarlo para prevenir hipotermia.</p>

        <p><b>Evaluación secundaria:</b> Historia <b>A.M.P.L.I.A</b> (<i>Antecedentes, Medicamentos, Patologías, Libaciones, Asociados</i>), examen de cabeza a pies, signos vitales, reevaluación de <b>ABC</b>, dos vías venosas periféricas con inicio de Ringer, inmovilización de fracturas, traslado (terrestre o aéreo) y notificación a la Unidad de Politraumatizados (UPT).</p>

        <h4>Criterios de ingreso a la UPT</h4>
        <p><b>Signos vitales:</b> Glasgow &lt; 14, frecuencia respiratoria &lt; 10 o &gt; 29 rpm, presión arterial sistólica &lt; 90 mmHg, clasificación revisada de trauma &lt; 10 o pediátrica &lt; 9.</p>
        <p><b>Anatomía de la lesión:</b> Tórax inestable, &ge; 2 fracturas proximales de huesos largos, amputación proximal a muñeca o tobillo, trauma penetrante en cabeza, cuello, tronco o extremidades proximales a codo o rodilla, parálisis de extremidades, fracturas pélvicas o trauma combinado con quemaduras.</p>
        <p><b>Mecanismo:</b> Eyección vehicular, muerte de ocupante, velocidad &gt; 64 km/h, deformidad del vehículo &gt; 50 cm, rescate &gt; 20 min, caídas &gt; 60 m (o &gt; 6 m según protocolo local), volcadura, peatón impactado a &gt; 8 km/h o motocicleta a &gt; 32 km/h.</p>
        <p><b>Condiciones asociadas:</b> Edad &lt; 5 o &gt; 55 años, embarazo, inmunosupresión, cardiopatía, diabetes, obesidad mórbida o coagulopatías.</p>

        <h4>Clasificación clínica de la muerte</h4>
        <p><b>No prevenibles:</b> Lesiones anatómicas letales pese a atención óptima; supervivencia &lt; 25 %. <b>Potencialmente prevenibles:</b> Lesiones muy graves con posibilidad de sobrevivir en condiciones óptimas de emergencia pese a inestabilidad o respuesta mínima; supervivencia del 25 % al 30 %. <b>Prevenibles:</b> Lesiones con estado fisiológico estable y respuesta al tratamiento; supervivencia &gt; 50 %.</p>

        <h3>EVALUACIÓN PRIMARIA (ATLS) Y MANEJO INICIAL</h3>
        <p>La evaluación primaria sistemática sigue la secuencia <b>A–B–C–D–E–F</b>.</p>

        <h4>A. Vía aérea y control cervical</h4>
        <p>Asumir lesión cervical en todo paciente politraumatizado, especialmente con alteración de conciencia o trauma cerrado por encima de las clavículas. Sospechar compromiso en traumatismos directos (TCE, trauma maxilofacial severo, heridas penetrantes de cuello/cara) o indirectos (lesión raquimedular cervical, quemaduras faciales/cervicales/torácicas superiores, trauma cervicotorácico severo, inhalación de humo o tóxicos). Incluye inspección, aspiración de sangre/secreciones, oxígeno suplementario (10–12 L/min), cánulas y dispositivos no quirúrgicos (laringoscopio, combitubo, máscara laríngea, fibrobroncoscopio, intubación retrógrada).</p>

        <h4>B. Ventilación y etiología de la hipoventilación</h4>
        <p>Requiere reconocimiento precoz de neumotórax a tensión, neumotórax abierto, hemotórax masivo, hemoneumotórax y tórax inestable, asegurando expansión pulmonar y oxigenación.</p>
        <p><b>Clínica de hipoventilación:</b> Retracción supraclavicular, estridor, uso de musculatura accesoria, murmullo vesicular disminuido, cianosis, taquipnea o hipoventilación y agitación.</p>
        <p><b>Hipoventilación por obstrucción de la vía aérea:</b> Reducción o impedimento del flujo aéreo inspiratorio y espiratorio por oclusión intrínseca, compresión extrínseca o colapso de la vía aérea superior o inferior (cuerpos extraños, sangre, secreciones, edema laríngeo/traqueal, fractura de cartílagos laríngeos o broncoaspiración), lo que limita el volumen minuto alveolar y provoca hipoxemia con retención de CO₂ (hipercapnia).</p>
        <p><b>Hipoventilación y compromiso de oxigenación por trastornos de perfusión / relación ventilación-perfusión (V/Q):</b> Alteraciones del flujo sanguíneo pulmonar o del intercambio alveolocapilar secundarias a colapso pulmonar, compresión mediastínica o vascular, contusión pulmonar, hemorragia o shock (como en neumotórax a tensión, hemotórax masivo, tórax inestable o embolia/trombosis), donde zonas ventiladas quedan mal perfundidas o áreas no ventiladas persisten perfundidas (efecto <i>shunt</i> y espacio muerto fisiológico), deteriorando la hematosis y el aporte de oxígeno tisular.</p>
        <p><b>Diagnóstico y tratamiento:</b> Gases arteriales (hipoxia e hipercapnia) y radiografía de tórax. Administrar oxígeno al 100 %, asistir ventilación con Ambú e intubar de urgencia si hay hipoventilación; evitar tiopental o narcóticos si hay hipotensión/colapso cardiovascular y drenar la cavidad torácica cuando exista hemotórax o neumotórax masivo.</p>

        <h4>C. Circulación, control de hemorragia y shock hipovolémico</h4>
        <p>El shock hipovolémico es la causa más frecuente de muerte prevenible por trauma. Medidas iniciales: control del sangrado (compresión directa, evitando torniquetes o pinzamiento a ciegas), oxígeno, dos catéteres venosos periféricos gruesos (14F–16F), muestras para hemoglobina/hematocrito y tipaje, reposición con cristaloides/coloides/sangre, monitorización (ECG, TA, oximetría) y sondas vesical y nasogástrica.</p>
        <p><b>Fisiopatología del shock:</b> Incapacidad de la circulación para aportar oxígeno suficiente a las mitocondrias y sostener el metabolismo aeróbico. En el <i>shock traumático</i> se suman hipovolemia crítica y respuesta inflamatoria/coagulopática por lesión tisular. En el <i>shock hipovolémico</i> disminuye el volumen circulante y las presiones/volúmenes diastólicos de llenado, cayendo el gasto/volumen minuto con aumento compensatorio de la resistencia vascular sistémica (baja presión capilar, bajo volumen minuto y alta RVS). En shock hemorrágico, la infusión inicial de 2 L de Ringer lactato busca elevar la presión sistólica; la ausencia de respuesta obliga a repetir bolo, transfundir y operar de inmediato.</p>

        <p><b>Clasificación y criterios del shock hipovolémico (ATLS):</b></p>
        <table border="1" cellpadding="4" cellspacing="0">
          <tr>
            <th>Parámetro / criterio</th>
            <th>Clase I</th>
            <th>Clase II</th>
            <th>Clase III</th>
            <th>Clase IV</th>
          </tr>
          <tr>
            <td><b>Pérdida sanguínea (mL)</b></td>
            <td>Hasta 750 mL</td>
            <td>750 – 1.500 mL</td>
            <td>1.500 – 2.000 mL</td>
            <td>&gt; 2.000 mL</td>
          </tr>
          <tr>
            <td><b>Pérdida sanguínea (% volemia)</b></td>
            <td>Hasta 15 %</td>
            <td>15 % – 30 %</td>
            <td>30 % – 40 %</td>
            <td>&gt; 40 %</td>
          </tr>
          <tr>
            <td><b>Frecuencia cardíaca</b></td>
            <td>&lt; 100 lpm</td>
            <td>&gt; 100 lpm</td>
            <td>&gt; 120 lpm</td>
            <td>&gt; 140 lpm</td>
          </tr>
          <tr>
            <td><b>Presión arterial sistólica</b></td>
            <td>Normal</td>
            <td>Normal</td>
            <td>Disminuida</td>
            <td>Disminuida</td>
          </tr>
          <tr>
            <td><b>Presión de pulso</b></td>
            <td>Normal o aumentada</td>
            <td>Disminuida</td>
            <td>Disminuida</td>
            <td>Disminuida</td>
          </tr>
          <tr>
            <td><b>Frecuencia respiratoria</b></td>
            <td>14 – 20 rpm</td>
            <td>20 – 30 rpm</td>
            <td>30 – 40 rpm</td>
            <td>&gt; 35 rpm</td>
          </tr>
          <tr>
            <td><b>Gasto urinario</b></td>
            <td>&gt; 30 mL/h</td>
            <td>20 – 30 mL/h</td>
            <td>5 – 15 mL/h</td>
            <td>Insignificante / nulo</td>
          </tr>
          <tr>
            <td><b>Estado mental / SNC</b></td>
            <td>Ligeramente ansioso</td>
            <td>Moderadamente ansioso</td>
            <td>Ansioso, confuso</td>
            <td>Confuso, letárgico</td>
          </tr>
          <tr>
            <td><b>Reposición inicial</b></td>
            <td>Cristaloide</td>
            <td>Cristaloide</td>
            <td>Cristaloide + sangre</td>
            <td>Cristaloide + sangre</td>
          </tr>
        </table>

        <h4>D. Déficit neurológico: AVPU y valoración neurológica</h4>
        <p><b>Escala AVPU:</b> <b>A (Alerta)</b>, paciente despierto, orientado o atento con respuesta espontánea; <b>V (Respuesta verbal)</b>, abre los ojos, emite sonidos o responde ante estímulo verbal; <b>P (Respuesta al dolor)</b>, reacciona con retirada, flexión, extensión o quejido ante estímulo doloroso central o periférico; <b>U (Sin respuesta / <i>Unresponsive</i>)</b>, ausencia total de respuesta ocular, verbal o motora a estímulos verbales y dolorosos.</p>
        <p><b>Examen neurológico simplificado:</b> Evalúa <i>estado de conciencia</i> (complementado con la escala de Glasgow, donde &lt; 8 equivale a coma y clasifica el TCE en severo &le; 8, moderado 9–12 y leve 13–15), <i>función pupilar</i> (tamaño, simetría y reactividad a la luz) y <i>función motora / focalización</i> (simetría de fuerza, movilidad o déficits focales).</p>

        <h4>E. Exposición y control de la hipotermia</h4>
        <p>Retirar toda la ropa para realizar un examen sistemático completo y cubrir al paciente tras la valoración para evitar la hipotermia.</p>

        <h4>F. Manejo del dolor</h4>
        <p>Considerar analgesia adecuada desde la evaluación primaria sin enmascarar signos clave ni agravar la inestabilidad hemodinámica.</p>

        <h3>MANEJO DE LA VÍA AÉREA TRAUMATIZADA E IMAGENOLOGÍA</h3>
        <p><b>Vía aérea superior:</b> Alta gravedad con mayor compromiso interno que externo aparente; heridas por arma de fuego causan sangrado y pérdida de soporte estructural, y la sangre, secreciones o fragmentos óseos en naso/orofaringe obstruyen el paso del aire con riesgo de deterioro rápido por daño neurológico asociado.</p>
        <p><b>Vía aérea inferior:</b> En trauma cerrado ocurre compresión laringotraqueal contra la columna cervical o fractura laríngea; en trauma abierto depende del trayecto lesivo. Ambos producen sangrado y edema que comprometen la permeabilidad.</p>
        <p><b>Plan y signos de alarma:</b> Evaluar de nasofaringe a bronquios, definir mecanismo, indemnidad funcional, clasificación e interconsulta con ORL. Sospechar lesión ante enfisema subcutáneo, estridor/ronquera, daño laríngeo o traqueal externo, disnea, disfagia o respiración paradójica.</p>
        <p><b>Imagenología en trauma:</b> El examen físico inicial no es sustituido por imágenes; los estudios complementan la evaluación cuando hay examen físico dudoso, alteración de conciencia o sensibilidad, trayectos de riesgo o dificultades de seguimiento.</p>

        <h3>ANATOMÍA DEL TÓRAX (Y ESTRUCTURAS ASOCIADAS)</h3>
        <p><b>Pared torácica:</b> Estructura osteocartilaginosa que protege corazón, pulmones y grandes vasos y da soporte al miembro superior. Está formada por <b>12 vértebras torácicas</b>, <b>12 pares de costillas y cartílagos costales</b> y el <b>esternón</b>. Comunica con el cuello por la <b>apertura torácica superior</b> (T1, primera costilla y manubrio esternal; paso de tráquea, esófago, nervios y vasos cervicotorácicos y de miembros superiores) y con el abdomen por la <b>apertura torácica inferior</b> (cerrada por el diafragma).</p>
        <p><b>Vértebras torácicas:</b> 12 en total (T3–T8 típicas), con facetas costales en los cuerpos vertebrales para las cabezas costales, carillas articulares en los procesos transversos para el tubérculo costal, procesos espinosos largos inclinados hacia caudal y carillas articulares en plano frontal.</p>
        <p><b>Costillas:</b> 12 pares con porción ósea y cartilaginosa: <i>verdaderas</i> (1.ª–7.ª, articulan directo al esternón), <i>falsas</i> (8.ª–10.ª, por cartílago costal superior) y <i>flotantes</i> (11.ª–12.ª, sin unión esternal anterior). Una costilla típica posee cabeza, cuello, tubérculo costal, cuerpo, ángulo costal y <b>surco costal</b> (donde transcurren los <b>vasos y nervios intercostales</b>).</p>
        <p><b>Esternón y articulaciones:</b> Esternón plano, impar y simétrico anterior con <i>manubrio</i>, <i>cuerpo</i> y <i>proceso xifoides</i> (ángulo esternal a nivel del 2.º cartílago costal). Articulaciones <i>costovertebrales</i> (sinoviales planas con ligamentos radiados), <i>costotransversales</i> (sinoviales planas) y <i>esternocostales</i> (1.ª cartilaginosa; 2.ª–7.ª sinoviales planas). La <i>inspiración</i> eleva las costillas, amplía los diámetros anteroposterior y vertical y desciende el diafragma; la <i>espiración</i> desciende las costillas y comprime el tórax de forma habitualmente pasiva.</p>
        <p><b>Músculos de la pared torácica y asociados:</b> <i>Intercostales externos</i> (borde inferior de costilla superior a borde superior de inferior, hacia abajo y adelante/esternón), <i>intercostales internos</i> (borde lateral del surco costal a borde superior de costilla inferior, perpendiculares a externos), <i>intercostales íntimos</i> (borde medial del surco costal a cara interna del borde superior de costilla inferior), <i>subcostales</i> (posteroinferiores internos, de costillas inferiores hacia 2.ª–3.ª costilla inferior), <i>transverso del tórax</i> (retroesternal, de cara posterior de xifoides, cuerpo esternal y cartílagos inferiores a cara interna de 2.ª–6.ª costillas), <i>elevadores de las costillas / supracostales</i> (paravertebrales posteriores de C7–T11 a cara externa de costilla subyacente entre tubérculo y ángulo), <i>serratos posteriores superior</i> (ligamento nucal y apófisis espinosas C7–T3 a bordes superiores de 2.ª–5.ª costillas) e <i>inferior</i> (apófisis espinosas T11–L2 a bordes inferiores de 9.ª–12.ª costillas), además del <b>diafragma</b> (principal músculo inspiratorio, <b>inervado por los nervios frénicos C3–C5</b>).</p>
        <p><b>Sistema respiratorio, pulmones, corazón y mediastino:</b> Vía aérea con cavidad nasal, faringe, laringe, tráquea (10–12 cm, 16–20 cartílagos en C, bifurcación en T4 en bronquios principales derecho —más corto, ancho y vertical— e izquierdo —más largo y horizontal—), bronquios, bronquiolos y alvéolos. Pulmones en cavidades pleurales con base, ápex, cara costal, cara mediastínica e hilio (derecho de 3 lóbulos; izquierdo de 2 lóbulos e incisura cardíaca). Corazón en mediastino medio con 4 cavidades e irrigado por las <b>arterias coronarias</b> (izquierda con interventricular anterior y circunfleja; derecha en surco atrioventricular derecho). Mediastino central entre cavidades pleurales dividido en <i>superior</i> e <i>inferior</i> (<i>anterior</i>, <i>medio</i> y <i>posterior</i>).</p>

        <h3>TRAUMATISMO TORÁCICO</h3>
        <p>Lesión física del tórax que compromete pared torácica, pulmones, corazón, grandes vasos, diafragma o estructuras intratorácicas. En Venezuela representa cerca del 14,4 % de los ingresos en trauma, con predominio de lesiones cerradas (57–60 %) y de varones jóvenes, siendo accidentes de tránsito y violencia las causas principales.</p>

        <h4>Clasificación</h4>
        <p><b>Cerrado:</b> Impacto externo sin comunicación directa al exterior; afecta pared, pulmones, corazón, grandes vasos, tráquea o bronquios. <b>Penetrante:</b> Objeto atraviesa piel y pared torácica hacia la cavidad torácica, lesionando pulmones, corazón, grandes vasos, pleura, mediastino o diafragma (armas blancas y de fuego). <b>Abierto:</b> Herida penetrante que comunica el espacio pleural con el exterior; riesgo de neumotórax abierto y de neumotórax a tensión si se ocluye mal (manejo inicial con apósito estéril sellado en tres lados y tubo torácico en sitio distinto). <b>Toracoabdominal:</b> Compromete simultáneamente tórax y abdomen (frecuentemente el diafragma). <b>Cervicotorácico:</b> Afecta la transición entre columna cervical móvil y torácica rígida (C7 a T1–T3).</p>

        <h4>Lesiones torácicas letales y clasificaciones</h4>
        <p><b>Neumotórax a tensión:</b> Presión intrapleural mayor que la atmosférica &rarr; colapso pulmonar progresivo y desplazamiento mediastinal contralateral &rarr; compresión de grandes vasos, caída del retorno venoso, shock y paro cardíaco. Clínica: disnea aguda, hipoxemia, hipotensión, taquicardia, ingurgitación yugular, desviación traqueal y abolición del murmullo vesicular. Manejo: descompresión inmediata con aguja gruesa en 2.º espacio intercostal, línea medioclavicular, seguida de toracostomía con tubo. Por borde pulmonar frente a línea medioclavicular se clasifica en <i>Grado I</i> (distal), <i>Grado II</i> (coincide) y <i>Grado III</i> (medial o colapso total).</p>
        <p><b>Hemotórax masivo:</b> Acumulación rápida &gt; 1.500 mL de sangre en cavidad pleural (o ~1/3 de la volemia), con shock hipovolémico y falla respiratoria. Evaluación con Rx de tórax o E-FAST en inestables y TC en estables; manejo inicial con tubo torácico grueso (28–40 Fr). Grados: <i>Grado I</i> (nivel bajo el 4.º arco costal anterior), <i>Grado II</i> (entre 4.º y 2.º arco costal anterior) y <i>Grado III</i> (por encima del 2.º arco costal anterior).</p>
        <p><b>Tórax inestable:</b> Fractura de &ge; 3 costillas en &ge; 2 sitios, generando segmento con movimiento paradójico, menor volumen tidal, mayor trabajo respiratorio y contusión pulmonar asociada. Diagnóstico clínico y por TC; manejo con analgesia óptima (epidural en casos graves), fisioterapia pulmonar y soporte ventilatorio selectivo.</p>
        <p><b>Taponamiento cardíaco:</b> Acumulación rápida de líquido, sangre, pus o aire en el espacio pericárdico que impide el llenado diastólico y reduce el gasto cardíaco (importa más la velocidad de acumulación que el volumen). Causas: pericarditis, trauma, poscirugía, neoplasias, disección aórtica. Clínica: disnea, ortopnea, debilidad, oliguria, <i>tríada de Beck</i> (hipotensión, ingurgitación yugular, ruidos cardíacos apagados), taquicardia (más sensible) y <i>pulsus paradoxus</i> &gt; 10 mmHg (más específico); EKG con alternancia eléctrica y bajo voltaje de QRS; ecocardiografía diagnóstica (colapso diastólico del VD específico, colapso sistólico de AD sensible, VCI dilatada no colapsable, variación respiratoria de flujos mitral &gt; 30 % y tricuspídeo &gt; 60 %).</p>

        <h3>TRAUMATISMO ABDOMINAL</h3>
        <p>Afecta el abdomen y sus órganos (hígado, bazo, riñones, estómago, intestinos, vejiga, páncreas, vasos y vías digestivas/urinarias). Representa el 20 % del trauma global; predomina el cerrado en zonas rurales (tránsito) y el penetrante en urbanas (violencia; en Venezuela principalmente arma de fuego y luego arma blanca).</p>

        <h4>Mecanismos y tipos</h4>
        <p><b>Trauma cerrado:</b> Sin violación del peritoneo; deforma órganos sólidos y vísceras huecas con sangrado o peritonitis por contenido visceral. Incluye <i>cizallamiento</i> (fuerza paralela con desplazamiento diferencial, p. ej., cinturón de seguridad) y <i>desaceleración</i> entre estructuras fijas y móviles (laceraciones hepáticas y esplénicas). Órganos más afectados: bazo (40–55 %), hígado (35–45 %) e intestino delgado (5–10 %), además de 15 % de hematoma retroperitoneal en laparotomía por trauma cerrado. Se divide en <i>cerrado simple</i> (sin compromiso visceral grave ni inestabilidad hemodinámica) y <i>cerrado complejo</i> (daño visceral importante, sangrado relevante o compromiso multiorgánico).</p>
        <p><b>Abierto no penetrante:</b> Compromete piel y pared abdominal (fascia/músculo) sin atravesar el peritoneo parietal (armas blancas superficiales, cortes, accidentes laborales); dolor local, sangrado externo o exposición muscular sin irritación peritoneal. Manejo: limpieza quirúrgica, valoración de profundidad y cierre por planos verificando indemnidad peritoneal.</p>
        <p><b>Penetrante:</b> Viola el peritoneo. Armas blancas y proyectiles de baja velocidad laceran/cortan; proyectiles de alta velocidad producen mayor daño por energía cinética, cavitación temporal, trayectoria, orificio de salida y fragmentación. Armas blancas lesionan hígado (40 %), intestino delgado (30 %), diafragma (20 %) y colon (15 %); armas de fuego lesionan intestino delgado (50 %), colon (40 %), hígado (30 %) y vasos abdominales (25 %). En escopeta, la distancia (p. ej., &gt; 3 m) influye en la gravedad visceral.</p>

        <h4>Manejo inicial, anamnesis y examen físico</h4>
        <p><b>ABC y sondas:</b> Vía aérea, ventilación, circulación/hemorragia, déficit neurológico y exposición completa (rotación en bloque para dorso y manta térmica posterior), más sonda vesical y gástrica. La sonda vesical mide gasto urinario y toma muestra; está contraindicada por uretra si hay sangre en el meato o equimosis perineal hasta descartar lesión uretral (uretrografía retrógrada). La sonda gástrica descomprime dilatación gástrica, reduce riesgo de aspiración y evalúa sangrado; si hay sospecha de fractura de lámina cribiforme del etmoides, colocarla por vía orogástrica.</p>
        <p><b>Anamnesis:</b> En colisiones (velocidad, tipo de impacto, deformación de cabina, cinturón/dispositivos, bolsas de aire, posición, otros ocupantes), caídas (altura y desaceleración) y trauma penetrante (tiempo, arma, distancia, número de heridas, sangrado).</p>
        <p><b>Examen físico:</b> <i>Inspección</i> (abdomen anterior/posterior, tórax bajo, periné, genitales, meato, abrasiones de cinturón, evisceración de epiplón/intestino, embarazo; los pliegues en obesidad pueden ocultar heridas). <i>Auscultación</i> (ruidos peristálticos; disminución/ausencia sugiere íleo paralítico por irritación peritoneal). <i>Percusión</i> (matidez difusa sugiere hemoperitoneo; timpanismo marcado sugiere gas/íleo/perforación; evitar maniobras irritativas adicionales si ya hay rebote). <i>Palpación</i> (diferencia dolor superficial de pared vs. profundo visceral; localiza dolor, rebote, masas o defensa muscular involuntaria, signo fiable de irritación peritoneal).</p>

        <h4>Laboratorio, imagenología y laparotomía</h4>
        <p><b>Laboratorio:</b> Hematología completa (Hb/Hto), glucemia (hiperglucemia asocia peor pronóstico, inflamación, disfunción inmune e infección), PT/PTT (coagulopatía por trauma), transaminasas (lesión hepática), urea/creatinina y uroanálisis (hematuria).</p>
        <p><b>Imágenes y procedimientos diagnósticos:</b> Rx de tórax AP en trauma cerrado múltiple (evitar retardar reanimación en inestables penetrantes; Rx de pie en penetrantes compensados supraumbilicales o toracoabdominales para hemotórax/neumotórax/aire libre; Rx supina en penetrantes estables con marcadores radiopacos en orificios y vistas AP/lateral para trayectoria/cuerpos extraños), con <i>signo de Rigler</i> (doble pared intestinal por neumoperitoneo) y <i>signo del asa centinela</i> (asa distendida aislada por inflamación/lesión contigua). <i>FAST</i> (saco pericárdico, fosa hepatorrenal, fosa esplenorrenal y pelvis/saco de Douglas; rápido, repetible y detecta líquido libre o taponamiento). <i>TAC</i> solo en pacientes hemodinámicamente estables sin indicación inmediata de laparotomía (líquido libre sin lesión hepática ni esplénica sugiere lesión gastrointestinal o mesentérica). <i>Lavado peritoneal diagnóstico (LPD)</i>: catéter infraumbilical (o supraumbilical en fractura pélvica o gestación avanzada); indicación de laparotomía si aspira contenido gastrointestinal, fibras vegetales, bilis o &ge; 10 mL de sangre en inestables.</p>
        <p><b>Laparotomía:</b> Indicada en trauma cerrado con hipotensión y FAST positivo/hemorragia clínica, hipotensión con herida que penetra fascia anterior, herida de arma de fuego que penetra cavidad peritoneal, evisceración, sangrado gástrico/rectal/genitourinario tras trauma penetrante, peritonitis, aire libre/retroperitoneal o ruptura hemidiafragmática, hallazgos graves en TAC con contraste o LPD positivo. Suele usarse incisión xifopubiana y maniobras de <i>Kocher</i> (duodeno/cabeza de páncreas y retroperitoneo derecho), <i>Cattell-Braasch</i> (colon derecho e intestino delgado hacia la línea media para retroperitoneo derecho/central) y <i>Mattox</i> (colon izquierdo, bazo y estómago hacia la línea media para retroperitoneo izquierdo). Objetivos: controlar hemorragia y contaminación, exéresis/reparación, lavado, drenaje en lesiones hepáticas grado III–V, duodenopancreáticas, biliares, colónicas, renales, ureterales o vesicales, y cierre aponeurótico con polipropileno 0 en estables (o bolsa de Bogotá en control de daños / hipertensión intraabdominal).</p>

        <h3>VÍA VENOSA CENTRAL (VVC)</h3>
        <p>Catéter en vena de gran calibre (yugular interna, subclavia o femoral) con extremo en vena cava superior o inferior, indicado para monitorización hemodinámica invasiva, fármacos vasoactivos/inotrópicos urgentes, falta de acceso periférico, soluciones irritantes/hiperosmolares (&gt; 800 mOsm/L, como nutrición parenteral) o noradrenalina, marcapasos transitorio, recambio/altos flujos sanguíneos o accesos crónicos prolongados.</p>

        <h4>Sitios de punción y recorridos</h4>
        <p><b>Yugular interna (preferentemente derecha):</b> Menor riesgo de neumotórax (cúpula pleural derecha más baja), trayecto casi recto a aurícula y sin riesgo del conducto torácico. Punción en el <i>triángulo de Sedillot</i> (entre haces esternal y clavicular del esternocleidomastoideo) &rarr; vena yugular interna &rarr; unión con subclavia en vena braquiocefálica &rarr; vena cava superior.</p>
        <p><b>Subclavia:</b> Útil en estancias largas y en politraumatizados sin sospecha de neumotórax por referencias óseas constantes; mayor riesgo de complicaciones durante inserción. Punción infraclavicular 1 cm por debajo de la clavícula (entre tercio distal y dos tercios proximales, o entre tercio medio e interno) &rarr; vena subclavia (sobre 1.ª costilla y bajo clavícula) &rarr; vena braquiocefálica &rarr; vena cava superior (el trayecto izquierdo es más largo y curvo).</p>
        <p><b>Femoral:</b> Paciente en decúbito supino, pierna homolateral en abducción, ligera rotación externa y flexión de rodilla con elevación discreta de cadera; útil en emergencias/RCP o cuando cuello/tórax están comprometidos, con mayor riesgo de trombosis e infección. Punción 1–2 cm bajo el ligamento inguinal y 1 cm medial a la arteria femoral &rarr; vena femoral común &rarr; vena ilíaca externa &rarr; vena cava inferior (justo bajo el diafragma, evitando llegar a la aurícula derecha desde abajo por riesgo de arritmias).</p>

        <h4>Técnica y consideraciones en politraumatizados</h4>
        <p><b>Técnica de Seldinger:</b> Punción con aguja fina con retorno venoso &rarr; guía metálica flexible &rarr; retiro de aguja manteniendo la guía &rarr; dilatador sobre la guía &rarr; avance del catéter y retiro de la guía.</p>
        <p><b>Guía ecográfica y politraumatizados:</b> La ecografía en tiempo real (eje corto o largo) es el estándar de seguridad (la arteria late y no colapsa; la vena colapsa a la presión del transductor), reduciendo punción arterial y neumotórax. En politraumatizados conviene priorizar acceso yugular interno o femoral ecoguiado (o axilar) para reanimación rápida y PVC, considerando el riesgo de estómago lleno ante inducción anestésica.</p>
      `
  },
});
