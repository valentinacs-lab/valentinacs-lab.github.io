// Contenido extraído de los README de los repositorios reales de valentinacs-lab.
// Todos los proyectos usan datos sintéticos; esa condición se declara en cada ficha.

const GH = 'https://github.com/valentinacs-lab'

export const projects = [
  {
    id: 'executive-business-dashboard',
    number: '01',
    repo: `${GH}/executive-business-dashboard`,
    image: 'projects/executive-business-dashboard.png',
    tools: ['Python', 'pandas', 'matplotlib', 'SQL · SQLite', 'Power Query', 'DAX', 'Power BI'],
    stack: ['Python', 'SQL', 'Power BI'],
    metrics: [
      { value: '93%', en: 'of annual target', es: 'de la meta anual' },
      { value: '+9.7%', en: 'revenue vs 2024', es: 'ingresos vs 2024' },
    ],
    en: {
      title: 'Executive Business Dashboard',
      sector: 'Retail',
      tagline: 'Growth happened — the target still was not met. The gap is volume, not price.',
      problem:
        'Management wants to know, on a single page, how the business is tracking against the 2025 target (+18% revenue), where the problem sits and what deserves attention.',
      objective:
        'Build one executive read that explains the gap against target and points to the specific region, category and lever behind it.',
      data:
        '~28,500 synthetic orders (2024–2025) for "Andes Retail Co.", a fictitious company, plus customer, product and monthly target tables.',
      findings: [
        'Revenue grew 9.7% vs 2024 but landed at 93% of target. Average ticket held steady (−0.6%), so the gap is volume, not price.',
        'Fashion traded margin for volume in Q4: average discount rose ~11 pp and category margin fell from ~31% to ~21%, pulling total margin down 0.8 pp.',
        'Barranquilla contracted 8.3% while every other region grew — Bogotá +16%, Eje Cafetero +21%.',
        'Technology concentrates 48% of revenue at a ~5.6% margin.',
      ],
      recommendations: [
        'Cap discounting in Fashion and evaluate campaigns by margin, not volume alone.',
        'Run a commercial diagnosis in Barranquilla covering availability, pricing and channel.',
        'Review pricing and mix in Technology and set an explicit margin target.',
      ],
      limits:
        'Synthetic data. The project demonstrates process and analytical judgement, not conclusions about any real market.',
    },
    es: {
      title: 'Executive Business Dashboard',
      sector: 'Retail',
      tagline: 'Se creció, pero no se cumplió la meta. La brecha es de volumen, no de precio.',
      problem:
        'La dirección quiere saber, en una sola página, cómo va el negocio frente a la meta de 2025 (+18% en ingresos), dónde está el problema y qué merece atención.',
      objective:
        'Construir una lectura ejecutiva que explique la brecha frente a la meta y señale la región, la categoría y la palanca concretas que la originan.',
      data:
        '~28.500 pedidos sintéticos (2024–2025) de "Andes Retail Co.", una empresa ficticia, más tablas de clientes, productos y meta mensual.',
      findings: [
        'Los ingresos crecieron 9,7% frente a 2024, pero quedaron en el 93% de la meta. El ticket promedio se mantuvo (−0,6%), así que la brecha es de volumen, no de precio.',
        'Moda sacrificó margen en el T4: el descuento promedio subió ~11 pp y el margen de la categoría cayó de ~31% a ~21%, presionando el margen total en 0,8 pp.',
        'Barranquilla cae 8,3% mientras las demás regiones crecen: Bogotá +16% y Eje Cafetero +21%.',
        'Tecnología concentra el 48% de los ingresos con un margen de ~5,6%.',
      ],
      recommendations: [
        'Poner tope al descuento en Moda y evaluar las campañas por margen, no solo por volumen.',
        'Hacer un diagnóstico comercial en Barranquilla: disponibilidad, precio y canal.',
        'Revisar precios y mix en Tecnología y fijar una meta de margen explícita.',
      ],
      limits:
        'Datos sintéticos. El proyecto demuestra proceso y criterio analítico, no conclusiones sobre ningún mercado real.',
    },
  },

  {
    id: 'marketing-performance-intelligence',
    number: '02',
    repo: `${GH}/marketing-performance-intelligence`,
    image: 'projects/marketing-performance-intelligence.png',
    tools: ['Python', 'pandas', 'matplotlib', 'SQL · SQLite', 'DAX', 'Power Query', 'Meta Ads', 'Google Ads'],
    stack: ['Python', 'SQL', 'Power BI'],
    metrics: [
      { value: '$71 vs $40', en: 'CAC: Meta vs Search', es: 'CAC: Meta vs Search' },
      { value: '45%', en: 'of spend at ROAS < 1', es: 'de la inversión con ROAS < 1' },
    ],
    en: {
      title: 'Marketing Performance Intelligence',
      sector: 'Marketing & Growth',
      tagline: 'The cheapest lead was the most expensive customer.',
      problem:
        'The brand invested ~$695K across five channels during 2025. Platform reports show CPL and clicks; the decision needs CAC, lead quality and ROAS. Which channels and campaigns create profitable customers, and where is budget being wasted?',
      objective:
        'Rebuild the full funnel — impression → click → lead → qualified lead → customer — by channel and campaign, and turn it into a budget reallocation decision.',
      data:
        '3,650 rows (day × campaign) across Meta Ads, Google Search, Google Display, LinkedIn Ads and Email, with spend, impressions, clicks, leads, qualified leads, customers and revenue. Synthetic data for "Nova Wellness", a fictitious brand.',
      findings: [
        'CPL is misleading: Meta has the lowest CPL ($6.6 vs $8.1 for Search) but a CAC of $71 vs $40, because only 43% of its leads qualify against 65% for Search.',
        '45% of total spend returns ROAS below 1 — Google Display, LinkedIn Ads, Search-Competitor and Meta-Prospecting.',
        'Probable audience fatigue on Meta in Q3: CTR fell 1.54% → 1.20% while CAC rose $66 → $86.',
        'Email and Search-Brand return the most (10x and 5.5x) but capture demand that already exists, so they do not scale linearly.',
      ],
      recommendations: [
        'Shift budget from ROAS < 1 campaigns into Remarketing, Generic Search and Email with a 30-day test and a defined exit criterion.',
        'Rotate creative and audiences on Meta before Q3 and optimise against CAC rather than CPL.',
        'Measure incrementality with a geo or holdout test before scaling Brand and Remarketing.',
      ],
      limits:
        'ROAS is first-purchase revenue over spend, with no customer lifetime value and no multi-touch attribution. Synthetic data: it demonstrates process and judgement, not market results.',
    },
    es: {
      title: 'Marketing Performance Intelligence',
      sector: 'Marketing & Growth',
      tagline: 'El lead más barato resultó ser el cliente más caro.',
      problem:
        'La marca invirtió ~$695K en cinco canales durante 2025. Los reportes de plataforma muestran CPL y clics; la decisión necesita CAC, calidad del lead y ROAS. ¿Qué canales y campañas crean clientes rentables y dónde se desperdicia presupuesto?',
      objective:
        'Reconstruir el embudo completo —impresión → clic → lead → lead calificado → cliente— por canal y campaña, y convertirlo en una decisión de reasignación de presupuesto.',
      data:
        '3.650 filas (día × campaña) de Meta Ads, Google Search, Google Display, LinkedIn Ads y Email, con inversión, impresiones, clics, leads, leads calificados, clientes e ingresos. Datos sintéticos de "Nova Wellness", una marca ficticia.',
      findings: [
        'El CPL engaña: Meta tiene el CPL más bajo ($6,6 frente a $8,1 de Search) pero un CAC de $71 frente a $40, porque solo el 43% de sus leads son calificados contra el 65% de Search.',
        'El 45% de la inversión total rinde un ROAS menor a 1: Google Display, LinkedIn Ads, Search-Competencia y Meta-Prospecting.',
        'Probable fatiga de audiencia en Meta en el T3: el CTR cayó de 1,54% a 1,20% mientras el CAC subió de $66 a $86.',
        'Email y Search-Marca rinden más (10x y 5,5x), pero capturan demanda que ya existe: no escalan linealmente.',
      ],
      recommendations: [
        'Mover presupuesto de las campañas con ROAS < 1 hacia Remarketing, Search-Genérico y Email, con una prueba de 30 días y criterio de salida definido.',
        'Rotar creativos y audiencias en Meta antes del T3 y optimizar por CAC en lugar de CPL.',
        'Medir incrementalidad con una prueba geográfica o de exclusión antes de escalar Marca y Remarketing.',
      ],
      limits:
        'El ROAS se calcula como ingresos de la primera compra sobre inversión, sin valor de vida del cliente ni atribución multitoque. Datos sintéticos: demuestran proceso y criterio, no resultados de mercado.',
    },
  },

  {
    id: 'operations-planning-analytics',
    number: '03',
    repo: `${GH}/operations-planning-analytics`,
    image: 'projects/operations-planning-analytics.png',
    tools: ['Python', 'SQL · SQLite', 'DAX', 'Earned Value Management'],
    stack: ['Python', 'SQL', 'Power BI'],
    metrics: [
      { value: '0.89', en: 'CPI at cut-off', es: 'CPI al corte' },
      { value: '+12%', en: 'projected overrun', es: 'sobrecosto proyectado' },
    ],
    en: {
      title: 'Operations & Planning Analytics',
      sector: 'Industrial projects',
      tagline: 'Schedule said "on track". Cost performance said otherwise.',
      problem:
        'An industrial assembly project — civil works, mechanical assembly, refractory, electrical, instrumentation and commissioning — reports physical progress as "on track". Management asks whether it will close within budget and which area explains the deviation.',
      objective:
        'Apply Earned Value Management to separate schedule performance from cost performance and localise the overrun by area before the project closes.',
      data:
        '104 activities with planned and actual dates, cost, hours and rework rate, plus weekly planned value, earned value and actual cost up to the 25 Aug 2025 cut-off. Fictitious case ("Proyecto Horno Demo"), synthetic data.',
      findings: [
        'The schedule raised no alarm: SPI ≈ 1.00 at cut-off, but CPI was 0.89 — every $1 of progress costs $1.12.',
        'Projected completion of $183K against a $163K budget (+12%). The simulated final cost was $181.8K, so the cut-off projection already anticipated the overrun.',
        'Refractory concentrates 49% of the overrun: cost +26%, hours +29%, average delay 8.4 days and 10% rework — the highest of any area.',
        'Mechanical assembly and Instrumentation run ~12% over cost with minor delays.',
      ],
      recommendations: [
        'Audit the root cause of rework in Refractory — curing, material and labour.',
        'Set an alert threshold (CPI < 0.95 triggers escalation) and rebaseline with cost contingency.',
        'Report CPI and rework weekly, not physical progress alone.',
      ],
      limits:
        'Synthetic results. Earned value is computed with linear progress per activity. The exercise demonstrates process and analytical judgement, not an assessment of a real project.',
    },
    es: {
      title: 'Operations & Planning Analytics',
      sector: 'Proyectos industriales',
      tagline: 'El cronograma decía "en línea". El desempeño en costo decía lo contrario.',
      problem:
        'Un proyecto industrial de montaje —obra civil, montaje mecánico, refractario, eléctrico, instrumentación y puesta en marcha— reporta avance físico "en línea". La gerencia pregunta si va a cerrar dentro del presupuesto y qué área explica las desviaciones.',
      objective:
        'Aplicar gestión del valor ganado para separar el desempeño en cronograma del desempeño en costo y localizar el sobrecosto por área antes del cierre.',
      data:
        '104 actividades con fechas, costo, horas y tasa de retrabajo planificados y reales, más valor planificado, valor ganado y costo real semanales hasta el corte del 25-ago-2025. Caso ficticio ("Proyecto Horno Demo"), datos sintéticos.',
      findings: [
        'El cronograma no alertó: SPI ≈ 1,00 al corte, pero el CPI era 0,89 — cada $1 de avance cuesta $1,12.',
        'Proyección de cierre de $183K frente a un presupuesto de $163K (+12%). El costo final simulado fue $181,8K, así que la proyección al corte ya anticipaba el sobrecosto.',
        'Refractario concentra el 49% del sobrecosto: costo +26%, horas +29%, retraso medio de 8,4 días y 10% de retrabajo, el más alto de todas las áreas.',
        'Montaje mecánico e Instrumentación presentan ~12% de sobrecosto con retrasos menores.',
      ],
      recommendations: [
        'Auditar la causa raíz del retrabajo en Refractario: curado, material y mano de obra.',
        'Fijar un umbral de alerta (CPI < 0,95 escala a gerencia) y reprogramar con holgura de costo.',
        'Reportar CPI y retrabajo semanalmente, no solo el avance físico.',
      ],
      limits:
        'Resultados sintéticos. El valor ganado se calcula con avance lineal por actividad. Es un ejercicio para mostrar proceso y criterio analítico, no la evaluación de un proyecto real.',
    },
  },

  {
    id: 'customer-journey-conversion-reporting',
    number: '04',
    repo: `${GH}/customer-journey-conversion-reporting`,
    image: 'projects/customer-journey-conversion-reporting.png',
    tools: ['Python', 'pandas', 'SQL · SQLite'],
    stack: ['Python', 'SQL'],
    metrics: [
      { value: '27.5%', en: 'conversion when replying ≤15 min', es: 'conversión respondiendo ≤15 min' },
      { value: '2.6%', en: 'conversion after 4 h', es: 'conversión después de 4 h' },
    ],
    en: {
      title: 'Customer Journey & Conversion Reporting',
      sector: 'Sales & services',
      tagline: 'Response speed, not headcount, decided who bought.',
      problem:
        'A service business receives contacts through WhatsApp, social, web, phone calls and referrals. It measures how many arrive, but not where they are lost along the journey or how much response time costs. Which stage and which channel explain lost sales?',
      objective:
        'Map the funnel stage by stage and quantify the effect of first-response time, channel, working hours and agent on conversion.',
      data:
        '9,000 synthetic contacts, one record each: entry channel, agent, date, first-response time, after-hours flag, contacted, appointment booked, attendance, sale, loss reason and revenue.',
      findings: [
        'Speed separates the sales: 27.5% conversion when answered within 15 minutes against 2.6% after more than 4 hours — and 65% of contacts wait over an hour.',
        '61% of contacts arrive outside working hours and wait a median of 222 minutes against 36 minutes in hours; they convert 8.8% versus 13.6%.',
        'The highest-volume channels are not the best: WhatsApp from ads brings 38% of volume and converts 7.2%, while referrals and Google calls convert 25–28%.',
        'Agents perform within a narrow band (9.5–12.1%): the bottleneck is the process, not the people.',
      ],
      recommendations: [
        'Set a first-response target of 15 minutes or less, with an automated reply and after-hours coverage.',
        'Prioritise contacts by channel and intent rather than by arrival order.',
        'Measure cost per sale instead of cost per contact.',
      ],
      limits:
        'The response–conversion relationship is an association: channel and time of day also influence it. The illustrative "~518 additional sales" scenario is not a prediction. With real data it would be validated through a controlled test.',
    },
    es: {
      title: 'Customer Journey & Conversion Reporting',
      sector: 'Ventas y servicios',
      tagline: 'La velocidad de respuesta, no el tamaño del equipo, decidió quién compraba.',
      problem:
        'Un negocio de servicios recibe contactos por WhatsApp, redes, web, llamadas y referidos. Mide cuántos llegan, pero no dónde se pierden en el recorrido ni cuánto cuesta el tiempo de respuesta. ¿Qué etapa y qué canal explican las ventas perdidas?',
      objective:
        'Trazar el embudo etapa por etapa y cuantificar el efecto del tiempo de primera respuesta, el canal, el horario y el agente sobre la conversión.',
      data:
        '9.000 contactos sintéticos, un registro por contacto: canal de entrada, agente, fecha, tiempo de primera respuesta, fuera de horario, contactado, cita agendada, asistencia, venta, motivo de pérdida e ingreso.',
      findings: [
        'La velocidad separa las ventas: 27,5% de conversión si se responde en 15 minutos o menos, frente a 2,6% si se tarda más de 4 horas; el 65% de los contactos espera más de una hora.',
        'El 61% de los contactos llega fuera de horario y se responde en 222 minutos (mediana) frente a 36 minutos en horario; convierten 8,8% contra 13,6%.',
        'Los canales de mayor volumen no son los mejores: WhatsApp de anuncios aporta el 38% del volumen y convierte 7,2%, mientras referidos y llamadas de Google convierten entre 25% y 28%.',
        'Los agentes rinden en una banda estrecha (9,5–12,1%): el cuello de botella es el proceso, no las personas.',
      ],
      recommendations: [
        'Fijar una meta de primera respuesta de 15 minutos o menos, con respuesta automática y cobertura fuera de horario.',
        'Priorizar los contactos por canal e intención, no por orden de llegada.',
        'Medir costo por venta en lugar de costo por contacto.',
      ],
      limits:
        'La relación respuesta–conversión es una asociación: el canal y el horario también influyen. El escenario ilustrativo de "~518 ventas más" no es una predicción. Con datos reales se validaría con una prueba controlada.',
    },
  },

  {
    id: 'automated-reporting-system',
    number: '05',
    repo: `${GH}/automated-reporting-system`,
    image: 'projects/automated-reporting-system.png',
    tools: ['Python', 'SQL · SQLite', 'GitHub Actions', 'HTML/JSON reporting'],
    stack: ['Python', 'SQL', 'Automation'],
    metrics: [
      { value: '137', en: 'data errors corrected per run', es: 'errores de datos corregidos por corrida' },
      { value: 'Weekly', en: 'unattended execution', es: 'ejecución desatendida' },
    ],
    en: {
      title: 'Automated Reporting System',
      sector: 'Reporting automation',
      tagline: 'A manual weekly report rebuilt as an auditable pipeline.',
      problem:
        'The weekly report is assembled by hand: download a CSV, fix errors in Excel, copy figures into a presentation. It is slow, depends on one person and is hard to audit.',
      objective:
        'Build a pipeline that cleans the data, computes the KPIs in SQL and generates the report on its own, leaving a data-quality record behind.',
      data:
        '3,924 raw synthetic sales rows deliberately seeded with typical errors: duplicates, two date formats, amounts stored as text with symbols, city names spelled several ways, nulls and typing errors.',
      architecture: [
        'Cleaning (src/clean.py): removes duplicates, unifies dates and cities, converts amounts, imputes nulls by product median and corrects outliers above 5× the expected value.',
        'SQL (sql/kpis.sql): weekly, city and product KPIs computed over SQLite.',
        'Control: every run checks that the SQL total matches the pandas total.',
        'Alerts: weekly drops over 10% plus a log of every data-quality issue corrected.',
        'Scheduling: a GitHub Actions workflow runs the pipeline every Monday, or on demand, and publishes the report as an artifact.',
      ],
      findings: [
        'From 3,924 raw rows the pipeline produces 3,847 clean rows: 77 duplicates removed, 39 nulls imputed and 21 outliers corrected.',
        'The weekly HTML report is generated in seconds, with the data-quality log attached so results can be audited.',
        'Each run cross-checks SQL against pandas, so a silent discrepancy stops the report instead of reaching the reader.',
      ],
      recommendations: [
        'Validate the imputation and outlier rules with the business before running them on real data.',
        'In production, move to a central database and add email or chat notification.',
      ],
      limits:
        'The imputation and outlier rules are deliberately simple. Synthetic data generated with a fixed seed; the point is the architecture, not the figures.',
    },
    es: {
      title: 'Automated Reporting System',
      sector: 'Automatización de reportes',
      tagline: 'Un reporte semanal manual reconstruido como pipeline auditable.',
      problem:
        'El reporte semanal se arma a mano: se descarga un CSV, se corrigen errores en Excel y se copian cifras a una presentación. Es lento, depende de una persona y es difícil de auditar.',
      objective:
        'Construir un pipeline que limpie los datos, calcule los KPIs con SQL y genere el reporte solo, dejando un registro de calidad de datos.',
      data:
        '3.924 filas crudas de ventas sintéticas con errores típicos incluidos a propósito: duplicados, fechas en dos formatos, montos como texto con símbolos, ciudades escritas de varias formas, nulos y errores de digitación.',
      architecture: [
        'Limpieza (src/clean.py): elimina duplicados, unifica fechas y ciudades, convierte montos, imputa nulos por mediana de producto y corrige atípicos por encima de 5× lo esperado.',
        'SQL (sql/kpis.sql): KPIs por semana, por ciudad y por producto sobre SQLite.',
        'Control: cada corrida verifica que el total en SQL coincida con el de pandas.',
        'Alertas: caída semanal superior al 10% y registro de cada problema de calidad corregido.',
        'Programación: un workflow de GitHub Actions ejecuta el pipeline cada lunes, o a demanda, y publica el reporte como artefacto.',
      ],
      findings: [
        'De 3.924 filas crudas el pipeline produce 3.847 filas limpias: 77 duplicados eliminados, 39 nulos imputados y 21 atípicos corregidos.',
        'El reporte semanal en HTML se genera en segundos, con el registro de calidad de datos adjunto para poder auditar los resultados.',
        'Cada corrida cruza SQL contra pandas, así que una discrepancia silenciosa detiene el reporte en lugar de llegar al lector.',
      ],
      recommendations: [
        'Validar con el negocio las reglas de imputación y atípicos antes de aplicarlas a datos reales.',
        'En producción, pasar a una base de datos central y añadir notificación por correo o chat.',
      ],
      limits:
        'Las reglas de imputación y atípicos son deliberadamente sencillas. Datos sintéticos generados con semilla fija: lo relevante es la arquitectura, no las cifras.',
    },
  },

  {
    id: 'schedule-risk-analytics',
    number: '06',
    repo: `${GH}/schedule-risk-analytics`,
    image: 'projects/schedule-risk-analytics.png',
    tools: ['Python', 'numpy', 'Monte Carlo', 'SQL · SQLite', 'DAX'],
    stack: ['Python', 'SQL', 'Power BI'],
    metrics: [
      { value: '2%', en: 'chance of meeting the plan', es: 'probabilidad de cumplir el plan' },
      { value: '155 d', en: 'defensible P80 deadline', es: 'plazo defendible P80' },
    ],
    en: {
      title: 'Schedule Risk Analytics',
      sector: 'Project risk',
      tagline: 'The committed deadline had a 2% chance of holding.',
      problem:
        'An industrial assembly project commits to a deadline by adding up the most likely durations, with no account of uncertainty.',
      objective:
        'Estimate the real probability of meeting the plan, define a deadline that can be defended, and identify which work package drives the risk.',
      data:
        'Eight work packages of a fictitious project with three-point estimates — optimistic, most likely, pessimistic. The estimates are assumptions declared in the generator, not figures from a real project.',
      findings: [
        'The planned deadline — the sum of most likely durations — is 124 days.',
        'Probability of meeting it: 2%. The median outcome (P50) is 145 days and P80 is 155 days, 25% above plan.',
        'Main equipment dominates the risk, with a 0.76 correlation to total duration; mechanical assembly follows at 0.42.',
        'Refractory, electrical assembly and structure barely move the deadline because they run in parallel with main equipment.',
      ],
      recommendations: [
        'Commit to the P80 figure of 155 days instead of the sum of most likely durations.',
        'Bring forward procurement and tracking of main equipment.',
        'Prepare a contingency plan for mechanical assembly.',
      ],
      limits:
        'Independent packages and a triangular distribution are common simplifications that understate risk when packages are correlated. Synthetic data: the goal is to demonstrate the method.',
    },
    es: {
      title: 'Schedule Risk Analytics',
      sector: 'Riesgo de proyectos',
      tagline: 'El plazo comprometido tenía un 2% de probabilidad de cumplirse.',
      problem:
        'Un proyecto de montaje industrial compromete un plazo sumando las duraciones más probables, sin considerar la incertidumbre.',
      objective:
        'Estimar la probabilidad real de cumplir el plan, definir un plazo defendible y detectar qué paquete de trabajo domina el riesgo.',
      data:
        'Ocho paquetes de trabajo de un proyecto ficticio con estimaciones de tres puntos: optimista, más probable y pesimista. Las estimaciones son supuestos declarados en el generador, no cifras de un proyecto real.',
      findings: [
        'El plazo planificado —la suma de los valores más probables— es de 124 días.',
        'La probabilidad de cumplirlo es del 2%. La mediana (P50) es de 145 días y el P80 de 155 días, un 25% sobre el plan.',
        'Equipos principales domina el riesgo, con una correlación de 0,76 con el plazo total; montaje mecánico le sigue con 0,42.',
        'Refractario, montaje eléctrico y estructura casi no mueven el plazo porque corren en paralelo con equipos principales.',
      ],
      recommendations: [
        'Comprometer el P80 de 155 días en lugar de la suma de los valores más probables.',
        'Adelantar la compra y el seguimiento de los equipos principales.',
        'Preparar un plan de contingencia para el montaje mecánico.',
      ],
      limits:
        'Suponer paquetes independientes y distribución triangular son simplificaciones habituales que subestiman el riesgo si hay correlación entre paquetes. Datos sintéticos: el objetivo es demostrar el método.',
    },
  },

  {
    id: 'quality-defects-spc',
    number: '07',
    repo: `${GH}/quality-defects-spc`,
    image: 'projects/quality-defects-spc.png',
    tools: ['Python', 'numpy', 'SQL · SQLite', 'DAX', 'Pareto', 'p-chart (SPC)'],
    stack: ['Python', 'SQL', 'Power BI'],
    metrics: [
      { value: '2.66%', en: 'defect rate · 26,567 PPM', es: 'tasa de defectos · 26.567 PPM' },
      { value: '64%', en: 'of defects in two causes', es: 'de los defectos en dos causas' },
    ],
    en: {
      title: 'Quality & Defect Control',
      sector: 'Manufacturing quality',
      tagline: 'From inspection volume to a ranked action plan.',
      problem:
        'A plant inspects more than 1.6 million units a year, but rejection reports do not say which defect type, line or shift to concentrate improvement effort on.',
      objective:
        'Prioritise quality actions with data: rank defect causes, isolate the worst line-and-shift combination and detect when the process went out of control.',
      data:
        '1.69M units inspected during 2025, broken down by day, line (4), shift (3) and defect type. The plant is fictitious; a night-shift problem on Line C and a defective batch on Line B in June are declared assumptions in the generator.',
      findings: [
        'Overall defect rate of 2.66% — 26,567 PPM over 1.69M units.',
        'Welding (34%) and dimensional defects (30%) account for 64% of all defects.',
        'The night shift runs at 3.7% against 1.9% on mornings, and is the worst shift on all four lines.',
        'Line C on nights reaches 5.3%, more than three times the best combination (Line D on mornings, 1.6%).',
        'The p-chart flags three consecutive weeks in June above the upper control limit — the raw-material batch on Line B — and two weeks below the lower limit.',
      ],
      recommendations: [
        'Launch an action plan for welding and dimensional control, which together are 64% of the problem.',
        'Audit the Line C process on the night shift.',
        'Review traceability of the June raw-material batch.',
      ],
      limits:
        'Synthetic data: the findings reflect the generator assumptions and demonstrate the method. The p-chart assumes independent weekly subgroups and does not correct for autocorrelation.',
    },
    es: {
      title: 'Quality & Defect Control',
      sector: 'Calidad en manufactura',
      tagline: 'De volumen de inspección a un plan de acción priorizado.',
      problem:
        'Una planta inspecciona más de 1,6 millones de unidades al año, pero los reportes de rechazo no indican en qué tipo de defecto, línea o turno concentrar el esfuerzo de mejora.',
      objective:
        'Priorizar las acciones de calidad con datos: ordenar las causas de defecto, aislar la peor combinación de línea y turno y detectar cuándo el proceso se salió de control.',
      data:
        '1,69 M de unidades inspeccionadas en 2025, por día, línea (4), turno (3) y tipo de defecto. La planta es ficticia; un problema en la Línea C de noche y un lote defectuoso en la Línea B en junio son supuestos declarados en el generador.',
      findings: [
        'Tasa de defectos global de 2,66%: 26.567 PPM sobre 1,69 M de unidades.',
        'Soldadura (34%) y defectos dimensionales (30%) acumulan el 64% del total.',
        'El turno de noche opera en 3,7% frente a 1,9% en el de mañana, y es el peor en las cuatro líneas.',
        'La Línea C de noche llega a 5,3%, más de tres veces la mejor combinación (Línea D de mañana, 1,6%).',
        'La carta p marca tres semanas consecutivas de junio por encima del límite superior —el lote de materia prima de la Línea B— y dos semanas por debajo del límite inferior.',
      ],
      recommendations: [
        'Lanzar un plan de acción para soldadura y control dimensional, que juntos son el 64% del problema.',
        'Auditar el proceso de la Línea C en el turno de noche.',
        'Revisar la trazabilidad del lote de materia prima de junio.',
      ],
      limits:
        'Datos sintéticos: los hallazgos reflejan los supuestos del generador y demuestran el método. La carta p asume subgrupos semanales independientes y no corrige autocorrelación.',
    },
  },

  {
    id: 'startup-growth-unit-economics',
    number: '08',
    repo: `${GH}/startup-growth-unit-economics`,
    image: 'projects/startup-growth-unit-economics.png',
    tools: ['Python', 'numpy', 'SQL · SQLite', 'DAX', 'Cohort & unit economics'],
    stack: ['Python', 'SQL', 'Power BI'],
    metrics: [
      { value: '5.8×', en: 'blended LTV/CAC', es: 'LTV/CAC agregado' },
      { value: '1.8×', en: 'LTV/CAC of paid media', es: 'LTV/CAC de la pauta digital' },
    ],
    en: {
      title: 'Startup Growth & Unit Economics',
      sector: 'SaaS & subscription',
      tagline: 'A healthy blended ratio hid one channel burning cash.',
      problem:
        'A subscription startup is growing fast, but that growth depends on four channels with very different costs and retention.',
      objective:
        'Measure MRR, churn and per-channel profitability — LTV/CAC and payback — to decide where to invest.',
      data:
        '2024–2025 subscription history with 3,627 active customers at close: channel, plan (USD 19, 29 or 49), CAC, signup and cancellation month. The startup ("Kuri") is fictitious; CAC, churn by channel and an 80% gross margin are declared assumptions.',
      findings: [
        'MRR reached $108K in Dec-2025, up 136% against Dec-2024.',
        'Monthly churn is 4.9% — an average lifetime of about 21 months — and the blended LTV/CAC of 5.8× hides large differences between channels.',
        'Paid media absorbs 79% of acquisition spend, contributes 41% of customers and returns only 1.8×, with a 7-month payback against a 12-month lifetime.',
        'Organic (60.7×) and Referrals (41.2×) are the most profitable channels; Partnerships returns 7.9×.',
      ],
      recommendations: [
        'Cut or redesign paid media rather than scaling it.',
        'Reallocate budget towards referrals and partnerships.',
        'Attack churn directly to extend customer lifetime.',
      ],
      limits:
        'Synthetic data: results depend on the generator assumptions. Organic CAC represents an assumed content cost, and LTV assumes constant churn.',
    },
    es: {
      title: 'Startup Growth & Unit Economics',
      sector: 'SaaS y suscripción',
      tagline: 'Un ratio agregado sano escondía un canal quemando caja.',
      problem:
        'Una startup de suscripción crece rápido, pero ese crecimiento depende de cuatro canales con costos y retención muy distintos.',
      objective:
        'Medir el MRR, el churn y la rentabilidad por canal —LTV/CAC y payback— para decidir dónde invertir.',
      data:
        'Historial de suscripciones 2024–2025 con 3.627 clientes activos al cierre: canal, plan (USD 19, 29 o 49), CAC, mes de alta y de baja. La startup ("Kuri") es ficticia; el CAC, el churn por canal y un margen bruto del 80% son supuestos declarados.',
      findings: [
        'El MRR llegó a $108 K en dic-2025, un 136% más que en dic-2024.',
        'El churn mensual es de 4,9% —una vida media cercana a 21 meses— y el LTV/CAC agregado de 5,8× oculta diferencias grandes entre canales.',
        'La pauta digital absorbe el 79% del gasto de adquisición, aporta el 41% de los clientes y devuelve solo 1,8×, con un payback de 7 meses frente a una vida media de 12.',
        'Orgánico (60,7×) y Referidos (41,2×) son los canales más rentables; Alianzas devuelve 7,9×.',
      ],
      recommendations: [
        'Recortar o rediseñar la pauta digital en lugar de escalarla.',
        'Reasignar presupuesto hacia referidos y alianzas.',
        'Atacar el churn directamente para ampliar la vida media del cliente.',
      ],
      limits:
        'Datos sintéticos: los resultados dependen de los supuestos del generador. El CAC orgánico representa un costo de contenido supuesto y el LTV asume churn constante.',
    },
  },

  {
    id: 'clinic-scheduling-retention',
    number: '09',
    repo: `${GH}/clinic-scheduling-retention`,
    image: 'projects/clinic-scheduling-retention.png',
    tools: ['Python', 'numpy', 'SQL · SQLite', 'DAX', 'Retention curves'],
    stack: ['Python', 'SQL', 'Power BI'],
    metrics: [
      { value: '15.5%', en: 'no-show rate', es: 'tasa de inasistencia' },
      { value: '2.1×', en: 'fewer no-shows with reminders', es: 'menos inasistencias con recordatorio' },
    ],
    en: {
      title: 'Clinic Scheduling & Retention',
      sector: 'Healthcare services',
      tagline: 'One scheduling habit explained most of the lost revenue.',
      problem:
        'A psychology practice loses revenue to appointments patients do not attend and to patients who drop out during the first few sessions.',
      objective:
        'Identify which scheduling factors explain both effects and which intervention is the most profitable.',
      data:
        '5,095 simulated appointments for 900 fictitious patients during 2025: date, time, modality, reminder, session number and status. It contains no clinical information and no real personal data.',
      findings: [
        '15.5% of appointments are no-shows — 790 lost appointments.',
        'Without a reminder the no-show rate is 22.1%; with one it falls to 10.4%, 2.1 times lower.',
        'In-person appointments (17.8%) and the 18:00–19:00 slot (19.5%) also concentrate no-shows, but weigh less than the reminder.',
        '57% of patients reach session 4; with reminders it is 65% against 49% without.',
      ],
      recommendations: [
        'Automate reminders with confirmation for every appointment.',
        'Contact the patient after a no-show during the first two sessions.',
        'Offer a virtual option in the slots with the highest no-show rate.',
      ],
      limits:
        'Synthetic data: the results reflect the generator assumptions and demonstrate the method, not real patient behaviour. The relationship is an association, not causation — it should be validated with a pilot before deciding.',
    },
    es: {
      title: 'Clinic Scheduling & Retention',
      sector: 'Servicios de salud',
      tagline: 'Un solo hábito de agendamiento explicaba la mayor parte de los ingresos perdidos.',
      problem:
        'Un consultorio de psicología pierde ingresos por citas a las que el paciente no asiste y por pacientes que abandonan el proceso en las primeras sesiones.',
      objective:
        'Identificar qué factores de la agenda explican ambos fenómenos y cuál es la intervención más rentable.',
      data:
        '5.095 citas simuladas de 900 pacientes ficticios durante 2025: fecha, hora, modalidad, recordatorio, número de sesión y estado. No contiene información clínica ni datos de personas reales.',
      findings: [
        'El 15,5% de las citas son inasistencias: 790 citas perdidas.',
        'Sin recordatorio la inasistencia es del 22,1%; con recordatorio baja a 10,4%, 2,1 veces menos.',
        'La modalidad presencial (17,8%) y la franja de 18:00 a 19:00 (19,5%) también concentran inasistencias, pero pesan menos que el recordatorio.',
        'El 57% de los pacientes llega a la sesión 4; con recordatorio es el 65% frente al 49% sin él.',
      ],
      recommendations: [
        'Automatizar el recordatorio con confirmación para todas las citas.',
        'Contactar al paciente tras una inasistencia en las primeras dos sesiones.',
        'Ofrecer modalidad virtual en las franjas de mayor inasistencia.',
      ],
      limits:
        'Datos sintéticos: los resultados reflejan los supuestos del generador y demuestran el método, no el comportamiento real de pacientes. La relación es una asociación, no causalidad: debe validarse con una prueba piloto antes de decidir.',
    },
  },

  {
    id: 'legal-intake-case-pipeline',
    number: '10',
    repo: `${GH}/legal-intake-case-pipeline`,
    image: 'projects/legal-intake-case-pipeline.png',
    tools: ['Python', 'numpy', 'SQL · SQLite', 'DAX', 'Cost per acquisition'],
    stack: ['Python', 'SQL', 'Power BI'],
    metrics: [
      { value: '22.4%', en: 'enquiry-to-retainer rate', es: 'tasa de contratación' },
      { value: '$237K vs $142K', en: 'cost per retainer: Meta vs Google', es: 'costo por contrato: Meta vs Google' },
    ],
    en: {
      title: 'Legal Intake & Case Pipeline',
      sector: 'Legal services',
      tagline: 'The channel with most enquiries produced the fewest contracts.',
      problem:
        'A criminal and family litigation firm invests in client acquisition but does not know which channels generate actual retainers, or what slow response costs.',
      objective:
        'Turn the enquiry → consultation → retainer funnel into an investment decision, measured by cost per retainer rather than enquiry volume.',
      data:
        '3,200 simulated enquiries from 2025: channel, practice area (criminal / family), first-response time, consultation booked, retainer signed, fees and contact cost. Conversion probabilities by channel are declared assumptions, not sector statistics.',
      findings: [
        'Overall retainer rate of 22.4% — 717 of 3,200 enquiries — with 49% booking a consultation.',
        'Meta Ads brings 36% of enquiries but only 16% of retainers: a 10.1% conversion rate against 49.1% for referrals and 26.6% for Google.',
        'Replying within one hour converts 29.0%; taking more than four hours drops it to 7.6%.',
        'Criminal work concentrates 60% of fees, with an average fee of $6.8M against $3.6M for family.',
        'Cost per retainer from paid media: Meta $237K against Google $142K.',
      ],
      recommendations: [
        'Redirect part of the Meta budget towards Google and referral programmes.',
        'Set a first-response target of one hour or less.',
        'Measure channels by cost per retainer, not by enquiry volume.',
      ],
      limits:
        'Synthetic data: the findings reflect the generator assumptions, not the real market. The speed–conversion relationship is an association and should be validated with an experiment.',
    },
    es: {
      title: 'Legal Intake & Case Pipeline',
      sector: 'Servicios jurídicos',
      tagline: 'El canal con más consultas producía la menor cantidad de contratos.',
      problem:
        'Una firma de litigios penales y de familia invierte en captación pero no sabe qué canales generan contratos reales ni cuánto cuesta la lentitud en responder.',
      objective:
        'Convertir el embudo consulta → cita → contrato en una decisión de inversión, medida por costo por contrato y no por volumen de consultas.',
      data:
        '3.200 consultas simuladas de 2025: canal, área (penal o familia), tiempo de primera respuesta, cita agendada, contrato firmado, honorarios y costo del contacto. Las probabilidades de conversión por canal son supuestos declarados, no estadísticas del sector.',
      findings: [
        'Contratación global del 22,4%: 717 de 3.200 consultas, con un 49% que agenda cita.',
        'Meta Ads aporta el 36% de las consultas pero solo el 16% de los contratos: 10,1% de contratación frente a 49,1% de Referido y 26,6% de Google.',
        'Responder en una hora o menos contrata el 29,0%; tardar más de cuatro horas lo baja a 7,6%.',
        'Penal concentra el 60% de los honorarios, con un honorario promedio de $6,8 M frente a $3,6 M de familia.',
        'Costo por contrato de pauta: Meta $237 mil frente a Google $142 mil.',
      ],
      recommendations: [
        'Redirigir parte del presupuesto de Meta hacia Google y programas de referidos.',
        'Fijar una meta de primera respuesta de una hora o menos.',
        'Medir los canales por costo por contrato, no por volumen de consultas.',
      ],
      limits:
        'Datos sintéticos: los hallazgos reflejan los supuestos del generador, no el mercado real. La relación velocidad–contratación es una asociación y debe validarse con un experimento.',
    },
  },
]

export const featuredIds = [
  'executive-business-dashboard',
  'marketing-performance-intelligence',
  'operations-planning-analytics',
]
